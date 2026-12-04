/**
 * Contre-vérification du lot 13b (mise en avant payante) — attaques. VERT = attaque bloquée.
 *  1. paiement : deux webhooks en même temps ; deux onglets (deux clés) en même temps ; double toucher (même clé) en même
 *     temps ; échec annoncé après le succès ; succès en retard après les 15 minutes (jours encore libres : repris, une
 *     écriture) ; succès en retard après le début de la période (remboursé une seule fois, même au second webhook) ;
 *  1 bis. paiement reçu quand l'événement n'est plus disponible (annulé, commencé) : remboursé en entier, jamais activé,
 *     avis de remboursement à l'organisateur (décision de Fallou du 04/12) ;
 *  2. sur-réservation : un jour complet au milieu d'une période de plusieurs jours (refus, prochaine date libre exacte) ;
 *     emplacements réduits par le super-administrateur alors que des jours sont vendus (aucune commande payée ne perd sa
 *     place, plus aucune vente ce jour-là) ;
 *  3. prix et durée figés : forfait modifié (prix, durée) puis retiré pendant le paiement ; succès : commande au prix et à
 *     la durée de la demande ;
 *  4. accès : cliente, visiteur, organisateur d'une autre fiche, reçu d'un autre compte ;
 *  5. argent : compte « mise en avant » jamais retirable, rien au compte de l'organisateur ; parrainage : une commission
 *     au parrain de l'organisateur pour le paiement gardé, aucune pour le doublon remboursé ; reçu figé (titre de
 *     l'événement, nom du forfait, durée, jours, prix vus au paiement) ;
 *  6. affichage : rang du jour seulement pendant la période (ni la veille du début, ni le lendemain de la fin, ni arrêtée) ;
 *  7. rappels : deux passages en même temps, un seul avis de veille et un seul avis de fin, sans donnée personnelle ;
 *  8. super-administrateur : offrir ou prolonger sur un jour complet refusé, aucune écriture d'argent.
 * Jours 44 à 57 (événements dans 58 jours) : aucun jour commun avec tests/parcours/l13b-mise-en-avant.test.ts (10 à 43).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { Client } from 'pg';
import { LEGAL_OK } from '../helpers/legal';
import { inRolledBackTransaction, writeLocal } from '../helpers/db';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { POST as createPaymentRoute } from '../../app/api/payments/create/route';
import { balanceOf, createPartnerEvent, jsonRequest, newPartner, round2, type TestPartner } from './finance-helpers';
import { deliverWebhook, newBuyer, paymentById, paymentsOf, providerSays, service, setFakeMode, fakePay, type PaymentRow } from './paiement-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { advanceEventTo, shiftEventDates } from './cycle-helpers';
import { callRoute, confirmIdentity, show } from './f3d-helpers';

type Row = Record<string, unknown>;
const DAY = 86_400_000;
const EVENT_IN_DAYS = 58;

let J3: { id: string; price: number };
const fixtureOrders: string[] = [];
const fixturePlans: string[] = [];
const pendingPayments: string[] = [];
const kept: { t1?: { partner: TestPartner; eventId: string; paymentId: string; orderId: string }; t3OrderId?: string } = {};

/** Jour (AAAA-MM-JJ, heure de Dakar = UTC) dans `n` jours. */
function dayIn(n: number): string {
    return new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
}

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    const { data, error } = await service.from('promotion_plans').select('id, price').eq('code', 'J3').single();
    assert.equal(error, null, `forfait J3 : ${error?.message}`);
    J3 = { id: String(data!.id), price: Number(data!.price) };
});

after(async () => {
    if (pendingPayments.length > 0) {
        await writeLocal((c) => c.query(`UPDATE public.payments SET created_at = now() - interval '20 minutes' WHERE id = ANY ($1::uuid[]) AND status = 'PENDING'`, [pendingPayments]));
        await service.rpc('promotion_daily', { p: {} });
    }
    if (fixtureOrders.length > 0) {
        await writeLocal((c) => c.query('DELETE FROM public.promotion_orders WHERE id = ANY ($1::uuid[])', [fixtureOrders]));
    }
    if (fixturePlans.length > 0) {
        await writeLocal((c) => c.query('DELETE FROM public.promotion_plans WHERE id = ANY ($1::uuid[])', [fixturePlans]));
    }
    await assertFinanceInvariants('contre-vérification 13b — attaques');
});

// ── Outils ─────────────────────────────────────────────────────────────────

interface Reply { status: number; body: Row }

async function newEvent(p: TestPartner, label: string): Promise<string> {
    const ev = await createPartnerEvent(p.partnerId, `cv13b ${label}`, [{ name: 'Standard', price: 5000, total: 50 }], { daysFromNow: EVENT_IN_DAYS });
    return ev.eventId;
}

