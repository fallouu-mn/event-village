/**
 * Lot 12e-1 — migration des statistiques des commandes (repérée par « _l12e1_ », jamais par son numéro ; appliquée nulle
 * part avant la fusion) :
 *  - après toutes les migrations de main (lots 12a à 12d compris), dans l'intervalle 20270105… ;
 *  - sans BEGIN ni COMMIT, rejouée deux fois de plus sans erreur dans une transaction annulée ;
 *  - fonctions NOUVELLES seulement : aucune fonction déjà définie par une migration antérieure n'est recréée (aucune recopie,
 *    donc ni order_quote_compute, ni les recopies du 12d) ; aucune écriture de données, aucun droit de table ni règle changés ;
 *  - publiques (order_stats_partner, order_stats_admin) au seul rôle de service, aides private à aucun rôle de l'API ;
 *    chaque fonction SECURITY DEFINER a son search_path ;
 *  - index : ceux déclarés, partiels, présents après application.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l12e1_') && f.endsWith('.sql')).sort();
const PUBLIC_FUNCTIONS = ['order_stats_partner', 'order_stats_admin'];
const PRIVATE_FUNCTIONS = ['order_stats_pct', 'order_stats_change', 'order_stats_period', 'order_stats_figures', 'order_stats_detail', 'order_stats_watch'];
const INDEXES = ['idx_orders_stats_partner', 'idx_orders_stats_venue', 'idx_orders_stats_received', 'idx_orders_stats_handover_partner',
    'idx_orders_stats_handover', 'idx_finance_ledger_stats_partner', 'idx_finance_ledger_stats', 'idx_refunds_created'];

const strip = (sql: string): string => sql.replace(/--[^\n]*/g, '');
const definedFunctions = (sql: string): string[] =>
    [...strip(sql).matchAll(/CREATE\s+OR\s+REPLACE\s+FUNCTION\s+([a-z_]+)\.([a-z_0-9]+)\s*\(/gi)].map((m) => `${m[1]}.${m[2]}`);

describe('Lot 12e-1 — migration des statistiques', () => {
    test('une migration, 20270105…, après toutes celles de main', () => {
        assert.deepEqual(FILES, ['20270105000001_l12e1_statistiques.sql']);
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.includes('20261228000007_l12d_cv_correctifs.sql'));
        assert.ok(all.filter((f) => f < FILES[0]).includes('20261228000007_l12d_cv_correctifs.sql'), 'après le lot 12d');
    });

    test('fonctions nouvelles seulement (aucune recopie) ; aucune écriture de données, de droit de table ni de règle', () => {
        const sql = fs.readFileSync(path.join(DIR, FILES[0]), 'utf8');
        const mine = definedFunctions(sql);
        assert.deepEqual(mine.sort(), [...PUBLIC_FUNCTIONS.map((f) => `public.${f}`), ...PRIVATE_FUNCTIONS.map((f) => `private.${f}`)].sort());
        const before = new Set(fs.readdirSync(DIR).filter((f) => f.endsWith('.sql') && f < FILES[0])
            .flatMap((f) => definedFunctions(fs.readFileSync(path.join(DIR, f), 'utf8'))));
        for (const f of mine) assert.ok(!before.has(f), `${f} existe déjà : recopie interdite dans ce lot`);
        const top = strip(sql).replace(/\$\$[\s\S]*?\$\$/g, '');
        assert.doesNotMatch(top, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, 'ni BEGIN ni COMMIT');
        assert.doesNotMatch(top, /\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE|CREATE\s+POLICY|DROP\s+POLICY|GRANT\s+[A-Z, ]+\s+ON\s+(TABLE\s+)?public\.)/i,
            'aucune donnée, colonne, règle ni droit de table');
        assert.doesNotMatch(strip(sql), /order_quote_compute/, 'order_quote_compute jamais touchée');
        // Corps des fonctions : lecture seule
        for (const body of [...strip(sql).matchAll(/\$\$([\s\S]*?)\$\$/g)].map((m) => m[1])) {
            assert.doesNotMatch(body, /\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|set_config)\b/i, 'fonction de lecture seulement');
        }
        for (const f of PUBLIC_FUNCTIONS) {
            assert.match(top, new RegExp(`REVOKE ALL ON FUNCTION public\\.${f}\\(jsonb\\) FROM PUBLIC, anon, authenticated;`));
            assert.match(top, new RegExp(`GRANT EXECUTE ON FUNCTION public\\.${f}\\(jsonb\\) TO service_role;`));
        }
        for (const f of PRIVATE_FUNCTIONS) {
            assert.match(top, new RegExp(`REVOKE ALL ON FUNCTION private\\.${f}\\([^)]*\\) FROM PUBLIC, anon, authenticated, service_role;`));
            assert.doesNotMatch(top, new RegExp(`GRANT [^;]*private\\.${f}\\b`));
        }
        for (const m of strip(sql).matchAll(/CREATE OR REPLACE FUNCTION[\s\S]*?AS \$\$/g)) {
            assert.match(m[0], /SET search_path = public/, `search_path fixé : ${m[0].slice(0, 80)}`);
        }
    });

    test('rejouée deux fois de plus sans erreur ; droits et index en base', async () => {
        const sql = fs.readFileSync(path.join(DIR, FILES[0]), 'utf8');
        await inRolledBackTransaction(async (c) => {
            await c.query(sql);
            await c.query(sql);
            const { rows } = await c.query<{ schema: string; name: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean; definer: boolean; cfg: string[] | null }>(
                `SELECT n.nspname AS schema, p.proname AS name, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon,
                        has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth, has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                        EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a WHERE a.grantee = 0) AS pub,
                        p.prosecdef AS definer, p.proconfig AS cfg
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname IN ('public', 'private') AND p.proname LIKE 'order\\_stats\\_%' ORDER BY 1, 2`);
            assert.equal(rows.length, PUBLIC_FUNCTIONS.length + PRIVATE_FUNCTIONS.length, JSON.stringify(rows.map((r) => r.name)));
            for (const r of rows) {
                const expected = r.schema === 'public' ? [false, false, false, true] : [false, false, false, false];
                assert.deepEqual([r.name, r.anon, r.auth, r.pub, r.svc], [r.name, ...expected], `${r.schema}.${r.name}`);
                if (r.definer) assert.ok((r.cfg ?? []).some((x) => x.startsWith('search_path=')), `${r.name} : search_path`);
            }
            const idx = await c.query<{ indexname: string; indexdef: string }>(
                `SELECT indexname, indexdef FROM pg_indexes WHERE schemaname = 'public' AND indexname = ANY ($1)`, [INDEXES]);
            assert.deepEqual(idx.rows.map((r) => r.indexname).sort(), [...INDEXES].sort());
            for (const r of idx.rows.filter((x) => x.indexname !== 'idx_refunds_created')) assert.match(r.indexdef, / WHERE /, `${r.indexname} partiel`);
        });
    });
});

