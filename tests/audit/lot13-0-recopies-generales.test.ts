/**
 * Lot 13-0 — garde générale des recopies (remplace, pour les lots à venir, les fenêtres sans borne haute de cv12a-3,
 * cvavis2-3 S2, cv12c-3, l12c-statique, cv12d-3 et f4-recopies, désormais bornées à leur lot).
 *
 * Pour toute migration à partir de GARDES_DEPUIS (20261231 : 12e-1, correctifs urgents, lots 13 et suivants), chaque
 * redéfinition d'une fonction déjà définie (même schéma, même nom) :
 *  R1 part de la DERNIÈRE définition précédente : chaque ligne de celle-ci (commentaires retirés, espaces réduits, chaque
 *     occurrence comptée) est dans la redéfinition, sauf les lignes inscrites au registre tests/helpers/recopies-declarees.ts
 *     (fichier, fonction, ligne d'origine, nouvelle ligne qui doit être présente, raison). Une recopie faite depuis une
 *     définition plus ancienne perd les lignes ajoutées depuis : elle est rouge ;
 *  R2 une seule redéfinition par fonction et par lot (lot = premier mot après l'horodatage : 20270110000001_l13c1_x → l13c1).
 *     La création d'une fonction nouvelle n'est pas une redéfinition ;
 *  R3 fonction d'argent (liste ci-dessous, ou toute fonction dont l'ancienne ou la nouvelle définition écrit une table
 *     d'argent) : une ligne remplacée exige une raison non vide ;
 *  R4 une entrée du registre qui ne correspond à aucune ligne perdue est refusée (registre périmé) ;
 *  R5 (correctifs de la contre-vérification du lot 13c-1, S1 de docs/audit-lot13c1.md) ORDRE : les lignes de la dernière
 *     définition restent dans le même ordre (plus longue sous-suite commune avec la redéfinition, comme outOfOrder de
 *     tests/audit/cv13c1-3-statique.test.ts ; ajouter des lignes reste libre). Une ligne hors de cette sous-suite est
 *     « déplacée » : elle doit être déclarée au registre comme une ligne perdue (R1, R3), et son entrée n'est pas périmée
 *     (R4). Sans R5, une ligne changée dont le compte est compensé par une ligne identique ajoutée ailleurs, ou un contrôle
 *     déplacé après une écriture, passaient sans entrée au registre.
 *
 * Cas fictifs : la même fonction de contrôle est appliquée à des migrations écrites dans le test ; rien n'est écrit dans
 * supabase/migrations.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import {
    GARDES_DEPUIS, MONEY_WRITE, fileDefs, lotOf, normLine, normLines, readMigrations, type FnDef, type SqlFile,
} from '../helpers/sql-fonctions';
import { RECOPIES_DECLAREES, type RecopieDeclaree } from '../helpers/recopies-declarees';

const MIG = join(process.cwd(), 'supabase', 'migrations');

/** Fonctions d'argent (consigne du lot 13-0) ; les order_* sont les six recopiées par le 12d (cv12d-3 S2). */
const MONEY_FUNCTIONS = [
    'calculate_referral_commissions', 'finance_compute', 'fin_payment_sale_credit', 'fin_refund_apply', 'fin_referral_on_refund',
    'finance_setting_set', 'fin_setting_valid', 'platform_settings_defaults', 'finance_admin_earned', 'finance_admin_payments',
    'payment_confirm', 'withdrawal_request',
    'order_view', 'order_close_apply', 'order_payable_refusal', 'order_quote', 'order_create_checked', 'order_venue_menu',
    'notification_outbox_claim', 'notification_daily_checks',
] as const;

const writesMoney = (body: string | null): boolean => body !== null && new RegExp(MONEY_WRITE.source, 'i').test(body);
const isMoney = (name: string, ...bodies: Array<string | null>): boolean =>
    (MONEY_FUNCTIONS as readonly string[]).includes(name.split('.')[1]) || bodies.some(writesMoney);

/** R5 : lignes de `a` hors de la plus longue sous-suite commune avec `b` (perdues, changées ou déplacées), dans l'ordre. */
function outOfOrder(a: string[], b: string[]): string[] {
    const n = a.length;
    const m = b.length;
    const L: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const lost: string[] = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
        if (a[i] === b[j]) { i += 1; j += 1; } else if (L[i + 1][j] >= L[i][j + 1]) { lost.push(a[i]); i += 1; } else j += 1;
    }
    while (i < n) lost.push(a[i++]);
    return lost;
}

