/**
 * Lot 13c-1 — codes de parrainage sans lien avec le numéro, anciens codes encore valables, recherche publique d'un code,
 * portefeuille (GET /api/referrals/my-stats) sans numéro de filleul, simulateur calculé par la base.
 *  1. code d'un nouveau compte : EV- et six caractères de l'alphabet sans 0, 1, I, L, O, au moins une lettre, jamais tiré
 *     du numéro ; 300 tirages de referral_code_new : tous distincts et de la même forme ;
 *  2. migration des anciens codes (rejouée dans une transaction annulée) : un code EV-<chiffres> passe dans les alias, le
 *     compte reçoit un nouveau code ; un code tiré de l'identifiant (lettres A-F) reste ;
 *  3. ancien code : reconnu (inscription client : relation au bon parrain ; recherche : valable, sans prénom) ;
 *  4. GET /api/referrals/code : « Awa D. » pour un code nouveau, rien d'autre (ni numéro, ni identifiant, ni nom) ; code
 *     inconnu ou compte suspendu : non valable ; 31e essai de la même adresse dans l'heure : 429 ;
 *  5. my-stats : liens client et prestataire, filleuls séparés, taux RÉELS de chaque relation (4 % pour une relation
 *     ancienne, pas la grille actuelle), prénom et initiale, jamais un numéro ni un nom de filleul dans la réponse ;
 *  6. simulateur : commission par billet = arrondi(min(net Wave, net Orange Money) × taux de la grille prestataire du
 *     statut actuel) ; Ambassadeur : 10 %.
 * Après la suite : invariants de la recette et du parrainage.
 */
import '../helpers/env';
import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { GET as myStatsRoute } from '../../app/api/referrals/my-stats/route';
import { GET as codeRoute } from '../../app/api/referrals/code/route';
import { getServerEnv } from '../../lib/env';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { authed } from './acces-helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { registerClientFlow } from './terrain-helpers';
import { assertParrainageInvariants, cents, relate } from './l13c1-helpers';

type Row = Record<string, unknown>;
const NEW_CODE = /^EV-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/;
const MIGRATION = path.resolve(process.cwd(), 'supabase/migrations', fs.readdirSync(path.resolve(process.cwd(), 'supabase/migrations')).find((f) => f.includes('_l13c1_codes'))!);

after(async () => {
    await assertParrainageInvariants('l13c1-codes');
});

let ipSeq = 0;
const freshIp = (): Record<string, string> => {
    ipSeq += 1;
    return { 'x-forwarded-for': `203.0.113.${(ipSeq % 200) + 20}` };
};

async function codeOf(userId: string): Promise<string> {
    const { data, error } = await service.from('users').select('referral_code').eq('id', userId).single();
    assert.equal(error, null);
    return String(data!.referral_code);
}

async function lookup(code: string, headers: Record<string, string> = freshIp()): Promise<{ status: number; body: Row }> {
    const res = await codeRoute(new NextRequest(`http://127.0.0.1:3000/api/referrals/code?code=${encodeURIComponent(code)}`, { headers }));
    return { status: res.status, body: (await res.json()) as Row };
}

