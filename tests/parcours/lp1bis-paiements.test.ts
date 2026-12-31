/**
 * Lot P1-bis (docs/audit/lot-p1bis.md) — paiements « à vérifier » et tâche en retard.
 *  1. M-5 : jamais annulé, échoué ni expiré, par aucun chemin ; le contrôle se fait sous le verrou du paiement ;
 *  2. point 10 : livrer l'achat ou rembourser ce qui a été reçu : super-administrateur, mot de passe récent, note, journal ;
 *  3. point 11 : « Mes paiements » et « Argent qui attend » ;
 *  4. M-6 : étapes remises 3 passages de suite : une alerte.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { loadPayment, reconcilePayment, releasePayment } from '../../lib/payments/confirmation.service';
import { READ_TIMEOUT_MS } from '../../lib/payments/pass-budget';
import { inRolledBackTransaction, openConcurrentClient, waitForLockWaiters, writeLocal } from '../helpers/db';
import { assertPaymentInvariants } from '../helpers/payment-invariants';
import { authed } from './acces-helpers';
import { outboxRows, type TestAdmin } from './notif-helpers';
import { callsOf, categoryState, createSaleEvent, eventTickets, fakePay, importModule, paymentById, providerSays, service, setFakeMode, type Buyer, type PaymentRow, type SaleEvent } from './paiement-helpers';
import { newAdminWith } from './terrain-helpers';
import { agedPayment, auditsOf, cronOk, rowOf, sendsTo, ticketRefund, watchOf, withRpcFailure, type Row } from './lp1-aides';
import { aroundGateway, closeReview, listedFor, loseReservations, NOTE, secondTransaction, sessionIdOf, underReview, withPassword } from './lp1bis-aides';
import { CashoutService } from '../../lib/payments/cashout.service';

const LATE = 'ADMIN_PAYMENT_TASK_LATE';

let ev: SaleEvent;
let admin: TestAdmin;
let superAdmin: TestAdmin;
let superOther: TestAdmin;

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    ev = await createSaleEvent('lp1bis-paiements', [{ name: 'Standard', price: 2_500, total: 100 }, { name: 'Unique', price: 2_500, total: 1 }]);
    admin = await newAdminWith(['refunds.manage'], { label: 'lp1bis-p' });
    superAdmin = await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-ps' });
    superOther = await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-ps2' });
});
after(async () => {
    const { error } = await service.from('users').update({ status: 'SUSPENDU' }).in('id', [admin.userId, superAdmin.userId, superOther.userId]);
    assert.equal(error, null, error?.message);
    await assertPaymentInvariants('lp1bis-paiements');
});

const ticketsOf = async (payment: PaymentRow) => (await eventTickets(ev.eventId)).filter((t) => t.payment_id === payment.id);
const mark = (id: string) => service.rpc('payment_review_mark', { p_payment_id: id, p_reason: 'TEST_LP1BIS', p_source: 'TEST' });

/** Clos par un remboursement : fin des cas qui laissent un paiement « à vérifier ». */
async function refundAway(payment: PaymentRow): Promise<void> {
    const out = await closeReview(await withPassword(superAdmin), payment.id, 'REFUND');
    assert.deepEqual([out.status, out.body], [200, { ok: true, decision: 'REFUND', refund_sent: true }]);
}

