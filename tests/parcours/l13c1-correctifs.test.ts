/**
 * Lot 13c-1 — correctifs après la contre-vérification (docs/audit-lot13c1.md) et décisions de Fallou du 29/11, en plus des
 * suites de l'audit (tests/audit/cv13c1-1-trous : T1 a-c au calcul, T2 à l'inscription client) :
 *  1. achats chez soi (private.referral_own_purchase) : aucune commission, d'aucun côté, quand l'acheteur est la propriétaire
 *     de la fiche vendeuse (a), un contrôleur de son équipe (b), un livreur de son équipe (c), ou quand un tiers paie au
 *     même numéro qu'un membre de l'équipe (d) ; chacun a pourtant ses propres parrains (côté acheteur) et la fiche son
 *     parrain prestataire (côté vendeur) ; témoin : un client sans lien rapporte des deux côtés ;
 *  2. T1 au calcul : le cas trouvé est écrit au journal (REFERRAL_LINKED_ACCOUNTS, une fois par paiement, liens en
 *     phrases), aucune commission côté vendeur, AUCUN avis au parrain ;
 *  3. T1 à l'inscription pro : le parrain a déjà payé avec le numéro de la future prestataire → 201, relation refusée,
 *     phrase « Ce code ne peut pas être utilisé pour ce compte. », journal REFERRAL_RELATION_REFUSED ; témoin : un numéro
 *     sans lien crée la relation, sans phrase ;
 *  4. T2 à l'appel 2 de l'inscription pro : un code saisi compte dans le quota referral_code_check_ip (30 par heure, même
 *     compteur que GET /api/referrals/code) AVANT d'être vérifié ; quota épuisé → 429 REFERRAL_CODE_RATE_LIMITED, rien de
 *     créé, le code SMS sert encore (le même appel sans code passe).
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { NextRequest } from 'next/server';
import { buyConfirmed, createPartnerEvent, newPartner, type TestPartner } from './finance-helpers';
import { fakePay, newBuyer, service, setFakeMode, type Buyer, type SaleEvent } from './paiement-helpers';
import {
    jsonRequest as publicRequest, randomEmail, randomSenegalPhone, registerPartnerTwoStep, STRONG_PASSWORD, uploadRegistrationDocuments,
} from './helpers';
import { assertParrainageInvariants, brief, commissionsOf, relate } from './l13c1-helpers';
import { buyWithPayer } from '../audit/cv13c1-aides';

type Row = Record<string, unknown>;
const GRID_CLIENT = { n1: 5, n2: 2 };
const GRID_PROVIDER = { n1: 7, n2: 2 };
const REFUSED = 'Ce code ne peut pas être utilisé pour ce compte.';

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});

after(async () => {
    await assertParrainageInvariants('l13c1-correctifs');
});

let ipSeq = 0;
const freshIp = (): Record<string, string> => {
    ipSeq += 1;
    return { 'x-forwarded-for': `198.51.100.${(ipSeq % 40) + 160}` };
};

async function codeOf(user: Buyer): Promise<string> {
    const { data, error } = await service.from('users').select('referral_code').eq('id', user.userId).single();
    assert.equal(error, null);
    return String(data!.referral_code);
}

/** Fiche parrainée (relation prestataire) et un événement en vente. */
async function sellerWithSponsor(label: string): Promise<{ seller: TestPartner; sponsor: Buyer; ev: SaleEvent }> {
    const seller = await newPartner(`l13c1cor-${label}`);
    const sponsor = await newBuyer(`l13c1cor-${label}-sp`, { firstName: 'Ousmane', lastName: 'Sarr' });
    await relate(sponsor, seller, 'CLIENT_TO_PRESTATAIRE', GRID_PROVIDER);
    const ev = await createPartnerEvent(seller.partnerId, `l13c1cor ${label}`, [{ name: 'Standard', price: 10_000, total: 20 }]);
    return { seller, sponsor, ev };
}

/** Compte acheteur avec son propre parrain (côté acheteur). */
async function sponsoredBuyer(label: string): Promise<Buyer> {
    const buyer = await newBuyer(`l13c1cor-${label}`);
    const sp = await newBuyer(`l13c1cor-${label}-sp`, { firstName: 'Awa', lastName: 'Diop' });
    await relate(sp, buyer, 'CLIENT_TO_CLIENT', GRID_CLIENT);
    return buyer;
}

