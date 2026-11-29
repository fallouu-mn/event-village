/**
 * Lot 13c-1 — commissions des deux côtés (migration 20270110000003_l13c1_commissions.sql). Décisions du client du 28/11.
 * Ordre de priorité du plafond commun (budget = revenu net du paiement) : acheteur N1 → acheteur N2 → vendeur N1 → vendeur N2.
 *  1. grille standard, billet de 10 000 F : acheteur N1 5 %, N2 2 % ; vendeur N1 7 %, N2 2 % (taux figés des relations),
 *     côté et filleul de chaque ligne, clés COMM_V_*, grand livre de chaque parrain ;
 *  2. Ambassadeur vers prestataire : vendeur N1 10 %, N2 3 % (décision N2) ;
 *  3. Q3 : cliente invitée comme cliente devenue partenaire (relation CLIENT_TO_CLIENT) → rien côté vendeur ;
 *  4. plafond commun : 50/0 côté acheteur, 40/20 côté vendeur, billet de 1 000 F (net 34,25 F) → 17,13 + 13,70 + 3,42 ;
 *     le côté acheteur garde son montant, la coupe tombe sur le vendeur N2 (uncapped_amount) ; somme = net ;
 *  5. même parrain des deux côtés : une seule commission par parrain (côté acheteur, servi d'abord) ;
 *  6. achats pour soi-même : la prestataire achète ses billets (aucune commission d'aucun côté, décision du 29/11) ; un acheteur paie avec le numéro de la prestataire ; le
 *     parrain achète lui-même → aucune commission côté vendeur ;
 *  7. abonnement payé par la prestataire parrainée : taux de SA relation (7 %, 2 %), côté acheteur seulement ;
 *  8. remboursement total : les quatre commissions annulées, soldes PARRAINAGE à zéro ;
 *  9. remboursement partiel d'un panier à deux prix (taux 50/0 et 40/10) : prorata borné par le budget restant, consommé
 *     dans l'ordre de priorité (la coupe tombe sur le vendeur N2), remplaçantes du même côté ;
 * 10. report : la fin de l'événement recule d'un jour → les commissions des deux côtés sont repoussées d'un jour ;
 * 11. rejeu du calcul : aucune ligne ni écriture de plus.
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5).
 */
import '../helpers/env';
import { LEGAL_OK } from '../helpers/legal';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { CashoutService } from '../../lib/payments/cashout.service';
import { routeContext } from './helpers';
import { balanceOf, buyConfirmed, createPartnerEvent, jsonRequest, ledgerOf, newPartner, type Purchase, type TestPartner } from './finance-helpers';
import {
    cart, checkout, deliverWebhook, fakePay, importModule, initCalls, newBuyer, paymentById, providerSays, service, setFakeMode,
    type Buyer, type SaleEvent,
} from './paiement-helpers';
import { assertParrainageInvariants, brief, cents, commissionsOf, dbRound, originalOf, relate } from './l13c1-helpers';

type Row = Record<string, unknown>;
/** Comparaison sans ordre de lignes [côté, niveau, parrain, …]. */
const bag = (xs: unknown[][]): string[] => xs.map((x) => JSON.stringify(x)).sort();
type Handler = (req: NextRequest, ctx?: unknown) => Promise<Response>;
const REFUND_ROUTE = '../../app/api/partner/events/[id]/tickets/[ticketId]/refund/route';
const GRID_CLIENT = { n1: 5, n2: 2 };
const GRID_PROVIDER = { n1: 7, n2: 2 };
const AMB_PROVIDER = { n1: 10, n2: 3 };

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});

after(async () => {
    setFakeMode('cashoutMode', 'success');
    await assertParrainageInvariants('l13c1-commissions');
});

// ── Mise en place ──────────────────────────────────────────────────────────────────────────────────────────────────

interface Setup { buyer: Buyer; buyerN1: Buyer; buyerN2: Buyer; seller: TestPartner; sellerN1: Buyer; sellerN2: Buyer }