async function pay(p: Pick<TestPartner, 'accessToken' | 'phone9'>, eventId: string, planId: string, startDay: string,
    opts: { key?: string; expected?: number; days?: number; token?: string | null } = {}): Promise<Reply> {
    const res = await createPaymentRoute(jsonRequest('/api/payments/create', 'POST', opts.token === undefined ? p.accessToken : opts.token, {
        targetType: 'PROMOTION', targetId: eventId, planId, startDay, operator: 'WAVE', payerPhone: p.phone9, legal: LEGAL_OK,
        ...(opts.expected !== undefined ? { expectedAmount: opts.expected } : {}),
        ...(opts.days !== undefined ? { expectedDays: opts.days } : {}),
    }, opts.key ? { 'idempotency-key': opts.key } : {}));
    return { status: res.status, body: (await res.json()) as Row };
}

async function confirmPaid(paymentId: string): Promise<PaymentRow> {
    const pending = await paymentById(paymentId);
    providerSays(pending, 'SUCCESS');
    const hook = await deliverWebhook(pending);
    assert.equal(hook.status, 200, 'webhook accepté');
    return paymentById(paymentId);
}

async function payAndConfirm(p: TestPartner, eventId: string, planId: string, startDay: string, opts: { expected?: number; days?: number } = {}): Promise<PaymentRow> {
    const r = await pay(p, eventId, planId, startDay, opts);
    assert.equal(r.status, 201, `paiement : ${JSON.stringify(r.body)}`);
    const done = await confirmPaid(String(r.body.payment_id));
    assert.equal(done.status, 'SUCCESS', `paiement confirmé (${done.status})`);
    return done;
}

async function orderOfPayment(paymentId: string): Promise<Row> {
    const { data, error } = await service.from('promotion_orders').select('*').eq('payment_id', paymentId).single();
    assert.equal(error, null, `commande du paiement : ${error?.message}`);
    return data as Row;
}

async function daysOf(orderId: string): Promise<string[]> {
    const { data, error } = await service.from('promotion_days').select('day').eq('order_id', orderId).order('day');
    assert.equal(error, null, `jours : ${error?.message}`);
    return (data ?? []).map((r) => String(r.day));
}

async function ledgerOf(paymentId: string): Promise<Row[]> {
    const { data, error } = await service.from('finance_ledger').select('*').eq('payment_id', paymentId);
    assert.equal(error, null, `grand livre : ${error?.message}`);
    return (data ?? []) as Row[];
}

async function refundsOf(paymentId: string): Promise<number[]> {
    const { data, error } = await service.from('refunds').select('amount').eq('payment_id', paymentId);
    assert.equal(error, null, `remboursements : ${error?.message}`);
    return (data ?? []).map((r) => Number(r.amount));
}

async function takenOn(day: string): Promise<number> {
    const { count, error } = await service.from('promotion_days').select('day', { count: 'exact', head: true }).eq('day', day);
    assert.equal(error, null);
    return count ?? 0;
}

async function maxSlots(): Promise<number> {
    const { data, error } = await service.from('promotion_settings').select('max_slots').single();
    assert.equal(error, null, `réglage : ${error?.message}`);
    return Number(data!.max_slots);
}

async function daily(p: Row): Promise<Row> {
    const { data, error } = await service.rpc('promotion_daily', { p });
    assert.equal(error, null, `promotion_daily : ${error?.message}`);
    assert.equal((data as Row).ok, true, JSON.stringify(data));
    return data as Row;
}

/** Paiement en attente vieilli de `minutes` minutes (base locale). */
async function age(paymentId: string, minutes: number): Promise<void> {
    await writeLocal((c) => c.query(`UPDATE public.payments SET created_at = now() - make_interval(mins => $2::int) WHERE id = $1`, [paymentId, minutes]));
}

/** Forfait de test posé en SQL direct (retiré en fin de fichier). */
async function testPlan(label: string, days: number, price: number): Promise<{ id: string; code: string; name: string }> {
    const code = `CV${randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()}`;
    const name = `CV ${label} ${code.slice(2, 7)}`;
    const id = await writeLocal(async (c) => {
        const { rows } = await c.query<{ id: string }>(
            `INSERT INTO public.promotion_plans (code, name, days, price, is_active, display_order) VALUES ($1, $2, $3::int, $4::numeric, true, 99) RETURNING id`,
            [code, name, days, price]);
        return rows[0].id;
    });
    fixturePlans.push(id);
    return { id, code, name };
}

