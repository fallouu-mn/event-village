/**
 * Lot P1-bis (docs/audit/lot-p1bis.md) — versements : les points laissés par la contre-vérification de P1.
 *  1. R-4 : seconde transaction sur un versement pas encore parti : bloqué, aucun envoi automatique, débloqué par un
 *     administrateur seul ;
 *  2. M-4 et R-3 : issue contraire, ou aucune réponse après « marqué versé » : un avis, une fois par versement ;
 *  3. M-2 : chaque avis mène à une ligne ; un client payé ne reçoit jamais « Remboursement retardé » ;
 *  4. M-3 : INCERTAIN avec identifiant relu par la tâche ;
 *  5. R-1 : « Constater non versé » interdit si une transaction est connue ;
 *  6. R-2 : référence TX… saisie à la main.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { CashoutService } from '../../lib/payments/cashout.service';
import { inRolledBackTransaction } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { ledgerOf } from './finance-helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { fakePay, service, setFakeMode } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { ageCashout, auditsOf, cronOk, rowOf, sendsTo, ticketRefund, withdrawal, withRpcFailure, type Refund, type Row } from './lp1-aides';
import {
    alertsOf, aroundGateway, clearAlert, listedFor, markPaid, newReference, noticesTo, paidElsewhere, post, resend, secondTransaction, sendPending, THREE_CHANNELS, uncertainWithId, withMode, withPassword,
} from './lp1bis-aides';

const FULL_BALANCE = 10_000_000;
const SECOND = 'ADMIN_CASHOUT_SECOND_TRANSACTION';
const CONFLICT = 'ADMIN_CASHOUT_OUTCOME_CONFLICT';

let admin: TestAdmin;
let superAdmin: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = FULL_BALANCE;
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1bis-v' });
    superAdmin = await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-vs' });
});
after(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = FULL_BALANCE;
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, superAdmin.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1bis-versements');
});

const delayedNotices = async (cashoutId: string) => outboxRows({ keyPrefix: `REFUND_DELAYED:${cashoutId}` });

async function assertPaidOnce(r: Refund): Promise<void> {
    assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'CONFIRME');
    assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    assert.equal(Number((await rowOf('payments', r.paymentId)).refunded_amount), r.amount, 'compté une seule fois');
}

/** Versement renvoyé par un administrateur, resté à envoyer faute de solde ; l'ancien envoi T1, dit échoué, réussit alors. */
async function blockedByOldSend(label: string): Promise<{ r: Refund; t1: string }> {
    const r = await ticketRefund(label);
    const t1 = await sendPending(r.cashoutId);
    fakePay().setTransactionStatus(t1, 'FAILED');
    fakePay().balance = 0;
    try {
        await resend(admin, r.cashoutId);
    } finally {
        fakePay().balance = FULL_BALANCE;
    }
    const waiting = await rowOf('cashouts', r.cashoutId);
    assert.deepEqual([waiting.status, waiting.blocked_reason, waiting.samirpay_transaction_id], ['A_ENVOYER', 'SOLDE_INSUFFISANT', null], 'précondition : à envoyer, il repartirait tout seul');
    assert.deepEqual(await secondTransaction(r.cashoutId, t1), { second: true, status: 'A_ENVOYER' });
    return { r, t1 };
}

