/**
 * Lot 13-0 — garde générale des recopies (remplace, pour les lots à venir, les fenêtres sans borne haute de cv12a-3,
 * cvavis2-3 S2, cv12c-3, l12c-statique, cv12d-3 et f4-recopies, désormais bornées à leur lot).
 *
 * Fichiers gardés : toute migration à partir de GARDES_DEPUIS (20261231 : 12e-1, correctifs urgents, lots 13 et suivants)
 * et, depuis le lot 13-0 bis (M3), toute migration absente du manifeste (tests/helpers/manifeste-migrations.ts), quelle
 * que soit sa date. Chaque redéfinition d'une fonction déjà définie (même schéma, même nom) :
 *  R1 part de la DERNIÈRE définition précédente : chaque ligne de celle-ci (commentaires retirés, espaces réduits, chaque
 *     occurrence comptée) est dans la redéfinition, sauf les lignes inscrites au registre tests/helpers/recopies-declarees.ts
 *     (fichier, fonction, ligne d'origine, nouvelle ligne qui doit être présente, raison). Une recopie faite depuis une
 *     définition plus ancienne perd les lignes ajoutées depuis : elle est rouge ;
 *  R2 une seule redéfinition par fonction et par lot (lot = premier mot après l'horodatage : 20270110000001_l13c1_x → l13c1).
 *     La création d'une fonction nouvelle n'est pas une redéfinition ;
 *  R3 fonction d'argent (liste ci-dessous, écrivain calculé, ou toute fonction dont l'ancienne ou la nouvelle définition écrit
 *     une table d'argent) : une ligne remplacée exige une raison d'au moins quatre mots (13-0 bis, F2) ;
 *  R4 une entrée du registre qui ne correspond à aucune ligne perdue est refusée (registre périmé) ;
 *  R5 (correctifs de la contre-vérification du lot 13c-1, S1 de docs/audit-lot13c1.md ; repris de lot13/c1-correctifs
 *     b2efb52b1) ORDRE : les lignes de la dernière définition restent dans le même ordre (plus longue sous-suite commune
 *     avec la redéfinition ; ajouter des lignes reste libre). Une ligne hors de cette sous-suite est « déplacée » : elle se
 *     déclare au registre comme une ligne perdue (avec nouvelleLigne égale à ligneOrigine), et son entrée n'est pas périmée.
 *
 * Lot 13-0 bis (docs/audit-lot13-0.md, décisions de Fallou du 29/11) :
 *  M1 EN-TÊTE : paramètres et DEFAULT, RETURNS, LANGUAGE, volatilité, SECURITY, STRICT, SET (search_path…) sont comparés
 *     comme des lignes (« SET search_path = public » perdue : rouge sauf inscrite) ; l'en-tête précédent tient compte des
 *     ALTER FUNCTION écrits entre les deux définitions ; tout ALTER FUNCTION / ROUTINE / PROCEDURE sur une fonction déjà
 *     définie, dans un fichier gardé, est rouge sauf inscrit à ALTER_FUNCTIONS (tests/helpers/registres-gardes.ts) ;
 *  M2 toute redéfinition d'une fonction d'argent, même par ajouts seuls, s'inscrit à REDEFINITIONS_ARGENT avec une raison
 *     d'au moins quatre mots ; seule une recopie IDENTIQUE (en-tête et corps normalisés) n'a rien à inscrire (décision du
 *     29/11 : elle ne change rien ; « tient R-h » de l'audit) ;
 *  M3/M4 une recopie dont la dernière définition vit dans un fichier du manifeste qui a changé est refusée (la « dernière
 *     définition » lue n'est plus celle qui est en base) ;
 *  M5 une fonction NOUVELLE qui reprend au moins la moitié des lignes d'une fonction d'argent existante (lignes de 15
 *     caractères ou plus, au moins 6) est traitée comme sa recopie : inscrite à REDEFINITIONS_ARGENT avec `source`, ses
 *     lignes perdues déclarées sous son propre nom ;
 *  F2 une entrée par occurrence ; remplaçante absente de l'ancienne définition (sauf ligne déplacée) ; raison d'argent de
 *     quatre mots ou plus ;
 *  F3 les lignes d'un corps déjà sans commentaires ne sont plus recoupées sur « -- » (un « -- » dans une chaîne compte).
 *
 * Cas fictifs : la même fonction de contrôle est appliquée à des migrations écrites dans le test ; rien n'est écrit dans
 * supabase/migrations.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import {
    GARDES_DEPUIS, MONEY_TABLES, alterFunctions, applyAlters, bodyLines, empreinte, fileDefs, headerLines, headerOf, lotOf, moneyTables,
    moneyWrites, outOfOrder, readMigrations, regLine, words, writers, type FnDef, type SqlFile,
} from '../helpers/sql-fonctions';
import { RECOPIES_DECLAREES, type RecopieDeclaree } from '../helpers/recopies-declarees';
import { ALTER_FUNCTIONS, REDEFINITIONS_ARGENT, TABLES_CLASSEES, type AlterDeclare, type RedefinitionArgent } from '../helpers/registres-gardes';
import { MANIFESTE_MIGRATIONS } from '../helpers/manifeste-migrations';

const MIG = join(process.cwd(), 'supabase', 'migrations');

/** Fonctions d'argent (consigne du lot 13-0) ; les order_* sont les six recopiées par le 12d (cv12d-3 S2). */
const MONEY_FUNCTIONS = [
    'calculate_referral_commissions', 'finance_compute', 'fin_payment_sale_credit', 'fin_refund_apply', 'fin_referral_on_refund',
    'finance_setting_set', 'fin_setting_valid', 'platform_settings_defaults', 'finance_admin_earned', 'finance_admin_payments',
    'payment_confirm', 'withdrawal_request',
    'order_view', 'order_close_apply', 'order_payable_refusal', 'order_quote', 'order_create_checked', 'order_venue_menu',
    'notification_outbox_claim', 'notification_daily_checks',
] as const;

