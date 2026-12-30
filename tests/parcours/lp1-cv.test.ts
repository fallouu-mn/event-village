/**
 * Lot P1, contre-vérification (docs/audit/cv-lot-p1.md) — versements pendant une décision d'administrateur ou une panne.
 *  B-1. « Renvoyer » pendant que la tâche relit l'ancien envoi : l'issue de l'ancien envoi ne s'écrit jamais sur le nouveau ;
 *  I-2. envoi parti, base en panne : trois essais, et l'identifiant SamirPay n'est jamais perdu ;
 *  I-3. versement clos pendant l'envoi : son issue n'est jamais effacée, une seconde transaction laisse une trace et un avis.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { PublicError } from '../../lib/api/public-error';
import { CashoutService } from '../../lib/payments/cashout.service';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { ledgerOf } from './finance-helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { fakePay, service, setFakeMode } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { auditsOf, cronOk, rowOf, sendsTo, ticketRefund, withCashoutWriteFailure, withdrawal, withRpcFailure, type Refund, type Row } from './lp1-aides';

let admin: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1-cv' });
});
after(async () => {
    setFakeMode('cashoutMode', 'success');
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).eq('id', admin.userId);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1-cv');
});

async function withMode<T>(mode: string, run: () => Promise<T>): Promise<T> {
    setFakeMode('cashoutMode', mode);
    try {
        return await run();
    } finally {
        setFakeMode('cashoutMode', 'success');
    }
}

const transactionOf = async (cashoutId: string): Promise<string> => String((await rowOf('cashouts', cashoutId)).samirpay_transaction_id);

/** Envoyé, encore « en attente » chez SamirPay ; rend l'identifiant de cet envoi. */
async function sendPending(cashoutId: string): Promise<string> {
    assert.equal((await withMode('pending', () => CashoutService.send(cashoutId))).status, 'ENVOYE', 'précondition : envoyé');
    return transactionOf(cashoutId);
}

/** La tâche relit `transactionId` ; pendant cette lecture `hook` s'exécute, puis SamirPay répond `status`. */
async function confirmWhile(transactionId: string, status: 'FAILED' | 'SUCCESS', hook: () => Promise<void>) {
    const fake = fakePay();
    const original = fake.checkTransactionStatus;
    let reads = 0;
    fake.checkTransactionStatus = async (id: string) => {
        if (id !== transactionId || reads++ > 0) return original.call(fake, id);
        await hook();
        return { transactionId, status };
    };
    try {
        const out = await CashoutService.confirmSent(1000);
        assert.ok(reads >= 1, 'précondition : l’ancien envoi a bien été relu');
        return out;
    } finally {
        fake.checkTransactionStatus = original;
    }
}

/** Pendant l'envoi vers ce numéro, `hook` s'exécute avant la réponse de SamirPay ; `reply` remplace sa réponse. */
async function sendWhile(r: Refund, mode: string, hook: () => Promise<void>, reply?: Row) {
    const fake = fakePay();
    const original = fake.sendCashout;
    let transactionId: string | null = null;
    fake.sendCashout = async (p: { phoneNumber: string }) => {
        if (p.phoneNumber !== r.buyer.phone9) return original.call(fake, p);
        await hook();
        const out = { ...(await original.call(fake, p)), ...reply };
        transactionId = String(out.transactionId);
        return out;
    };
    try {
        const outcome = await withMode(mode, () => CashoutService.send(r.cashoutId));
        return { outcome, transactionId: transactionId as string | null };
    } finally {
        fake.sendCashout = original;
    }
}

const resend = (cashoutId: string) => CashoutService.adminDecide({ cashoutId, actorId: admin.userId, action: 'RESEND', reason: 'Renvoi demandé (test du lot P1)' });

/** « Marquer versé » par un administrateur, pendant l'envoi. */
async function markPaid(cashoutId: string, reference: string): Promise<void> {
    const out = await CashoutService.adminDecide({ cashoutId, actorId: admin.userId, action: 'MARK_PAID', reason: 'Versé constaté (test du lot P1)', reference });
    assert.deepEqual(out, { ok: true, status: 'CONFIRME' });
}

const newReference = (): string => `TX${randomUUID().replaceAll('-', '').slice(0, 8).toUpperCase()}`;

