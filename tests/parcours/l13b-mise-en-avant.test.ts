/**
 * Lot 13b — mise en avant payante (migrations 20270206000001 à 003). Parcours réels : route de paiement, faux SamirPay,
 * webhook, fonctions de la base, routes de l'organisateur et du super-administrateur.
 *  A. idempotence : même clé d'écran → même paiement ; second paiement pendant le premier → 409 PAYMENT_PENDING ;
 *  B. confirmation : une commande ACTIVE, une seule écriture MISE_EN_AVANT au grand livre, même après deux webhooks ;
 *     aucun crédit à l'organisateur (paiement sans fiche vendeuse, aucune écriture ORGANISATEUR) ;
 *  C. aucun emplacement sans succès confirmé chez SamirPay (en attente, échec : jours rendus) ;
 *  D. paiement en double (succès tardif d'un paiement expiré, les jours étant déjà payés) : remboursé en entier ;
 *  E. aucune sur-réservation : deux paiements simultanés pour le dernier emplacement → un seul passe (l'autre : jour
 *     complet et prochaine date libre) ; paiement reçu quand l'emplacement n'était plus libre → remboursé en entier ;
 *  F. prix figé : prix changé par le super-administrateur entre l'affichage et le paiement → aucun paiement, nouveau
 *     prix rendu ; la commande garde le prix payé ;
 *  G. éligibilité vérifiée par la base (offre échue, événement d'une autre fiche, billets plus en vente) ;
 *  H. droits : un organisateur ne lit que ses commandes ; aucune écriture REST ; fonctions refusées aux comptes connectés ;
 *  I. rappels la veille de la fin et à la fin, une fois chacun ;
 *  J. événement annulé : mise en avant arrêtée, jours rendus, aucun remboursement ;
 *  K. super-administrateur : prix, emplacements, mise en avant offerte, prolongation, ADMIN refusé ;
 *  L. rang du jour (rotation) : un rang distinct par sortie sponsorisée, aucun pour les autres (transaction annulée) ;
 *  M. complément 1 : forfait ajouté (« Week-end », 3 jours), durée et prix changés pendant un paiement (la commande payée
 *     garde sa durée et son prix ; écran périmé : 409 PROMOTION_PLAN_CHANGED), retiré (commandes intactes), nom déjà
 *     pris, durée hors 1-30, six forfaits au plus, journal ;
 *  N. complément 1 : jours retenus 15 minutes au plus pendant un paiement (14 min : retenus ; 16 min : rendus) ;
 *  O. complément 2 : « Page publique des offres visible » (super-administrateur, motif, journal ; coupée : offres lues
 *     par les seuls organisateurs connectés).
 * Jours de test dans le futur (aucune commande du jour n'est laissée : l'ordre public des autres suites ne bouge pas).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { LEGAL_OK } from '../helpers/legal';
import { inRolledBackTransaction, writeLocal } from '../helpers/db';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { POST as createPaymentRoute } from '../../app/api/payments/create/route';
import { createPartnerEvent, jsonRequest, newPartner, type TestPartner } from './finance-helpers';
import { deliverWebhook, paymentById, providerSays, service, setFakeMode, fakePay, type PaymentRow } from './paiement-helpers';
import { advanceEventTo } from './cycle-helpers';
import { newAdmin, outboxRows } from './notif-helpers';
import { callRoute, confirmIdentity, show } from './f3d-helpers';
import { withSubscriptionRequired } from '../helpers/abonnement-obligatoire';

type Row = Record<string, unknown>;
const DAY = 86_400_000;
// Plages de jours des parties (aucune ne chevauche les jours remplis du E : 22-24 et 26-28)
const EVENT_IN_DAYS = 45;

const plans: Record<'J3' | 'J7', { id: string; price: number; name: string; days: number }> = {} as never;
const fixtureOrders: string[] = [];

/** Jour (AAAA-MM-JJ, heure de Dakar = UTC) dans `n` jours. */
function dayIn(n: number): string {
    return new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
}

before(async () => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    const { data, error } = await service.from('promotion_plans').select('id, code, price, name, days').in('code', ['J3', 'J7']);
    assert.equal(error, null, `forfaits : ${error?.message}`);
    for (const r of data ?? []) plans[r.code as 'J3' | 'J7'] = { id: String(r.id), price: Number(r.price), name: String(r.name), days: Number(r.days) };
    assert.ok(plans.J3 && plans.J7, 'forfaits J3 et J7 présents');
});

after(async () => {
    // Commandes de remplissage (offertes, posées par le test) retirées avec leurs jours
    if (fixtureOrders.length > 0) {
        await writeLocal((c) => c.query('DELETE FROM public.promotion_orders WHERE id = ANY ($1::uuid[])', [fixtureOrders]));
    }
    // Invariant financier, règle (h) comprise : une écriture MISE_EN_AVANT par commande payée, rien au compte organisateur
    await assertFinanceInvariants('lot 13b — mise en avant');
});

// ── Outils ─────────────────────────────────────────────────────────────────

interface Reply { status: number; body: Row }

async function newEvent(p: TestPartner, label: string): Promise<string> {
    const ev = await createPartnerEvent(p.partnerId, `l13b ${label}`, [{ name: 'Standard', price: 5000, total: 50 }], { daysFromNow: EVENT_IN_DAYS });
    return ev.eventId;
}

