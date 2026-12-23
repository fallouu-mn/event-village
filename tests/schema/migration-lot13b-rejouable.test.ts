/**
 * Lot 13b — les trois migrations du lot (repérées par « _l13b_ ») se rejouent sans erreur : appliquées deux fois de plus
 * dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques nouvelles et recopiées au rôle de service seul (ni anon, ni authenticated, ni
 * PUBLIC) ; fonctions du schéma private à aucun rôle de l'API ; tables nouvelles en RLS, fermées à anon, les commandes
 * lisibles par un compte connecté (règle : sa propre fiche) mais jamais écrites ; forfaits de la consigne présents ;
 * contraintes du grand livre (compte MISE_EN_AVANT, jamais retirable) et des paiements ; deux avis enregistrés.
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/audit/lot13-0-recopies-generales.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l13b_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_l13b_cible.sql', '_l13b_mise_en_avant.sql', '_l13b_diffusion_admin.sql'];

const PUBLIC_FUNCTIONS = [
    'promotion_payment_start', 'promotion_payment_confirm', 'promotion_rank', 'promotion_daily', 'promotion_partner_view',
    'promotion_admin_view', 'admin_promotion_plan_save', 'admin_promotion_settings_save', 'admin_promotion_grant', 'admin_promotion_extend',
    // compléments de Fallou : retrait d'un forfait, page publique des offres
    'admin_promotion_plan_remove', 'admin_offers_visibility_set',
    // recopiée
    'payment_receipt',
];
const PRIVATE_FUNCTIONS = [
    'promotion_plans_initial', 'promotion_today', 'promotion_max_slots', 'promotion_day_text', 'promotion_event_refusal',
    'promotion_release_stale', 'promotion_days_refusal', 'promotion_next_free', 'promotion_days_take', 'promotion_lock',
    'promotion_quote_for', 'promotion_day_counts', 'promotion_admin_refusal',
];
const CLOSED_TABLES = ['promotion_plans', 'promotion_settings', 'promotion_admin_actions', 'promotion_days', 'promotion_reminders'];

describe('Lot 13b — migrations', () => {
    test('trois migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270206\d{6}_l13b_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20270205000001_ltheme_rappels_favoris.sql'), 'après la migration du thème (05/02)');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits, tables, forfaits, grand livre, paiements et avis', async () => {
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

            for (const t of CLOSED_TABLES) {
                const { rows } = await c.query<{ anon: boolean; auth: boolean; rls: boolean }>(
                    `SELECT has_table_privilege('anon', $1, 'SELECT') AS anon, has_table_privilege('authenticated', $1, 'SELECT') AS auth,
                            (SELECT relrowsecurity FROM pg_class WHERE oid = $1::regclass) AS rls`, [`public.${t}`]);
                assert.deepEqual(rows[0], { anon: false, auth: false, rls: true }, t);
            }
            const { rows: po } = await c.query<{ anon: boolean; read: boolean; ins: boolean; upd: boolean; del: boolean; rls: boolean; rules: string }>(
                `SELECT has_table_privilege('anon', 'public.promotion_orders', 'SELECT') AS anon,
                        -- Lot B3 (F10) : lecture colonne par colonne, sans l'auteur d'une période offerte
                        has_column_privilege('authenticated', 'public.promotion_orders', 'plan_code', 'SELECT')
                            AND NOT has_column_privilege('authenticated', 'public.promotion_orders', 'granted_by', 'SELECT') AS read,
                        has_table_privilege('authenticated', 'public.promotion_orders', 'INSERT') AS ins,
                        has_table_privilege('authenticated', 'public.promotion_orders', 'UPDATE') AS upd,
                        has_table_privilege('authenticated', 'public.promotion_orders', 'DELETE') AS del,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.promotion_orders'::regclass) AS rls,
                        (SELECT string_agg(cmd, ',') FROM pg_policies WHERE schemaname = 'public' AND tablename = 'promotion_orders') AS rules`);
            assert.deepEqual(po[0], { anon: false, read: true, ins: false, upd: false, del: false, rls: true, rules: 'SELECT' });

            const { rows: plans } = await c.query<{ code: string; name: string; days: number; price: string }>(
                `SELECT code, name, days, price FROM public.promotion_plans WHERE code IN ('J3', 'J7', 'J14') ORDER BY days`);
            assert.deepEqual(plans.map((r) => [r.code, r.name, r.days, Number(r.price)]),
                [['J3', '3 jours', 3, 5000], ['J7', '7 jours', 7, 10000], ['J14', '14 jours', 14, 18000]], 'forfaits de la consigne');
            // Complément 1 : durée de 1 à 30 jours (plus d'unicité sur la durée), nom unique (casse et espaces ignorés)
            const { rows: pc } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.promotion_plans'::regclass AND contype IN ('c', 'u')`);
            assert.ok(pc.some((r) => /days >= 1\) AND \(days <= 30/.test(r.def)), JSON.stringify(pc));
            assert.ok(!pc.some((r) => /^UNIQUE \(days\)$/.test(r.def)), 'deux forfaits peuvent avoir la même durée');
            const { rows: ix } = await c.query<{ def: string }>(`SELECT indexdef AS def FROM pg_indexes WHERE indexname = 'idx_promotion_plans_name'`);
            assert.match(ix[0]?.def ?? '', /UNIQUE INDEX[\s\S]*lower\(btrim\(name\)\)/);
            // Complément 2 : page publique des offres visible par défaut
            const { rows: so } = await c.query<{ public_offers_visible: boolean }>(`SELECT public_offers_visible FROM public.subscription_settings WHERE id`);
            assert.deepEqual(so, [{ public_offers_visible: true }]);
            const { rows: st } = await c.query<{ max_slots: number }>(`SELECT max_slots FROM public.promotion_settings`);
            assert.equal(st.length, 1);

            const { rows: chk } = await c.query<{ conname: string; def: string }>(
                `SELECT conname, pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.finance_ledger'::regclass
                    AND conname IN ('finance_ledger_account_kind_check', 'finance_ledger_mise_en_avant_l13b') ORDER BY conname`);
            assert.equal(chk.length, 2, JSON.stringify(chk));
            assert.match(chk.find((r) => r.conname === 'finance_ledger_account_kind_check')!.def, /ORGANISATEUR[\s\S]*ABONNEMENT[\s\S]*MISE_EN_AVANT/);
            const { rows: wd } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.withdrawals'::regclass AND contype = 'c' AND pg_get_constraintdef(oid) LIKE '%account_kind%'`);
            assert.ok(wd.length > 0 && wd.every((r) => !r.def.includes('MISE_EN_AVANT')), 'aucun retrait possible sur le compte « mise en avant »');
            const { rows: pay } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.payments'::regclass AND conname = 'payments_promotion_l13b'`);
            assert.equal(pay.length, 1);
            assert.match(pay[0].def, /partner_id IS NULL[\s\S]*event_id IS NULL/);

            const { rows: nt } = await c.query<{ type: string; channels: string[]; night_policy: string; family: string }>(
                `SELECT type, channels, night_policy, family FROM public.notification_types WHERE type IN ('PROMOTION_ENDING', 'PROMOTION_ENDED') ORDER BY type`);
            assert.deepEqual(nt.map((r) => [r.type, [...r.channels].sort(), r.night_policy, r.family]), [
                ['PROMOTION_ENDED', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
                ['PROMOTION_ENDING', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
            ]);
        });
    });
});