describe('13c-1 — codes sans lien avec le numéro', () => {
    test('1. nouveau compte : code tiré au hasard ; 300 tirages tous distincts et de la même forme', async () => {
        const u = await newBuyer('l13c1-code-neuf');
        const code = await codeOf(u.userId);
        assert.match(code, NEW_CODE);
        assert.match(code, /[A-Z]/, 'au moins une lettre');
        assert.notEqual(code, `EV-${u.phoneE164.slice(-6)}`, 'jamais tiré du numéro');
        assert.ok(!code.includes(u.phoneE164.slice(-6)), 'aucune suite des chiffres du numéro');
        const drawn = await inspect(async (db) => (await db.query<{ c: string }>('SELECT public.referral_code_new() AS c FROM generate_series(1, 300)')).rows.map((r) => r.c));
        assert.equal(new Set(drawn).size, 300, 'tous distincts');
        for (const c of drawn) {
            assert.match(c, NEW_CODE, c);
            assert.doesNotMatch(c, /^EV-\d+$/, 'jamais la forme des anciens codes');
        }
    });

    test('2. migration rejouée : un ancien code EV-<chiffres> passe dans les alias, le compte reçoit un nouveau code', async () => {
        const legacy = await newBuyer('l13c1-code-ancien');
        const uuidCode = await newBuyer('l13c1-code-uuid');
        const sql = fs.readFileSync(MIGRATION, 'utf8');
        await inRolledBackTransaction(async (db) => {
            const old = `EV-${legacy.phoneE164.slice(-6)}9`;
            await db.query('UPDATE public.users SET referral_code = $1 WHERE id = $2', [old, legacy.userId]);
            await db.query('UPDATE public.users SET referral_code = $1 WHERE id = $2', ['EV-3FA9C2', uuidCode.userId]);
            await db.query(sql);
            const { rows } = await db.query<{ code: string; alias: string | null }>(
                `SELECT u.referral_code AS code, (SELECT a.code FROM public.referral_code_aliases a WHERE a.user_id = u.id) AS alias
                   FROM public.users u WHERE u.id = $1`, [legacy.userId]);
            assert.match(rows[0].code, NEW_CODE, 'nouveau code');
            assert.equal(rows[0].alias, old, 'ancien code gardé en alias');
            const { rows: r2 } = await db.query<{ code: string }>('SELECT referral_code AS code FROM public.users WHERE id = $1', [uuidCode.userId]);
            assert.equal(r2[0].code, 'EV-3FA9C2', 'code tiré de l’identifiant (aucun numéro) inchangé');
            const { rows: resolved } = await db.query<{ r: Row }>('SELECT public.referral_code_resolve($1) AS r', [old.toLowerCase()]);
            assert.deepEqual(resolved[0].r, { found: true, sponsor_id: legacy.userId, referral_status: 'STANDARD', legacy: true, label: null });
        });
    });

    test('3. ancien code (alias) : l’inscription client crée la relation au bon parrain ; la recherche le dit valable, sans prénom', async () => {
        const sponsor = await newBuyer('l13c1-code-alias', { firstName: 'Ndeye', lastName: 'Marraine' });
        const old = `EV-${sponsor.phoneE164.slice(-6)}7`;
        const { error } = await service.from('referral_code_aliases').insert({ code: old, user_id: sponsor.userId });
        assert.equal(error, null, `alias : ${error?.message}`);
        const flow = await registerClientFlow({ referralCode: old, headers: freshIp() });
        const { data: rel } = await service.from('referral_relationships').select('sponsor_id, referral_type').eq('referred_id', flow.userId!);
        assert.deepEqual(rel, [{ sponsor_id: sponsor.userId, referral_type: 'CLIENT_TO_CLIENT' }]);
        assert.deepEqual((await lookup(old)).body, { valid: true, sponsor: null }, 'ancien code : jamais le prénom (un numéro suffirait à le lire)');
    });
});

describe('13c-1 — GET /api/referrals/code', () => {
    test('4 a. code nouveau : « Awa D. » et rien d’autre ; inconnu : non valable ; compte suspendu : non valable', async () => {
        const sponsor = await newBuyer('l13c1-code-route', { firstName: 'Awa', lastName: 'Diop' });
        const code = await codeOf(sponsor.userId);
        const r = await lookup(code.toLowerCase());
        assert.equal(r.status, 200);
        assert.deepEqual(r.body, { valid: true, sponsor: 'Awa D.' });
        const text = JSON.stringify(r.body);
        for (const secret of [sponsor.phone9, sponsor.phoneE164, sponsor.userId, 'Diop']) assert.ok(!text.includes(secret), `rien de ${secret}`);
        assert.deepEqual((await lookup('EV-ZZZZZZ')).body, { valid: false });
        await service.from('users').update({ status: 'SUSPENDU' }).eq('id', sponsor.userId);
        assert.deepEqual((await lookup(code)).body, { valid: false }, 'compte suspendu : ne parraine plus');
        await service.from('users').update({ status: 'ACTIF' }).eq('id', sponsor.userId);
        assert.equal((await lookup('   ')).status, 400);
    });

    test('4 b. 31e vérification de la même adresse dans l’heure : 429', async () => {
        const headers = { 'x-forwarded-for': '203.0.113.250' };
        for (let i = 0; i < 30; i += 1) assert.equal((await lookup(`EV-TEST${i}`, headers)).status, 200, `essai ${i + 1}`);
        const refused = await lookup('EV-TEST99', headers);
        assert.equal(refused.status, 429, JSON.stringify(refused.body));
        assert.equal(refused.body.code, 'REFERRAL_CODE_RATE_LIMITED');
    });
});

