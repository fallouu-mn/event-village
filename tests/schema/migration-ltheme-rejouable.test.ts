/**
 * Lot « theme/animation » — la migration du lot (repérée par « _ltheme_ ») se rejoue sans erreur : appliquée deux fois de
 * plus dans une transaction annulée ; aucun BEGIN ni COMMIT.
 * Droits : favorite_reminders_run et les trois recopies au rôle de service seul (ni anon, ni authenticated, ni PUBLIC) ;
 * table favorite_reminders en RLS, fermée aux rôles de l'API ; sujet FAVORITES accepté par les deux contraintes ; deux avis
 * enregistrés (facultatifs, cloche et notification du téléphone, reportés la nuit).
 * Les recopies (aucune ligne perdue) sont contrôlées sans base par tests/audit/lot13-0-recopies-generales.test.ts.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { inRolledBackTransaction } from '../helpers/db';

const DIR = path.resolve(process.cwd(), 'supabase/migrations');
const FILES = fs.readdirSync(DIR).filter((f) => f.includes('_ltheme_') && f.endsWith('.sql')).sort();
const PUBLIC_FUNCTIONS = ['favorite_reminders_run', 'notification_preferences_get', 'notification_preference_set', 'notif_optional_consent_set'];

describe('lot « theme/animation » — migration', () => {
    test('une migration du lot, après celles de main', () => {
        assert.deepEqual(FILES, ['20270205000001_ltheme_rappels_favoris.sql']);
        const all = fs.readdirSync(DIR).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort();
        assert.ok(all.filter((f) => f < FILES[0]).includes('20270126000002_l13a1cv_recu.sql'), 'après les migrations du lot 13a-1');
    });

    test('sans BEGIN ni COMMIT, appliquée deux fois de plus sans erreur', async () => {
        const sql = fs.readFileSync(path.join(DIR, FILES[0]), 'utf8');
        assert.doesNotMatch(sql, /^\s*(BEGIN|COMMIT)\s*;\s*$/im);
        await inRolledBackTransaction(async (c) => {
            // Lot 13f-1 (modification signalée au rapport) : la migration repose les contraintes des sujets telles qu'au lot
            // « theme » ; les sujets ajoutés depuis (EV_NEWS, PARTNER_NEWS) sont mis de côté dans la transaction annulée,
            // sinon la contrainte reposée refuse ces lignes. La migration elle-même est rejouée telle quelle, deux fois.
            const known = ['REMINDERS', 'EVENT_UPDATES', 'PRO_ACTIVITY', 'SALES_SUMMARY', 'AFTER_EVENT', 'FAVORITES'];
            await c.query(`DELETE FROM public.notification_preferences WHERE topic <> ALL ($1::text[])`, [known]);
            await c.query(`UPDATE public.notification_types SET topic = 'REMINDERS' WHERE topic <> ALL ($1::text[])`, [known]);
            await c.query(sql);
            await c.query(sql);
        });
    });

    test('droits, table, sujet et avis', async () => {
        await inRolledBackTransaction(async (c) => {
            const { rows: pub } = await c.query<{ proname: string; anon: boolean; auth: boolean; svc: boolean; pub: boolean }>(
                `SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') AS anon, has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth,
                        has_function_privilege('service_role', p.oid, 'EXECUTE') AS svc,
                        EXISTS (SELECT 1 FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a WHERE a.grantee = 0) AS pub
                   FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                  WHERE n.nspname = 'public' AND p.proname = ANY ($1) ORDER BY p.proname`, [PUBLIC_FUNCTIONS]);
            assert.deepEqual(pub.map((r) => r.proname).sort(), [...PUBLIC_FUNCTIONS].sort());
            for (const r of pub) assert.deepEqual([r.proname, r.anon, r.auth, r.pub, r.svc], [r.proname, false, false, false, true]);

            const { rows: t } = await c.query<{ anon: boolean; auth: boolean; ins: boolean; rls: boolean }>(
                `SELECT has_table_privilege('anon', 'public.favorite_reminders', 'SELECT') AS anon,
                        has_table_privilege('authenticated', 'public.favorite_reminders', 'SELECT') AS auth,
                        has_table_privilege('service_role', 'public.favorite_reminders', 'INSERT') AS ins,
                        (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.favorite_reminders'::regclass) AS rls`);
            assert.deepEqual(t[0], { anon: false, auth: false, ins: false, rls: true }, 'écrite par la fonction seulement');

            const { rows: chk } = await c.query<{ def: string }>(
                `SELECT pg_get_constraintdef(oid) AS def FROM pg_constraint
                  WHERE conname IN ('notification_types_topic_chk', 'notification_preferences_topic_chk') ORDER BY conname`);
            assert.equal(chk.length, 2);
            for (const r of chk) assert.match(r.def, /FAVORITES/);

            const { rows: nt } = await c.query<{ type: string; family: string; topic: string; channels: string[]; audience: string; night_policy: string }>(
                `SELECT type, family, topic, channels, audience, night_policy FROM public.notification_types WHERE type LIKE 'FAVORITE\\_%' ORDER BY type`);
            assert.deepEqual(nt.map((r) => [r.type, r.family, r.topic, [...r.channels].sort(), r.audience, r.night_policy]), [
                ['FAVORITE_FEW_LEFT', 'OPTIONAL', 'FAVORITES', ['IN_APP', 'PUSH'], 'CLIENT', 'DEFER'],
                ['FAVORITE_TOMORROW', 'OPTIONAL', 'FAVORITES', ['IN_APP', 'PUSH'], 'CLIENT', 'DEFER'],
            ], 'petite étape : ni SMS ni e-mail');
        });
    });
});
