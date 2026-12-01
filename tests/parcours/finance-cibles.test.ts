/**
 * Lot 3.0 — filet de sécurité des cibles de paiement hors billetterie (commande, salle, table,
 * abonnement). Une suite de parcours minimale par cible :
 *  - cible créée par le service_role (lignes minimales valides selon les migrations) ;
 *  - POST /api/payments/create (session ACTIF, Wave, téléphone payeur) → paiement PENDING, montant
 *    envoyé à SamirPay = total du paiement ;
 *  - succès chez SamirPay puis webhook → paiement SUCCESS et effet métier sur la cible ;
 *  - second parcours en échec : FAILED chez SamirPay, paiement vieilli de 20 min, réconciliation
 *    par le cron → paiement FAILED, cible annulée (ou abonnement non activé) ;
 *  - montants du moteur unique (contrat B) : marché (commande, salle, table) total = facial + frais
 *    de service (arrondi au FCFA supérieur par unité), reversement = facial ; abonnement sans frais de
 *    service, reversement 0, net EV = facial − agrégateur.
 * La salle est créée avec un acompte de 100 % (solde 0) : la règle acompte / solde n'est pas fixée par
 * le contrat B, le montant dû est alors le même quelle que soit la règle retenue.
 * Lot 7 (T20, D55, D56) : /api/payments/create répond 404 pour une commande, une salle ou une table quand
 * l'interrupteur du service est fermé (défaut) ; la création du paiement de ces trois cibles est donc faite
 * sous withFeatureFlags (interrupteur du service ouvert, restauré ensuite). La confirmation (webhook) et la
 * réconciliation (cron) restent hors interrupteur (routes « à ne pas couper ») : elles s'exécutent interrupteur
 * fermé. L'abonnement n'est pas concerné. Rouge jusqu'à fix(7.0a) (clés features.* absentes).
 */
import '../helpers/env';
import { LEGAL_OK } from '../helpers/legal';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { assertFinanceInvariants } from '../helpers/finance-invariants';
import { tableReservationFixture } from '../helpers/table-fixtures';
import { getSetting, jsonRequest, newPartner, round2, superadminId, type TestPartner } from './finance-helpers';
import { withFeatureFlags, type FeatureFlag } from './terrain-helpers';
import { newProduct, newShop } from './l12a-helpers';
import {
    cronRequest, deliverWebhook, importModule, initCalls, newBuyer, paymentById, providerSays, service,
    type Buyer, type PaymentRow,
} from './paiement-helpers';

type Handler = (req: NextRequest, ctx?: unknown) => Promise<Response>;
type Target = 'ORDER' | 'HALL_RESERVATION' | 'TABLE_RESERVATION' | 'SUBSCRIPTION';

let createPaymentRoute: Handler;
let cron: Handler;
let partner: TestPartner;
let client: Buyer;

/** Dates futures distinctes (une par parcours) : aucune collision avec les contraintes d'exclusion. */
let dayOffset = 40;
function futureDate(): string {
    dayOffset += 1;
    return new Date(Date.now() + dayOffset * 24 * 3600 * 1000).toISOString().slice(0, 10);
}

before(async () => {
    ({ POST: createPaymentRoute } = await importModule('../../app/api/payments/create/route'));
    ({ GET: cron } = await importModule('../../app/api/cron/payments-reconcile/route'));
    partner = await newPartner('cibles');
    client = await newBuyer('cibles-client', { firstName: 'Ndeye', lastName: 'Cliente' });
});

after(async () => {
    await assertFinanceInvariants('finance-cibles');
});

// ── Création des cibles (service_role) ─────────────────────────────────────

