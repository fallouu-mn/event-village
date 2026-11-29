/**
 * Lot 13c-1, correctifs de la contre-vérification — la migration du lot (repérée par « _l13c1cv_ ») se rejoue sans erreur
 * (appliquée deux fois de plus dans une transaction annulée), sans BEGIN ni COMMIT, sans GRANT ni EXECUTE ; elle vient
 * après les trois migrations du lot 13c-1 ; les deux fonctions recopiées restent au rôle de service seul.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l13c1cv_') && f.endsWith('.sql')).sort();

describe('Lot 13c-1, correctifs — migration', () => {
    test('une migration, après celles du lot 13c-1, sans BEGIN, COMMIT, GRANT ni EXECUTE', () => {
        assert.deepEqual(FILES, ['20270111000001_l13c1cv_correctifs.sql']);
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20270110000003_l13c1_commissions.sql'));
        const sql = fs.readFileSync(path.join(DIR, FILES[0]), 'utf8').replace(/--.*$/gm, '');
        assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im);
        assert.doesNotMatch(sql, /\bGRANT\b/i);
        assert.doesNotMatch(sql, /\bEXECUTE\b/i);
    });

    test('appliquée deux fois de plus sans erreur ; droits des deux recopies : rôle de service seul', async () => {
        const sql = fs.readFileSync(path.join(DIR, FILES[0]), 'utf8');
        await inRolledBackTransaction(async (c) => {
            await c.query(sql);
            await c.query(sql);
            const { rows } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon,
                        has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname IN ('calculate_referral_commissions', 'partner_register_finalize') ORDER BY 1`);
            assert.deepEqual(rows.map((r) => [r.proname, r.anon, r.auth, r.svc]),
                [['calculate_referral_commissions', false, false, true], ['partner_register_finalize', false, false, true]]);
        });
    });
});