function count(ls: string[]): Map<string, number> {
    const m = new Map<string, number>();
    for (const l of ls) m.set(l, (m.get(l) ?? 0) + 1);
    return m;
}

type Opts = { start: string; manifest?: Readonly<Record<string, string>> | null; tables?: readonly string[] };
type Regs = { recopies: readonly RecopieDeclaree[]; redefinitions?: readonly RedefinitionArgent[]; alters?: readonly AlterDeclare[] };
type Def = { f: SqlFile; d: FnDef };

/** Lignes de 15 caractères ou plus (M5 : BEGIN, END IF;, RETURN; et autres lignes courtes ne comptent pas). */
const longLines = (body: string): string[] => bodyLines(body).filter((l) => l.length >= 15);
function common(a: string[], b: string[]): number {
    const cb = count(b);
    let n = 0;
    for (const [l, k] of count(a)) n += Math.min(k, cb.get(l) ?? 0);
    return n;
}

/** Contrôle complet ; renvoie la liste des fautes (vide = vert). */
function checkRecopies(files: SqlFile[], opts: Opts, regs: Regs): string[] {
    const problems: string[] = [];
    const manifest = opts.manifest ?? null;
    const tables = opts.tables ?? MONEY_TABLES;
    const redefinitions = regs.redefinitions ?? [];
    const altersReg = regs.alters ?? [];
    const guarded = (file: string): boolean => file >= opts.start || (manifest !== null && !(file in manifest));
    const byFile = new Map(files.map((f) => [f.file, f]));
    const changed = (file: string): boolean => manifest !== null && file in manifest && empreinte(byFile.get(file)!.text) !== manifest[file];
    const byName = new Map<string, Def[]>();
    for (const f of files) {
        for (const d of fileDefs(f)) {
            if (!byName.has(d.name)) byName.set(d.name, []);
            byName.get(d.name)!.push({ f, d });
        }
    }
    const allAlters = files.flatMap((f) => alterFunctions(f));
    const W = writers(files, tables);
    const writes = (x: Def): boolean => x.d.body !== null && moneyWrites(x.f, tables).some((w) => !w.brut && w.pos >= x.d.bodyStart && w.pos < x.d.bodyEnd);
    const isMoney = (name: string, ...xs: Def[]): boolean =>
        (MONEY_FUNCTIONS as readonly string[]).includes(name.split('.')[1]) || W.has(name) || xs.some(writes);
    const moneyNames = [...byName.keys()].filter((n) => isMoney(n));

    const usedRec = new Set<number>();
    const usedRedef = new Set<number>();
    const usedAlter = new Set<number>();
    const perLot = new Map<string, string[]>();
    const before = (a: Def, b: Def): boolean => a.d.file < b.d.file || (a.d.file === b.d.file && a.d.start < b.d.start);

    for (const [name, defs] of byName) {
        defs.forEach((cur, i) => {
            const d = cur.d;
            if (!guarded(d.file)) return;
            if (d.body === null) {
                problems.push(`${d.file} : ${name} sans corps entre dollars, non vérifiable`);
                return;
            }
            let prev: Def | null = i > 0 ? defs[i - 1] : null;
            let source: string | null = null;
            let reprise = '';
            if (prev === null) {
                // M5 : fonction nouvelle qui reprend au moins la moitié des lignes d'une fonction d'argent existante
                const mine = longLines(d.body);
                let best: { x: Def; k: number; n: number } | null = null;
                for (const n of moneyNames) {
                    const x = byName.get(n)!.filter((y) => before(y, cur)).at(-1);
                    if (!x || x.d.body === null) continue;
                    const theirs = longLines(x.d.body);
                    if (theirs.length < 6) continue;
                    const k = common(theirs, mine);
                    if (2 * k >= theirs.length && (!best || k / theirs.length > best.k / best.n)) best = { x, k, n: theirs.length };
                }
                if (!best) return;
                prev = best.x;
                source = best.x.d.name;
                reprise = `reprend ${best.k} des ${best.n} lignes de ${source} (fonction d'argent, ${best.x.d.file}) : traitée comme sa recopie`;
            } else {
                const key = `${name} | ${lotOf(d.file)}`;
                perLot.set(key, [...(perLot.get(key) ?? []), d.file]);
            }
            if (changed(prev.d.file)) {
                problems.push(`${d.file} : ${name} — la dernière définition (${prev.d.file}) a changé depuis sa fusion (empreinte du manifeste) : recopie non vérifiable`);
                return;
            }
            if (prev.d.body === null) {
                problems.push(`${d.file} : ${name} — définition précédente (${prev.d.file}) sans corps entre dollars, non vérifiable`);
                return;
            }
            const p = prev;
            const between = allAlters.filter((a) => a.name === p.d.name
                && (a.file > p.d.file || (a.file === p.d.file && a.pos > p.d.end))
                && (a.file < d.file || (a.file === d.file && a.pos < d.start)));
            const oldL = [...headerLines(applyAlters(headerOf(p.f, p.d), between)), ...bodyLines(p.d.body!)];
            const newL = [...headerLines(headerOf(cur.f, d)), ...bodyLines(d.body)];
            const identical = source === null && oldL.length === newL.length && oldL.every((l, k) => l === newL[k]);
            const money = source !== null || isMoney(name, p, cur);
            // M2 (décision 4) et M5 : toute redéfinition d'argent s'inscrit, sauf recopie identique
            if (money && !identical) {
                const idx = redefinitions.findIndex((e) => e.fichier === d.file && e.fonction.toLowerCase() === name && (e.source?.toLowerCase() ?? null) === source);
                if (idx < 0) {
                    problems.push(source !== null
                        ? `${d.file} : ${name} — ${reprise}, sans être inscrite au registre des redéfinitions (source ${source})`
                        : `${d.file} : ${name} — fonction d'argent redéfinie (même par ajouts seuls) sans être inscrite au registre des redéfinitions`);
                } else usedRedef.add(idx);
            }
            const out = outOfOrder(oldL, newL);
            const cOld = count(oldL);
            const cNew = count(newL);
            for (const [l, c] of count(out)) {
                const missing = Math.max(0, (cOld.get(l) ?? 0) - (cNew.get(l) ?? 0));
                const entries = regs.recopies.map((e, idx) => ({ e, idx }))
                    .filter(({ e }) => e.fichier === d.file && e.fonction.toLowerCase() === name && regLine(e.ligneOrigine) === l);
                const primary = entries.filter(({ e }) => !e.suite);
                const suites = entries.filter(({ e }) => e.suite);
                for (let k = primary.length; k < c; k += 1) {
                    problems.push(`${d.file} : ${name} — ligne de ${p.d.file} ${k < missing ? 'perdue' : 'déplacée'} sans être déclarée : ${JSON.stringify(l)}`);
                }
                const taken = primary.slice(0, c);
                if (taken.length > 0) for (const s of suites) taken.push(s);
                let moves = 0;
                for (const { e, idx } of taken) {
                    usedRec.add(idx);
                    const nl = e.nouvelleLigne === null ? null : regLine(e.nouvelleLigne);
                    if (nl !== null && !cNew.has(nl)) {
                        problems.push(`${d.file} : ${name} — remplaçante déclarée absente de la recopie : ${JSON.stringify(e.nouvelleLigne)}`);
                    } else if (nl !== null && nl === l) {
                        if (e.suite) problems.push(`${d.file} : ${name} — suite d'une ligne coupée identique à la ligne d'origine : ${JSON.stringify(l)}`);
                        else moves += 1;
                    } else if (nl !== null && cOld.has(nl)) {
                        problems.push(`${d.file} : ${name} — remplaçante déjà présente dans la définition précédente, elle ne prouve rien : ${JSON.stringify(e.nouvelleLigne)}`);
                    }
                    if (e.suite && nl === null) problems.push(`${d.file} : ${name} — suite d'une ligne coupée sans nouvelle ligne : ${JSON.stringify(l)}`);
                    if (money && words(e.raison) < 4) {
                        problems.push(`${d.file} : ${name} — fonction d'argent : la ligne remplacée ${JSON.stringify(l)} n'a pas de raison (au moins quatre mots)`);
                    }
                }
                if (moves > c - missing) {
                    problems.push(`${d.file} : ${name} — ${moves} entrée(s) « déplacée » (remplaçante = ligne d'origine) pour ${c - missing} ligne(s) réellement déplacée(s) : ${JSON.stringify(l)} est perdue, pas déplacée`);
                }
            }
        });
    }
    for (const [key, fl] of perLot) {
        if (fl.length > 1) problems.push(`${key} : ${fl.length} redéfinitions dans le même lot (${fl.join(', ')}) ; une seule par lot`);
    }
    // M1 : ALTER FUNCTION sur une fonction déjà définie
    for (const f of files.filter((x) => guarded(x.file))) {
        for (const a of alterFunctions(f)) {
            const existed = (byName.get(a.name) ?? []).some(({ d }) => d.file < f.file || (d.file === f.file && d.start < a.pos));
            if (!existed) continue;
            const idx = altersReg.findIndex((e, k) => !usedAlter.has(k) && e.fichier === f.file && e.fonction.toLowerCase() === a.name
                && a.stmt.includes(e.extrait.replace(/\s+/g, ' ').trim()));
            if (idx < 0) problems.push(`${f.file}:${a.line} ${a.stmt} — ALTER sur une fonction existante (${a.name}) sans être inscrite au registre`);
            else usedAlter.add(idx);
        }
    }
    regs.recopies.forEach((e, idx) => {
        if (!usedRec.has(idx)) problems.push(`registre périmé : ${e.fichier} ${e.fonction} ${JSON.stringify(e.ligneOrigine)} ne correspond à aucune ligne perdue`);
    });
    redefinitions.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des redéfinitions : ${e.fichier} ${e.fonction} n'a pas de raison (au moins quatre mots)`);
        if (!usedRedef.has(idx)) problems.push(`registre périmé : redéfinition ${e.fichier} ${e.fonction}${e.source ? ` (source ${e.source})` : ''} ne correspond à aucune redéfinition d'argent changée`);
    });
    altersReg.forEach((e, idx) => {
        if (words(e.raison) < 4) problems.push(`registre des ALTER : ${e.fichier} ${e.fonction} n'a pas de raison (au moins quatre mots)`);
        if (!usedAlter.has(idx)) problems.push(`registre périmé : ALTER ${e.fichier} ${e.fonction} ${JSON.stringify(e.extrait)} ne correspond à aucune instruction`);
    });
    return problems;
}