describe('Décision du 29/11 — achats chez soi : aucune commission, d’aucun côté', () => {
    test('1 a. la propriétaire de la fiche achète chez elle (elle a son parrain prestataire) : rien', async () => {
        const { seller, ev } = await sellerWithSponsor('a');
        const p = await buyConfirmed(seller, ev, [['Standard', 1]]);
        assert.deepEqual((await commissionsOf(p.payment.id)).map(brief), []);
    });

    test('1 b. un contrôleur de son équipe achète chez elle : rien', async () => {
        const { seller, ev } = await sellerWithSponsor('b');
        const controller = await sponsoredBuyer('b-ctrl');
        const { error } = await service.from('partner_controllers').insert({ partner_id: seller.partnerId, user_id: controller.userId });
        assert.equal(error, null, `contrôleur rattaché : ${error?.message}`);
        const p = await buyConfirmed(controller, ev, [['Standard', 1]]);
        assert.deepEqual((await commissionsOf(p.payment.id)).map(brief), []);
    });

    test('1 c. un livreur de son équipe achète chez elle : rien', async () => {
        const { seller, ev } = await sellerWithSponsor('c');
        const courier = await sponsoredBuyer('c-livreur');
        const { error } = await service.from('partner_couriers').insert({ partner_id: seller.partnerId, user_id: courier.userId, status: 'ACTIVE' });
        assert.equal(error, null, `livreur rattaché : ${error?.message}`);
        const p = await buyConfirmed(courier, ev, [['Standard', 1]]);
        assert.deepEqual((await commissionsOf(p.payment.id)).map(brief), []);
    });

    test('1 d. un tiers paie au même numéro qu’un contrôleur de l’équipe : rien ; témoin : un client sans lien rapporte des deux côtés', async () => {
        const { seller, sponsor, ev } = await sellerWithSponsor('d');
        const controller = await newBuyer('l13c1cor-d-ctrl');
        const { error } = await service.from('partner_controllers').insert({ partner_id: seller.partnerId, user_id: controller.userId });
        assert.equal(error, null);
        const third = await sponsoredBuyer('d-tiers');
        const p = await buyWithPayer(third, ev, 'Standard', controller.phone9);
        assert.deepEqual((await commissionsOf(p.id)).map(brief), [], 'même numéro qu’un membre de l’équipe : rien');
        const stranger = await sponsoredBuyer('d-temoin');
        const ok = await buyConfirmed(stranger, ev, [['Standard', 1]]);
        const rows = await commissionsOf(ok.payment.id);
        assert.deepEqual(rows.map((r) => r.side).sort(), ['BUYER', 'SELLER'], `témoin : ${JSON.stringify(rows.map(brief))}`);
        assert.ok(rows.some((r) => r.side === 'SELLER' && r.sponsor_id === sponsor.userId));
    });
});

describe('T1 au calcul : journal pour l’administration, aucun avis au parrain', () => {
    test('2. le parrain a payé au numéro de la prestataire : vente à un tiers sans commission vendeur, journal une fois, aucun avis', async () => {
        const { seller, sponsor, ev } = await sellerWithSponsor('journal');
        const other = await newPartner('l13c1cor-journal-ailleurs');
        const evOther = await createPartnerEvent(other.partnerId, 'l13c1cor journal ailleurs', [{ name: 'Standard', price: 10_000, total: 5 }]);
        await buyWithPayer(sponsor, evOther, 'Standard', seller.phone9);
        const before = await service.from('notification_outbox').select('id', { count: 'exact', head: true }).eq('recipient_user_id', sponsor.userId);
        const sale = await buyWithPayer(await newBuyer('l13c1cor-journal-b'), ev, 'Standard', randomSenegalPhone('77').slice(-9));
        assert.deepEqual((await commissionsOf(sale.id)).filter((r) => r.side === 'SELLER').map(brief), [], 'aucune commission côté vendeur');
        const { error } = await service.rpc('calculate_referral_commissions', { p_payment_id: sale.id });
        assert.equal(error, null, 'rejeu du calcul');
        const { data: logs, error: lErr } = await service.from('audit_logs').select('action, object_type, metadata').eq('action', 'REFERRAL_LINKED_ACCOUNTS').eq('object_id', sale.id);
        assert.equal(lErr, null);
        console.log(`[L13C1-COR] journal : ${JSON.stringify(logs)}`);
        assert.equal((logs ?? []).length, 1, 'une seule ligne au journal, même après un rejeu');
        const meta = (logs![0].metadata ?? {}) as Row;
        assert.deepEqual([meta.parrain, meta.prestataire, meta.fiche], [sponsor.userId, seller.userId, seller.partnerId]);
        // La fiche de test porte le numéro de sa propriétaire (newPartner) : le numéro payé par le parrain est aussi celui de la fiche
        assert.deepEqual(meta.liens, ['le parrain a payé avec le numéro de la prestataire', 'le numéro de la fiche est celui du parrain']);
        const after_ = await service.from('notification_outbox').select('id', { count: 'exact', head: true }).eq('recipient_user_id', sponsor.userId);
        assert.equal(after_.count, before.count, 'aucun avis au parrain');
    });
});

