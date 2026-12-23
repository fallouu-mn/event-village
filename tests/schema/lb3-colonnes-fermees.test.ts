/**
 * Lot B3 (C1, docs/audit/c1-lecture-directe.md § 3, F4 à F11) — GARDE PERMANENTE des colonnes internes, et migrations du lot.
 *
 *  a. colonnes fermées aux sessions : liste exacte, table par table ; une colonne ajoutée à l'une de ces tables sans être
 *     donnée ni inscrite ici rend le test rouge ; le serveur garde tout ;
 *  b. liste fermée des colonnes au nom « interne » (auteur, taux, empreinte, note de l'administration, revenu net) encore
 *     lisibles avec une session dans une table qui a une règle de lecture : une colonne de plus rend le test rouge ;
 *  c. halls : RLS active, aucune règle, aucun droit de lecture ;
 *  d. les trois migrations du lot se rejouent sans rien changer ; la fonction de nettoyage ne reste pas en base ;
 *  e. private.journal_scrub : true, false, null, nombres et noms de champs intacts ; nom court en mot entier ;
 *  f. le script de vérification donné à Fallou dit OK partout, et ÉCHEC si une fermeture est défaite.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Client } from 'pg';
import { inRolledBackTransaction, inspect } from '../helpers/db';

const MIGRATIONS = ['20270314000001_lb3_payeur.sql', '20270314000002_lb3_colonnes.sql', '20270314000003_lb3_journal.sql'];
const SCRIPT = 'supabase/hotfix/2026-12-23-c1-fuites/03-verification.sql';
const lire = (f: string): string => readFileSync(join('supabase/migrations', f), 'utf8');

/** Colonnes sans droit de lecture pour authenticated, dans l'ordre alphabétique. */
const FERMEES: Readonly<Record<string, string[]>> = {
    event_status_history: ['actor_id'],
    hall_reservations: ['cancelled_by', 'commission_rate'],
    order_state_history: ['actor_id'],
    orders: ['absent_decided_at', 'absent_decided_by', 'absent_decision', 'absent_escalated_at', 'absent_reported_at', 'absent_wait_until',
        'at_door_at', 'cancelled_by', 'cash_remitted_at', 'cash_remitted_by', 'code_hash', 'commission_rate', 'courier_user_id',
        'delivery_calls', 'last_call_at', 'onsite_recorded_by', 'partner_fault', 'refund_payer'],
    partner_subscriptions: ['granted_by'],
    products: ['allergens', 'archived_at', 'regulated_admin', 'regulated_checked_at', 'regulated_checked_by', 'review_cleared_words',
        'review_note', 'review_requested_at', 'review_state', 'review_words', 'spice_level'],
    promotion_orders: ['granted_by'],
    referral_commissions: ['eligible_net_revenue', 'uncapped_amount'],
    sponsored_promotions: ['admin_notes', 'reviewed_by'],
    table_reservations: ['cancelled_by', 'commission_rate', 'onsite_recorded_by'],
    ticket_transfers: ['claim_token_hash'],
    withdrawals: ['processed_by'],
};
/** Tables qu'un visiteur (anon) n'a jamais pu lire. */
const SANS_ANON = ['event_status_history', 'order_state_history', 'partner_subscriptions', 'promotion_orders'];

/**
 * Colonnes au nom « interne » encore lisibles, relues une à une au lot B3 (rapport § 7) : la titulaire de la ligne y lit ce
 * qui la concerne. En ajouter une demande la même relecture.
 */
const INTERNES_ADMISES: readonly string[] = [
    'admin_permissions.granted_by', 'controller_shifts.closed_by', 'controller_shifts.discrepancy_validated_by', 'event_controllers.created_by',
    'participant_exports.actor_id', 'partner_subscriptions.replaced_by', 'referral_commissions.commission_rate', 'tickets.checked_in_by',
];
const NOM_INTERNE = '(_by$|^actor_id$|commission_rate|net_revenue|token_hash|code_hash|partner_fault|admin_note|internal_)';

