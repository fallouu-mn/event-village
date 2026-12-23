/**
 * Lot B3 — GARDE : toute règle RLS redéfinie est comparée à sa dernière version.
 *
 * Ce que la garde des recopies (lot13-0-recopies-generales) fait pour les fonctions, pour les règles. Au lot B1, la règle des
 * catégories de billets a d'abord été réécrite depuis une version ancienne : la condition « vendue en ligne » (sale_online)
 * y manquait. Aucun test statique ne le voyait.
 *
 * Fichiers gardés : à partir de REGLES_DEPUIS, et tout fichier absent du manifeste.
 *  P1 une règle changée, recréée autrement ou retirée s'inscrit à tests/helpers/regles-declarees.ts, texte entier avant et
 *     après, raison d'au moins quatre mots ;
 *  P2 « avant » est la DERNIÈRE version : une entrée écrite depuis une version ancienne est rouge ;
 *  P3 une entrée qui ne correspond à rien est rouge ;
 *  P4 une règle écrite dans un bloc DO, une fonction ou une chaîne est refusée : elle ne se vérifie pas ; une RLS coupée
 *     (DISABLE ROW LEVEL SECURITY) aussi.
 *
 * Ce qu'elle ne voit pas : une aide appelée par une règle et qui change (c'est la garde des recopies), les droits (GRANT),
 * une règle entièrement nouvelle (comptée par tests/schema/lc1-regles-administration.test.ts).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MANIFESTE_MIGRATIONS } from '../helpers/manifeste-migrations';
import { REGLES_DECLAREES, type RegleDeclaree } from '../helpers/regles-declarees';
import { changementsRegles } from '../helpers/regles-sql';
import { masked, readMigrations, words, type SqlFile } from '../helpers/sql-fonctions';

const REGLES_DEPUIS = '20270314';
const MIG = join(process.cwd(), 'supabase', 'migrations');

function checkRegles(files: readonly SqlFile[], garde: (file: string) => boolean, registre: readonly RegleDeclaree[]): string[] {
    const { changements, fautes } = changementsRegles(files, garde);
    const problems = [...fautes];
    for (const f of files) if (garde(f.file) && /\bDISABLE\s+ROW\s+LEVEL\s+SECURITY\b/i.test(masked(f))) problems.push(`${f.file} : RLS coupée (DISABLE ROW LEVEL SECURITY) : refusée`);
    const used = new Set<number>();
    for (const c of changements) {
        const idx = registre.findIndex((e) => e.fichier === c.file && e.regle === c.id);
        if (idx < 0) {
            problems.push(`${c.file} : ${c.id} ${c.apres === null ? 'retirée' : 'changée'} sans être inscrite\n    avant (${c.depuis}) : ${c.avant}\n    après : ${c.apres ?? 'null'}`);
            continue;
        }
        used.add(idx);
        const e = registre[idx];
        if (e.avant !== c.avant) problems.push(`${c.file} : ${c.id} — « avant » n'est pas la dernière version (${c.depuis})\n    inscrit : ${e.avant}\n    dernière : ${c.avant}`);
        if (e.apres !== c.apres) problems.push(`${c.file} : ${c.id} — « après » n'est pas la règle de la migration\n    inscrit : ${e.apres ?? 'null'}\n    migration : ${c.apres ?? 'null'}`);
        if (words(e.raison) < 4) problems.push(`${c.file} : ${c.id} sans raison (au moins quatre mots)`);
    }
    registre.forEach((e, i) => { if (!used.has(i)) problems.push(`registre périmé : ${e.fichier} ${e.regle} ne correspond à aucun changement`); });
    return problems;
}

const L = '20270401000001_lzz_a.sql';
const garde = (f: string): boolean => f >= REGLES_DEPUIS;
const V1: SqlFile = { file: '20260101000001_l1_a.sql', text: 'CREATE POLICY "cat_read" ON ticket_categories FOR SELECT USING (is_active AND is_visible);' };
const V2: SqlFile = {
    file: '20260201000001_l2_a.sql',
    text: 'DROP POLICY IF EXISTS "cat_read" ON public.ticket_categories;\nCREATE POLICY "cat_read" ON public.ticket_categories\n    FOR SELECT USING (\n        is_active AND sale_online -- vendue en ligne\n    );',
};
const AVANT = 'SELECT TO public USING (is_active AND sale_online)';
const entree = (x: Partial<RegleDeclaree>): RegleDeclaree => ({ fichier: L, regle: 'public.ticket_categories / cat_read', avant: AVANT, apres: null, raison: 'cas fictif de la garde', rapport: 'docs/x.md', ...x });

describe('lot B3 — règles recopiées : cas fictifs', () => {
    const cas: Array<{ quoi: string; sql: string; registre?: RegleDeclaree[]; attendu: RegExp[] }> = [
        { quoi: 'recréée à l’identique (espaces, commentaires, guillemets, schéma) → vert', attendu: [],
            sql: 'DROP POLICY cat_read ON ticket_categories; CREATE POLICY cat_read ON ticket_categories AS PERMISSIVE FOR select TO PUBLIC USING ( is_active  AND sale_online /* oui */ );' },
        { quoi: 'l’erreur du lot B1 : réécrite depuis la première version (is_visible au lieu de sale_online) → rouge',
            sql: 'ALTER POLICY "cat_read" ON public.ticket_categories USING (is_active AND is_visible OR (SELECT admin_session_can(\'events.read\')));',
            attendu: [/cat_read changée sans être inscrite\n {4}avant \(20260201000001_l2_a\.sql\) : SELECT TO public USING \(is_active AND sale_online\)/] },
        { quoi: 'la même, inscrite depuis la première version → rouge', sql: 'ALTER POLICY "cat_read" ON public.ticket_categories USING (is_active AND is_visible);',
            registre: [entree({ avant: 'SELECT TO public USING (is_active AND is_visible)', apres: 'SELECT TO public USING (is_active AND is_visible)' })],
            attendu: [/« avant » n'est pas la dernière version/] },
        { quoi: 'changement inscrit avec le bon texte → vert', sql: 'ALTER POLICY "cat_read" ON public.ticket_categories TO authenticated;',
            registre: [entree({ apres: 'SELECT TO authenticated USING (is_active AND sale_online)' })], attendu: [] },
        { quoi: 'texte d’après inexact et raison trop courte → deux fautes', sql: 'ALTER POLICY "cat_read" ON public.ticket_categories USING (TRUE);',
            registre: [entree({ apres: AVANT, raison: 'oui' })], attendu: [/« après » n'est pas la règle/, /sans raison/] },
        { quoi: 'commande élargie de SELECT à ALL en recréant → rouge', sql: 'DROP POLICY cat_read ON ticket_categories; CREATE POLICY cat_read ON ticket_categories USING (is_active AND sale_online);',
            attendu: [/après : ALL TO public/] },
        { quoi: 'WITH CHECK ajouté → rouge', sql: 'ALTER POLICY cat_read ON ticket_categories WITH CHECK (TRUE);', attendu: [/après : SELECT TO public USING \(is_active AND sale_online\) WITH CHECK \(TRUE\)/] },
        { quoi: 'retirée sans être inscrite → rouge ; inscrite → vert (cas suivant)', sql: 'DROP POLICY cat_read ON ticket_categories;', attendu: [/cat_read retirée sans être inscrite/] },
        { quoi: 'retirée et inscrite → vert', sql: 'DROP POLICY cat_read ON ticket_categories;', registre: [entree({})], attendu: [] },
        { quoi: 'renommée → rouge (l’ancien nom disparaît)', sql: 'ALTER POLICY cat_read ON ticket_categories RENAME TO cat_lue;', attendu: [/cat_read retirée sans être inscrite/] },
        { quoi: 'remplacée par une règle d’un autre nom → rouge', sql: 'DROP POLICY cat_read ON ticket_categories; CREATE POLICY cat_lue ON ticket_categories USING (TRUE);', attendu: [/cat_read retirée/] },
        { quoi: 'règle nouvelle seule → vert ici (comptée ailleurs)', sql: 'CREATE POLICY neuve ON ticket_categories FOR SELECT USING (FALSE);', attendu: [] },
        { quoi: 'ALTER d’une règle inconnue → rouge', sql: 'ALTER POLICY fantome ON ticket_categories USING (TRUE);', attendu: [/fantome : règle inconnue/] },
        { quoi: 'dans un bloc DO, en clair ou en SQL dynamique → rouge', sql: 'DO $$ BEGIN DROP POLICY cat_read ON ticket_categories; EXECUTE \'CREATE POLICY x ON ticket_categories USING (TRUE)\'; END $$;',
            attendu: [/DROP POLICY public\.ticket_categories \/ cat_read dans une fonction/, /CREATE POLICY public\.ticket_categories \/ x dans une fonction/] },
        { quoi: 'RLS coupée → rouge', sql: 'ALTER TABLE ticket_categories DISABLE ROW LEVEL SECURITY;', attendu: [/RLS coupée/] },
        { quoi: 'entrée qui ne correspond à rien → rouge', sql: 'SELECT 1;', registre: [entree({})], attendu: [/registre périmé/] },
        { quoi: 'citée dans un commentaire seulement → vert', sql: '-- DROP POLICY cat_read ON ticket_categories;\nSELECT 1;', attendu: [] },
    ];
    for (const c of cas) {
        test(c.quoi, () => {
            const p = checkRegles([V1, V2, { file: L, text: c.sql }], garde, c.registre ?? []);
            assert.equal(p.length, c.attendu.length, p.join('\n') || 'aucune faute');
            c.attendu.forEach((re, i) => assert.match(p[i], re));
        });
    }
});

describe('lot B3 — règles recopiées : dépôt', () => {
    const files = readMigrations(MIG);
    test('chaque règle redéfinie est inscrite avec sa dernière version', () => {
        const suivi = (f: string): boolean => f >= REGLES_DEPUIS || !(f in MANIFESTE_MIGRATIONS);
        const p = checkRegles(files, suivi, REGLES_DECLAREES);
        console.log(`[LB3-REGLES] fichiers gardés : ${files.filter((f) => suivi(f.file)).map((f) => f.file).join(', ')} ; entrées : ${REGLES_DECLAREES.length}`);
        assert.deepEqual(p, []);
    });

    test('preuve sur le dépôt : au lot B1, la règle des catégories réécrite sans sale_online est vue, avec sa bonne dernière version', () => {
        const B1 = '20270312000001_lc1_temps_reel.sql';
        const vu = changementsRegles(files, (f) => f === B1).changements.find((c) => c.id === 'public.ticket_categories / ticket_categories_read_public');
        assert.ok(vu?.apres, 'la règle change au lot B1');
        assert.match(vu.avant, /sale_online/, 'la dernière version d’avant le lot vend en ligne');
        const errone = files.filter((f) => f.file <= B1).map((f) => (f.file === B1 ? { ...f, text: f.text.replace(/\bsale_online\b/g, 'is_visible') } : f));
        const p = checkRegles(errone, (f) => f === B1, [{ fichier: B1, regle: vu.id, avant: vu.avant, apres: vu.apres, raison: 'texte prévu par le lot', rapport: 'docs/x.md' }])
            .filter((x) => x.includes('ticket_categories_read_public'));
        assert.equal(p.length, 1, p.join('\n'));
        assert.match(p[0], /« après » n'est pas la règle de la migration/);
    });

    test('le rapport de chaque entrée existe et cite la règle et le fichier', () => {
        for (const e of REGLES_DECLAREES) {
            assert.ok(existsSync(join(process.cwd(), e.rapport)), e.rapport);
            const t = readFileSync(join(process.cwd(), e.rapport), 'utf8');
            for (const cite of [e.fichier, e.regle.split(' / ')[1]]) assert.ok(t.includes(cite), `${e.rapport} ne cite pas ${cite}`);
        }
    });
});
