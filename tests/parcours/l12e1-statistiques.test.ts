/**
 * Lot 12e-1 — statistiques des commandes (base LOCALE, faux SamirPay, faux SMS). Montants attendus calculés à la main
 * (frais de service de 5 % payés par le client, commission de 0 %) ; les totaux de la finance sont relus par ses propres
 * routes (GET /api/partner/finance, GET /api/partner/stats) et dans le grand livre.
 *
 * Graine (partenaire A, deux établissements ; partenaire B à part) :
 *   A1 retrait payé en ligne, remis : 2 Yassa (3 500) + 1 Bissap (1 000) = 8 000 (vente 8 000)
 *   A2 sur place payée à la remise, remise : 1 Thiéboudienne = 4 500 en espèces
 *   A3 retrait payé en ligne (4 500), annulé par l'équipe « à la charge d'Event Village » (P1) : rien repris
 *   A4 retrait payé en ligne (3 500), refusé : 3 500 repris sur les ventes
 *   A5 (second établissement) retrait payé en ligne : 2 Dibi (3 000) = 6 000, sans réponse : 6 000 repris
 *   A6 livraison payée à la remise (livreur) : 1 Thiéboudienne + zone 1 000 = 5 500 en espèces, encaissées par le livreur
 * → ventes en ligne 22 000, reprises 9 500, nettes 12 500, espèces 10 000, 6 commandes, 3 remises, panier moyen 6 000.
 *
 *  A. Accès : anon, client, autre partenaire (son établissement), identifiant mal formé, administrateur sans payments.read,
 *     REST directe (fonctions fermées à anon et authenticated).
 *  B. Chiffres de la partenaire : comptes, issues, répartitions, plats (plus vendus, jamais commandés), livreurs, temps ;
 *     un établissement seul ; jamais une donnée de client ni la partenaire B.
 *  C. Égalité avec la finance au franc près (routes de la finance, grand livre, remboursements, courbe = total),
 *     administration filtrée et toute la plateforme.
 *  D. P1 : un remboursement à la charge d'Event Village ne baisse pas les ventes de l'établissement.
 *  E. Fuseau de Dakar : commandes à 23 h 30 la veille et à 0 h 30 le jour même ; résultat identique quel que soit le
 *     fuseau de la session de la base.
 *  F. Périodes : vide, 366 jours acceptés, 367 refusés, inversée, future, inconnue.
 *  G. Relevé tableur : vrai .xlsx (archive lisible, CRC justes), libellés en français, sans code, identifiant ni donnée
 *     de client ; feuille des établissements pour l'administration.
 *  H. Correctifs après contre-vérification (T1a, second chemin) : paiement EN DOUBLE d'une commande déjà payée, remboursé
 *     sans avoir été une vente : ni remboursement de commande, ni reprise annoncée ; ventes = le seul paiement vendu.
 *  I. (T1b) Reprise partie en partie en créance : « repris » = grand livre, « à reprendre sur vos prochaines ventes » = créance,
 *     net = ventes − les deux ; statistiques = Finances = grand livre + créance ; courbe ; administration filtrée.
 *  J. (T1a) Paiements remboursés sans commande : servis à l'administration seulement, jamais à la partenaire.
 *  K. (T2) « Voir plus » : listes de l'écran étendues ; totaux servis.
 *  L. (T2) Recherche d'une partenaire (filtres de l'administration) : droit, résultats, aucune donnée de client.
 *  M. (T3) Quota : 20 relevés et 300 consultations par heure et par compte ; au-delà 429 avec la phrase décidée.
 *  N. (T4) « Statistiques de ventes » : carte et revenus des commandes = statistiques des commandes (même fonction).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { assertLot12aInvariants } from '../helpers/lot12a-invariants';
import { inspect, openConcurrentClient, writeLocal } from '../helpers/db';
import { stepUpTestSession } from '../helpers/admin-step-up';
import { BASE_URL } from './helpers';
import { GET as statsGet } from '../../app/api/partner/orders/stats/route';
import { GET as statsExportGet } from '../../app/api/partner/orders/stats/export/route';
import { GET as adminStatsGet } from '../../app/api/admin/orders/stats/route';
import { GET as adminStatsExportGet } from '../../app/api/admin/orders/stats/export/route';
import { GET as partnerSearchGet } from '../../app/api/admin/orders/stats/partenaires/route';
import { randomUUID } from 'node:crypto';
import { CashoutService } from '../../lib/payments/cashout.service';
import { STATS_QUOTA, STATS_QUOTA_WINDOW_SECS, TOO_MANY } from '../../lib/orders/stats-server';
import { withSettings } from './finance-helpers';
import { GET as financeGet } from '../../app/api/partner/finance/route';
import { GET as oldStatsGet } from '../../app/api/partner/stats/route';
import { GET as metricsGet } from '../../app/api/partner/metrics/route';
import { PartnerDashboardService } from '../../lib/partner/partner-dashboard.service';
import { POST as adminCancelPost } from '../../app/api/admin/orders/[id]/cancel/route';
import { crc32 } from '../../lib/orders/xlsx-writer';
import type { OrderStats } from '../../lib/orders/stats-types';
import {
    addCourier, codeOf, courierAct, n, newBuyer, newDeliveryZone, newPartner, newProduct, newShop, openOrdersService, order,
    orderBody, partnerAct, payOrder, placed, service, shiftOrder, startOrderPay, tick, toReady, userClient, type Buyer, type Row, type TestPartner,
} from './l12a-helpers';
import { deliverWebhook, paymentById, providerSays } from './paiement-helpers';

let restore: () => Promise<void>;
let A: TestPartner;
let B: TestPartner;
let C: TestPartner;
let c1: Buyer;
let c2: Buyer;
let c3: Buyer;
let courier: Buyer;
let adminPay: Buyer;
let adminNone: Buyer;
let shopA: string;
let shopA2: string;
let shopB: string;
let shopC: string;
const ids: Record<string, string> = {};
const numbers: string[] = [];
const ADDRESS = 'Villa 31, cité Keur Gorgui, portail bleu';

async function newAdmin(label: string, permissions: string[]): Promise<Buyer> {
    const user = await newBuyer(`l12e1-${label}`, { firstName: 'Awa', lastName: 'Equipe' });
    const { error } = await service.from('user_roles').upsert([{ user_id: user.userId, role: 'ADMIN' }], { onConflict: 'user_id,role' });
    assert.equal(error, null, `rôle ADMIN : ${error?.message}`);
    for (const permission of permissions) {
        const { error: pErr } = await service.from('admin_permissions').upsert({ user_id: user.userId, permission }, { onConflict: 'user_id,permission' });
        assert.equal(pErr, null, `permission ${permission} : ${pErr?.message}`);
    }
    await stepUpTestSession(user.accessToken);
    return user;
}

/** Établissement de commande (newShop) renommé : noms lisibles dans les assertions. */
async function namedShop(p: TestPartner, name: string, spec: Parameters<typeof newShop>[1]): Promise<string> {
    const id = await newShop(p, spec);
    const { error } = await service.from('venues').update({ name }).eq('id', id);
    assert.equal(error, null, `nom de l’établissement : ${error?.message}`);
    return id;
}

