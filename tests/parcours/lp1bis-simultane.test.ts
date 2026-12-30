/**
 * Lot P1-bis (point 2 et M-8, docs/audit/lot-p1bis.md) — deux actions en même temps sur un même versement : l'argent part une
 * seule fois. Les appels au faux SamirPay se donnent rendez-vous (`meeting`) : les deux chemins ont donc lu le même état avant
 * d'écrire ; une attente de verrou est vue dans la base (waitForLockWaiters).
 *  1. deux reprises de la tâche ; 2. reprise et envoi direct ; 3. deux « Renvoyer » ; 4. décision pendant la tâche.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { PublicError } from '../../lib/api/public-error';
import { CashoutService } from '../../lib/payments/cashout.service';
import { openConcurrentClient, waitForLockWaiters } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { ledgerOf } from './finance-helpers';
import type { TestAdmin } from './notif-helpers';
import { fakePay, service, setFakeMode } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { ageCashout, auditsOf, cronOk, rowOf, sendsTo, ticketRefund, withdrawal, type Refund, type Row } from './lp1-aides';
import { alertsOf, aroundGateway, markPaid, meeting, newReference, resend, secondTransaction, sendPending, withMode } from './lp1bis-aides';

let admin: TestAdmin;
let other: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1bis-sim-a' });
    other = await newAdminWith(['refunds.manage'], { label: 'lp1bis-sim-b' });
    await cronOk(); // versements à reprendre laissés par d'autres suites
});
after(async () => {
    setFakeMode('cashoutMode', 'success');
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, other.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1bis-simultane');
});

async function assertPaidOnce(r: Refund, sends = 1): Promise<void> {
    const row = await rowOf('cashouts', r.cashoutId);
    assert.equal(row.status, 'CONFIRME');
    assert.equal(row.attempt_count, sends, 'une réservation par envoi');
    assert.equal(sendsTo(r.buyer.phone9), sends, 'envois demandés à SamirPay');
    assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
    assert.equal(Number((await rowOf('payments', r.paymentId)).refunded_amount), r.amount);
}

const codeOf = (x: PromiseSettledResult<unknown>): string => (x.status === 'fulfilled' ? 'OK' : x.reason instanceof PublicError ? x.reason.code ?? 'SANS CODE' : String(x.reason));

describe('1 et 2. Reprises et envoi direct', () => {
    test('deux reprises en parallèle : un seul envoi par versement', async () => {
        const refunds = [await ticketRefund('sim-rep-a'), await ticketRefund('sim-rep-b')];
        for (const r of refunds) await ageCashout(r.cashoutId, 10);
        const meet = meeting(2);
        const out = await aroundGateway('getSolde', meet, () => Promise.all([CashoutService.resumeUnsent(1000), CashoutService.resumeUnsent(1000)]));
        for (const o of out) assert.ok(o.checked >= 2, `les deux reprises ont vu les versements : ${JSON.stringify(out)}`);
        for (const r of refunds) await assertPaidOnce(r);
    });

    test('deux reprises des effets en parallèle : retrait rendu une seule fois', async () => {
        const w = await withdrawal('sim-effets');
        const { error } = await service.from('cashouts').update({ status: 'ECHOUE', send_started_at: new Date().toISOString(), provider_status: 'REJECTED' }).eq('id', w.cashoutId);
        assert.equal(error, null, error?.message);
        const holder = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-effets' });
        try {
            // La première reprise tient la ligne ; la seconde la saute, au lieu de l'appliquer une fois de plus
            await holder.query('SELECT public.cashouts_effects_resume(1000)');
            await CashoutService.resumeEffects(1000);
            await holder.commit();
        } finally {
            await holder.close();
        }
        await CashoutService.resumeEffects(1000);
        assert.equal((await ledgerOf(w.partner.userId, 'ORGANISATEUR')).filter((l) => l.source_key === `RETRAIT-ANN-${w.withdrawalId}`).length, 1);
        assert.equal((await auditsOf('CASHOUT_EFFECTS_RESUMED', w.cashoutId)).length, 1);
    });

    test('reprise de la tâche et envoi direct : un seul envoi', async () => {
        const r = await ticketRefund('sim-direct');
        await ageCashout(r.cashoutId, 10);
        const meet = meeting(2);
        const [, direct] = await aroundGateway('getSolde', meet, () => Promise.all([CashoutService.resumeUnsent(1000), CashoutService.send(r.cashoutId)]));
        assert.ok(direct.status === 'CONFIRME' || direct.skipped === 'ALREADY_CLAIMED', JSON.stringify(direct));
        await assertPaidOnce(r);
    });
});

describe('3. Deux « Renvoyer » en même temps', () => {
    test('les deux ont lu « échoué » : le second est refusé, un seul nouvel envoi', async () => {
        const r = await ticketRefund('sim-renvoi');
        const t1 = await sendPending(r.cashoutId);
        fakePay().setTransactionStatus(t1, 'FAILED');
        const meet = meeting(2);
        const both = await withMode('pending', () => aroundGateway('checkTransactionStatus', async (args) => {
            if (args[0] === t1) await meet();
        }, () => Promise.allSettled([resend(admin, r.cashoutId), resend(other, r.cashoutId)])));
        assert.deepEqual(both.map(codeOf).sort(), ['OK', 'STALE_ATTEMPT']);
        const row = await rowOf('cashouts', r.cashoutId);
        assert.deepEqual([row.status, sendsTo(r.buyer.phone9)], ['ENVOYE', 2], 'le premier envoi, puis un seul renvoi');
        assert.equal((await auditsOf('CASHOUT_RESENT', r.cashoutId)).length, 1);
        fakePay().setTransactionStatus(String(row.samirpay_transaction_id), 'SUCCESS');
        await cronOk();
        await assertPaidOnce(r, 2);
    });

    test('le premier est allé jusqu’au bout pendant la lecture du second : le second ne touche à rien, même si le nouvel envoi a échoué', async () => {
        for (const mode of ['pending', 'success', 'rejected'] as const) {
            const r = await ticketRefund(`sim-renvoi-${mode}`);
            const t1 = await sendPending(r.cashoutId);
            fakePay().setTransactionStatus(t1, 'FAILED');
            let first = true;
            let between: Row = {};
            await assert.rejects(aroundGateway('checkTransactionStatus', async (args) => {
                if (args[0] !== t1 || !first) return;
                first = false;
                await withMode(mode, () => resend(other, r.cashoutId));
                between = await rowOf('cashouts', r.cashoutId);
            }, () => resend(admin, r.cashoutId)), (err: unknown) => {
                assert.ok(err instanceof PublicError, String(err));
                assert.equal(err.code, mode === 'success' ? 'ALREADY_FINAL' : 'STALE_ATTEMPT');
                assert.equal(err.status, 409);
                return true;
            });
            assert.deepEqual(await rowOf('cashouts', r.cashoutId), between, `${mode} : ligne inchangée`);
            assert.equal(sendsTo(r.buyer.phone9), 2);
            if (mode === 'pending') fakePay().setTransactionStatus(String(between.samirpay_transaction_id), 'SUCCESS');
            if (mode === 'rejected') assert.deepEqual(await resend(admin, r.cashoutId), { ok: true, status: 'CONFIRME' }, 'décision refaite sur la ligne relue');
            await cronOk();
            await assertPaidOnce(r, mode === 'rejected' ? 3 : 2);
        }
    });

    test('en base : le second attend le verrou du premier, puis est refusé ; sans l’envoi relu, toute décision est refusée', async () => {
        const r = await ticketRefund('sim-verrou');
        const t1 = await sendPending(r.cashoutId);
        const decision = (who: TestAdmin, seen: Row = { seen_attempt: 1, seen_transaction_id: t1 }) => [JSON.stringify({
            cashout_id: r.cashoutId, actor_id: who.userId, action: 'RESEND', reason: 'Renvoi demandé (test du lot P1-bis)', provider_status: 'FAILED', ...seen,
        })];
        const sql = 'SELECT public.cashout_admin_decide($1::jsonb) AS r';
        const a = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-a' });
        const b = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-b' });
        try {
            for (const seen of [{}, { seen_attempt: 1 }, { seen_attempt: 0, seen_transaction_id: t1 }, { seen_attempt: 1, seen_transaction_id: newReference() }]) {
                const none = { seen_attempt: undefined, seen_transaction_id: undefined, ...seen };
                assert.equal((await a.query<{ r: Row }>(sql, decision(admin, none))).rows[0].r.code, 'STALE_ATTEMPT', JSON.stringify(seen));
            }
            assert.equal((await a.query<{ r: Row }>(sql, decision(admin))).rows[0].r.ok, true);
            const pending = b.query<{ r: Row }>(sql, decision(other));
            await waitForLockWaiters([b.pid]);
            await a.commit();
            assert.equal((await pending).rows[0].r.code, 'STALE_ATTEMPT');
            await b.commit();
        } finally {
            await a.close();
            await b.close();
        }
        assert.equal((await CashoutService.send(r.cashoutId)).status, 'CONFIRME');
        await assertPaidOnce(r, 2);
    });
});

describe('4. Décision d’un administrateur pendant la tâche', () => {
    test('« Marquer versé » entre la lecture du solde et l’envoi : rien ne part', async () => {
        // La reprise lit le solde avant la ligne ; l'envoi direct lit la ligne, puis le solde : seule sa réservation l'arrête
        for (const path of ['reprise', 'envoi'] as const) {
            const r = await ticketRefund(`sim-marque-${path}`);
            await ageCashout(r.cashoutId, 10);
            let done = false;
            await aroundGateway('getSolde', async () => {
                if (done) return;
                done = true;
                await markPaid(admin, r.cashoutId, newReference());
            }, async () => (path === 'reprise' ? CashoutService.resumeUnsent(1000) : CashoutService.send(r.cashoutId)));
            assert.ok(done);
            assert.equal(sendsTo(r.buyer.phone9), 0, path);
            assert.equal((await rowOf('refunds', r.refundId)).status, 'PROCESSED');
            assert.deepEqual(await alertsOf(r.cashoutId), []);
        }
    });

    test('« Marquer versé » pendant que la tâche relit le même envoi, réussi : compté une fois, aucune alerte', async () => {
        const r = await ticketRefund('sim-marque-lu');
        const t1 = await sendPending(r.cashoutId);
        fakePay().setTransactionStatus(t1, 'SUCCESS');
        let done = false;
        await aroundGateway('checkTransactionStatus', async (args) => {
            if (args[0] !== t1 || done) return;
            done = true;
            await markPaid(admin, r.cashoutId, t1);
        }, () => CashoutService.confirmSent(1000));
        await assertPaidOnce(r);
        assert.deepEqual(await alertsOf(r.cashoutId), []);
    });

    test('seconde transaction signalée entre la lecture du solde et l’envoi : la réservation échoue, rien ne part', async () => {
        const r = await ticketRefund('sim-seconde');
        const t = newReference();
        let done = false;
        const out = await aroundGateway('getSolde', async () => {
            if (done) return;
            done = true;
            await secondTransaction(r.cashoutId, t);
        }, () => CashoutService.send(r.cashoutId));
        assert.deepEqual(out, { status: 'A_ENVOYER', skipped: 'ALREADY_CLAIMED' });
        assert.equal(sendsTo(r.buyer.phone9), 0);
        assert.equal((await rowOf('cashouts', r.cashoutId)).blocked_reason, 'SECONDE_TRANSACTION');
        await markPaid(admin, r.cashoutId, t);
    });
});