async function pay(p: TestPartner, eventId: string, planId: string, startDay: string, opts: { key?: string; expected?: number; days?: number } = {}): Promise<Reply> {
    const res = await createPaymentRoute(jsonRequest('/api/payments/create', 'POST', p.accessToken, {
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

async function payAndConfirm(p: TestPartner, eventId: string, planId: string, startDay: string): Promise<PaymentRow> {
    const r = await pay(p, eventId, planId, startDay);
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

async function maxSlots(): Promise<number> {
    const { data, error } = await service.from('promotion_settings').select('max_slots').single();
    assert.equal(error, null, `réglage : ${error?.message}`);
    return Number(data!.max_slots);
}

/**
 * Remplit `count` emplacements des jours [start, start+days-1] par des mises en avant offertes, posées en SQL direct (base
 * locale ; le rôle de service ne lit que promotion_days). Retirées en fin de fichier.
 */
async function fill(owner: TestPartner, start: string, days: number, count: number): Promise<void> {
    for (let i = 0; i < count; i++) {
        const eventId = await newEvent(owner, `remplissage ${i}`);
        await writeLocal(async (c) => {
            const { rows } = await c.query<{ id: string }>(
                `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                 VALUES ($1, $2, 'OFFERT', $3::int, $4::date, $4::date + $3::int - 1, 'OFFERT', 'ACTIVE', 0, 0, 'Remplissage de test', now())
                 RETURNING id`, [owner.partnerId, eventId, days, start]);
            fixtureOrders.push(rows[0].id);
            await c.query(
                `INSERT INTO public.promotion_days (day, slot, order_id, event_id)
                 SELECT g.day::date,
                        (SELECT min(s) FROM generate_series(1, 10) s
                          WHERE NOT EXISTS (SELECT 1 FROM public.promotion_days d WHERE d.day = g.day::date AND d.slot = s)),
                        $1, $2
                   FROM generate_series($3::date, $3::date + $4::int - 1, interval '1 day') AS g(day)`, [rows[0].id, eventId, start, days]);
        });
    }
}

async function takenOn(day: string): Promise<number> {
    const { count, error } = await service.from('promotion_days').select('day', { count: 'exact', head: true }).eq('day', day);
    assert.equal(error, null);
    return count ?? 0;
}

function userClient(token: string): SupabaseClient {
    return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: `Bearer ${token}` } },
    });
}

async function daily(p: Row): Promise<Row> {
    const { data, error } = await service.rpc('promotion_daily', { p });
    assert.equal(error, null, `promotion_daily : ${error?.message}`);
    assert.equal((data as Row).ok, true, JSON.stringify(data));
    return data as Row;
}

// ── A. Idempotence ─────────────────────────────────────────────────────────

describe('A. création idempotente, un paiement à la fois', () => {
    test('même clé → même paiement (200, duplicate) ; autre clé pendant l’attente → 409 PAYMENT_PENDING ; rien d’activé', async () => {
        const p = await newPartner('l13b-idem');
        const ev = await newEvent(p, 'idem');
        const key = `l13b-${randomUUID()}`;
        const first = await pay(p, ev, plans.J3.id, dayIn(10), { key });
        assert.equal(first.status, 201, JSON.stringify(first.body));
        const again = await pay(p, ev, plans.J3.id, dayIn(10), { key });
        assert.equal(again.status, 200, `rejeu de la même clé : ${JSON.stringify(again.body)}`);
        assert.equal(again.body.payment_id, first.body.payment_id, 'même paiement');
        assert.equal(again.body.duplicate, true);
        const other = await pay(p, ev, plans.J3.id, dayIn(10), { key: `l13b-${randomUUID()}` });
        assert.deepEqual([other.status, other.body.code], [409, 'PAYMENT_PENDING'], JSON.stringify(other.body));
        const order = await orderOfPayment(String(first.body.payment_id));
        assert.deepEqual([order.status, order.activated_at], ['EN_ATTENTE', null], 'commande en attente, jamais active');
        assert.deepEqual(await daysOf(String(order.id)), [dayIn(10), dayIn(11), dayIn(12)], 'jours retenus pendant le paiement');
    });
});

// ── B. Confirmation ────────────────────────────────────────────────────────

describe('B. confirmation : une commande active, une écriture au grand livre, aucun crédit à l’organisateur', () => {
    test('deux webhooks : commande ACTIVE au prix figé, une écriture MISE_EN_AVANT, paiement sans fiche vendeuse', async () => {
        const p = await newPartner('l13b-conf');
        const ev = await newEvent(p, 'conf');
        const done = await payAndConfirm(p, ev, plans.J3.id, dayIn(13));
        const again = await deliverWebhook(done);
        assert.equal(again.status, 200, 'second webhook accepté');
        const order = await orderOfPayment(done.id);
        assert.deepEqual([order.status, order.kind, Number(order.list_price), Number(order.amount_paid), order.start_day, order.end_day],
            ['ACTIVE', 'PAYE', plans.J3.price, plans.J3.price, dayIn(13), dayIn(15)]);
        assert.equal((await daysOf(String(order.id))).length, 3);
        const ledger = await ledgerOf(done.id);
        assert.deepEqual(ledger.map((l) => [l.account_kind, l.entry_type, Number(l.amount), l.source_key]),
            [['MISE_EN_AVANT', 'MISE_EN_AVANT', plans.J3.price, `MISE_EN_AVANT-${done.id}`]], 'une écriture au compte « mise en avant »');
        const { data: pay } = await service.from('payments').select('partner_id, event_id, partner_payout_amount, payment_target, amount').eq('id', done.id).single();
        assert.deepEqual([pay!.partner_id, pay!.event_id, Number(pay!.partner_payout_amount), pay!.payment_target, Number(pay!.amount)],
            [null, null, 0, 'PROMOTION', plans.J3.price], 'ni fiche vendeuse, ni événement, ni reversement');
        const { data: credit } = await service.from('finance_ledger').select('id').eq('partner_id', p.partnerId).neq('account_kind', 'MISE_EN_AVANT');
        assert.deepEqual(credit ?? [], [], 'aucun crédit au compte de l’organisateur');
        const success = await outboxRows({ type: 'PAYMENT_SUCCESS', userId: p.userId });
        assert.ok(success.length > 0, 'avis « Paiement confirmé »');
    });
});

// ── C. Aucun emplacement sans succès ───────────────────────────────────────

describe('C. aucun emplacement sans succès confirmé chez SamirPay', () => {
    test('webhook reçu mais SamirPay dit « en attente », puis échec : rien d’activé, jours rendus, aucune écriture', async () => {
        const p = await newPartner('l13b-nosuccess');
        const ev = await newEvent(p, 'nosuccess');
        const r = await pay(p, ev, plans.J3.id, dayIn(16));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const pending = await paymentById(String(r.body.payment_id));
        providerSays(pending, 'PENDING');
        await deliverWebhook(pending);
        assert.equal((await paymentById(pending.id)).status, 'PENDING');
        assert.equal((await orderOfPayment(pending.id)).status, 'EN_ATTENTE', 'aucune activation sur la seule foi du webhook');
        const { error } = await service.rpc('payment_release', { p_payment_id: pending.id, p_status: 'FAILED', p_reason: 'TEST_L13B' });
        assert.equal(error, null);
        await daily({});
        const order = await orderOfPayment(pending.id);
        assert.equal(order.status, 'LIBEREE', 'commande libérée après l’échec');
        assert.deepEqual(await daysOf(String(order.id)), [], 'jours rendus');
        assert.deepEqual(await ledgerOf(pending.id), [], 'aucune écriture');
        // Lot UX-A (§4.4) : l’échec d’un paiement de mise en avant prévient enfin le payeur.
        const failed = await outboxRows({ type: 'PAYMENT_NOT_COMPLETED', userId: p.userId });
        const mine = failed.filter((r) => String((r.template_data as Record<string, unknown>).payment_id) === pending.id);
        assert.ok(mine.length > 0, 'avis d’échec de paiement de mise en avant mis en file');
        assert.ok(mine.every((r) => (r.template_data as Record<string, unknown>).target === 'PROMOTION'), `cible PROMOTION dans les données : ${JSON.stringify(mine.map((r) => r.template_data))}`);
    });
});

// ── D. Paiement en double ──────────────────────────────────────────────────

describe('D. paiement en double : remboursé en entier', () => {
    test('succès tardif d’un paiement expiré alors que les mêmes jours sont payés : remboursement, une seule commande active', async () => {
        const p = await newPartner('l13b-double');
        const ev = await newEvent(p, 'double');
        const a = await pay(p, ev, plans.J3.id, dayIn(19));
        assert.equal(a.status, 201, JSON.stringify(a.body));
        const first = await paymentById(String(a.body.payment_id));
        const { error: expErr } = await service.rpc('payment_release', { p_payment_id: first.id, p_status: 'EXPIRED', p_reason: 'TEST_L13B' });
        assert.equal(expErr, null);
        const kept = await payAndConfirm(p, ev, plans.J3.id, dayIn(19));
        providerSays(first, 'SUCCESS');
        const hook = await deliverWebhook(first);
        assert.equal(hook.status, 200);
        const late = await paymentById(first.id);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(late.status), `paiement en double remboursé (${late.status})`);
        const { data: refunds } = await service.from('refunds').select('amount').eq('payment_id', first.id);
        assert.deepEqual((refunds ?? []).map((x) => Number(x.amount)), [Number(late.amount)], 'remboursement du montant entier');
        assert.equal((await orderOfPayment(first.id)).status, 'REMBOURSEE');
        assert.equal((await orderOfPayment(kept.id)).status, 'ACTIVE');
        assert.deepEqual(await ledgerOf(first.id), [], 'aucune écriture pour le doublon');
    });
});