describe('Lot 12e-1, correctifs après contre-vérification — migration 02 (T1b, T2, T4)', () => {
    const CV = fs.readdirSync(DIR).filter((f) => f.includes('_l12e1cv_') && f.endsWith('.sql')).sort();

    test('une migration 20270105000002, après celle du lot ; une recopie (registre du lot 13-0) et deux fonctions nouvelles ; lecture seule', () => {
        assert.deepEqual(CV, ['20270105000002_l12e1cv_correctifs.sql']);
        assert.ok(CV[0] > FILES[0], 'après la migration du lot');
        const sql = fs.readFileSync(path.join(DIR, CV[0]), 'utf8');
        assert.deepEqual(definedFunctions(sql), ['public.finance_partner_summary', 'public.order_partners_search', 'public.order_partner_period_figures']);
        const before = new Set(fs.readdirSync(DIR).filter((f) => f.endsWith('.sql') && f < CV[0])
            .flatMap((f) => definedFunctions(fs.readFileSync(path.join(DIR, f), 'utf8'))));
        assert.ok(before.has('public.finance_partner_summary'), 'finance_partner_summary : recopie');
        for (const f of ['public.order_partners_search', 'public.order_partner_period_figures']) assert.ok(!before.has(f), `${f} : nouvelle`);
        for (const f of ['order_partners_search', 'order_partner_period_figures']) {
            assert.match(sql, new RegExp(`REVOKE ALL ON FUNCTION public\\.${f}\\(jsonb\\) FROM PUBLIC, anon, authenticated;`));
            assert.match(sql, new RegExp(`GRANT EXECUTE ON FUNCTION public\\.${f}\\(jsonb\\) TO service_role;`));
        }
        const top = strip(sql).replace(/\$\$[\s\S]*?\$\$/g, '');
        assert.doesNotMatch(top, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, 'ni BEGIN ni COMMIT');
        assert.doesNotMatch(top, /\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|ALTER\s+TABLE|CREATE\s+POLICY)\b/i, 'aucune donnée, aucune règle');
        assert.doesNotMatch(top, /GRANT [^;]*(anon|authenticated)/i, 'rien pour anon ni authenticated');
        assert.doesNotMatch(top, /\b(GRANT|REVOKE)\b[^;]*finance_partner_summary/i, 'droits de finance_partner_summary inchangés');
        for (const body of [...strip(sql).matchAll(/\$\$([\s\S]*?)\$\$/g)].map((m) => m[1])) {
            assert.doesNotMatch(body, /\b(INSERT\s+INTO|UPDATE\s+public\.|DELETE\s+FROM|EXECUTE|set_config)\b/i, 'lecture seule, aucun SQL dynamique');
        }
    });

    test('rejouée deux fois de plus sans erreur ; droits : rôle de service seul', async () => {
        const sql = fs.readFileSync(path.join(DIR, CV[0]), 'utf8');
        await inRolledBackTransaction(async (c) => {
            await c.query(sql);
            await c.query(sql);
            const { rows } = await c.query<{ anon: boolean; auth: boolean; svc: boolean; cfg: string[] | null; definer: boolean }>(
                `SELECT has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc, p.proconfig AS cfg, p.prosecdef AS definer
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname IN ('finance_partner_summary', 'order_partners_search', 'order_partner_period_figures')`);
            assert.equal(rows.length, 3);
            for (const r of rows) {
                assert.deepEqual([r.anon, r.auth, r.svc, r.definer], [false, false, true, true]);
                assert.ok((r.cfg ?? []).some((x) => x.startsWith('search_path=')));
            }
        });
    });
});