type Droit = { t: string; col: string; auth: boolean; anon: boolean; svc: boolean };
async function droits(c: Client): Promise<Droit[]> {
    return (await c.query<Droit>(
        `SELECT c.relname AS t, a.attname AS col, has_column_privilege('authenticated', c.oid, a.attnum, 'SELECT') AS auth,
                has_column_privilege('anon', c.oid, a.attnum, 'SELECT') AS anon, has_column_privilege('service_role', c.oid, a.attnum, 'SELECT') AS svc
           FROM pg_class c JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum > 0 AND NOT a.attisdropped
          WHERE c.relnamespace = 'public'::regnamespace AND c.relname = ANY ($1) ORDER BY 1, a.attname COLLATE "C"`, [Object.keys(FERMEES)])).rows;
}

async function etat(c: Client): Promise<unknown> {
    return {
        droits: (await c.query(`SELECT relname, relacl::text AS acl, relrowsecurity AS rls FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind = 'r' ORDER BY 1`)).rows,
        colonnes: (await c.query(
            `SELECT c.relname, a.attname, (SELECT string_agg(x::text, ',' ORDER BY x::text) FROM unnest(a.attacl) x) AS acl FROM pg_attribute a JOIN pg_class c ON c.oid = a.attrelid
              WHERE c.relnamespace = 'public'::regnamespace AND a.attacl IS NOT NULL ORDER BY 1, 2`)).rows,
        regles: (await c.query('SELECT * FROM pg_policies ORDER BY schemaname, tablename, policyname')).rows,
        fonctions: (await c.query(
            `SELECT p.oid::regprocedure::text AS nom, pg_get_functiondef(p.oid) AS def, p.proacl::text AS acl FROM pg_proc p
              WHERE p.proname IN ('order_admin_cancel', 'order_absence_decide', 'order_close_apply', 'order_notify', 'order_payer_cleanup', 'order_payer_strip',
                    'audit_logs_pseudonymize', 'journal_scrub', 'journal_term_pattern', 'journal_term_text') ORDER BY 1`)).rows,
    };
}