function req(path: string, token: string | null, method = 'GET', body?: unknown): NextRequest {
    const h: Record<string, string> = { 'content-type': 'application/json' };
    if (token) h.authorization = `Bearer ${token}`;
    return new NextRequest(`${BASE_URL}${path}`, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
}

async function reply(res: Response): Promise<{ status: number; body: Row; text: string }> {
    const text = await res.text();
    let body: Row = {};
    try {
        body = text ? (JSON.parse(text) as Row) : {};
    } catch {
        body = { raw: text };
    }
    return { status: res.status, body, text };
}

async function partnerStats(who: Buyer, qs = 'periode=30j'): Promise<OrderStats> {
    const r = await reply(await statsGet(req(`/api/partner/orders/stats?${qs}`, who.accessToken)));
    assert.equal(r.status, 200, r.text);
    return r.body.stats as OrderStats;
}

async function adminStats(qs = 'periode=30j'): Promise<OrderStats> {
    const r = await reply(await adminStatsGet(req(`/api/admin/orders/stats?${qs}`, adminPay.accessToken)));
    assert.equal(r.status, 200, r.text);
    return r.body.stats as OrderStats;
}

const today = (): string => new Date().toISOString().slice(0, 10); // Dakar = UTC toute l'année
const dayShift = (day: string, d: number): string => new Date(Date.parse(`${day}T00:00:00Z`) + d * 86_400_000).toISOString().slice(0, 10);

/** Écriture LOCALE d'heures absolues d'une commande (horloge des tests ; drapeau des fonctions en base). */
async function setTimes(id: string, values: Record<string, string>): Promise<void> {
    const c = await openConcurrentClient({ applicationName: 'ev-test-l12e1' });
    try {
        await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
        for (const [col, v] of Object.entries(values)) {
            assert.ok(/^[a-z_]+$/.test(col));
            await c.query(`UPDATE public.orders SET ${col} = $2::timestamptz WHERE id = $1`, [id, v]);
        }
        await c.commit();
    } finally {
        await c.close();
    }
}

/** Somme du grand livre ORGANISATEUR des paiements de commande (type, partenaire facultative, période). */
async function ledgerSum(type: 'VENTE' | 'REMBOURSEMENT', partnerId: string | null, from: string, to: string): Promise<number> {
    const rows = await inspect(async (c) => (await c.query<{ s: string }>(
        `SELECT COALESCE(sum(l.amount), 0)::text AS s FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
          WHERE l.account_kind = 'ORGANISATEUR' AND l.entry_type = $1 AND p.payment_target::text = 'ORDER'
            AND ($2::uuid IS NULL OR l.partner_id = $2::uuid) AND l.created_at >= $3::timestamptz AND l.created_at < $4::timestamptz`,
        [type, partnerId, from, to])).rows);
    return Number(rows[0].s);
}

before(async () => {
    restore = await openOrdersService();
    A = await newPartner('l12e1');
    B = await newPartner('l12e1-b');
    C = await newPartner('l12e1-c');
    c1 = await newBuyer('l12e1-c1', { firstName: 'Ndeye', lastName: 'Guirassy' });
    c2 = await newBuyer('l12e1-c2', { firstName: 'Mamadou', lastName: 'Tounkara' });
    c3 = await newBuyer('l12e1-c3', { firstName: 'Fatou', lastName: 'Kandji' });
    courier = await newBuyer('l12e1-livreur', { firstName: 'Ibrahima', lastName: 'Sow' });
    adminPay = await newAdmin('paiements', ['payments.read']);
    adminNone = await newAdmin('evenements', ['events.read', 'users.read', 'refunds.manage']);
    shopA = await namedShop(A, 'Chez Awa Statistiques', { payOnHandover: true });
    shopA2 = await namedShop(A, 'Le Second Statistiques', {});
    shopB = await namedShop(B, 'Établissement Secret B', { payOnHandover: true });
    shopC = await newShop(C, { payOnHandover: true });
    const zone = await newDeliveryZone(shopA, 1_000, 0, 'Sicap');
    await addCourier(A, courier);

    const yassa = await newProduct(A, shopA, { price: 3_500, name: 'Yassa poulet' });
    const thieb = await newProduct(A, shopA, { price: 4_500, name: 'Thiéboudienne' });
    const bissap = await newProduct(A, shopA, { price: 1_000, name: 'Bissap' });
    const dibi = await newProduct(A, shopA2, { price: 3_000, name: 'Dibi agneau' });
    await newProduct(A, shopA, { price: 2_000, name: 'Pastels jamais commandés' });
    const secret = await newProduct(B, shopB, { price: 9_000, name: 'Plat secret de B' });

    // A1 : retrait payé en ligne, remis contre le code
    ids.a1 = await placed(c1, orderBody(shopA, [{ productId: yassa, quantity: 2 }, { productId: bissap, quantity: 1 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
    await payOrder(c1, ids.a1);
    await toReady(A, ids.a1);
    assert.equal((await partnerAct(A, ids.a1, { action: 'REMETTRE', code: await codeOf(c1, ids.a1) })).status, 200);
    // A2 : sur place, payée à la remise
    ids.a2 = await placed(c2, orderBody(shopA, [{ productId: thieb, quantity: 1 }], { mode: 'SUR_PLACE', onsiteLabel: 'Table 4', payment: 'DIFFERE' }));
    await toReady(A, ids.a2);
    assert.equal((await partnerAct(A, ids.a2, { action: 'REMETTRE', balanceReceived: true })).status, 200);
    // A3 : payée en ligne, acceptée (annulée plus bas par l'équipe, test D)
    ids.a3 = await placed(c1, orderBody(shopA, [{ productId: thieb, quantity: 1 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
    await payOrder(c1, ids.a3);
    assert.equal((await partnerAct(A, ids.a3, { action: 'ACCEPTER' })).status, 200);
    // A4 : payée en ligne, refusée
    ids.a4 = await placed(c2, orderBody(shopA, [{ productId: yassa, quantity: 1 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
    await payOrder(c2, ids.a4);
    const refused = await partnerAct(A, ids.a4, { action: 'REFUSER', reason: 'Plus de poulet ce soir' });
    assert.equal(refused.status, 200, JSON.stringify(refused.body));
    // A5 : second établissement, payée en ligne, sans réponse
    ids.a5 = await placed(c3, orderBody(shopA2, [{ productId: dibi, quantity: 2 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
    await payOrder(c3, ids.a5);
    await shiftOrder(ids.a5, { response_due_at: -1 });
    await tick();
    assert.equal((await order(ids.a5)).order_state, 'SANS_REPONSE');
    // A6 : livraison payée à la remise, livreur
    ids.a6 = await placed(c3, orderBody(shopA, [{ productId: thieb, quantity: 1 }], { mode: 'LIVRAISON', zoneId: zone, address: ADDRESS, phone: c3.phone9, payment: 'DIFFERE' }));
    for (const action of ['ACCEPTER', 'PREPARER', 'PRETE']) assert.equal((await partnerAct(A, ids.a6, { action })).status, 200);
    assert.equal((await partnerAct(A, ids.a6, { action: 'CONFIER', courierId: courier.userId })).status, 200);
    assert.equal((await courierAct(courier, ids.a6, { action: 'EN_ROUTE', minutes: 15 })).status, 200);
    const done = await courierAct(courier, ids.a6, { action: 'REMETTRE', code: await codeOf(c3, ids.a6), balanceReceived: true });
    assert.equal(done.status, 200, JSON.stringify(done.body));
    // Partenaire B : une commande payée (ne doit jamais apparaître chez A)
    ids.b1 = await placed(c2, orderBody(shopB, [{ productId: secret, quantity: 1 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
    await payOrder(c2, ids.b1);
    for (const id of Object.values(ids)) numbers.push(String((await order(id)).order_number));
});

after(async () => {
    await restore();
    await assertLot12aInvariants('l12e1-statistiques');
});

describe('A. Accès', () => {
    test('anon, client, autre partenaire, identifiant mal formé, administrateur sans payments.read : refusés ; REST fermée', async () => {
        assert.equal((await statsGet(req('/api/partner/orders/stats', null))).status, 401);
        assert.equal((await adminStatsGet(req('/api/admin/orders/stats', null))).status, 401);
        assert.equal((await statsExportGet(req('/api/partner/orders/stats/export', null))).status, 401);
        assert.equal((await statsGet(req('/api/partner/orders/stats', c1.accessToken))).status, 403, 'un client n’est pas partenaire');
        const foreign = await reply(await statsGet(req(`/api/partner/orders/stats?etablissement=${shopB}`, A.accessToken)));
        assert.deepEqual([foreign.status, foreign.body.code], [404, 'VENUE_NOT_FOUND'], foreign.text);
        const foreignFile = await reply(await statsExportGet(req(`/api/partner/orders/stats/export?etablissement=${shopB}`, A.accessToken)));
        assert.equal(foreignFile.status, 404, 'relevé d’un établissement d’autrui');
        const bad = await reply(await statsGet(req('/api/partner/orders/stats?etablissement=abc', A.accessToken)));
        assert.deepEqual([bad.status, bad.body.code], [404, 'VENUE_NOT_FOUND']);
        assert.equal((await adminStatsGet(req('/api/admin/orders/stats', adminNone.accessToken))).status, 403, 'payments.read exigé');
        assert.equal((await adminStatsExportGet(req('/api/admin/orders/stats/export', adminNone.accessToken))).status, 403);
        assert.ok([401, 403].includes((await adminStatsGet(req('/api/admin/orders/stats', A.accessToken))).status), 'une partenaire n’est pas l’administration');
        // La base vérifie aussi (défense en profondeur)
        const { data: none } = await service.rpc('order_stats_admin', { p: { actor_id: adminNone.userId, period: '7J' } });
        assert.equal((none as Row).code, 'FORBIDDEN');
        const { data: notPartner } = await service.rpc('order_stats_partner', { p: { actor_id: c1.userId, period: '7J' } });
        assert.equal((notPartner as Row).code, 'FORBIDDEN');
        const mixed = await reply(await adminStatsGet(req(`/api/admin/orders/stats?partenaire=${B.partnerId}&etablissement=${shopA}`, adminPay.accessToken)));
        assert.deepEqual([mixed.status, mixed.body.code], [404, 'VENUE_NOT_FOUND'], 'établissement d’une autre partenaire que celle choisie');
        // REST directe : fonctions au seul rôle de service
        for (const token of [A.accessToken, adminPay.accessToken]) {
            const { error: e1 } = await userClient(token).rpc('order_stats_partner', { p: { actor_id: A.userId } });
            const { error: e2 } = await userClient(token).rpc('order_stats_admin', { p: { actor_id: adminPay.userId } });
            assert.ok(e1 && e2, 'appel REST refusé');
        }
        const rights = await inspect(async (c) => (await c.query<{ name: string; anon: boolean; auth: boolean }>(
            `SELECT p.oid::regprocedure::text AS name, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth
               FROM pg_proc p JOIN pg_namespace ns ON ns.oid = p.pronamespace
              WHERE ns.nspname IN ('public', 'private') AND p.proname LIKE 'order\\_stats\\_%'`)).rows);
        assert.equal(rights.length, 8, JSON.stringify(rights));
        for (const r of rights) assert.deepEqual([r.name, r.anon, r.auth], [r.name, false, false]);
    });
});

describe('B. Chiffres de la partenaire', () => {
    test('comptes, issues, répartitions, plats, livreurs, temps ; un établissement seul ; ni client, ni partenaire B', async () => {
        const s = await partnerStats(A);
        const f = s.figures;
        assert.deepEqual([f.orders, f.handed, n(f.basket)], [6, 3, 6_000], '6 commandes, 3 remises ; (8 000 + 4 500 + 5 500) / 3');
        assert.deepEqual([n(f.online_sales), n(f.taken_back), n(f.online_net), n(f.cash)], [22_000, 9_500, 12_500, 10_000]);
        const o = s.detail.outcomes;
        assert.deepEqual([o.received, o.handed, o.ongoing, o.refused, o.no_response, o.cancelled, o.absent], [6, 3, 1, 1, 1, 0, 0]);
        assert.deepEqual([o.handed_pct, o.refused_pct, o.no_response_pct], [50, 17, 17]);
        assert.deepEqual([s.detail.modes.delivery, s.detail.modes.pickup, s.detail.modes.onsite], [1, 4, 1]);
        assert.deepEqual([s.detail.payments.online, s.detail.payments.deposit, s.detail.payments.handover], [4, 0, 2]);
        assert.deepEqual([s.detail.payments.online_pct, s.detail.payments.handover_pct], [67, 33]);
        const top = s.detail.products.top.map((p) => [p.name, p.quantity, n(p.amount), p.share_pct]);
        assert.deepEqual(top, [['Thiéboudienne', 2, 9_000, 40], ['Yassa poulet', 2, 7_000, 40], ['Bissap', 1, 1_000, 20]]);
        assert.deepEqual([s.detail.products.sold, s.detail.products.quantity, s.detail.products.unsold], [3, 5, 2]);
        assert.deepEqual(s.detail.products.unsold_names, ['Dibi agneau', 'Pastels jamais commandés']);
        assert.equal(s.detail.couriers.length, 1);
        const cr = s.detail.couriers[0];
        assert.deepEqual([cr.name, cr.deliveries, n(cr.cash), n(cr.remitted), n(cr.to_remit)], ['Ibrahima S.', 1, 5_500, 0, 5_500]);
        assert.ok(s.detail.times.response_minutes !== null && s.detail.times.response_orders === 5, JSON.stringify(s.detail.times));
        assert.equal(s.detail.heatmap.length, 7);
        assert.ok(s.detail.heatmap.every((r) => r.length === 24));
        assert.equal(s.detail.heatmap.flat().reduce((a, b) => a + b, 0), 6);
        assert.equal(s.detail.by_hour.reduce((a, b) => a + b, 0), 6);
        assert.equal(s.detail.by_weekday.reduce((a, b) => a + b, 0), 6);
        assert.ok(s.detail.peak.slot && s.detail.peak.slot.orders >= 1);
        assert.deepEqual(s.venues?.map((v) => v.name).sort(), ['Chez Awa Statistiques', 'Le Second Statistiques']);

        const second = await partnerStats(A, `periode=30j&etablissement=${shopA2}`);
        assert.deepEqual([second.figures.orders, n(second.figures.online_sales), n(second.figures.taken_back), n(second.figures.online_net), second.detail.outcomes.no_response],
            [1, 6_000, 6_000, 0, 1]);
        assert.equal(second.scope.venue_name, 'Le Second Statistiques');

        // Vie privée : ni nom, ni numéro, ni courriel, ni adresse de client ; rien de la partenaire B ; aucun identifiant de commande
        const text = JSON.stringify(s);
        for (const c of [c1, c2, c3]) {
            for (const v of [c.firstName, c.lastName, c.email, c.phone9, c.phoneE164, c.userId]) assert.ok(!text.includes(v), `donnée de client « ${v} » servie`);
        }
        for (const v of [ADDRESS, 'Établissement Secret B', 'Plat secret de B', ...numbers, ...Object.values(ids)]) assert.ok(!text.includes(v), `« ${v} » servi`);
    });
});

describe('C. Égalité avec la finance (au franc près)', () => {
    test('ventes, reprises, net = routes de la finance et grand livre ; remboursements ; courbe = total ; administration', async () => {
        const s = await partnerStats(A);
        const f = s.figures;
        // GET /api/partner/finance (écran Finances) : ventilation des commandes, sans période (partenaire neuve : tout est dans la période)
        const fin = await reply(await financeGet(req('/api/partner/finance', A.accessToken)));
        assert.equal(fin.status, 200, fin.text);
        const orders = ((fin.body.finance as Row).breakdown as Row).orders as Row;
        assert.deepEqual([n(f.online_sales), n(f.taken_back), n(f.online_net)], [n(orders.grossRevenue), n(orders.refunded), n(orders.netRevenue)]);
        // GET /api/partner/stats (écran Statistiques de ventes) sur la même période
        const from = `${s.period.from}T00:00:00.000Z`;
        const to = `${s.period.to}T23:59:59.999Z`;
        const old = await reply(await oldStatsGet(req(`/api/partner/stats?${new URLSearchParams({ from, to })}`, A.accessToken)));
        assert.equal(old.status, 200, old.text);
        assert.equal(n(((old.body.stats as Row).revenue as Row).orders), n(f.online_net));
        // Grand livre, même période (bornes de Dakar = UTC)
        const toExcl = `${dayShift(s.period.to, 1)}T00:00:00Z`;
        assert.equal(await ledgerSum('VENTE', A.partnerId, from, toExcl), n(f.online_sales));
        assert.equal(-(await ledgerSum('REMBOURSEMENT', A.partnerId, from, toExcl)), n(f.taken_back));
        // Remboursements : montants rendus, part reprise = grand livre
        const refunds = await inspect(async (c) => (await c.query<{ amount: string; facial: string; n: string }>(
            `SELECT COALESCE(sum(r.amount), 0)::text AS amount, COALESCE(sum(r.facial_part), 0)::text AS facial, count(*)::text AS n
               FROM public.refunds r JOIN public.payments p ON p.id = r.payment_id WHERE p.partner_id = $1 AND p.payment_target::text = 'ORDER'`, [A.partnerId])).rows[0]);
        assert.deepEqual([f.refunds, n(f.refunded), n(f.refunded_taken_back)], [Number(refunds.n), Number(refunds.amount), Number(refunds.facial)]);
        assert.equal(n(f.refunded_taken_back), n(f.taken_back), 'part reprise des remboursements = écritures du grand livre');
        assert.equal(n(f.refunded_by_event_village), Number(refunds.amount) - Number(refunds.facial));
        // Espèces : relues sur les commandes
        const cash = await inspect(async (c) => (await c.query<{ s: string }>(
            `SELECT COALESCE(sum(onsite_amount), 0)::text AS s FROM public.orders WHERE partner_id = $1 AND order_state = 'REMISE'`, [A.partnerId])).rows[0].s);
        assert.equal(n(f.cash), Number(cash));
        // La courbe redonne les totaux
        const sum = (k: 'orders' | 'online_net' | 'cash') => s.detail.series.reduce((a, p) => a + n(p[k]), 0);
        assert.deepEqual([sum('orders'), sum('online_net'), sum('cash')], [f.orders, n(f.online_net), n(f.cash)]);
        // Administration, filtrée sur la partenaire : mêmes chiffres
        const adm = await adminStats(`periode=30j&partenaire=${A.partnerId}`);
        assert.deepEqual(adm.figures, f);
        // Administration, toute la plateforme : grand livre de toutes les partenaires, lus dans la MÊME photo de la base (les
        // autres suites écrivent en même temps)
        const snap = await writeLocal(async (c) => {
            await c.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');
            try {
                const st = (await c.query<{ r: Row }>('SELECT public.order_stats_admin($1::jsonb) AS r', [{ actor_id: adminPay.userId, period: '30J' }])).rows[0].r;
                const sums = (await c.query<{ v: string; r: string }>(
                    `SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0)::text AS v,
                            COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0)::text AS r
                       FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
                      WHERE l.account_kind = 'ORGANISATEUR' AND p.payment_target::text = 'ORDER'
                        AND l.created_at >= $1::timestamptz AND l.created_at < $2::timestamptz`, [from, toExcl])).rows[0];
                // Correctifs après contre-vérification (T1b, décision du 29/11) : les reprises parties en créance sont à part
                // (créances REMB-<remboursement>-CREANCE des remboursements de la période) et déduites des ventes nettes
                const debts = (await c.query<{ d: string }>(
                    `SELECT COALESCE(sum(d.amount), 0)::text AS d
                       FROM public.refunds r JOIN public.payments p ON p.id = r.payment_id AND p.payment_target::text = 'ORDER'
                       JOIN public.finance_debts d ON d.source_key = 'REMB-' || r.id::text || '-CREANCE'
                      WHERE r.created_at >= $1::timestamptz AND r.created_at < $2::timestamptz`, [from, toExcl])).rows[0];
                return { st, sums, debts };
            } finally {
                await c.query('ROLLBACK');
            }
        });
        const allFig = snap.st.figures as Row;
        assert.deepEqual([n(allFig.online_sales), n(allFig.taken_back), n(allFig.taken_back_debt)],
            [Number(snap.sums.v), Number(snap.sums.r), Number(snap.debts.d)]);
        assert.equal(n(allFig.online_net), Number(snap.sums.v) - Number(snap.sums.r) - Number(snap.debts.d), 'net = ventes − repris − à reprendre');
        const all = await adminStats('periode=30j');
        assert.ok(all.watch && all.watch.items.some((v) => v.venue_id === shopA2) || (all.watch?.items.length ?? 0) === 20,
            'établissement présent dans la liste à surveiller (ou liste pleine)');
    });
});

describe('D. P1 — remboursement à la charge d’Event Village', () => {
    test('les ventes de l’établissement ne baissent pas ; la part d’Event Village est montrée', async () => {
        const before = await partnerStats(A);
        const cancel = await reply(await adminCancelPost(req(`/api/admin/orders/${ids.a3}/cancel`, adminNone.accessToken, 'POST',
            { reason: 'Retard du réseau de paiement, geste commercial', partnerFault: false, payer: 'EVENT_VILLAGE' }), { params: Promise.resolve({ id: ids.a3 }) }));
        assert.equal(cancel.status, 200, cancel.text);
        const { data: refund } = await service.from('refunds').select('amount, facial_part, payments!inner(order_id)').eq('payments.order_id', ids.a3).single();
        assert.equal(n(refund!.facial_part), 0, 'rien repris sur l’établissement');
        const after = await partnerStats(A);
        assert.deepEqual([n(after.figures.online_sales), n(after.figures.taken_back), n(after.figures.online_net)],
            [n(before.figures.online_sales), n(before.figures.taken_back), n(before.figures.online_net)], 'ventes inchangées');
        assert.equal(n(after.figures.refunded_by_event_village) - n(before.figures.refunded_by_event_village), n(refund!.amount));
        assert.equal(after.figures.refunds, before.figures.refunds + 1);
        assert.equal(after.detail.outcomes.cancelled_ev, 1);
    });
});

describe('E. Fuseau de Dakar', () => {
    test('commande à 23 h 30 la veille et à 0 h 30 le jour même : chacune dans son jour et son heure, quel que soit le fuseau de la session', async () => {
        const p = await newProduct(C, shopC, { price: 2_500, name: 'Café Touba' });
        const late = await placed(c1, orderBody(shopC, [{ productId: p, quantity: 1 }], { mode: 'SUR_PLACE', onsiteLabel: 'Comptoir', payment: 'DIFFERE' }));
        const early = await placed(c2, orderBody(shopC, [{ productId: p, quantity: 2 }], { mode: 'SUR_PLACE', onsiteLabel: 'Comptoir', payment: 'DIFFERE' }));
        for (const id of [late, early]) {
            await toReady(C, id);
            assert.equal((await partnerAct(C, id, { action: 'REMETTRE', balanceReceived: true })).status, 200);
        }
        const d0 = today();
        const d1 = dayShift(d0, -1);
        await setTimes(late, { received_at: `${d1}T23:30:00+00:00`, accepted_at: `${d1}T23:31:00+00:00`, handed_over_at: `${d1}T23:50:00+00:00` });
        await setTimes(early, { received_at: `${d0}T00:30:00+00:00`, accepted_at: `${d0}T00:31:00+00:00`, handed_over_at: `${d0}T00:50:00+00:00` });
        const isoDow = (day: string) => ((new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7);
        const y = await partnerStats(C, `periode=dates&du=${d1}&au=${d1}`);
        assert.deepEqual([y.figures.orders, n(y.figures.cash), y.detail.bucket], [1, 2_500, 'HEURE']);
        assert.equal(y.detail.heatmap[isoDow(d1)][23], 1);
        assert.equal(y.detail.series.find((pt) => pt.start.endsWith('T23:00'))?.orders, 1);
        const t = await partnerStats(C, `periode=dates&du=${d0}&au=${d0}`);
        assert.deepEqual([t.figures.orders, n(t.figures.cash)], [1, 5_000]);
        assert.equal(t.detail.heatmap[isoDow(d0)][0], 1);
        assert.equal(t.detail.series.find((pt) => pt.start.endsWith('T00:00'))?.orders, 1);
        // Même réponse si la session de la base est à Tokyo (+9 h) ou à Los Angeles : tout est calculé en heure de Dakar
        for (const zone of ['Asia/Tokyo', 'America/Los_Angeles']) {
            const r = await writeLocal(async (c) => {
                await c.query('BEGIN');
                try {
                    await c.query(`SET LOCAL TIME ZONE '${zone}'`);
                    return (await c.query<{ r: Row }>('SELECT public.order_stats_partner($1::jsonb) AS r', [{ actor_id: C.userId, period: 'DATES', from: d1, to: d1 }])).rows[0].r;
                } finally {
                    await c.query('ROLLBACK');
                }
            });
            const fig = r.figures as Row;
            assert.deepEqual([zone, fig.orders, n(fig.cash), ((r.detail as Row).heatmap as number[][])[isoDow(d1)][23]], [zone, 1, 2_500, 1]);
        }
    });
});

describe('F. Périodes', () => {
    test('vide, 366 jours acceptés, 367 refusés, inversée, future, inconnue', async () => {
        const empty = await partnerStats(A, 'periode=dates&du=2025-01-01&au=2025-01-31');
        assert.deepEqual([empty.figures.orders, n(empty.figures.online_net), n(empty.figures.cash), empty.detail.series.length, empty.detail.peak.slot],
            [0, 0, 0, 31, null]);
        assert.deepEqual(empty.changes, { orders: null, online_net: null, basket: null, cash: null }, 'rien à comparer');
        assert.deepEqual([empty.period.previous_from, empty.period.previous_to], ['2024-12-01', '2024-12-31']);
        const year = await partnerStats(A, 'periode=dates&du=2025-01-01&au=2026-01-01');
        assert.deepEqual([year.period.days, year.detail.bucket], [366, 'MOIS']);
        const tooLong = await reply(await statsGet(req('/api/partner/orders/stats?periode=dates&du=2025-01-01&au=2026-01-02', A.accessToken)));
        assert.deepEqual([tooLong.status, tooLong.body.code, tooLong.body.error], [400, 'PERIOD_TOO_LONG', 'Choisissez une période d’un an au plus (366 jours).']);
        const tooLongAdmin = await reply(await adminStatsGet(req('/api/admin/orders/stats?periode=dates&du=2025-01-01&au=2026-01-02', adminPay.accessToken)));
        assert.deepEqual([tooLongAdmin.status, tooLongAdmin.body.code], [400, 'PERIOD_TOO_LONG']);
        const tooLongFile = await reply(await statsExportGet(req('/api/partner/orders/stats/export?periode=dates&du=2025-01-01&au=2026-01-02', A.accessToken)));
        assert.equal(tooLongFile.status, 400);
        const inverted = await reply(await statsGet(req('/api/partner/orders/stats?periode=dates&du=2025-02-01&au=2025-01-01', A.accessToken)));
        assert.deepEqual([inverted.status, inverted.body.code], [400, 'INVALID_PERIOD']);
        const future = await reply(await statsGet(req(`/api/partner/orders/stats?periode=dates&du=${dayShift(today(), 2)}&au=${dayShift(today(), 3)}`, A.accessToken)));
        assert.deepEqual([future.status, future.body.code], [400, 'INVALID_PERIOD']);
        const bad = await reply(await statsGet(req('/api/partner/orders/stats?periode=dates&du=2025-02-30&au=2025-03-01', A.accessToken)));
        assert.deepEqual([bad.status, bad.body.code], [400, 'INVALID_PERIOD']);
        const unknown = await reply(await statsGet(req('/api/partner/orders/stats?periode=semaine', A.accessToken)));
        assert.deepEqual([unknown.status, unknown.body.code], [400, 'INVALID_PERIOD'], 'jamais remplacée en silence');
        // Périodes prêtes : bornes de Dakar et période précédente
        const t = await partnerStats(A, 'periode=aujourdhui');
        assert.deepEqual([t.period.from, t.period.to, t.period.previous_from, t.period.previous_to, t.detail.series.length],
            [today(), today(), dayShift(today(), -1), dayShift(today(), -1), 24]);
        const w = await partnerStats(A, 'periode=7j');
        assert.deepEqual([w.period.from, w.period.days, w.period.previous_to], [dayShift(today(), -6), 7, dayShift(today(), -7)]);
    });
});

/** Entrées d'une archive ZIP « stockée » : nom, données, CRC annoncé. */
function unzipStored(buf: Buffer): Array<{ name: string; data: Buffer; crc: number }> {
    const out: Array<{ name: string; data: Buffer; crc: number }> = [];
    let i = 0;
    while (buf.readUInt32LE(i) === 0x04034b50) {
        assert.equal(buf.readUInt16LE(i + 8), 0, 'méthode stockée');
        const crc = buf.readUInt32LE(i + 14);
        const size = buf.readUInt32LE(i + 18);
        const nameLen = buf.readUInt16LE(i + 26);
        const extra = buf.readUInt16LE(i + 28);
        const name = buf.subarray(i + 30, i + 30 + nameLen).toString('utf8');
        const start = i + 30 + nameLen + extra;
        out.push({ name, data: buf.subarray(start, start + size), crc });
        i = start + size;
    }
    assert.equal(buf.readUInt32LE(i), 0x02014b50, 'répertoire central après les fichiers');
    return out;
}

function checkStatement(buf: Buffer, sheets: number): string {
    assert.equal(crc32(Buffer.from('123456789')), 0xcbf43926, 'CRC-32 de référence');
    const entries = unzipStored(buf);
    for (const e of entries) assert.equal(crc32(e.data), e.crc, `CRC de ${e.name}`);
    const names = entries.map((e) => e.name);
    for (const required of ['[Content_Types].xml', '_rels/.rels', 'xl/workbook.xml', 'xl/_rels/workbook.xml.rels', 'xl/styles.xml']) assert.ok(names.includes(required), required);
    assert.equal(names.filter((nme) => nme.startsWith('xl/worksheets/')).length, sheets);
    return entries.map((e) => e.data.toString('utf8')).join('\n');
}

describe('G. Relevé tableur', () => {
    test('partenaire et administration : vrai .xlsx, en français, montants en F CFA, sans code, identifiant ni donnée de client', async () => {
        const res = await statsExportGet(req('/api/partner/orders/stats/export?periode=30j', A.accessToken));
        assert.equal(res.status, 200);
        assert.equal(res.headers.get('content-type'), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        assert.match(String(res.headers.get('content-disposition')), /^attachment; filename="releve-commandes-\d{4}-\d{2}-\d{2}-au-\d{4}-\d{2}-\d{2}\.xlsx"$/);
        const xml = checkStatement(Buffer.from(await res.arrayBuffer()), 5);
        for (const label of ['Relevé des commandes', 'Résumé', 'Par jour', 'Plats', 'Heures', 'Livreurs', 'Ventes en ligne nettes',
            'Espèces reçues à la remise (hors Event Village)', 'dont pris en charge par Event Village', 'Yassa poulet', 'Ibrahima S.', 'Pastels jamais commandés',
            '#,##0&quot; F CFA&quot;', '<v>12500</v>', '<v>10000</v>']) {
            assert.ok(xml.includes(label), `relevé : « ${label} » attendu`);
        }
        const admin = await adminStatsExportGet(req(`/api/admin/orders/stats/export?periode=30j&partenaire=${A.partnerId}`, adminPay.accessToken));
        assert.equal(admin.status, 200);
        const adminXml = checkStatement(Buffer.from(await admin.arrayBuffer()), 6);
        assert.ok(adminXml.includes('Établissements') && adminXml.includes('Le Second Statistiques') && adminXml.includes('À surveiller'));
        for (const text of [xml, adminXml]) {
            for (const c of [c1, c2, c3]) {
                for (const v of [c.firstName, c.lastName, c.email, c.phone9, c.phoneE164]) assert.ok(!text.includes(v), `donnée de client « ${v} » dans le relevé`);
            }
            for (const v of [ADDRESS, ...numbers, 'Établissement Secret B']) assert.ok(!text.includes(v), `« ${v} » dans le relevé`);
            assert.doesNotMatch(text, /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, 'aucun identifiant');
            assert.doesNotMatch(text, /\b(REMISE|SANS_REPONSE|REFUSEE|ANNULEE_[A-Z]+|INTEGRAL|DIFFERE|ACOMPTE|LIVRAISON|RETRAIT|SUR_PLACE|ANNULATIONS|ABSENCES|SIGNALEMENTS|HEURE|JOUR|SEMAINE)\b/, 'aucun code');
        }
    });
});

describe('H. Paiement en double (correctifs après contre-vérification, T1a)', () => {
    test('second paiement confirmé sur une commande déjà payée : remboursé sans être une vente ; aucune reprise annoncée', async () => {
        const D = await newPartner('l12e1-double');
        const shopD = await newShop(D, {});
        const p = await newProduct(D, shopD, { price: 3_000, name: 'Soupou kandja' });
        const buyer = await newBuyer('l12e1-double');
        const id = await placed(buyer, orderBody(shopD, [{ productId: p, quantity: 1 }], { mode: 'RETRAIT', payment: 'INTEGRAL' }));
        // Premier paiement lancé puis laissé en attente plus d'une heure (horloge locale) : un second paiement est permis
        const first = await startOrderPay(buyer, id);
        assert.equal(first.status, 201, JSON.stringify(first.body));
        await writeLocal(async (c) => {
            await c.query(`UPDATE public.payments SET created_at = now() - interval '61 minutes' WHERE id = $1`, [first.payment!.id]);
        });
        const second = await payOrder(buyer, id);
        assert.equal(second.status, 'SUCCESS', 'second paiement confirmé : la commande est payée');
        // Le premier paiement aboutit ensuite chez l'opérateur : commande déjà payée → remboursé en entier, jamais une vente
        providerSays(first.payment!, 'SUCCESS');
        const hook = await deliverWebhook(first.payment!);
        assert.equal(hook.status, 200, `webhook : HTTP ${hook.status}`);
        const late = await paymentById(first.payment!.id);
        const refunds = await inspect(async (c) => (await c.query<{ amount: string; facial: string }>(
            `SELECT amount::text, facial_part::text AS facial FROM public.refunds WHERE payment_id = $1`, [late.id])).rows);
        const ledgerLate = await inspect(async (c) => (await c.query<{ n: string }>(
            `SELECT count(*)::text AS n FROM public.finance_ledger WHERE payment_id = $1`, [late.id])).rows[0].n);
        const s = await partnerStats(D);
        console.log(`H faits : ${JSON.stringify({ late: { status: late.status, amount: n(late.amount) }, refunds, ledgerLate, figures: s.figures })}`);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(String(late.status)), 'précondition : paiement en double remboursé');
        assert.equal(refunds.length, 1, 'précondition : un remboursement du paiement en double');
        assert.equal(ledgerLate, '0', 'précondition : aucune écriture au grand livre pour le paiement en double');
        // Une commande, une vente de 3 000 ; le remboursement du doublon n'est ni un remboursement de commande ni une reprise
        assert.deepEqual([s.figures.orders, n(s.figures.online_sales), n(s.figures.taken_back), n(s.figures.online_net)], [1, 3_000, 0, 3_000]);
        assert.deepEqual([s.figures.refunds, n(s.figures.refunded), n(s.figures.refunded_taken_back), n(s.figures.refunded_by_event_village)], [0, 0, 0, 0]);
        // Écran Finances : même chose
        const fin = await reply(await financeGet(req('/api/partner/finance', D.accessToken)));
        const orders = ((fin.body.finance as Row).breakdown as Row).orders as Row;
        assert.deepEqual([n(orders.grossRevenue), n(orders.refunded), n(orders.netRevenue)], [3_000, 0, 3_000]);
    });
});

/** Partenaire qui vend 4 000, retire tout, vend 3 000, puis refuse la première commande : 3 000 repris, 1 000 en créance. */
async function partnerWithDebt(label: string): Promise<{ Q: TestPartner; idA: string }> {
    const Q = await newPartner(label);
    const shopQ = await newShop(Q, {});
    const pA = await newProduct(Q, shopQ, { price: 4_000, name: `Thiou ${label}` });
    const pB = await newProduct(Q, shopQ, { price: 3_000, name: `Dibi ${label}` });
    const ca = await newBuyer(`${label}-a`);
    const cb = await newBuyer(`${label}-b`);
    const balance = async (): Promise<number> => Number((await inspect(async (c) => (await c.query<{ s: string }>(
        `SELECT COALESCE(sum(amount), 0)::text AS s FROM public.finance_ledger WHERE owner_id = $1 AND account_kind = 'ORGANISATEUR'`, [Q.userId])).rows))[0].s);
    let idA = '';
    await withSettings({ 'finance.payout_hold_enabled': false, 'finance.withdrawal_min_amount': 100 }, async () => {
        idA = await placed(ca, orderBody(shopQ, [{ productId: pA, quantity: 1 }]));
        await payOrder(ca, idA);
        assert.equal(await balance(), 4_000, 'précondition : vente de 4 000 disponible');
        const { data: w, error: wErr } = await service.rpc('withdrawal_request', {
            p: { user_id: Q.userId, account_kind: 'ORGANISATEUR', gross_amount: 4_000, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: Q.phone9, client_key: randomUUID() },
        });
        assert.equal(wErr, null, `withdrawal_request : ${wErr?.message}`);
        assert.equal((w as Row | null)?.ok, true, `retrait : ${JSON.stringify(w)}`);
        const sent = await CashoutService.send(String((w as Row).cashout_id));
        assert.equal(sent.status, 'CONFIRME', `retrait versé : ${JSON.stringify(sent)}`);
        const idB = await placed(cb, orderBody(shopQ, [{ productId: pB, quantity: 1 }]));
        await payOrder(cb, idB);
        assert.equal(await balance(), 3_000, 'précondition : solde de 3 000');
    });
    const refused = await partnerAct(Q, idA, { action: 'REFUSER', reason: 'Plus de thiou ce soir' });
    assert.equal(refused.status, 200, JSON.stringify(refused.body));
    return { Q, idA };
}

describe('I. Reprise en partie en créance (T1b)', () => {
    test('repris = grand livre ; à reprendre = créance ; net = ventes − les deux ; statistiques = Finances = grand livre + créance', async () => {
        const { Q } = await partnerWithDebt('l12e1-creance');
        const debts = await inspect(async (c) => (await c.query<{ amount: string }>(
            `SELECT amount::text FROM public.finance_debts WHERE owner_id = $1 AND source_key LIKE 'REMB-%-CREANCE'`, [Q.userId])).rows);
        const led = await inspect(async (c) => (await c.query<{ sales: string; back: string }>(
            `SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0)::text AS sales,
                    COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0)::text AS back
               FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
              WHERE l.partner_id = $1 AND l.account_kind = 'ORGANISATEUR' AND p.payment_target::text = 'ORDER'`, [Q.partnerId])).rows[0]);
        const s = await partnerStats(Q);
        const f = s.figures;
        const fin = await reply(await financeGet(req('/api/partner/finance', Q.accessToken)));
        assert.equal(fin.status, 200, fin.text);
        const fo = ((fin.body.finance as Row).breakdown as Row).orders as Row;
        console.log(`I faits : ${JSON.stringify({ debts, ledger: led, figures: f, finance_orders: fo, finance_net: (fin.body.finance as Row).netRevenue, to_take_back: (fin.body.finance as Row).toTakeBack })}`);
        // Montants à la main : vendu 4 000 + 3 000 ; repris au grand livre 3 000 (le solde) ; créance 1 000
        assert.deepEqual(debts.map((d) => n(d.amount)), [1_000]);
        assert.deepEqual([n(led.sales), n(led.back)], [7_000, 3_000]);
        assert.deepEqual([n(f.online_sales), n(f.taken_back), n(f.taken_back_debt), n(f.online_net)], [7_000, 3_000, 1_000, 3_000]);
        assert.deepEqual([f.refunds, n(f.refunded_taken_back), n(f.refunded_debt)], [1, 3_000, 1_000], 'une reprise devenue créance n’est pas « reprise »');
        assert.equal(n(f.refunded_by_event_village), n(f.refunded) - 4_000, 'Event Village : le reste du remboursement (frais)');
        // Écran Finances : même source, net corrigé (avant : 4 000 trop haut de la créance)
        assert.deepEqual([n(fo.grossRevenue), n(fo.refunded), n(fo.toTakeBack), n(fo.netRevenue)], [7_000, 3_000, 1_000, 3_000]);
        assert.deepEqual([n((fin.body.finance as Row).netRevenue), n((fin.body.finance as Row).toTakeBack)], [3_000, 1_000]);
        assert.equal(s.detail.series.reduce((a, pt) => a + n(pt.online_net), 0), 3_000, 'courbe = ventes nettes');
        assert.deepEqual((await adminStats(`periode=30j&partenaire=${Q.partnerId}`)).figures, f, 'administration filtrée = partenaire');
        // « Statistiques de ventes » : mêmes ventes nettes des commandes
        const old = await reply(await oldStatsGet(req('/api/partner/stats', Q.accessToken)));
        assert.equal(n(((old.body.stats as Row).revenue as Row).orders), 3_000);
        // Relevé : la créance à part
        const file = Buffer.from(await (await statsExportGet(req('/api/partner/orders/stats/export?periode=30j', Q.accessToken))).arrayBuffer()).toString('utf8');
        assert.ok(file.includes('À reprendre sur les prochaines ventes (remboursements)') && file.includes('dont à reprendre sur les prochaines ventes'));
        // Tableau de bord, indicateurs et export comptable (même source, net corrigé) : le compte tombe juste
        // (brut 7 000 − remboursés 3 000 − à reprendre 1 000 = net 3 000)
        const kpis = (await PartnerDashboardService.getDashboardData(Q.userId)).kpis;
        assert.deepEqual([n(kpis.grossRevenue), n(kpis.refundedAmount), n(kpis.toTakeBack), n(kpis.netRevenue)], [7_000, 3_000, 1_000, 3_000]);
        const met = await reply(await metricsGet(req('/api/partner/metrics', Q.accessToken)));
        assert.equal(met.status, 200, met.text);
        const mm = met.body.metrics as Row;
        assert.deepEqual([n(mm.grossRevenue), n(mm.refunded), n(mm.toTakeBack), n(mm.netRevenue)], [7_000, 3_000, 1_000, 3_000]);
        const csv = (await PartnerDashboardService.generateAccountingExport(Q.userId, undefined, 'csv')).buffer.toString('utf8');
        const total = (label: string) => csv.split(/\r?\n/).map((l) => l.split(';')).find((c) => c[1] === label)?.[10];
        assert.deepEqual(['SYNTHÈSE DU GRAND LIVRE : ventes en ligne (prix faciaux)', 'Remboursements (part organisateur)',
            'Remboursements à reprendre sur les prochaines ventes (part organisateur)', 'NET ORGANISATEUR (ventes en ligne)'].map(total),
            ['7000', '-3000', '-1000', '3000']);
    });
});

describe('J. Paiements remboursés sans commande (T1a)', () => {
    test('administration seulement : nombre et montant ; jamais dans la réponse de la partenaire', async () => {
        const R = await newPartner('l12e1-orphelin');
        const shopR = await newShop(R, {});
        const pr = await newProduct(R, shopR, { price: 4_000, name: 'Mafé orphelin' });
        const buyer = await newBuyer('l12e1-orphelin');
        const id = await placed(buyer, orderBody(shopR, [{ productId: pr, quantity: 1 }]));
        const started = await startOrderPay(buyer, id);
        assert.equal(started.status, 201, JSON.stringify(started.body));
        await shiftOrder(id, { hold_expires_at: -1 });
        const { error } = await service.rpc('order_expire_hold', { p_order_id: id });
        assert.equal(error, null, error?.message);
        providerSays(started.payment!, 'SUCCESS');
        assert.equal((await deliverWebhook(started.payment!)).status, 200);
        const pay = await paymentById(started.payment!.id);
        const adm = await adminStats(`periode=30j&partenaire=${R.partnerId}`);
        const mine = await partnerStats(R);
        console.log(`J faits : ${JSON.stringify({ status: pay.status, orphans: adm.orphans, partner_keys: Object.keys(mine) })}`);
        assert.deepEqual([adm.orphans?.payments, n(adm.orphans?.refunded)], [1, n(pay.amount)]);
        assert.deepEqual([adm.figures.refunds, n(adm.figures.refunded), n(adm.figures.taken_back)], [0, 0, 0], 'ni remboursement de commande ni reprise');
        assert.equal((mine as unknown as Row).orphans, undefined, 'jamais servi à la partenaire');
    });
});

describe('K. « Voir plus » (T2)', () => {
    test('listes de l’écran : 5 par défaut, jusqu’à 500 avec « Voir plus » ; totaux servis', async () => {
        for (let i = 0; i < 7; i += 1) await newProduct(C, shopC, { price: 1_000 + i, name: `Plat en attente ${i + 1}` });
        const first = await partnerStats(C);
        const more = await partnerStats(C, 'periode=30j&plus=1');
        console.log(`K faits : ${JSON.stringify({ unsold: first.detail.products.unsold, names: first.detail.products.unsold_names.length, more: more.detail.products.unsold_names.length, couriers_total: first.detail.couriers_total })}`);
        assert.ok(first.detail.products.unsold >= 7);
        assert.equal(first.detail.products.unsold_names.length, 5, 'écran : 5 premiers');
        assert.equal(more.detail.products.unsold_names.length, first.detail.products.unsold, 'Voir plus : tous (500 au plus)');
        assert.equal(typeof first.detail.couriers_total, 'number');
        const adm = await adminStats('periode=30j&plus=1');
        assert.ok(adm.watch && (adm.watch.items.length === adm.watch.venues || adm.watch.items.length === 500), 'établissements : tous jusqu’à 500');
    });
});

describe('L. Recherche d’une partenaire (T2)', () => {
    test('droit payments.read ; résultats avec établissements ; aucune donnée de client', async () => {
        const name = String((await service.from('partners').select('commercial_name').eq('id', A.partnerId).single()).data?.commercial_name);
        const r = await reply(await partnerSearchGet(req(`/api/admin/orders/stats/partenaires?q=${encodeURIComponent(name)}`, adminPay.accessToken)));
        assert.equal(r.status, 200, r.text);
        const found = (r.body.partners as Array<{ id: string; name: string; venues: Array<{ id: string }> }>).find((x) => x.id === A.partnerId);
        assert.ok(found, `partenaire trouvée : ${r.text}`);
        assert.deepEqual(found!.venues.map((v) => v.id).sort(), [shopA, shopA2].sort());
        for (const c of [c1, c2, c3]) for (const v of [c.firstName, c.lastName, c.email, c.phone9]) assert.ok(!r.text.includes(v));
        assert.equal((await partnerSearchGet(req('/api/admin/orders/stats/partenaires?q=Fin', adminNone.accessToken))).status, 403);
        assert.ok([401, 403].includes((await partnerSearchGet(req('/api/admin/orders/stats/partenaires?q=Fin', A.accessToken))).status));
        assert.equal((await partnerSearchGet(req('/api/admin/orders/stats/partenaires?q=Fin', null))).status, 401);
        const { data: none } = await service.rpc('order_partners_search', { p: { actor_id: c1.userId, q: 'Fin' } });
        assert.equal((none as Row).code, 'FORBIDDEN');
        // La réponse des statistiques ne porte plus de liste coupée : la partenaire choisie seulement
        const adm = await adminStats(`periode=30j&partenaire=${A.partnerId}`);
        assert.deepEqual(adm.filters?.map((x) => x.id), [A.partnerId]);
        assert.deepEqual((await adminStats('periode=30j')).filters, []);
    });
});

describe('M. Quota (T3)', () => {
    test('20 relevés et 300 consultations par heure et par compte ; 429 avec la phrase décidée', async () => {
        assert.deepEqual([STATS_QUOTA.RELEVE.max, STATS_QUOTA.ECRAN.max, STATS_QUOTA_WINDOW_SECS], [20, 300, 3600]);
        assert.equal(TOO_MANY, 'Trop de demandes en peu de temps. Réessayez dans quelques minutes.');
        const Z = await newPartner('l12e1-quota');
        await newShop(Z, {});
        const statuses: number[] = [];
        let refused: { status: number; body: Row; retry: string | null } | null = null;
        for (let i = 0; i < 21; i += 1) {
            const res = await statsExportGet(req('/api/partner/orders/stats/export?periode=7j', Z.accessToken));
            statuses.push(res.status);
            if (res.status === 429) refused = { status: res.status, body: (await res.json()) as Row, retry: res.headers.get('retry-after') };
            else await res.arrayBuffer();
        }
        console.log(`M faits : ${JSON.stringify({ statuses, refused })}`);
        assert.deepEqual(statuses.slice(0, 20), Array(20).fill(200), '20 relevés servis');
        assert.equal(statuses[20], 429, 'le 21e refusé');
        assert.equal(refused?.body.error, TOO_MANY);
        assert.ok(Number(refused?.retry) > 0, 'Retry-After');
        // Une demande refusée par la base ne consomme rien (période trop longue)
        const tooLong = await reply(await statsGet(req('/api/partner/orders/stats?periode=dates&du=2025-01-01&au=2026-01-02', Z.accessToken)));
        assert.equal(tooLong.status, 400);
        assert.equal((await statsGet(req('/api/partner/orders/stats?periode=7j', Z.accessToken))).status, 200, 'consultations : quota à part');
    });
});

describe('N. « Statistiques de ventes » = statistiques des commandes (T4)', () => {
    test('carte « Commandes » : nombre, remises, panier moyen et ventes nettes des commandes lus par la même fonction', async () => {
        const s = await partnerStats(A);
        const from = `${s.period.from}T00:00:00.000Z`;
        const to = `${s.period.to}T23:59:59.999Z`;
        const old = await reply(await oldStatsGet(req(`/api/partner/stats?${new URLSearchParams({ from, to })}`, A.accessToken)));
        assert.equal(old.status, 200, old.text);
        const o = (old.body.stats as Row).orders as Row;
        const byStatus = Object.values(o.byStatus as Record<string, number>).reduce((a, b) => a + b, 0);
        console.log(`N faits : ${JSON.stringify({ old: o, figures: s.figures })}`);
        assert.deepEqual([n(o.total), n(o.completed), n(o.avgBasket), n(o.revenue)], [s.figures.orders, s.figures.handed, n(s.figures.basket), n(s.figures.online_net)]);
        assert.equal(byStatus, n(o.total), 'répartition par statut : les mêmes commandes (payées seulement)');
    });
});
