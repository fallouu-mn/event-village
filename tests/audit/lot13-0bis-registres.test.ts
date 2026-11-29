/**
 * Lot 13-0 bis — exactitude des registres des gardes (docs/audit-lot13-0.md, F8 et C2 ; décisions de Fallou du 29/11).
 *
 *  F8 chaque entrée de chaque registre (recopies-declarees.ts, ecritures-argent.ts, registres-gardes.ts) porte le chemin
 *     du rapport du lot qui l'inscrit ; ce rapport existe (docs/…md) et cite la fonction (ou la table, ou le fichier
 *     TypeScript) et le fichier de migration de l'entrée. CLAUDE.md § 3 : « chaque lot cite ses entrées dans son rapport ».
 *  C2 l'inventaire figé des écritures d'argent en TypeScript (tests/helpers/inventaire-ecritures-ts.ts) plus les entrées de
 *     ECRITURES_TS est EXACT, fichier par fichier : une écriture retirée oblige à baisser l'inventaire (sinon sa place
 *     servirait à une écriture nouvelle non inscrite). La garde de l'argent, elle, ne voit que les écritures en plus.
 *
 * Fichier séparé des deux gardes : un registre remplacé par un cas de contre-vérification (sans champ rapport) ne rend pas
 * la garde elle-même rouge pour une autre raison que la sienne.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RECOPIES_DECLAREES } from '../helpers/recopies-declarees';
import { ECRITURES_ARGENT } from '../helpers/ecritures-argent';
import {
    ALTER_FUNCTIONS, APPELS_ECRIVAINS, DDL_ARGENT, ECRITURES_TS, EXECUTE_DECLARES, REDEFINITIONS_ARGENT, TABLES_CLASSEES, type EcritureTs,
} from '../helpers/registres-gardes';
import { INVENTAIRE_ECRITURES_TS } from '../helpers/inventaire-ecritures-ts';
import { countByFile, tsMoneyWrites, type TsWrite } from '../helpers/ecritures-ts';
import { moneyTables } from '../helpers/sql-fonctions';

type Entree = { registre: string; fichier: string; cite: string; rapport?: string };

/** Ce que chaque entrée doit voir cité dans son rapport : le fichier, et la fonction (nom sans schéma) ou la table. */
function entrees(): Entree[] {
    const nom = (s: string): string => s.split('.').pop()!;
    return [
        ...RECOPIES_DECLAREES.map((e) => ({ registre: 'recopies', fichier: e.fichier, cite: nom(e.fonction), rapport: e.rapport })),
        ...ECRITURES_ARGENT.map((e) => ({ registre: 'écritures', fichier: e.fichier, cite: nom(e.fonction), rapport: e.rapport })),
        ...REDEFINITIONS_ARGENT.map((e) => ({ registre: 'redéfinitions', fichier: e.fichier, cite: nom(e.fonction), rapport: e.rapport })),
        ...ALTER_FUNCTIONS.map((e) => ({ registre: 'ALTER', fichier: e.fichier, cite: nom(e.fonction), rapport: e.rapport })),
        ...TABLES_CLASSEES.map((e) => ({ registre: 'tables', fichier: e.fichier, cite: nom(e.table), rapport: e.rapport })),
        ...DDL_ARGENT.map((e) => ({ registre: 'DDL', fichier: e.fichier, cite: nom(e.table), rapport: e.rapport })),
        ...APPELS_ECRIVAINS.map((e) => ({ registre: 'appels', fichier: e.fichier, cite: nom(e.fonction), rapport: e.rapport })),
        ...EXECUTE_DECLARES.map((e) => ({ registre: 'EXECUTE', fichier: e.fichier, cite: e.fonction === '(hors fonction)' ? e.fichier : nom(e.fonction), rapport: e.rapport })),
        ...ECRITURES_TS.map((e) => ({ registre: 'TypeScript', fichier: e.fichier, cite: e.table, rapport: e.rapport })),
    ];
}

function checkRapports(list: readonly Entree[], lire: (p: string) => string | null): string[] {
    const problems: string[] = [];
    for (const e of list) {
        const id = `${e.registre} : ${e.fichier} ${e.cite}`;
        if (!e.rapport || !/^docs\/[^\s]+\.md$/.test(e.rapport)) { problems.push(`${id} — champ rapport absent ou hors de docs/*.md (${JSON.stringify(e.rapport)})`); continue; }
        const t = lire(e.rapport);
        if (t === null) { problems.push(`${id} — rapport ${e.rapport} introuvable`); continue; }
        if (!t.includes(e.fichier)) problems.push(`${id} — le rapport ${e.rapport} ne cite pas le fichier ${e.fichier}`);
        if (!t.includes(e.cite)) problems.push(`${id} — le rapport ${e.rapport} ne cite pas ${e.cite}`);
    }
    return problems;
}

