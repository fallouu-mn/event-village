/**
 * Lot 12d — les sept migrations du lot (repérées par « _l12d_ », jamais par leur numéro : renommage possible au-dessus
 * d'un autre lot ; appliquées nulle part avant la fusion) se rejouent sans
 * erreur : appliquées deux fois de plus dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques nouvelles et recopiées au rôle de service seulement (ni anon, ni authenticated, ni
 * PUBLIC) ; aides du schéma private à aucun rôle de l'API (clé de service comprise) ; tables nouvelles (order_issues,
 * order_closure_keeps) fermées à anon et authenticated ; colonnes nouvelles de products (allergens, spice_level) non
 * lisibles par la REST (droits par colonne du lot 12c). Correctifs après contre-vérification : orders lisible par
 * authenticated (et anon, sans aucune règle de lecture) sans les colonnes internes du lot ni les auteurs des étapes
 * (droits par colonne), order_state_history sans actor_id ; règle orders_read sans lecture par un administrateur (T1a, T2). Les recopies (aucune ligne
 * perdue) sont contrôlées sans base par tests/parcours/l12d-statique.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l12d_') && f.endsWith('.sql')).sort();

const PUBLIC_FUNCTIONS = [
    // nouvelles
    'order_courier_day', 'order_courier_invitation_view', 'order_delivery_step', 'order_watch_tick', 'order_absence_decide',
    'order_issue_report', 'order_issue_close', 'order_admin_list', 'order_admin_view', 'order_closure_orders', 'order_closure_keep',
    'order_venue_pause', 'order_partner_pauses', 'order_product_details_set',
    // nouvelles (correctifs après contre-vérification)
    'order_admin_cancel', 'order_partner_cash', 'order_cash_remit',
    // recopiées
    'order_view', 'order_payable_refusal', 'order_quote', 'order_create_checked', 'order_venue_menu',
];
const PRIVATE_FUNCTIONS = [
    'order_person_short', 'order_courier_status_notify', 'order_admin_allowed', 'order_admin_role', 'order_closure_hits',
    'order_closure_notify', 'order_close_apply', 'order_pause_refusal', 'order_refund_payment',
];
// Suffixes des migrations du lot, dans l'ordre (le numéro peut changer)
const SUFFIXES = ['_l12d_schema.sql', '_l12d_livreur.sql', '_l12d_absence_signalement.sql', '_l12d_administration.sql',
    '_l12d_fermetures_pause.sql', '_l12d_avis.sql', '_l12d_cv_correctifs.sql'];
// Colonnes d'orders fermées à la REST du client (T2) : colonnes internes du lot et auteurs des étapes
const ORDERS_CLOSED = ['delivery_calls', 'last_call_at', 'absent_reported_at', 'absent_wait_until', 'absent_escalated_at',
    'absent_decision', 'absent_decided_at', 'absent_decided_by', 'refund_payer', 'at_door_at', 'cash_remitted_at',
    'cash_remitted_by', 'cancelled_by', 'onsite_recorded_by', 'courier_user_id',
    'commission_rate', 'partner_fault', 'code_hash']; // trois dernières fermées au lot B3 (20270314000002_lb3_colonnes.sql)

describe('Lot 12d — migrations', () => {
    test('sept migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^\d{14}_l12d_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20261226000003_l12b_garde_prix.sql'), 'après les migrations du 12b');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits en base : publiques au rôle de service seul ; private à personne ; tables et colonnes nouvelles fermées à la REST', async () => {
        await inRolledBackTransaction(async (c) => {
            const { rows: pub } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                        EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a WHERE a.grantee = 0) AS pub
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname = ANY ($1) ORDER BY p.proname`, [PUBLIC_FUNCTIONS]);
            assert.deepEqual(pub.map((r) => r.proname).sort(), [...PUBLIC_FUNCTIONS].sort());
            for (const r of pub) assert.deepEqual([r.proname, r.anon, r.auth, r.pub, r.svc], [r.proname, false, false, false, true]);
            const { rows: priv } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'private' AND p.proname = ANY ($1) ORDER BY p.proname`, [PRIVATE_FUNCTIONS]);
            assert.deepEqual(priv.map((r) => r.proname).sort(), [...PRIVATE_FUNCTIONS].sort());
            for (const r of priv) assert.deepEqual([r.proname, r.anon, r.auth, r.svc], [r.proname, false, false, false]);
            const { rows: tables } = await c.query<{ t: string; anon: boolean; auth: boolean; rls: boolean }>(
                `SELECT t, has_table_privilege('anon', t, 'SELECT') AS anon, has_table_privilege('authenticated', t, 'SELECT') AS auth,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = t::regclass) AS rls
                   FROM unnest(ARRAY['public.order_issues', 'public.order_closure_keeps']) AS t`);
            for (const r of tables) assert.deepEqual([r.t, r.anon, r.auth, r.rls], [r.t, false, false, true]);
            const { rows: cols } = await c.query<{ col: string; anon: boolean; auth: boolean }>(
                `SELECT col, has_column_privilege('anon', 'public.products', col, 'SELECT') AS anon,
                        has_column_privilege('authenticated', 'public.products', col, 'SELECT') AS auth
                   FROM unnest(ARRAY['allergens', 'spice_level']) AS col`);
            const { rows: vcols } = await c.query<{ col: string; anon: boolean; auth: boolean }>(
                `SELECT col, has_column_privilege('anon', 'public.venues', col, 'SELECT') AS anon,
                        has_column_privilege('authenticated', 'public.venues', col, 'SELECT') AS auth
                   FROM unnest(ARRAY['orders_paused_until', 'orders_paused_by', 'orders_paused_at', 'orders_pause_end_notified']) AS col`);
            for (const r of vcols) assert.deepEqual([r.col, r.anon, r.auth], [r.col, false, false]);
            for (const r of cols) assert.deepEqual([r.col, r.anon, r.auth], [r.col, false, false]);
            // T1a, T2 : orders et order_state_history, droits par colonne ; plus aucun droit de table pour la REST
            const { rows: ord } = await c.query<{ col: string; anon: boolean; auth: boolean }>(
                `SELECT column_name AS col, has_column_privilege('anon', 'public.orders', column_name, 'SELECT') AS anon,
                        has_column_privilege('authenticated', 'public.orders', column_name, 'SELECT') AS auth
                   FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'orders' ORDER BY column_name`);
            // anon : mêmes colonnes (aucune règle de lecture pour anon : aucune ligne)
            for (const r of ord) assert.deepEqual([r.col, r.anon, r.auth], [r.col, !ORDERS_CLOSED.includes(r.col), !ORDERS_CLOSED.includes(r.col)]);
            const { rows: tbl } = await c.query<{ o_anon: boolean; o_auth: boolean; h_anon: boolean; h_auth: boolean; h_actor: boolean; h_to: boolean }>(
                `SELECT has_table_privilege('anon', 'public.orders', 'SELECT') AS o_anon, has_table_privilege('authenticated', 'public.orders', 'SELECT') AS o_auth,
                        has_table_privilege('anon', 'public.order_state_history', 'SELECT') AS h_anon,
                        has_table_privilege('authenticated', 'public.order_state_history', 'SELECT') AS h_auth,
                        has_column_privilege('authenticated', 'public.order_state_history', 'actor_id', 'SELECT') AS h_actor,
                        has_column_privilege('authenticated', 'public.order_state_history', 'to_state', 'SELECT') AS h_to`);
            assert.deepEqual(tbl[0], { o_anon: false, o_auth: false, h_anon: false, h_auth: false, h_actor: false, h_to: true });
            const { rows: anonRules } = await c.query<{ n: string }>(
                `SELECT count(*)::text AS n FROM pg_policies WHERE schemaname = 'public' AND tablename IN ('orders', 'order_state_history')
                    AND cmd IN ('SELECT', 'ALL') AND (roles @> ARRAY['anon']::name[] OR roles @> ARRAY['public']::name[])`);
            assert.equal(anonRules[0].n, '0', 'aucune règle de lecture pour anon : aucune ligne servie');
            const { rows: pol } = await c.query<{ qual: string }>(
                `SELECT qual FROM pg_policies WHERE schemaname = 'public' AND tablename = 'orders' AND policyname = 'orders_read'`);
            assert.equal(pol.length, 1);
            assert.doesNotMatch(pol[0].qual, /is_admin/, 'orders_read : plus de lecture par un administrateur');
            // Pause : aucune écriture REST sur venues (RLS active, aucune règle d'écriture), seulement order_venue_pause
            const { rows: venues } = await c.query<{ rls: boolean; writes: string }>(
                `SELECT (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.venues'::regclass) AS rls,
                        (SELECT count(*) FROM pg_policies WHERE schemaname = 'public' AND tablename = 'venues' AND cmd IN ('UPDATE', 'INSERT', 'DELETE', 'ALL'))::text AS writes`);
            assert.deepEqual([venues[0].rls, venues[0].writes], [true, '0'], 'aucune écriture REST de la pause');
        });
    });
});