/** Remplit le jour jusqu'au plafond par des mises en avant offertes posées en SQL direct (retirées en fin de fichier). */
async function fillDay(owner: TestPartner, day: string): Promise<void> {
    const missing = (await maxSlots()) - (await takenOn(day));
    for (let i = 0; i < missing; i++) {
        const eventId = await newEvent(owner, `remplissage ${i}`);
        await writeLocal(async (c) => {
            const { rows } = await c.query<{ id: string }>(
                `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                 VALUES ($1, $2, 'OFFERT', 1, $3::date, $3::date, 'OFFERT', 'ACTIVE', 0, 0, 'Remplissage de contre-vérification', now()) RETURNING id`,
                [owner.partnerId, eventId, day]);
            fixtureOrders.push(rows[0].id);
            await c.query(
                `INSERT INTO public.promotion_days (day, slot, order_id, event_id)
                 VALUES ($3::date, (SELECT min(s) FROM generate_series(1, 10) s
                                     WHERE NOT EXISTS (SELECT 1 FROM public.promotion_days d WHERE d.day = $3::date AND d.slot = s)), $1, $2)`,
                [rows[0].id, eventId, day]);
        });
    }
}

/** promotion_payment_start appelée en SQL dans la transaction annulée de l'essai. */
async function startInTx(c: Client, p: TestPartner, eventId: string, startDay: string): Promise<Row> {
    const suffix = randomUUID().replace(/-/g, '').slice(0, 10).toUpperCase();
    const { rows } = await c.query<{ r: Row }>('SELECT public.promotion_payment_start($1::jsonb) AS r', [JSON.stringify({
        client_id: p.userId, event_id: eventId, plan_id: J3.id, start_day: startDay, operator: 'WAVE',
        transaction_id: `TX-CV13B-${suffix}`, external_order_id: `ORD-CV13B-${suffix}`,
    })]);
    return rows[0].r;
}

// ── 1. Paiement ────────────────────────────────────────────────────────────

describe('1. paiement : doublons, onglets, échec après succès, retards', () => {
    test('1 a. deux webhooks de succès en même temps : une commande ACTIVE, une écriture, aucun remboursement', async () => {
        const p = await newPartner('cv13b-wh');
        const ev = await newEvent(p, 'webhooks');
        const r = await pay(p, ev, J3.id, dayIn(44));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const pending = await paymentById(String(r.body.payment_id));
        providerSays(pending, 'SUCCESS');
        const hooks = await Promise.all([deliverWebhook(pending), deliverWebhook(pending)]);
        assert.ok(hooks.every((h) => h.status < 500), `webhooks : ${hooks.map((h) => h.status).join(', ')}`);
        const done = await paymentById(pending.id);
        assert.equal(done.status, 'SUCCESS');
        const order = await orderOfPayment(pending.id);
        assert.equal(order.status, 'ACTIVE');
        assert.equal((await daysOf(String(order.id))).length, 3);
        assert.equal((await ledgerOf(pending.id)).length, 1, 'une seule écriture MISE_EN_AVANT');
        assert.deepEqual(await refundsOf(pending.id), [], 'aucun remboursement');
        kept.t1 = { partner: p, eventId: ev, paymentId: pending.id, orderId: String(order.id) };
    });

    test('1 b. deux onglets (deux clés) en même temps : un paiement, l’autre 409 PAYMENT_PENDING ; double toucher (même clé) : le même paiement', async () => {
        const p = await newPartner('cv13b-onglets');
        const ev = await newEvent(p, 'onglets');
        const both = await Promise.all([
            pay(p, ev, J3.id, dayIn(47), { key: `cv13b-${randomUUID()}` }),
            pay(p, ev, J3.id, dayIn(47), { key: `cv13b-${randomUUID()}` }),
        ]);
        assert.deepEqual(both.map((x) => x.status).sort(), [201, 409], JSON.stringify(both.map((x) => x.body)));
        assert.equal(both.find((x) => x.status === 409)!.body.code, 'PAYMENT_PENDING');
        pendingPayments.push(String(both.find((x) => x.status === 201)!.body.payment_id));
        const { data: orders } = await service.from('promotion_orders').select('id').eq('partner_id', p.partnerId);
        assert.equal((orders ?? []).length, 1, 'une seule commande');

        const q = await newPartner('cv13b-toucher');
        const eq = await newEvent(q, 'toucher');
        const key = `cv13b-${randomUUID()}`;
        const taps = await Promise.all([pay(q, eq, J3.id, dayIn(47), { key }), pay(q, eq, J3.id, dayIn(47), { key })]);
        assert.deepEqual(taps.map((x) => x.status).sort(), [200, 201], JSON.stringify(taps.map((x) => x.body)));
        assert.equal(new Set(taps.map((x) => String(x.body.payment_id))).size, 1, 'le même paiement');
        pendingPayments.push(String(taps[0].body.payment_id));
        const { data: qOrders } = await service.from('promotion_orders').select('id').eq('partner_id', q.partnerId);
        assert.equal((qOrders ?? []).length, 1, 'une seule commande');
    });

    test('1 c. échec annoncé après le succès : succès gardé, commande active, une écriture', async () => {
        const p = await newPartner('cv13b-echec');
        const ev = await newEvent(p, 'echec');
        const done = await payAndConfirm(p, ev, J3.id, dayIn(44));
        providerSays(done, 'FAILED');
        const hook = await deliverWebhook(done, { status: 'failed' });
        assert.ok(hook.status < 500, `webhook d’échec : ${hook.status}`);
        assert.equal((await paymentById(done.id)).status, 'SUCCESS', 'succès gardé');
        const order = await orderOfPayment(done.id);
        assert.equal(order.status, 'ACTIVE');
        assert.equal((await daysOf(String(order.id))).length, 3, 'jours gardés');
        assert.equal((await ledgerOf(done.id)).length, 1);
        kept.t3OrderId = String(order.id);
    });

    test('1 d. succès en retard après le début de la période : remboursé en entier, une seule fois (second webhook)', async () => {
        const p = await newPartner('cv13b-commence');
        const ev = await newEvent(p, 'commence');
        const r = await pay(p, ev, J3.id, dayIn(50));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const id = String(r.body.payment_id);
        await age(id, 16);
        await daily({});
        const freed = await orderOfPayment(id);
        assert.equal(freed.status, 'LIBEREE', 'précondition : jours rendus après 15 minutes');
        // La période a commencé hier (commande libérée, aucun jour retenu : seules ses dates sont avancées)
        await writeLocal((c) => c.query(
            `UPDATE public.promotion_orders SET start_day = (now() AT TIME ZONE 'Africa/Dakar')::date - 1, end_day = (now() AT TIME ZONE 'Africa/Dakar')::date + 1 WHERE id = $1`, [freed.id]));
        const late = await confirmPaid(id);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(late.status), `remboursé (${late.status})`);
        assert.equal((await deliverWebhook(late)).status, 200, 'second webhook accepté');
        assert.deepEqual(await refundsOf(id), [Number(late.amount)], 'un seul remboursement, du montant entier');
        assert.equal((await orderOfPayment(id)).status, 'REMBOURSEE');
        assert.deepEqual(await ledgerOf(id), [], 'aucune écriture');
    });

    test('1 e. succès en retard après les 15 minutes, jours encore libres : jours repris, une écriture, aucun remboursement', async () => {
        const p = await newPartner('cv13b-retard');
        const ev = await newEvent(p, 'retard');
        const r = await pay(p, ev, J3.id, dayIn(50));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const id = String(r.body.payment_id);
        await age(id, 16);
        await daily({});
        assert.equal((await orderOfPayment(id)).status, 'LIBEREE', 'précondition : jours rendus');
        const late = await confirmPaid(id);
        assert.equal(late.status, 'SUCCESS');
        const order = await orderOfPayment(id);
        assert.equal(order.status, 'ACTIVE');
        assert.deepEqual(await daysOf(String(order.id)), [dayIn(50), dayIn(51), dayIn(52)], 'jours repris');
        assert.equal((await ledgerOf(id)).length, 1);
        assert.deepEqual(await refundsOf(id), []);
    });
});

