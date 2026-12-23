/**
 * Finition 3d, correctifs de la contre-vérification (T2 et T3) — coût de admin_session_code_valid().
 *
 * La version corrigée (migrations 20261120000007 et …08) lit en plus auth.sessions (T2) et admin_session_activity (T3) :
 * une seule requête, jointures sur clés primaires, STABLE. Mesure demandée : effet de ces lectures sur 1 000 appels.
 *
 * Jusqu'au lot B1 (C1), la mesure passait par une lecture REST de 1 000 lignes du journal, dont la règle appelait la
 * fonction à chaque ligne. Plus aucune règle ne l'appelle ainsi : une lecture de table ne l'évalue qu'une fois, et ne
 * mesurerait plus rien (contre-vérification du lot B1, I1). La mesure appelle donc is_superadmin() directement en SQL :
 * c'est la fonction que la règle du journal appelait à chaque ligne, et elle appelle admin_session_code_valid() à chaque
 * fois (décision de Fallou, 23/12/2026). Le seuil a été choisi pour cette chaîne ; admin_session_code_valid() mesurée
 * seule coûte plus du double de l'ancienne, sans régression (runs 1276 à 1278, docs/lot-b1-lecture-directe-rapport.md § 10).
 *
 *  - 1 000 appels de is_superadmin() en une requête (un par ligne de generate_series), avec le vrai jeton d'un Superadmin
 *    dont la session a passé le code : les 1 000 réponses doivent être vraies ; médiane de 15 requêtes, après 3
 *    d'échauffement ; trois séries alternées (après, avant), la meilleure médiane de chaque version ;
 *  - « avant » : la définition du lot 9 quinquies (20261112000011), posée dans la même transaction, toujours annulée ;
 *  - témoin : la même mesure, avec admin_session_code_valid() ralentie de 2 ms par appel, dépasse la borne. Sans lui, une mesure qui
 *    n'appellerait plus la fonction qu'une fois resterait verte.
 * Chiffres écrits au journal ([F3D-CV-MESURE]) et repris au rapport. Borne large (pas une mesure de performance fine) :
 * la version corrigée ne doit pas coûter plus du double de l'ancienne, plus 25 ms.
 * Fin de suite : assertFinition3dInvariants.
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import type { Client } from 'pg';
import { inRolledBackTransaction, inspect } from '../helpers/db';
import { assertFinition3dInvariants } from '../helpers/finition3d-invariants';
import { newAdmin, type TestAdmin } from './notif-helpers';

const CALLS = 1_000;
const RUNS = 15;
const WARMUP = 3;
const SERIES = 3;
const definition = (body: string): string => `CREATE OR REPLACE FUNCTION public.admin_session_code_valid()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $fn$
${body}
$fn$`;
const LOT9QQ_BODY = definition(`    SELECT COALESCE(EXISTS (
        SELECT 1
          FROM public.admin_session_codes c
         WHERE c.session_id = public.try_uuid(auth.jwt() ->> 'session_id')
           AND c.user_id = auth.uid()
           AND c.code_at > now() - interval '12 hours'
    ), FALSE);`);
const SLOW_BODY = definition('    SELECT pg_sleep(0.002) IS NOT NULL;');

let sa: TestAdmin;

before(async () => {
    sa = await newAdmin('f3dcv-mesure', [], { role: 'SUPERADMIN' });
});

after(async () => {
    await assertFinition3dInvariants('f3d-cv-rest-mesure');
});

/** Une requête, CALLS appels : la fonction est STABLE, sans paramètre, et Postgres l'évalue à chaque ligne. */
async function thousandCalls(c: Client): Promise<number> {
    const started = performance.now();
    const { rows } = await c.query<{ vrais: number }>(
        'SELECT count(*) FILTER (WHERE public.is_superadmin())::int AS vrais FROM generate_series(1, $1::int)', [CALLS]);
    const ms = performance.now() - started;
    assert.equal(rows[0].vrais, CALLS, `réponses vraies : ${rows[0].vrais} sur ${CALLS}`);
    return ms;
}

