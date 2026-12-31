/**
 * Lot P1-bis (docs/audit/lot-p1bis.md) — les deux migrations du lot se rejouent sans rien changer ; droits des fonctions et des
 * tables internes ; le script de vérification donné à Fallou dit OK partout, et ÉCHEC quand un point est défait.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import type { Client } from 'pg';
import { inRolledBackTransaction, inspect } from '../helpers/db';

const FILES = ['20270317000001_lp1bis_versements.sql', '20270317000002_lp1bis_paiements.sql'];
const SQL = FILES.map((f) => fs.readFileSync(`supabase/migrations/${f}`, 'utf8'));
const SCRIPT = fs.readFileSync('supabase/hotfix/2026-12-30-paiement-p1bis/03-verification.sql', 'utf8');
const NEW = ['cashout_admin_repay', 'cashout_alert_clear', 'cashout_unanswered', 'cashouts_known_transactions', 'cashouts_to_check', 'payment_review_close', 'task_deferred_record'];
const COPIED = ['cashout_admin_decide', 'cashout_admin_not_sent', 'cashout_second_transaction', 'cashout_settle', 'cashouts_effects_resume', 'finance_admin_waiting', 'payment_release'];
const PRIVATE = ['cashout_alerts_close', 'cashout_outcome_conflict', 'cashout_second_transaction_guard', 'cashout_transaction_taken', 'payment_review_restore_items'];
const TABLES = ['cashout_alerts', 'payment_watch', 'task_watch'];

const failures = async (c: Client): Promise<string[]> =>
    (await c.query<{ point: string; statut: string }>(SCRIPT)).rows.filter((r) => r.statut !== 'OK').map((r) => r.point);

describe('Lot P1-bis — migrations', () => {
    test('sans BEGIN ni COMMIT, rejouées deux fois sans erreur : mêmes fonctions, mêmes droits, même déclencheur', async () => {
        for (const [i, sql] of SQL.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            const snap = async () => ({
                functions: (await c.query(
                    `SELECT p.pronamespace::regnamespace::text AS ns, p.proname, md5(pg_get_functiondef(p.oid)) AS def, p.proacl::text AS acl FROM pg_proc p
                      WHERE p.pronamespace IN ('public'::regnamespace, 'private'::regnamespace) AND p.proname = ANY ($1) ORDER BY 1, 2`, [[...NEW, ...COPIED, ...PRIVATE, 'notif_cashouts_notify']])).rows,
                triggers: (await c.query(`SELECT tgname, pg_get_triggerdef(oid) AS def, tgenabled FROM pg_trigger WHERE tgrelid = 'public.cashouts'::regclass AND NOT tgisinternal ORDER BY 1`)).rows,
                columns: (await c.query(`SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = 'public' AND table_name = ANY ($1) ORDER BY 1, 2`, [TABLES])).rows,
            });
            const before = await snap();
            assert.equal(before.functions.length, NEW.length + COPIED.length + PRIVATE.length + 1);
            for (let i = 0; i < 2; i++) for (const sql of SQL) await c.query(sql);
            assert.deepEqual(await snap(), before);
        });
    });

    test('fonctions réservées au rôle de service, aides internes fermées ; tables lues par lui seul, écrites par les fonctions seules', async () => {
        await inspect(async (c) => {
            const rights = async (ns: string, names: string[]) => (await c.query(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p WHERE p.pronamespace = $1::regnamespace AND p.proname = ANY ($2) ORDER BY 1`, [ns, names])).rows;
            const served = [...NEW, ...COPIED].sort();
            assert.deepEqual(await rights('public', served), served.map((proname) => ({ proname, anon: false, auth: false, svc: true })));
            for (const r of await rights('private', PRIVATE)) assert.deepEqual([r.anon, r.auth], [false, false], r.proname);
            for (const table of TABLES) {
                for (const [role, lit, ecrit] of [['anon', false, false], ['authenticated', false, false], ['service_role', true, false]] as const) {
                    const { rows: [r] } = await c.query(`SELECT has_table_privilege($1, $2, 'SELECT') AS lit, has_table_privilege($1, $2, 'INSERT, UPDATE, DELETE') AS ecrit`, [role, `public.${table}`]);
                    assert.deepEqual(r, { lit, ecrit }, `${table} ${role}`);
                }
            }
        });
    });

    /** Fonctions définies par les deux fichiers : schéma, nom, empreinte du corps. */
    const defined = SQL.flatMap((sql) => Array.from(sql.replaceAll('\r', '').matchAll(/^CREATE OR REPLACE FUNCTION (public|private)\.(\w+)\([\s\S]*?^AS \$\$([\s\S]*?)\$\$;$/gm),
        (m) => `('${m[1]}', '${m[2]}', '${createHash('md5').update(m[3], 'utf8').digest('hex')}')`));

    test('script de vérification : une empreinte par fonction des deux fichiers, aucune de moins, toutes justes', () => {
        assert.equal(defined.length, NEW.length + COPIED.length + PRIVATE.length + 1);
        assert.deepEqual(Array.from(SCRIPT.matchAll(/\('(?:public|private)', '\w+', '[0-9a-f]{32}'\)/g), (m) => m[0]), defined);
    });

    test('script de vérification : OK partout ; ÉCHEC si un droit est rendu, le blocage coupé ou un avis changé', async () => {
        assert.doesNotMatch(SCRIPT.replace(/^--.*$/gm, ''), /\b(INSERT|DELETE|ALTER|CREATE|DROP|GRANT|REVOKE)\b|\bUPDATE\s+public\./, 'lecture seule');
        await inRolledBackTransaction(async (c) => {
            assert.deepEqual(await failures(c), []);
            await c.query('GRANT SELECT ON public.cashout_alerts TO authenticated');
            await c.query('GRANT EXECUTE ON FUNCTION public.payment_review_close(jsonb) TO anon');
            await c.query('ALTER TABLE public.cashouts DISABLE TRIGGER trg_cashouts_second_transaction_guard');
            await c.query(`UPDATE public.notification_types SET admin_permission = 'payments.read' WHERE type = 'ADMIN_PAYMENT_TASK_LATE'`);
            assert.deepEqual(await failures(c), ['1. fonction conforme au fichier, réservée au serveur : public.payment_review_close', '2. seconde transaction : le blocage est gardé par la base',
                '4. table interne : cashout_alerts : RLS active, aucune règle, lecture du serveur seul', '5. avis aux administrateurs : ADMIN_PAYMENT_TASK_LATE']);
        });
    });

    // M-2 : les six défauts que l'ancien script laissait passer (docs/audit/cv-lot-p1bis.md), puis deux des corrections
    const DEFECTS: ReadonlyArray<readonly [what: string, fn: string, from: string, to: string]> = [
        ['mot de passe retiré', 'public.payment_review_close', 'IF NOT private.admin_password_fresh(', 'IF false AND NOT private.admin_password_fresh('],
        ['statut SamirPay retiré', 'public.payment_review_close', "OR p->>'provider_status' IS DISTINCT FROM 'SUCCESS'", ''],
        ['STALE_ATTEMPT coupé', 'public.cashout_admin_decide', "IF (p->>'seen_attempt') IS DISTINCT FROM c.attempt_count::text", 'IF false AND c.attempt_count::text IS NULL'],
        ['UNDER_REVIEW coupé', 'public.payment_release', 'WHERE w.payment_id = p_payment_id AND w.review_at IS NOT NULL', 'WHERE false'],
        ['avis d’une issue contraire retiré', 'public.cashout_settle', "PERFORM private.cashout_outcome_conflict(v_row.id, 'CONTRARY',", "PERFORM jsonb_build_array(v_row.id, 'CONTRARY',"],
        ['incertain dit échoué soldé tout seul', 'public.cashout_settle', "IF v_row.status = 'INCERTAIN' AND p_outcome = 'ECHOUE' THEN", 'IF false THEN'],
        ['« Marquer vérifié » sans preuve', 'public.cashout_alert_clear', "IF v_state IS DISTINCT FROM 'SUCCESS' THEN", 'IF false THEN'],
        ['« Marquer versé » avec l’identifiant d’un autre versement', 'public.cashout_admin_decide', 'IF private.cashout_transaction_taken(c.id, v_ref) THEN', 'IF false THEN'],
        ['« Marquer vérifié » avec la preuve d’un autre versement', 'public.cashout_alert_clear', 'IF private.cashout_transaction_taken(c.id, v_trans) THEN', 'IF false THEN'],
    ];
    test('script de vérification : ÉCHEC pour chaque contrôle retiré d’une fonction, et pour une aide interne ouverte aux sessions', async () => {
        const blocks = SQL.flatMap((sql) => Array.from(sql.replaceAll('\r', '').matchAll(/^CREATE OR REPLACE FUNCTION (\S+?)\([\s\S]*?\$\$;$/gm), (m) => [m[1], m[0]] as const));
        for (const [what, fn, from, to] of DEFECTS) {
            const sql = blocks.find(([name]) => name === fn)?.[1] ?? '';
            assert.equal(sql.split(from).length, 2, `${what} : texte trouvé une fois dans ${fn}`);
            await inRolledBackTransaction(async (c) => {
                await c.query(sql.replace(from, () => to));
                assert.deepEqual(await failures(c), [`1. fonction conforme au fichier, réservée au serveur : ${fn}`], what);
            });
        }
        await inRolledBackTransaction(async (c) => {
            await c.query('GRANT EXECUTE ON FUNCTION private.payment_review_restore_items(uuid) TO authenticated');
            assert.deepEqual(await failures(c), ['1. fonction conforme au fichier, interne à la base : private.payment_review_restore_items']);
        });
    });
});