describe('1. M-5 — un paiement « à vérifier » n’est jamais annulé', () => {
    test('la base refuse les trois libérations ; le paiement et sa marque restent', async () => {
        const { payment } = await underReview(ev, 'bis-libere');
        for (const status of ['FAILED', 'CANCELLED', 'EXPIRED']) {
            const { data, error } = await service.rpc('payment_release', { p_payment_id: payment.id, p_status: status, p_reason: 'TEST_LP1BIS' });
            assert.equal(error, null, error?.message);
            assert.deepEqual(data, { changed: false, status: 'PENDING', code: 'UNDER_REVIEW' });
        }
        assert.equal((await paymentById(payment.id)).status, 'PENDING');
        assert.ok((await watchOf(payment.id))?.review_at);
        await refundAway(payment);
    });

    test('libération qui croise la mise « à vérifier » : elle attend le verrou, puis est refusée', async () => {
        const { payment } = await agedPayment(ev, 'bis-croise', 30);
        providerSays(payment, 'SUCCESS');
        const loaded = await loadPayment(payment.id);
        const marking = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-marque' });
        try {
            await marking.query(`SELECT public.payment_review_mark($1, 'TEST_LP1BIS', 'TEST')`, [payment.id]);
            const pending = releasePayment(loaded!, 'CANCELLED', 'CLIENT_CANCELLED');
            await waitForLockWaiters({ queryLike: 'payment_release' });
            await marking.commit();
            assert.equal(await pending, 'UNDER_REVIEW');
        } finally {
            await marking.close();
        }
        assert.equal((await paymentById(payment.id)).status, 'PENDING');
        await refundAway(payment);
    });

    test('annulation du client et rapprochement, marqué pendant la lecture chez SamirPay : rien n’est annulé', async () => {
        const during = async <T>(payment: PaymentRow, run: () => Promise<T>) => aroundGateway('checkTransactionStatus', async (args) => {
            if (args[0] === payment.external_transaction_id) assert.equal((await mark(payment.id)).error, null);
        }, run);

        const client = await agedPayment(ev, 'bis-annule', 5);
        const { POST } = await importModule('../../app/api/payments/[transactionId]/cancel/route');
        const res = await during(client.payment, () => POST(authed(`/api/payments/${client.payment.id}/cancel`, 'POST', client.buyer, {}), { params: Promise.resolve({ transactionId: client.payment.id }) }) as Promise<Response>);
        const body = (await res.json()) as Row;
        assert.deepEqual([res.status, body.code], [409, 'PAYMENT_VERIFICATION_PENDING'], JSON.stringify(body));

        // Dit « annulé », ou en attente depuis trop longtemps
        const cancelled = await agedPayment(ev, 'bis-rapproche', 30);
        providerSays(cancelled.payment, 'CANCELLED');
        const old = await agedPayment(ev, 'bis-vieux', 600);
        for (const p of [cancelled.payment, old.payment]) {
            const loaded = (await loadPayment(p.id))!;
            assert.equal(await during(p, () => reconcilePayment(loaded, 'RECONCILIATION')), 'NOT_CONFIRMABLE');
        }
        for (const p of [client.payment, cancelled.payment, old.payment]) {
            assert.equal((await paymentById(p.id)).status, 'PENDING');
            providerSays(p, 'SUCCESS');
            await refundAway(p);
        }
    });

    test('témoin : un paiement ordinaire se libère toujours', async () => {
        const { payment } = await agedPayment(ev, 'bis-temoin', 5);
        assert.equal(await releasePayment((await loadPayment(payment.id))!, 'CANCELLED', 'CLIENT_CANCELLED'), 'CHANGED');
        assert.equal((await paymentById(payment.id)).status, 'CANCELLED');
    });
});