const conflictsOf = async (cashoutId: string): Promise<Row[]> => (await auditsOf('CASHOUT_OUTCOME_CONFLICT', cashoutId)).map((a) => a.metadata as Row);
const noticesOf = async (cashoutId: string) =>
    (await outboxRows({ type: 'ADMIN_CASHOUT_SECOND_TRANSACTION', userId: admin.userId, keyPrefix: `ADMIN_CASHOUT_SECOND_TRANSACTION:${cashoutId}:` })).map((r) => r.channel).sort();

/** Marqué versé à la main : l'issue et ses effets sont restés ; aucune réponse de l'envoi ne les a changés. */
async function assertStillMarkedPaid(r: Refund, reference: string): Promise<void> {
    const row = await rowOf('cashouts', r.cashoutId);
    assert.deepEqual([row.status, row.provider_status, row.samirpay_reference, row.blocked_reason], ['CONFIRME', 'MANUEL', reference, null]);
    assert.ok(row.send_started_at, 'réservation non levée : rien ne repart');
    assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    assert.equal(Number((await rowOf('payments', r.paymentId)).refunded_amount), r.amount, 'remboursé une fois en base');
}

async function assertSecondTransactionSignalled(cashoutId: string, transactionId: string): Promise<void> {
    const conflicts = await conflictsOf(cashoutId);
    assert.equal(conflicts.length, 1, JSON.stringify(conflicts));
    assert.equal(conflicts[0].code, 'SECOND_TRANSACTION');
    assert.equal((conflicts[0].provider as Row).transaction_id, transactionId, 'l’identifiant est au journal');
    assert.deepEqual(await noticesOf(cashoutId), ['EMAIL', 'IN_APP', 'PUSH'], 'administrateurs prévenus, une fois');
}