/** Acheteur parrainé (N1 ← N2) et prestataire parrainée (N1 ← N2) : quatre parrains distincts. */
async function setup(label: string, opts: { buyerRates?: { n1: number; n2: number } | null; sellerRates?: { n1: number; n2: number };
    sellerType?: 'CLIENT_TO_CLIENT' | 'CLIENT_TO_PRESTATAIRE'; sellerStatus?: 'STANDARD' | 'AMBASSADEUR' } = {}): Promise<Setup> {
    const buyer = await newBuyer(`l13c1-${label}-b`, { firstName: 'Bineta', lastName: 'Acheteuse' });
    const buyerN1 = await newBuyer(`l13c1-${label}-bn1`, { firstName: 'Awa', lastName: 'Diop' });
    const buyerN2 = await newBuyer(`l13c1-${label}-bn2`, { firstName: 'Mariama', lastName: 'Ba' });
    const seller = await newPartner(`l13c1-${label}`);
    const sellerN1 = await newBuyer(`l13c1-${label}-sn1`, { firstName: 'Ousmane', lastName: 'Sarr' });
    const sellerN2 = await newBuyer(`l13c1-${label}-sn2`, { firstName: 'Fatou', lastName: 'Sow' });
    if (opts.buyerRates !== null) {
        await relate(buyerN2, buyerN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(buyerN1, buyer, 'CLIENT_TO_CLIENT', opts.buyerRates ?? GRID_CLIENT);
    }
    await relate(sellerN2, sellerN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
    await relate(sellerN1, seller, opts.sellerType ?? 'CLIENT_TO_PRESTATAIRE', opts.sellerRates ?? GRID_PROVIDER, opts.sellerStatus ?? 'STANDARD');
    return { buyer, buyerN1, buyerN2, seller, sellerN1, sellerN2 };
}

async function eventOf(s: Setup, label: string, categories = [{ name: 'Standard', price: 10_000, total: 10 }]): Promise<SaleEvent> {
    return createPartnerEvent(s.seller.partnerId, `l13c1 ${label}`, categories);
}

/** Achat confirmé avec un numéro payeur choisi (cas 6). */
async function buyWithPayer(buyer: Buyer, ev: SaleEvent, category: string, payer9: string): Promise<Row & { id: string }> {
    const res = await checkout(buyer, { ...cart(ev.eventId, [[ev.categories[category].id, 1]], buyer), payerPhone: payer9 });
    assert.equal(res.status, 200, `checkout : HTTP ${res.status} ${JSON.stringify(res.body)}`);
    providerSays(res.payment!, 'SUCCESS');
    assert.equal((await deliverWebhook(res.payment!)).status, 200, 'webhook accepté');
    const p = await paymentById(res.payment!.id);
    assert.equal(p.status, 'SUCCESS');
    return p as unknown as Row & { id: string };
}

async function sellerRows(paymentId: string): Promise<Row[]> {
    return (await commissionsOf(paymentId)).filter((c) => c.side === 'SELLER');
}

async function credited(who: Buyer, c: Row): Promise<void> {
    const credit = (await ledgerOf(who.userId, 'PARRAINAGE')).filter((e) => e.commission_id === c.id && e.entry_type === 'COMMISSION');
    assert.deepEqual(credit.map((e) => cents(e.amount)), [cents(c.amount)], `grand livre de la commission ${String(c.side)} ${String(c.generation)}`);
}

async function refundTicket(owner: TestPartner, ev: SaleEvent, ticketId: string, paymentId: string): Promise<void> {
    const mod = (await importModule(REFUND_ROUTE)) as { POST?: Handler };
    const res = await mod.POST!(
        jsonRequest(`/api/partner/events/${ev.eventId}/tickets/${ticketId}/refund`, 'POST', owner.accessToken, { reason: 'Remboursement demandé (test du lot 13c-1)' }),
        routeContext({ id: ev.eventId, ticketId }),
    );
    const body = await res.text();
    assert.ok(res.status >= 200 && res.status < 300, `remboursement du billet ${ticketId} : HTTP ${res.status} ${body.slice(0, 300)}`);
    const { data, error } = await service.from('cashouts').select('id').eq('payment_id', paymentId).eq('status', 'A_ENVOYER');
    assert.equal(error, null, `cashouts : ${error?.message}`);
    for (const c of data ?? []) await CashoutService.send(String(c.id));
}

// ── 1 à 3. Taux des deux côtés ─────────────────────────────────────────────────────────────────────────────────────

describe('13c-1 — un achat rapporte au parrain de l’acheteur ET au parrain de la prestataire', () => {
    test('1. grille standard, billet de 10 000 F : 5 % et 2 % côté acheteur, 7 % et 2 % côté vendeur, chacun crédité', async () => {
        const s = await setup('grille');
        const p = await buyConfirmed(s.buyer, await eventOf(s, 'grille'), [['Standard', 1]]);
        const net = p.payment.net_event_village_revenue;
        const rows = await commissionsOf(p.payment.id);
        console.log(`[L13C1] cas 1, net ${String(net)} F : ${JSON.stringify(rows.map(brief))}`);
        assert.equal(rows.length, 4, 'quatre commissions');
        const bN1 = originalOf(rows, 'BUYER', 'N1');
        const bN2 = originalOf(rows, 'BUYER', 'N2');
        const sN1 = originalOf(rows, 'SELLER', 'N1');
        const sN2 = originalOf(rows, 'SELLER', 'N2');
        assert.deepEqual([bN1.sponsor_id, bN2.sponsor_id, sN1.sponsor_id, sN2.sponsor_id], [s.buyerN1.userId, s.buyerN2.userId, s.sellerN1.userId, s.sellerN2.userId]);
        assert.deepEqual([bN1.referred_id, bN2.referred_id], [s.buyer.userId, s.buyer.userId], 'côté acheteur : le filleul est l’acheteur');
        assert.deepEqual([sN1.referred_id, sN2.referred_id], [s.seller.userId, s.seller.userId], 'côté vendeur : le filleul est la prestataire');
        assert.deepEqual([sN1.referral_type, sN2.referral_type], ['CLIENT_TO_PRESTATAIRE', 'CLIENT_TO_PRESTATAIRE']);
        assert.deepEqual([Number(bN1.commission_rate), Number(bN2.commission_rate), Number(sN1.commission_rate), Number(sN2.commission_rate)], [5, 2, 7, 2]);
        assert.deepEqual([cents(bN1.amount), cents(bN2.amount), cents(sN1.amount), cents(sN2.amount)],
            [await dbRound(net, 5), await dbRound(net, 2), await dbRound(net, 7), await dbRound(net, 2)], 'montants = revenu net × taux, au centime');
        assert.match(String(sN1.idempotency_key), /^COMM_V_N1_/);
        assert.match(String(sN2.idempotency_key), /^COMM_V_N2_/);
        assert.match(String(bN1.idempotency_key), /^COMM_N1_/, 'clé du côté acheteur inchangée');
        assert.equal(String(sN1.available_at), String(bN1.available_at), 'même date de disponibilité des deux côtés');
        await credited(s.buyerN1, bN1);
        await credited(s.buyerN2, bN2);
        await credited(s.sellerN1, sN1);
        await credited(s.sellerN2, sN2);
    });

    test('2. Ambassadeur vers prestataire : 10 % au premier niveau, 3 % au deuxième (décision N2)', async () => {
        const s = await setup('amb', { buyerRates: null, sellerRates: AMB_PROVIDER, sellerStatus: 'AMBASSADEUR' });
        const p = await buyConfirmed(s.buyer, await eventOf(s, 'amb'), [['Standard', 1]]);
        const net = p.payment.net_event_village_revenue;
        const rows = await commissionsOf(p.payment.id);
        assert.deepEqual(rows.map((r) => r.side), ['SELLER', 'SELLER'], `vendeur seulement (acheteur sans parrain) : ${JSON.stringify(rows.map(brief))}`);
        const sN1 = originalOf(rows, 'SELLER', 'N1');
        const sN2 = originalOf(rows, 'SELLER', 'N2');
        assert.deepEqual([Number(sN1.commission_rate), Number(sN2.commission_rate)], [10, 3]);
        assert.deepEqual([cents(sN1.amount), cents(sN2.amount)], [await dbRound(net, 10), await dbRound(net, 3)]);
    });

    test('3. Q3 : une cliente invitée comme cliente puis devenue partenaire ne rapporte rien côté vendeur', async () => {
        const s = await setup('q3', { buyerRates: null, sellerType: 'CLIENT_TO_CLIENT', sellerRates: GRID_CLIENT });
        const p = await buyConfirmed(s.buyer, await eventOf(s, 'q3'), [['Standard', 1]]);
        assert.deepEqual((await commissionsOf(p.payment.id)).map(brief), [], 'aucune commission : la nature du lien à l’inscription décide');
    });
});

// ── 4. Plafond commun ──────────────────────────────────────────────────────────────────────────────────────────────

describe('13c-1 — plafond commun : toutes les commissions d’un paiement ≤ revenu net, dans l’ordre de priorité', () => {
    test('4. 50/0 côté acheteur, 40/20 côté vendeur, billet de 1 000 F : acheteur N1, vendeur N1, puis vendeur N2 coupé', async () => {
        const s = await setup('plafond', { buyerRates: { n1: 50, n2: 0 }, sellerRates: { n1: 40, n2: 20 } });
        const p = await buyConfirmed(s.buyer, await eventOf(s, 'plafond', [{ name: 'Standard', price: 1_000, total: 10 }]), [['Standard', 1]]);
        const net = cents(p.payment.net_event_village_revenue);
        assert.equal(net, 3425, 'précondition : 1 000 F, service 50 F, Wave 15,75 F, net 34,25 F');
        const rows = await commissionsOf(p.payment.id);
        console.log(`[L13C1] cas 4 : ${JSON.stringify(rows.map(brief))}`);
        const bN1 = originalOf(rows, 'BUYER', 'N1');
        const sN1 = originalOf(rows, 'SELLER', 'N1');
        const sN2 = originalOf(rows, 'SELLER', 'N2');
        assert.equal(rows.filter((r) => r.side === 'BUYER' && r.generation === 'N2').length, 0, 'taux N2 de l’acheteur nul : pas de ligne');
        const b1 = await dbRound('34.25', 50);
        const s1 = await dbRound('34.25', 40);
        assert.equal(cents(bN1.amount), b1, 'acheteur N1 entier (servi d’abord)');
        assert.equal(bN1.uncapped_amount, null);
        assert.equal(cents(sN1.amount), s1, 'vendeur N1 entier : le reste suffit');
        assert.equal(cents(sN2.amount), net - b1 - s1, 'vendeur N2 coupé au reste du revenu net');
        assert.equal(cents(sN2.uncapped_amount), await dbRound('34.25', 20), 'montant calculé gardé (uncapped_amount)');
        assert.equal(rows.reduce((a, r) => a + cents(r.amount), 0), net, 'somme des commissions = revenu net, jamais plus');
    });
});

// ── 5 et 6. Même parrain, achats pour soi-même ─────────────────────────────────────────────────────────────────────

describe('13c-1 — jamais deux commissions au même parrain ; rien sur un achat pour soi-même', () => {
    test('5. le parrain de l’acheteur est aussi celui de la prestataire : une seule commission (côté acheteur)', async () => {
        const sponsor = await newBuyer('l13c1-meme-s', { firstName: 'Awa', lastName: 'Ndiaye' });
        const top = await newBuyer('l13c1-meme-g', { firstName: 'Mariama', lastName: 'Fall' });
        const buyer = await newBuyer('l13c1-meme-b');
        const seller = await newPartner('l13c1-meme');
        await relate(top, sponsor, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(sponsor, buyer, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(sponsor, seller, 'CLIENT_TO_PRESTATAIRE', GRID_PROVIDER);
        const ev = await createPartnerEvent(seller.partnerId, 'l13c1 meme', [{ name: 'Standard', price: 10_000, total: 5 }]);
        const p = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        const rows = await commissionsOf(p.payment.id);
        assert.deepEqual(bag(rows.map((r) => [r.side, r.generation, r.sponsor_id])),
            bag([['BUYER', 'N1', sponsor.userId], ['BUYER', 'N2', top.userId]]), `une commission par parrain : ${JSON.stringify(rows.map(brief))}`);
    });

    // Correctifs après la contre-vérification (modification signalée) : décision du 29/11, « achat chez soi » → aucune
    // commission, d'aucun côté. Avant : son parrain recevait 7 % et 2 % côté acheteur.
    test('6 a. la prestataire achète ses propres billets : aucune commission, d’aucun côté', async () => {
        const s = await setup('soi', { buyerRates: null });
        const p = await buyConfirmed(s.seller, await eventOf(s, 'soi'), [['Standard', 1]]);
        const rows = await commissionsOf(p.payment.id);
        assert.deepEqual(rows.map(brief), [], 'achat chez soi : aucune commission');
    });

    test('6 b. un acheteur paie avec le numéro de la prestataire : rien côté vendeur', async () => {
        const s = await setup('numero', { buyerRates: null });
        const p = await buyWithPayer(s.buyer, await eventOf(s, 'numero'), 'Standard', s.seller.phone9);
        assert.deepEqual((await commissionsOf(p.id)).map(brief), []);
    });

    test('6 c. le parrain de la prestataire achète lui-même : rien pour lui côté vendeur', async () => {
        const s = await setup('parrain', { buyerRates: null });
        const p = await buyConfirmed(s.sellerN1, await eventOf(s, 'parrain'), [['Standard', 1]]);
        const rows = await commissionsOf(p.payment.id);
        assert.ok(!rows.some((r) => r.sponsor_id === s.sellerN1.userId), `aucune commission à l’acheteur lui-même : ${JSON.stringify(rows.map(brief))}`);
        assert.deepEqual(await sellerRows(p.payment.id), [], 'son parrain est déjà servi côté acheteur : rien côté vendeur');
        assert.deepEqual(rows.map((r) => [r.side, r.generation, r.sponsor_id]), [['BUYER', 'N1', s.sellerN2.userId]]);
    });
});

// ── 7. Abonnement ──────────────────────────────────────────────────────────────────────────────────────────────────

describe('13c-1 — abonnement payé par une prestataire parrainée', () => {
    test('7. taux de sa relation (7 %, 2 %), côté acheteur, une fois par parrain, rien côté vendeur', async () => {
        const s = await setup('abo', { buyerRates: null });
        const { data: plan, error: planErr } = await service.from('subscription_plans').insert({
            code: `TEST-L13C1-${randomUUID()}`, name: 'Pack de test (lot 13c-1)', description: 'Plan dédié aux tests du parrainage.',
            price: 25_000, billing_period: 'MONTHLY', features: {}, is_active: true,
        }).select('id').single();
        assert.equal(planErr, null, `plan : ${planErr?.message}`);
        const { POST: create } = (await importModule('../../app/api/payments/create/route')) as { POST: Handler };
        const res = await create(jsonRequest('/api/payments/create', 'POST', s.seller.accessToken, {
            targetType: 'SUBSCRIPTION', targetId: plan.id, operator: 'WAVE', payerPhone: s.seller.phone9, legal: LEGAL_OK, /* lot « Légal A » : conditions acceptées, pas de rétractation */
        }));
        const body = (await res.json()) as Record<string, unknown>;
        assert.equal(res.status, 201, `paiement de l’abonnement : ${JSON.stringify(body)}`);
        const pending = await paymentById(String(body.payment_id));
        assert.ok(initCalls().some((c) => c.orderId === pending.external_order_id), 'initialisation SamirPay');
        providerSays(pending, 'SUCCESS');
        assert.equal((await deliverWebhook(pending)).status, 200);
        const pay = await paymentById(pending.id);
        assert.equal(pay.status, 'SUCCESS');
        const net = (pay as unknown as Row).net_event_village_revenue;
        const rows = await commissionsOf(pay.id);
        console.log(`[L13C1] cas 7, net ${String(net)} F : ${JSON.stringify(rows.map(brief))}`);
        assert.deepEqual(bag(rows.map((r) => [r.side, r.generation, r.sponsor_id, Number(r.commission_rate)])),
            bag([['BUYER', 'N1', s.sellerN1.userId, 7], ['BUYER', 'N2', s.sellerN2.userId, 2]]));
        assert.equal(cents(originalOf(rows, 'BUYER', 'N1').amount), await dbRound(net, 7));
    });
});

// ── 8 et 9. Remboursements ─────────────────────────────────────────────────────────────────────────────────────────

describe('13c-1 — remboursements avec des commissions des deux côtés et des deux niveaux', () => {
    test('8. remboursement total : les quatre commissions annulées, soldes PARRAINAGE à zéro', async () => {
        const s = await setup('rb-total');
        const ev = await eventOf(s, 'rb-total');
        const p: Purchase = await buyConfirmed(s.buyer, ev, [['Standard', 1]]);
        assert.equal((await commissionsOf(p.payment.id)).length, 4, 'précondition : quatre commissions');
        await refundTicket(s.seller, ev, String(p.tickets[0].id), p.payment.id);
        const rows = await commissionsOf(p.payment.id);
        console.log(`[L13C1] cas 8 : ${JSON.stringify(rows.map(brief))}`);
        for (const c of rows.filter((r) => r.kind === 'COMMISSION')) {
            assert.deepEqual([c.status, c.cancellation_reason], ['CANCELLED', 'REMBOURSEMENT'], `commission ${String(c.side)} ${String(c.generation)}`);
        }
        for (const who of [s.buyerN1, s.buyerN2, s.sellerN1, s.sellerN2]) {
            const b = await balanceOf(who.userId, 'PARRAINAGE');
            assert.deepEqual([cents(b.available), cents(b.pending)], [0, 0], `solde PARRAINAGE de ${who.firstName}`);
        }
    });

    test('9. remboursement partiel (panier 1 000 F + 100 F, billet de 100 F rendu) : prorata borné, coupe sur le vendeur N2', async () => {
        const s = await setup('rb-partiel', { buyerRates: { n1: 50, n2: 0 }, sellerRates: { n1: 40, n2: 10 } });
        const ev = await eventOf(s, 'rb-partiel', [{ name: 'Gros', price: 1_000, total: 5 }, { name: 'Petit', price: 100, total: 5 }]);
        const p = await buyConfirmed(s.buyer, ev, [['Gros', 1], ['Petit', 1]]);
        const before = await commissionsOf(p.payment.id);
        console.log(`[L13C1] cas 9 avant : net ${String(p.payment.net_event_village_revenue)} F ${JSON.stringify(before.map(brief))}`);
        assert.equal(before.length, 3, 'précondition : acheteur N1, vendeur N1, vendeur N2');
        const small = p.tickets.find((t) => Number(t.price) === 100);
        assert.ok(small, 'billet de 100 F');
        await refundTicket(s.seller, ev, String(small!.id), p.payment.id);
        const pay = (await paymentById(p.payment.id)) as unknown as Row;
        const budget = Math.max(cents(pay.net_event_village_revenue) - cents(pay.refunded_net_revenue), 0);
        const rows = await commissionsOf(p.payment.id);
        console.log(`[L13C1] cas 9 après : budget ${budget / 100} F ${JSON.stringify(rows.map(brief))}`);
        const live = rows.filter((r) => r.kind === 'COMMISSION' && r.status !== 'CANCELLED');
        const total = live.reduce((a, r) => a + cents(r.amount), 0);
        assert.ok(total <= budget, `commissions restantes ${total} ≤ revenu net restant ${budget}`);
        for (const r of live) {
            const origin = before.find((b) => b.id === r.replaces_id);
            assert.ok(origin, `ligne active = remplaçante d’une commission d’origine : ${JSON.stringify(brief(r))}`);
            assert.equal(r.side, origin!.side, 'la remplaçante garde le côté');
            assert.equal(r.generation, origin!.generation);
        }
        // Ordre de priorité : une ligne coupée par le budget (uncapped_amount sur la remplaçante, ou annulée sans remplaçante)
        // n'est jamais suivie d'une ligne entière ; tout ce qui la précède est au prorata entier ; budget alors consommé.
        const ORDER: Array<[string, string]> = [['BUYER', 'N1'], ['BUYER', 'N2'], ['SELLER', 'N1'], ['SELLER', 'N2']];
        const present = ORDER.filter(([side, gen]) => before.some((b) => b.side === side && b.generation === gen));
        const state = present.map(([side, gen]) => {
            const r = live.find((x) => x.side === side && x.generation === gen);
            return { side, gen, cut: !r || r.uncapped_amount !== null };
        });
        console.log(`[L13C1] cas 9 ordre : ${JSON.stringify(state)}`);
        const firstCut = state.findIndex((x) => x.cut);
        if (firstCut >= 0) {
            assert.ok(state.slice(firstCut + 1).every((x) => x.cut), `après une ligne coupée, aucune ligne entière : ${JSON.stringify(state)}`);
            assert.equal(total, budget, 'budget restant entièrement consommé dans l’ordre de priorité');
        }
        assert.ok(!state[0].cut || firstCut === 0, 'acheteur N1 servi d’abord');
    });
});

// ── 10 et 11. Report et rejeu ──────────────────────────────────────────────────────────────────────────────────────

describe('13c-1 — report à la fin de l’événement et rejeu du calcul', () => {
    test('10. la fin de l’événement recule d’un jour : les commissions des deux côtés sont repoussées d’un jour', async () => {
        const s = await setup('report');
        const ev = await eventOf(s, 'report');
        const p = await buyConfirmed(s.buyer, ev, [['Standard', 1]]);
        const before = await commissionsOf(p.payment.id);
        const { data: dates, error: dErr } = await service.from('events').select('end_date').eq('id', ev.eventId).single();
        assert.equal(dErr, null);
        const later = new Date(Date.parse(`${String(dates!.end_date)}T00:00:00Z`) + 24 * 3600_000).toISOString().slice(0, 10);
        const { error } = await service.from('events').update({ end_date: later }).eq('id', ev.eventId);
        assert.equal(error, null, `fin reculée : ${error?.message}`);
        const after_ = await commissionsOf(p.payment.id);
        assert.equal(after_.length, 4);
        for (const c of after_) {
            const old = before.find((b) => b.id === c.id)!;
            assert.equal(Date.parse(String(c.available_at)) - Date.parse(String(old.available_at)), 24 * 3600_000,
                `commission ${String(c.side)} ${String(c.generation)} repoussée d’un jour`);
        }
    });

    test('11. rejeu du calcul : aucune ligne ni écriture du grand livre de plus', async () => {
        const s = await setup('rejeu');
        const p = await buyConfirmed(s.buyer, await eventOf(s, 'rejeu'), [['Standard', 1]]);
        const before = await commissionsOf(p.payment.id);
        const ledgerBefore = (await ledgerOf(s.sellerN1.userId, 'PARRAINAGE')).length;
        const { error } = await service.rpc('calculate_referral_commissions', { p_payment_id: p.payment.id });
        assert.equal(error, null, `rejeu : ${error?.message}`);
        assert.deepEqual((await commissionsOf(p.payment.id)).map((c) => c.id).sort(), before.map((c) => c.id).sort());
        assert.equal((await ledgerOf(s.sellerN1.userId, 'PARRAINAGE')).length, ledgerBefore);
    });
});