describe('13c-1 — portefeuille : filleuls, taux réels, simulateur', () => {
    async function myStats(user: Buyer): Promise<Row> {
        const res = await myStatsRoute(authed('/api/referrals/my-stats', 'GET', user));
        assert.equal(res.status, 200);
        return (await res.json()) as Row;
    }

    test('5. filleuls clients et prestataires séparés, taux de chaque relation, prénom et initiale, jamais un numéro', async () => {
        const sponsor = await newBuyer('l13c1-stats-s', { firstName: 'Awa', lastName: 'Diop' });
        const client = await newBuyer('l13c1-stats-c', { firstName: 'Khady', lastName: 'Fall' });
        const provider = await newBuyer('l13c1-stats-p', { firstName: 'Moussa', lastName: 'Ndiaye' });
        await relate(sponsor, client, 'CLIENT_TO_CLIENT', { n1: 4, n2: 1.5 });
        await relate(sponsor, provider, 'CLIENT_TO_PRESTATAIRE', { n1: 7, n2: 2 });
        const body = await myStats(sponsor);
        const code = await codeOf(sponsor.userId);
        const appUrl = getServerEnv().NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
        assert.equal(body.providerLink, `${appUrl}/partner/register?ref=${code}`);
        assert.equal(body.referralLink, `${appUrl}/register?ref=${code}`, 'lien client inchangé');
        const refs = body.referrals as { clientCount: number; providerCount: number; clients: Row[]; providers: Row[] };
        assert.deepEqual([refs.clientCount, refs.providerCount], [1, 1]);
        assert.deepEqual([refs.clients[0].label, refs.clients[0].rateN1, refs.clients[0].rateN2], ['Khady F.', 4, 1.5], 'taux réel de la relation, pas la grille (5 %)');
        assert.deepEqual([refs.providers[0].label, refs.providers[0].rateN1, refs.providers[0].validated], ['Moussa N.', 7, false]);
        assert.equal((body.inviteRates as { client: Row }).client.level1, 5, 'prochaines invitations : grille actuelle');
        assert.equal((body.inviteRates as { provider: Row }).provider.level1, 7);
        const text = JSON.stringify(body);
        for (const secret of [client.phone9, client.phoneE164, provider.phone9, provider.phoneE164, 'Fall', 'Ndiaye']) {
            assert.ok(!text.includes(secret), `jamais servi : ${secret}`);
        }
    });

    test('6. simulateur : frais réels, opérateur le plus défavorable, taux prestataire du statut actuel (Ambassadeur : 10 %)', async () => {
        const sponsor = await newBuyer('l13c1-simu');
        const expected = async (price: number, rate: number): Promise<number> => inspect(async (db) => {
            const { rows } = await db.query<{ v: string }>(
                `SELECT public.fin_round_2(LEAST(
                        (public.finance_compute('TICKET', jsonb_build_array(jsonb_build_object('unit_price', $1::numeric, 'quantity', 1)), 'WAVE')->>'net_event_village_revenue')::numeric,
                        (public.finance_compute('TICKET', jsonb_build_array(jsonb_build_object('unit_price', $1::numeric, 'quantity', 1)), 'ORANGE_MONEY')->>'net_event_village_revenue')::numeric)
                        * $2::numeric / 100)::text AS v`, [String(price), String(rate)]);
            return cents(rows[0].v);
        });
        const sim = (await myStats(sponsor)).simulation as { rateN1: number; prices: Array<{ unitPrice: number; perTicket: number }> };
        assert.equal(sim.rateN1, 7);
        assert.deepEqual(sim.prices.map((p) => p.unitPrice), [2_000, 5_000, 10_000, 20_000]);
        for (const p of sim.prices) assert.equal(cents(p.perTicket), await expected(p.unitPrice, 7), `billet à ${p.unitPrice} F`);
        await service.from('users').update({ referral_status: 'AMBASSADEUR' }).eq('id', sponsor.userId);
        const amb = (await myStats(sponsor)).simulation as { rateN1: number; prices: Array<{ unitPrice: number; perTicket: number }> };
        assert.equal(amb.rateN1, 10);
        assert.equal(cents(amb.prices[1].perTicket), await expected(5_000, 10));
        console.log(`[L13C1] simulateur : 100 billets à 5 000 F → ${Math.round(sim.prices[1].perTicket * 100)} F (standard), ${Math.round(amb.prices[1].perTicket * 100)} F (Ambassadeur)`);
    });
});