// ── 1 bis. Événement plus disponible à la réception du paiement (décision de Fallou du 04/12) ──

describe('1 bis. paiement reçu quand l’événement n’est plus disponible : remboursé en entier, jamais activé', () => {
    async function refusedOnArrival(label: string, makeUnavailable: (eventId: string) => Promise<unknown>): Promise<void> {
        const p = await newPartner(`cv13b-${label}`);
        const ev = await newEvent(p, label);
        const r = await pay(p, ev, J3.id, dayIn(44));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const id = String(r.body.payment_id);
        await makeUnavailable(ev);
        const late = await confirmPaid(id);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(late.status), `remboursé (${late.status})`);
        assert.equal((await deliverWebhook(late)).status, 200, 'second webhook accepté');
        assert.deepEqual(await refundsOf(id), [Number(late.amount)], 'un seul remboursement, du montant entier');
        const order = await orderOfPayment(id);
        assert.deepEqual([order.status, order.activated_at], ['REMBOURSEE', null], 'commande jamais activée');
        assert.deepEqual(await daysOf(String(order.id)), [], 'jours rendus');
        assert.deepEqual(await ledgerOf(id), [], 'aucune écriture MISE_EN_AVANT');
        const notice = await outboxRows({ type: 'PAYMENT_REFUND_STARTED', userId: p.userId });
        assert.ok(notice.length > 0, 'avis de remboursement à l’organisateur');
    }

    test('1 f. événement annulé pendant le paiement', async () => {
        await refusedOnArrival('annule', (ev) => advanceEventTo(ev, 'ANNULE'));
    });

    test('1 g. événement déjà commencé à la réception du paiement', async () => {
        await refusedOnArrival('commence-ev', (ev) => shiftEventDates(ev, { startsInHours: -1, durationHours: 4 }));
    });
});

// ── 2. Sur-réservation ─────────────────────────────────────────────────────

