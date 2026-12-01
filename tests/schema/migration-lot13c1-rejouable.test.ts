/**
 * Lot 13c-1 — les trois migrations du lot (repérées par « _l13c1_ », jamais par leur numéro) se rejouent sans erreur :
 * appliquées deux fois de plus dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques nouvelles et recopiées au rôle de service seul (ni anon, ni authenticated, ni PUBLIC) ;
 * fonctions du schéma private à aucun rôle de l'API (clé de service comprise) ; table referral_code_aliases fermée à la REST
 * (RLS active, aucune règle) ; clés d'unicité des commissions, déclencheur de l'avis de validation et type d'avis présents.
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/parcours/l13c1-statique.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l13c1_') && f.endsWith('.sql')).sort();
// Correctifs après la contre-vérification (modification signalée) : quatrième migration, aides des comptes liés
const SUFFIXES = ['_l13c1_codes.sql', '_l13c1_inscription.sql', '_l13c1_commissions.sql', '_l13c1_comptes_lies.sql'];

const PUBLIC_FUNCTIONS = [
    // nouvelles
    'referral_code_new', 'referral_code_resolve', 'referral_provider_simulation',
    // recopiées
    'set_referral_code_on_insert', 'partner_register_finalize', 'calculate_referral_commissions', 'fin_referral_on_refund',
];
const PRIVATE_FUNCTIONS = ['referral_person_label', 'notif_referral_signup', 'notif_referral_provider_validated', 'referral_own_purchase', 'referral_links'];

describe('Lot 13c-1 — migrations', () => {
    test('quatre migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^\d{14}_l13c1_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20261230000007_avis_cv_anonymisation.sql'), 'après les migrations du lot avis');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits : publiques au rôle de service seul ; private à personne ; alias fermés ; index, déclencheur, type d’avis', async () => {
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
            const { rows: t } = await c.query<{ anon: boolean; auth: boolean; rls: boolean; rules: string }>(
                `SELECT has_table_privilege('anon', 'public.referral_code_aliases', 'SELECT') AS anon,
                        has_table_privilege('authenticated', 'public.referral_code_aliases', 'SELECT') AS auth,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.referral_code_aliases'::regclass) AS rls,
                        (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND tablename = 'referral_code_aliases')::text AS rules`);
            assert.deepEqual(t[0], { anon: false, auth: false, rls: true, rules: '0' });
            const { rows: idx } = await c.query<{ indexname: string; indexdef: string }>(
                `SELECT indexname, indexdef FROM pg_indexes WHERE schemaname = 'public' AND tablename = 'referral_commissions'
                    AND indexname IN ('uq_referral_commissions_side', 'uq_referral_commissions_sponsor') ORDER BY indexname`);
            assert.equal(idx.length, 2, JSON.stringify(idx));
            for (const r of idx) assert.match(r.indexdef, /UNIQUE INDEX[\s\S]*WHERE[\s\S]*kind = 'COMMISSION'[\s\S]*replaces_id IS NULL/, r.indexname);
            const { rows: trg } = await c.query<{ n: string }>(
                `SELECT count(*)::text AS n FROM pg_trigger WHERE tgname = 'trg_referral_provider_validated_notify' AND tgrelid = 'public.partners'::regclass`);
            assert.equal(trg[0].n, '1');
            const { rows: nt } = await c.query<{ channels: string[]; night_policy: string }>(
                `SELECT channels, night_policy FROM public.notification_types WHERE type = 'REFERRAL_PROVIDER_VALIDATED'`);
            assert.deepEqual(nt.map((r) => [[...r.channels].sort(), r.night_policy]), [[['IN_APP', 'PUSH'], 'DEFER']]);
            const { rows: col } = await c.query<{ d: string }>(
                `SELECT column_default AS d FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'referral_commissions' AND column_name = 'side'`);
            assert.match(col[0].d, /'BUYER'/, 'côté acheteur par défaut (commissions d’avant le lot)');
        });
    });
});
