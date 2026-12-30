/**
 * Lot P1, défaut D1 — un paiement en erreur ne bloque plus la tâche de rapprochement (docs/audit/lot-p1.md).
 *  1. un paiement qui lève une erreur n'empêche ni les paiements suivants, ni les succès tardifs, ni les versements, ni les
 *     alertes de retard ; l'échec est compté ;
 *  2. il attend avant d'être réessayé, passe derrière les autres, alerte les administrateurs au troisième échec (une fois), et
 *     son compte repart de zéro une fois vérifié ;
 *  2 ter. au plus une alerte par heure : les paiements qui échouent ensuite sont groupés dans la suivante (I-1) ;
 *  3. une étape entière en panne n'arrête pas les autres ; le passage répond 500 et la nomme ;
 *  4. le passage tient en 45 s même quand SamirPay est lent, et le reste est fait aux passages suivants.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { CashoutService } from '../../lib/payments/cashout.service';
import { PASS_LIMIT_MS } from '../../lib/payments/pass-budget';
import { SamirPayError } from '../../lib/samirpay/types';
import { inRolledBackTransaction } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { authed } from './acces-helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { createSaleEvent, fakePay, importModule, paymentById, providerSays, service, setFakeMode, type PaymentRow, type SaleEvent } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { ageCashout, agedPayment, auditsOf, cronOk, endAlertPause, endWait, rowOf, runCron, sendsTo, ticketRefund, watchOf, withRpcFailure, type Row } from './lp1-aides';

let ev: SaleEvent;
let admin: TestAdmin;
let plainAdmin: TestAdmin;
/** Paiement cassé du cas 1, repris par le cas 2. */
let broken: PaymentRow;

const confirmOf = (id: string) => (args: Row): boolean => args.p_payment_id === id;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    ev = await createSaleEvent('lp1-rapprochement', [{ name: 'Standard', price: 2_500, total: 200 }]);
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1-d1' });
    plainAdmin = await newAdminWith(['payments.read'], { label: 'lp1-d1-sans' });
    await endAlertPause();
    await cronOk(); // paiements en attente laissés par d'autres suites, signalés s'il y en a
});

after(async () => {
    setFakeMode('cashoutMode', 'success');
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, plainAdmin.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1-rapprochement');
});

/** Succès tardif : paiement expiré, réservation rendue, que SamirPay dit maintenant payé. */
async function latePayment(label: string): Promise<PaymentRow> {
    const { payment } = await agedPayment(ev, label, 90);
    const { error } = await service.rpc('payment_release', { p_payment_id: payment.id, p_status: 'EXPIRED', p_reason: 'PENDING_TOO_OLD' });
    assert.equal(error, null, error?.message);
    providerSays(payment, 'SUCCESS');
    return payment;
}

/** Versement envoyé, encore « en attente » chez SamirPay. */
async function sentRefund(label: string) {
    const r = await ticketRefund(label);
    setFakeMode('cashoutMode', 'pending');
    try {
        assert.equal((await CashoutService.send(r.cashoutId)).status, 'ENVOYE', 'précondition : envoyé');
    } finally {
        setFakeMode('cashoutMode', 'success');
    }
    return { ...r, transactionId: String((await rowOf('cashouts', r.cashoutId)).samirpay_transaction_id) };
}

async function stuckAlerts(who: TestAdmin): Promise<string[]> {
    return (await outboxRows({ type: 'ADMIN_PAYMENTS_STUCK', userId: who.userId })).map((r) => r.channel).sort();
}

async function listed(paymentId: string): Promise<Row | undefined> {
    const { GET } = await importModule('../../app/api/admin/refunds/route');
    const res: Response = await GET(authed('/api/admin/refunds?state=to_retry', 'GET', admin));
    const body = (await res.json()) as { items: Row[] };
    assert.equal(res.status, 200, JSON.stringify(body));
    return body.items.find((i) => i.id === paymentId);
}

