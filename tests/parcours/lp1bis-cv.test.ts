/**
 * Lot P1-bis (docs/audit/lot-p1bis.md) — corrections de la contre-vérification (docs/audit/cv-lot-p1bis.md) sur les versements.
 *  B-1 : un « échoué » peut redevenir « réussi » : rien n'est rendu tout seul, « Renvoyer » relit toutes les transactions et ne paie
 *        qu'une fois (le retrait incertain dit échoué puis réussi est dans lp1bis-versements, point 4) ;
 *  I-1 : « Marquer vérifié » n'efface pas un versement que SamirPay ne dit pas réussi ; « Remettre à payer » ;
 *  I-2 : seconde transaction signalée, puis nouvel envoi en échec : rien n'est rendu ;
 *  M-1 : une cause ou une transaction nouvelle rouvre une alerte.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { PublicError } from '../../lib/api/public-error';
import { SamirPayError } from '../../lib/samirpay/types';
import { CashoutService } from '../../lib/payments/cashout.service';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { ledgerOf } from './finance-helpers';
import type { TestAdmin } from './notif-helpers';
import { createSaleEvent, fakePay, newBuyer, service, setFakeMode, type SaleEvent } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { ageCashout, auditsOf, cronOk, rowOf, sendsTo, ticketRefund, withdrawal, type Refund, type Row, type Withdrawal } from './lp1-aides';
import {
    alertsOf, aroundGateway, clearAlert, closeReview, listedFor, markPaid, newReference, noticesTo, paidElsewhere, repay, resend, secondTransaction, sendPending, THREE_CHANNELS, uncertainWithId,
    underReview, withMode, withPassword,
} from './lp1bis-aides';

const FULL_BALANCE = 10_000_000;
const CONFLICT = 'ADMIN_CASHOUT_OUTCOME_CONFLICT';

let ev: SaleEvent;
let admin: TestAdmin;
let superAdmin: TestAdmin;
let superLate: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = FULL_BALANCE;
    ev = await createSaleEvent('lp1bis-cv', [{ name: 'Standard', price: 2_500, total: 50 }]);
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1bis-cv' });
    superAdmin = await withPassword(await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-cvs' }));
    superLate = await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-cvl' });
});
after(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = FULL_BALANCE;
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, superAdmin.userId, superLate.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1bis-cv');
});

const says = (transactionId: string, status: string) => fakePay().setTransactionStatus(transactionId, status);
const codeOf = async (run: Promise<unknown>): Promise<string> => run.then((v) => `accepté : ${JSON.stringify(v)}`, (e: unknown) => (e instanceof PublicError ? String(e.code) : String(e)));

/** Le temps de `run`, le statut de cette transaction ne se lit pas (délai dépassé). */
const unreadable = <T>(transactionId: string, run: () => Promise<T>): Promise<T> => aroundGateway('checkTransactionStatus', async (args) => {
    if (args[0] === transactionId) throw new SamirPayError('UNCERTAIN', 'Délai dépassé (simulation)');
}, run);

async function withoutBalance<T>(run: () => Promise<T>): Promise<T> {
    fakePay().balance = 0;
    try {
        return await run();
    } finally {
        fakePay().balance = FULL_BALANCE;
    }
}

async function assertPaidOnce(r: Refund, sends: number): Promise<void> {
    assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'CONFIRME');
    assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    assert.equal(Number((await rowOf('payments', r.paymentId)).refunded_amount), r.amount, 'compté une seule fois');
    assert.equal(sendsTo(r.buyer.phone9), sends, 'envois demandés à SamirPay');
}