// ── E. Aucune sur-réservation ──────────────────────────────────────────────

describe('E. aucune sur-réservation', () => {
    test('deux paiements simultanés pour le dernier emplacement : un seul passe ; l’autre reçoit « complet » et la prochaine date libre', async () => {
        const n = await maxSlots();
        const start = dayIn(22);
        const owner = await newPartner('l13b-remplissage');
        const already = await takenOn(start);
        await fill(owner, start, 3, Math.max(0, n - 1 - already));
        assert.equal(await takenOn(start), n - 1, 'un seul emplacement libre');
        const x = await newPartner('l13b-course-x');
        const y = await newPartner('l13b-course-y');
        const [ex, ey] = await Promise.all([newEvent(x, 'course x'), newEvent(y, 'course y')]);
        const [rx, ry] = await Promise.all([pay(x, ex, plans.J3.id, start), pay(y, ey, plans.J3.id, start)]);
        const statuses = [rx.status, ry.status].sort();
        assert.deepEqual(statuses, [201, 409], `un seul passe : ${JSON.stringify([rx.body, ry.body])}`);
        const loser = rx.status === 409 ? rx : ry;
        assert.equal(loser.body.code, 'DAY_FULL');
        assert.match(String(loser.body.error), /complet/i, 'message clair');
        assert.ok(loser.body.next_free === null || /^\d{4}-\d{2}-\d{2}$/.test(String(loser.body.next_free)), 'prochaine date libre rendue');
        const winner = rx.status === 201 ? rx : ry;
        await confirmPaid(String(winner.body.payment_id));
        assert.equal(await takenOn(start), n, 'jamais plus que le nombre d’emplacements');
    });

    test('paiement reçu quand l’emplacement n’était plus libre : remboursé en entier, aucune sur-réservation', async () => {
        const n = await maxSlots();
        const start = dayIn(26);
        const owner = await newPartner('l13b-remplissage-2');
        await fill(owner, start, 3, Math.max(0, n - 1 - (await takenOn(start))));
        const x = await newPartner('l13b-tard-x');
        const y = await newPartner('l13b-tard-y');
        const ex = await newEvent(x, 'tard x');
        const ey = await newEvent(y, 'tard y');
        const rx = await pay(x, ex, plans.J3.id, start);
        assert.equal(rx.status, 201, JSON.stringify(rx.body));
        const px = await paymentById(String(rx.body.payment_id));
        const { error } = await service.rpc('payment_release', { p_payment_id: px.id, p_status: 'EXPIRED', p_reason: 'TEST_L13B' });
        assert.equal(error, null);
        await payAndConfirm(y, ey, plans.J3.id, start);
        providerSays(px, 'SUCCESS');
        assert.equal((await deliverWebhook(px)).status, 200);
        const late = await paymentById(px.id);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(late.status), `remboursé (${late.status})`);
        assert.equal((await orderOfPayment(px.id)).status, 'REMBOURSEE');
        assert.equal(await takenOn(start), n, 'aucune sur-réservation');
    });
});

