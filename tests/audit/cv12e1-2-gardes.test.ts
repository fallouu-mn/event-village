/**
 * Contre-vérification du lot 12e-1 — GARDE-FOUS : attaques et contrôles qui doivent rester VERTS (base LOCALE, faux
 * SamirPay, faux SMS). Un rouge ici est un trou de plus.
 *
 * Graine : partenaire M neuve, deux établissements (M1, M2, acompte permis, paiement à la remise permis) ; partenaire O à
 * part (une commande payée, ne doit jamais apparaître chez M).
 *   m1  M1 retrait payé en ligne, remis (code)              m6  M2 payée, acceptée, annulée par l'équipe, à la charge de
 *   m2  M1 retrait acompte en ligne, solde en espèces          l'établissement (P1 « ETABLISSEMENT »)
 *   m3  M1 sur place payée à la remise, espèces               m7  M2 acompte, acceptée, annulée par l'établissement
 *   m4  M1 payée, refusée                                       (remboursement partiel : l'acompte seul)
 *   m5  M1 payée, acceptée, annulée par l'équipe, à la       m8  M2 jamais payée (en attente)
 *       charge d'Event Village (P1 « EVENT_VILLAGE »)          m9  M2 paiement lancé puis échoué, puis non payée à temps
 *   m10 M1 payée, annulée par le client                      o1  O payée (autre partenaire)
 *
 *  G1  Égalité au franc près : finance (GET /api/partner/finance), grand livre, remboursements, espèces des commandes ;
 *      comptes et issues ; somme des établissements = partenaire ; courbe = totaux ; administration filtrée = partenaire.
 *      G1b (ajouté avec les correctifs du lot, T1b) : même égalité quand une reprise part en partie en créance (solde
 *      insuffisant après un retrait) : statistiques = Finances = grand livre + créance.
 *  G2  À cheval sur minuit et sur la fin d'une période : veille + jour = les deux jours, pour chaque total.
 *  G3  Accès : établissement d'autrui (seul, en double paramètre, en majuscules), partenaire et acteur passés à la main,
 *      livreur, client, anonyme, administration sans payments.read, comptes suspendus, REST directe.
 *  G4  Vie privée : aucune donnée de client dans les réponses et les relevés (partenaire, administration, plateforme).
 *  G5  Relevé : noms qui commencent par = + - @, balises, caractères de contrôle : texte en ligne, jamais une formule ;
 *      montants du relevé = réponse de la route.
 *  G6  Paramètres absurdes : jamais une erreur 500 ; 366 jours de toute la plateforme servis.
 *  G7  Fonctions : SECURITY DEFINER, search_path fixé, propriétaire postgres ; publiques au seul rôle de service,
 *      private à personne (ni service_role) ; schéma private fermé aux rôles de l'API ; aucune écriture.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { CashoutService } from '../../lib/payments/cashout.service';
import { withSettings } from '../parcours/finance-helpers';
import { assertLot12aInvariants } from '../helpers/lot12a-invariants';
import { writeLocal } from '../helpers/db';
import { GET as partnerStatsGet } from '../../app/api/partner/orders/stats/route';
import { GET as partnerExportGet } from '../../app/api/partner/orders/stats/export/route';
import { GET as adminStatsGet } from '../../app/api/admin/orders/stats/route';
import { GET as adminExportGet } from '../../app/api/admin/orders/stats/export/route';
import { GET as financeGet } from '../../app/api/partner/finance/route';
import { POST as adminCancelPost } from '../../app/api/admin/orders/[id]/cancel/route';
import { POST as clientCancelPost } from '../../app/api/orders/[id]/cancel/route';
import type { OrderStats, StatsFigures } from '../../lib/orders/stats-types';
import {
    addCourier, codeOf, n, newBuyer, newDeliveryZone, newPartner, newProduct, newShop, openOrdersService, order, orderBody, partnerAct, payOrder,
    placed, service, shiftOrder, startOrderPay, toReady, userClient, type Buyer, type Row, type TestPartner,
} from '../parcours/l12a-helpers';
import { adminStats, dayShift, newAdmin, partnerStats, reply, req, setTimes, sheetsText, sql, today } from './cv12e1-aides';

let restore: () => Promise<void>;
let M: TestPartner;
let O: TestPartner;
let M1: string;
let M2: string;
let O1: string;
let adminPay: Buyer;
let adminRefunds: Buyer;
let adminNoPay: Buyer;
let courier: Buyer;
const clients: Buyer[] = [];
const ids: Record<string, string> = {};
const numbers: string[] = [];
const ADDRESS = 'Immeuble cv12e1, porte verte, Ouakam';
const ADDITIVE: Array<keyof StatsFigures> = ['orders', 'handed', 'online_sales', 'taken_back', 'online_net', 'refunds', 'refunded', 'refunded_taken_back', 'refunded_by_event_village', 'cash'];
const ctx = (id: string) => ({ params: Promise.resolve({ id }) });

function pick(f: StatsFigures): number[] {
    return ADDITIVE.map((k) => n(f[k]));
}

async function adminCancel(id: string, payer: 'ETABLISSEMENT' | 'EVENT_VILLAGE'): Promise<void> {
    const r = await reply(await adminCancelPost(req(`/api/admin/orders/${id}/cancel`, adminRefunds.accessToken, 'POST',
        { reason: `Contre-vérification du lot 12e-1 (${payer})`, partnerFault: payer === 'ETABLISSEMENT', payer }), ctx(id)));
    assert.equal(r.status, 200, r.text);
}

before(async () => {
    restore = await openOrdersService();
    M = await newPartner('cv12e1-m');
    O = await newPartner('cv12e1-o');
    for (let i = 0; i < 10; i += 1) clients.push(await newBuyer(`cv12e1-c${i + 1}`, { firstName: `Clientcv${'abcdefghij'[i]}`, lastName: `Nomcv${'abcdefghij'[i]}` }));
    courier = await newBuyer('cv12e1-livreur', { firstName: 'Ousmane', lastName: 'Diatta' });
    adminPay = await newAdmin('paiements', ['payments.read']);
    adminRefunds = await newAdmin('remboursements', ['refunds.manage']);
    adminNoPay = await newAdmin('sans-paiements', ['events.read', 'users.read', 'refunds.manage']);
    M1 = await newShop(M, { depositAllowed: true, payOnHandover: true });
    M2 = await newShop(M, { depositAllowed: true, payOnHandover: true });
    O1 = await newShop(O, {});
    const zone = await newDeliveryZone(M1, 1_000, 0, 'Ouakam');
    await addCourier(M, courier);
    // Noms piégés (G5) : formules, balises, caractères de contrôle
    const { error: vErr } = await service.from('venues').update({ name: '=HYPERLINK("http://x.invalid";"cv12e1")' }).eq('id', M1);
    assert.equal(vErr, null, vErr?.message);
    const yassa = await newProduct(M, M1, { price: 3_000, name: '=1+2 Yassa <b>&amp;</b>' });
    const thieb = await newProduct(M, M1, { price: 5_000, name: '+SUM(A1) Thiéb\u0007 "cv"' });
    const dibi = await newProduct(M, M2, { price: 2_500, name: '@cmd|calc Dibi' });
    await newProduct(M, M2, { price: 1_000, name: '-2-3 jamais commandé' });
    const secret = await newProduct(O, O1, { price: 9_000, name: 'Plat de O cv12e1' });
    const c = clients;

    ids.m1 = await placed(c[0], orderBody(M1, [{ productId: yassa, quantity: 2 }]));
    await payOrder(c[0], ids.m1);
    await toReady(M, ids.m1);
    assert.equal((await partnerAct(M, ids.m1, { action: 'REMETTRE', code: await codeOf(c[0], ids.m1) })).status, 200);

    ids.m2 = await placed(c[1], orderBody(M1, [{ productId: thieb, quantity: 1 }], { mode: 'RETRAIT', payment: 'ACOMPTE' }));
    await payOrder(c[1], ids.m2);
    await toReady(M, ids.m2);
    const m2done = await partnerAct(M, ids.m2, { action: 'REMETTRE', code: await codeOf(c[1], ids.m2), balanceReceived: true });
    assert.equal(m2done.status, 200, JSON.stringify(m2done.body));

    ids.m3 = await placed(c[2], orderBody(M1, [{ productId: thieb, quantity: 1 }], { mode: 'SUR_PLACE', onsiteLabel: 'Table 7', payment: 'DIFFERE' }));
    await toReady(M, ids.m3);
    assert.equal((await partnerAct(M, ids.m3, { action: 'REMETTRE', balanceReceived: true })).status, 200);

    ids.m4 = await placed(c[3], orderBody(M1, [{ productId: yassa, quantity: 1 }]));
    await payOrder(c[3], ids.m4);
    assert.equal((await partnerAct(M, ids.m4, { action: 'REFUSER', reason: 'Plus de poulet ce soir' })).status, 200);

    ids.m5 = await placed(c[4], orderBody(M1, [{ productId: yassa, quantity: 1 }]));
    await payOrder(c[4], ids.m5);
    assert.equal((await partnerAct(M, ids.m5, { action: 'ACCEPTER' })).status, 200);
    await adminCancel(ids.m5, 'EVENT_VILLAGE');

    ids.m6 = await placed(c[5], orderBody(M2, [{ productId: dibi, quantity: 2 }]));
    await payOrder(c[5], ids.m6);
    assert.equal((await partnerAct(M, ids.m6, { action: 'ACCEPTER' })).status, 200);
    await adminCancel(ids.m6, 'ETABLISSEMENT');

    ids.m7 = await placed(c[6], orderBody(M2, [{ productId: dibi, quantity: 1 }], { mode: 'RETRAIT', payment: 'ACOMPTE' }));
    await payOrder(c[6], ids.m7);
    assert.equal((await partnerAct(M, ids.m7, { action: 'ACCEPTER' })).status, 200);
    const m7cancel = await partnerAct(M, ids.m7, { action: 'ANNULER', reason: 'Fermeture imprévue de la cuisine' });
    assert.equal(m7cancel.status, 200, JSON.stringify(m7cancel.body));

    ids.m8 = await placed(c[7], orderBody(M2, [{ productId: dibi, quantity: 1 }]));

    ids.m9 = await placed(c[8], orderBody(M2, [{ productId: dibi, quantity: 1 }]));
    const m9pay = await startOrderPay(c[8], ids.m9);
    assert.equal(m9pay.status, 201, JSON.stringify(m9pay.body));
    const { error: relErr } = await service.rpc('payment_release', { p_payment_id: m9pay.payment!.id, p_status: 'FAILED', p_reason: 'TEST' });
    assert.equal(relErr, null, relErr?.message);
    await shiftOrder(ids.m9, { hold_expires_at: -1 });
    const { error: expErr } = await service.rpc('order_expire_hold', { p_order_id: ids.m9 });
    assert.equal(expErr, null, expErr?.message);

    ids.m10 = await placed(c[9], orderBody(M1, [{ productId: yassa, quantity: 1 }], { mode: 'LIVRAISON', zoneId: zone, address: ADDRESS, phone: c[9].phone9 }));
    await payOrder(c[9], ids.m10);
    const cancel = await reply(await clientCancelPost(req(`/api/orders/${ids.m10}/cancel`, c[9].accessToken, 'POST', {}), ctx(ids.m10)));
    assert.equal(cancel.status, 200, cancel.text);

    ids.o1 = await placed(c[0], orderBody(O1, [{ productId: secret, quantity: 1 }]));
    await payOrder(c[0], ids.o1);
    for (const id of Object.values(ids)) numbers.push(String((await order(id)).order_number));
});

after(async () => {
    await restore();
    await assertLot12aInvariants('cv12e1-2-gardes');
});

describe('G1 — égalité au franc près sur des données mêlées', () => {
    test('finance, grand livre, remboursements, espèces ; comptes ; établissements ; courbe ; administration', async () => {
        const s = await partnerStats(M);
        const f = s.figures;
        const states = await sql<{ id: string; order_state: string; received: boolean }>(
            `SELECT id::text, order_state::text, received_at IS NOT NULL AS received FROM public.orders WHERE partner_id = $1`, [M.partnerId]);
        console.log(`G1 états : ${JSON.stringify(states.map((r) => [Object.keys(ids).find((k) => ids[k] === r.id), r.order_state, r.received]))}`);
        console.log(`G1 chiffres : ${JSON.stringify(f)}`);
        // Comptes (à la main) : reçues m1-m7 et m10 ; m8 et m9 jamais reçues
        assert.deepEqual([f.orders, f.handed], [8, 3]);
        const o = s.detail.outcomes;
        assert.deepEqual([o.handed, o.refused, o.cancelled_client, o.cancelled_partner, o.cancelled_ev, o.ongoing], [3, 1, 1, 1, 2, 0]);
        assert.deepEqual([s.detail.payments.online, s.detail.payments.deposit, s.detail.payments.handover], [5, 2, 1]);
        // Finance (écran Finances) : partenaire neuve, tout est dans la période
        const fin = await reply(await financeGet(req('/api/partner/finance', M.accessToken)));
        assert.equal(fin.status, 200, fin.text);
        const fo = ((fin.body.finance as Row).breakdown as Row).orders as Row;
        assert.deepEqual([n(f.online_sales), n(f.taken_back), n(f.online_net)], [n(fo.grossRevenue), n(fo.refunded), n(fo.netRevenue)], 'finance');
        // Grand livre
        const led = await sql<{ sales: string; back: string }>(
            `SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0)::text AS sales,
                    COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0)::text AS back
               FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
              WHERE l.partner_id = $1 AND l.account_kind = 'ORGANISATEUR' AND p.payment_target::text = 'ORDER'`, [M.partnerId]);
        assert.deepEqual([n(f.online_sales), n(f.taken_back)], [n(led[0].sales), n(led[0].back)], 'grand livre');
        // Remboursements : 5 (m4, m5, m6, m7, m10), part reprise = grand livre ici (ni paiement bloqué, ni créance)
        const rf = await sql<{ c: string; amount: string; facial: string }>(
            `SELECT count(*)::text AS c, COALESCE(sum(r.amount), 0)::text AS amount, COALESCE(sum(r.facial_part), 0)::text AS facial
               FROM public.refunds r JOIN public.payments p ON p.id = r.payment_id WHERE p.partner_id = $1 AND p.payment_target::text = 'ORDER'`, [M.partnerId]);
        assert.deepEqual([f.refunds, n(f.refunded), n(f.refunded_taken_back)], [5, n(rf[0].amount), n(rf[0].facial)], 'remboursements');
        assert.equal(n(rf[0].c), 5);
        assert.equal(n(f.refunded_taken_back), n(f.taken_back), 'part reprise = grand livre');
        // P1 : m5 rien repris, m6 la part faciale ; m7 l'acompte seul
        const facial = await sql<{ k: string; facial: string; amount: string }>(
            `SELECT p.order_id::text AS k, sum(r.facial_part)::text AS facial, sum(r.amount)::text AS amount FROM public.refunds r JOIN public.payments p ON p.id = r.payment_id
              WHERE p.order_id = ANY($1::uuid[]) GROUP BY p.order_id`, [[ids.m5, ids.m6, ids.m7]]);
        const byId = new Map(facial.map((r) => [r.k, r]));
        assert.equal(n(byId.get(ids.m5)!.facial), 0, 'm5 : à la charge d’Event Village');
        assert.equal(n(byId.get(ids.m6)!.facial), 5_000, 'm6 : à la charge de l’établissement (2 × 2 500)');
        const m7sale = await sql<{ s: string }>(
            `SELECT COALESCE(sum(l.amount), 0)::text AS s FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
              WHERE p.order_id = $1 AND l.entry_type = 'VENTE'`, [ids.m7]);
        assert.equal(n(byId.get(ids.m7)!.facial), n(m7sale[0].s), 'm7 : l’acompte vendu est repris en entier');
        assert.ok(n(m7sale[0].s) > 0 && n(m7sale[0].s) < 2_500, `m7 : remboursement partiel, l’acompte seul (${m7sale[0].s})`);
        // Espèces : solde de m2 et m3, relus sur les commandes
        const cash = await sql<{ s: string }>(`SELECT COALESCE(sum(onsite_amount), 0)::text AS s FROM public.orders WHERE partner_id = $1 AND order_state = 'REMISE'`, [M.partnerId]);
        assert.equal(n(f.cash), n(cash[0].s));
        assert.ok(n(f.cash) > 5_000, 'm3 (5 000) et le solde de m2');
        // Somme des établissements = partenaire
        const a = await partnerStats(M, `periode=30j&etablissement=${M1}`);
        const b = await partnerStats(M, `periode=30j&etablissement=${M2}`);
        assert.deepEqual(pick(a.figures).map((v, i) => v + pick(b.figures)[i]), pick(f), 'M1 + M2 = M');
        assert.deepEqual([a.figures.orders, b.figures.orders], [6, 2]);
        // Courbe = totaux
        const sum = (k: 'orders' | 'handed' | 'online_net' | 'cash') => s.detail.series.reduce((acc, p) => acc + n(p[k]), 0);
        assert.deepEqual([sum('orders'), sum('handed'), sum('online_net'), sum('cash')], [f.orders, f.handed, n(f.online_net), n(f.cash)]);
        // Administration filtrée : mêmes chiffres
        assert.deepEqual((await adminStats(adminPay, `periode=30j&partenaire=${M.partnerId}`)).figures, f);
        assert.deepEqual((await adminStats(adminPay, `periode=30j&etablissement=${M2}`)).figures, b.figures);
        // Rien de O chez M
        assert.ok(!JSON.stringify(s).includes('Plat de O cv12e1'));
    });

    test('G1b — reprise en partie en créance (correctifs du lot, T1b) : statistiques = Finances = grand livre + créance', async () => {
        const Q = await newPartner('cv12e1-g1b');
        const shopQ = await newShop(Q, {});
        const pA = await newProduct(Q, shopQ, { price: 4_000, name: 'Thiou cv12e1 g1b' });
        const pB = await newProduct(Q, shopQ, { price: 3_000, name: 'Dibi cv12e1 g1b' });
        const ca = await newBuyer('cv12e1-g1b-a');
        const cb = await newBuyer('cv12e1-g1b-b');
        const balance = async (): Promise<number> => n((await sql<{ s: string }>(
            `SELECT COALESCE(sum(amount), 0)::text AS s FROM public.finance_ledger WHERE owner_id = $1 AND account_kind = 'ORGANISATEUR'`, [Q.userId]))[0].s);
        let idA = '';
        await withSettings({ 'finance.payout_hold_enabled': false, 'finance.withdrawal_min_amount': 100 }, async () => {
            idA = await placed(ca, orderBody(shopQ, [{ productId: pA, quantity: 1 }]));
            await payOrder(ca, idA);
            const available = await balance();
            assert.equal(available, 4_000, 'précondition : vente de 4 000 créditée et disponible');
            const { data: w, error: wErr } = await service.rpc('withdrawal_request', {
                p: { user_id: Q.userId, account_kind: 'ORGANISATEUR', gross_amount: available, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: Q.phone9, client_key: randomUUID() },
            });
            assert.equal(wErr, null, `withdrawal_request : ${wErr?.message}`);
            assert.equal((w as Row | null)?.ok, true, `retrait de tout le disponible : ${JSON.stringify(w)}`);
            const sent = await CashoutService.send(String((w as Row).cashout_id));
            assert.equal(sent.status, 'CONFIRME', `retrait versé : ${JSON.stringify(sent)}`);
            assert.equal(await balance(), 0, 'précondition : solde à 0 après le retrait');
            // Nouvelle vente de 3 000, disponible tout de suite : le solde ne couvrira qu'une partie de la reprise
            const idB = await placed(cb, orderBody(shopQ, [{ productId: pB, quantity: 1 }]));
            await payOrder(cb, idB);
            assert.equal(await balance(), 3_000, 'précondition : solde de 3 000');
        });
        const refused = await partnerAct(Q, idA, { action: 'REFUSER', reason: 'Plus de thiou ce soir' });
        assert.equal(refused.status, 200, JSON.stringify(refused.body));
        const debts = await sql<{ amount: string }>(`SELECT amount::text FROM public.finance_debts WHERE owner_id = $1 AND source_key LIKE 'REMB-%-CREANCE'`, [Q.userId]);
        const led = await sql<{ sales: string; back: string }>(
            `SELECT COALESCE(sum(l.amount) FILTER (WHERE l.entry_type = 'VENTE'), 0)::text AS sales,
                    COALESCE(-sum(l.amount) FILTER (WHERE l.entry_type = 'REMBOURSEMENT'), 0)::text AS back
               FROM public.finance_ledger l JOIN public.payments p ON p.id = l.payment_id
              WHERE l.partner_id = $1 AND l.account_kind = 'ORGANISATEUR' AND p.payment_target::text = 'ORDER'`, [Q.partnerId]);
        const s = await partnerStats(Q);
        const f = s.figures;
        const fin = await reply(await financeGet(req('/api/partner/finance', Q.accessToken)));
        assert.equal(fin.status, 200, fin.text);
        const fo = ((fin.body.finance as Row).breakdown as Row).orders as Row;
        console.log(`G1b faits : ${JSON.stringify({ debts, ledger: led[0], figures: f, finance_orders: fo, finance_refunded_debt: (fin.body.finance as Row).refundedDebt })}`);
        // Précondition : 3 000 repris au grand livre, 1 000 en créance (à la main : 4 000 − solde de 3 000)
        assert.deepEqual(debts.map((d) => n(d.amount)), [1_000], 'une créance de 1 000');
        assert.deepEqual([n(led[0].sales), n(led[0].back)], [7_000, 3_000], 'grand livre : 7 000 vendus, 3 000 repris');
        // Statistiques : repris = grand livre + créance ; ventes nettes en tiennent compte
        assert.deepEqual([n(f.online_sales), n(f.taken_back), n(f.taken_back_debt), n(f.online_net), n(f.refunded_taken_back)],
            [7_000, 4_000, 1_000, 3_000, 4_000]);
        assert.equal(n(f.taken_back), n(led[0].back) + n(debts[0].amount), 'repris = grand livre + créance');
        // Finances = statistiques, au franc près
        assert.deepEqual([n(fo.grossRevenue), n(fo.refunded), n(fo.netRevenue)], [n(f.online_sales), n(f.taken_back), n(f.online_net)], 'Finances = statistiques');
        assert.equal(n((fin.body.finance as Row).refundedDebt), 1_000, 'Finances : part en créance');
        // Courbe = totaux ; administration filtrée = partenaire
        assert.equal(s.detail.series.reduce((acc, p) => acc + n(p.online_net), 0), n(f.online_net), 'courbe = ventes nettes');
        assert.deepEqual((await adminStats(adminPay, `periode=30j&partenaire=${Q.partnerId}`)).figures, f);
    });
});

describe('G2 — à cheval sur minuit et sur la fin d’une période', () => {
    test('veille + jour = les deux jours, pour chaque total (commande reçue la veille, remise le jour)', async () => {
        const d0 = today();
        const d1 = dayShift(d0, -1);
        await setTimes(ids.m1, { received_at: `${d1}T23:59:30+00:00` });
        await setTimes(ids.m3, { received_at: `${d1}T23:59:59+00:00`, handed_over_at: `${d1}T23:59:59.999+00:00` });
        const y = await partnerStats(M, `periode=dates&du=${d1}&au=${d1}`);
        const t = await partnerStats(M, `periode=dates&du=${d0}&au=${d0}`);
        const both = await partnerStats(M, `periode=dates&du=${d1}&au=${d0}`);
        console.log(`G2 veille ${JSON.stringify(y.figures)} jour ${JSON.stringify(t.figures)} deux ${JSON.stringify(both.figures)}`);
        assert.deepEqual(pick(y.figures).map((v, i) => v + pick(t.figures)[i]), pick(both.figures));
        assert.deepEqual([y.figures.orders, y.figures.handed, n(y.figures.cash)], [2, 2, 5_000], 'm1 et m3 reçues la veille ; espèces de m3 la veille');
        assert.equal(y.detail.series.find((p) => p.start.endsWith('T23:00'))?.orders, 2);
        // Fin de période : « 30 jours » = les deux derniers jours (toutes les commandes de M y sont) + les 28 jours d'avant
        const before = await partnerStats(M, `periode=dates&du=${dayShift(d0, -29)}&au=${dayShift(d0, -2)}`);
        const month = await partnerStats(M);
        assert.deepEqual(pick(month.figures), pick(both.figures).map((v, i) => v + pick(before.figures)[i]));
        assert.equal(before.figures.orders, 0);
    });
});

describe('G3 — accès', () => {
    test('établissement d’autrui, paramètres à la main, livreur, client, anonyme, administration sans droit, comptes suspendus, REST', async () => {
        const foreign = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?etablissement=${O1}`, M.accessToken)));
        assert.deepEqual([foreign.status, foreign.body.code], [404, 'VENUE_NOT_FOUND']);
        const upper = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?etablissement=${O1.toUpperCase()}`, M.accessToken)));
        assert.equal(upper.status, 404, 'identifiant en majuscules');
        const foreignFirst = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?etablissement=${O1}&etablissement=${M1}`, M.accessToken)));
        assert.equal(foreignFirst.status, 404, 'deux paramètres, l’étranger d’abord');
        const ownFirst = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?etablissement=${M1}&etablissement=${O1}`, M.accessToken)));
        assert.equal(ownFirst.status, 200);
        assert.equal(((ownFirst.body.stats as OrderStats).scope.venue_id), M1, 'seul le premier établissement compte');
        assert.ok(!ownFirst.text.includes('Plat de O cv12e1'));
        const list = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?etablissement=${M1},${O1}`, M.accessToken)));
        assert.equal(list.status, 404, 'liste séparée par des virgules');
        // Partenaire et acteur passés à la main : ignorés (la session décide)
        const forged = await partnerStats(M, `periode=30j&partenaire=${O.partnerId}&actor_id=${O.userId}`);
        assert.equal(forged.scope.partner_name, (await partnerStats(M)).scope.partner_name);
        assert.ok(!JSON.stringify(forged).includes('Plat de O cv12e1'));
        // Export : mêmes refus
        assert.equal((await partnerExportGet(req(`/api/partner/orders/stats/export?etablissement=${O1}`, M.accessToken))).status, 404);
        // Livreur, client, anonyme ; une partenaire sur l'administration
        for (const who of [courier, clients[0]]) {
            assert.equal((await partnerStatsGet(req('/api/partner/orders/stats', who.accessToken))).status, 403);
            assert.equal((await partnerExportGet(req('/api/partner/orders/stats/export', who.accessToken))).status, 403);
            assert.ok([401, 403].includes((await adminStatsGet(req('/api/admin/orders/stats', who.accessToken))).status));
            assert.ok([401, 403].includes((await adminExportGet(req('/api/admin/orders/stats/export', who.accessToken))).status));
        }
        assert.equal((await partnerStatsGet(req('/api/partner/orders/stats', null))).status, 401);
        assert.equal((await adminExportGet(req('/api/admin/orders/stats/export', null))).status, 401);
        assert.ok([401, 403].includes((await adminStatsGet(req(`/api/admin/orders/stats?partenaire=${O.partnerId}`, M.accessToken))).status));
        // Administration sans payments.read : route et base
        assert.equal((await adminStatsGet(req('/api/admin/orders/stats', adminNoPay.accessToken))).status, 403);
        assert.equal((await adminExportGet(req(`/api/admin/orders/stats/export?partenaire=${M.partnerId}`, adminNoPay.accessToken))).status, 403);
        for (const actor of [adminNoPay.userId, adminRefunds.userId, courier.userId, clients[0].userId, M.userId, null, 'pas-un-uuid']) {
            const { data } = await service.rpc('order_stats_admin', { p: { actor_id: actor, period: '30J' } });
            assert.equal((data as Row).code, 'FORBIDDEN', `order_stats_admin pour ${actor}`);
        }
        for (const actor of [courier.userId, clients[0].userId, adminPay.userId, null, 'pas-un-uuid']) {
            const { data } = await service.rpc('order_stats_partner', { p: { actor_id: actor, period: '30J' } });
            assert.equal((data as Row).code, 'FORBIDDEN', `order_stats_partner pour ${actor}`);
        }
        // Comptes suspendus (dans une transaction annulée : rien ne reste)
        const suspended = await writeLocal(async (c) => {
            await c.query('BEGIN');
            try {
                await c.query(`UPDATE public.users SET status = 'SUSPENDU' WHERE id = ANY($1::uuid[])`, [[adminPay.userId, M.userId]]);
                const a = (await c.query<{ r: Row }>('SELECT public.order_stats_admin($1::jsonb) AS r', [{ actor_id: adminPay.userId, period: '30J' }])).rows[0].r;
                const p = (await c.query<{ r: Row }>('SELECT public.order_stats_partner($1::jsonb) AS r', [{ actor_id: M.userId, period: '30J' }])).rows[0].r;
                return [a.code, p.code];
            } finally {
                await c.query('ROLLBACK');
            }
        });
        assert.deepEqual(suspended, ['FORBIDDEN', 'FORBIDDEN']);
        // REST directe : fonctions fermées aux rôles de l'API
        for (const token of [M.accessToken, adminPay.accessToken]) {
            const { error: e1 } = await userClient(token).rpc('order_stats_partner', { p: { actor_id: M.userId } });
            const { error: e2 } = await userClient(token).rpc('order_stats_admin', { p: { actor_id: adminPay.userId } });
            const { error: e3 } = await userClient(token).rpc('order_stats_figures', { p_partner: M.partnerId, p_venue: null, p_from: '2020-01-01', p_to: '2030-01-01' });
            assert.ok(e1 && e2 && e3, 'appel REST refusé');
        }
        // L'administration filtrée sur un établissement n'invente pas de partenaire
        const mixed = await reply(await adminStatsGet(req(`/api/admin/orders/stats?partenaire=${O.partnerId}&etablissement=${M1}`, adminPay.accessToken)));
        assert.deepEqual([mixed.status, mixed.body.code], [404, 'VENUE_NOT_FOUND']);
    });
});

describe('G4 — vie privée', () => {
    test('aucun nom, numéro, courriel, adresse, numéro de commande ni identifiant de client, dans aucune réponse ni aucun relevé', async () => {
        const texts: string[] = [];
        texts.push(JSON.stringify(await partnerStats(M)));
        texts.push(JSON.stringify(await adminStats(adminPay, `periode=30j&partenaire=${M.partnerId}`)));
        texts.push(JSON.stringify(await adminStats(adminPay, 'periode=30j')));
        texts.push(sheetsText(Buffer.from(await (await partnerExportGet(req('/api/partner/orders/stats/export?periode=30j', M.accessToken))).arrayBuffer())));
        texts.push(sheetsText(Buffer.from(await (await adminExportGet(req('/api/admin/orders/stats/export?periode=30j', adminPay.accessToken))).arrayBuffer())));
        for (const text of texts) {
            for (const c of clients) {
                for (const v of [c.firstName, c.lastName, c.email, c.phone9, c.phoneE164, c.userId]) assert.ok(!text.includes(v), `donnée de client « ${v} »`);
            }
            for (const v of [ADDRESS, 'Table 7', ...numbers, ...Object.values(ids)]) assert.ok(!text.includes(v), `« ${v} » servi`);
            assert.ok(!text.includes('Diatta'), 'nom de famille du livreur');
        }
    });
});

describe('G5 — relevé : noms piégés', () => {
    test('formules, balises et caractères de contrôle : texte en ligne, jamais une formule ; montants = réponse de la route', async () => {
        const res = await partnerExportGet(req('/api/partner/orders/stats/export?periode=30j', M.accessToken));
        assert.equal(res.status, 200);
        const xml = sheetsText(Buffer.from(await res.arrayBuffer()));
        assert.doesNotMatch(xml, /<f[ >]/, 'aucune formule écrite');
        assert.doesNotMatch(xml, /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/, 'aucun caractère de contrôle');
        assert.ok(!xml.includes('<b>'), 'balise échappée');
        for (const t of ['=1+2 Yassa &lt;b&gt;&amp;amp;&lt;/b&gt;', '+SUM(A1) Thiéb &quot;cv&quot;', '-2-3 jamais commandé']) {
            assert.ok(xml.includes(`<t xml:space="preserve">${t}</t>`), `« ${t} » écrit comme texte`);
        }
        // Montants du résumé = réponse de la route (lignes Ventes en ligne, Repris, Nettes, Espèces)
        const s = await partnerStats(M);
        for (const v of [s.figures.online_sales, s.figures.taken_back, s.figures.online_net, s.figures.cash, s.figures.refunded]) {
            assert.ok(xml.includes(`<v>${n(v)}</v>`), `montant ${v} dans le relevé`);
        }
        // Administration filtrée sur M : nom d'établissement « =HYPERLINK(…) » (feuilles Plats et Établissements) en texte
        const adm = await adminExportGet(req(`/api/admin/orders/stats/export?periode=30j&partenaire=${M.partnerId}`, adminPay.accessToken));
        assert.equal(adm.status, 200);
        const admXml = sheetsText(Buffer.from(await adm.arrayBuffer()));
        assert.doesNotMatch(admXml, /<f[ >]/);
        assert.doesNotMatch(admXml, /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
        assert.ok(admXml.includes('t="inlineStr"><is><t xml:space="preserve">=HYPERLINK(&quot;http://x.invalid&quot;;&quot;cv12e1&quot;)</t>'), 'nom d’établissement écrit comme texte');
        // Toute la plateforme : le relevé s'ouvre aussi, sans formule
        const all = await adminExportGet(req('/api/admin/orders/stats/export?periode=30j', adminPay.accessToken));
        assert.equal(all.status, 200);
        assert.doesNotMatch(sheetsText(Buffer.from(await all.arrayBuffer())), /<f[ >]/);
    });
});

describe('G6 — paramètres absurdes et charge', () => {
    test('jamais une erreur 500 ; 366 jours de toute la plateforme servis', async () => {
        const odd = [
            'periode=dates&du=0001-01-01&au=0001-12-31', 'periode=dates&du=9999-12-31&au=9999-12-31', 'periode=dates&du=2026-13-01&au=2026-13-02',
            'periode=dates&du=2026-02-30&au=2026-03-01', 'periode=dates&du=&au=', 'periode=dates', 'periode=DATES&du=2026-01-01&au=2026-01-02',
            `periode=${encodeURIComponent("7j'; DROP TABLE orders;--")}`, `periode=${'x'.repeat(5000)}`, `etablissement=${'a'.repeat(5000)}`,
            `etablissement=${encodeURIComponent("' OR 1=1 --")}`, 'periode=dates&du=2026-01-01T00:00:00&au=2026-01-02', 'periode=aujourdhui&periode=dates',
            `periode=dates&du=${dayShift(today(), -365)}&au=${dayShift(today(), 400)}`,
        ];
        const seen: Array<[string, number, unknown]> = [];
        for (const qs of odd) {
            const r = await reply(await partnerStatsGet(req(`/api/partner/orders/stats?${qs}`, M.accessToken)));
            const a = await reply(await adminStatsGet(req(`/api/admin/orders/stats?${qs}`, adminPay.accessToken)));
            seen.push([qs.slice(0, 60), r.status, r.body.code], [qs.slice(0, 60), a.status, a.body.code]);
            assert.ok(r.status < 500 && a.status < 500, `${qs.slice(0, 80)} : ${r.status} / ${a.status} ${r.text.slice(0, 200)}`);
        }
        console.log(`G6 réponses : ${JSON.stringify(seen)}`);
        const t0 = Date.now();
        const year = await adminExportGet(req(`/api/admin/orders/stats/export?periode=dates&du=${dayShift(today(), -365)}&au=${today()}`, adminPay.accessToken));
        assert.equal(year.status, 200);
        await year.arrayBuffer();
        console.log(`G6 relevé plateforme 366 jours : ${Date.now() - t0} ms`);
    });
});

describe('G7 — fonctions', () => {
    test('SECURITY DEFINER, search_path fixé, propriétaire ; publiques au seul rôle de service ; private à personne ; lecture seule', async () => {
        const rows = await sql<{ name: string; nsp: string; definer: boolean; config: string | null; owner: string; volatile: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean }>(
            `SELECT p.oid::regprocedure::text AS name, ns.nspname AS nsp, p.prosecdef AS definer, array_to_string(p.proconfig, ' ') AS config,
                    pg_get_userbyid(p.proowner) AS owner, p.provolatile::text AS volatile,
                    has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                    has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                    EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) x WHERE x.grantee = 0) AS pub
               FROM pg_proc p JOIN pg_namespace ns ON ns.oid = p.pronamespace
              WHERE ns.nspname IN ('public', 'private') AND p.proname LIKE 'order\\_stats\\_%' ORDER BY 1`);
        console.log(`G7 fonctions : ${JSON.stringify(rows)}`);
        assert.equal(rows.length, 8);
        for (const r of rows) {
            assert.ok((r.config ?? '').includes('search_path=public'), `${r.name} : search_path`);
            assert.ok(['s', 'i'].includes(r.volatile), `${r.name} : STABLE ou IMMUTABLE (lecture seule)`);
            assert.deepEqual([r.name, r.anon, r.auth, r.pub], [r.name, false, false, false]);
            if (r.nsp === 'public') {
                assert.deepEqual([r.name, r.definer, r.svc], [r.name, true, true]);
            } else {
                assert.equal(r.svc, false, `${r.name} : private à personne, pas même au rôle de service`);
            }
        }
        const usage = await sql<{ anon: boolean; auth: boolean }>(
            `SELECT has_schema_privilege('anon', 'private', 'USAGE') AS anon, has_schema_privilege('authenticated', 'private', 'USAGE') AS auth`);
        assert.deepEqual([usage[0].anon, usage[0].auth], [false, false], 'schéma private fermé');
        // Lecture seule : les appels (écran, relevé, partenaire, administration) ne changent aucune ligne d'argent de M
        const money = async () => (await sql<{ s: string }>(
            `SELECT (SELECT count(*) FROM public.finance_ledger WHERE partner_id = $1) || '/' || (SELECT count(*) FROM public.payments WHERE partner_id = $1)
                    || '/' || (SELECT count(*) FROM public.refunds r JOIN public.payments p ON p.id = r.payment_id WHERE p.partner_id = $1)
                    || '/' || (SELECT count(*) FROM public.cashouts c JOIN public.payments p ON p.id = c.payment_id WHERE p.partner_id = $1) AS s`, [M.partnerId]))[0].s;
        const before = await money();
        await partnerStats(M);
        await (await partnerExportGet(req('/api/partner/orders/stats/export?periode=30j', M.accessToken))).arrayBuffer();
        await adminStats(adminPay, `periode=30j&partenaire=${M.partnerId}`);
        await (await adminExportGet(req(`/api/admin/orders/stats/export?periode=30j&partenaire=${M.partnerId}`, adminPay.accessToken))).arrayBuffer();
        assert.equal(await money(), before);
    });
});
