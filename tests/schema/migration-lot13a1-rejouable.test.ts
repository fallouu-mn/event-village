/**
 * Lot 13a-1 — les quatre migrations du lot (repérées par « _l13a1_ ») se rejouent sans erreur : appliquées deux fois de
 * plus dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques nouvelles et recopiées au rôle de service seul (ni anon, ni authenticated, ni
 * PUBLIC) ; fonctions du schéma private à aucun rôle de l'API ; tables nouvelles en RLS, fermées à anon, la table des
 * périodes lisible par un compte connecté (règle : sa propre fiche) mais jamais écrite ; offres du cahier présentes ;
 * contraintes du grand livre (compte ABONNEMENT) ; déclencheurs du blocage ; quatre avis enregistrés.
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/audit/lot13-0-recopies-generales.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l13a1_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_l13a1_offres.sql', '_l13a1_abonnements.sql', '_l13a1_blocage.sql', '_l13a1_rappels_admin.sql'];

const PUBLIC_FUNCTIONS = [
    'subscription_state', 'subscription_quote', 'subscription_payment_start', 'subscription_payment_confirm', 'subscription_daily',
    'subscription_partner_view', 'admin_subscription_overview', 'admin_subscription_partner_search', 'admin_subscription_plan_save',
    'admin_subscription_trial_set', 'admin_subscription_grant',
    // recopiées
    'activate_partner_trial',
];
const PRIVATE_FUNCTIONS = [
    'subscription_plans_initial', 'subscription_chain_end', 'subscription_blocked', 'subscription_quote_for', 'subscription_phone_hash',
    'subscription_trial_days', 'subscription_trial_used', 'partner_trial_on_validation', 'subscription_offer_guard', 'subscription_limit_guard',
    'subscription_guard_event_status', 'subscription_guard_ticket_category', 'subscription_guard_hall', 'subscription_guard_venue',
    'subscription_guard_product', 'subscription_admin_refusal', 'subscription_reason',
];
const CLOSED_TABLES = ['subscription_settings', 'subscription_plan_changes', 'subscription_trial_grants', 'subscription_reminders'];

describe('Lot 13a-1 — migrations', () => {
    test('quatre migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270125\d{6}_l13a1_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20270116000005_llegalb_grand_livre.sql'), 'après les migrations du lot « Légal B »');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            // Lot 13b (modification signalée au rapport) : les écritures MISE_EN_AVANT d'un lot postérieur (laissées par les
            // suites qui tournent avant) ne passent pas la contrainte de compte que ce lot repose ; retirées dans la seule
            // transaction annulée, le rejeu de ce lot reste complet et strict. Le déclencheur « une écriture du grand livre ne
            // se supprime pas » (lot légal B) est suspendu le temps de ce retrait, dans la même transaction annulée (comme
            // cycle-invariant et canaux-invariant), puis rétabli avant le rejeu
            await c.query('ALTER TABLE public.finance_ledger DISABLE TRIGGER USER');
            await c.query(`DELETE FROM public.finance_ledger WHERE account_kind = 'MISE_EN_AVANT'`);
            await c.query('ALTER TABLE public.finance_ledger ENABLE TRIGGER USER');
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits, tables, offres, grand livre, déclencheurs et avis', async () => {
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
            const { rows: ps } = await c.query<{ anon: boolean; read: boolean; ins: boolean; upd: boolean; del: boolean; rls: boolean; rules: string }>(
                `SELECT has_table_privilege('anon', 'public.partner_subscriptions', 'SELECT') AS anon,
                        -- Lot B3 (F10) : lecture colonne par colonne, sans l'auteur d'une période offerte
                        has_column_privilege('authenticated', 'public.partner_subscriptions', 'plan_name', 'SELECT')
                            AND NOT has_column_privilege('authenticated', 'public.partner_subscriptions', 'granted_by', 'SELECT') AS read,
                        has_table_privilege('authenticated', 'public.partner_subscriptions', 'INSERT') AS ins,
                        has_table_privilege('authenticated', 'public.partner_subscriptions', 'UPDATE') AS upd,
                        has_table_privilege('authenticated', 'public.partner_subscriptions', 'DELETE') AS del,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.partner_subscriptions'::regclass) AS rls,
                        (SELECT string_agg(cmd, ',') FROM pg_policies WHERE schemaname = 'public' AND tablename = 'partner_subscriptions') AS rules`);
            assert.deepEqual(ps[0], { anon: false, read: true, ins: false, upd: false, del: false, rls: true, rules: 'SELECT' });

            const { rows: plans } = await c.query<{ code: string; price: string; price_quarterly: string }>(
                `SELECT code, price, price_quarterly FROM public.subscription_plans WHERE code IN ('STARTER', 'BUSINESS', 'PREMIUM') ORDER BY price`);
            assert.deepEqual(plans.map((r) => [r.code, Number(r.price), Number(r.price_quarterly)]),
                [['STARTER', 2500, 7500], ['BUSINESS', 5000, 15000], ['PREMIUM', 10000, 30000]], 'offres du cahier (§26)');

            const { rows: chk } = await c.query<{ conname: string; def: string }>(
                `SELECT conname, pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.finance_ledger'::regclass
                    AND conname IN ('finance_ledger_account_kind_check', 'finance_ledger_abonnement_l13a1') ORDER BY conname`);
            assert.equal(chk.length, 2, JSON.stringify(chk));
            assert.match(chk.find((r) => r.conname === 'finance_ledger_account_kind_check')!.def, /ORGANISATEUR[\s\S]*PARRAINAGE[\s\S]*ABONNEMENT/);
            const { rows: wd } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid = 'public.withdrawals'::regclass AND contype = 'c' AND pg_get_constraintdef(oid) LIKE '%account_kind%'`);
            assert.ok(wd.length > 0 && wd.every((r) => !r.def.includes('ABONNEMENT')), 'aucun retrait possible sur le compte « abonnements »');

            const { rows: trg } = await c.query<{ tgname: string }>(
                `SELECT tgname FROM pg_trigger WHERE NOT tgisinternal AND tgname IN ('trg_event_status_history_subscription', 'trg_ticket_categories_subscription',
                    'trg_halls_subscription', 'trg_venues_subscription', 'trg_products_subscription', 'trg_partners_trial_on_validation') ORDER BY tgname`);
            assert.equal(trg.length, 6, JSON.stringify(trg));

            const { rows: nt } = await c.query<{ type: string; channels: string[]; night_policy: string; family: string }>(
                `SELECT type, channels, night_policy, family FROM public.notification_types WHERE type LIKE 'SUBSCRIPTION\\_%' AND type <> 'SUBSCRIPTION_ACTIVATED' ORDER BY type`);
            assert.deepEqual(nt.map((r) => [r.type, [...r.channels].sort(), r.night_policy, r.family]), [
                ['SUBSCRIPTION_EXPIRED', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
                ['SUBSCRIPTION_EXPIRING', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
                ['SUBSCRIPTION_TRIAL_ENDED', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
                ['SUBSCRIPTION_TRIAL_ENDING', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER', 'ESSENTIAL'],
            ]);
        });
    });
});