describe('2. sur-réservation', () => {
    test('2 a. un jour complet au milieu d’une période de 3 jours : refus de ce jour, prochaine date libre exacte (transaction annulée)', async () => {
        const x = await newPartner('cv13b-milieu');
        const f = await newPartner('cv13b-milieu-f');
        const [ex, ef] = await Promise.all([newEvent(x, 'milieu'), newEvent(f, 'milieu plein')]);
        await inRolledBackTransaction(async (c) => {
            await c.query('UPDATE public.promotion_settings SET max_slots = 1');
            const { rows: busy } = await c.query<{ n: number }>(`SELECT count(*)::int AS n FROM public.promotion_days WHERE day BETWEEN $1::date AND $2::date`, [dayIn(54), dayIn(58)]);
            assert.equal(busy[0].n, 0, 'précondition : jours 54 à 58 libres');
            const { rows } = await c.query<{ id: string }>(
                `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                 VALUES ($1, $2, 'OFFERT', 1, $3::date, $3::date, 'OFFERT', 'ACTIVE', 0, 0, 'Jour plein', now()) RETURNING id`, [f.partnerId, ef, dayIn(55)]);
            await c.query(`INSERT INTO public.promotion_days (day, slot, order_id, event_id) VALUES ($1::date, 1, $2, $3)`, [dayIn(55), rows[0].id, ef]);
            const refused = await startInTx(c, x, ex, dayIn(54));
            assert.deepEqual([refused.ok, refused.code, refused.day, refused.next_free], [false, 'DAY_FULL', dayIn(55), dayIn(56)], JSON.stringify(refused));
            const accepted = await startInTx(c, x, ex, dayIn(56));
            assert.equal(accepted.ok, true, JSON.stringify(accepted));
            const { rows: count } = await c.query<{ n: number }>(`SELECT count(*)::int AS n FROM public.promotion_days WHERE day = $1::date`, [dayIn(55)]);
            assert.equal(count[0].n, 1, 'jamais plus que le nombre d’emplacements');
        });
    });

    test('2 b. emplacements réduits à 1 alors que deux commandes payées occupent le jour : elles gardent leur place, plus aucune vente (transaction annulée)', async () => {
        assert.ok(kept.t1 && kept.t3OrderId, 'précondition : commandes 1 a et 1 c');
        const y = await newPartner('cv13b-reduit');
        const ey = await newEvent(y, 'reduit');
        await inRolledBackTransaction(async (c) => {
            const { rows: before0 } = await c.query<{ n: number }>(`SELECT count(*)::int AS n FROM public.promotion_days WHERE day = $1::date`, [dayIn(44)]);
            assert.ok(before0[0].n >= 2, `précondition : deux jours vendus le ${dayIn(44)} (${before0[0].n})`);
            await c.query('UPDATE public.promotion_settings SET max_slots = 1');
            await c.query(`SELECT public.promotion_daily('{}'::jsonb)`);
            const { rows: orders } = await c.query<{ id: string; status: string; stopped_at: string | null; n: number }>(
                `SELECT o.id, o.status, o.stopped_at, (SELECT count(*)::int FROM public.promotion_days d WHERE d.order_id = o.id) AS n
                   FROM public.promotion_orders o WHERE o.id = ANY ($1::uuid[]) ORDER BY o.id`, [[kept.t1!.orderId, kept.t3OrderId]]);
            assert.deepEqual(orders.map((o) => [o.status, o.stopped_at, o.n]), [['ACTIVE', null, 3], ['ACTIVE', null, 3]], 'commandes payées intactes');
            const refused = await startInTx(c, y, ey, dayIn(44));
            assert.deepEqual([refused.ok, refused.code], [false, 'DAY_FULL'], JSON.stringify(refused));
            const { rows: after0 } = await c.query<{ n: number }>(`SELECT count(*)::int AS n FROM public.promotion_days WHERE day = $1::date`, [dayIn(44)]);
            assert.equal(after0[0].n, before0[0].n, 'aucun jour retiré ni ajouté');
        });
    });
});

// ── 3. Prix et durée figés ─────────────────────────────────────────────────

describe('3. prix et durée figés', () => {
    test('forfait modifié (prix, durée) puis retiré pendant le paiement : succès au prix et à la durée de la demande', async () => {
        const plan = await testPlan('deux jours', 2, 2500);
        const p = await newPartner('cv13b-fige');
        const ev = await newEvent(p, 'fige');
        const r = await pay(p, ev, plan.id, dayIn(50), { expected: 2500, days: 2 });
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const id = String(r.body.payment_id);
        await writeLocal(async (c) => {
            await c.query(`UPDATE public.promotion_plans SET price = 9900, days = 5 WHERE id = $1`, [plan.id]);
            await c.query(`DELETE FROM public.promotion_plans WHERE id = $1`, [plan.id]);
        });
        const done = await confirmPaid(id);
        assert.equal(done.status, 'SUCCESS');
        assert.equal(Number(done.amount), 2500, 'montant de la demande');
        const order = await orderOfPayment(id);
        assert.deepEqual([order.status, order.days, Number(order.list_price), Number(order.amount_paid), order.start_day, order.end_day, order.plan_code],
            ['ACTIVE', 2, 2500, 2500, dayIn(50), dayIn(51), plan.code]);
        assert.deepEqual((await ledgerOf(id)).map((l) => Number(l.amount)), [2500]);
    });
});