// ── F. Prix figé ───────────────────────────────────────────────────────────

describe('F. prix figé dans la commande', () => {
    test('prix changé entre l’affichage et le paiement : aucun paiement, nouveau prix rendu ; la commande garde le prix payé', async () => {
        const boss = await newAdmin('l13b-prix', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const route = '../../app/api/admin/mise-en-avant/forfait/route';
        const old = plans.J7.price;
        const raised = old + 2000;
        try {
            const set = await callRoute(route, 'POST', '/api/admin/mise-en-avant/forfait', boss.accessToken, { plan_id: plans.J7.id, name: plans.J7.name, days: plans.J7.days, price: raised, is_active: true, reason: 'Hausse de test' });
            assert.equal(set.status, 200, show(set));
            const p = await newPartner('l13b-prix-org');
            const ev = await newEvent(p, 'prix');
            const stale = await pay(p, ev, plans.J7.id, dayIn(30), { expected: old });
            assert.deepEqual([stale.status, stale.body.code, stale.body.amount], [409, 'PROMOTION_PRICE_CHANGED', raised], JSON.stringify(stale.body));
            const r = await pay(p, ev, plans.J7.id, dayIn(30), { expected: raised });
            assert.equal(r.status, 201, JSON.stringify(r.body));
            const back = await callRoute(route, 'POST', '/api/admin/mise-en-avant/forfait', boss.accessToken, { plan_id: plans.J7.id, name: plans.J7.name, days: plans.J7.days, price: old, is_active: true, reason: 'Retour au prix de test' });
            assert.equal(back.status, 200, show(back));
            await confirmPaid(String(r.body.payment_id));
            const order = await orderOfPayment(String(r.body.payment_id));
            assert.deepEqual([Number(order.list_price), Number(order.amount_paid)], [raised, raised], 'prix payé figé');
            const decimal = await callRoute(route, 'POST', '/api/admin/mise-en-avant/forfait', boss.accessToken, { plan_id: plans.J7.id, name: plans.J7.name, days: plans.J7.days, price: 5000.5, is_active: true, reason: 'Décimal refusé' });
            assert.equal(decimal.status, 400, `francs CFA entiers : ${show(decimal)}`);
        } finally {
            await writeLocal((c) => c.query('UPDATE public.promotion_plans SET name = $2, days = $3::int, price = $4::int, is_active = true WHERE id = $1',
                [plans.J7.id, plans.J7.name, plans.J7.days, old]));
        }
    });
});

// ── G. Éligibilité ─────────────────────────────────────────────────────────

describe('G. éligibilité vérifiée par la base', () => {
    test('offre échue, événement d’une autre fiche, billets plus en vente : refusés, rien de créé', async () => {
        const a = await newPartner('l13b-elig-a');
        const b = await newPartner('l13b-elig-b');
        const evA = await newEvent(a, 'elig a');
        const other = await pay(b, evA, plans.J3.id, dayIn(33));
        assert.deepEqual([other.status, other.body.code], [400, 'EVENT_NOT_FOUND'], JSON.stringify(other.body));

        const evB = await newEvent(b, 'elig b');
        const { error: catErr } = await service.from('ticket_categories').update({ is_active: false }).eq('event_id', evB);
        assert.equal(catErr, null);
        const closed = await pay(b, evB, plans.J3.id, dayIn(33));
        assert.deepEqual([closed.status, closed.body.code], [400, 'TICKETS_NOT_ON_SALE'], JSON.stringify(closed.body));

        const { error: trialErr } = await service.from('partners').update({
            trial_started_at: new Date(Date.now() - 70 * DAY).toISOString(), trial_ends_at: new Date(Date.now() - 10 * DAY).toISOString(),
        }).eq('id', a.partnerId);
        assert.equal(trialErr, null);
        // Lot « Ajustements du cahier des charges » : le blocage du 13a-1 ne vaut que si l'abonnement est obligatoire
        // (réglage coupé par défaut, le cas « coupé » est prouvé par tests/parcours/cdc-ajustements.test.ts, section A)
        const restoreRequired = await withSubscriptionRequired();
        try {
            const blocked = await pay(a, evA, plans.J3.id, dayIn(33));
            assert.deepEqual([blocked.status, blocked.body.code], [403, 'SUBSCRIPTION_REQUIRED'], JSON.stringify(blocked.body));
        } finally {
            await restoreRequired();
        }
        const { data: orders } = await service.from('promotion_orders').select('id').in('event_id', [evA, evB]);
        assert.deepEqual(orders ?? [], [], 'aucune commande créée');
    });
});

// ── H. Droits ──────────────────────────────────────────────────────────────

describe('H. droits : chacun ses commandes, aucune écriture directe', () => {
    test('lecture bornée à sa fiche ; INSERT, jours et fonctions refusés à un compte connecté ; écran d’un autre événement : 404', async () => {
        const a = await newPartner('l13b-rls-a');
        const b = await newPartner('l13b-rls-b');
        const ev = await newEvent(a, 'rls');
        await payAndConfirm(a, ev, plans.J3.id, dayIn(36));
        const mine = await userClient(a.accessToken).from('promotion_orders').select('id, partner_id');
        assert.equal(mine.error, null);
        assert.deepEqual([...new Set((mine.data ?? []).map((r) => r.partner_id))], [a.partnerId], 'A ne lit que ses commandes');
        const theirs = await userClient(b.accessToken).from('promotion_orders').select('id').eq('event_id', ev);
        assert.deepEqual(theirs.data ?? [], [], 'B ne voit rien de A');
        const ins = await userClient(a.accessToken).from('promotion_orders').insert({
            partner_id: a.partnerId, event_id: ev, plan_code: 'X', days: 1, start_day: dayIn(37), end_day: dayIn(37), kind: 'OFFERT', status: 'ACTIVE',
            list_price: 0, amount_paid: 0, reason: 'tentative',
        });
        assert.ok(ins.error, 'aucune écriture REST');
        const days = await userClient(a.accessToken).from('promotion_days').select('day');
        assert.ok(days.error || (days.data ?? []).length === 0, 'jours fermés aux comptes connectés');
        for (const fn of ['promotion_payment_start', 'promotion_daily', 'promotion_partner_view', 'promotion_admin_view', 'admin_promotion_grant']) {
            const r = await userClient(a.accessToken).rpc(fn, { p: {} });
            assert.ok(r.error, `${fn} refusée à un compte connecté`);
        }
        const view = await callRoute('../../app/api/partner/promotions/route', 'GET', `/api/partner/promotions?event=${ev}`, b.accessToken);
        assert.equal(view.status, 404, `écran d’un événement d’une autre fiche : ${show(view)}`);
        const own = await callRoute('../../app/api/partner/promotions/route', 'GET', `/api/partner/promotions?event=${ev}`, a.accessToken);
        assert.equal(own.status, 200, show(own));
        assert.ok(Array.isArray((own.body.event as Row).calendar), 'calendrier servi');
    });
});

// ── I. Rappels ─────────────────────────────────────────────────────────────

describe('I. rappels la veille de la fin et à la fin, une fois chacun', () => {
    test('veille (à partir de 9 h) : PROMOTION_ENDING une fois ; lendemain du dernier jour : PROMOTION_ENDED une fois', async () => {
        const p = await newPartner('l13b-rappels');
        const ev = await newEvent(p, 'rappels');
        const done = await payAndConfirm(p, ev, plans.J3.id, dayIn(38));
        const order = await orderOfPayment(done.id);
        const only = [String(order.id)];
        const eve = `${dayIn(39)}T10:00:00Z`;
        assert.ok(Number((await daily({ now: eve, only_order_ids: only })).created) > 0, 'rappel de la veille');
        assert.equal(Number((await daily({ now: eve, only_order_ids: only })).created), 0, 'une seule fois');
        const ending = await outboxRows({ type: 'PROMOTION_ENDING', userId: p.userId });
        assert.ok(ending.length > 0 && ending.every((r) => r.idempotency_key.startsWith(`PROMOTION_ENDING:${String(order.id)}`)), 'avis de la veille');
        const next = `${dayIn(41)}T10:00:00Z`;
        assert.ok(Number((await daily({ now: next, only_order_ids: only })).created) > 0, 'avis de fin');
        assert.equal(Number((await daily({ now: next, only_order_ids: only })).created), 0, 'une seule fois');
    });
});

// ── J. Événement annulé ────────────────────────────────────────────────────

describe('J. événement plus disponible : la mise en avant s’arrête', () => {
    test('événement annulé : commande arrêtée, jours rendus, aucun remboursement', async () => {
        const p = await newPartner('l13b-annule');
        const ev = await newEvent(p, 'annule');
        const done = await payAndConfirm(p, ev, plans.J3.id, dayIn(13));
        const order = await orderOfPayment(done.id);
        await advanceEventTo(ev, 'ANNULE');
        const r = await daily({ only_order_ids: [order.id] });
        assert.equal(Number(r.stopped), 1, JSON.stringify(r));
        const after = await orderOfPayment(done.id);
        assert.deepEqual([after.status, after.stopped_code], ['ACTIVE', 'EVENT_CANCELLED']);
        assert.deepEqual(await daysOf(String(order.id)), [], 'jours rendus');
        assert.equal((await paymentById(done.id)).status, 'SUCCESS', 'aucun remboursement');
        const { data: refunds } = await service.from('refunds').select('id').eq('payment_id', done.id);
        assert.deepEqual(refunds ?? [], []);
    });
});

// ── K. Super-administrateur ────────────────────────────────────────────────

describe('K. super-administrateur', () => {
    test('emplacements, mise en avant offerte, prolongation (notées avec motif) ; ADMIN refusé', async () => {
        const boss = await newAdmin('l13b-boss', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const view = await callRoute('../../app/api/admin/mise-en-avant/route', 'GET', '/api/admin/mise-en-avant', boss.accessToken);
        assert.equal(view.status, 200, show(view));
        const old = await maxSlots();
        try {
            const slots = await callRoute('../../app/api/admin/mise-en-avant/emplacements/route', 'POST', '/api/admin/mise-en-avant/emplacements', boss.accessToken, { max_slots: old + 1, reason: 'Essai du réglage' });
            assert.equal(slots.status, 200, show(slots));
            assert.equal(await maxSlots(), old + 1);
        } finally {
            const back = await callRoute('../../app/api/admin/mise-en-avant/emplacements/route', 'POST', '/api/admin/mise-en-avant/emplacements', boss.accessToken, { max_slots: old, reason: 'Retour au réglage' });
            assert.equal(back.status, 200, show(back));
        }

        const p = await newPartner('l13b-offerte');
        const ev = await newEvent(p, 'offerte');
        const grant = await callRoute('../../app/api/admin/mise-en-avant/offrir/route', 'POST', '/api/admin/mise-en-avant/offrir', boss.accessToken,
            { event_id: ev, days: 2, start_day: dayIn(41), reason: 'Geste commercial de test' });
        assert.equal(grant.status, 200, show(grant));
        const orderId = String(grant.body.order_id);
        const { data: offered } = await service.from('promotion_orders').select('kind, status, amount_paid, payment_id, reason, granted_by, end_day').eq('id', orderId).single();
        assert.deepEqual([offered!.kind, offered!.status, Number(offered!.amount_paid), offered!.payment_id, offered!.reason, offered!.granted_by, offered!.end_day],
            ['OFFERT', 'ACTIVE', 0, null, 'Geste commercial de test', boss.userId, dayIn(42)]);

        const extend = await callRoute('../../app/api/admin/mise-en-avant/prolonger/route', 'POST', '/api/admin/mise-en-avant/prolonger', boss.accessToken,
            { order_id: orderId, days: 1, reason: 'Panne d’affichage de test' });
        assert.equal(extend.status, 200, show(extend));
        const { data: longer } = await service.from('promotion_orders').select('end_day, extra_days').eq('id', orderId).single();
        assert.deepEqual([longer!.end_day, longer!.extra_days], [dayIn(43), 1]);
        assert.deepEqual(await daysOf(orderId), [dayIn(41), dayIn(42), dayIn(43)]);
        const { data: actions } = await service.from('promotion_admin_actions').select('kind, reason').eq('order_id', orderId).order('created_at');
        assert.deepEqual((actions ?? []).map((a) => [a.kind, a.reason]), [['OFFERTE', 'Geste commercial de test'], ['PROLONGATION', 'Panne d’affichage de test']]);

        const noReason = await callRoute('../../app/api/admin/mise-en-avant/prolonger/route', 'POST', '/api/admin/mise-en-avant/prolonger', boss.accessToken, { order_id: orderId, days: 1, reason: '' });
        assert.equal(noReason.status, 400, `motif obligatoire : ${show(noReason)}`);
        const admin = await newAdmin('l13b-admin', ['payments.read']);
        const denied = await callRoute('../../app/api/admin/mise-en-avant/route', 'GET', '/api/admin/mise-en-avant', admin.accessToken);
        assert.deepEqual([denied.status, denied.body.code], [403, 'SUPERADMIN_ONLY'], show(denied));
    });
});

// ── L. Rang du jour ────────────────────────────────────────────────────────

describe('L. rang du jour des sorties sponsorisées', () => {
    test('deux mises en avant du jour : rangs 0 et 1 ; une sortie sans mise en avant : aucun rang (transaction annulée)', async () => {
        const p = await newPartner('l13b-rang');
        const [e1, e2, e3] = await Promise.all([newEvent(p, 'rang 1'), newEvent(p, 'rang 2'), newEvent(p, 'rang 3')]);
        await inRolledBackTransaction(async (c) => {
            // Le jour même : aucune autre commande de test ne couvre aujourd'hui ; celles d'un autre usage changent n
            for (const ev of [e1, e2]) {
                const { rows } = await c.query<{ id: string }>(
                    `INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                     VALUES ($1, $2, 'OFFERT', 1, (now() AT TIME ZONE 'Africa/Dakar')::date, (now() AT TIME ZONE 'Africa/Dakar')::date, 'OFFERT', 'ACTIVE', 0, 0, 'Rang de test', now())
                     RETURNING id`, [p.partnerId, ev]);
                assert.equal(rows.length, 1);
            }
            const { rows } = await c.query<{ id: string; rank: number | null }>(
                `SELECT e.id, public.promotion_rank(e) AS rank FROM public.events e WHERE e.id = ANY ($1)`, [[e1, e2, e3]]);
            const byId = new Map(rows.map((r) => [r.id, r.rank]));
            assert.equal(byId.get(e3), null, 'aucun rang sans mise en avant');
            const ranks = [byId.get(e1), byId.get(e2)];
            assert.ok(ranks.every((r) => Number.isInteger(r)), JSON.stringify(ranks));
            assert.notEqual(ranks[0], ranks[1], 'rangs distincts (tournée équitable)');
        });
    });
});

// ── M. Forfaits : ajout, durée, retrait (complément 1) ─────────────────────

describe('M. forfaits ajoutés, modifiés (durée, prix) ou retirés par le super-administrateur', () => {
    test('« Week-end » 3 jours ajouté, payé ; durée et prix changés : la commande payée garde les siens ; retiré : commande intacte', async () => {
        const boss = await newAdmin('l13b-forfaits', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const save = (body: Row) => callRoute('../../app/api/admin/mise-en-avant/forfait/route', 'POST', '/api/admin/mise-en-avant/forfait', boss.accessToken, body);
        const remove = (body: Row) => callRoute('../../app/api/admin/mise-en-avant/forfait/retirer/route', 'POST', '/api/admin/mise-en-avant/forfait/retirer', boss.accessToken, body);
        const name = `Week-end ${randomUUID().slice(0, 6)}`;
        const created: string[] = [];
        try {
            const add = await save({ name, days: 3, price: 4000, is_active: true, reason: 'Forfait court de test' });
            assert.equal(add.status, 200, show(add));
            assert.equal(add.body.created, true);
            const planId = String(add.body.plan_id);
            created.push(planId);
            const { data: plan } = await service.from('promotion_plans').select('code, name, days, price, is_active').eq('id', planId).single();
            assert.deepEqual([plan!.name, plan!.days, Number(plan!.price), plan!.is_active], [name, 3, 4000, true]);

            const p = await newPartner('l13b-forfaits-org');
            const ev = await newEvent(p, 'forfaits');
            const view = await callRoute('../../app/api/partner/promotions/route', 'GET', `/api/partner/promotions?event=${ev}`, p.accessToken);
            assert.equal(view.status, 200, show(view));
            const offered = (view.body.plans as Row[]).find((x) => x.id === planId);
            assert.deepEqual([offered?.label, offered?.days, offered?.price], [name, 3, 4000], 'proposé à l’organisateur avec son nom');

            const r = await pay(p, ev, planId, dayIn(33), { expected: 4000, days: 3 });
            assert.equal(r.status, 201, JSON.stringify(r.body));
            // Pendant le paiement : durée 2 jours, prix 3 000 F
            const changed = await save({ plan_id: planId, name, days: 2, price: 3000, is_active: true, reason: 'Durée raccourcie de test' });
            assert.equal(changed.status, 200, show(changed));
            await confirmPaid(String(r.body.payment_id));
            const order = await orderOfPayment(String(r.body.payment_id));
            assert.deepEqual([order.status, order.days, Number(order.list_price), Number(order.amount_paid), order.start_day, order.end_day],
                ['ACTIVE', 3, 4000, 4000, dayIn(33), dayIn(35)], 'durée et prix payés figés');
            assert.equal((await daysOf(String(order.id))).length, 3);

            const p2 = await newPartner('l13b-forfaits-org2');
            const ev2 = await newEvent(p2, 'forfaits 2');
            const stale = await pay(p2, ev2, planId, dayIn(33), { expected: 4000, days: 3 });
            assert.deepEqual([stale.status, stale.body.code, stale.body.days, stale.body.amount], [409, 'PROMOTION_PLAN_CHANGED', 2, 3000], JSON.stringify(stale.body));
            const { count: none } = await service.from('promotion_orders').select('id', { count: 'exact', head: true }).eq('event_id', ev2);
            assert.equal(none, 0, 'aucune commande sur un écran périmé');

            const taken = await save({ name: plans.J3.name.toUpperCase(), days: 4, price: 6000, is_active: true, reason: 'Nom déjà pris' });
            assert.deepEqual([taken.status, taken.body.code], [409, 'PLAN_NAME_TAKEN'], show(taken));
            const tooLong = await save({ name: `${name} long`, days: 31, price: 6000, is_active: true, reason: 'Durée hors limites' });
            assert.equal(tooLong.status, 400, `durée de 1 à 30 jours : ${show(tooLong)}`);

            const noReason = await remove({ plan_id: planId, reason: '' });
            assert.equal(noReason.status, 400, `motif obligatoire : ${show(noReason)}`);
            const gone = await remove({ plan_id: planId, reason: 'Forfait de test retiré' });
            assert.equal(gone.status, 200, show(gone));
            created.splice(created.indexOf(planId), 1);
            const { data: left } = await service.from('promotion_plans').select('id').eq('id', planId);
            assert.deepEqual(left ?? [], [], 'forfait retiré');
            const kept = await orderOfPayment(String(r.body.payment_id));
            assert.deepEqual([kept.status, kept.days, Number(kept.amount_paid), kept.plan_code, kept.plan_id], ['ACTIVE', 3, 4000, plan!.code, null],
                'la commande payée reste entière');
            const again = await remove({ plan_id: planId, reason: 'Retrait en double' });
            assert.deepEqual([again.status, again.body.code], [404, 'PLAN_NOT_FOUND'], show(again));

            const { data: journal } = await service.from('promotion_admin_actions').select('kind, reason, before_value, after_value')
                .or(`after_value->>code.eq.${plan!.code},before_value->>code.eq.${plan!.code}`).order('created_at');
            assert.deepEqual((journal ?? []).map((a) => [a.kind, a.reason]),
                [['FORFAIT_AJOUTE', 'Forfait court de test'], ['FORFAIT', 'Durée raccourcie de test'], ['FORFAIT_RETIRE', 'Forfait de test retiré']]);
            const edit = (journal ?? [])[1];
            assert.deepEqual([(edit.before_value as Row).days, (edit.after_value as Row).days, Number((edit.after_value as Row).price)], [3, 2, 3000]);

            // Six forfaits au plus
            const { count } = await service.from('promotion_plans').select('id', { count: 'exact', head: true });
            for (let i = count ?? 0; i < 6; i++) {
                const extra = await save({ name: `Plafond ${i} ${randomUUID().slice(0, 4)}`, days: 5, price: 7000, is_active: false, reason: 'Plafond de test' });
                assert.equal(extra.status, 200, show(extra));
                created.push(String(extra.body.plan_id));
            }
            const seventh = await save({ name: `Septième ${randomUUID().slice(0, 4)}`, days: 5, price: 7000, is_active: false, reason: 'Plafond de test' });
            assert.deepEqual([seventh.status, seventh.body.code], [409, 'PLAN_LIMIT'], show(seventh));
        } finally {
            for (const id of created) {
                const done = await remove({ plan_id: id, reason: 'Nettoyage du test' });
                assert.equal(done.status, 200, show(done));
            }
        }
    });
});

// ── N. Jours retenus 15 minutes (complément 1) ─────────────────────────────

describe('N. jours retenus 15 minutes au plus pendant un paiement', () => {
    test('paiement en attente depuis 14 min : jours retenus, second paiement refusé ; depuis 16 min : jours rendus, nouveau paiement possible', async () => {
        const p = await newPartner('l13b-15min');
        const ev = await newEvent(p, '15 min');
        const r = await pay(p, ev, plans.J3.id, dayIn(37));
        assert.equal(r.status, 201, JSON.stringify(r.body));
        const paymentId = String(r.body.payment_id);
        const age = (minutes: number) => writeLocal((c) => c.query(`UPDATE public.payments SET created_at = now() - make_interval(mins => $2::int) WHERE id = $1`, [paymentId, minutes]));

        await age(14);
        await daily({});
        const held = await orderOfPayment(paymentId);
        assert.equal(held.status, 'EN_ATTENTE', 'encore retenue à 14 minutes');
        assert.equal((await daysOf(String(held.id))).length, 3);
        const busy = await pay(p, ev, plans.J3.id, dayIn(37), { key: `l13b-${randomUUID()}` });
        assert.deepEqual([busy.status, busy.body.code], [409, 'PAYMENT_PENDING'], JSON.stringify(busy.body));

        await age(16);
        await daily({});
        const freed = await orderOfPayment(paymentId);
        assert.equal(freed.status, 'LIBEREE', 'rendue après 15 minutes');
        assert.deepEqual(await daysOf(String(freed.id)), [], 'jours rendus');
        assert.deepEqual(await ledgerOf(paymentId), [], 'aucune écriture');
        const next = await pay(p, ev, plans.J3.id, dayIn(37), { key: `l13b-${randomUUID()}` });
        assert.equal(next.status, 201, `nouveau paiement possible : ${JSON.stringify(next.body)}`);
        await writeLocal((c) => c.query(`UPDATE public.payments SET created_at = now() - interval '20 minutes' WHERE id = $1`, [String(next.body.payment_id)]));
        await daily({});
    });
});

// ── O. Page publique des offres (complément 2) ─────────────────────────────

describe('O. réglage « Page publique des offres visible »', () => {
    test('coupée par le super-administrateur (motif, journal) : offres lues par un organisateur connecté seulement', async () => {
        const boss = await newAdmin('l13b-offres', [], { role: 'SUPERADMIN' });
        await confirmIdentity(boss);
        const route = '../../app/api/admin/subscriptions/public-offers/route';
        const set = (body: Row) => callRoute(route, 'PATCH', '/api/admin/subscriptions/public-offers', boss.accessToken, body);
        const { publicOffersVisible } = await import('../../lib/subscriptions/offers-visibility.server');
        try {
            const noReason = await set({ visible: false, reason: '' });
            assert.equal(noReason.status, 400, `motif obligatoire : ${show(noReason)}`);
            const off = await set({ visible: false, reason: 'Offres en préparation' });
            assert.deepEqual([off.status, off.body.public_offers_visible], [200, false], show(off));
            assert.equal(await publicOffersVisible(), false);
            const overview = await callRoute('../../app/api/admin/subscriptions/route', 'GET', '/api/admin/subscriptions', boss.accessToken);
            assert.equal(overview.body.public_offers_visible, false, show(overview));
            const { data: audit } = await service.from('audit_logs').select('old_value, new_value, metadata')
                .eq('action', 'SUBSCRIPTION_PUBLIC_OFFERS_SET').eq('user_id', boss.userId);
            assert.deepEqual((audit ?? []).map((a) => [(a.new_value as Row).public_offers_visible, (a.metadata as Row).reason]), [[false, 'Offres en préparation']]);

            const org = await newPartner('l13b-offres-org');
            const seen = await callRoute('../../app/api/partner/offres/route', 'GET', '/api/partner/offres', org.accessToken);
            assert.equal(seen.status, 200, show(seen));
            assert.ok(Array.isArray(seen.body.plans), 'offres lues par l’organisateur');
            const back = await set({ visible: true, reason: 'Offres de nouveau publiques' });
            assert.deepEqual([back.status, back.body.public_offers_visible], [200, true], show(back));
            const admin = await newAdmin('l13b-offres-adm', ['payments.read']);
            const denied = await callRoute(route, 'PATCH', '/api/admin/subscriptions/public-offers', admin.accessToken, { visible: false, reason: 'Refusé à un ADMIN' });
            assert.equal(denied.status, 403, show(denied));
            assert.equal(await publicOffersVisible(), true, 'un ADMIN ne coupe pas la page');
        } finally {
            await writeLocal((c) => c.query('UPDATE public.subscription_settings SET public_offers_visible = true WHERE id'));
        }
    });
});
