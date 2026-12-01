/**
 * Lot « Légal B » — les cinq migrations du lot (repérées par « _llegalb_ ») se rejouent sans erreur, deux fois de plus dans
 * une transaction annulée ; aucun BEGIN ni COMMIT. Droits : fonctions publiques NOUVELLES au rôle de service seul ;
 * fonction private à aucun rôle de l'API ; table du compte rendu fermée à la REST. La recopie notif_preference_enabled
 * garde ses droits d'origine (CREATE OR REPLACE) : tests/security/r3-fonctions-rpc.test.ts et la garde des recopies.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_llegalb_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_llegalb_journal.sql', '_llegalb_avis.sql', '_llegalb_anonymisation.sql', '_llegalb_conservation.sql', '_llegalb_grand_livre.sql'];
const PUBLIC_FUNCTIONS = ['audit_user_row_minimal', 'notif_optional_consent_set', 'account_anonymize_personal', 'audit_is_money', 'retention_money_anonymize',
    'retention_purge', 'retention_partner_documents_due', 'retention_partner_documents_done', 'retention_schedule_check'];

describe('Lot « Légal B » — migrations', () => {
    test('cinq migrations du lot, dans l’ordre, dans l’intervalle 20270116', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270116\d{6}_llegalb_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits : publiques au rôle de service seul ; private à personne ; compte rendu fermé ; déclencheur du grand livre', async () => {
        await inRolledBackTransaction(async (c) => {
            const { rows: pub } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                        EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a WHERE a.grantee = 0) AS pub
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname = ANY ($1) ORDER BY p.proname`, [PUBLIC_FUNCTIONS]);
            assert.deepEqual([...new Set(pub.map((r) => r.proname))].sort(), [...PUBLIC_FUNCTIONS].sort());
            for (const r of pub) assert.deepEqual([r.proname, r.anon, r.auth, r.pub, r.svc], [r.proname, false, false, false, true]);
            const { rows: priv } = await c.query<{ anon: boolean; auth: boolean; svc: boolean }>(
                `SELECT has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace WHERE n.nspname = 'private' AND p.proname = 'finance_ledger_frozen'`);
            assert.deepEqual(priv, [{ anon: false, auth: false, svc: false }]);
            const { rows: t } = await c.query<{ anon: boolean; auth: boolean; rls: boolean; rules: string }>(
                `SELECT has_table_privilege('anon', 'public.retention_purge_runs', 'SELECT') AS anon,
                        has_table_privilege('authenticated', 'public.retention_purge_runs', 'SELECT') AS auth,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.retention_purge_runs'::regclass) AS rls,
                        (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND tablename = 'retention_purge_runs')::text AS rules`);
            assert.deepEqual(t[0], { anon: false, auth: false, rls: true, rules: '0' });
            const { rows: trg } = await c.query<{ n: string }>(
                `SELECT count(*)::text AS n FROM pg_trigger WHERE tgname = 'trg_finance_ledger_frozen' AND tgrelid = 'public.finance_ledger'::regclass`);
            assert.equal(trg[0].n, '1');
            const { rows: cols } = await c.query<{ column_name: string }>(
                `SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users'
                    AND column_name IN ('optional_consent_at', 'anonymized_at') ORDER BY column_name`);
            assert.deepEqual(cols.map((r) => r.column_name), ['anonymized_at', 'optional_consent_at']);
        });
    });
});
