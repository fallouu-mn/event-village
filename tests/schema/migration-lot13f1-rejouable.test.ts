/**
 * Lot 13f-1 — les trois migrations du lot (repérées par « _l13f1_ ») se rejouent sans erreur : appliquées deux fois de plus
 * dans une transaction annulée, dans l'ordre ; aucun BEGIN ni COMMIT.
 * Droits en base : fonctions publiques des campagnes au rôle de service seul (ni anon, ni authenticated, ni PUBLIC) ;
 * fonctions du schéma private à aucun rôle de l'API ; tables du lot en RLS, fermées à anon et aux comptes connectés, jamais
 * écrites par le rôle de service en direct (lecture seule ; les écritures passent par les fonctions) ; clé de signature des
 * liens d'arrêt illisible ; réglages par défaut de la consigne (plage 9 h-20 h, bornée à 7 h-22 h) ; types de notification.
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/audit/lot13-0-recopies-generales.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_l13f1_') && f.endsWith('.sql')).sort();
const SUFFIXES = ['_l13f1_campagnes_schema.sql', '_l13f1_campagnes_fonctions.sql', '_l13f1_recopies.sql'];

const PUBLIC_FUNCTIONS = [
    'campaign_confirm', 'campaign_control', 'campaign_list', 'campaign_partner_quota_set', 'campaign_preview', 'campaign_save',
    'campaign_sender_set', 'campaign_settings_get', 'campaign_settings_set', 'campaign_stop', 'campaign_tick',
];
const PRIVATE_FUNCTIONS = [
    'campaign_audience', 'campaign_audience_clean', 'campaign_buyers', 'campaign_channel_ok', 'campaign_channels', 'campaign_claim_check',
    'campaign_fcfa', 'campaign_fold', 'campaign_identity_refusal', 'campaign_in_window', 'campaign_int', 'campaign_is_manager',
    'campaign_is_superadmin', 'campaign_names_client', 'campaign_now', 'campaign_num', 'campaign_partner_name', 'campaign_partner_of',
    'campaign_partner_week', 'campaign_reason', 'campaign_refusal', 'campaign_sms_month', 'campaign_stop_code', 'campaign_stop_sign',
    'campaign_targets', 'campaign_text', 'campaign_window_message', 'campaign_sender_reserved',
];
const TABLES = [
    'campaign_settings', 'campaign_senders', 'campaigns', 'campaign_recipients', 'campaign_stop_codes', 'campaign_partner_blocks',
    'campaign_stop_events', 'campaign_partner_quotas',
];

describe('Lot 13f-1 — migrations', () => {
    test('trois migrations du lot, dans l’ordre, après celles de main', () => {
        assert.equal(FILES.length, SUFFIXES.length, FILES.join(', '));
        FILES.forEach((f, i) => assert.ok(/^20270212\d{6}_l13f1_/.test(f) && f.endsWith(SUFFIXES[i]), `${f} : ${SUFFIXES[i]} attendu`));
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20270210000005_lcdc_activite_client.sql'), 'après les migrations des ajustements du cahier (10/02)');
    });

    test('sans BEGIN ni COMMIT, appliquées deux fois de plus sans erreur', async () => {
        const sqls = FILES.map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'));
        for (const [i, sql] of sqls.entries()) assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, FILES[i]);
        await inRolledBackTransaction(async (c) => {
            for (const sql of sqls) await c.query(sql);
            for (const sql of sqls) await c.query(sql);
        });
    });

    test('droits, tables, clé de signature, réglages et types de notification', async () => {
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
            assert.deepEqual([...new Set(priv.map((r) => r.proname))].sort(), [...PRIVATE_FUNCTIONS].sort());
            for (const r of priv) assert.deepEqual([r.proname, r.anon, r.auth, r.svc], [r.proname, false, false, false]);

            for (const t of TABLES) {
                const { rows } = await c.query<{ anon: boolean; auth: boolean; svc_read: boolean; svc_write: boolean; rls: boolean }>(
                    `SELECT has_table_privilege('anon', $1, 'SELECT') AS anon, has_table_privilege('authenticated', $1, 'SELECT') AS auth,
                            has_table_privilege('service_role', $1, 'SELECT') AS svc_read,
                            has_table_privilege('service_role', $1, 'INSERT') OR has_table_privilege('service_role', $1, 'UPDATE')
                              OR has_table_privilege('service_role', $1, 'DELETE') AS svc_write,
                            (SELECT relrowsecurity FROM pg_class WHERE oid = $1::regclass) AS rls`, [`public.${t}`]);
                assert.deepEqual(rows[0], { anon: false, auth: false, svc_read: true, svc_write: false, rls: true }, t);
            }
            // Aucune table du lot n'est une jonction pour PostgREST (clé primaire ou contrainte unique qui porte à la fois une
            // clé vers users et une clé vers partners) : sinon « partners?select=users(...) » devient ambigu (PGRST201)
            const { rows: junctions } = await c.query<{ rel: string }>(
                `SELECT k.conrelid::regclass::text AS rel FROM pg_constraint k
                  WHERE k.contype IN ('p', 'u') AND k.conrelid = ANY ($1::regclass[])
                    AND EXISTS (SELECT 1 FROM pg_constraint f WHERE f.conrelid = k.conrelid AND f.contype = 'f'
                                  AND f.confrelid = 'public.users'::regclass AND f.conkey <@ k.conkey)
                    AND EXISTS (SELECT 1 FROM pg_constraint f WHERE f.conrelid = k.conrelid AND f.contype = 'f'
                                  AND f.confrelid = 'public.partners'::regclass AND f.conkey <@ k.conkey)`, [TABLES.map((t) => `public.${t}`)]);
            assert.deepEqual(junctions, [], 'table de jonction entre users et partners');
            const { rows: key } = await c.query<{ anon: boolean; auth: boolean; svc: boolean }>(
                `SELECT has_table_privilege('anon', 'private.campaign_stop_key', 'SELECT') AS anon,
                        has_table_privilege('authenticated', 'private.campaign_stop_key', 'SELECT') AS auth,
                        has_table_privilege('service_role', 'private.campaign_stop_key', 'SELECT') AS svc`);
            assert.deepEqual(key[0], { anon: false, auth: false, svc: false }, 'clé de signature des liens d’arrêt');

            const { rows: st } = await c.query<Record<string, unknown>>(
                `SELECT window_start, window_end, sms_unit_cost::int AS cost, sms_monthly_budget::int AS budget, batch_per_minute, partner_weekly_limit,
                        allowed_domains FROM public.campaign_settings`);
            assert.equal(st.length, 1);
            assert.deepEqual(st[0], { window_start: 9, window_end: 20, cost: 20, budget: 50000, batch_per_minute: 100, partner_weekly_limit: 1,
                allowed_domains: ['eventvillage.sn'] }, 'réglages par défaut de la consigne (à faire valider par Fallou)');
            // Plage bornée à 7 h-22 h (heure de Dakar), début avant la fin
            const { rows: chk } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conname = 'campaign_settings_window_l13f1'`);
            assert.match(chk[0]?.def ?? '', /window_start >= 7[\s\S]*window_end <= 22[\s\S]*window_start < window_end/);

            const { rows: nt } = await c.query<{ type: string; family: string; topic: string; channels: string[]; night_policy: string }>(
                `SELECT type, family, topic, channels, night_policy FROM public.notification_types WHERE type IN ('CAMPAIGN_EV', 'CAMPAIGN_PARTNER') ORDER BY type`);
            assert.deepEqual(nt.map((r) => [r.type, r.family, r.topic, [...r.channels].sort(), r.night_policy]), [
                ['CAMPAIGN_EV', 'OPTIONAL', 'EV_NEWS', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER'],
                ['CAMPAIGN_PARTNER', 'OPTIONAL', 'PARTNER_NEWS', ['EMAIL', 'IN_APP', 'PUSH', 'SMS'], 'DEFER'],
            ]);
        });
    });
});