describe('1. R-4 — seconde transaction sur un versement pas encore parti', () => {
    test('bloqué aussitôt, administrateurs prévenus ; ni la tâche, ni un envoi direct, ni une écriture automatique ne le font partir', async () => {
        const { r, t1 } = await blockedByOldSend('bis-r4');
        await ageCashout(r.cashoutId, 10);
        await cronOk();
        await cronOk();
        assert.equal(sendsTo(r.buyer.phone9), 1, 'solde suffisant, versement ancien : la tâche ne l’envoie pas');
        assert.deepEqual(await CashoutService.send(r.cashoutId), { status: 'A_ENVOYER', skipped: 'BLOCKED' });
        // Ce que ferait un code qui lève un blocage « solde insuffisant » : la base garde le motif
        const { error } = await service.from('cashouts').update({ blocked_reason: null }).eq('id', r.cashoutId);
        assert.equal(error, null, error?.message);
        assert.equal((await rowOf('cashouts', r.cashoutId)).blocked_reason, 'SECONDE_TRANSACTION');

        assert.deepEqual(await noticesTo(admin, SECOND, r.cashoutId), THREE_CHANNELS);
        const [notice] = await outboxRows({ type: SECOND, userId: admin.userId, keyPrefix: `${SECOND}:${r.cashoutId}:${t1}` });
        assert.equal(notice.template_data.blocked, true, 'l’avis dit que le versement est bloqué');

        const line = await listedFor(admin, r.cashoutId);
        assert.deepEqual([line?.state, line?.can_resend, line?.can_mark_paid, line?.can_mark_not_sent], ['BLOQUE', 'AFTER_CHECK', true, false], JSON.stringify(line));
        assert.match(String(line?.block_label), /seconde transaction/);
        assert.match(String(line?.resend_warning), /peut-être déjà parti/);
        const refused = await clearAlert(admin, r.cashoutId);
        assert.deepEqual([refused.status, refused.body.code], [409, 'DECISION_REQUIRED'], 'il faut décider, pas seulement marquer vérifié');

        // La transaction T1 est bien celle du versement : marqué versé, une seule fois
        assert.deepEqual(await markPaid(admin, r.cashoutId, t1), { ok: true, status: 'CONFIRME' });
        await assertPaidOnce(r);
        assert.equal((await rowOf('cashouts', r.cashoutId)).blocked_reason, null);
        assert.ok((await alertsOf(r.cashoutId)).every((a) => a.cleared_by === admin.userId), 'la décision clôt l’alerte');
        assert.equal(await listedFor(admin, r.cashoutId), undefined);
        assert.equal(sendsTo(r.buyer.phone9), 1);
    });

    test('« Renvoyer » d’un administrateur le débloque et l’envoie une fois ; le même message reçu encore ne le rebloque pas', async () => {
        const { r, t1 } = await blockedByOldSend('bis-r4-renvoi');
        fakePay().balance = 0;
        try {
            assert.deepEqual(await resend(admin, r.cashoutId), { ok: false, status: 'A_ENVOYER' });
        } finally {
            fakePay().balance = FULL_BALANCE;
        }
        assert.equal((await rowOf('cashouts', r.cashoutId)).blocked_reason, 'SOLDE_INSUFFISANT', 'débloqué, il attend seulement le solde');
        await secondTransaction(r.cashoutId, t1);
        assert.equal((await rowOf('cashouts', r.cashoutId)).blocked_reason, 'SOLDE_INSUFFISANT', 'transaction déjà vérifiée');
        assert.deepEqual(await noticesTo(admin, SECOND, r.cashoutId), THREE_CHANNELS, 'pas de second avis');
        await ageCashout(r.cashoutId, 10);
        await cronOk();
        await assertPaidOnce(r);
        assert.equal(sendsTo(r.buyer.phone9), 2);
    });

    test('reçue pendant un envoi que SamirPay refuse faute de solde : le blocage reste, la tâche ne le renvoie pas', async () => {
        const r = await ticketRefund('bis-r4-vol');
        const other = randomUUID();
        const outcome = await withMode('insufficient', () => aroundGateway('sendCashout', async (args) => {
            if ((args[0] as Row).phoneNumber === r.buyer.phone9) await secondTransaction(r.cashoutId, other);
        }, () => CashoutService.send(r.cashoutId)));
        assert.equal(outcome.status, 'A_ENVOYER');
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.blocked_reason, row.send_started_at], ['SECONDE_TRANSACTION', null]);
        await ageCashout(r.cashoutId, 10);
        await cronOk();
        assert.equal(sendsTo(r.buyer.phone9), 1);
        assert.equal((await markPaid(admin, r.cashoutId, other)).status, 'CONFIRME');
        await assertPaidOnce(r);
    });
});