describe('D1 — un paiement en erreur ne bloque plus rien', () => {
    test('1. les paiements suivants, les succès tardifs, les versements et les alertes de retard passent quand même', async () => {
        broken = (await agedPayment(ev, 'casse', 40)).payment;
        const next = (await agedPayment(ev, 'suivant', 20)).payment;
        const late = await latePayment('tardif');
        const paid = await sentRefund('d1-paye');
        const slow = await sentRefund('d1-lent');
        providerSays(broken, 'SUCCESS');
        providerSays(next, 'SUCCESS');
        fakePay().setTransactionStatus(paid.transactionId, 'SUCCESS');
        await ageCashout(slow.cashoutId, 40, 'sent_at');

        const { value: body, hits } = await withRpcFailure('payment_confirm', confirmOf(broken.id), cronOk);
        assert.equal(hits, 1, 'précondition : la confirmation du paiement cassé a bien échoué, une fois');
        assert.equal((await paymentById(broken.id)).status, 'PENDING', 'paiement cassé laissé tel quel');
        assert.equal((await paymentById(next.id)).status, 'SUCCESS', 'paiement suivant confirmé');
        assert.equal((await paymentById(late.id)).status, 'SUCCESS', 'succès tardif confirmé');
        assert.equal((await rowOf('cashouts', paid.cashoutId)).status, 'CONFIRME', 'versement confirmé');
        assert.equal((await rowOf('refunds', paid.refundId)).status, 'PROCESSED', 'remboursement clos');
        assert.ok((await rowOf('cashouts', slow.cashoutId)).delay_flagged_at, 'versement en retard signalé');
        assert.ok(Number(body.pending_error) >= 1, `erreur comptée : ${JSON.stringify(body)}`);

        const watch = await watchOf(broken.id);
        assert.equal(watch?.failures, 1);
        assert.match(String(watch?.last_error), /panne simulée/);
        assert.ok(Date.parse(String(watch?.next_attempt_at)) > Date.now() + 3 * 60_000, 'prochain essai dans plusieurs minutes');
        assert.equal(await watchOf(next.id), null, 'aucun suivi pour un paiement sans problème');
        // fin du second versement, pour ne pas laisser d'argent en route
        fakePay().setTransactionStatus(slow.transactionId, 'SUCCESS');
        await cronOk();
        assert.equal((await rowOf('cashouts', slow.cashoutId)).status, 'CONFIRME');
    });

    test('2. il attend, passe derrière les autres, alerte au troisième échec, une fois ; vérifié, son compte repart de zéro', async () => {
        const failing = () => withRpcFailure('payment_confirm', confirmOf(broken.id), cronOk);
        assert.equal((await failing()).hits, 0, 'pas réessayé avant la fin de l’attente');

        // Même sans attente, il ne repasse pas en tête : la dernière tentative la plus ancienne passe d'abord
        const fresh = (await agedPayment(ev, 'frais', 15)).payment;
        const { data: queue, error } = await service.rpc('payments_reconcile_due', {
            p_kind: 'PENDING', p_before: new Date().toISOString(), p_after: null, p_limit: 1000, p_now: new Date(Date.now() + 3600_000).toISOString(),
        });
        assert.equal(error, null, error?.message);
        const order = (queue as { payment: { id: string } }[]).map((q) => q.payment.id);
        assert.ok(order.includes(broken.id) && order.includes(fresh.id), 'les deux paiements sont dans la file');
        assert.ok(order.indexOf(fresh.id) < order.indexOf(broken.id), 'le paiement jamais vérifié passe avant le paiement en échec, pourtant plus ancien');
        providerSays(fresh, 'SUCCESS');

        await endWait(broken.id);
        assert.equal((await failing()).hits, 1);
        assert.equal((await watchOf(broken.id))?.failures, 2);
        assert.deepEqual(await stuckAlerts(admin), [], 'aucune alerte avant le troisième échec');
        await endAlertPause(); // alerte récente laissée par une autre suite
        await endWait(broken.id);
        const { value: third } = await failing();
        assert.equal((await watchOf(broken.id))?.failures, 3);
        assert.equal(third.payments_stuck_alerted, 1, JSON.stringify(third));
        assert.deepEqual(await stuckAlerts(admin), ['EMAIL', 'IN_APP', 'PUSH'], 'un avis, trois canaux');
        assert.deepEqual(await stuckAlerts(plainAdmin), [], 'rien sans le droit des remboursements');
        assert.equal((await auditsOf('PAYMENT_RECONCILE_STUCK', broken.id)).length, 1, 'ligne du journal');
        assert.equal((await listed(broken.id))?.state_label, '3 essais ou plus en échec', 'l’avis mène à une ligne qui existe');

        await endWait(broken.id);
        await failing();
        assert.equal((await watchOf(broken.id))?.failures, 4);
        assert.equal((await stuckAlerts(admin)).length, 3, 'pas de second avis pour la même série');

        await endWait(broken.id);
        await cronOk();
        assert.equal((await paymentById(broken.id)).status, 'SUCCESS', 'confirmé dès que la panne cesse');
        const healed = await watchOf(broken.id);
        assert.deepEqual([healed?.failures, healed?.next_attempt_at, healed?.failures_alerted_at], [0, null, null]);
        assert.equal(await listed(broken.id), undefined, 'plus dans la liste');
    });

    test('2 ter. pendant une panne, une alerte par heure au plus ; les paiements suivants partent groupés dans la suivante', async () => {
        const failThrice = async (id: string) => {
            for (let i = 0; i < 3; i++) {
                const { error } = await service.rpc('payment_reconcile_failed', { p_payment_id: id, p_error: 'panne (test)' });
                assert.equal(error, null, error?.message);
            }
        };
        const notices = async () => (await outboxRows({ type: 'ADMIN_PAYMENTS_STUCK', userId: admin.userId, channel: 'IN_APP' })).map((r) => Number((r.template_data as Row).count));
        const known = (await notices()).length;
        const [a, b, c] = [(await agedPayment(ev, 'heure-a', 20)).payment, (await agedPayment(ev, 'heure-b', 20)).payment, (await agedPayment(ev, 'heure-c', 20)).payment];

        await endAlertPause();
        await failThrice(a.id);
        assert.equal((await cronOk()).payments_stuck_alerted, 1);
        // Passage suivant : un deuxième paiement atteint 3 échecs
        await failThrice(b.id);
        assert.equal((await cronOk()).payments_stuck_alerted, 0, 'moins d’une heure après : pas de nouvel avis');
        assert.equal((await watchOf(b.id))?.failures_alerted_at, null, 'il reste à signaler');
        // Le premier est vérifié : l'heure du dernier avis n'est pas oubliée pour autant
        providerSays(a, 'SUCCESS');
        await endWait(a.id);
        await failThrice(c.id);
        assert.equal((await cronOk()).payments_stuck_alerted, 0);
        assert.equal((await paymentById(a.id)).status, 'SUCCESS');
        assert.equal((await notices()).length, known + 1, 'un seul avis pendant l’heure');
        assert.deepEqual(await auditsOf('PAYMENT_RECONCILE_STUCK', b.id), []);

        await endAlertPause();
        assert.equal((await cronOk()).payments_stuck_alerted, 2, 'les deux suivants, ensemble');
        assert.deepEqual((await notices()).slice(known), [1, 2], 'deux avis en tout ; le second en compte deux');
        assert.equal((await auditsOf('PAYMENT_RECONCILE_STUCK', b.id)).length, 1);
        assert.equal((await cronOk()).payments_stuck_alerted, 0);
        for (const p of [b, c]) {
            providerSays(p, 'SUCCESS');
            await endWait(p.id);
        }
        await cronOk();
        for (const p of [b, c]) assert.equal((await paymentById(p.id)).status, 'SUCCESS');
    });

    test('2 bis. attente croissante : 4, 9, 19, 29 puis 29 minutes ; un statut illisible compte comme un échec', async () => {
        const { payment } = await agedPayment(ev, 'illisible', 20);
        const waits = await inRolledBackTransaction(async (c) => {
            const at = '2030-01-01T00:00:00Z';
            const out: number[] = [];
            for (let i = 0; i < 5; i++) {
                await c.query('SELECT public.payment_reconcile_failed($1, $2, $3)', [payment.id, 'essai', at]);
                out.push(Number((await c.query(`SELECT extract(epoch FROM next_attempt_at - $2::timestamptz) / 60 AS m FROM public.payment_watch WHERE payment_id = $1`, [payment.id, at])).rows[0].m));
            }
            return out;
        });
        assert.deepEqual(waits, [4, 9, 19, 29, 29]);

        const fake = fakePay();
        const original = fake.checkTransactionStatus;
        fake.checkTransactionStatus = async function (this: unknown, id: string) {
            if (id === payment.external_transaction_id) throw new SamirPayError('UNCERTAIN', 'Statut indisponible (simulation)');
            return original.call(fake, id);
        };
        try {
            assert.ok(Number((await cronOk()).pending_provider_unavailable) >= 1);
        } finally {
            fake.checkTransactionStatus = original;
        }
        assert.equal((await watchOf(payment.id))?.failures, 1);
        await endWait(payment.id);
        providerSays(payment, 'CANCELLED');
        await cronOk();
        assert.equal((await paymentById(payment.id)).status, 'CANCELLED');
    });

    test('3. une étape entière en panne : les autres tournent, le passage répond 500 et la nomme', async () => {
        const ok = (await agedPayment(ev, 'etape', 20)).payment;
        providerSays(ok, 'SUCCESS');
        const sent = await sentRefund('d1-etape');
        fakePay().setTransactionStatus(sent.transactionId, 'SUCCESS');
        const { value } = await withRpcFailure('payments_reconcile_due', (a) => a.p_kind === 'LATE', runCron);
        assert.equal(value.status, 500, JSON.stringify(value.body));
        assert.deepEqual([value.body.ok, value.body.failed_steps], [false, ['succès tardifs']]);
        assert.equal((await paymentById(ok.id)).status, 'SUCCESS', 'paiement en attente confirmé');
        assert.equal((await rowOf('cashouts', sent.cashoutId)).status, 'CONFIRME', 'versement confirmé');
    });

    test('4. SamirPay lent (4 s par lecture, 15 s par envoi) : arrêt propre avant 45 s, le reste aux passages suivants', async () => {
        const mine: PaymentRow[] = [];
        for (let i = 0; i < 12; i++) mine.push((await agedPayment(ev, `lent-${i}`, 20)).payment);
        for (const p of mine) providerSays(p, 'SUCCESS');
        const refunds = [await ticketRefund('d1-lent-a'), await ticketRefund('d1-lent-b')];
        for (const r of refunds) await ageCashout(r.cashoutId, 6);

        const ids = new Set(mine.map((p) => p.external_transaction_id));
        const phones = new Set(refunds.map((r) => r.buyer.phone9));
        const fake = fakePay();
        const realNow = Date.now;
        const [check, send] = [fake.checkTransactionStatus, fake.sendCashout];
        let shift = 0;
        let started = 0;
        const ends: number[] = [];
        fake.checkTransactionStatus = async (id: string) => {
            if (ids.has(id)) shift += 4_000;
            return check.call(fake, id);
        };
        fake.sendCashout = async (p: { phoneNumber: string }) => {
            if (!phones.has(p.phoneNumber)) return send.call(fake, p);
            shift += 15_000;
            const out = await send.call(fake, p);
            ends.push(Date.now() - started);
            return out;
        };
        const deferred: number[] = [];
        try {
            Date.now = () => realNow() + shift;
            for (let pass = 0; pass < 6; pass++) {
                started = Date.now();
                const body = await cronOk();
                const lasted = Date.now() - started;
                assert.ok(lasted < PASS_LIMIT_MS, `passage ${pass + 1} : ${lasted} ms`);
                deferred.push(Number(body.payments_deferred ?? 0));
                if (deferred[pass] === 0 && (await Promise.all(refunds.map((r) => rowOf('cashouts', r.cashoutId)))).every((r) => r.status === 'CONFIRME')) break;
            }
        } finally {
            Date.now = realNow;
            fake.checkTransactionStatus = check;
            fake.sendCashout = send;
        }
        assert.ok(deferred[0] > 0, 'précondition : le premier passage n’a pas pu tout faire');
        assert.equal(deferred.at(-1), 0, `tout est fait au bout de quelques passages : ${deferred.join(', ')}`);
        for (const p of mine) assert.equal((await paymentById(p.id)).status, 'SUCCESS');
        assert.equal(ends.length, 2, 'les deux versements envoyés, une fois chacun');
        assert.ok(ends.every((e) => e < PASS_LIMIT_MS), `chaque envoi finit avant 45 s : ${ends.join(', ')}`);
        for (const r of refunds) {
            assert.equal((await rowOf('cashouts', r.cashoutId)).status, 'CONFIRME');
            assert.equal(sendsTo(r.buyer.phone9), 1);
        }
    });
});