function count(ls: string[]): Map<string, number> {
    const m = new Map<string, number>();
    for (const l of ls) m.set(l, (m.get(l) ?? 0) + 1);
    return m;
}

/** Contrôle complet ; renvoie la liste des fautes (vide = vert). */
function checkRecopies(files: SqlFile[], start: string, registre: readonly RecopieDeclaree[]): string[] {
    const problems: string[] = [];
    const byName = new Map<string, FnDef[]>();
    for (const f of files) {
        for (const d of fileDefs(f)) {
            if (!byName.has(d.name)) byName.set(d.name, []);
            byName.get(d.name)!.push(d);
        }
    }
    const used = new Set<number>();
    const perLot = new Map<string, string[]>();
    for (const [name, defs] of byName) {
        defs.forEach((d, i) => {
            if (d.file < start) return;
            if (d.body === null) {
                problems.push(`${d.file} : ${name} sans corps entre dollars, non vérifiable`);
                return;
            }
            if (i === 0) return;
            const prev = defs[i - 1];
            const key = `${name} | ${lotOf(d.file)}`;
            perLot.set(key, [...(perLot.get(key) ?? []), d.file]);
            if (prev.body === null) {
                problems.push(`${d.file} : ${name} — définition précédente (${prev.file}) sans corps entre dollars, non vérifiable`);
                return;
            }
            const money = isMoney(name, prev.body, d.body);
            const now = count(normLines(d.body));
            // R1 : lignes dont une occurrence manque ; R5 : lignes hors de l'ordre d'origine (compte égal, place changée)
            const missing = new Set([...count(normLines(prev.body))].filter(([l, k]) => (now.get(l) ?? 0) < k).map(([l]) => l));
            const moved = new Set(outOfOrder(normLines(prev.body), normLines(d.body)).filter((l) => !missing.has(l)));
            for (const l of [...missing, ...moved]) {
                const entries = registre
                    .map((e, idx) => ({ e, idx }))
                    .filter(({ e }) => e.fichier === d.file && e.fonction.toLowerCase() === name && normLine(e.ligneOrigine) === l);
                if (entries.length === 0) {
                    problems.push(`${d.file} : ${name} — ligne de ${prev.file} ${moved.has(l) ? 'déplacée' : 'perdue'} sans être déclarée : ${JSON.stringify(l)}`);
                    continue;
                }
                for (const { e, idx } of entries) {
                    used.add(idx);
                    if (e.nouvelleLigne !== null && !now.has(normLine(e.nouvelleLigne))) {
                        problems.push(`${d.file} : ${name} — remplaçante déclarée absente de la recopie : ${JSON.stringify(e.nouvelleLigne)}`);
                    }
                    if (money && e.raison.trim() === '') {
                        problems.push(`${d.file} : ${name} — fonction d'argent : la ligne remplacée ${JSON.stringify(l)} n'a pas de raison`);
                    }
                }
            }
        });
    }
    for (const [key, fl] of perLot) {
        if (fl.length > 1) problems.push(`${key} : ${fl.length} redéfinitions dans le même lot (${fl.join(', ')}) ; une seule par lot`);
    }
    registre.forEach((e, idx) => {
        if (!used.has(idx)) problems.push(`registre périmé : ${e.fichier} ${e.fonction} ${JSON.stringify(e.ligneOrigine)} ne correspond à aucune ligne perdue`);
    });
    return problems;
}

// ── Cas fictifs ────────────────────────────────────────────────────────────────────────────────────────────────────
const fn = (name: string, body: string[]): string =>
    `CREATE OR REPLACE FUNCTION ${name}(p integer)\nRETURNS integer\nLANGUAGE plpgsql\nSET search_path = public\nAS $$\nDECLARE\n    v integer;\nBEGIN\n${body.map((l) => `    ${l}`).join('\n')}\nEND;\n$$;\n`;
const V1 = ['v := p + 1;', 'RETURN v;'];
const V2 = ['v := p + 1;', 'PERFORM 1; -- ajouté par le lot l4', 'RETURN v;'];
const BASE: SqlFile[] = [
    { file: '20261101000001_l3_base.sql', text: fn('public.zz_calc', V1) + fn('public.payment_confirm', V1) + fn('public.zz_ecrit', ['UPDATE public.refunds SET status = status WHERE id = p;', ...V1]) },
    { file: '20261102000001_l4_suite.sql', text: fn('public.zz_calc', V2) + fn('public.payment_confirm', V2) },
];
const at = (file: string, text: string): SqlFile[] => [...BASE, { file, text }];
const L13 = '20270110000001_l13zz_a.sql';
const declare = (o: Partial<RecopieDeclaree> & Pick<RecopieDeclaree, 'fonction' | 'ligneOrigine'>): RecopieDeclaree =>
    ({ fichier: L13, nouvelleLigne: null, raison: 'cas fictif', ...o });