describe('2. M-4 et R-3 — issue contraire, ou aucune réponse', () => {
    const settle = async (r: Refund, outcome: string) => {
        const row = await rowOf('cashouts', r.cashoutId);
        const { data, error } = await service.rpc('cashout_settle', { p_cashout_id: r.cashoutId, p_outcome: outcome, p_detail: 'test', p_attempt: { transaction_id: row.samirpay_transaction_id } });
        assert.equal(error, null, error?.message);
        return data as Row;
    };

    test('versement réussi que SamirPay dit échoué : rien ne change, un avis et une ligne, puis « Marquer vérifié »', async () => {
        const r = await ticketRefund('bis-contraire');
        assert.equal((await CashoutService.send(r.cashoutId)).status, 'CONFIRME');
        for (let i = 0; i < 2; i++) assert.equal((await settle(r, 'ECHOUE')).code, 'ALREADY_FINAL');
        await assertPaidOnce(r);
        assert.deepEqual(await noticesTo(admin, CONFLICT, r.cashoutId), THREE_CHANNELS, 'un seul avis par versement');
        const line = await listedFor(admin, r.cashoutId);
        assert.deepEqual([line?.state, line?.state_label, line?.can_clear_alert, line?.can_resend, line?.can_mark_paid], ['A_VERIFIER', 'Issue contraire chez SamirPay', true, false, false], JSON.stringify(line));

        const short = await clearAlert(admin, r.cashoutId, 'court');
        assert.deepEqual([short.status, short.body.code], [400, 'REASON_REQUIRED']);
        const done = await clearAlert(admin, r.cashoutId);
        assert.deepEqual([done.status, done.body], [200, { ok: true }]);
        assert.equal(await listedFor(admin, r.cashoutId), undefined, 'la ligne est partie');
        assert.equal((await auditsOf('CASHOUT_ALERT_CLEARED', r.cashoutId)).length, 1);
        await assertPaidOnce(r);
        assert.deepEqual([(await clearAlert(admin, r.cashoutId)).body.code, (await settle(r, 'ECHOUE')).code], ['NOTHING_TO_CLEAR', 'ALREADY_FINAL']);
        assert.deepEqual(await noticesTo(admin, CONFLICT, r.cashoutId), THREE_CHANNELS, 'toujours un seul avis');
    });

    test('marqué versé pendant un envoi resté sans réponse : un avis, une ligne ; l’issue écrite reste', async () => {
        const r = await ticketRefund('bis-sans-reponse');
        const reference = newReference();
        await withMode('timeout', () => aroundGateway('sendCashout', async (args) => {
            if ((args[0] as Row).phoneNumber === r.buyer.phone9) await markPaid(admin, r.cashoutId, reference);
        }, () => CashoutService.send(r.cashoutId)));
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.status, row.samirpay_reference], ['CONFIRME', reference]);
        assert.deepEqual((await alertsOf(r.cashoutId)).map((a) => [a.kind, a.cause]), [['OUTCOME_CONFLICT', 'NO_ANSWER']]);
        assert.deepEqual(await noticesTo(admin, CONFLICT, r.cashoutId), THREE_CHANNELS);
        assert.equal((await listedFor(admin, r.cashoutId))?.state_label, 'Envoi resté sans réponse');
        await cronOk();
        assert.deepEqual(await noticesTo(admin, CONFLICT, r.cashoutId), THREE_CHANNELS);
        // I-1 : marqué versé sans preuve : la ligne reste tant que SamirPay ne dit pas « réussi » pour une transaction de ce versement
        assert.equal((await listedFor(admin, r.cashoutId))?.transaction_field, 'REQUIRED');
        const blind = await clearAlert(admin, r.cashoutId);
        assert.deepEqual([blind.status, blind.body.code], [400, 'TRANSACTION_REQUIRED']);
        assert.ok(await listedFor(admin, r.cashoutId), 'la ligne reste');
        const t = await paidElsewhere(r.buyer.phone9, r.amount);
        assert.deepEqual((await clearAlert(admin, r.cashoutId, undefined, t)).body, { ok: true });
        assert.equal(await listedFor(admin, r.cashoutId), undefined);
    });

    test('alerte d’un retrait : super-administrateur seul, mot de passe récent', async () => {
        const w = await withdrawal('bis-alerte');
        assert.equal((await CashoutService.send(w.cashoutId)).status, 'CONFIRME');
        await secondTransaction(w.cashoutId, randomUUID());
        assert.equal((await listedFor(admin, w.cashoutId))?.can_clear_alert, undefined, 'pas proposé à un administrateur');
        const refused = await clearAlert(admin, w.cashoutId);
        assert.deepEqual([refused.status, refused.body.code], [403, 'SUPERADMIN_ONLY']);
        const asked = await clearAlert(superAdmin, w.cashoutId);
        assert.deepEqual([asked.status, asked.body.code], [403, 'PASSWORD_CONFIRMATION_REQUIRED']);
        assert.equal((await clearAlert(await withPassword(superAdmin), w.cashoutId)).status, 200);
        // La base refuse aussi, sans la route
        await secondTransaction(w.cashoutId, randomUUID());
        const direct = async (who: TestAdmin) => ((await service.rpc('cashout_alert_clear', { p: { cashout_id: w.cashoutId, actor_id: who.userId, note: 'Appel direct sans session' } })).data as Row).code;
        assert.deepEqual([await direct(admin), await direct(superAdmin)], ['SUPERADMIN_ONLY', 'PASSWORD_CONFIRMATION_REQUIRED']);
        assert.equal((await clearAlert(superAdmin, w.cashoutId)).status, 200);
    });
});