describe('2. Clore un paiement « à vérifier »', () => {
    test('livrer : billet émis, paiement confirmé, places comptées, journal ; sorti de la liste ; une seule fois', async () => {
        const { payment } = await underReview(ev, 'bis-livre');
        const sold = (await categoryState(ev.categories.Standard.id)).sold;
        assert.equal((await listedFor(superAdmin, payment.id))?.can_close_review, true);
        assert.equal((await listedFor(admin, payment.id))?.can_close_review, undefined, 'administrateur ordinaire : la ligne, sans bouton');

        const out = await closeReview(await withPassword(superAdmin), payment.id, 'DELIVER');
        assert.deepEqual([out.status, out.body], [200, { ok: true, decision: 'DELIVER' }], JSON.stringify(out.body));
        assert.equal((await paymentById(payment.id)).status, 'SUCCESS');
        assert.deepEqual((await ticketsOf(payment)).map((t) => t.status), ['VALIDE']);
        const after0 = await categoryState(ev.categories.Standard.id);
        assert.equal(after0.sold, sold + 1);
        const watch = await watchOf(payment.id);
        assert.deepEqual([watch?.review_at, watch?.closed_decision, watch?.closed_by, watch?.closed_note], [null, 'DELIVER', superAdmin.userId, NOTE]);
        const [audit] = await auditsOf('PAYMENT_REVIEW_DELIVERED', payment.id);
        assert.deepEqual([audit.user_id, (audit.metadata as Row).reason, (audit.metadata as Row).previous_status], [superAdmin.userId, NOTE, 'PENDING']);
        assert.equal(await listedFor(superAdmin, payment.id), undefined);

        for (const decision of ['DELIVER', 'REFUND']) assert.equal((await closeReview(superAdmin, payment.id, decision)).body.code, 'NOT_UNDER_REVIEW');
        assert.equal((await ticketsOf(payment)).length, 1);
    });

    test('rembourser : ce qui a été reçu, envoyé une fois ; aucun billet ; journal ; sorti de la liste', async () => {
        const { buyer, payment } = await underReview(ev, 'bis-rembourse');
        await refundAway(payment);
        const { data, error } = await service.from('cashouts').select('kind, status, amount').eq('payment_id', payment.id);
        assert.equal(error, null, error?.message);
        assert.deepEqual(data!.map((c) => [c.kind, c.status, Number(c.amount)]), [['REFUND', 'CONFIRME', Number(payment.amount)]]);
        const row = await rowOf('payments', payment.id);
        assert.deepEqual([row.status, Number(row.refunded_amount)], ['REFUNDED', Number(payment.amount)]);
        assert.deepEqual(await ticketsOf(payment), []);
        assert.equal(sendsTo(buyer.phone9), 1);
        const [audit] = await auditsOf('PAYMENT_REVIEW_REFUNDED', payment.id);
        assert.deepEqual([audit.user_id, (audit.metadata as Row).reason], [superAdmin.userId, NOTE]);
        assert.equal(await listedFor(superAdmin, payment.id), undefined);
        assert.equal((await closeReview(superAdmin, payment.id, 'REFUND')).body.code, 'NOT_UNDER_REVIEW');
        await cronOk();
        assert.equal(sendsTo(buyer.phone9), 1);
    });

    test('refus : droit, mot de passe, note, décision inconnue, argent non reçu ; rien n’est écrit', async () => {
        const { payment } = await underReview(ev, 'bis-refus');
        const cold = await newAdminWith([], { role: 'SUPERADMIN', label: 'lp1bis-froid' });
        try {
            const code = async (who: Buyer, decision = 'DELIVER', note = NOTE) => { const r = await closeReview(who, payment.id, decision, note); return [r.status, r.body.code]; };
            assert.deepEqual(await code(admin), [403, 'SUPERADMIN_ONLY']);
            assert.deepEqual(await code(cold), [403, 'PASSWORD_CONFIRMATION_REQUIRED']);
            await withPassword(superAdmin);
            assert.deepEqual(await code(superAdmin, 'DELIVER', 'court'), [400, 'REASON_REQUIRED']);
            assert.deepEqual(await code(superAdmin, 'EFFACER'), [400, 'INVALID_FIELD']);
            for (const status of ['PENDING', 'FAILED'] as const) {
                providerSays(payment, status);
                for (const decision of ['DELIVER', 'REFUND']) assert.deepEqual(await code(superAdmin, decision), [409, 'PROVIDER_NOT_PAID'], `${status} ${decision}`);
            }
            // La base refait les mêmes contrôles, sans la route
            const direct = async (fields: Row) => ((await service.rpc('payment_review_close', { p: { payment_id: payment.id, decision: 'REFUND', note: NOTE, provider_status: 'SUCCESS', seen_transaction_id: payment.external_transaction_id, ...fields } })).data as Row).code;
            assert.equal(await direct({ actor_id: admin.userId, session_id: sessionIdOf(admin) }), 'SUPERADMIN_ONLY');
            assert.equal(await direct({ actor_id: cold.userId, session_id: sessionIdOf(cold) }), 'PASSWORD_CONFIRMATION_REQUIRED');
            const me = { actor_id: superAdmin.userId, session_id: sessionIdOf(superAdmin) };
            assert.equal(await direct({ ...me, note: 'court' }), 'REASON_REQUIRED');
            assert.equal(await direct({ ...me, provider_status: null }), 'PROVIDER_NOT_PAID');
            assert.equal(await direct({ ...me, seen_transaction_id: 'autre' }), 'PROVIDER_NOT_PAID');
        } finally {
            const { error } = await service.from('users').update({ status: 'SUSPENDU' }).eq('id', cold.userId);
            assert.equal(error, null, error?.message);
        }
        assert.equal((await paymentById(payment.id)).status, 'PENDING');
        assert.deepEqual(await ticketsOf(payment), []);
        assert.ok((await listedFor(superAdmin, payment.id))?.can_close_review);
        providerSays(payment, 'SUCCESS');
        await refundAway(payment);
    });

    test('livraison impossible (plus de place) : refus qui dit pourquoi, rien d’écrit ; le remboursement reste possible', async () => {
        const buyer = await agedPayment({ ...ev, categories: { Standard: ev.categories.Unique } }, 'bis-plein', 30);
        await loseReservations(buyer.payment);
        // La dernière place est vendue à quelqu'un d'autre
        const winner = await agedPayment({ ...ev, categories: { Standard: ev.categories.Unique } }, 'bis-gagne', 2);
        providerSays(winner.payment, 'SUCCESS');
        assert.equal(await reconcilePayment((await loadPayment(winner.payment.id))!, 'STATUS_POLL'), 'CONFIRMED');
        providerSays(buyer.payment, 'SUCCESS');
        assert.equal((await mark(buyer.payment.id)).error, null);

        const out = await closeReview(await withPassword(superAdmin), buyer.payment.id, 'DELIVER');
        assert.deepEqual([out.status, out.body.code], [409, 'NOT_DELIVERABLE'], JSON.stringify(out.body));
        assert.match(String(out.body.error), /^Cet achat ne peut pas être livré : .+\. Remboursez plutôt le paiement\.$/);
        assert.doesNotMatch(String(out.body.error), /[0-9a-f]{8}-[0-9a-f]{4}/, 'aucun identifiant technique');
        assert.equal((await paymentById(buyer.payment.id)).status, 'PENDING');
        const { data: left } = await service.from('stock_reservations').select('id').eq('payment_id', buyer.payment.id);
        assert.deepEqual(left, [], 'réservation refaite puis annulée avec le reste');
        const { data: cashouts } = await service.from('cashouts').select('id').eq('payment_id', buyer.payment.id);
        assert.deepEqual(cashouts, [], 'rien n’est remboursé sans décision');
        assert.ok((await watchOf(buyer.payment.id))?.review_at);
        await refundAway(buyer.payment);
        assert.deepEqual([(await categoryState(ev.categories.Unique.id)).sold], [1]);
    });

    test('deux décisions en même temps : la seconde attend, puis trouve le dossier clos ; livré OU remboursé', async () => {
        const { payment } = await underReview(ev, 'bis-deux');
        await withPassword(superAdmin);
        await withPassword(superOther);
        const params = (who: TestAdmin, decision: string) => [JSON.stringify({
            payment_id: payment.id, actor_id: who.userId, session_id: sessionIdOf(who), decision, note: NOTE, provider_status: 'SUCCESS', seen_transaction_id: payment.external_transaction_id,
        })];
        const sql = 'SELECT public.payment_review_close($1::jsonb) AS r';
        const a = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-clore-a' });
        const b = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-clore-b' });
        try {
            assert.equal((await a.query<{ r: Row }>(sql, params(superAdmin, 'DELIVER'))).rows[0].r.ok, true);
            const pending = b.query<{ r: Row }>(sql, params(superOther, 'REFUND'));
            await waitForLockWaiters([b.pid]);
            await a.commit();
            assert.equal((await pending).rows[0].r.code, 'NOT_UNDER_REVIEW');
            await b.commit();
        } finally {
            await a.close();
            await b.close();
        }
        assert.equal((await ticketsOf(payment)).length, 1);
        const { data } = await service.from('cashouts').select('id').eq('payment_id', payment.id);
        assert.deepEqual(data, []);
    });

    test('m-3 : deux « Livrer » en même temps, réservations à refaire : le second attend, puis trouve le dossier clos', async () => {
        const { payment } = await underReview(ev, 'bis-deux-livrer');
        await withPassword(superAdmin);
        await withPassword(superOther);
        const params = (who: TestAdmin) => [JSON.stringify({
            payment_id: payment.id, actor_id: who.userId, session_id: sessionIdOf(who), decision: 'DELIVER', note: NOTE, provider_status: 'SUCCESS', seen_transaction_id: payment.external_transaction_id,
        })];
        const sql = 'SELECT public.payment_review_close($1::jsonb) AS r';
        const a = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-livrer-a' });
        const b = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-livrer-b' });
        try {
            assert.equal((await a.query<{ r: Row }>(sql, params(superAdmin))).rows[0].r.ok, true);
            const pending = b.query<{ r: Row }>(sql, params(superOther));
            await waitForLockWaiters([b.pid]);
            await a.commit();
            const out = (await pending).rows[0].r;
            assert.deepEqual([out.ok, out.code], [false, 'NOT_UNDER_REVIEW'], JSON.stringify(out));
            await b.commit();
        } finally {
            await a.close();
            await b.close();
        }
        assert.equal((await ticketsOf(payment)).length, 1, 'livré une seule fois');
        const { data } = await service.from('stock_reservations').select('id').eq('payment_id', payment.id);
        assert.equal(data?.length, 1, 'réservations refaites une seule fois');
    });

    test('M-3 et M-7 : « Livrer » croisé avec un remboursement : il attend le paiement sans tenir le suivi, puis dit « déjà remboursé »', async () => {
        const { payment } = await underReview(ev, 'bis-croise');
        await withPassword(superAdmin);
        const a = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-croise-a' });
        const b = await openConcurrentClient({ applicationName: 'ev-test-lp1bis-croise-b' });
        try {
            // Un autre chemin rembourse : il tient le paiement, comme payment_review_mark avant d'écrire dans payment_watch
            await a.query(`UPDATE public.payments SET status = 'REFUND_PENDING' WHERE id = $1`, [payment.id]);
            await a.query(`SELECT public.refund_request($1, 'Remboursé par un autre chemin (test)', 'REFUND')`, [payment.id]);
            const pending = b.query<{ r: Row }>('SELECT public.payment_review_close($1::jsonb) AS r', [JSON.stringify({
                payment_id: payment.id, actor_id: superAdmin.userId, session_id: sessionIdOf(superAdmin), decision: 'DELIVER', note: NOTE, provider_status: 'SUCCESS', seen_transaction_id: payment.external_transaction_id,
            })]);
            await waitForLockWaiters([b.pid]);
            // M-7 : le suivi n'est verrouillé qu'après le paiement : sinon les deux s'attendraient l'un l'autre
            assert.equal((await a.query('SELECT payment_id FROM public.payment_watch WHERE payment_id = $1 FOR UPDATE NOWAIT', [payment.id])).rowCount, 1);
            await a.commit();
            const out = (await pending).rows[0].r;
            assert.deepEqual([out.ok, out.code], [false, 'NOT_UNDER_REVIEW'], JSON.stringify(out));
            assert.match(String(out.message), /déjà remboursé, ou en cours de remboursement : relisez la liste/);
            await b.commit();
        } finally {
            await a.close();
            await b.close();
        }
        assert.equal((await ticketsOf(payment)).length, 0, 'rien n’est livré');
        const { data } = await service.from('cashouts').select('id').eq('payment_id', payment.id);
        assert.equal(data?.length, 1, 'un seul remboursement');
        assert.equal((await CashoutService.send(String(data![0].id))).status, 'CONFIRME');
        await writeLocal((c) => c.query('UPDATE public.payment_watch SET review_at = NULL WHERE payment_id = $1', [payment.id]));
    });
});

