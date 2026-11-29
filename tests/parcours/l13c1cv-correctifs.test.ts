/**
 * Lot 13c-1 — correctifs de la contre-vérification (docs/audit-lot13c1.md), compléments des suites tests/audit/cv13c1-*
 * (T1 a-c et T2 de cv13c1-1-trous, S1 de cv13c1-3-statique) :
 *  1. T1 à l'inscription pro : le parrain a déjà payé avec le numéro de la future prestataire → l'inscription se fait, sans
 *     relation de parrainage (20270111000001_l13c1cv_correctifs.sql, partner_register_finalize) ; témoin : un autre numéro
 *     crée la relation ;
 *  2. T2 à l'appel 2 de l'inscription pro : un code saisi compte dans le quota des vérifications de code par adresse
 *     (referral_code_check_ip, 30 par heure) AVANT d'être vérifié ; le quota épuisé → 429 REFERRAL_CODE_RATE_LIMITED, rien
 *     n'est créé, le code SMS n'est pas consommé (le même appel sans code passe ensuite) ;
 *  3. réglage finance.referral_availability_days : présent, nombre entier, valide pour fin_setting_valid (7 à 14 jours).
 *     Depuis le lot 13c-1, la date de disponibilité est calculée pour CHAQUE paiement confirmé (même sans parrain) :
 *     preuve dans une transaction annulée qu'un réglage absent fait échouer le calcul d'un paiement sans parrain.
 * Après la suite : invariants de la recette (a à t) et du parrainage (p1 à p5).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { buyConfirmed, createPartnerEvent, newPartner } from './finance-helpers';
import { fakePay, newBuyer, service, setFakeMode, type Buyer } from './paiement-helpers';
import {
    jsonRequest as publicRequest, randomEmail, randomSenegalPhone, registerPartnerTwoStep, STRONG_PASSWORD, uploadRegistrationDocuments,
} from './helpers';
import { assertParrainageInvariants } from './l13c1-helpers';
import { buyWithPayer, eventOf } from '../audit/cv13c1-aides';

type Row = Record<string, unknown>;

before(() => {
    setFakeMode('cashoutMode', 'success');
    fakePay().balance = 10_000_000;
});

after(async () => {
    await assertParrainageInvariants('l13c1cv-correctifs');
});

let ipSeq = 0;
const freshIp = (): Record<string, string> => {
    ipSeq += 1;
    return { 'x-forwarded-for': `198.51.100.${(ipSeq % 50) + 200}` };
};

async function codeOf(user: Buyer): Promise<string> {
    const { data, error } = await service.from('users').select('referral_code').eq('id', user.userId).single();
    assert.equal(error, null);
    return String(data!.referral_code);
}

async function formOf(label: string, phone: string, referralCode?: string): Promise<Record<string, unknown>> {
    return {
        companyName: `TEST L13c1cv ${label} ${randomBytes(3).toString('hex')}`, commercialName: 'Enseigne liée',
        description: 'Prestataire fictive de la suite l13c1cv-correctifs.', address: '3 rue du Correctif', city: 'Dakar',
        activities: ['ORGANISATEUR'], firstName: 'Khady', lastName: 'Liée', phone,
        email: randomEmail(`l13c1cv-${label}`), password: STRONG_PASSWORD, confirmPassword: STRONG_PASSWORD,
        ...(await uploadRegistrationDocuments()),
        ...(referralCode !== undefined ? { referralCode } : {}),
    };
}

async function relationsOf(userId: string): Promise<Row[]> {
    const { data, error } = await service.from('referral_relationships').select('sponsor_id, referral_type').eq('referred_id', userId);
    assert.equal(error, null, error?.message);
    return (data ?? []) as Row[];
}

describe('T1 — inscription pro : pas de relation avec un parrain lié par un numéro', () => {
    test('1. le parrain a déjà payé avec le numéro de la future prestataire : inscription sans parrain ; témoin : relation', async () => {
        const sponsor = await newBuyer('l13c1cv-t1-parrain', { firstName: 'Ousmane', lastName: 'Sarr' });
        const other = await newPartner('l13c1cv-t1-ailleurs');
        const ev = await eventOf(other, 'l13c1cv t1');
        const phone = randomSenegalPhone('77');
        // Le parrain paie une fois avec le numéro (la puce) de la future prestataire
        await buyWithPayer(sponsor, ev, 'Standard', phone.slice(-9));
        const code = await codeOf(sponsor);
        const linked = await registerPartnerTwoStep(await formOf('lie', phone, code), { headers: freshIp() });
        assert.equal(linked.second?.status, 201, `inscription : ${JSON.stringify(linked.second?.body ?? linked.first.body)}`);
        assert.deepEqual(await relationsOf(String(linked.second!.body.userId)), [], 'aucune relation avec un parrain lié par un numéro');
        const free = await registerPartnerTwoStep(await formOf('libre', randomSenegalPhone('77'), code), { headers: freshIp() });
        assert.equal(free.second?.status, 201, JSON.stringify(free.second?.body ?? free.first.body));
        assert.deepEqual(await relationsOf(String(free.second!.body.userId)), [{ sponsor_id: sponsor.userId, referral_type: 'CLIENT_TO_PRESTATAIRE' }],
            'témoin : un numéro sans lien crée la relation');
    });
});

describe('T2 — inscription pro, appel 2 : quota des vérifications de code avant la vérification', () => {
    test('2. quota épuisé pour l’adresse : 429, rien de créé, le code SMS sert encore (sans code)', async () => {
        const sponsor = await newBuyer('l13c1cv-t2-parrain');
        const headers = { 'x-forwarded-for': '198.51.100.251' };
        const form = await formOf('quota', randomSenegalPhone('77'), await codeOf(sponsor));
        const reg = await registerPartnerTwoStep(form, { headers, stopAfterFirst: true });
        assert.equal(reg.first.status, 200, JSON.stringify(reg.first.body));
        // 30 vérifications de code depuis la même adresse (route de recherche publique, même compteur)
        const { GET: lookup } = await import('../../app/api/referrals/code/route');
        const { NextRequest } = await import('next/server');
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

describe('Réglage finance.referral_availability_days (calculé pour chaque paiement confirmé)', () => {
    test('3 a. présent, nombre entier, accepté par fin_setting_valid (7 à 14 jours)', async () => {
        const rows = await inspect(async (db) => (await db.query<{ v: unknown; ok: boolean; n: string }>(
            `SELECT s.value->'value' AS v, public.fin_setting_valid(s.key, s.value->'value') AS ok,
                    public.fin_setting_num(s.key)::text AS n
               FROM public.platform_settings s WHERE s.key = 'finance.referral_availability_days'`)).rows);
        assert.equal(rows.length, 1, 'réglage présent');
        assert.equal(typeof rows[0].v, 'number', `nombre attendu : ${JSON.stringify(rows[0].v)}`);
        assert.ok(Number.isInteger(rows[0].v), 'nombre entier de jours');
        assert.equal(rows[0].ok, true, `valeur ${JSON.stringify(rows[0].v)} refusée par fin_setting_valid`);
        assert.ok(Number(rows[0].n) >= 7 && Number(rows[0].n) <= 14, `7 à 14 jours : ${rows[0].n}`);
    });

    test('3 b. preuve de la dépendance : réglage absent → le calcul d’un paiement SANS parrain échoue (transaction annulée)', async () => {
        const partner = await newPartner('l13c1cv-reglage');
        const ev = await createPartnerEvent(partner.partnerId, 'l13c1cv reglage', [{ name: 'Standard', price: 1_000, total: 5 }]);
        const buyer = await newBuyer('l13c1cv-reglage-b');
        const p = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        let message = '';
        await inRolledBackTransaction(async (db) => {
            await db.query(`DELETE FROM public.platform_settings WHERE key = 'finance.referral_availability_days'`);
            try {
                await db.query('SELECT public.calculate_referral_commissions($1::uuid)', [p.payment.id]);
            } catch (err) {
                message = err instanceof Error ? err.message : String(err);
            }
        });
        console.log(`[L13C1CV] réglage absent, paiement sans parrain : ${message || 'aucune erreur'}`);
        assert.ok(message, 'sans le réglage, le calcul (donc la confirmation du paiement) échoue : le test 3 a doit rester vert');
    });
});