describe('3. M-2 — chaque avis mène à une ligne ; jamais « retardé » à une personne payée', () => {
    test('refus connu, pas encore écrit : dans la liste dès qu’il existe, sans bouton ; parti une fois appliqué', async () => {
        const w = await withdrawal('bis-refus');
        await withRpcFailure('cashout_settle', (a) => a.p_cashout_id === w.cashoutId, () => withMode('rejected', () => CashoutService.send(w.cashoutId)));
        assert.equal((await rowOf('cashouts', w.cashoutId)).provider_status, 'REFUS_A_APPLIQUER');
        const line = await listedFor(superAdmin, w.cashoutId);
        assert.deepEqual([line?.state_label, line?.can_resend, line?.can_mark_paid, line?.can_clear_alert], ['Refus à enregistrer', false, false, undefined], JSON.stringify(line));
        await cronOk();
        assert.equal(await listedFor(superAdmin, w.cashoutId), undefined);
        assert.equal((await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`).length, 1, 'rendu une fois');
    });

    test('versé chez SamirPay mais issue non écrite : signalé aux administrateurs, jamais « retardé » au client ; ligne « Issue à enregistrer »', async () => {
        const r = await ticketRefund('bis-paye');
        const t = await sendPending(r.cashoutId);
        fakePay().setTransactionStatus(t, 'SUCCESS');
        await ageCashout(r.cashoutId, 40, 'sent_at');
        // La tâche lit « réussi », n'arrive pas à l'écrire, puis signale le retard dans le même passage
        await withRpcFailure('cashout_settle', (a) => a.p_cashout_id === r.cashoutId, cronOk);
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.status, row.provider_status], ['ENVOYE', 'SUCCESS']);
        assert.ok(row.delay_flagged_at, 'précondition : signalé en retard');
        assert.deepEqual(await noticesTo(admin, 'ADMIN_CASHOUT_TO_RESUME', r.cashoutId), THREE_CHANNELS);
        assert.deepEqual(await delayedNotices(r.cashoutId), [], 'le client est déjà payé');
        await cronOk();
        await assertPaidOnce(r);
    });

    test('issue écrite, effets absents : dans la liste, puis repris', async () => {
        const r = await ticketRefund('bis-effets');
        const now = new Date().toISOString();
        const { error } = await service.from('cashouts').update({ status: 'CONFIRME', send_started_at: now, sent_at: now, confirmed_at: now, samirpay_transaction_id: randomUUID(), provider_status: 'SUCCESS' }).eq('id', r.cashoutId);
        assert.equal(error, null, error?.message);
        assert.equal((await listedFor(admin, r.cashoutId))?.state_label, 'Issue à enregistrer');
        // Reprise en échec alors qu'un retard était déjà signalé : avis propre aux administrateurs, une fois ; rien au client
        await inRolledBackTransaction(async (c) => {
            await c.query('UPDATE public.cashouts SET delay_flagged_at = now() WHERE id = $1', [r.cashoutId]);
            await c.query('ALTER FUNCTION public.cashout_finalize(uuid, text, text) RENAME TO cashout_finalize_vraie');
            await c.query(`CREATE FUNCTION public.cashout_finalize(p_cashout_id uuid, p_outcome text, p_detail text) RETURNS jsonb LANGUAGE plpgsql AS $f$ BEGIN RAISE EXCEPTION 'effets en panne (test)'; END; $f$`);
            const count = async (like: string) => Number((await c.query('SELECT count(*) AS n FROM public.notification_outbox WHERE idempotency_key LIKE $1 AND recipient_user_id = ANY ($2)', [like, [admin.userId, r.buyer.userId]])).rows[0].n);
            const mine = `ADMIN_CASHOUT_TO_RESUME:${r.cashoutId}:%:EFFETS:%`;
            const before = await count(`REFUND_DELAYED:${r.cashoutId}%`);
            for (let i = 0; i < 2; i++) await c.query('SELECT public.cashouts_effects_resume(1000)');
            assert.equal(await count(mine), 3, 'un avis, trois canaux, une seule fois');
            assert.equal(await count(`REFUND_DELAYED:${r.cashoutId}%`), before, 'rien au client');
        });
        await cronOk();
        await assertPaidOnce(r);
        assert.equal(await listedFor(admin, r.cashoutId), undefined);
        assert.deepEqual(await delayedNotices(r.cashoutId), []);
    });

    test('témoin : un versement bloqué dont rien n’est parti dit toujours « retardé » au client', async () => {
        const r = await ticketRefund('bis-temoin');
        fakePay().balance = 0;
        try {
            await CashoutService.send(r.cashoutId);
        } finally {
            fakePay().balance = FULL_BALANCE;
        }
        assert.ok((await delayedNotices(r.cashoutId)).length > 0);
        await ageCashout(r.cashoutId, 10);
        await cronOk();
        await assertPaidOnce(r);
    });
});

describe('4. M-3 — INCERTAIN avec identifiant, relu par la tâche', () => {
    test('encore en cours : inchangé, date gardée ; réussi : versé, sans nouvel envoi', async () => {
        const r = await ticketRefund('bis-incertain');
        const t = await uncertainWithId(r.cashoutId);
        const since = (await rowOf('cashouts', r.cashoutId)).updated_at;
        await cronOk();
        const waiting = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([waiting.status, waiting.updated_at], ['INCERTAIN', since], '« Depuis le » ne bouge pas');
        fakePay().setTransactionStatus(t, 'SUCCESS');
        await cronOk();
        await assertPaidOnce(r);
        assert.equal(sendsTo(r.buyer.phone9), 1);
    });

    test('échoué : rien n’est rendu ni refusé, la ligne dit « SamirPay dit échoué » et attend une décision', async () => {
        const w = await withdrawal('bis-incertain');
        fakePay().setTransactionStatus(await uncertainWithId(w.cashoutId), 'FAILED');
        const since = (await rowOf('cashouts', w.cashoutId)).updated_at;
        await cronOk();
        await cronOk();
        const row = await rowOf('cashouts', w.cashoutId);
        assert.deepEqual([row.status, row.provider_status, row.updated_at], ['INCERTAIN', 'FAILED', since]);
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PROCESSING');
        assert.deepEqual((await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`), []);
        assert.equal((await auditsOf('CASHOUT_TO_DECIDE', w.cashoutId)).length, 1, 'journalisé une fois');
        const line = await listedFor(superAdmin, w.cashoutId);
        assert.deepEqual([line?.state, line?.block_label, line?.can_resend], ['INCERTAIN', 'SamirPay dit « échoué »', 'AFTER_CHECK'], JSON.stringify(line));
        fakePay().setTransactionStatus(String(row.samirpay_transaction_id), 'SUCCESS');
        await cronOk();
        assert.equal((await rowOf('withdrawals', w.withdrawalId)).status, 'PAID');
    });

    test('sans identifiant : jamais relu, toujours INCERTAIN', async () => {
        const r = await ticketRefund('bis-incertain-sans');
        assert.equal((await withMode('timeout', () => CashoutService.send(r.cashoutId))).status, 'INCERTAIN');
        await cronOk();
        assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'INCERTAIN');
        assert.equal(sendsTo(r.buyer.phone9), 1);
        await markPaid(admin, r.cashoutId, newReference());
    });
});