describe('3. Affichage', () => {
    test('« Mes paiements » : « Paiement reçu, en cours de vérification », même expiré ; un autre paiement garde son libellé', async () => {
        const { buyer, payment } = await underReview(ev, 'bis-mes');
        const { GET } = await importModule('../../app/api/account/payments/route');
        const label = async () => {
            const body = (await (await GET(authed('/api/account/payments', 'GET', buyer)) as Response).json()) as { items: Row[] };
            return body.items.find((i) => i.id === payment.id)?.status_label;
        };
        assert.equal(await label(), 'Paiement reçu, en cours de vérification');
        await writeLocal((c) => c.query(`UPDATE public.payments SET status = 'EXPIRED' WHERE id = $1`, [payment.id]));
        assert.equal(await label(), 'Paiement reçu, en cours de vérification');
        await refundAway(payment);
        assert.notEqual(await label(), 'Paiement reçu, en cours de vérification');
    });

    test('« Argent qui attend » compte le paiement à vérifier et le versement visé par un avis, une fois chacun', async () => {
        const { payment } = await agedPayment(ev, 'bis-accueil', 5);
        const r = await ticketRefund('bis-accueil');
        assert.equal((await CashoutService.send(r.cashoutId)).status, 'CONFIRME');
        await inRolledBackTransaction(async (c) => {
            await c.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
            const read = async () => (await c.query<{ r: { to_resume: Record<string, number> } }>('SELECT public.finance_admin_waiting(false, 48) AS r')).rows[0].r.to_resume;
            const a = await read();
            await c.query(`SELECT public.payment_review_mark($1, 'TEST_LP1BIS', 'TEST')`, [payment.id]);
            for (const t of ['t-1', 't-2']) await c.query('SELECT public.cashout_second_transaction($1, $2::jsonb)', [r.cashoutId, JSON.stringify({ transaction_id: t })]);
            const b = await read();
            const delta = (k: string) => Number(b[k]) - Number(a[k]);
            assert.deepEqual(['count', 'cashouts', 'watched_payments', 'payments_to_review', 'unconfirmed_payments'].map(delta), [2, 1, 1, 1, 0], JSON.stringify({ a, b }));
            assert.equal(delta('amount'), Number(payment.amount) + r.amount);
        });
        assert.equal(await releasePayment((await loadPayment(payment.id))!, 'CANCELLED', 'FIN_DE_TEST'), 'CHANGED');
    });
});

