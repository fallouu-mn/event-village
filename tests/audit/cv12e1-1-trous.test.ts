/**
 * Contre-vérification du lot 12e-1 (statistiques des commandes) — TROUS : chaque test est ROUGE tant que le trou existe
 * (base LOCALE, faux SamirPay, faux SMS ; jamais le projet distant).
 *
 *  T1a  Paiement de commande arrivé après le délai (ou en double) : il n'est jamais une vente (statut REFUND_PENDING, aucune
 *       écriture VENTE, fin_payment_sale_credit ne crédite qu'un SUCCESS), mais refund_request_withheld écrit un
 *       remboursement dont facial_part = montant − frais (20261111000005_lot9quater_argent.sql) ; fin_refund_apply ne
 *       débite rien (pas de VENTE). order_stats_figures additionne refunds.facial_part sans regarder le grand livre
 *       (20270105000001:182-188) : « dont repris sur les ventes de l'établissement » annonce une reprise qui n'existe pas,
 *       pour une commande que l'établissement n'a jamais reçue.
 *  T1b  Remboursement après un retrait : fin_ledger_debit ne débite que le solde (20261101000004, LEAST(montant, solde)),
 *       le reste part en créance (finance_debts) ; les statistiques annoncent toute la part faciale « reprise sur les
 *       ventes » alors que le grand livre n'en a repris qu'une partie, et les « ventes en ligne nettes » ne disent rien de
 *       la créance.
 *  T3   Aucune limite de débit sur les quatre routes : un relevé de 366 jours se redemande sans fin (25 fois ici).
 *  T4   Même période, deux écrans reliés par le lot (lien de /partner/stats vers /partner/orders/stats) : « Statistiques
 *       de ventes » compte la commande non payée et ne voit pas la commande remise ; « Statistiques des commandes » non.
 *
 * Chaque test écrit les faits relus en base (console.log) avant l'assertion rouge : sortie brute citée au rapport.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { assertLot12aInvariants } from '../helpers/lot12a-invariants';
import { GET as statsExportGet } from '../../app/api/partner/orders/stats/export/route';
import { GET as financeGet } from '../../app/api/partner/finance/route';
import { GET as oldStatsGet } from '../../app/api/partner/stats/route';
import { CashoutService } from '../../lib/payments/cashout.service';
import { deliverWebhook, fakePay, paymentById, providerSays, setFakeMode } from '../parcours/paiement-helpers';
import { withSettings } from '../parcours/finance-helpers';
import {
    codeOf, ledgerOfPayment, n, newBuyer, newPartner, newProduct, newShop, openOrdersService, order, orderBody, partnerAct, payOrder,
    placed, refundsOfOrder, service, shiftOrder, startOrderPay, toReady, type Row, type TestPartner,
} from '../parcours/l12a-helpers';
import { dayShift, partnerStats, reply, req, sql, today } from './cv12e1-aides';

let restore: () => Promise<void>;
let P1: TestPartner;
let shop1: string;

async function ledgerTotal(ownerId: string): Promise<number> {
    const rows = await sql<{ s: string }>(`SELECT COALESCE(sum(amount), 0)::text AS s FROM public.finance_ledger WHERE owner_id = $1 AND account_kind = 'ORGANISATEUR'`, [ownerId]);
    return Number(rows[0].s);
}

before(async () => {
    restore = await openOrdersService();
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
    P1 = await newPartner('cv12e1-trous');
    shop1 = await newShop(P1, {});
});

after(async () => {
    setFakeMode('cashoutMode', 'success');
    await restore();
    await assertLot12aInvariants('cv12e1-1-trous');
});

describe('T1 — part « reprise sur les ventes » des remboursements ≠ grand livre', () => {
    test('T1a — paiement arrivé après le délai : remboursé sans avoir été une vente ; les statistiques annoncent une reprise sur les ventes', async () => {
        const p = await newProduct(P1, shop1, { price: 4_000, name: 'Mafé cv12e1' });
        const client = await newBuyer('cv12e1-t1a');
        const id = await placed(client, orderBody(shop1, [{ productId: p, quantity: 1 }]));
        const started = await startOrderPay(client, id);
        assert.equal(started.status, 201, JSON.stringify(started.body));
        await shiftOrder(id, { hold_expires_at: -1 });
        const { error } = await service.rpc('order_expire_hold', { p_order_id: id });
        assert.equal(error, null, `order_expire_hold : ${error?.message}`);
        assert.equal((await order(id)).order_state, 'EXPIREE', 'précondition : commande non payée à temps');
        providerSays(started.payment!, 'SUCCESS');
        const hook = await deliverWebhook(started.payment!);
        assert.equal(hook.status, 200, `webhook : HTTP ${hook.status}`);
        const pay = await paymentById(started.payment!.id);
        const refunds = await refundsOfOrder(id);
        const ledger = await ledgerOfPayment(pay.id);
        const s = await partnerStats(P1);
        const facts = {
            payment: { status: pay.status, amount: n(pay.amount) },
            refunds: refunds.map((r) => ({ amount: n(r.amount), facial_part: n(r.facial_part), service_part: n(r.service_part) })),
            ledger_of_payment: ledger,
            figures: s.figures,
        };
        console.log(`T1a faits : ${JSON.stringify(facts)}`);
        assert.ok(['REFUND_PENDING', 'REFUNDED'].includes(String(pay.status)), 'précondition : paiement trop tard, remboursé');
        assert.equal(ledger, 0, 'précondition : aucune écriture au grand livre pour ce paiement (jamais une vente)');
        assert.equal(s.figures.orders, 0, 'précondition : aucune commande reçue par l’établissement');
        assert.equal(n(s.figures.refunded_taken_back), n(s.figures.taken_back),
            `« dont repris sur les ventes de l’établissement » (${s.figures.refunded_taken_back}) ≠ « Repris sur les ventes » du grand livre (${s.figures.taken_back}) : `
            + 'une reprise annoncée sur une commande jamais reçue, que rien n’a reprise');
    });

    test('T1b — remboursement après un retrait : la reprise part en créance ; les statistiques annoncent la part entière reprise sur les ventes', async () => {
        const P2 = await newPartner('cv12e1-creance');
        const shop2 = await newShop(P2, {});
        const p = await newProduct(P2, shop2, { price: 4_000, name: 'Thiou cv12e1' });
        const client = await newBuyer('cv12e1-t1b');
        let id = '';
        await withSettings({ 'finance.payout_hold_enabled': false, 'finance.withdrawal_min_amount': 100 }, async () => {
            id = await placed(client, orderBody(shop2, [{ productId: p, quantity: 1 }]));
            await payOrder(client, id);
            const available = await ledgerTotal(P2.userId);
            assert.ok(available > 0 && Number.isInteger(available), `précondition : vente créditée et disponible (${available})`);
            const { data: w, error: wErr } = await service.rpc('withdrawal_request', {
                p: { user_id: P2.userId, account_kind: 'ORGANISATEUR', gross_amount: available, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: P2.phone9, client_key: randomUUID() },
            });
            assert.equal(wErr, null, `withdrawal_request : ${wErr?.message}`);
            assert.equal((w as Row | null)?.ok, true, `retrait de tout le disponible : ${JSON.stringify(w)}`);
            const sent = await CashoutService.send(String((w as Row).cashout_id));
            assert.equal(sent.status, 'CONFIRME', `retrait versé : ${JSON.stringify(sent)}`);
            assert.equal(await ledgerTotal(P2.userId), 0, 'précondition : solde du compte de la partenaire = 0');
        });
        const refused = await partnerAct(P2, id, { action: 'REFUSER', reason: 'Plus de thiou ce soir' });
        assert.equal(refused.status, 200, JSON.stringify(refused.body));
        const refunds = await refundsOfOrder(id);
        const debts = await sql<{ amount: string; source_key: string }>(
            `SELECT amount::text, source_key FROM public.finance_debts WHERE owner_id = $1 AND source_key LIKE 'REMB-%-CREANCE'`, [P2.userId]);
        const s = await partnerStats(P2);
        const fin = await reply(await financeGet(req('/api/partner/finance', P2.accessToken)));
        const finOrders = ((fin.body.finance as Row | undefined)?.breakdown as Row | undefined)?.orders;
        console.log(`T1b faits : ${JSON.stringify({ refunds: refunds.map((r) => ({ amount: n(r.amount), facial_part: n(r.facial_part) })), debts, figures: s.figures, finance_orders: finOrders })}`);
        assert.ok(debts.length === 1 && n(debts[0].amount) > 0, 'précondition : la part de l’établissement est partie en créance');
        assert.equal(n(s.figures.refunded_taken_back), n(s.figures.taken_back),
            `« dont repris sur les ventes de l’établissement » (${s.figures.refunded_taken_back}) ≠ « Repris sur les ventes » (${s.figures.taken_back}) ; `
            + `créance de ${debts[0]?.amount} F invisible, « Ventes en ligne nettes » = ${s.figures.online_net}`);
    });
});

describe('T3 — charge', () => {
    test('T3 — relevé de 366 jours demandé 25 fois de suite par la même partenaire : jamais freiné', async () => {
        const qs = `periode=dates&du=${dayShift(today(), -365)}&au=${today()}`;
        const statuses: number[] = [];
        const t0 = Date.now();
        for (let i = 0; i < 25; i += 1) {
            const res = await statsExportGet(req(`/api/partner/orders/stats/export?${qs}`, P1.accessToken));
            statuses.push(res.status);
            await res.arrayBuffer();
        }
        console.log(`T3 faits : ${JSON.stringify({ statuses, ms: Date.now() - t0 })}`);
        assert.ok(statuses.includes(429), `aucune limite de débit : ${statuses.length} relevés de 366 jours servis (${[...new Set(statuses)].join(', ')})`);
    });
});

describe('T4 — deux écrans reliés, deux comptes', () => {
    test('T4 — « Statistiques de ventes » (/api/partner/stats) et « Statistiques des commandes » sur la même journée', async () => {
        const P4 = await newPartner('cv12e1-ecrans');
        const shop4 = await newShop(P4, {});
        const p = await newProduct(P4, shop4, { price: 2_000, name: 'Fataya cv12e1' });
        const paid = await newBuyer('cv12e1-t4a');
        const unpaid = await newBuyer('cv12e1-t4b');
        const id1 = await placed(paid, orderBody(shop4, [{ productId: p, quantity: 1 }]));
        await payOrder(paid, id1);
        await toReady(P4, id1);
        assert.equal((await partnerAct(P4, id1, { action: 'REMETTRE', code: await codeOf(paid, id1) })).status, 200);
        await placed(unpaid, orderBody(shop4, [{ productId: p, quantity: 1 }]));
        const s = await partnerStats(P4, 'periode=aujourdhui');
        const from = `${today()}T00:00:00.000Z`;
        const to = `${today()}T23:59:59.999Z`;
        const old = await reply(await oldStatsGet(req(`/api/partner/stats?${new URLSearchParams({ from, to })}`, P4.accessToken)));
        assert.equal(old.status, 200, old.text);
        const o = (old.body.stats as Row).orders as Row;
        const rows = await sql<{ order_state: string; order_status: string }>(`SELECT order_state::text, order_status::text FROM public.orders WHERE partner_id = $1 ORDER BY created_at`, [P4.partnerId]);
        console.log(`T4 faits : ${JSON.stringify({ old_orders: o, new_figures: { orders: s.figures.orders, handed: s.figures.handed, basket: s.figures.basket }, rows })}`);
        assert.deepEqual([n(o.total), n(o.completed)], [s.figures.orders, s.figures.handed],
            '« Statistiques de ventes » : [commandes, terminées] ≠ « Statistiques des commandes » : [reçues, remises] sur la même journée');
    });
});