describe('5. R-1 — « Constater non versé » quand une transaction est connue', () => {
    test('bouton retiré et constat refusé par la base ; sans transaction connue, toujours possible', async () => {
        const known = await ticketRefund('bis-connu');
        const blind = await ticketRefund('bis-inconnu');
        for (const r of [known, blind]) assert.equal((await withMode('timeout', () => CashoutService.send(r.cashoutId))).status, 'INCERTAIN');
        const t = randomUUID();
        await secondTransaction(known.cashoutId, t);
        assert.deepEqual([(await listedFor(superAdmin, known.cashoutId))?.can_mark_not_sent, (await listedFor(superAdmin, blind.cashoutId))?.can_mark_not_sent], [false, true]);
        await withPassword(superAdmin);
        const notSent = (r: Refund) => post('../../app/api/admin/cashouts/[id]/not-sent/route', `/api/admin/cashouts/${r.cashoutId}/not-sent`, superAdmin, r.cashoutId, { reference: 'SUP-LP1BIS', reason: 'Constat du support SamirPay (test)' });
        const refused = await notSent(known);
        assert.deepEqual([refused.status, refused.body.code], [409, 'PROVIDER_ID_KNOWN'], JSON.stringify(refused.body));
        assert.equal((await rowOf('cashouts', known.cashoutId)).status, 'INCERTAIN');
        assert.equal((await notSent(blind)).status, 200);
        await markPaid(admin, known.cashoutId, t);
        await assertPaidOnce(known);
    });
});

describe('6. R-2 — référence TX… saisie à la main', () => {
    test('SamirPay rend cette référence avec l’envoi : même transaction, aucun avis ; sinon, un avis', async () => {
        for (const returned of [true, false]) {
            const r = await ticketRefund(`bis-ref-${returned ? 'rendue' : 'tue'}`);
            const reference = newReference();
            const isMine = (args: unknown[]) => (args[0] as Row).phoneNumber === r.buyer.phone9;
            await aroundGateway('sendCashout', async (args) => {
                if (isMine(args)) await markPaid(admin, r.cashoutId, reference);
            }, () => CashoutService.send(r.cashoutId), (reply, args) => (returned && isMine(args) ? { ...reply, reference } : reply));
            await assertPaidOnce(r);
            assert.deepEqual(await noticesTo(admin, SECOND, r.cashoutId), returned ? [] : THREE_CHANNELS, returned ? 'référence reconnue' : 'référence inconnue de l’envoi');
            assert.equal((await listedFor(admin, r.cashoutId))?.can_clear_alert, returned ? undefined : true);
            if (!returned) assert.equal((await clearAlert(admin, r.cashoutId)).status, 200);
        }
    });
});