describe('4. M-6 — étapes remises trois passages de suite', () => {
    test('une alerte au troisième, une par série, une par heure au plus', async () => {
        await inRolledBackTransaction(async (c) => {
            const task = 'essai-lp1bis';
            const pass = async (minute: number, steps: string[]) =>
                (await c.query<{ r: Row }>(`SELECT public.task_deferred_record($1, $2, timestamptz '2030-01-01 00:00Z' + make_interval(mins => $3)) AS r`, [task, steps, minute])).rows[0].r;
            const late = ['versements à envoyer'];
            assert.deepEqual([await pass(0, late), await pass(5, late), await pass(10, late), await pass(15, late)],
                [{ runs: 1, alerted: false }, { runs: 2, alerted: false }, { runs: 3, alerted: true }, { runs: 4, alerted: false }]);
            const notices = async () => (await c.query(`SELECT channel, template_data->>'count' AS n FROM public.notification_outbox WHERE type = $1 AND idempotency_key LIKE $2 AND recipient_user_id = $3 ORDER BY channel`, [LATE, `${LATE}:${task}:%`, admin.userId])).rows;
            assert.deepEqual(await notices(), ['EMAIL', 'IN_APP', 'PUSH'].map((channel) => ({ channel, n: '3' })));
            assert.deepEqual(await pass(20, []), { runs: 0, alerted: false }, 'tout est fait : la série s’arrête');
            for (const m of [25, 30, 35]) assert.equal((await pass(m, late)).alerted, false, 'moins d’une heure après');
            assert.equal((await pass(75, late)).alerted, true, 'série toujours en cours une heure après');
            assert.equal((await notices()).length, 6);
            assert.equal(Number((await c.query(`SELECT count(*) AS n FROM public.audit_logs WHERE action = 'PAYMENT_TASK_LATE' AND metadata->>'task' = $1`, [task])).rows[0].n), 2);
        });
    });

    test('la tâche dit ce qu’elle a remis : trois passages trop lents, une alerte ; un passage complet remet à zéro', async () => {
        await writeLocal((c) => c.query(`DELETE FROM public.task_watch WHERE task = 'payments-reconcile'`));
        const known = (await outboxRows({ type: LATE, userId: admin.userId })).length;
        const watch = async () => (await service.from('task_watch').select('deferred_runs, deferred_steps').eq('task', 'payments-reconcile').single()).data as { deferred_runs: number; deferred_steps: string[] };
        const slow = await agedPayment(ev, 'bis-lent', 20);
        const fake = fakePay();
        const realNow = Date.now;
        const check = fake.checkTransactionStatus;
        const reads = callsOf('checkTransactionStatus').length;
        let shift = 0;
        // La lecture de ce paiement prend 44 s : les étapes suivantes n'ont plus le temps
        fake.checkTransactionStatus = async (id: string) => {
            if (id === slow.payment.external_transaction_id) shift += 11 * READ_TIMEOUT_MS;
            return check.call(fake, id);
        };
        const alerted: unknown[] = [];
        try {
            Date.now = () => realNow() + shift;
            for (let i = 0; i < 3; i++) alerted.push((await cronOk()).steps_deferred_alerted);
        } finally {
            Date.now = realNow;
            fake.checkTransactionStatus = check;
        }
        assert.ok(callsOf('checkTransactionStatus').length >= reads + 3, 'précondition : lu à chaque passage');
        assert.deepEqual(alerted, [undefined, undefined, 3]);
        assert.equal((await watch()).deferred_runs, 3);
        assert.ok((await watch()).deferred_steps.length > 0);
        assert.equal((await outboxRows({ type: LATE, userId: admin.userId })).length, known + 3, 'un avis, trois canaux');
        providerSays(slow.payment, 'SUCCESS');
        await cronOk();
        assert.deepEqual(await watch(), { deferred_runs: 0, deferred_steps: [] });
        // Suivi en panne : le passage le dit
        const { value } = await withRpcFailure('task_deferred_record', () => true, async () => {
            const { runCron } = await import('./lp1-aides');
            return runCron();
        });
        assert.deepEqual([value.status, value.body.failed_steps], [500, ['suivi des étapes remises']]);
    });
});