async function median(c: Client): Promise<number> {
    for (let i = 0; i < WARMUP; i++) await thousandCalls(c);
    const times: number[] = [];
    for (let i = 0; i < RUNS; i++) times.push(await thousandCalls(c));
    times.sort((a, b) => a - b);
    return times[Math.floor(times.length / 2)];
}

async function useToken(c: Client, claims: string): Promise<void> {
    await c.query(`SELECT set_config('request.jwt.claims', $1, TRUE)`, [claims]);
}

async function currentDefinition(): Promise<string> {
    return inspect(async (c) => String((await c.query(
        `SELECT pg_get_functiondef('public.admin_session_code_valid()'::regprocedure) AS d`)).rows[0].d));
}

describe('contre-vérification T2 et T3 : coût de admin_session_code_valid() sur 1 000 appels de is_superadmin()', () => {
    test('version corrigée : STABLE, une seule requête SQL, session encore ouverte et activité récente exigées', async () => {
        const meta = await inspect(async (c) => (await c.query(
            `SELECT p.provolatile, l.lanname FROM pg_proc p JOIN pg_language l ON l.oid = p.prolang
              WHERE p.oid = 'public.admin_session_code_valid()'::regprocedure`)).rows[0] as { provolatile: string; lanname: string });
        assert.deepEqual([meta.provolatile, meta.lanname], ['s', 'sql'], 'STABLE et en SQL (une requête)');
        const def = await currentDefinition();
        assert.match(def, /auth\.sessions/, 'T2 : session du jeton encore ouverte');
        assert.match(def, /admin_session_activity/, 'T3 : activité récente');
    });

    test('avant / après : meilleures médianes de 1 000 appels de is_superadmin() ; une version ralentie dépasse la borne', async () => {
        const fixed = await currentDefinition();
        const claims = Buffer.from(sa.accessToken.split('.')[1], 'base64url').toString('utf8');
        const seen = await inRolledBackTransaction(async (c) => {
            const answer = async (): Promise<unknown> => (await c.query('SELECT public.is_superadmin() AS v')).rows[0].v;
            await useToken(c, JSON.stringify({ ...JSON.parse(claims), session_id: '00000000-0000-4000-8000-000000000000' }));
            const unknownSession = await answer();
            await useToken(c, claims);
            const afters: number[] = [];
            const befores: number[] = [];
            for (let i = 0; i < SERIES; i++) {
                await c.query(fixed);
                afters.push(await median(c));
                await c.query(LOT9QQ_BODY);
                befores.push(await median(c));
            }
            console.log(`[F3D-CV-MESURE] séries : avant ${befores.map((n) => n.toFixed(1)).join(', ')} ms ; après ${afters.map((n) => n.toFixed(1)).join(', ')} ms`);
            const after3d = Math.min(...afters);
            const before3d = Math.min(...befores);
            await c.query(SLOW_BODY);
            const slow = await thousandCalls(c);
            return { unknownSession, after3d, before3d, slow };
        });
        assert.equal(await currentDefinition(), fixed, 'la version corrigée doit rester en place à l’identique');
        assert.equal(seen.unknownSession, false, 'témoin : la fonction lit bien la session du jeton');
        const limit = seen.before3d * 2 + 25;
        const delta = seen.after3d - seen.before3d;
        console.log(`[F3D-CV-MESURE] ${CALLS} appels de is_superadmin() (Superadmin) : médiane avant ${seen.before3d.toFixed(1)} ms, après ${seen.after3d.toFixed(1)} ms, écart ${delta >= 0 ? '+' : ''}${delta.toFixed(1)} ms (${((delta / seen.before3d) * 100).toFixed(0)} %) ; borne ${limit.toFixed(1)} ms ; version ralentie ${seen.slow.toFixed(1)} ms`);
        assert.ok(seen.slow > limit, `témoin : une version ralentie de 2 ms par appel doit dépasser la borne (${seen.slow.toFixed(1)} ms contre ${limit.toFixed(1)} ms)`);
        assert.ok(seen.after3d <= limit, `version corrigée trop lente : ${seen.after3d.toFixed(1)} ms contre ${seen.before3d.toFixed(1)} ms`);
    });
});