// ── 4. Accès ───────────────────────────────────────────────────────────────

describe('4. accès', () => {
    test('cliente : 403 ; visiteur : 401 ; organisateur d’une autre fiche : refusé, rien de créé ; reçu d’un autre compte : introuvable', async () => {
        assert.ok(kept.t1, 'précondition : paiement 1 a');
        const client = await newBuyer('cv13b-cliente');
        const asClient = await pay(client, kept.t1!.eventId, J3.id, dayIn(53));
        assert.deepEqual([asClient.status, asClient.body.code], [403, 'PARTNER_NOT_VALIDATED'], JSON.stringify(asClient.body));
        const anonymous = await pay(client, kept.t1!.eventId, J3.id, dayIn(53), { token: null });
        assert.equal(anonymous.status, 401, JSON.stringify(anonymous.body));
        const other = await newPartner('cv13b-autre');
        const asOther = await pay(other, kept.t1!.eventId, J3.id, dayIn(53));
        assert.equal(asOther.body.code, 'EVENT_NOT_FOUND', JSON.stringify(asOther.body));
        assert.deepEqual([...await paymentsOf(client.userId), ...await paymentsOf(other.userId)], [], 'aucun paiement créé');
        const { data: receipt, error } = await service.rpc('payment_receipt', { p_payment: kept.t1!.paymentId, p_user: other.userId });
        assert.equal(error, null);
        assert.deepEqual([(receipt as Row).ok, (receipt as Row).code], [false, 'NOT_FOUND']);
    });
});

// ── 5. Argent ──────────────────────────────────────────────────────────────