// Lot 12a (modification signalée au rapport) : une commande ne s'écrit plus directement (garde des commandes) ; elle se
// crée par order_create dans un établissement validé qui vend (montants calculés en base) et se paie par
// order_payment_create. Frais de service des commandes 5 % (orders.service_fee_rate), égaux à finance.service_fee_rate.
async function createOrder(facial: number): Promise<string> {
    if (!orderShop) orderShop = await newShop(partner);
    const product = await newProduct(partner, orderShop, { price: facial });
    return withFeatureFlags({ orders: true }, async () => {
        const { orderInput } = await import('../../lib/orders/booking');
        const { data, error } = await service.rpc('order_create', { p: orderInput(client.userId, { venueId: orderShop, mode: 'RETRAIT', items: [{ productId: product, quantity: 1 }] }) });
        assert.equal(error, null, `commande : ${error?.message}`);
        const r = data as { ok?: boolean; order_id?: string };
        assert.equal(r.ok, true, JSON.stringify(r));
        return String(r.order_id);
    });
}
let orderShop: string | null = null;

// Lot 10a (modification signalée au rapport) : une réservation de salle se crée par hall_reserve (montants calculés en base,
// salle validée par l'administration, service ouvert) et se paie par une part (« INTEGRAL » ici) ; l'insertion directe
// d'une réservation sans montants figés ne se paie plus.
async function createHallReservation(facial: number): Promise<string> {
    const { data: hall, error: hallErr } = await service.from('halls').insert({
        partner_id: partner.partnerId, name: `TEST Salle ${randomUUID().slice(0, 8)}`, capacity: 100,
        price_per_day: facial, deposit_value: 100, city: 'Dakar', is_active: true,
        /* lot Carte B3 : position obligatoire pour valider */ latitude: 14.6928, longitude: -17.4467,
    }).select('id').single();
    assert.equal(hallErr, null, `salle : ${hallErr?.message}`);
    const { data: decided, error: decErr } = await service.rpc('hall_validation_decide', { p: { actor_id: await superadminId(), hall_id: hall.id, decision: 'VALIDER' } });
    assert.equal(decErr, null, `validation de la salle : ${decErr?.message}`);
    assert.equal((decided as { ok?: boolean }).ok, true, JSON.stringify(decided));
    const reserved = await withFeatureFlags({ halls: true }, async () => service.rpc('hall_reserve', {
        p: { client_id: client.userId, hall_id: hall.id, mode: 'JOUR', start_date: futureDate(), units: 1 },
    }));
    assert.equal(reserved.error, null, `réservation de salle : ${reserved.error?.message}`);
    const r = reserved.data as { ok?: boolean; reservation_id?: string };
    assert.equal(r.ok, true, JSON.stringify(r));
    return String(r.reservation_id);
}

// Lot 11a (modification signalée au rapport) : une réservation de table ne s'écrit plus directement ; préparation par
// l'aide commune, acompte = facial (acompte par personne × 2 personnes), frais 5 % calculés comme en base
async function createTableReservation(facial: number): Promise<string> {
    const f = await tableReservationFixture({ partnerId: partner.partnerId, clientId: client.userId, date: futureDate(), guests: 2, depositPerPerson: facial / 2 });
    return f.reservationId;
}

async function createPlan(price: number): Promise<string> {
    const { data, error } = await service.from('subscription_plans').insert({
        code: `TEST-${randomUUID()}`, name: 'Pack de test (lot 3)', description: 'Plan dédié aux tests financiers.',
        price, billing_period: 'MONTHLY', features: {}, is_active: true,
    }).select('id').single();
    assert.equal(error, null, `plan d'abonnement : ${error?.message}`);
    return data.id;
}

// ── Paiement par la route ──────────────────────────────────────────────────

/** Interrupteur du service de chaque cible (D55) ; l'abonnement n'en a pas. */
const TARGET_FLAG: Record<Target, FeatureFlag | null> = { ORDER: 'orders', HALL_RESERVATION: 'halls', TABLE_RESERVATION: 'tables', SUBSCRIPTION: null };

