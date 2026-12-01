/**
 * Contre-vérification du lot 13c-1 (parrainage des prestataires) — GARDE-FOUS : chaque test doit être vert ; un rouge
 * serait un trou nouveau. Montants recalculés par public.fin_round_2 (dbRound) à partir du revenu net réel du paiement.
 *
 * G1 Q8 chiffrée : une prestataire invitée (relation CLIENT_TO_PRESTATAIRE 7/2) achète un billet de 10 000 F chez une autre
 *    organisatrice invitée (7/2) : côté acheteur 7 % et 2 % (taux de SA relation, au lieu de 5 % pour une cliente),
 *    côté vendeur 7 % et 2 % ; les deux parrains devenus Ambassadeurs APRÈS les relations : rien ne change (relation figée).
 * G2 arrondis : quatre taux de 25,01 % (somme 100,04 %) sur 342,50 F : trois lignes entières (85,66 F), la quatrième coupée
 *    au reste (85,52 F, uncapped 85,66), somme exactement égale au revenu net.
 * G3 table : acompte d'une réservation de table chez une prestataire invitée : côté vendeur payé aux taux de sa relation,
 *    même date de disponibilité que le côté acheteur.
 * G4 concurrence : retour de l'opérateur deux fois et vérification du statut en même temps : quatre commissions, une
 *    écriture COMMISSION par commission au grand livre.
 * G5 remboursements successifs (3 billets rendus un à un) après la disponibilité de toutes les commissions et le retrait
 *    des commissions N1 des deux côtés : à chaque étape, total vivant ≤ revenu net restant, côté conservé ; à la fin, tout
 *    à zéro, régularisations = − montant des commissions versées, créances = montants versés, soldes à zéro.
 * G6 accès : table d'alias et fonctions du lot fermées à anon et authenticated ; un parrain ne lit ni le numéro ni le nom
 *    de sa filleule, ni ses paiements ; une prestataire ne lit pas la relation d'une autre.
 * G7 codes : 2 000 tirages de referral_code_new : forme EV-XXXXXX dans l'alphabet, au moins une lettre, tous distincts,
 *    caractères également répartis (χ² sous 80 pour 30 degrés de liberté ; seuil à 1 ‰ : 59,7).
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { CashoutService } from '../../lib/payments/cashout.service';
import { balanceOf, buyConfirmed, ledgerOf, newPartner, withSettings } from '../parcours/finance-helpers';
import {
    cart, checkout, deliverWebhook, fakePay, newBuyer, paymentById, pollStatus, providerSays, service, setFakeMode,
} from '../parcours/paiement-helpers';
import { assertParrainageInvariants, brief, cents, commissionsOf, dbRound, originalOf, relate } from '../parcours/l13c1-helpers';
import { newTable, newVenue, openTablesService, payConfirmed, reserveRpc } from '../parcours/l11a-helpers';
import { userClient } from '../parcours/l12a-helpers';
import { AMB_PROVIDER, GRID_CLIENT, GRID_PROVIDER, eventOf, refundTicket, setup4, type Row } from './cv13c1-aides';

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});

after(async () => {
    setFakeMode('cashoutMode', 'success');
    await assertParrainageInvariants('cv13c1-2-gardes');
});

const bag = (xs: unknown[][]): string[] => xs.map((x) => JSON.stringify(x)).sort();

// ── G1. Question ouverte du client, chiffrée ───────────────────────────────────────────────────────────────────────

describe('G1 — prestataire invitée qui achète chez une autre organisatrice (question du client)', () => {
    test('G1. 7 % et 2 % côté acheteur (au lieu de 5 % pour une cliente), 7 % et 2 % côté vendeur ; Ambassadeurs après coup : inchangé', async () => {
        const buyerP = await newPartner('cv13c1-g1-acheteuse');
        const pN1 = await newBuyer('cv13c1-g1-pn1', { firstName: 'Awa', lastName: 'Diop' });
        const pN2 = await newBuyer('cv13c1-g1-pn2', { firstName: 'Mariama', lastName: 'Ba' });
        const seller = await newPartner('cv13c1-g1-vendeuse');
        const sN1 = await newBuyer('cv13c1-g1-sn1', { firstName: 'Ousmane', lastName: 'Sarr' });
        const sN2 = await newBuyer('cv13c1-g1-sn2', { firstName: 'Fatou', lastName: 'Sow' });
        await relate(pN2, pN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(pN1, buyerP, 'CLIENT_TO_PRESTATAIRE', GRID_PROVIDER);
        await relate(sN2, sN1, 'CLIENT_TO_CLIENT', GRID_CLIENT);
        await relate(sN1, seller, 'CLIENT_TO_PRESTATAIRE', GRID_PROVIDER);
        // Relation figée : les deux parrains N1 deviennent Ambassadeurs après la création des relations
        for (const u of [pN1, sN1]) {
            const { error } = await service.from('users').update({ referral_status: 'AMBASSADEUR' }).eq('id', u.userId);
            assert.equal(error, null, `statut Ambassadeur : ${error?.message}`);
        }
        const p = await buyConfirmed(buyerP, await eventOf(seller, 'g1'), [['Standard', 1]]);
        const net = p.payment.net_event_village_revenue;
        const rows = await commissionsOf(p.payment.id);
        const n1 = await dbRound(net, 7);
        const n2 = await dbRound(net, 2);
        const client5 = await dbRound(net, 5);
        console.log(`[CV13C1-G1] billet de 10 000 F, net ${String(net)} F : ${JSON.stringify(rows.map(brief))}`);
        console.log(`[CV13C1-G1] côté acheteur N1 ${n1 / 100} F (7 %) au lieu de ${client5 / 100} F (5 %, relation cliente) : +${(n1 - client5) / 100} F par billet de 10 000 F`);
        assert.deepEqual(bag(rows.map((r) => [r.side, r.generation, r.sponsor_id, Number(r.commission_rate), cents(r.amount)])), bag([
            ['BUYER', 'N1', pN1.userId, 7, n1], ['BUYER', 'N2', pN2.userId, 2, n2],
            ['SELLER', 'N1', sN1.userId, 7, n1], ['SELLER', 'N2', sN2.userId, 2, n2],
        ]));
        // Ambassadeur vers prestataire (10/3), pour mémoire : ce que rapporterait le même billet
        console.log(`[CV13C1-G1] relation Ambassadeur → prestataire : N1 ${(await dbRound(net, AMB_PROVIDER.n1)) / 100} F, N2 ${(await dbRound(net, AMB_PROVIDER.n2)) / 100} F`);
    });
});

// ── G2. Arrondis ───────────────────────────────────────────────────────────────────────────────────────────────────

describe('G2 — plafond commun avec des arrondis vers le haut', () => {
    test('G2. quatre taux de 25,01 % : trois lignes entières, la dernière coupée au centime, somme = revenu net', async () => {
        const R = { n1: 25.01, n2: 25.01 };
        const s = await setup4('arrondi', { buyerRates: R, sellerRates: R });
        const p = await buyConfirmed(s.buyer, await eventOf(s.seller, 'arrondi'), [['Standard', 1]]);
        const net = cents(p.payment.net_event_village_revenue);
        const rows = await commissionsOf(p.payment.id);
        console.log(`[CV13C1-G2] net ${net / 100} F : ${JSON.stringify(rows.map(brief))}`);
        const line = await dbRound(p.payment.net_event_village_revenue, 25.01);
        const [b1, b2, s1, s2] = [originalOf(rows, 'BUYER', 'N1'), originalOf(rows, 'BUYER', 'N2'), originalOf(rows, 'SELLER', 'N1'), originalOf(rows, 'SELLER', 'N2')];
        assert.ok(4 * line > net, `précondition : 4 × ${line} > ${net}`);
        assert.deepEqual([cents(b1.amount), cents(b2.amount), cents(s1.amount)], [line, line, line], 'trois lignes entières');
        assert.equal(cents(s2.amount), net - 3 * line, 'vendeur N2 coupé au reste');
        assert.equal(cents(s2.uncapped_amount), line, 'montant calculé gardé');
        assert.equal(rows.reduce((a, r) => a + cents(r.amount), 0), net, 'somme = revenu net, jamais plus');
    });
});

// ── G3. Table ──────────────────────────────────────────────────────────────────────────────────────────────────────

describe('G3 — réservation de table chez une prestataire invitée', () => {
    test('G3. acompte payé : côté vendeur aux taux de sa relation, même date de disponibilité que le côté acheteur', async () => {
        const restore = await openTablesService();
        try {
            const s = await setup4('table');
            const venue = await newVenue(s.seller, { deposit_per_person: 5_000 });
            await newTable(s.seller, venue, 4);
            const r = await reserveRpc(s.buyer, venue, { guests: 4 });
            assert.equal(r.ok, true, `réservation : ${JSON.stringify(r)}`);
            const pay = await payConfirmed(s.buyer, String(r.reservation_id));
            assert.equal(pay.status, 'SUCCESS');
            const net = (pay as unknown as Row).net_event_village_revenue;
            const rows = await commissionsOf(pay.id);
            console.log(`[CV13C1-G3] acompte de table, net ${String(net)} F : ${JSON.stringify(rows.map(brief))}`);
            assert.deepEqual(bag(rows.map((c) => [c.side, c.generation, c.sponsor_id, cents(c.amount)])), bag([
                ['BUYER', 'N1', s.buyerN1.userId, await dbRound(net, 5)], ['BUYER', 'N2', s.buyerN2.userId, await dbRound(net, 2)],
                ['SELLER', 'N1', s.sellerN1.userId, await dbRound(net, 7)], ['SELLER', 'N2', s.sellerN2.userId, await dbRound(net, 2)],
            ]));
            assert.equal(new Set(rows.map((c) => String(c.available_at))).size, 1, 'même date de disponibilité des deux côtés');
        } finally {
            await restore();
        }
    });
});

// ── G4. Concurrence ────────────────────────────────────────────────────────────────────────────────────────────────

describe('G4 — confirmation du paiement plusieurs fois en même temps', () => {
    test('G4. deux retours de l’opérateur et une vérification simultanés : quatre commissions, un crédit chacune', async () => {
        const s = await setup4('concurrence');
        const ev = await eventOf(s.seller, 'concurrence');
        const res = await checkout(s.buyer, cart(ev.eventId, [[ev.categories.Standard.id, 1]], s.buyer));
        assert.equal(res.status, 200, `checkout : ${JSON.stringify(res.body)}`);
        providerSays(res.payment!, 'SUCCESS');
        const out = await Promise.all([deliverWebhook(res.payment!), pollStatus(s.buyer.accessToken, res.payment!.id), deliverWebhook(res.payment!)]);
        console.log(`[CV13C1-G4] réponses : webhook ${out[0].status}, statut ${out[1].status} ${String(out[1].body.status ?? '')}, webhook ${out[2].status}`);
        const pay = await paymentById(res.payment!.id);
        assert.equal(pay.status, 'SUCCESS');
        const rows = await commissionsOf(pay.id);
        assert.equal(rows.length, 4, `quatre commissions : ${JSON.stringify(rows.map(brief))}`);
        for (const [who, c] of [[s.buyerN1, originalOf(rows, 'BUYER', 'N1')], [s.buyerN2, originalOf(rows, 'BUYER', 'N2')],
            [s.sellerN1, originalOf(rows, 'SELLER', 'N1')], [s.sellerN2, originalOf(rows, 'SELLER', 'N2')]] as const) {
            const credit = (await ledgerOf(who.userId, 'PARRAINAGE')).filter((e) => e.commission_id === c.id && e.entry_type === 'COMMISSION');
            assert.deepEqual(credit.map((e) => cents(e.amount)), [cents(c.amount)], `un seul crédit pour ${String(c.side)} ${String(c.generation)}`);
        }
    });
});

// ── G5. Remboursements successifs après retrait ────────────────────────────────────────────────────────────────────

async function makeAvailable(c: Row): Promise<void> {
    const past = new Date(Date.now() - 3600_000).toISOString();
    const { error } = await service.from('referral_commissions').update({ available_at: past, status: 'AVAILABLE' }).eq('id', c.id);
    assert.equal(error, null, `échéance de la commission : ${error?.message}`);
    const { error: lErr } = await service.from('finance_ledger').update({ available_at: past }).eq('commission_id', c.id).eq('entry_type', 'COMMISSION');
    assert.equal(lErr, null, `échéance de l’écriture COMMISSION : ${lErr?.message}`);
}

async function withdrawAll(who: { userId: string; phone9: string }, gross: number): Promise<void> {
    const w = await withSettings({ 'finance.withdrawal_min_amount': 0 }, async () => {
        const { data, error } = await service.rpc('withdrawal_request', {
            p: { user_id: who.userId, account_kind: 'PARRAINAGE', gross_amount: gross, method: 'MOBILE_MONEY', operator: 'WAVE', phone_number: who.phone9, client_key: randomUUID() },
        });
        assert.equal(error, null, `withdrawal_request : ${error?.message}`);
        assert.equal((data as Row | null)?.ok, true, `retrait de ${gross} F : ${JSON.stringify(data)}`);
        return data as Row;
    });
    if (w.cashout_id) await CashoutService.send(String(w.cashout_id));
}

async function debtOf(ownerId: string): Promise<number> {
    const { data, error } = await service.from('finance_debts').select('remaining').eq('owner_id', ownerId).eq('account_kind', 'PARRAINAGE');
    assert.equal(error, null, `créances : ${error?.message}`);
    return ((data ?? []) as Row[]).reduce((s, d) => s + cents(d.remaining), 0);
}

describe('G5 — remboursements successifs, commissions disponibles et en partie retirées, des deux côtés', () => {
    test('G5. trois billets rendus un à un : borné à chaque étape, tout à zéro à la fin, créances = montants versés', async () => {
        const s = await setup4('regul');
        const ev = await eventOf(s.seller, 'regul');
        const p = await buyConfirmed(s.buyer, ev, [['Standard', 3]]);
        assert.equal(p.tickets.length, 3, 'trois billets');
        const orig = await commissionsOf(p.payment.id);
        assert.equal(orig.length, 4, 'précondition : quatre commissions');
        for (const c of orig) await makeAvailable(c);
        const sponsors = [s.buyerN1, s.buyerN2, s.sellerN1, s.sellerN2];
        const bySponsor = new Map(orig.map((c) => [String(c.sponsor_id), c]));
        // Retrait des commissions N1 des deux côtés (montant entier, ≤ disponible)
        const paid = new Map<string, number>();
        for (const who of [s.buyerN1, s.sellerN1]) {
            const gross = Math.floor(Number(bySponsor.get(who.userId)!.amount));
            await withdrawAll(who, gross);
            const { data } = await service.from('referral_commissions').select('paid_amount').eq('id', bySponsor.get(who.userId)!.id).single();
            assert.equal(cents(data!.paid_amount), gross * 100, `commission versée à hauteur de ${gross} F`);
            paid.set(who.userId, gross * 100);
        }
        const effective = (rows: Row[], sponsorId: string): number => rows
            .filter((r) => r.sponsor_id === sponsorId && ((r.kind === 'COMMISSION' && r.status !== 'CANCELLED') || r.kind === 'REGULARISATION'))
            .reduce((a, r) => a + cents(r.amount), 0);
        let previous = new Map(sponsors.map((w) => [w.userId, cents(bySponsor.get(w.userId)!.amount)]));
        for (let i = 0; i < 3; i += 1) {
            await refundTicket(s.seller, ev, String(p.tickets[i].id), p.payment.id);
            const rows = await commissionsOf(p.payment.id);
            const pay = (await paymentById(p.payment.id)) as unknown as Row;
            const budget = Math.max(cents(pay.net_event_village_revenue) - cents(pay.refunded_net_revenue), 0);
            const now = new Map(sponsors.map((w) => [w.userId, effective(rows, w.userId)]));
            const total = [...now.values()].reduce((a, b) => a + b, 0);
            console.log(`[CV13C1-G5] après le billet ${i + 1} : budget ${budget / 100} F, effectifs ${JSON.stringify(sponsors.map((w) => now.get(w.userId)! / 100))}, ${rows.length} lignes`);
            assert.ok(total <= budget, `étape ${i + 1} : total ${total} ≤ revenu net restant ${budget}`);
            for (const w of sponsors) {
                assert.ok(now.get(w.userId)! <= previous.get(w.userId)!, `étape ${i + 1} : jamais plus qu’avant (${w.firstName})`);
                const side = bySponsor.get(w.userId)!.side;
                assert.ok(rows.filter((r) => r.sponsor_id === w.userId).every((r) => r.side === side), `étape ${i + 1} : côté ${String(side)} conservé`);
            }
            previous = now;
        }
        const rows = await commissionsOf(p.payment.id);
        console.log(`[CV13C1-G5] fin : ${JSON.stringify(rows.map(brief))}`);
        assert.equal((await paymentById(p.payment.id)).status, 'REFUNDED');
        for (const w of sponsors) {
            assert.equal(effective(rows, w.userId), 0, `fin : plus rien pour ${w.firstName}`);
            const c = bySponsor.get(w.userId)!;
            const regs = rows.filter((r) => r.kind === 'REGULARISATION' && r.regularizes_id === c.id).reduce((a, r) => a + cents(r.amount), 0);
            if (paid.has(w.userId)) assert.equal(regs, -cents(c.amount), `régularisations = − montant (${w.firstName})`);
            assert.equal(await debtOf(w.userId), paid.get(w.userId) ?? 0, `créance = montant versé (${w.firstName})`);
            const b = await balanceOf(w.userId, 'PARRAINAGE');
            assert.deepEqual([cents(b.available), cents(b.pending)], [0, 0], `solde à zéro (${w.firstName})`);
        }
    });
});

// ── G6. Accès ──────────────────────────────────────────────────────────────────────────────────────────────────────

describe('G6 — accès : alias et fonctions fermés, aucune donnée des filleuls', () => {
    test('G6. anon et authenticated : alias illisibles, fonctions du lot refusées ; filleule et autre prestataire invisibles', async () => {
        const s = await setup4('acces', { buyerRates: null });
        const other = await newPartner('cv13c1-acces-autre');
        const otherSponsor = await newBuyer('cv13c1-acces-os');
        await relate(otherSponsor, other, 'CLIENT_TO_PRESTATAIRE', GRID_PROVIDER);
        await buyConfirmed(s.buyer, await eventOf(s.seller, 'acces'), [['Standard', 1]]);
        const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
        const sponsor = userClient(s.sellerN1.accessToken);
        const seller = userClient(s.seller.accessToken);
        const refusals: string[] = [];
        for (const [who, c] of [['anon', anon], ['parrain', sponsor], ['prestataire', seller]] as const) {
            const a = await c.from('referral_code_aliases').select('*');
            if (!a.error && (a.data ?? []).length > 0) refusals.push(`${who} lit ${a.data!.length} alias`);
            for (const [fn, args] of [
                ['referral_code_resolve', { p_code: 'EV-ABCDEF' }], ['referral_code_new', {}],
                ['referral_provider_simulation', { p_user: s.sellerN1.userId, p_prices: [5000] }],
                ['calculate_referral_commissions', { p_payment_id: randomUUID() }],
                ['fin_referral_on_refund', { p_payment_id: randomUUID(), p_refund_id: randomUUID(), p_prev_refunded: 0, p_new_refunded: 1 }],
            ] as const) {
                const r = await c.rpc(fn, args as never);
                if (!r.error) refusals.push(`${who} appelle ${fn}`);
            }
        }
        const u = await sponsor.from('users').select('id, phone, last_name, email').eq('id', s.seller.userId);
        if ((u.data ?? []).some((x: Row) => x.phone || x.last_name || x.email)) refusals.push(`le parrain lit la fiche du compte de sa filleule : ${JSON.stringify(u.data)}`);
        const pays = await sponsor.from('payments').select('id').eq('partner_id', s.seller.partnerId);
        if ((pays.data ?? []).length > 0) refusals.push(`le parrain lit ${pays.data!.length} paiement(s) de sa filleule`);
        const rel = await seller.from('referral_relationships').select('sponsor_id, referred_id');
        if ((rel.data ?? []).some((x: Row) => x.referred_id === other.userId)) refusals.push('une prestataire lit la relation d’une autre');
        console.log(`[CV13C1-G6] ${refusals.length} accès ouverts : ${JSON.stringify(refusals)}`);
        assert.deepEqual(refusals, []);
    });
});

// ── G7. Codes ──────────────────────────────────────────────────────────────────────────────────────────────────────

describe('G7 — tirage des codes', () => {
    test('G7. 2 000 codes : forme, alphabet, au moins une lettre, distincts, caractères également répartis', async () => {
        const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
        const codes: string[] = [];
        for (let i = 0; i < 2_000; i += 1) {
            const { data, error } = await service.rpc('referral_code_new');
            assert.equal(error, null, `referral_code_new : ${error?.message}`);
            codes.push(String(data));
        }
        const bad = codes.filter((c) => !/^EV-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/.test(c) || !/[A-Z]/.test(c.slice(3)));
        assert.deepEqual(bad, [], 'forme EV-XXXXXX, au moins une lettre');
        assert.equal(new Set(codes).size, codes.length, 'tous distincts');
        const counts = new Map<string, number>([...ALPHABET].map((ch) => [ch, 0]));
        for (const c of codes) for (const ch of c.slice(3)) counts.set(ch, counts.get(ch)! + 1);
        const expected = (codes.length * 6) / ALPHABET.length;
        const chi2 = [...counts.values()].reduce((a, o) => a + ((o - expected) ** 2) / expected, 0);
        console.log(`[CV13C1-G7] χ² = ${chi2.toFixed(1)} (30 degrés de liberté) ; min ${Math.min(...counts.values())}, max ${Math.max(...counts.values())}, attendu ${expected.toFixed(0)}`);
        assert.ok(chi2 < 80, `répartition des caractères : χ² = ${chi2.toFixed(1)}`);
    });
});