describe('5. argent', () => {
    test('5 a. compte « mise en avant » jamais retirable ; rien au compte de l’organisateur', async () => {
        assert.ok(kept.t1, 'précondition : paiement 1 a');
        const { data, error } = await service.rpc('withdrawal_request', { p: { user_id: kept.t1!.partner.userId, account_kind: 'MISE_EN_AVANT', gross_amount: 1000, operator: 'WAVE', phone_number: kept.t1!.partner.phone9 } });
        assert.equal(error, null, error?.message);
        assert.deepEqual([(data as Row).ok, (data as Row).code], [false, 'INVALID_ACCOUNT']);
        const bal = await balanceOf(kept.t1!.partner.userId, 'ORGANISATEUR');
        assert.deepEqual([bal.available, bal.pending], [0, 0], 'aucun crédit au compte de l’organisateur');
    });

    test('5 b. parrainage : une commission au parrain de l’organisateur pour le paiement gardé, aucune pour le doublon remboursé', async () => {
        const sponsor = await newBuyer('cv13b-parrain', { firstName: 'Ibrahima', lastName: 'Parrain' });
        const p = await newPartner('cv13b-filleul');
        const { error: relErr } = await service.from('referral_relationships').insert({
            sponsor_id: sponsor.userId, referred_id: p.userId, referral_type: 'CLIENT_TO_CLIENT', sponsor_status_at_creation: 'STANDARD',
            rate_n1_at_creation: 5, rate_n2_at_creation: 2, duration_months: 12,
            expires_at: new Date(Date.now() + 365 * DAY).toISOString(), is_active: true,
        });
        assert.equal(relErr, null, `relation de parrainage : ${relErr?.message}`);
        const ev = await newEvent(p, 'parrainage');
        const a = await pay(p, ev, J3.id, dayIn(47));
        assert.equal(a.status, 201, JSON.stringify(a.body));
        const first = await paymentById(String(a.body.payment_id));
        const { error: expErr } = await service.rpc('payment_release', { p_payment_id: first.id, p_status: 'EXPIRED', p_reason: 'TEST_CV13B' });
        assert.equal(expErr, null);
        const keptPay = await payAndConfirm(p, ev, J3.id, dayIn(47));
        providerSays(first, 'SUCCESS');
        assert.equal((await deliverWebhook(first)).status, 200);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes((await paymentById(first.id)).status), 'doublon remboursé');
        const { data: rows, error } = await service.from('referral_commissions').select('payment_id, sponsor_id, generation, amount').in('payment_id', [first.id, keptPay.id]);
        assert.equal(error, null, error?.message);
        const { data: payRow } = await service.from('payments').select('net_event_village_revenue').eq('id', keptPay.id).single();
        const expected = round2(Number(payRow!.net_event_village_revenue) * 5 / 100);
        assert.deepEqual((rows ?? []).map((x) => [x.payment_id, x.sponsor_id, x.generation, Number(x.amount)]),
            [[keptPay.id, sponsor.userId, 'N1', expected]], 'une commission N1 au taux de la relation, rien pour le doublon');
        // Au grand livre : une écriture COMMISSION au compte PARRAINAGE du parrain, rien au compte de l'organisateur
        const { data: ledger, error: lErr } = await service.from('finance_ledger').select('payment_id, owner_id, account_kind, entry_type, amount')
            .in('payment_id', [first.id, keptPay.id]).neq('entry_type', 'MISE_EN_AVANT');
        assert.equal(lErr, null, lErr?.message);
        assert.deepEqual((ledger ?? []).map((l) => [l.payment_id, l.owner_id, l.account_kind, l.entry_type, Number(l.amount)]),
            [[keptPay.id, sponsor.userId, 'PARRAINAGE', 'COMMISSION', expected]], 'commission au seul compte du parrain');
    });

    test('5 c. reçu figé : titre de l’événement, nom du forfait, durée, jours et prix vus au paiement', async () => {
        const plan = await testPlan('Reçu', 2, 3000);
        const p = await newPartner('cv13b-recu');
        const ev = await newEvent(p, 'recu');
        const { data: before0 } = await service.from('events').select('title').eq('id', ev).single();
        const title = String(before0!.title);
        const done = await payAndConfirm(p, ev, plan.id, dayIn(50), { expected: 3000, days: 2 });
        await writeLocal(async (c) => {
            await c.query(`UPDATE public.promotion_plans SET name = $2, price = 7000 WHERE id = $1`, [plan.id, `CV renommé ${plan.code.slice(2, 7)}`]);
            await c.query(`UPDATE public.events SET title = 'Titre changé après le paiement' WHERE id = $1`, [ev]);
        });
        const { data, error } = await service.rpc('payment_receipt', { p_payment: done.id, p_user: p.userId });
        assert.equal(error, null, error?.message);
        const r = data as Row;
        assert.equal(r.ok, true, JSON.stringify(r));
        const label = String(((r.lines as Row[])[0] ?? {}).label);
        assert.ok(label.includes(title), `titre vu au paiement : ${label}`);
        assert.ok(!label.includes('Titre changé'), `titre actuel absent : ${label}`);
        assert.ok(label.includes(`« ${plan.name} »`), `nom du forfait vu au paiement : ${label}`);
        assert.ok(label.includes('2 jours'), `durée : ${label}`);
        const fr = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
        assert.ok(label.includes(fr(dayIn(50))) && label.includes(fr(dayIn(51))), `jours : ${label}`);
        assert.deepEqual([r.target, r.seller, Number((r.amounts as Row).total)], ['PROMOTION', null, 3000]);
    });
});

// ── 6. Affichage ───────────────────────────────────────────────────────────

describe('6. affichage : rang du jour seulement pendant la période', () => {
    test('fin hier, début demain, arrêtée aujourd’hui : aucun rang ; en cours aujourd’hui : un rang (transaction annulée)', async () => {
        const p = await newPartner('cv13b-rang');
        const [eYesterday, eTomorrow, eStopped, eToday] = await Promise.all([newEvent(p, 'hier'), newEvent(p, 'demain'), newEvent(p, 'arretee'), newEvent(p, 'aujourdhui')]);
        await inRolledBackTransaction(async (c) => {
            const add = (ev: string, offset: number, stopped: boolean) => c.query(
                `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at, stopped_at, stopped_code)
                 VALUES ($1, $2, 'OFFERT', 1, (now() AT TIME ZONE 'Africa/Dakar')::date + $3::int, (now() AT TIME ZONE 'Africa/Dakar')::date + $3::int,
                         'OFFERT', 'ACTIVE', 0, 0, 'Rang de contre-vérification', now(), CASE WHEN $4 THEN now() END, CASE WHEN $4 THEN 'EVENT_CANCELLED' END)`,
                [p.partnerId, ev, offset, stopped]);
            await add(eYesterday, -1, false);
            await add(eTomorrow, 1, false);
            await add(eStopped, 0, true);
            await add(eToday, 0, false);
            const { rows } = await c.query<{ id: string; rank: number | null }>(
                `SELECT e.id, public.promotion_rank(e) AS rank FROM public.events e WHERE e.id = ANY ($1)`, [[eYesterday, eTomorrow, eStopped, eToday]]);
            const byId = new Map(rows.map((r) => [r.id, r.rank]));
            assert.deepEqual([byId.get(eYesterday), byId.get(eTomorrow), byId.get(eStopped)], [null, null, null], 'aucun rang hors de la période');
            assert.ok(Number.isInteger(byId.get(eToday)), `rang pendant la période : ${String(byId.get(eToday))}`);
        });
    });
});