function checkInventaire(ws: readonly TsWrite[], inventaire: Readonly<Record<string, number>>, registre: readonly EcritureTs[]): string[] {
    const problems: string[] = [];
    const found = countByFile(ws);
    const files = new Set([...Object.keys(found), ...Object.keys(inventaire), ...registre.map((e) => e.fichier)]);
    for (const f of [...files].sort()) {
        const n = found[f] ?? 0;
        const admis = (inventaire[f] ?? 0) + registre.filter((e) => e.fichier === f).length;
        if (n !== admis) problems.push(`${f} : ${n} écriture(s) d'argent trouvée(s), ${admis} admise(s) (inventaire ${inventaire[f] ?? 0}, registre ${admis - (inventaire[f] ?? 0)}) — inventaire ou registre à mettre à l'égalité`);
    }
    return problems;
}

describe('lot 13-0 bis — registres : cas fictifs', () => {
    const RAP: Record<string, string> = { 'docs/lot13zz-rapport.md': 'La recopie de public.zz_payer dans 20270115000001_l13zz_a.sql change une ligne.' };
    const lire = (p: string): string | null => RAP[p] ?? null;
    test('F8 : rapport qui cite la fonction et le fichier → vert', () => {
        assert.deepEqual(checkRapports([{ registre: 'recopies', fichier: '20270115000001_l13zz_a.sql', cite: 'zz_payer', rapport: 'docs/lot13zz-rapport.md' }], lire), []);
    });
    test('F8 : champ rapport absent, rapport introuvable, fonction ou fichier non cités → rouge chacun', () => {
        const p = checkRapports([
            { registre: 'recopies', fichier: '20270115000001_l13zz_a.sql', cite: 'zz_payer' },
            { registre: 'recopies', fichier: '20270115000001_l13zz_a.sql', cite: 'zz_payer', rapport: 'docs/absent.md' },
            { registre: 'écritures', fichier: '20270115000001_l13zz_a.sql', cite: 'zz_autre', rapport: 'docs/lot13zz-rapport.md' },
            { registre: 'DDL', fichier: '20270116000001_l13zz_b.sql', cite: 'zz_payer', rapport: 'docs/lot13zz-rapport.md' },
        ], lire);
        console.log(`[LOT13-0BIS-REGISTRES] cas rouges :\n    ${p.join('\n    ')}`);
        assert.equal(p.length, 4);
        assert.match(p[0], /champ rapport absent/);
        assert.match(p[1], /rapport docs\/absent\.md introuvable/);
        assert.match(p[2], /ne cite pas zz_autre/);
        assert.match(p[3], /ne cite pas le fichier 20270116000001_l13zz_b\.sql/);
    });
    test('C2 : inventaire exact → vert ; écriture retirée sans baisser l’inventaire → rouge ; entrée de registre en trop → rouge', () => {
        const ws: TsWrite[] = [{ file: 'lib/a.ts', line: 1, table: 'payments', method: 'update', text: '' }, { file: 'lib/a.ts', line: 9, table: 'cashouts', method: 'update', text: '' }];
        assert.deepEqual(checkInventaire(ws, { 'lib/a.ts': 2 }, []), []);
        assert.deepEqual(checkInventaire(ws, { 'lib/a.ts': 1 }, [{ fichier: 'lib/a.ts', table: 'cashouts', raison: 'retrait relancé, cas fictif', rapport: 'docs/x.md' }]), []);
        assert.match(checkInventaire(ws.slice(0, 1), { 'lib/a.ts': 2 }, [])[0], /^lib\/a\.ts : 1 écriture\(s\) d'argent trouvée\(s\), 2 admise\(s\)/);
        assert.match(checkInventaire(ws, { 'lib/a.ts': 2, 'lib/b.ts': 1 }, [])[0], /^lib\/b\.ts : 0 écriture\(s\) d'argent trouvée\(s\), 1 admise\(s\)/);
    });
});

describe('lot 13-0 bis — registres : dépôt', () => {
    test('F8 : chaque entrée de chaque registre cite un rapport qui existe et qui nomme sa fonction (ou table) et son fichier', () => {
        const list = entrees();
        const lire = (p: string): string | null => (existsSync(join(process.cwd(), p)) ? readFileSync(join(process.cwd(), p), 'utf8') : null);
        const problems = checkRapports(list, lire);
        console.log(`[LOT13-0BIS-REGISTRES] ${list.length} entrées relues ; rapports : ${[...new Set(list.map((e) => e.rapport))].join(', ')}`);
        assert.deepEqual(problems, []);
    });
    test('C2 : inventaire des écritures TypeScript + registre = écritures trouvées, fichier par fichier', () => {
        const ws = tsMoneyWrites(process.cwd(), moneyTables(TABLES_CLASSEES.filter((t) => t.argent).map((t) => t.table)));
        console.log(`[LOT13-0BIS-REGISTRES] ${ws.length} écritures d'argent en TypeScript dans ${Object.keys(countByFile(ws)).length} fichiers ; registre : ${ECRITURES_TS.length}`);
        for (const w of ws) console.log(`[LOT13-0BIS-REGISTRES]   ${w.file}:${w.line} ${w.table}.${w.method}`);
        assert.deepEqual(checkInventaire(ws, INVENTAIRE_ECRITURES_TS, ECRITURES_TS), []);
    });
});