async function pay(payer: Buyer, targetType: Target, targetId: string): Promise<PaymentRow> {
    const create = () => createPaymentRoute(jsonRequest('/api/payments/create', 'POST', payer.accessToken, {
        targetType, targetId, operator: 'WAVE', payerPhone: payer.phone9, legal: LEGAL_OK, /* lot « Légal A » : conditions acceptées, pas de rétractation */
        // Lot 10a (modification signalée au rapport) : une salle se paie par une part (acompte, solde ou totalité)
        ...(targetType === 'HALL_RESERVATION' ? { part: 'INTEGRAL' } : {}),
    }));
    const flag = TARGET_FLAG[targetType];
    const res = flag ? await withFeatureFlags({ [flag]: true }, create) : await create();
    const body = (await res.json()) as Record<string, unknown>;
    assert.equal(res.status, 201, `création du paiement ${targetType} : HTTP ${res.status} ${JSON.stringify(body)}`);
    assert.equal(typeof body.payment_id, 'string', 'identifiant du paiement renvoyé');
    const payment = await paymentById(String(body.payment_id));
    assert.equal(payment.status, 'PENDING');
    assert.equal(payment.payment_target, targetType);
    assert.ok(payment.external_transaction_id, 'identifiant SamirPay enregistré');
    const init = initCalls().find((c) => c.orderId === payment.external_order_id);
    assert.ok(init, 'initialisation SamirPay');
    assert.equal(Number(init!.args.amount), Number(payment.amount), 'montant envoyé à SamirPay = total du paiement');
    return payment;
}

async function confirmBySamirPay(payment: PaymentRow): Promise<PaymentRow> {
    providerSays(payment, 'SUCCESS');
    const hook = await deliverWebhook(payment);
    assert.equal(hook.status, 200, 'webhook accepté');
    const confirmed = await paymentById(payment.id);
    assert.equal(confirmed.status, 'SUCCESS', `paiement confirmé (${confirmed.status})`);
    return confirmed;
}

async function failBySamirPay(payment: PaymentRow): Promise<PaymentRow> {
    const { error } = await service.from('payments').update({ created_at: new Date(Date.now() - 20 * 60_000).toISOString() }).eq('id', payment.id);
    assert.equal(error, null, `vieillissement : ${error?.message}`);
    providerSays(payment, 'FAILED');
    const res = await cron(cronRequest('/api/cron/payments-reconcile'));
    assert.equal(res.status, 200, `réconciliation : ${JSON.stringify(await res.clone().json())}`);
    const failed = await paymentById(payment.id);
    assert.equal(failed.status, 'FAILED', `paiement en échec (${failed.status})`);
    return failed;
}

// ── Montants du contrat B ──────────────────────────────────────────────────

function unitServiceFee(unitPrice: number, ratePercent: number): number {
    return Math.ceil(Number((unitPrice * ratePercent / 100).toFixed(6)));
}

/** Marché (commande, salle, table) : une ligne, quantité 1. */
async function assertMarketAmounts(payment: PaymentRow, facial: number): Promise<void> {
    const serviceRate = Number(await getSetting('finance.service_fee_rate'));
    const aggRate = Number(await getSetting('finance.aggregator_fee_rate.WAVE'));
    const serviceFee = unitServiceFee(facial, serviceRate);
    const total = facial + serviceFee;
    const aggregator = round2(total * aggRate / 100);
    assert.equal(Number(payment.facial_amount), facial, 'facial = montant dû de la cible');
    assert.equal(Number(payment.service_fee), serviceFee, 'frais de service payés par l’acheteur');
    assert.equal(Number(payment.amount), total, 'total débité = facial + frais de service');
    assert.equal(Number(payment.partner_payout_amount), facial, 'reversement partenaire = facial (frais non déduits)');
    assert.equal(Number(payment.aggregator_fee), aggregator, 'agrégateur calculé sur le total, taux Wave');
    assert.equal(Number(payment.net_event_village_revenue), round2(serviceFee - aggregator), 'net EV = service − agrégateur');
    assert.equal(Number(payment.service_fee_rate), serviceRate, 'taux de service recopié sur le paiement');
    assert.equal(Number(payment.aggregator_fee_rate), aggRate, 'taux d’agrégateur recopié sur le paiement');
}