// ── 7. Rappels ─────────────────────────────────────────────────────────────

describe('7. rappels', () => {
    test('deux passages en même temps : un seul avis de veille, un seul avis de fin ; aucune donnée personnelle', async () => {
        assert.ok(kept.t1, 'précondition : commande 1 a (jours 44 à 46)');
        const only = [kept.t1!.orderId];
        const eve = `${dayIn(45)}T10:00:00Z`;
        const runs = await Promise.all([daily({ now: eve, only_order_ids: only }), daily({ now: eve, only_order_ids: only })]);
        const created = runs.map((x) => Number(x.created)).sort((a, b) => a - b);
        assert.ok(created[0] === 0 && created[1] > 0, `un seul passage crée l’avis : ${JSON.stringify(created)}`);
        const { data: steps } = await service.from('promotion_reminders').select('step').eq('order_id', kept.t1!.orderId);
        assert.deepEqual((steps ?? []).map((s) => s.step), ['VEILLE']);
        const veille = await outboxRows({ keyPrefix: `PROMOTION_ENDING:${kept.t1!.orderId}` });
        assert.ok(veille.length > 0 && new Set(veille.map((r) => r.channel)).size === veille.length, `un avis par canal : ${veille.map((r) => r.channel).join(', ')}`);
        // Avis de fin : une fois, même rejoué (le report de nuit est la règle générique des avis, tests/parcours/avis2-nuit.test.ts)
        const next = `${dayIn(47)}T10:00:00Z`;
        const ends = await Promise.all([daily({ now: next, only_order_ids: only }), daily({ now: next, only_order_ids: only })]);
        assert.deepEqual(ends.map((x) => Number(x.created) > 0).sort(), [false, true], `un seul avis de fin : ${JSON.stringify(ends)}`);
        const fin = await outboxRows({ keyPrefix: `PROMOTION_ENDED:${kept.t1!.orderId}` });
        assert.ok(fin.length > 0 && new Set(fin.map((r) => r.channel)).size === fin.length, `un avis de fin par canal : ${fin.map((r) => r.channel).join(', ')}`);
        for (const r of [...veille, ...fin]) {
            assert.deepEqual(Object.keys(r.template_data).filter((k) => /name|nom|phone|email/i.test(k)), [], `aucune donnée personnelle : ${JSON.stringify(r.template_data)}`);
        }
    });
});

// ── 8. Super-administrateur ────────────────────────────────────────────────

describe('8. super-administrateur : jamais au-delà des emplacements, aucune écriture d’argent', () => {
    test('offrir ou prolonger sur un jour complet : 409 DAY_FULL ; ni paiement ni grand livre pour la fiche', async () => {
        const boss = await newAdmin('cv13b-boss', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const g = await newPartner('cv13b-offerte');
        const [eg, eh] = await Promise.all([newEvent(g, 'offerte'), newEvent(g, 'offerte 2')]);
        const grant = await callRoute('../../app/api/admin/mise-en-avant/offrir/route', 'POST', '/api/admin/mise-en-avant/offrir', boss.accessToken,
            { event_id: eg, days: 1, start_day: dayIn(56), reason: 'Geste de contre-vérification' });
        assert.equal(grant.status, 200, show(grant));
        fixtureOrders.push(String(grant.body.order_id));
        const owner = await newPartner('cv13b-plein');
        await fillDay(owner, dayIn(57));
        const n = await maxSlots();
        assert.equal(await takenOn(dayIn(57)), n, 'précondition : jour 57 complet');
        const extend = await callRoute('../../app/api/admin/mise-en-avant/prolonger/route', 'POST', '/api/admin/mise-en-avant/prolonger', boss.accessToken,
            { order_id: String(grant.body.order_id), days: 1, reason: 'Panne de contre-vérification' });
        assert.deepEqual([extend.status, extend.body.code], [409, 'DAY_FULL'], show(extend));
        const second = await callRoute('../../app/api/admin/mise-en-avant/offrir/route', 'POST', '/api/admin/mise-en-avant/offrir', boss.accessToken,
            { event_id: eh, days: 1, start_day: dayIn(57), reason: 'Geste de contre-vérification' });
        assert.deepEqual([second.status, second.body.code], [409, 'DAY_FULL'], show(second));
        assert.equal(await takenOn(dayIn(57)), n, 'jamais plus que le nombre d’emplacements');
        assert.deepEqual(await paymentsOf(g.userId), [], 'aucun paiement');
        const { data: ledger } = await service.from('finance_ledger').select('id').or(`partner_id.eq.${g.partnerId},owner_id.eq.${g.userId}`);
        assert.deepEqual(ledger ?? [], [], 'aucune écriture d’argent');
    });
});