// ── Cas fictifs ────────────────────────────────────────────────────────────────────────────────────────────────────
const fn = (name: string, body: string[], head = 'RETURNS integer\nLANGUAGE plpgsql\nSET search_path = public'): string =>
    `CREATE OR REPLACE FUNCTION ${name}(p integer)\n${head}\nAS $$\nDECLARE\n    v integer;\nBEGIN\n${body.map((l) => `    ${l}`).join('\n')}\nEND;\n$$;\n`;
const V1 = ['v := p + 1;', 'RETURN v;'];
const V2 = ['v := p + 1;', 'PERFORM 1; -- ajouté par le lot l4', 'RETURN v;'];
const BASE: SqlFile[] = [
    { file: '20261101000001_l3_base.sql', text: fn('public.zz_calc', V1) + fn('public.payment_confirm', V1) + fn('public.zz_ecrit', ['UPDATE public.refunds SET status = status WHERE id = p;', ...V1]) },
    { file: '20261102000001_l4_suite.sql', text: fn('public.zz_calc', V2) + fn('public.payment_confirm', V2) },
];
const at = (file: string, text: string): SqlFile[] => [...BASE, { file, text }];
const L13 = '20270110000001_l13zz_a.sql';
const RAPPORT = 'docs/lot13zz-rapport.md';
const declare = (o: Partial<RecopieDeclaree> & Pick<RecopieDeclaree, 'fonction' | 'ligneOrigine'>): RecopieDeclaree =>
    ({ fichier: L13, nouvelleLigne: null, raison: 'cas fictif écrit pour la garde', rapport: RAPPORT, ...o });
