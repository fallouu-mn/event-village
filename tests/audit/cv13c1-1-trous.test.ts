/**
 * Contre-vérification du lot 13c-1 (parrainage des prestataires) — TROUS. Vert = attaque bloquée, rouge = trou.
 *
 * T1 (moyenne) — auto-parrainage d'une prestataire par un second compte qui lui est lié. La prestataire ouvre d'abord un
 *    compte client avec un autre numéro, puis s'inscrit en pro avec le code de ce compte : chaque vente de sa fiche à un
 *    tiers rapporte alors 7 % (10 % d'un Ambassadeur) du revenu net d'Event Village à ce second compte, sans aucun coût
 *    pour elle (les frais sont payés par ses clients). calculate_referral_commissions
 *    (supabase/migrations/20270110000003_l13c1_commissions.sql:174-189) n'écarte que l'achat de la propriétaire et le
 *    parrain qui paie lui-même ; elle ne regarde jamais le lien entre la propriétaire et son parrain, alors que le côté
 *    acheteur écarte depuis le lot 9 quater (AUD-30) un numéro « déjà utilisé pour payer » par le parrain. Trois liens,
 *    chacun lisible en base :
 *      a. le parrain a déjà payé avec le numéro de la propriétaire ;
 *      b. la propriétaire a déjà payé avec le numéro du parrain ;
 *      c. le numéro de contact de la fiche (partners.phone) est celui du parrain.
 *    Attendu (attaque bloquée) : aucune commission côté vendeur à ce parrain sur la vente à un tiers.
 *
 * T2 (faible) — code de parrainage vérifiable sans limite de débit. /api/referrals/code borne les vérifications à 30 par
 *    heure et par adresse (« 30 essais par heure n'en devinent aucun », app/api/referrals/code/route.ts:20) ; mais
 *    /api/auth/register répond « code inconnu » (400 REFERRAL_CODE_UNKNOWN) AVANT tout quota (route.ts:131-142 : le
 *    premier quota, otp_verify_phone, vient après), et /api/partner/register de même (route.ts:132-137, avant le quota
 *    du SMS). Le prénom n'y est pas donné, mais la validité d'un code se teste sans fin. Attendu : un refus 429 avant la
 *    41e vérification depuis la même adresse.
 *
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5) du lot.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomInt } from 'node:crypto';
import { newPartner } from '../parcours/finance-helpers';
import { fakePay, service, setFakeMode } from '../parcours/paiement-helpers';
import { assertParrainageInvariants, brief, commissionsOf } from '../parcours/l13c1-helpers';
import { randomSenegalPhone, STRONG_PASSWORD } from '../parcours/helpers';
import { registerSubmit } from '../parcours/terrain-helpers';
import { buyWithPayer, eventOf, originalsTo, setup4 } from './cv13c1-aides';

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});

after(async () => {
    await assertParrainageInvariants('cv13c1-1-trous');
});

describe('T1 — auto-parrainage d’une prestataire par un second compte lié', () => {
    test('T1 a. le parrain a déjà payé avec le numéro de la prestataire : rien pour lui sur ses ventes', async () => {
        const s = await setup4('t1a', { buyerRates: null });
        const ev = await eventOf(s.seller, 't1a');
        // Le « second compte » paie une fois avec le numéro (la puce) de la prestataire
        const lien = await buyWithPayer(s.sellerN1, ev, 'Standard', s.seller.phone9);
        console.log(`[CV13C1-T1a] paiement du parrain au numéro de la prestataire : ${JSON.stringify((await commissionsOf(lien.id)).map(brief))}`);
        // Vente à un tiers
        const vente = await buyWithPayer(s.buyer, ev, 'Standard', s.buyer.phone9);
        const rows = await commissionsOf(vente.id);
        console.log(`[CV13C1-T1a] vente à un tiers, net ${String(vente.net_event_village_revenue)} F : ${JSON.stringify(rows.map(brief))}`);
        assert.deepEqual((await originalsTo(vente.id, s.sellerN1.userId)).map(brief), [],
            'le parrain lié à la prestataire (même numéro payeur) ne touche rien sur ses ventes');
    });

    test('T1 b. la prestataire a déjà payé avec le numéro de son parrain : rien pour lui sur ses ventes', async () => {
        const s = await setup4('t1b', { buyerRates: null });
        const ev = await eventOf(s.seller, 't1b');
        const other = await newPartner('cv13c1-t1b-autre');
        const evOther = await eventOf(other, 't1b autre');
        // La prestataire paie une fois, ailleurs, avec le numéro (la puce) de son parrain
        await buyWithPayer(s.seller, evOther, 'Standard', s.sellerN1.phone9);
        const vente = await buyWithPayer(s.buyer, ev, 'Standard', s.buyer.phone9);
        const rows = await commissionsOf(vente.id);
        console.log(`[CV13C1-T1b] vente à un tiers, net ${String(vente.net_event_village_revenue)} F : ${JSON.stringify(rows.map(brief))}`);
        assert.deepEqual((await originalsTo(vente.id, s.sellerN1.userId)).map(brief), [],
            'le parrain dont la prestataire a utilisé le numéro ne touche rien sur ses ventes');
    });

    test('T1 c. le numéro de contact de la fiche est celui du parrain : rien pour lui sur ses ventes', async () => {
        const s = await setup4('t1c', { buyerRates: null });
        const { error } = await service.from('partners').update({ phone: s.sellerN1.phoneE164 }).eq('id', s.seller.partnerId);
        assert.equal(error, null, `numéro de la fiche : ${error?.message}`);
        const ev = await eventOf(s.seller, 't1c');
        const vente = await buyWithPayer(s.buyer, ev, 'Standard', s.buyer.phone9);
        const rows = await commissionsOf(vente.id);
        console.log(`[CV13C1-T1c] fiche au numéro du parrain, vente à un tiers, net ${String(vente.net_event_village_revenue)} F : ${JSON.stringify(rows.map(brief))}`);
        assert.deepEqual((await originalsTo(vente.id, s.sellerN1.userId)).map(brief), [],
            'le parrain dont le numéro est celui de la fiche ne touche rien sur ses ventes');
    });
});

describe('T2 — validité d’un code de parrainage testable sans limite', () => {
    const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    const randomCode = () => `EV-${Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')}`;

    test('T2. 40 codes essayés par l’inscription client depuis la même adresse : un refus 429 attendu avant la fin', async () => {
        const headers = { 'x-forwarded-for': '203.0.113.247' };
        const statuses: string[] = [];
        for (let i = 0; i < 40; i += 1) {
            const r = await registerSubmit({
                phone: randomSenegalPhone('77'), code: '123456', firstName: 'Essai', lastName: 'Enumeration',
                password: STRONG_PASSWORD, referralCode: randomCode(),
            }, headers);
            statuses.push(`${r.status}:${String((r.body as Record<string, unknown>).code ?? '')}`);
            if (r.status === 429) break;
        }
        const counts = statuses.reduce<Record<string, number>>((m, x) => ({ ...m, [x]: (m[x] ?? 0) + 1 }), {});
        console.log(`[CV13C1-T2] ${statuses.length} essais : ${JSON.stringify(counts)}`);
        assert.ok(statuses.some((x) => x.startsWith('429')), `aucun refus 429 en ${statuses.length} essais : ${JSON.stringify(counts)}`);
    });
});