describe('T1 à l’inscription pro : relation refusée, inscription sans parrain', () => {
    async function formOf(label: string, phone: string, referralCode: string): Promise<Record<string, unknown>> {
        return {
            companyName: `TEST L13c1cor ${label} ${randomBytes(3).toString('hex')}`, commercialName: 'Enseigne liée', acceptTerms: true, adult: true /* lot « Légal A » : cases obligatoires */,
            description: 'Prestataire fictive de la suite l13c1-correctifs.', address: '3 rue du Correctif', city: 'Dakar',
            activities: ['ORGANISATEUR'], firstName: 'Khady', lastName: 'Liée', phone,
            email: randomEmail(`l13c1cor-${label}`), password: STRONG_PASSWORD, confirmPassword: STRONG_PASSWORD,
            ...(await uploadRegistrationDocuments()), referralCode,
        };
    }

    test('3. le parrain a déjà payé avec le numéro de la future prestataire : 201, phrase simple, aucune relation, journal ; témoin', async () => {
        const sponsor = await newBuyer('l13c1cor-ins-parrain', { firstName: 'Ousmane', lastName: 'Sarr' });
        const other = await newPartner('l13c1cor-ins-ailleurs');
        const ev = await createPartnerEvent(other.partnerId, 'l13c1cor ins', [{ name: 'Standard', price: 10_000, total: 5 }]);
        const phone = randomSenegalPhone('77');
        await buyWithPayer(sponsor, ev, 'Standard', phone.slice(-9));
        const code = await codeOf(sponsor);
        const linked = await registerPartnerTwoStep(await formOf('lie', phone, code), { headers: freshIp() });
        assert.equal(linked.second?.status, 201, JSON.stringify(linked.second?.body ?? linked.first.body));
        assert.equal(linked.second!.body.referral_notice, REFUSED);
        const userId = String(linked.second!.body.userId);
        const { data: rel } = await service.from('referral_relationships').select('id').eq('referred_id', userId);
        assert.deepEqual(rel, [], 'aucune relation');
        const { data: logs } = await service.from('audit_logs').select('metadata').eq('action', 'REFERRAL_RELATION_REFUSED').eq('user_id', userId);
        assert.equal((logs ?? []).length, 1, 'refus écrit au journal');
        const free = await registerPartnerTwoStep(await formOf('libre', randomSenegalPhone('77'), code), { headers: freshIp() });
        assert.equal(free.second?.status, 201, JSON.stringify(free.second?.body ?? free.first.body));
        assert.equal(free.second!.body.referral_notice, undefined, 'témoin : aucune phrase');
        const { data: rel2 } = await service.from('referral_relationships').select('sponsor_id').eq('referred_id', String(free.second!.body.userId));
        assert.deepEqual(rel2, [{ sponsor_id: sponsor.userId }]);
    });

    test('4. appel 2 avec un code, quota de l’adresse épuisé : 429, rien de créé, le code SMS sert encore', async () => {
        const sponsor = await newBuyer('l13c1cor-t2-parrain');
        const headers = { 'x-forwarded-for': '198.51.100.252' };
        const form = await formOf('quota', randomSenegalPhone('77'), await codeOf(sponsor));
        const reg = await registerPartnerTwoStep(form, { headers, stopAfterFirst: true });
        assert.equal(reg.first.status, 200, JSON.stringify(reg.first.body));
        const { GET: lookup } = await import('../../app/api/referrals/code/route');
        for (let i = 0; i < 30; i += 1) {
            const r = await lookup(new NextRequest(`http://127.0.0.1:3000/api/referrals/code?code=EV-QUOTA${i}`, { headers }));
            assert.equal(r.status, 200, `vérification ${i + 1}`);
        }
        const { POST: register } = await import('../../app/api/partner/register/route');
        const refused = await register(publicRequest('/api/partner/register', { ...form, otpCode: reg.code }, headers));
        const body = (await refused.json()) as Row;
        assert.equal(refused.status, 429, JSON.stringify(body));
        assert.equal(body.code, 'REFERRAL_CODE_RATE_LIMITED');
        const { data: fiches } = await service.from('partners').select('id').eq('company_name', String(form.companyName));
        assert.deepEqual(fiches, [], 'rien de créé');
        const { referralCode: _dropped, ...withoutCode } = form;
        const ok = await register(publicRequest('/api/partner/register', { ...withoutCode, otpCode: reg.code }, headers));
        assert.equal(ok.status, 201, `le code SMS n’a pas été consommé par le refus : ${JSON.stringify(await ok.json())}`);
    });
});
