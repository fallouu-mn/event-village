/**
 * Lot 13-0 bis (M3, M4, F1 ; docs/audit-lot13-0.md, décisions de Fallou du 29/11) — manifeste figé des migrations.
 *
 *  - chaque fichier du manifeste (tests/helpers/manifeste-migrations.ts) existe et n'a pas changé (empreinte sha256, fins
 *    de ligne ramenées à \n) : une migration fusionnée n'est jamais réécrite (M4) ;
 *  - tout fichier absent du manifeste a un horodatage strictement supérieur au plus grand du manifeste (M3) : une
 *    migration nouvelle ne se glisse pas avant une migration déjà fusionnée (ni avant GARDES_DEPUIS) ;
 *  - tout .sql de supabase/migrations porte un nom du modèle ^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$, sauf les douze anciens
 *    0001 à 0012 (liste figée) (F1).
 * Chaque lot ajoute ses fichiers au manifeste dans son commit de fusion (CLAUDE.md § 4).
 *
 * Cas fictifs : la même fonction est appliquée à des dossiers décrits dans le test (rien n'est écrit sur le disque).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { MIGRATIONS_DIR, figeesAvantGardes, lectureDossier, manifesteFautes, type Lecture } from '../helpers/manifeste';
import { MANIFESTE_MIGRATIONS } from '../helpers/manifeste-migrations';
import { ANCIENNES_MIGRATIONS, empreinte } from '../helpers/sql-fonctions';

const memoire = (files: Record<string, string>): Lecture => ({ names: Object.keys(files).sort(), text: (f) => files[f] });
const BASE = { '0001_initial_schema.sql': 'CREATE TABLE a ();\n', '20261101000001_lot3_moteur.sql': 'SELECT 1;\n', '20270110000004_l13c1_comptes_lies.sql': 'SELECT 2;\n' };
const MANIF = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, empreinte(v)]));

describe('lot 13-0 bis — manifeste des migrations : cas fictifs', () => {
    const cases: Array<{ what: string; files: Record<string, string>; expect: 'vert' | RegExp[] }> = [
        { what: 'dossier identique au manifeste → vert', files: BASE, expect: 'vert' },
        { what: 'fins de ligne CRLF (poste Windows) → même empreinte → vert', files: { ...BASE, '20261101000001_lot3_moteur.sql': 'SELECT 1;\r\n' }, expect: 'vert' },
        { what: 'lot suivant, horodatage après la dernière fusionnée → vert', files: { ...BASE, '20270115000001_l13b_offres.sql': 'SELECT 3;\n' }, expect: 'vert' },
        { what: 'M4 : migration fusionnée réécrite → rouge', files: { ...BASE, '20261101000001_lot3_moteur.sql': 'SELECT 9;\n' },
            expect: [/^20261101000001_lot3_moteur\.sql : migration fusionnée modifiée/] },
        { what: 'M4 : migration fusionnée supprimée → rouge', files: { '0001_initial_schema.sql': BASE['0001_initial_schema.sql'], '20270110000004_l13c1_comptes_lies.sql': 'SELECT 2;\n' },
            expect: [/^20261101000001_lot3_moteur\.sql : migration du manifeste absente du dossier/] },
        { what: 'M3 : migration antidatée avant GARDES_DEPUIS (20261229) → rouge', files: { ...BASE, '20261229000001_l13zz_cv.sql': 'SELECT 4;\n' },
            expect: [/^20261229000001_l13zz_cv\.sql : absente du manifeste et datée avant ou à la dernière migration fusionnée \(20270110000004\) : migration antidatée/] },
        { what: 'M3 : migration datée entre GARDES_DEPUIS et la dernière fusionnée → rouge', files: { ...BASE, '20270110000001_l13zz_cv.sql': 'SELECT 4;\n' },
            expect: [/^20270110000001_l13zz_cv\.sql : absente du manifeste et datée avant ou à la dernière/] },
        { what: 'M3 : même horodatage que la dernière fusionnée → rouge (strictement supérieur)', files: { ...BASE, '20270110000004_l13zz_cv.sql': 'SELECT 4;\n' },
            expect: [/^20270110000004_l13zz_cv\.sql : absente du manifeste/] },
        { what: 'F1 : 13 chiffres (2027011000001…), 15 chiffres, sans second mot, majuscules → rouge (nom), et antidaté pour 13 chiffres',
            files: { ...BASE, '2027011000001_l13zz_cv.sql': 'x', '202701200000001_l13zz_cv.sql': 'x', '20270120000002_l13zz.sql': 'x', '20270120000003_L13ZZ_cv.sql': 'x' },
            expect: [/^2027011000001_l13zz_cv\.sql : nom hors du modèle/, /^2027011000001_l13zz_cv\.sql : absente du manifeste et datée avant/,
                /^202701200000001_l13zz_cv\.sql : nom hors du modèle/, /^20270120000002_l13zz\.sql : nom hors du modèle/, /^20270120000003_L13ZZ_cv\.sql : nom hors du modèle/] },
        { what: 'F1 : un ancien fichier à quatre chiffres hors liste (0013_x.sql) → rouge (nom) et antidaté', files: { ...BASE, '0013_rattrapage.sql': 'x' },
            expect: [/^0013_rattrapage\.sql : nom hors du modèle/, /^0013_rattrapage\.sql : absente du manifeste et datée avant/] },
    ];
    for (const c of cases) {
        test(c.what, () => {
            const problems = manifesteFautes(memoire(c.files), MANIF);
            console.log(`[LOT13-0BIS-MANIFESTE] ${c.what}\n    ${problems.length === 0 ? 'aucune faute' : problems.join('\n    ')}`);
            if (c.expect === 'vert') assert.deepEqual(problems, []);
            else {
                assert.equal(problems.length, c.expect.length, problems.join('\n'));
                c.expect.forEach((re, i) => assert.match(problems[i], re));
            }
        });
    }
    test('part des six tests bornés : antidatée avant 20261231 ou fusionnée modifiée → rouge ; lot suivant (20270110…) → hors de leur zone', () => {
        assert.deepEqual(figeesAvantGardes(memoire({ ...BASE, '20270110000001_l13zz_simulation.sql': 'x' }), MANIF), []);
        assert.deepEqual(figeesAvantGardes(memoire({ ...BASE, '20261229000001_l13zz_cv.sql': 'x' }), MANIF), ['20261229000001_l13zz_cv.sql : migration absente du manifeste, datée avant 20261231 (antidatée)']);
        assert.deepEqual(figeesAvantGardes(memoire({ ...BASE, '20261101000001_lot3_moteur.sql': 'SELECT 9;\n' }), MANIF), ['20261101000001_lot3_moteur.sql : migration fusionnée modifiée']);
    });
});

describe('lot 13-0 bis — manifeste des migrations : dossier réel', () => {
    test('les douze anciennes migrations sont au manifeste', () => {
        assert.deepEqual(ANCIENNES_MIGRATIONS.filter((f) => !(f in MANIFESTE_MIGRATIONS)), []);
    });
    test('supabase/migrations conforme au manifeste : rien de réécrit, rien d’antidaté, noms au modèle', () => {
        const l = lectureDossier(MIGRATIONS_DIR);
        const nouveaux = l.names.filter((f) => !(f in MANIFESTE_MIGRATIONS));
        console.log(`[LOT13-0BIS-MANIFESTE] ${Object.keys(MANIFESTE_MIGRATIONS).length} fichiers au manifeste ; fichiers nouveaux (lot en cours) : ${nouveaux.length === 0 ? 'aucun' : nouveaux.join(', ')}`);
        for (const f of nouveaux) console.log(`[LOT13-0BIS-MANIFESTE] ligne à ajouter au commit de fusion : '${f}': '${empreinte(l.text(f))}',`);
        assert.deepEqual(manifesteFautes(l), []);
    });
});