async function assertSubscriptionAmounts(payment: PaymentRow, price: number): Promise<void> {
    const aggRate = Number(await getSetting('finance.aggregator_fee_rate.WAVE'));
    const aggregator = round2(price * aggRate / 100);
    assert.equal(Number(payment.facial_amount), price, 'facial = prix du plan');
    assert.equal(Number(payment.service_fee), 0, 'abonnement : aucun frais de service');
    assert.equal(Number(payment.amount), price, 'abonnement : total = prix du plan');
    assert.equal(Number(payment.partner_payout_amount), 0, 'abonnement : aucun reversement');
    assert.equal(Number(payment.aggregator_fee), aggregator);
    assert.equal(Number(payment.net_event_village_revenue), round2(price - aggregator), 'abonnement : net EV = facial − agrégateur');
}

async function row(table: string, id: string, columns: string): Promise<Record<string, unknown>> {
    const { data, error } = await service.from(table).select(columns).eq('id', id).single();
    assert.equal(error, null, `${table} ${id} : ${error?.message}`);
    return data as unknown as Record<string, unknown>;
}

// ── Parcours ───────────────────────────────────────────────────────────────

describe('Commande (ORDER)', () => {
    // Lot 12a (modification signalée au rapport) : une commande payée est « reçue » (ancien statut EN_ATTENTE) jusqu'à
    // la réponse de la partenaire ; avant, le chemin générique l'écrivait « confirmée » sans aucun contrôle.
    test('paiement en ligne : PENDING, montants du contrat, succès SamirPay → SUCCESS, commande reçue', async () => {
        const orderId = await createOrder(10_000);
        const payment = await pay(client, 'ORDER', orderId);
        await assertMarketAmounts(payment, 10_000);
        await confirmBySamirPay(payment);
        const order = await row('orders', orderId, 'payment_status, order_status, order_state');
        assert.equal(order.payment_status, 'SUCCESS');
        assert.equal(order.order_state, 'RECUE');
        assert.equal(order.order_status, 'EN_ATTENTE');
    });

    // Lot 12a (modification signalée au rapport) : un échec du paiement ne touche plus la commande (ses produits restent
    // tenus jusqu'à la fin de l'attente de 15 minutes, le client peut réessayer) ; avant, elle était annulée par une
    // écriture directe, sans rendre le stock.
    test('échec chez SamirPay, réconciliation → FAILED, commande toujours en attente de paiement', async () => {
        const orderId = await createOrder(10_000);
        const payment = await pay(client, 'ORDER', orderId);
        await failBySamirPay(payment);
        const order = await row('orders', orderId, 'payment_status, order_status, order_state');
        assert.equal(order.payment_status, 'PENDING');
        assert.equal(order.order_state, 'EN_ATTENTE_PAIEMENT');
        assert.equal(order.order_status, 'EN_ATTENTE');
    });
});