const givenBack = async (w: Withdrawal) => (await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`).length;

describe('B-1 — « échoué » peut redevenir « réussi »', () => {
    test('incertain dit échoué, puis réussi : « Renvoyer » relit la première transaction, confirme et n’envoie rien', async () => {
        const r = await ticketRefund('cv-b1-reussi');
        const t1 = await uncertainWithId(r.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        assert.deepEqual([(await rowOf('cashouts', r.cashoutId)).status, (await rowOf('refunds', r.refundId)).status], ['INCERTAIN', 'PENDING'], 'rien n’est décidé sans une personne');
        says(t1, 'PENDING');
        await cronOk();
        assert.equal((await listedFor(admin, r.cashoutId))?.block_label, null, 'de nouveau en cours : la ligne ne dit plus « échoué »');
        says(t1, 'SUCCESS');
        assert.deepEqual(await resend(admin, r.cashoutId), { ok: true, status: 'CONFIRME' });
        await assertPaidOnce(r, 1);
    });

    test('incertain toujours dit échoué : « Renvoyer » relit, puis envoie une seule fois', async () => {
        const r = await ticketRefund('cv-b1-echoue');
        const t1 = await uncertainWithId(r.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        let read = false;
        assert.deepEqual(await aroundGateway('checkTransactionStatus', async (args) => { read ||= args[0] === t1; }, () => resend(admin, r.cashoutId)), { ok: true, status: 'CONFIRME' });
        assert.ok(read, 'première transaction relue avant l’envoi');
        await assertPaidOnce(r, 2);
    });

    test('remboursement déjà « échoué » dont la première transaction a réussi : confirmé sans second envoi', async () => {
        const r = await ticketRefund('cv-b1-clos');
        const t1 = await sendPending(r.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'ECHOUE', 'précondition');
        assert.equal((await listedFor(admin, r.cashoutId))?.can_resend, 'AFTER_CHECK');
        says(t1, 'SUCCESS');
        assert.deepEqual(await resend(admin, r.cashoutId), { ok: true, status: 'CONFIRME' });
        await assertPaidOnce(r, 1);
    });

    test('la première transaction, remplacée par un renvoi lui aussi échoué, a réussi : confirmé sur elle, pas de troisième envoi', async () => {
        const r = await ticketRefund('cv-b1-remplace');
        const t1 = await sendPending(r.cashoutId);
        says(t1, 'FAILED');
        await withMode('pending', () => resend(admin, r.cashoutId));
        const t2 = String((await rowOf('cashouts', r.cashoutId)).samirpay_transaction_id);
        assert.notEqual(t2, t1);
        says(t2, 'FAILED');
        await cronOk();
        says(t1, 'SUCCESS');
        assert.deepEqual(await resend(admin, r.cashoutId), { ok: true, status: 'CONFIRME' });
        assert.equal((await rowOf('cashouts', r.cashoutId)).samirpay_transaction_id, t1);
        await assertPaidOnce(r, 2);
    });

    test('une transaction connue en cours ou illisible : refusé, la ligne ne change pas, rien ne part', async () => {
        const r = await ticketRefund('cv-b1-attente');
        const t1 = await sendPending(r.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        const before = await rowOf('cashouts', r.cashoutId);
        says(t1, 'PENDING');
        assert.equal(await codeOf(resend(admin, r.cashoutId)), 'PROVIDER_PENDING');
        assert.equal(await codeOf(unreadable(t1, () => resend(admin, r.cashoutId))), 'PROVIDER_STATUS_UNAVAILABLE');
        assert.deepEqual(await rowOf('cashouts', r.cashoutId), before);
        assert.equal(sendsTo(r.buyer.phone9), 1);
        // La base refuse aussi une transaction que le serveur n'a pas relue
        const { data } = await service.rpc('cashout_admin_decide', { p: {
            cashout_id: r.cashoutId, actor_id: admin.userId, action: 'RESEND', reason: 'Transaction arrivée entre-temps (test)', provider_status: 'FAILED',
            seen_attempt: before.attempt_count, seen_transaction_id: null, seen_transactions: [],
        } });
        assert.equal((data as Row).code, 'STALE_ATTEMPT');
        says(t1, 'SUCCESS');
        await resend(admin, r.cashoutId);
        await assertPaidOnce(r, 1);
    });

    test('retrait échoué, montant déjà rendu, puis dit réussi : renvoi refusé, administrateurs prévenus', async () => {
        const w = await withdrawal('cv-b1-rendu');
        const t1 = await sendPending(w.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        assert.deepEqual([(await rowOf('withdrawals', w.withdrawalId)).status, await givenBack(w)], ['REJECTED', 1], 'précondition : envoyé puis échoué, comme avant le lot');
        says(t1, 'SUCCESS');
        assert.equal(await codeOf(resend(superAdmin, w.cashoutId)), 'ALREADY_PAID_BACK');
        assert.equal(sendsTo(w.partner.phone9), 1);
        assert.deepEqual((await alertsOf(w.cashoutId)).map((a) => [a.cause, a.transaction_id]), [['CONTRARY', t1]]);
        assert.deepEqual(await noticesTo(admin, CONFLICT, w.cashoutId), THREE_CHANNELS);
        const line = await listedFor(superAdmin, w.cashoutId);
        assert.match(String(line?.advice), /déjà été rendu au solde/, JSON.stringify(line));
        assert.equal((await clearAlert(superAdmin, w.cashoutId)).status, 200);
    });
});

/** Marqué versé pendant la relecture, alors que SamirPay répond « échoué » : le bénéficiaire n'a rien reçu. */
async function wronglyPaid(cashoutId: string, who: TestAdmin): Promise<string> {
    const row = await rowOf('cashouts', cashoutId);
    const t = row.status === 'ENVOYE' ? String(row.samirpay_transaction_id) : await sendPending(cashoutId);
    let first = true;
    await aroundGateway('checkTransactionStatus', async (args) => {
        if (args[0] !== t || !first) return;
        first = false;
        await markPaid(who, cashoutId, newReference());
        says(t, 'FAILED');
    }, cronOk);
    assert.equal((await rowOf('cashouts', cashoutId)).status, 'CONFIRME', 'précondition : marqué versé');
    assert.deepEqual((await alertsOf(cashoutId)).map((a) => [a.kind, a.cause, a.cleared_at]), [['OUTCOME_CONFLICT', 'CONTRARY', null]]);
    return t;
}

describe('I-1 — versement marqué versé que SamirPay ne dit pas réussi', () => {
    test('« Marquer vérifié » refusé et la ligne reste ; accepté quand SamirPay dit « réussi »', async () => {
        const r = await ticketRefund('cv-i1-verifie');
        const t1 = await wronglyPaid(r.cashoutId, admin);
        const line = await listedFor(admin, r.cashoutId);
        assert.deepEqual([line?.can_clear_alert, line?.transaction_field, line?.can_repay], [true, 'OPTIONAL', undefined], JSON.stringify(line));
        assert.equal((await listedFor(superAdmin, r.cashoutId))?.can_repay, true, 'super-administrateur seul');

        const refused = async (expected: [number, string], transactionId?: string) => {
            const out = await clearAlert(admin, r.cashoutId, undefined, transactionId);
            assert.deepEqual([out.status, out.body.code], expected, JSON.stringify(out.body));
            assert.ok(await listedFor(admin, r.cashoutId), 'la ligne reste');
        };
        await refused([409, 'NOT_PAID']);
        await refused([409, 'NOT_PAID'], randomUUID());
        says(t1, 'PENDING');
        await refused([409, 'PROVIDER_PENDING']);
        await unreadable(t1, () => refused([503, 'PROVIDER_STATUS_UNAVAILABLE']));
        says(t1, 'FAILED');
        // La preuve d'un autre versement ne prouve rien pour celui-ci
        const other = await ticketRefund('cv-i1-autre');
        assert.equal((await CashoutService.send(other.cashoutId)).status, 'CONFIRME');
        await refused([400, 'TRANSACTION_TAKEN'], String((await rowOf('cashouts', other.cashoutId)).samirpay_transaction_id));
        assert.equal((await auditsOf('CASHOUT_ALERT_CLEARED', r.cashoutId)).length, 0);
        // La base refuse aussi, sans la relecture du serveur
        const { data } = await service.rpc('cashout_alert_clear', { p: { cashout_id: r.cashoutId, actor_id: admin.userId, note: 'Appel direct sans relecture' } });
        assert.equal((data as Row).code, 'STALE_ATTEMPT');

        const paid = await paidElsewhere(r.buyer.phone9, r.amount);
        assert.deepEqual((await clearAlert(admin, r.cashoutId, undefined, paid)).body, { ok: true });
        assert.equal(await listedFor(admin, r.cashoutId), undefined);
        assert.equal(((await auditsOf('CASHOUT_ALERT_CLEARED', r.cashoutId))[0].metadata as Row).transaction_id, paid, 'la preuve est au journal');
    });

    test('« Remettre à payer » : super-administrateur, mot de passe récent, référence du support, et rien si SamirPay dit réussi ou en cours', async () => {
        const r = await ticketRefund('cv-i1-gardes');
        const t1 = await wronglyPaid(r.cashoutId, admin);
        const before = await rowOf('cashouts', r.cashoutId);
        const refused = async (who: TestAdmin, expected: [number, string], body?: Row) => {
            const out = await repay(who, r.cashoutId, body);
            assert.deepEqual([out.status, out.body.code], expected, JSON.stringify(out.body));
        };
        await refused(admin, [403, 'SUPERADMIN_ONLY']);
        await refused(superLate, [403, 'PASSWORD_CONFIRMATION_REQUIRED']);
        await refused(superAdmin, [400, 'SUPPORT_REFERENCE_REQUIRED'], { reason: 'Raison assez longue', reference: ' ' });
        await refused(superAdmin, [400, 'REASON_REQUIRED'], { reason: 'court', reference: 'SUP-1' });
        says(t1, 'PENDING');
        await refused(superAdmin, [409, 'PROVIDER_PENDING']);
        await unreadable(t1, () => refused(superAdmin, [503, 'PROVIDER_STATUS_UNAVAILABLE']));
        says(t1, 'SUCCESS');
        await refused(superAdmin, [409, 'ALREADY_PAID']);
        // La base refuse aussi, sans la route
        const direct = async (who: TestAdmin) => ((await service.rpc('cashout_admin_repay', { p: { cashout_id: r.cashoutId, actor_id: who.userId, reason: 'Appel direct sans la route', reference: 'SUP-1' } })).data as Row).code;
        assert.deepEqual([await direct(admin), await direct(superLate)], ['SUPERADMIN_ONLY', 'PASSWORD_CONFIRMATION_REQUIRED']);
        assert.deepEqual(await rowOf('cashouts', r.cashoutId), before, 'rien n’a bougé');
        assert.equal(sendsTo(r.buyer.phone9), 1);
        assert.equal((await clearAlert(admin, r.cashoutId)).status, 200);
        await refused(superAdmin, [409, 'NOTHING_TO_REPAY']);
    });

    test('billet : « versé » défait en entier, grand livre inchangé, puis un seul nouvel envoi', async () => {
        const r = await ticketRefund('cv-i1-billet');
        const t1 = await wronglyPaid(r.cashoutId, admin);
        const lines = async () => (await service.from('finance_ledger').select('id').eq('payment_id', r.paymentId)).data?.length;
        const ledger = await lines();
        assert.deepEqual((await withoutBalance(() => repay(superAdmin, r.cashoutId))).body, { ok: false, status: 'A_ENVOYER' });
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.status, row.blocked_reason, row.samirpay_transaction_id, row.samirpay_reference, row.confirmed_at], ['A_ENVOYER', 'SOLDE_INSUFFISANT', null, null, null]);
        assert.equal((await rowOf('refunds', r.refundId)).status, 'PENDING');
        const payment = await rowOf('payments', r.paymentId);
        assert.deepEqual([payment.status, Number(payment.refunded_amount)], ['SUCCESS', 0]);
        assert.equal((await rowOf('tickets', r.ticketId)).status, 'REMBOURSEMENT_EN_COURS', 'le billet ne redevient pas valable');
        assert.equal(await lines(), ledger, 'grand livre inchangé');
        assert.equal((await alertsOf(r.cashoutId))[0].cleared_by, superAdmin.userId);
        const [audit] = await auditsOf('CASHOUT_REPAID', r.cashoutId);
        assert.deepEqual([(audit.metadata as Row).samirpay_transaction_id, (audit.metadata as Row).reference], [t1, 'SUP-LP1BIS']);

        await ageCashout(r.cashoutId, 10);
        await cronOk();
        await assertPaidOnce(r, 2);
        assert.equal((await rowOf('tickets', r.ticketId)).status, 'REMBOURSE');
        assert.equal(await lines(), ledger);
        assert.equal((await repay(superAdmin, r.cashoutId)).body.code, 'NOTHING_TO_REPAY');
    });

    test('parrainage arrivé après l’achat : la remise à payer ne crédite personne, tout est annulé', async () => {
        const r = await ticketRefund('cv-i1-parrain');
        await wronglyPaid(r.cashoutId, admin);
        const sponsor = await newBuyer('cv-i1-marraine');
        const { data: status } = await service.from('users').select('referral_status').eq('id', sponsor.userId).single();
        const { error } = await service.from('referral_relationships').insert({
            sponsor_id: sponsor.userId, referred_id: r.buyer.userId, referral_type: 'CLIENT_TO_CLIENT', sponsor_status_at_creation: status!.referral_status,
            rate_n1_at_creation: 10, rate_n2_at_creation: 5, duration_months: 12, expires_at: new Date(Date.now() + 30 * 86_400_000).toISOString(), is_active: true,
        });
        assert.equal(error, null, error?.message);
        const state = async () => [await rowOf('cashouts', r.cashoutId), await rowOf('refunds', r.refundId), await rowOf('payments', r.paymentId), await rowOf('tickets', r.ticketId)];
        const before = await state();
        const out = await repay(superAdmin, r.cashoutId);
        assert.deepEqual([out.status, out.body.code], [500, 'CASHOUT_DECISION_UNAVAILABLE'], JSON.stringify(out.body));
        assert.deepEqual(await state(), before, 'rien d’écrit à moitié');
        assert.deepEqual(await ledgerOf(sponsor.userId, 'PARRAINAGE'), [], 'aucune commission sur une vente remboursée');
        assert.ok(await listedFor(superAdmin, r.cashoutId), 'la ligne reste');
        await service.from('referral_relationships').update({ is_active: false }).eq('referred_id', r.buyer.userId);
        assert.equal((await repay(superAdmin, r.cashoutId)).body.status, 'CONFIRME');
        await assertPaidOnce(r, 2);
    });

    test('remis à payer, puis la première transaction réussit : « Renvoyer » la retrouve et n’envoie rien', async () => {
        const r = await ticketRefund('cv-i1-retour');
        const t1 = await wronglyPaid(r.cashoutId, admin);
        await withoutBalance(() => repay(superAdmin, r.cashoutId));
        says(t1, 'SUCCESS');
        assert.deepEqual(await resend(admin, r.cashoutId), { ok: true, status: 'CONFIRME' });
        await assertPaidOnce(r, 1);
    });

    test('scénario de la contre-vérification : achat jamais livré, remboursé puis marqué versé à tort : le client finit payé, une fois', async () => {
        const { buyer, payment } = await underReview(ev, 'cv-i1-achat');
        assert.equal((await withMode('pending', () => closeReview(superAdmin, payment.id, 'REFUND'))).status, 200);
        const { data: [cashout] } = (await service.from('cashouts').select('id, kind').eq('payment_id', payment.id)) as { data: Row[] };
        assert.equal(cashout.kind, 'REFUND');
        const id = String(cashout.id);
        await wronglyPaid(id, admin);
        assert.equal((await rowOf('payments', payment.id)).status, 'REFUNDED');
        assert.equal((await clearAlert(admin, id)).body.code, 'NOT_PAID');
        await withoutBalance(() => repay(superAdmin, id));
        assert.equal((await rowOf('payments', payment.id)).status, 'REFUND_PENDING', 'achat jamais livré : toujours en remboursement');
        await ageCashout(id, 10);
        await cronOk();
        assert.deepEqual([(await rowOf('cashouts', id)).status, (await rowOf('payments', payment.id)).status, sendsTo(buyer.phone9)], ['CONFIRME', 'REFUNDED', 2]);
    });

    test('retrait : de nouveau en cours, solde inchangé, puis versé une fois', async () => {
        const w = await withdrawal('cv-i1-retrait');
        await wronglyPaid(w.cashoutId, superAdmin);
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PAID');
        const ledger = await ledgerOf(w.partner.userId, 'ORGANISATEUR');
        await withoutBalance(() => repay(superAdmin, w.cashoutId));
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PROCESSING');
        await ageCashout(w.cashoutId, 10);
        await cronOk();
        assert.deepEqual([(await rowOf('withdrawals', w.withdrawalId)).status, sendsTo(w.partner.phone9)], ['PAID', 2]);
        assert.deepEqual(await ledgerOf(w.partner.userId, 'ORGANISATEUR'), ledger, 'ni rendu, ni repris une seconde fois');
    });
});

describe('I-2 — seconde transaction signalée, puis nouvel envoi en échec', () => {
    /** T1 dite échouée, retrait renvoyé ; T1 réussit pendant que T2 est en vol. */
    async function crossed(label: string, mode: 'rejected' | 'pending'): Promise<{ w: Withdrawal; t1: string }> {
        const w = await withdrawal(label);
        const t1 = await uncertainWithId(w.cashoutId);
        says(t1, 'FAILED');
        await withMode(mode, () => aroundGateway('sendCashout', async (args) => {
            if ((args[0] as Row).phoneNumber !== w.partner.phone9) return;
            says(t1, 'SUCCESS');
            await secondTransaction(w.cashoutId, t1);
        }, () => resend(superAdmin, w.cashoutId)));
        return { w, t1 };
    }
    async function assertHeld(w: Withdrawal, t1: string): Promise<void> {
        const row = await rowOf('cashouts', w.cashoutId);
        assert.deepEqual([row.status, row.blocked_reason, row.samirpay_transaction_id], ['A_ENVOYER', 'SECONDE_TRANSACTION', t1]);
        assert.deepEqual([(await rowOf('withdrawals', w.withdrawalId)).status, await givenBack(w)], ['PROCESSING', 0], 'rien n’est rendu');
        assert.equal((await auditsOf('CASHOUT_HELD', w.cashoutId)).length, 1);
        await cronOk();
        assert.equal(sendsTo(w.partner.phone9), 2, 'la tâche ne le renvoie pas');
        assert.equal((await listedFor(superAdmin, w.cashoutId))?.can_resend, 'AFTER_CHECK');
    }

    test('le nouvel envoi est refusé : bloqué sur la première transaction ; « Renvoyer » la confirme sans payer encore', async () => {
        const { w, t1 } = await crossed('cv-i2-refuse', 'rejected');
        await assertHeld(w, t1);
        assert.deepEqual(await resend(superAdmin, w.cashoutId), { ok: true, status: 'CONFIRME' });
        assert.deepEqual([(await rowOf('withdrawals', w.withdrawalId)).status, sendsTo(w.partner.phone9), await givenBack(w)], ['PAID', 2, 0]);
        assert.ok((await alertsOf(w.cashoutId)).every((a) => a.cleared_by === superAdmin.userId));
    });

    test('le nouvel envoi part puis échoue : alerte non fermable avant son issue, rien n’est rendu, « Marquer versé » clôt', async () => {
        const { w, t1 } = await crossed('cv-i2-echoue', 'pending');
        const row = await rowOf('cashouts', w.cashoutId);
        assert.equal(row.status, 'ENVOYE', 'précondition : le nouvel envoi est parti');
        assert.equal((await listedFor(superAdmin, w.cashoutId))?.can_clear_alert, undefined, 'pas proposé pendant l’envoi');
        assert.equal((await clearAlert(superAdmin, w.cashoutId)).body.code, 'SEND_NOT_SETTLED');
        says(String(row.samirpay_transaction_id), 'FAILED');
        await cronOk();
        await assertHeld(w, t1);
        assert.equal((await markPaid(superAdmin, w.cashoutId, t1)).status, 'CONFIRME');
        assert.deepEqual([(await rowOf('withdrawals', w.withdrawalId)).status, await givenBack(w)], ['PAID', 0]);
    });
});

describe('M-1 — une cause ou une transaction nouvelle rouvre une alerte', () => {
    test('« sans réponse » vérifiée, puis SamirPay dit réussi un retrait déjà rendu : nouvelle ligne, nouvel avis, transaction gardée ; une fois', async () => {
        const w = await withdrawal('cv-m1');
        const t1 = await sendPending(w.cashoutId);
        says(t1, 'FAILED');
        await cronOk();
        const unanswered = await service.rpc('cashout_unanswered', { p_cashout_id: w.cashoutId });
        assert.deepEqual(unanswered.data, { alerted: true, status: 'ECHOUE' });
        assert.equal((await clearAlert(superAdmin, w.cashoutId)).status, 200);
        assert.deepEqual(await noticesTo(admin, CONFLICT, w.cashoutId), THREE_CHANNELS);

        for (let i = 0; i < 2; i++) {
            const { data } = await service.rpc('cashout_settle', { p_cashout_id: w.cashoutId, p_outcome: 'CONFIRME', p_detail: t1, p_attempt: { transaction_id: t1 }, p_provider: { provider_status: 'SUCCESS' } });
            assert.equal((data as Row).code, 'ALREADY_FINAL');
        }
        assert.deepEqual((await alertsOf(w.cashoutId)).map((a) => [a.cause, a.transaction_id, a.cleared_at === null]), [['NO_ANSWER', null, false], ['CONTRARY', t1, true]]);
        assert.deepEqual(await noticesTo(admin, CONFLICT, w.cashoutId), [...THREE_CHANNELS, ...THREE_CHANNELS].sort());
        assert.equal((await listedFor(superAdmin, w.cashoutId))?.can_clear_alert, true);
        assert.equal((await clearAlert(superAdmin, w.cashoutId)).status, 200);
    });
});
