/**
 * Lot « Ajustements du cahier des charges » — les cinq migrations du lot (repérées par « _lcdc_ ») se rejouent sans erreur :
 * appliquées deux fois de plus dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques nouvelles et recopiées au rôle de service seul (ni anon, ni authenticated, ni
 * PUBLIC) ; fonctions du schéma private à aucun rôle de l'API ; réglage « abonnement obligatoire » coupé par défaut ;
 * contraintes de l'acompte fixe et du taux billet ; rejeu sans seconde ligne d'historique des offres.
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/audit/lot13-0-recopies-generales.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_lcdc_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_lcdc_abonnement_facultatif.sql', '_lcdc_ambassadeur.sql', '_lcdc_acompte_fixe.sql', '_lcdc_guichet_wave_om.sql', '_lcdc_activite_client.sql'];

const PUBLIC_FUNCTIONS = [
    'admin_subscription_required_set', 'partner_offline_sales_by_method', 'client_activity_summary',
    // recopiées
    'subscription_state', 'subscription_daily', 'admin_subscription_trial_set', 'admin_subscription_grant', 'calculate_referral_commissions',
    'order_venue_settings_set', 'order_quote_compute', 'order_venue_menu', 'counter_sale', 'pilotage_compute_cash',
];
const PRIVATE_FUNCTIONS = ['subscription_blocked', 'subscription_plans_unlimited', 'subscription_trial_days'];

describe('Lot « Ajustements du cahier des charges » — migrations', () => {
    test('cinq migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270210\d{6}_lcdc_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        const before = all.filter((f) => f < FILES[0]);
        assert.ok(before.some((f) => f.includes('_l13bcv_')), 'après les migrations de la contre-vérification du lot 13b');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur ; rejeu sans nouvelle ligne d’historique des offres', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            const count = async () => Number((await c.query<{ n: string }>(`SELECT count(*) AS n FROM public.subscription_plan_changes WHERE reason LIKE 'Décision du 05/12%'`)).rows[0].n);
            for (const sql of sqls) await c.query(sql);
            const once = await count();
            for (const sql of sqls) await c.query(sql);
            assert.equal(await count(), once, 'offres déjà sans limite : rien de réécrit');
        });
    });

    test('droits, réglage coupé par défaut, contraintes', async () => {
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

            const { rows: def } = await c.query<{ d: string; nullable: string }>(
                `SELECT column_default AS d, is_nullable AS nullable FROM information_schema.columns
                  WHERE table_schema = 'public' AND table_name = 'subscription_settings' AND column_name = 'subscription_required'`);
            assert.deepEqual(def[0], { d: 'false', nullable: 'NO' }, 'abonnement obligatoire : coupé par défaut');

            const { rows: chk } = await c.query<{ conname: string; def: string }>(
                `SELECT conname, pg_get_constraintdef(oid) AS def FROM pg_constraint
                  WHERE conname IN ('venues_order_deposit_amount_lcdc', 'referral_config_rate_n2_ticket_lcdc') ORDER BY conname`);
            assert.deepEqual(chk.map((r) => r.conname), ['referral_config_rate_n2_ticket_lcdc', 'venues_order_deposit_amount_lcdc']);
            assert.match(chk[1].def, /order_deposit_amount >= 1/);
            assert.match(chk[1].def, /order_deposit_percent IS NULL/);
            assert.match(chk[0].def, /rate_n2_ticket >= .*0.* AND .*rate_n2_ticket <= .*100/);
        });
    });
});