const redef = (fonction: string, o: Partial<RedefinitionArgent> = {}): RedefinitionArgent =>
    ({ fichier: L13, fonction, raison: 'cas fictif : redéfinition relue par le rapport', rapport: RAPPORT, ...o });
/** Fonction d'argent fictive aux lignes longues (M5). */
const LONG = [
    'v := public.fin_round_up(p * 3 / 100) + 1;', "RAISE NOTICE 'calcul du frais de service %', v;", 'PERFORM public.zz_trace_montant(v, p);',
    "IF v > 1000000 THEN RAISE EXCEPTION 'montant hors borne'; END IF;", 'v := v + public.fin_round_up(p * 2 / 100);', 'PERFORM public.zz_trace_montant(v, p + 1);',
    "UPDATE public.refunds SET status = 'SUCCESS' WHERE id = p;", 'RETURN v;',
];
const V1_V2_MANIFEST = { '20261101000001_l3_base.sql': empreinte(BASE[0].text), '20261102000001_l4_suite.sql': empreinte(BASE[1].text) };

describe('lot 13-0 — garde générale des recopies : cas fictifs', () => {
    const cases: Array<{ what: string; files: SqlFile[]; registre?: RecopieDeclaree[]; redef?: RedefinitionArgent[]; alters?: AlterDeclare[];
        manifest?: Record<string, string>; expect: 'vert' | RegExp[] }> = [
        { what: 'recopie de la dernière définition qui ajoute seulement des lignes → vert',
            files: at(L13, fn('public.zz_calc', [...V2, 'PERFORM 2;'])), expect: 'vert' },
        { what: 'recopie identique, espaces et commentaires changés → vert (espaces normalisés)',
            files: at(L13, fn('public.zz_calc', ['v  :=   p + 1;   -- autre commentaire', 'PERFORM 1;', '  RETURN v;'])), expect: 'vert' },
        { what: 'ligne perdue non déclarée → rouge',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'RETURN v;', 'PERFORM 2;'])), expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql perdue sans être déclarée : "PERFORM 1;"/] },
        { what: 'ligne remplacée déclarée au registre, remplaçante présente → vert',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'PERFORM 3;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'PERFORM 1; -- ajouté par le lot l4', nouvelleLigne: 'PERFORM 3;' })], expect: 'vert' },
        { what: 'ligne remplacée déclarée, remplaçante absente → rouge',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'PERFORM 1;', nouvelleLigne: 'PERFORM 3;' })], expect: [/remplaçante déclarée absente de la recopie : "PERFORM 3;"/] },
        { what: 'deux recopies de la même fonction dans un lot (sans ligne perdue) → rouge',
            files: [...at(L13, fn('public.zz_calc', V2)), { file: '20270110000002_l13zz_b.sql', text: fn('public.zz_calc', [...V2, 'PERFORM 2;']) }],
            expect: [/public\.zz_calc \| l13zz : 2 redéfinitions dans le même lot \(20270110000001_l13zz_a\.sql, 20270110000002_l13zz_b\.sql\)/] },
        { what: 'une recopie dans chacun de deux lots, chacune depuis la précédente → vert',
            files: [...at(L13, fn('public.zz_calc', [...V2, 'PERFORM 2;'])), { file: '20270112000001_l13yy_a.sql', text: fn('public.zz_calc', [...V2, 'PERFORM 2;', 'PERFORM 4;']) }],
            expect: 'vert' },
        { what: 'recopie faite depuis une définition qui n’est pas la dernière (V1 au lieu de V2) → rouge',
            files: at(L13, fn('public.zz_calc', [...V1, 'PERFORM 2;'])), expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql perdue sans être déclarée : "PERFORM 1;"/] },
        { what: 'recopie d’un lot plus ancien qui part de la définition du lot l13zz, pas de la dernière (l13yy) → rouge',
            files: [...at(L13, fn('public.zz_calc', [...V2, 'PERFORM 2;'])), { file: '20270112000001_l13yy_a.sql', text: fn('public.zz_calc', [...V2, 'PERFORM 2;', 'PERFORM 4;']) },
                { file: '20270115000001_l13xx_a.sql', text: fn('public.zz_calc', [...V2, 'PERFORM 2;']) }],
            expect: [/20270115000001_l13xx_a\.sql : public\.zz_calc — ligne de 20270112000001_l13yy_a\.sql perdue sans être déclarée : "PERFORM 4;"/] },
        { what: 'ligne présente deux fois, une seule gardée → rouge (chaque occurrence compte)',
            files: [...BASE, { file: '20261103000001_l5_double.sql', text: fn('public.zz_calc', [...V2, 'RETURN v;']) }, { file: L13, text: fn('public.zz_calc', V2) }],
            expect: [/ligne de 20261103000001_l5_double\.sql perdue sans être déclarée : "RETURN v;"/] },
        // 13-0 bis : redéfinition inscrite (décision 4) pour garder une seule faute attendue, raison de quatre mots ou plus (F2)
        { what: 'fonction d’argent de la liste (payment_confirm), ligne remplacée déclarée sans raison → rouge',
            files: at(L13, fn('public.payment_confirm', ['v := p + 2;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.payment_confirm', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 2;', raison: ' ' })], redef: [redef('public.payment_confirm')],
            expect: [/public\.payment_confirm — fonction d'argent : la ligne remplacée "v := p \+ 1;" n'a pas de raison/] },
        { what: 'fonction d’argent de la liste, ligne remplacée déclarée avec raison → vert',
            files: at(L13, fn('public.payment_confirm', ['v := p + 2;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.payment_confirm', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 2;', raison: 'montant corrigé après la décision du client' })],
            redef: [redef('public.payment_confirm')], expect: 'vert' },
        { what: 'fonction hors liste qui écrit une table d’argent (refunds), ligne retirée sans raison → rouge',
            files: at(L13, fn('public.zz_ecrit', ['UPDATE public.refunds SET status = status WHERE id = p;', 'RETURN p;'])),
            registre: [declare({ fonction: 'public.zz_ecrit', ligneOrigine: 'v := p + 1;', raison: '' }), declare({ fonction: 'public.zz_ecrit', ligneOrigine: 'RETURN v;', raison: 'retour du paramètre seul désormais' })],
            redef: [redef('public.zz_ecrit')],
            expect: [/public\.zz_ecrit — fonction d'argent : la ligne remplacée "v := p \+ 1;" n'a pas de raison/] },
        { what: 'fonction ordinaire, ligne retirée déclarée sans raison → vert (raison exigée pour l’argent seulement)',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'RETURN v;'])), registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'PERFORM 1;', raison: '' })], expect: 'vert' },
        { what: 'entrée du registre qui ne correspond à aucune ligne perdue → rouge (registre périmé)',
            files: at(L13, fn('public.zz_calc', [...V2, 'PERFORM 2;'])), registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'RETURN v;' })],
            expect: [/registre périmé : 20270110000001_l13zz_a\.sql public\.zz_calc "RETURN v;"/] },
        { what: 'fonction créée dans le lot puis redéfinie une fois dans le même lot → vert (la création n’est pas une redéfinition)',
            files: [...BASE, { file: L13, text: fn('public.zz_neuve', V1) }, { file: '20270110000002_l13zz_cv.sql', text: fn('public.zz_neuve', V2) }], expect: 'vert' },
        { what: 'même nom dans un autre schéma (private.zz_calc) : fonction distincte, création → vert',
            files: at(L13, fn('private.zz_calc', ['RETURN p;'])), expect: 'vert' },
        { what: 'schéma non écrit = public : CREATE FUNCTION zz_calc( … ) qui perd une ligne → rouge',
            files: at(L13, fn('zz_calc', V1)), expect: [/public\.zz_calc — ligne de 20261102000001_l4_suite\.sql perdue/] },
        { what: '« $$ » dans un commentaire avant la fonction : corps lu correctement, ligne perdue → rouge',
            files: at(L13, `-- corps entre $$ et $$ ci-dessous\n${fn('public.zz_calc', V1)}`), expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql perdue sans être déclarée : "PERFORM 1;"/] },
        // R5 (correctifs de la contre-vérification du lot 13c-1, repris de b2efb52b1)
        { what: 'R5 : ligne déplacée (aucune ligne perdue au compte) sans déclaration → rouge',
            files: at(L13, fn('public.zz_calc', ['PERFORM 1;', 'v := p + 1;', 'RETURN v;'])),
            expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql déplacée sans être déclarée : "v := p \+ 1;"/] },
        { what: 'R5 : ligne changée dont le compte est compensé par la même ligne ajoutée ailleurs → rouge',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'EXIT bloc;', 'RETURN v;', 'PERFORM 1;'])),
            expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql déplacée sans être déclarée : "PERFORM 1;"/] },
        { what: 'R5 : ligne déplacée déclarée (même ligne, raison) → vert, entrée non périmée (R4)',
            files: at(L13, fn('public.zz_calc', ['PERFORM 1;', 'v := p + 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 1;', raison: 'calcul remonté après le contrôle' })], expect: 'vert' },
        { what: 'migration antérieure à GARDES_DEPUIS qui perd une ligne : hors de cette garde (son lot a son propre test) → vert',
            files: [...BASE, { file: '20261103000001_l5_ancien.sql', text: fn('public.zz_calc', V1) }], expect: 'vert' },

        // ── Lot 13-0 bis ──
        // M1 : en-tête
        { what: 'M1 : SET search_path retiré (SECURITY DEFINER gardé), corps identique → rouge',
            files: [...BASE, { file: '20261104000001_l6_def.sql', text: fn('public.zz_calc', V2, 'RETURNS integer\nLANGUAGE plpgsql\nSECURITY DEFINER\nSET search_path = public') },
                { file: L13, text: fn('public.zz_calc', V2, 'RETURNS integer\nLANGUAGE plpgsql\nSECURITY DEFINER') }],
            expect: [/zz_calc — ligne de 20261104000001_l6_def\.sql perdue sans être déclarée : "SET search_path = public"/] },
        { what: 'M1 : SET search_path retiré, ligne d’en-tête déclarée → vert',
            files: at(L13, fn('public.zz_calc', V2, 'RETURNS integer\nLANGUAGE plpgsql')),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'SET search_path = public' })], expect: 'vert' },
        { what: 'M1 : SECURITY INVOKER → DEFINER, RETURNS, LANGUAGE, volatilité, STRICT changés → rouge pour chacun',
            files: at(L13, fn('public.zz_calc', V2, 'RETURNS bigint\nLANGUAGE sql\nSTABLE\nSTRICT\nSECURITY DEFINER\nSET search_path = public')),
            expect: [/perdue sans être déclarée : "RETURNS integer"/, /perdue sans être déclarée : "LANGUAGE plpgsql"/, /perdue sans être déclarée : "VOLATILE"/,
                /perdue sans être déclarée : "SECURITY INVOKER"/, /perdue sans être déclarée : "CALLED ON NULL INPUT"/] },
        { what: 'M1 : paramètres et DEFAULT changés → rouge',
            files: at(L13, fn('public.zz_calc', V2).replace('(p integer)', '(p integer DEFAULT 0)')),
            expect: [/perdue sans être déclarée : "PARAMÈTRES \(p integer\)"/] },
        { what: 'M1 : en-tête précédent posé par ALTER FUNCTION (search_path) puis recopie sans lui → rouge',
            files: [...at('20261105000001_l7_alter.sql', 'ALTER FUNCTION public.zz_calc(integer) SET search_path = public, extensions;\n'),
                { file: L13, text: fn('public.zz_calc', V2, 'RETURNS integer\nLANGUAGE plpgsql') }],
            expect: [/zz_calc — ligne de 20261102000001_l4_suite\.sql perdue sans être déclarée : "SET search_path = public, extensions"/] },
        { what: 'M1 : ALTER FUNCTION sur une fonction existante dans un fichier gardé → rouge',
            files: at(L13, 'ALTER FUNCTION public.zz_calc(integer) RESET search_path;\nALTER FUNCTION public.zz_calc(integer) SECURITY INVOKER;\n'),
            expect: [/20270110000001_l13zz_a\.sql:1 ALTER FUNCTION public\.zz_calc\(integer\) RESET search_path; — ALTER sur une fonction existante \(public\.zz_calc\) sans être inscrite au registre/,
                /:2 ALTER FUNCTION public\.zz_calc\(integer\) SECURITY INVOKER; — ALTER sur une fonction existante/] },
        { what: 'M1 : ALTER FUNCTION inscrit (fichier, fonction, extrait, raison) → vert ; fonction inconnue → hors règle',
            files: at(L13, 'ALTER FUNCTION public.zz_calc(integer) OWNER TO postgres;\nALTER FUNCTION public.zz_inconnue() OWNER TO postgres;\n'),
            alters: [{ fichier: L13, fonction: 'public.zz_calc', extrait: 'OWNER TO postgres', raison: 'propriétaire ramené au rôle postgres', rapport: RAPPORT }], expect: 'vert' },
        { what: 'M1 : ALTER inscrit qui ne correspond à rien → rouge (registre périmé)',
            files: at(L13, fn('public.zz_calc', [...V2, 'PERFORM 2;'])),
            alters: [{ fichier: L13, fonction: 'public.zz_calc', extrait: 'OWNER TO postgres', raison: 'propriétaire ramené au rôle postgres', rapport: RAPPORT }],
            expect: [/registre périmé : ALTER 20270110000001_l13zz_a\.sql public\.zz_calc "OWNER TO postgres"/] },
        // M2 (décision 4)
        { what: 'M2 : fonction d’argent recopiée avec un RETURN anticipé (toutes les lignes gardées, dans l’ordre) → rouge',
            files: at(L13, fn('public.payment_confirm', ['RETURN 0;', ...V2])),
            expect: [/public\.payment_confirm — fonction d'argent redéfinie \(même par ajouts seuls\) sans être inscrite au registre des redéfinitions/] },
        { what: 'M2 : fonction d’argent, ajout inscrit au registre des redéfinitions → vert',
            files: at(L13, fn('public.payment_confirm', [...V2, 'PERFORM 2;'])), redef: [redef('public.payment_confirm')], expect: 'vert' },
        { what: 'M2 : fonction d’argent recopiée À L’IDENTIQUE (espaces, commentaires) → vert sans inscription (décision du 29/11)',
            files: at(L13, fn('public.payment_confirm', ['v  :=  p + 1;  -- recopie', 'PERFORM 1;', 'RETURN v;'])), expect: 'vert' },
        { what: 'M2 : redéfinition inscrite avec une raison de deux mots → rouge ; inscrite pour une recopie identique → périmée',
            files: at(L13, fn('public.payment_confirm', V2)), redef: [redef('public.payment_confirm', { raison: 'montant corrigé' })],
            expect: [/registre des redéfinitions : 20270110000001_l13zz_a\.sql public\.payment_confirm n'a pas de raison/, /registre périmé : redéfinition 20270110000001_l13zz_a\.sql public\.payment_confirm/] },
        { what: 'M2 : écrivain calculé (zz_relais appelle zz_ecrit, qui écrit refunds), ligne ajoutée → rouge sans inscription',
            files: [...at('20261103000001_l5_relais.sql', fn('public.zz_relais', ['PERFORM public.zz_ecrit(p);', 'RETURN p;'])),
                { file: L13, text: fn('public.zz_relais', ['PERFORM public.zz_ecrit(p);', 'PERFORM 2;', 'RETURN p;']) }],
            expect: [/public\.zz_relais — fonction d'argent redéfinie \(même par ajouts seuls\) sans être inscrite au registre des redéfinitions/] },
        // M5
        { what: 'M5 : fonction nouvelle qui reprend la fonction d’argent zz_frais sous un autre nom, une ligne changée → rouge',
            files: [...at('20261103000001_l5_frais.sql', fn('public.zz_frais', LONG)),
                { file: L13, text: fn('public.zz_frais_v2', LONG.map((l) => (l.startsWith('v := public.fin_round_up(p * 3') ? 'v := 0;' : l))) }],
            expect: [/public\.zz_frais_v2 — reprend 6 des 7 lignes de public\.zz_frais \(fonction d'argent, 20261103000001_l5_frais\.sql\) : traitée comme sa recopie, sans être inscrite au registre des redéfinitions/,
                /public\.zz_frais_v2 — ligne de 20261103000001_l5_frais\.sql perdue sans être déclarée : "v := public\.fin_round_up\(p \* 3 \/ 100\) \+ 1;"/] },
        { what: 'M5 : la même, inscrite (source) et sa ligne perdue déclarée sous son nom → vert',
            files: [...at('20261103000001_l5_frais.sql', fn('public.zz_frais', LONG)),
                { file: L13, text: fn('public.zz_frais_v2', LONG.map((l) => (l.startsWith('v := public.fin_round_up(p * 3') ? 'v := 0;' : l))) }],
            redef: [redef('public.zz_frais_v2', { source: 'public.zz_frais' })],
            registre: [declare({ fonction: 'public.zz_frais_v2', ligneOrigine: 'v := public.fin_round_up(p * 3 / 100) + 1;', nouvelleLigne: 'v := 0;', raison: 'variante sans frais de service, relue' })],
            expect: 'vert' },
        { what: 'M5 : fonction nouvelle qui ne reprend que trois lignes sur sept → vert (création)',
            files: [...at('20261103000001_l5_frais.sql', fn('public.zz_frais', LONG)), { file: L13, text: fn('public.zz_autre', LONG.slice(0, 3)) }], expect: 'vert' },
        // F2
        { what: 'F2 : une seule entrée pour deux occurrences perdues de la même ligne → rouge',
            files: [...BASE, { file: '20261103000001_l5_double.sql', text: fn('public.zz_calc', ['END IF;', ...V2, 'END IF;']) }, { file: L13, text: fn('public.zz_calc', V2) }],
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'END IF;' })],
            expect: [/zz_calc — ligne de 20261103000001_l5_double\.sql perdue sans être déclarée : "END IF;"/] },
        { what: 'F2 : deux entrées pour deux occurrences → vert ; une troisième → périmée',
            files: [...BASE, { file: '20261103000001_l5_double.sql', text: fn('public.zz_calc', ['END IF;', ...V2, 'END IF;']) }, { file: L13, text: fn('public.zz_calc', V2) }],
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'END IF;' }), declare({ fonction: 'public.zz_calc', ligneOrigine: 'END IF;' }), declare({ fonction: 'public.zz_calc', ligneOrigine: 'END IF;' })],
            expect: [/registre périmé : 20270110000001_l13zz_a\.sql public\.zz_calc "END IF;"/] },
        { what: 'F2 : remplaçante déjà présente dans la définition précédente → rouge',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'PERFORM 1;', nouvelleLigne: 'RETURN v;' })],
            expect: [/remplaçante déjà présente dans la définition précédente, elle ne prouve rien : "RETURN v;"/] },
        { what: 'F2 : ligne perdue déclarée comme « déplacée » (remplaçante = ligne d’origine) → rouge',
            files: at(L13, fn('public.zz_calc', ['v := p + 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'PERFORM 1;', nouvelleLigne: 'PERFORM 1;' })],
            expect: [/remplaçante déclarée absente de la recopie : "PERFORM 1;"/] },
        { what: 'F2 : fonction d’argent, raison « . » → rouge',
            files: at(L13, fn('public.payment_confirm', ['v := p + 2;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.payment_confirm', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 2;', raison: '.' })], redef: [redef('public.payment_confirm')],
            expect: [/fonction d'argent : la ligne remplacée "v := p \+ 1;" n'a pas de raison \(au moins quatre mots\)/] },
        { what: 'F2 : ligne coupée en deux (entrée + suite) → vert ; suite seule, sans entrée principale → périmée',
            files: at(L13, fn('public.zz_calc', ['v := p', '+ 1;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.zz_calc', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p' }), declare({ fonction: 'public.zz_calc', ligneOrigine: 'v := p + 1;', nouvelleLigne: '+ 1;', suite: true }),
                declare({ fonction: 'public.zz_calc', ligneOrigine: 'RETURN 7;', nouvelleLigne: 'PERFORM 9;', suite: true })],
            expect: [/registre périmé : 20270110000001_l13zz_a\.sql public\.zz_calc "RETURN 7;"/] },
        // F3
        { what: 'F3 : « -- » dans une chaîne, la fin de la ligne change (taux 0.10 → 0.00) → rouge',
            files: [...at('20261103000001_l5_taux.sql', fn('public.zz_calc', [...V2, "PERFORM 'taux--0.10';"])), { file: L13, text: fn('public.zz_calc', [...V2, "PERFORM 'taux--0.00';"]) }],
            expect: [/perdue sans être déclarée : "PERFORM 'taux--0\.10';"/] },
        // M3 / M4 : manifeste
        { what: 'M4 : dernière définition dans un fichier du manifeste qui a changé → rouge (recopie non vérifiable)',
            files: at(L13, fn('public.zz_calc', V1)), manifest: { ...V1_V2_MANIFEST, '20261102000001_l4_suite.sql': '0'.repeat(64) },
            expect: [/zz_calc — la dernière définition \(20261102000001_l4_suite\.sql\) a changé depuis sa fusion/] },
        { what: 'M3 : fichier absent du manifeste daté avant GARDES_DEPUIS → jugé quand même, ligne perdue → rouge',
            files: [...BASE, { file: '20261229000001_l13zz_cv.sql', text: fn('public.zz_calc', V1) }], manifest: V1_V2_MANIFEST,
            expect: [/20261229000001_l13zz_cv\.sql : public\.zz_calc — ligne de 20261102000001_l4_suite\.sql perdue sans être déclarée : "PERFORM 1;"/] },
        { what: 'M3 : le même fichier inscrit au manifeste (fusionné avant les gardes) → hors de cette garde → vert',
            files: [...BASE, { file: '20261229000001_l13zz_cv.sql', text: fn('public.zz_calc', V1) }],
            manifest: { ...V1_V2_MANIFEST, '20261229000001_l13zz_cv.sql': empreinte(fn('public.zz_calc', V1)) }, expect: 'vert' },
    ];
    for (const c of cases) {
        test(c.what, () => {
            const problems = checkRecopies(c.files, { start: GARDES_DEPUIS, manifest: c.manifest ?? null }, { recopies: c.registre ?? [], redefinitions: c.redef ?? [], alters: c.alters ?? [] });
            console.log(`[LOT13-0-RECOPIES] ${c.what}\n    ${problems.length === 0 ? 'aucune faute' : problems.join('\n    ')}`);
            if (c.expect === 'vert') assert.deepEqual(problems, []);
            else {
                assert.equal(problems.length, c.expect.length, problems.join('\n'));
                c.expect.forEach((re, i) => assert.match(problems[i], re));
            }
        });
    }
});

describe('lot 13-0 — garde générale des recopies : migrations réelles', () => {
    const files = readMigrations(MIG);
    const tables = moneyTables(TABLES_CLASSEES.filter((t) => t.argent).map((t) => t.table));

    test('témoin : appliquée au lot avis (depuis 20261230), elle trouve ses 12 recopies et la ligne remplacée de cashouts_simulation_guard', () => {
        const names = new Set(files.filter((f) => f.file >= '20261230').flatMap((f) => fileDefs(f).map((d) => d.name)));
        for (const n of ['public.event_notice_recipient_count', 'public.event_change_notify', 'public.notif_event_status_changed', 'public.notification_outbox_claim',
            'public.account_phone_finalize', 'public.notif_enqueue_grouped', 'public.notif_admin_review_sms', 'private.order_product_review_notify',
            'private.order_review_batch_done', 'private.order_refund_blocked_notify', 'public.notification_daily_checks', 'public.cashouts_simulation_guard']) {
            assert.ok(names.has(n), `${n} lue dans les migrations du lot avis`);
        }
        const problems = checkRecopies(files, { start: '20261230', tables }, { recopies: [] });
        console.log(`[LOT13-0-RECOPIES] témoin lot avis :\n    ${problems.join('\n    ')}`);
        assert.ok(problems.some((p) => /public\.cashouts_simulation_guard — ligne de 20261106000002_lot8_essai\.sql perdue sans être déclarée : "RAISE EXCEPTION USING ERRCODE = 'EV403', MESSAGE = 'SIMULATION_MISMATCH';"/.test(p)),
            'la ligne remplacée déclarée par cvavis2-3 (S2) est trouvée');
    });

    test('chaque fonction de la liste d’argent existe dans les migrations (aucune faute de frappe)', () => {
        const names = new Set(files.flatMap((f) => fileDefs(f).map((d) => d.name.split('.')[1])));
        assert.deepEqual(MONEY_FUNCTIONS.filter((n) => !names.has(n)), []);
    });

    test(`toutes les migrations à partir de ${GARDES_DEPUIS} : recopies conformes au registre`, () => {
        const later = files.filter((f) => f.file >= GARDES_DEPUIS || !(f.file in MANIFESTE_MIGRATIONS)).map((f) => f.file);
        const problems = checkRecopies(files, { start: GARDES_DEPUIS, manifest: MANIFESTE_MIGRATIONS, tables },
            { recopies: RECOPIES_DECLAREES, redefinitions: REDEFINITIONS_ARGENT, alters: ALTER_FUNCTIONS });
        console.log(`[LOT13-0-RECOPIES] fichiers gardés : ${later.length === 0 ? 'aucun' : later.join(', ')} ; entrées du registre : ${RECOPIES_DECLAREES.length}, redéfinitions : ${REDEFINITIONS_ARGENT.length}, ALTER : ${ALTER_FUNCTIONS.length}`);
        assert.deepEqual(problems, []);
    });
});