describe('lot 13-0 — garde générale des recopies : cas fictifs', () => {
    const cases: Array<{ what: string; files: SqlFile[]; registre?: RecopieDeclaree[]; expect: 'vert' | RegExp[] }> = [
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
        { what: 'fonction d’argent de la liste (payment_confirm), ligne remplacée déclarée sans raison → rouge',
            files: at(L13, fn('public.payment_confirm', ['v := p + 2;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.payment_confirm', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 2;', raison: ' ' })],
            expect: [/public\.payment_confirm — fonction d'argent : la ligne remplacée "v := p \+ 1;" n'a pas de raison/] },
        { what: 'fonction d’argent de la liste, ligne remplacée déclarée avec raison → vert',
            files: at(L13, fn('public.payment_confirm', ['v := p + 2;', 'PERFORM 1;', 'RETURN v;'])),
            registre: [declare({ fonction: 'public.payment_confirm', ligneOrigine: 'v := p + 1;', nouvelleLigne: 'v := p + 2;', raison: 'montant corrigé' })], expect: 'vert' },
        { what: 'fonction hors liste qui écrit une table d’argent (refunds), ligne retirée sans raison → rouge',
            files: at(L13, fn('public.zz_ecrit', ['UPDATE public.refunds SET status = status WHERE id = p;', 'RETURN p;'])),
            registre: [declare({ fonction: 'public.zz_ecrit', ligneOrigine: 'v := p + 1;', raison: '' }), declare({ fonction: 'public.zz_ecrit', ligneOrigine: 'RETURN v;', raison: 'x' })],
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
        // R5 (correctifs de la contre-vérification du lot 13c-1)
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
    ];
    for (const c of cases) {
        test(c.what, () => {
            const problems = checkRecopies(c.files, GARDES_DEPUIS, c.registre ?? []);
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

    test('témoin : appliquée au lot avis (depuis 20261230), elle trouve ses 12 recopies et la ligne remplacée de cashouts_simulation_guard', () => {
        const names = new Set(files.filter((f) => f.file >= '20261230').flatMap((f) => fileDefs(f).map((d) => d.name)));
        for (const n of ['public.event_notice_recipient_count', 'public.event_change_notify', 'public.notif_event_status_changed', 'public.notification_outbox_claim',
            'public.account_phone_finalize', 'public.notif_enqueue_grouped', 'public.notif_admin_review_sms', 'private.order_product_review_notify',
            'private.order_review_batch_done', 'private.order_refund_blocked_notify', 'public.notification_daily_checks', 'public.cashouts_simulation_guard']) {
            assert.ok(names.has(n), `${n} lue dans les migrations du lot avis`);
        }
        const problems = checkRecopies(files, '20261230', []);
        console.log(`[LOT13-0-RECOPIES] témoin lot avis :\n    ${problems.join('\n    ')}`);
        assert.ok(problems.some((p) => /public\.cashouts_simulation_guard — ligne de 20261106000002_lot8_essai\.sql perdue sans être déclarée : "RAISE EXCEPTION USING ERRCODE = 'EV403', MESSAGE = 'SIMULATION_MISMATCH';"/.test(p)),
            'la ligne remplacée déclarée par cvavis2-3 (S2) est trouvée');
    });

    test('chaque fonction de la liste d’argent existe dans les migrations (aucune faute de frappe)', () => {
        const names = new Set(files.flatMap((f) => fileDefs(f).map((d) => d.name.split('.')[1])));
        assert.deepEqual(MONEY_FUNCTIONS.filter((n) => !names.has(n)), []);
    });

    test(`toutes les migrations à partir de ${GARDES_DEPUIS} : recopies conformes au registre`, () => {
        const later = files.filter((f) => f.file >= GARDES_DEPUIS).map((f) => f.file);
        const problems = checkRecopies(files, GARDES_DEPUIS, RECOPIES_DECLAREES);
        console.log(`[LOT13-0-RECOPIES] fichiers gardés : ${later.length === 0 ? 'aucun' : later.join(', ')} ; entrées du registre : ${RECOPIES_DECLAREES.length}`);
        assert.deepEqual(problems, []);
    });
});
