/**
 * Lot « Légal A » — les six migrations du lot (repérées par « _llegala_ », jamais par leur numéro) se rejouent sans erreur :
 * appliquées deux fois de plus dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT ; version 1.0 des textes
 * jamais doublée ni modifiée par le rejeu.
 * Droits en base : fonctions publiques NOUVELLES au rôle de service seul (ni anon, ni authenticated, ni PUBLIC) ; fonctions
 * du schéma private à aucun rôle de l'API (clé de service comprise) ; tables du lot fermées à la REST (RLS active, aucune
 * règle, aucune lecture par anon ou authenticated). Les deux recopies (ticket_postponement_refund_open,
 * private.event_table_postponement_window) gardent leurs droits d'origine (CREATE OR REPLACE) : contrôlées par
 * tests/security/r3-fonctions-rpc.test.ts et par la garde des recopies du 13-0.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_llegala_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_llegala_informations.sql', '_llegala_textes.sql', '_llegala_acceptations.sql', '_llegala_remboursements.sql', '_llegala_signalements.sql', '_llegala_recus.sql'];

const PUBLIC_FUNCTIONS = [
    'legal_setting_set', 'legal_launch_check', 'legal_current_version', 'legal_document_publish', 'legal_has_accepted_current',
    'legal_acceptance_record', 'legal_acceptance_link_payment', 'event_city_key', 'event_city_changed_since', 'business_days_shift',
    'hall_retract_window', 'hall_reservation_retract', 'refund_overdue_alert', 'content_report_permission', 'content_report_can_handle',
    'content_report_target_title', 'content_report_create', 'content_report_handle', 'payment_receipt',
];
const PRIVATE_FUNCTIONS = ['legal_settings_log', 'legal_documents_frozen', 'legal_acceptances_guard', 'event_city_changes_log', 'hall_reservation_retract_stamp'];
const TABLES = ['legal_settings', 'legal_settings_history', 'legal_documents', 'legal_acceptances', 'event_city_changes', 'refund_overdue_alerts', 'content_reports'];

describe('Lot « Légal A » — migrations', () => {
    test('six migrations du lot, dans l’ordre, dans l’intervalle 20270115, après celles du 13c-1', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270115\d{6}_llegala_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).some((f) => f.includes('_l13c1_')), 'après les migrations du 13c-1');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur ; textes 1.0 intacts', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        const out = await inRolledBackTransaction(async (c) => {
            const snap = async () => (await c.query<{ kind: string; version: string; h: string }>(
                `SELECT kind, version, md5(content) AS h FROM public.legal_documents ORDER BY kind, version`)).rows;
            const before = await snap();
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
            return { before, after: await snap() };
        });
        assert.deepEqual(out.after, out.before);
        // Lot 13g-1 : la confidentialité est aussi publiée en v1.1 (suppression du compte) ; les textes 1.0 restent intacts.
        assert.deepEqual(out.before.map((r) => [r.kind, r.version]), [['CONDITIONS', '1.0'], ['CONFIDENTIALITE', '1.0'], ['CONFIDENTIALITE', '1.1'], ['MENTIONS', '1.0']]);
    });

    test('droits : nouvelles fonctions publiques au rôle de service seul ; private à personne ; tables fermées', async () => {
        await inRolledBackTransaction(async (c) => {
            const { rows: pub } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                        EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a WHERE a.grantee = 0) AS pub
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname = ANY ($1) ORDER BY p.proname`, [PUBLIC_FUNCTIONS]);
            assert.deepEqual([...new Set(pub.map((r) => r.proname))].sort(), [...PUBLIC_FUNCTIONS].sort());
            for (const r of pub) assert.deepEqual([r.proname, r.anon, r.auth, r.pub, r.svc], [r.proname, false, false, false, true]);
            const { rows: priv } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'private' AND p.proname = ANY ($1) ORDER BY p.proname`, [PRIVATE_FUNCTIONS]);
            assert.deepEqual(priv.map((r) => r.proname).sort(), [...PRIVATE_FUNCTIONS].sort());
            for (const r of priv) assert.deepEqual([r.proname, r.anon, r.auth, r.svc], [r.proname, false, false, false]);
            for (const t of TABLES) {
                const { rows } = await c.query<{ anon: boolean; auth: boolean; rls: boolean; rules: string }>(
                    `SELECT has_table_privilege('anon', $1, 'SELECT') AS anon, has_table_privilege('authenticated', $1, 'SELECT') AS auth,
                            (SELECT relrowsecurity FROM pg_class WHERE oid = $1::regclass) AS rls,
                            (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND tablename = $2)::text AS rules`, [`public.${t}`, t]);
                assert.deepEqual(rows[0], { anon: false, auth: false, rls: true, rules: '0' }, t);
            }
            const { rows: types } = await c.query<{ type: string }>(
                `SELECT type FROM public.notification_types WHERE type IN ('ADMIN_REFUND_OVERDUE', 'ADMIN_CONTENT_REPORTED', 'CONTENT_REPORT_RECEIVED') ORDER BY type`);
            assert.deepEqual(types.map((r) => r.type), ['ADMIN_CONTENT_REPORTED', 'ADMIN_REFUND_OVERDUE', 'CONTENT_REPORT_RECEIVED']);
        });
    });
});