describe('lot B3 — colonnes internes fermées à la lecture directe', () => {
    test('a. liste exacte des colonnes fermées ; tout le reste lisible ; le serveur lit tout', async () => {
        const all = await inspect(droits);
        for (const [t, closed] of Object.entries(FERMEES)) {
            const cols = all.filter((d) => d.t === t);
            assert.ok(cols.length > closed.length, `${t} introuvable`);
            assert.deepEqual(cols.filter((d) => !d.auth).map((d) => d.col), closed, `${t} : colonnes fermées à une session`);
            assert.deepEqual(cols.filter((d) => !d.anon).map((d) => d.col), SANS_ANON.includes(t) ? cols.map((d) => d.col) : closed, `${t} : colonnes fermées à un visiteur`);
            assert.ok(cols.every((d) => d.svc), `${t} : le serveur lit tout`);
        }
    });

    test('b. colonnes au nom interne encore lisibles : liste fermée', async () => {
        const vues = await inspect(async (c) => (await c.query<{ col: string }>(
            `SELECT DISTINCT c.relname || '.' || a.attname AS col
               FROM pg_class c JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum > 0 AND NOT a.attisdropped
               JOIN pg_policies p ON p.schemaname = 'public' AND p.tablename = c.relname AND p.cmd IN ('SELECT', 'ALL')
              WHERE c.relnamespace = 'public'::regnamespace AND a.attname ~ $1
                AND (has_column_privilege('authenticated', c.oid, a.attnum, 'SELECT') OR has_column_privilege('anon', c.oid, a.attnum, 'SELECT'))`, [NOM_INTERNE])).rows.map((r) => r.col).sort());
        console.log(`[LB3-COLONNES] noms internes encore lisibles : ${vues.join(', ')}`);
        assert.deepEqual(vues, [...INTERNES_ADMISES].sort());
    });

    test('c. halls : RLS active, aucune règle, aucun droit de lecture directe', async () => {
        const [h] = await inspect(async (c) => (await c.query<{ rls: boolean; regles: number; auth: boolean; anon: boolean }>(
            `SELECT relrowsecurity AS rls, (SELECT count(*)::int FROM pg_policies WHERE schemaname = 'public' AND tablename = 'halls') AS regles,
                    has_any_column_privilege('authenticated', oid, 'SELECT') AS auth, has_any_column_privilege('anon', oid, 'SELECT') AS anon
               FROM pg_class WHERE oid = 'public.halls'::regclass`)).rows);
        assert.deepEqual(h, { rls: true, regles: 0, auth: false, anon: false });
    });

    test('d. les trois migrations se rejouent sans rien changer ; sans BEGIN, COMMIT ni SQL dynamique', async () => {
        for (const f of MIGRATIONS) {
            assert.doesNotMatch(lire(f), /^\s*(BEGIN|COMMIT)\s*;\s*$/im, f);
            assert.doesNotMatch(lire(f), /\bEXECUTE\s+(?!FUNCTION|ON)/i, f);
        }
        await inRolledBackTransaction(async (c) => {
            const start = await etat(c);
            for (const f of [...MIGRATIONS, ...MIGRATIONS]) await c.query(lire(f));
            assert.deepEqual(await etat(c), start);
            assert.equal((await c.query(`SELECT 1 FROM pg_proc WHERE proname IN ('order_payer_cleanup', 'order_payer_strip')`)).rowCount, 0, 'fonctions de nettoyage retirées');
        });
    });

    test('e. journal : seules les chaînes changent ; nom court en mot entier ; terme avec guillemets ; à toute profondeur', async () => {
        const nettoie = (valeur: unknown, noms: string[]): Promise<unknown> => inspect(async (c) => (await c.query<{ v: unknown }>(
            `SELECT private.journal_scrub($1::jsonb, '(' || (SELECT string_agg(private.journal_term_pattern(private.journal_term_text(x)), '|') FROM unnest($2::text[]) x) || ')') AS v`,
            [JSON.stringify(valeur), noms])).rows[0].v);
        const X = '[anonymisé]';
        assert.deepEqual(await nettoie({ ok: false, on: true, rien: null, n: 5000, Fal: 'Fal', nom: 'FAL', autre: 'Falilou', code: 'VALIDE', phrase: 'vu par Fal, puis Ba.' }, ['Fal', 'Ba', 'Ali']),
            { ok: false, on: true, rien: null, n: 5000, Fal: X, nom: X, autre: 'Falilou', code: 'VALIDE', phrase: `vu par ${X}, puis ${X}.` });
        assert.deepEqual(await nettoie([{ a: [['Chez "Awa" 2', false]] }, [], {}], ['Chez \\"Awa\\"']), [{ a: [[`${X} 2`, false]] }, [], {}]);
        assert.deepEqual(await nettoie({ tel: 221771234567, texte: '+221771234567', montant: 1234567 }, ['771234567']), { tel: X, texte: `+221${X}`, montant: 1234567 });
        assert.deepEqual(await nettoie({ a: 'null', b: 'a.c', c: 'abc', d: 'rue' }, ['a.c', 'null', 'rue']), { a: X, b: X, c: 'abc', d: X });
        assert.deepEqual(await nettoie(false, ['Fal']), false);
        assert.deepEqual(await nettoie('élFal éFalé Fal-2 Fal_2', ['Fal']), `élFal éFalé ${X}-2 Fal_2`);
    });

    test('f. 03-verification.sql : tout OK ; ÉCHEC pour chaque fermeture défaite', async () => {
        const sql = readFileSync(SCRIPT, 'utf8');
        type Point = { point: string; statut: string; detail: string };
        const ok = await inspect(async (c) => (await c.query<Point>(sql)).rows);
        console.log(`[LB3-COLONNES] script de vérification : ${ok.length} points`);
        assert.deepEqual(ok.filter((r) => r.statut !== 'OK'), []);
        assert.equal(ok.length, 27);
        for (const [quoi, change, attendus] of [
            ['droit de table rendu', 'GRANT SELECT ON public.withdrawals TO authenticated', 1],
            ['jugement sur l’établissement rouvert', 'GRANT SELECT (partner_fault) ON public.orders TO authenticated', 1],
            ['colonne rendue', 'GRANT SELECT (admin_notes) ON public.sponsored_promotions TO authenticated', 1],
            ['colonne utile perdue', 'REVOKE SELECT (amount) ON public.referral_commissions FROM authenticated', 1],
            ['règle de halls revenue', 'CREATE POLICY zz ON public.halls FOR SELECT USING (TRUE)', 2],
        ] as const) {
            const rouges = await inRolledBackTransaction(async (c) => {
                await c.query(change);
                return (await c.query<Point>(sql)).rows.filter((r) => r.statut !== 'OK').map((r) => r.point);
            });
            assert.equal(rouges.length, attendus, `${quoi} : ${rouges.join(' ; ')}`);
        }
    });
});
