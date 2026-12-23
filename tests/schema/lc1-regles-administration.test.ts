/**
 * Lot B1 (C1, docs/audit/c1-lecture-directe.md § 6.3, n° 3) — GARDE PERMANENTE : liste fermée des règles RLS ouvertes à
 * l'administration.
 *
 * L'administration, super-admin compris, lit par les routes du site (droit vérifié, clé du serveur). Une règle RLS qui
 * s'ouvre à elle rend la table entière à son jeton, hors du site et sans trace. Seules six règles le font encore, pour le
 * temps réel, chacune avec un droit précis.
 *
 *  a. liste fermée : toute autre règle qui s'ouvre à l'administration rend ce test rouge, qu'elle appelle is_admin(),
 *     is_superadmin(), admin_can()…, qu'elle compare un rôle à 'ADMIN' ou 'SUPERADMIN', ou qu'elle passe par une fonction
 *     d'aide qui le fait, même de loin ;
 *  b. nombre de règles : public et storage (47 après le lot, 46 depuis le lot B3 : règle de halls retirée) ; une règle nouvelle oblige à relire cette liste ;
 *  c. chacune des six demande admin_session_can, jamais la seule qualité d'administrateur, dans la règle elle-même et sous
 *     la forme (SELECT …) : une évaluation par requête ;
 *  d. cas fictifs : la garde voit bien une règle ajoutée (directe, par rôle, par une aide, par is_controller()) ou
 *     tickets_read sans son affectation nominative ; transaction annulée ;
 *  e. les deux migrations du lot se rejouent sans rien changer ; transaction annulée ;
 *  f. le script de vérification donné à Fallou dit OK sur la base migrée, et ÉCHEC si une règle est rouverte.
 *
 * Pour ajouter une règle ouverte à l'administration : décision de Fallou, droit précis, puis OUVERTES ci-dessous.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Client } from 'pg';
import { inRolledBackTransaction, inspect } from '../helpers/db';

/** Règles ouvertes à l'administration : table, règle, et ce que la condition doit contenir. */
const OUVERTES: Readonly<Record<string, RegExp[]>> = {
    'public.admin_signals / admin_signals_admin_read': [
        /admin_session_can\('events\.read'/, /admin_session_can\('partners\.read'/, /admin_session_can\('notifications\.read'/,
        /admin_session_can\('refunds\.manage'/, /is_superadmin\(\)/, /ELSE false/i,
    ],
    'public.controller_shifts / controller_shifts_admin_select': [/admin_session_can\('events\.read'/],
    'public.event_status_history / event_status_history_read': [/admin_session_can\('events\.read'/],
    'public.scan_incidents / scan_incidents_owner_admin_select': [/admin_session_can\('events\.read'/],
    'public.ticket_categories / ticket_categories_read_public': [
        /admin_session_can\('events\.read'/, /is_active AND sale_online/, /ticket_category_private_read\(event_id\)/,
    ],
    'public.ticket_scans / ticket_scans_owner_admin_select': [/admin_session_can\('events\.read'/],
};
const REGLES_PUBLIC = 45;
const REGLES_STORAGE = 1;

/**
 * is_controller() répond vrai aussi pour un rôle d'administration : elle compte parmi les fonctions d'administration. Seule
 * la règle tickets_read est exemptée, et seulement pour cette condition exacte : elle exige en plus
 * controller_assignment_active(événement), c'est-à-dire une affectation nominative de contrôleur
 * (event_controllers.user_id = auth.uid()). Vérifié par c et d. Le reste de la règle est jugé comme les autres.
 */
const REGLE_EXEMPTEE = 'public.tickets / tickets_read';
const CONDITION_EXEMPTEE = /\bis_controller\(\) AND controller_assignment_active\(event_id\)/;

const MIGRATIONS = ['20270312000001_lc1_temps_reel.sql', '20270312000002_lc1_fermeture.sql'];
/** Lot B3 : retire halls_read_public, que la seconde migration du lot modifie. */
const SUITE = '20270314000002_lb3_colonnes.sql';

interface Regle { id: string; schema: string; cmd: string; roles: string; texte: string }

async function regles(c: Client): Promise<Regle[]> {
    const { rows } = await c.query<Regle>(
        `SELECT schemaname || '.' || tablename || ' / ' || policyname AS id, schemaname AS schema, cmd, roles::text AS roles,
                COALESCE(qual, '') || ' ' || COALESCE(with_check, '') AS texte
           FROM pg_policies ORDER BY 1`);
    return rows.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); // ordre indépendant de la langue de la base
}

const LITTERAL = /'(?:ADMIN|SUPERADMIN)'|\badmin_permissions\b/;
const appelle = (texte: string, nom: string): boolean => new RegExp(`\\b${nom}\\s*\\(`).test(texte);

/** Fonctions du projet qui répondent sur l'administration : par leur corps, ou par une fonction qu'elles appellent. */
async function fonctionsAdministration(c: Client): Promise<Set<string>> {
    const { rows } = await c.query<{ nom: string; corps: string }>(
        `SELECT p.proname AS nom, p.prosrc AS corps FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
          WHERE n.nspname NOT IN ('pg_catalog', 'information_schema') AND p.prokind = 'f'
            AND NOT EXISTS (SELECT 1 FROM pg_depend d WHERE d.objid = p.oid AND d.deptype = 'e')`);
    // Commentaires retirés : un commentaire qui cite is_admin() n'ouvre rien
    const corps = rows.map((r) => ({ nom: r.nom, texte: r.corps.replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ') }));
    const out = new Set(['is_admin', 'is_superadmin', 'admin_can', 'admin_session_can', 'has_admin_permission', 'admin_session_code_valid', 'is_controller']);
    for (const f of corps) if (LITTERAL.test(f.texte)) out.add(f.nom);
    for (let grew = true; grew;) {
        grew = false;
        for (const f of corps) {
            if (out.has(f.nom)) continue;
            if ([...out].some((n) => appelle(f.texte, n))) { out.add(f.nom); grew = true; }
        }
    }
    return out;
}

async function ouvertes(c: Client): Promise<Regle[]> {
    const fns = [...await fonctionsAdministration(c)];
    const juge = (r: Regle): string => (r.id === REGLE_EXEMPTEE ? r.texte.replace(CONDITION_EXEMPTEE, '') : r.texte);
    return (await regles(c)).filter((r) => LITTERAL.test(juge(r)) || fns.some((n) => appelle(juge(r), n)));
}

describe('n° 3 — garde permanente : règles RLS ouvertes à l\'administration', () => {
    test('a. liste fermée : les six règles du temps réel, et aucune autre', async () => {
        const found = await inspect(ouvertes);
        for (const r of found) console.log(`[LC1-GARDE] ${r.id} (${r.cmd}, ${r.roles}) ${r.texte.replace(/\s+/g, ' ').trim()}`);
        assert.deepEqual(found.map((r) => r.id), Object.keys(OUVERTES).sort(),
            'une règle s\'ouvre à l\'administration hors de la liste : passer par une route du site (CLAUDE.md, docs/audit/c1-lecture-directe.md)');
        assert.deepEqual([...new Set(found.map((r) => r.cmd))], ['SELECT'], 'lecture seulement');
    });

    test('b. nombre de règles : 45 dans public, 1 dans storage', async () => {
        const all = await inspect(regles);
        const count = (schema: string): number => all.filter((r) => r.schema === schema).length;
        console.log(`[LC1-GARDE] règles : public ${count('public')}, storage ${count('storage')}`);
        assert.deepEqual({ public: count('public'), storage: count('storage') }, { public: REGLES_PUBLIC, storage: REGLES_STORAGE },
            'règle ajoutée ou retirée : relire la liste, puis mettre ce nombre à jour');
    });

    test('c. chaque règle ouverte demande un droit précis, une fois par requête ; tickets_read exige l\'affectation nominative', async () => {
        await inspect(async (c) => {
            const all = await regles(c);
            for (const [id, needs] of Object.entries(OUVERTES)) {
                const r = all.find((x) => x.id === id);
                assert.ok(r, `${id} absente`);
                for (const re of needs) assert.match(r.texte, re, id);
                assert.doesNotMatch(r.texte, /\bis_admin\(/, `${id} : plus de porte is_admin()`);
                const calls = (r.texte.match(/admin_session_can\(/g) ?? []).length;
                const wrapped = (r.texte.match(/\(\s*SELECT\s+(?:public\.)?admin_session_can\(/gi) ?? []).length;
                assert.ok(calls > 0, `${id} : le droit est demandé dans la règle, pas dans une aide appelée à chaque ligne`);
                assert.equal(wrapped, calls, `${id} : admin_session_can sous la forme (SELECT …)`);
            }
            const src = async (name: string): Promise<string> => String((await c.query(
                `SELECT prosrc FROM pg_proc WHERE pronamespace = 'public'::regnamespace AND proname = $1`, [name])).rows[0]?.prosrc ?? '');
            const aide = await src('ticket_category_private_read');
            assert.match(aide, /is_partner_owner\(e\.partner_id\)/, 'l\'aide de ticket_categories garde le propriétaire');
            assert.doesNotMatch(aide, /admin/i, 'et lui seul : la branche administration est dans la règle');
            const can = await src('admin_session_can');
            assert.match(can, /'ACTIF'[\s\S]*admin_session_code_valid\(\)[\s\S]*admin_can\(auth\.uid\(\), p_permission\)/, 'compte actif, puis code, puis droit');
            const users = all.filter((r) => appelle(r.texte, 'is_controller'));
            assert.deepEqual(users.map((r) => r.id), [REGLE_EXEMPTEE]);
            assert.match(users[0].texte, CONDITION_EXEMPTEE);
            assert.match(await src('controller_assignment_active'), /ec\.user_id = auth\.uid\(\)/);
        });
    });

    test('d. cas fictifs : une règle ajoutée est vue (is_admin, rôle, aide, aide d\'une aide, is_controller) ; tickets_read sans affectation aussi ; une règle ordinaire ne l\'est pas', async () => {
        const seen = await inRolledBackTransaction(async (c) => {
            await c.query(`CREATE FUNCTION public.zz_aide() RETURNS boolean LANGUAGE sql STABLE AS 'SELECT public.is_admin()'`);
            await c.query(`CREATE FUNCTION public.zz_aide_loin() RETURNS boolean LANGUAGE sql STABLE AS 'SELECT public.zz_aide()'`);
            await c.query('CREATE POLICY zz_directe ON public.payments FOR SELECT USING (public.is_admin())');
            await c.query('CREATE POLICY zz_aide ON public.refunds FOR SELECT USING (public.zz_aide_loin())');
            await c.query(`CREATE POLICY zz_role ON public.partners FOR SELECT USING (public.has_role('ADMIN'))`);
            await c.query(`CREATE POLICY zz_droit ON public.users FOR SELECT USING ((SELECT public.admin_session_can('users.read')))`);
            // is_controller() : par une aide, dans une règle EXISTANTE (le nombre de règles ne bouge pas), et directement
            await c.query(`CREATE FUNCTION public.zz_peut_scanner() RETURNS boolean LANGUAGE sql STABLE AS 'SELECT public.is_controller()'`);
            await c.query('ALTER POLICY "withdrawals_read" ON public.withdrawals USING (user_id = auth.uid() OR public.zz_peut_scanner())');
            await c.query('CREATE POLICY zz_controleur ON public.orders FOR SELECT USING (public.is_controller())');
            // La règle exemptée ne l'est que pour sa condition exacte : sans l'affectation nominative, elle est vue
            await c.query('ALTER POLICY "tickets_read" ON public.tickets USING (user_id = auth.uid() OR public.is_controller())');
            await c.query('CREATE POLICY zz_ordinaire ON public.payments FOR SELECT USING (client_id = auth.uid())');
            return (await ouvertes(c)).map((r) => r.id).filter((id) => !(id in OUVERTES));
        });
        assert.deepEqual(seen, ['public.orders / zz_controleur', 'public.partners / zz_role', 'public.payments / zz_directe', 'public.refunds / zz_aide',
            'public.tickets / tickets_read', 'public.users / zz_droit', 'public.withdrawals / withdrawals_read']);
    });

    test('e. les deux migrations du lot se rejouent sans rien changer (règles, aides, droits)', async () => {
        await inRolledBackTransaction(async (c) => {
            const state = async (): Promise<unknown> => ({
                regles: await regles(c),
                aides: (await c.query(
                    `SELECT p.proname, pg_get_functiondef(p.oid) AS def, p.proacl::text AS acl FROM pg_proc p
                      WHERE p.pronamespace = 'public'::regnamespace
                        AND p.proname IN ('admin_session_can', 'ticket_category_private_read', 'product_owner_or_admin') ORDER BY 1`)).rows,
            });
            const start = await state();
            // La règle de halls est remise pour le rejeu, puis retirée de nouveau par la migration du lot B3
            await c.query('CREATE POLICY "halls_read_public" ON public.halls FOR SELECT USING (FALSE)');
            for (const file of [...MIGRATIONS, ...MIGRATIONS, SUITE]) await c.query(readFileSync(join('supabase/migrations', file), 'utf8'));
            assert.deepEqual(await state(), start);
        });
    });

    test('f. 03-verification.sql : 41 points OK sur la base migrée ; ÉCHEC si une règle est rouverte ou si un signal change de droit', async () => {
        const sql = readFileSync('supabase/hotfix/2026-12-23-c1-lecture/03-verification.sql', 'utf8');
        type Point = { point: string; statut: string; detail: string };
        const ok = await inspect(async (c) => (await c.query<Point>(sql)).rows);
        assert.deepEqual(ok.filter((r) => r.statut !== 'OK'), []);
        assert.equal(ok.length, 41);
        const reopened = await inRolledBackTransaction(async (c) => {
            await c.query('CREATE POLICY "payments_read" ON public.payments FOR SELECT USING (public.is_admin())');
            return (await c.query<Point>(sql)).rows.filter((r) => r.statut !== 'OK').map((r) => r.point.slice(0, 2));
        });
        assert.deepEqual([...reopened].sort(), ['1.', '2.', '2.', '4.', '4.'], 'nombre, liste, is_admin(), règle retirée, table fermée');
        // Contre-vérification, M4 : un type de signal ouvert avec un autre droit ; M2 : is_controller() sans affectation
        const failing = async (change: (texte: string) => string, table: string, policy: string): Promise<string[]> => inRolledBackTransaction(async (c) => {
            const { rows } = await c.query<{ qual: string }>('SELECT qual FROM pg_policies WHERE schemaname = \'public\' AND tablename = $1 AND policyname = $2', [table, policy]);
            const changed = change(rows[0].qual);
            assert.notEqual(changed, rows[0].qual, `${policy} : le cas fictif doit changer la règle`);
            await c.query(`ALTER POLICY "${policy}" ON public.${table} USING (${changed})`);
            return (await c.query<Point>(sql)).rows.filter((r) => r.statut !== 'OK').map((r) => r.point);
        });
        assert.deepEqual(await failing((q) => q.replace('refunds.manage', 'events.read'), 'admin_signals', 'admin_signals_admin_read'),
            ['3. temps réel : signaux ouverts par events.read', '3. temps réel : signaux ouverts par refunds.manage']);
        assert.deepEqual((await failing((q) => q.replace(CONDITION_EXEMPTEE, 'is_controller()'), 'tickets', 'tickets_read')).map((p) => p.slice(0, 2)), ['2.', '5.']);
    });
});