describe('Réservation de salle (HALL_RESERVATION)', () => {
    test('paiement en ligne : PENDING, montants du contrat, succès SamirPay → SUCCESS, réservation confirmée', async () => {
        const reservationId = await createHallReservation(50_000);
        const payment = await pay(client, 'HALL_RESERVATION', reservationId);
        await assertMarketAmounts(payment, 50_000);
        await confirmBySamirPay(payment);
        const reservation = await row('hall_reservations', reservationId, 'payment_status, status');
        assert.equal(reservation.payment_status, 'SUCCESS');
        assert.equal(reservation.status, 'CONFIRMEE');
    });

    // Lot 10a (modification signalée au rapport) : un paiement de salle en échec ne touche plus la réservation : elle garde la
    // date jusqu'à la fin de son attente de 15 minutes (le client peut réessayer), puis la rend ; avant, l'échec du
    // paiement du solde annulait une réservation dont l'acompte était payé. Assertion d'origine (réservation annulée)
    // remplacée par : réservation toujours en attente de paiement, rien de payé.
    test('échec chez SamirPay, réconciliation → FAILED ; la réservation reste en attente de paiement (date rendue à la fin de l’attente)', async () => {
        const reservationId = await createHallReservation(50_000);
        const payment = await pay(client, 'HALL_RESERVATION', reservationId);
        await failBySamirPay(payment);
        const reservation = await row('hall_reservations', reservationId, 'payment_status, status, booking_state, paid_amount');
        assert.equal(reservation.payment_status, 'PENDING');
        assert.equal(reservation.status, 'EN_ATTENTE');
        assert.equal(reservation.booking_state, 'EN_ATTENTE_PAIEMENT');
        assert.equal(Number(reservation.paid_amount), 0);
    });
});

describe('Réservation de table (TABLE_RESERVATION)', () => {
    test('paiement en ligne : PENDING, montants du contrat, succès SamirPay → SUCCESS, réservation confirmée', async () => {
        const reservationId = await createTableReservation(10_000);
        const payment = await pay(client, 'TABLE_RESERVATION', reservationId);
        await assertMarketAmounts(payment, 10_000);
        await confirmBySamirPay(payment);
        const reservation = await row('table_reservations', reservationId, 'payment_status, status');
        assert.equal(reservation.payment_status, 'SUCCESS');
        assert.equal(reservation.status, 'CONFIRMEE');
    });

    // Lot 11a (modification signalée au rapport) : un paiement de table en échec ne touche plus la réservation : elle garde
    // la table jusqu'à la fin de son attente de 15 minutes (le client peut réessayer), puis la rend (tâche ev_tables).
    // Assertion d'origine (réservation annulée) remplacée par : réservation toujours en attente de paiement, rien de payé.
    test('échec chez SamirPay, réconciliation → FAILED ; la réservation reste en attente de paiement (table rendue à la fin de l’attente)', async () => {
        const reservationId = await createTableReservation(10_000);
        const payment = await pay(client, 'TABLE_RESERVATION', reservationId);
        await failBySamirPay(payment);
        const reservation = await row('table_reservations', reservationId, 'payment_status, status, booking_state, paid_amount');
        assert.equal(reservation.payment_status, 'PENDING');
        assert.equal(reservation.status, 'EN_ATTENTE');
        assert.equal(reservation.booking_state, 'EN_ATTENTE_PAIEMENT');
        assert.equal(Number(reservation.paid_amount), 0);
    });
});

describe('Abonnement partenaire (SUBSCRIPTION)', () => {
    test('paiement en ligne : PENDING, sans frais de service, succès SamirPay → SUCCESS, plan activé', async () => {
        const planId = await createPlan(25_000);
        const subscriber = await newPartner('abonne');
        const payment = await pay(subscriber, 'SUBSCRIPTION', planId);
        await assertSubscriptionAmounts(payment, 25_000);
        await confirmBySamirPay(payment);
        const p = await row('partners', subscriber.partnerId, 'subscription_plan_id');
        assert.equal(p.subscription_plan_id, planId, 'plan activé sur la fiche partenaire');
    });

    test('échec chez SamirPay, réconciliation → FAILED, plan non activé', async () => {
        const planId = await createPlan(25_000);
        const subscriber = await newPartner('abonne-echec');
        const payment = await pay(subscriber, 'SUBSCRIPTION', planId);
        await failBySamirPay(payment);
        const p = await row('partners', subscriber.partnerId, 'subscription_plan_id');
        assert.equal(p.subscription_plan_id, null, 'aucun plan activé après un échec');
    });
});
