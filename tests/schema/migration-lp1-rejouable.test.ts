/**
 * Lot P1 (docs/audit/lot-p1.md) — les deux migrations du lot se rejouent sans rien changer ; droits des fonctions et de
 * payment_watch ; le script de vérification donné à Fallou dit OK partout, et ÉCHEC quand un point est défait.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import type { Client } from 'pg';
import { inRolledBackTransaction, inspect } from '../helpers/db';

const FILES = ['20270316000001_lp1_versements.sql', '20270316000002_lp1_suivi_paiements.sql'];
const SQL = FILES.map((f) => fs.readFileSync(`supabase/migrations/${f}`, 'utf8'));
/** Lot P1-bis : redéfinit trois fonctions du lot P1 ; rejouée après lui, comme à l'application. */
const LATER = ['20270317000001_lp1bis_versements.sql', '20270317000002_lp1bis_paiements.sql'].map((f) => fs.readFileSync(`supabase/migrations/${f}`, 'utf8'));
const SCRIPT = fs.readFileSync('supabase/hotfix/2026-12-30-paiement-p1/03-verification.sql', 'utf8');
const FUNCTIONS = ['cashout_second_transaction', 'cashout_settle', 'cashouts_effects_resume', 'payment_reconcile_failed', 'payment_reconcile_ok', 'payment_review_mark', 'payments_reconcile_alert', 'payments_reconcile_due'];

/** Points du script qui ne disent pas OK ; le point 5 dépend des données laissées par les autres suites. */
const failures = async (c: Client): Promise<string[]> =>
    (await c.query<{ point: string; statut: string }>(SCRIPT)).rows.filter((r) => r.statut !== 'OK' && !r.point.startsWith('5.')).map((r) => r.point);

describe('Lot P1 — migrations', () => {
    test('sans BEGIN ni COMMIT, rejouées deux fois sans erreur, mêmes fonctions et mêmes droits', async () => {
        for (const [i, sql] of SQL.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            const snap = async () => (await c.query(
                `SELECT p.proname, md5(pg_get_functiondef(p.oid)) AS def, p.proacl::text AS acl FROM pg_proc p
                  WHERE p.pronamespace = 'public'::regnamespace AND p.proname = ANY ($1) ORDER BY 1`, [[...FUNCTIONS, 'cashout_finalize']])).rows;
            const before = await snap();
            assert.equal(before.length, FUNCTIONS.length + 1);
            for (let i = 0; i < 2; i++) for (const sql of SQL) await c.query(sql);
            for (const sql of LATER) await c.query(sql);
            assert.deepEqual(await snap(), before);
        });
    });

    test('fonctions réservées au rôle de service ; payment_watch lue par lui seul, écrite par les fonctions seules', async () => {
        await inspect(async (c) => {
            const { rows } = await c.query(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p WHERE p.pronamespace = 'public'::regnamespace AND p.proname = ANY ($1) ORDER BY 1`, [FUNCTIONS]);
            assert.deepEqual(rows, FUNCTIONS.map((proname) => ({ proname, anon: false, auth: false, svc: true })));
            for (const [role, lit, ecrit] of [['anon', false, false], ['authenticated', false, false], ['service_role', true, false]] as const) {
                const { rows: [r] } = await c.query(`SELECT has_table_privilege($1, 'public.payment_watch', 'SELECT') AS lit, has_table_privilege($1, 'public.payment_watch', 'INSERT, UPDATE, DELETE') AS ecrit`, [role]);
                assert.deepEqual(r, { lit, ecrit }, role);
            }
        });
    });

    test('script de vérification : OK partout ; ÉCHEC si un droit est rendu, un avis retiré ou une fonction supprimée', async () => {
        assert.doesNotMatch(SCRIPT.replace(/^--.*$/gm, ''), /\b(INSERT|UPDATE|DELETE|ALTER|CREATE|DROP|GRANT|REVOKE)\b/, 'lecture seule');
        await inRolledBackTransaction(async (c) => {
            assert.deepEqual(await failures(c), []);
            await c.query('GRANT SELECT ON public.payment_watch TO authenticated');
            await c.query('GRANT EXECUTE ON FUNCTION public.payment_reconcile_ok(uuid) TO anon');
            await c.query('DROP FUNCTION public.payments_reconcile_alert()');
            await c.query(`UPDATE public.notification_types SET admin_permission = 'payments.read' WHERE type = 'ADMIN_PAYMENTS_STUCK'`);
            assert.deepEqual(await failures(c), ['1. fonction réservée au serveur : payment_reconcile_ok', '1. fonction réservée au serveur : payments_reconcile_alert',
                '3. au plus une alerte de paiements en échec par heure', '3. suivi des paiements : RLS active, aucune règle, lecture du serveur seul', '4. avis aux administrateurs : ADMIN_PAYMENTS_STUCK']);
        });
    });
});