describe('B-1 — l’issue d’un ancien envoi ne s’écrit jamais sur le nouveau', () => {
    test('retrait renvoyé pendant la lecture : ligne inchangée, aucun crédit ; puis versé une seule fois', async () => {
        const w = await withdrawal('cv-renvoi');
        const credits = async () => (await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`);
        const t1 = await sendPending(w.cashoutId);
        const statusBefore = (await rowOf('withdrawals', w.withdrawalId)).status;
        const update = async (fields: Row) => {
            const { error } = await service.from('cashouts').update(fields).eq('id', w.cashoutId);
            assert.equal(error, null, error?.message);
        };
        const settle = async (attempt: Row | null) => service.rpc('cashout_settle', { p_cashout_id: w.cashoutId, p_outcome: 'ECHOUE', p_detail: 'test', p_attempt: attempt });

        const out = await confirmWhile(t1, 'FAILED', async () => {
            // « Renvoyer » d'un super-administrateur : mêmes champs que cashout_admin_decide
            await update({ status: 'A_ENVOYER', send_started_at: null, sent_at: null, samirpay_transaction_id: null, provider_status: null });
            // Nouvel envoi réservé, réponse pas encore reçue : l'issue de T1 est refusée, celle d'une autre réservation aussi
            await update({ send_started_at: new Date().toISOString() });
            assert.equal(((await settle({ transaction_id: t1 })).data as Row).code, 'STALE_ATTEMPT');
            assert.equal(((await settle({ send_started_at: new Date(Date.now() - 600_000).toISOString() })).data as Row).code, 'STALE_ATTEMPT');
            assert.match((await settle({})).error?.message ?? '', /Envoi concerné non précisé/, 'l’envoi concerné est obligatoire');
            await update({ send_started_at: null });
            await sendPending(w.cashoutId);
        });
        const t2 = await transactionOf(w.cashoutId);
        assert.notEqual(t2, t1);
        assert.equal(out.stale, 1, JSON.stringify(out));
        assert.equal((await rowOf('cashouts', w.cashoutId)).status, 'ENVOYE', 'le nouvel envoi garde son état');
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, statusBefore, 'retrait toujours en cours');
        assert.deepEqual(await credits(), [], 'rien n’est rendu au partenaire');
        assert.deepEqual(await auditsOf('CASHOUT_REJECTED', w.cashoutId), [], 'aucune alerte de refus');
        assert.deepEqual(await conflictsOf(w.cashoutId), []);

        fakePay().setTransactionStatus(t2, 'SUCCESS');
        await cronOk();
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PAID');
        assert.deepEqual(await credits(), []);
        assert.equal(sendsTo(w.partner.phone9), 2);
    });

    test('remboursement renvoyé par « Renvoyer », puis l’ancien envoi réussit : nouvel envoi intact, seconde transaction signalée', async () => {
        const r = await ticketRefund('cv-renvoi-remb');
        const t1 = await sendPending(r.cashoutId);
        fakePay().setTransactionStatus(t1, 'FAILED');
        const out = await confirmWhile(t1, 'SUCCESS', async () => {
            assert.deepEqual(await withMode('pending', () => resend(r.cashoutId)), { ok: true, status: 'ENVOYE' });
        });
        assert.equal(out.stale, 1, JSON.stringify(out));
        const row = await rowOf('cashouts', r.cashoutId);
        assert.equal(row.status, 'ENVOYE');
        assert.notEqual(row.samirpay_transaction_id, t1);
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PENDING');
        await assertSecondTransactionSignalled(r.cashoutId, t1);
        fakePay().setTransactionStatus(String(row.samirpay_transaction_id), 'SUCCESS');
        await cronOk();
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    });
});

describe('I-2 — envoi parti : l’identifiant SamirPay n’est jamais perdu', () => {
    const isSent = (b: Row) => b.status === 'ENVOYE';

    test('deux écritures de secours en panne : la troisième, réduite au statut et à l’identifiant, passe', async () => {
        const r = await ticketRefund('cv-essais');
        fakePay().cashoutFeeRate = 1;
        try {
            const { value } = await withRpcFailure('cashout_settle', (a) => a.p_cashout_id === r.cashoutId, () =>
                withCashoutWriteFailure(r.cashoutId, (b, n) => isSent(b) && n <= 2, () => CashoutService.send(r.cashoutId)));
            assert.equal(value.value.status, 'ENVOYE');
            const sent = value.writes.filter(isSent);
            assert.equal(sent.length, 3);
            assert.ok('samirpay_fees' in sent[0], 'premier essai complet');
            assert.deepEqual(Object.keys(sent[2]).sort(), ['provider_status', 'samirpay_transaction_id', 'sent_at', 'status', 'updated_at']);
        } finally {
            fakePay().cashoutFeeRate = null;
        }
        assert.ok((await rowOf('cashouts', r.cashoutId)).samirpay_transaction_id);
        await cronOk();
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
        assert.equal(sendsTo(r.buyer.phone9), 1, 'un seul envoi');
    });

    test('frais refusés par la base : l’identifiant est gardé quand même', async () => {
        const r = await ticketRefund('cv-frais');
        const { outcome, transactionId } = await sendWhile(r, 'success', async () => undefined, { fees: -5 });
        assert.equal(outcome.status, 'ENVOYE');
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.status, row.samirpay_transaction_id, row.samirpay_fees], ['ENVOYE', transactionId, null]);
        await cronOk();
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    });

    test('toutes les écritures en panne : identifiant au journal, dans l’erreur et dans le message ; jamais « il repartira »', async () => {
        const r = await ticketRefund('cv-perdu');
        const refusal = (code: string, text: RegExp) => (err: unknown) => {
            assert.ok(err instanceof PublicError, String(err));
            assert.equal(err.code, code);
            assert.match(err.message, text);
            return true;
        };
        // Réservation en panne : rien n'est parti, il repartira vraiment
        await withCashoutWriteFailure(r.cashoutId, (b) => 'attempt_count' in b, () => assert.rejects(resend(r.cashoutId), refusal('CASHOUT_SEND_FAILED', /il repartira automatiquement/)));
        assert.equal(sendsTo(r.buyer.phone9), 0);

        const logs: string[] = [];
        const originalError = console.error;
        console.error = (...args: unknown[]) => { logs.push(args.map(String).join(' ')); };
        let message = '';
        let writes: Row[] = [];
        try {
            ({ writes } = await withCashoutWriteFailure(r.cashoutId, isSent, () => withMode('pending', () => assert.rejects(resend(r.cashoutId), (err: unknown) => {
                message = (err as Error).message;
                return refusal('CASHOUT_SENT_NOT_RECORDED', /ne renvoyez pas ce versement/)(err);
            }))));
        } finally {
            console.error = originalError;
        }
        const sent = writes.filter(isSent);
        assert.equal(sent.length, 3, 'trois essais');
        const transactionId = String(sent[0].samirpay_transaction_id);
        assert.ok(message.includes(transactionId), 'identifiant montré à l’administrateur');
        assert.doesNotMatch(message, /repartira/);
        assert.ok(logs.some((l) => l.includes(transactionId) && l.includes('non enregistré')), 'identifiant au journal, avec l’échec final');
        assert.equal(sendsTo(r.buyer.phone9), 1);
        // Il suffit à clore le versement
        await markPaid(r.cashoutId, transactionId);
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');

        // Aucune réponse de SamirPay, et l'écriture « incertain » en panne : pas de promesse de renvoi non plus
        const u = await ticketRefund('cv-inconnu');
        await withCashoutWriteFailure(u.cashoutId, (b) => b.status === 'INCERTAIN', () => withMode('timeout', () =>
            assert.rejects(resend(u.cashoutId), refusal('CASHOUT_SEND_UNKNOWN', /son issue n’est pas connue/))));
        await markPaid(u.cashoutId, newReference());
    });
});

describe('I-3 — versement marqué versé pendant l’envoi', () => {
    for (const mode of ['success', 'pending'] as const) {
        test(`réponse « ${mode === 'success' ? 'réussi' : 'en attente'} » : issue gardée, seconde transaction au journal, administrateurs prévenus`, async () => {
            const r = await ticketRefund(`cv-clos-${mode}`);
            const reference = newReference();
            const { outcome, transactionId } = await sendWhile(r, mode, () => markPaid(r.cashoutId, reference));
            assert.equal(outcome.status, 'CONFIRME');
            await assertStillMarkedPaid(r, reference);
            await assertSecondTransactionSignalled(r.cashoutId, transactionId!);
            await cronOk();
            await assertStillMarkedPaid(r, reference);
            assert.deepEqual(await noticesOf(r.cashoutId), ['EMAIL', 'IN_APP', 'PUSH'], 'pas de second avis');
        });
    }

    test('sans réponse, ou refus sans débit : l’issue n’est jamais effacée', async () => {
        for (const [mode, status] of [['timeout', 'INCERTAIN'], ['insufficient', 'CONFIRME'], ['limits', 'CONFIRME']] as const) {
            const r = await ticketRefund(`cv-clos-${mode}`);
            const reference = newReference();
            const { outcome } = await sendWhile(r, mode, () => markPaid(r.cashoutId, reference));
            assert.equal(outcome.status, status, mode);
            await assertStillMarkedPaid(r, reference);
            // L'argent de cet envoi est peut-être parti : le journal le garde ; un refus sans débit n'a rien à dire
            const uncertain = await auditsOf('CASHOUT_UNCERTAIN', r.cashoutId);
            assert.equal(uncertain.length, mode === 'timeout' ? 1 : 0, mode);
            if (mode === 'timeout') assert.match(String((uncertain[0].metadata as Row).detail), /déjà clos pendant l’envoi/);
        }
    });

    test('marqué versé avec l’identifiant de cette même transaction : ni conflit, ni avis', async () => {
        const r = await ticketRefund('cv-meme');
        const transactionId = randomUUID();
        const { outcome } = await sendWhile(r, 'success', () => markPaid(r.cashoutId, transactionId.toUpperCase()), { transactionId });
        assert.equal(outcome.status, 'CONFIRME');
        await assertStillMarkedPaid(r, transactionId.toUpperCase());
        assert.deepEqual(await conflictsOf(r.cashoutId), []);
        assert.deepEqual(await noticesOf(r.cashoutId), []);
    });

    test('témoin : le délai dépassé d’un versement encore ouvert le passe bien INCERTAIN', async () => {
        const r = await ticketRefund('cv-temoin');
        const { outcome } = await sendWhile(r, 'timeout', async () => undefined);
        assert.equal(outcome.status, 'INCERTAIN');
        assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'INCERTAIN');
        await markPaid(r.cashoutId, newReference());
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    });
});
