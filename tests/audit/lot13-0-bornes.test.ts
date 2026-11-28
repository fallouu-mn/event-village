/**
 * Lot 13-0 — preuve des six bornes hautes (cv12a-3, cvavis2-3 S2 et S3, cv12c-3, l12c-statique, cv12d-3, f4-recopies).
 *
 * Pour chacun, le VRAI test est lancé sur une copie de l'arbre (dossier temporaire ; rien n'est écrit dans
 * supabase/migrations du dépôt) :
 *  - copie intacte : vert (témoin : la copie se comporte comme le dépôt) ;
 *  - faute simulée DANS l'intervalle du lot audité (seconde recopie, ligne perdue, écriture d'argent) : rouge, avec le
 *    message de l'assertion du test (preuve que la protection du lot est intacte) ;
 *  - recopie d'un lot suivant (20270110000001_l13zz_simulation.sql) qui change une ligne, et pour S3 écrit de l'argent :
 *    vert (le test ne juge plus les lots suivants ; ils le sont par lot13-0-recopies-generales et lot13-0-argent-general).
 *    Avant le lot 13-0, ce dernier cas était rouge pour les six tests (sorties au rapport, docs/lot13-0-rapport.md).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileDefs, normLine, normLines, type FnDef } from '../helpers/sql-fonctions';

const ROOT = process.cwd();
let TMP = '';
const mig = (): string => path.join(TMP, 'supabase', 'migrations');
const LATER = '20270110000001_l13zz_simulation.sql';

before(() => {
    TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lot13-0-bornes-'));
    for (const d of ['app', 'components', 'lib', 'hooks', 'tests', path.join('supabase', 'migrations')]) {
        fs.cpSync(path.join(ROOT, d), path.join(TMP, d), { recursive: true });
    }
    for (const f of ['tsconfig.json', 'package.json', 'globals.d.ts']) fs.copyFileSync(path.join(ROOT, f), path.join(TMP, f));
    fs.symlinkSync(fs.realpathSync(path.join(ROOT, 'node_modules')), path.join(TMP, 'node_modules'), 'junction');
});
after(() => {
    if (TMP) fs.rmSync(TMP, { recursive: true, force: true });
});

// ── Lecture et modification de la copie ────────────────────────────────────────────────────────────────────────────
const read = (file: string): string => fs.readFileSync(path.join(mig(), file), 'utf8');
function defsOf(name: string): FnDef[] {
    return fs.readdirSync(mig()).filter((f) => /^\d{14}_.+\.sql$/.test(f)).sort()
        .flatMap((file) => fileDefs({ file, text: read(file) }).filter((d) => d.name === name));
}
const inRange = (name: string, from: string, to: string): FnDef => {
    const d = defsOf(name).filter((x) => x.file >= from && x.file < to).at(-1);
    assert.ok(d, `${name} : aucune définition entre ${from} et ${to}`);
    return d!;
};
/** Ligne de plus de 20 caractères présente exactement une fois dans chaque définition de la fonction. */
function stableLine(name: string): string {
    const all = defsOf(name).map((d) => normLines(d.body ?? ''));
    const l = all.at(-1)!.find((x) => x.length >= 20 && all.every((ls) => ls.filter((y) => y === x).length === 1));
    assert.ok(l, `${name} : aucune ligne commune à toutes ses définitions`);
    return l!;
}
/** Texte d'une définition entière (CREATE … $$;), la ligne `target` remplacée par `by` (null : retirée). */
function statement(d: FnDef, target?: string, by?: string | null): string {
    const text = read(d.file);
    const stop = text.indexOf(';', d.end);
    let body = text.slice(d.bodyStart, d.bodyEnd);
    if (target !== undefined) body = replaceLine(body, target, by ?? null);
    return `${text.slice(d.start, d.bodyStart)}${body}${text.slice(d.bodyEnd, stop + 1)}\n`;
}
function replaceLine(body: string, target: string, by: string | null): string {
    const ls = body.split('\n');
    const i = ls.findIndex((l) => normLine(l) === target);
    assert.ok(i >= 0, `ligne introuvable : ${target}`);
    if (by === null) ls.splice(i, 1);
    else ls[i] = `    ${by}`;
    return ls.join('\n');
}
/** Le fichier de la définition, avec la ligne retirée du corps de CETTE définition. */
function fileWithout(d: FnDef, target: string): string {
    const text = read(d.file);
    return text.slice(0, d.bodyStart) + replaceLine(text.slice(d.bodyStart, d.bodyEnd), target, null) + text.slice(d.bodyEnd);
}

type Change = { file: string; text: string };
/** Applique les changements à la copie, lance le vrai test, remet la copie en l'état. */
function runWith(changes: Change[], testFile: string, pattern: string): { code: number; out: string; pass: number; fail: number } {
    const saved = changes.map((c) => ({ file: c.file, old: fs.existsSync(path.join(mig(), c.file)) ? read(c.file) : null }));
    try {
        for (const c of changes) fs.writeFileSync(path.join(mig(), c.file), c.text);
        const env: NodeJS.ProcessEnv = { ...process.env, EV_ENV_FILE: path.resolve(ROOT, process.env.EV_ENV_FILE || '.env.test') };
        delete env.NODE_TEST_CONTEXT;
        const r = spawnSync(process.execPath, ['--import', 'tsx', '--test', '--test-reporter=spec', `--test-name-pattern=${pattern}`, path.join(TMP, testFile)], {
            cwd: TMP, env, encoding: 'utf8', timeout: 300_000, maxBuffer: 64 * 1024 * 1024,
        });
        const out = `${r.stdout}\n${r.stderr}`;
        const num = (k: string): number => Number(new RegExp(`ℹ ${k} (\\d+)`).exec(out)?.[1] ?? -1);
        return { code: r.status ?? -1, out, pass: num('pass'), fail: num('fail') };
    } finally {
        for (const s of saved) {
            if (s.old === null) fs.rmSync(path.join(mig(), s.file), { force: true });
            else fs.writeFileSync(path.join(mig(), s.file), s.old);
        }
    }
}

type Case = { what: string; changes: () => Change[]; expect: 'vert' | RegExp };
function prove(label: string, testFile: string, pattern: string, cases: Case[]): void {
    describe(`${label} (${testFile})`, () => {
        for (const c of cases) {
            test(c.what, { timeout: 320_000 }, () => {
                const r = runWith(c.changes(), testFile, pattern);
                const tail = r.out.split('\n').filter((l) => /^ℹ (tests|pass|fail)|✖|AssertionError|une seule|perdue|dernière définition|lignes de|expected|actual|\+ |- /.test(l)).slice(0, 25).join('\n');
                console.log(`[LOT13-0-BORNES] ${label} — ${c.what} : code ${r.code}, réussis ${r.pass}, échoués ${r.fail}\n${tail}`);
                if (c.expect === 'vert') {
                    assert.equal(r.code, 0, r.out.slice(-3000));
                    assert.ok(r.pass > 0 && r.fail === 0, `tests lancés : ${r.pass} réussis, ${r.fail} échoués`);
                } else {
                    assert.notEqual(r.code, 0, `attendu rouge :\n${r.out.slice(-3000)}`);
                    assert.ok(r.fail > 0, 'au moins un test échoué');
                    assert.match(r.out, c.expect, 'rouge pour la bonne raison');
                }
            });
        }
    });
}

const temoin: Case = { what: 'copie intacte → vert', changes: () => [], expect: 'vert' };

// ── 1. cv12a-3 S1 : lot 12a = 20261130000001 à 008, borne 20261201 ─────────────────────────────────────────────────
prove('cv12a-3 S1', 'tests/audit/cv12a-3-statique.test.ts', 'S1 — les 9 recopies', [
    temoin,
    { what: 'seconde recopie de calculate_referral_commissions dans le 12a (20261130000099) → rouge',
        changes: () => [{ file: '20261130000099_l12a_zz_simulation.sql', text: statement(inRange('public.calculate_referral_commissions', '20261130', '20261201')) }],
        expect: /calculate_referral_commissions : une seule recopie dans le lot/ },
    { what: 'ligne perdue dans la recopie de finance_admin_earned du 12a → rouge',
        changes: () => { const d = inRange('public.finance_admin_earned', '20261130', '20261201'); return [{ file: d.file, text: fileWithout(d, stableLine('public.finance_admin_earned')) }]; },
        expect: /finance_admin_earned \(.+ → .+\) : ligne perdue/ },
    { what: 'recopie d’un lot suivant (20270110) qui change une ligne → vert',
        changes: () => { const n = 'public.calculate_referral_commissions'; return [{ file: LATER, text: statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;') }]; },
        expect: 'vert' },
]);

// ── 2. cvavis2-3 S2 et S3 : lot avis = 20261230000001 à 007, borne 20261231 ────────────────────────────────────────
prove('cvavis2-3 S2 et S3', 'tests/audit/cvavis2-3-statique.test.ts', '^S2 — recopies|^S3 — aucune', [
    temoin,
    { what: 'seconde recopie de notification_outbox_claim dans le lot avis (20261230000099) → rouge',
        changes: () => [{ file: '20261230000099_avis_zz_simulation.sql', text: statement(inRange('public.notification_outbox_claim', '20261230', '20261231')) }],
        expect: /public\.notification_outbox_claim : une seule recopie dans le lot/ },
    { what: 'ligne perdue dans la recopie de notification_daily_checks du lot avis → rouge',
        changes: () => { const d = inRange('public.notification_daily_checks', '20261230', '20261231'); return [{ file: d.file, text: fileWithout(d, stableLine('public.notification_daily_checks')) }]; },
        expect: /public\.notification_daily_checks : lignes perdues/ },
    { what: 'écriture d’argent dans une migration du lot avis (20261230000099) → rouge',
        changes: () => [{ file: '20261230000099_avis_zz_argent.sql', text: "UPDATE public.payments SET status = status WHERE false;\n" }],
        expect: /20261230000099_avis_zz_argent\.sql:1 UPDATE public\.payments/ },
    { what: 'lot suivant (20270110) : recopie de notification_outbox_claim qui change une ligne, et écriture d’argent → vert',
        changes: () => { const n = 'public.notification_outbox_claim'; return [{ file: LATER, text: `${statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;')}UPDATE public.payments SET status = status WHERE false;\n` }]; },
        expect: 'vert' },
]);

// ── 3. cv12c-3 S1 : lot 12c = 20261224000001 à 005 (fenêtre du lot déjà bornée à 20261228) ──────────────────────────
prove('cv12c-3 S1', 'tests/audit/cv12c-3-statique.test.ts', '^S1 — recopies', [
    temoin,
    { what: 'seconde recopie d’order_quote_compute dans le 12c (20261224000099) → rouge',
        changes: () => [{ file: '20261224000099_l12c_zz_simulation.sql', text: statement(inRange('public.order_quote_compute', '20261224', '20261225')) }],
        expect: /2 recopies dans le lot/ },
    { what: 'ligne perdue dans la recopie de products_order_guard du 12c → rouge',
        changes: () => { const d = inRange('public.products_order_guard', '20261224', '20261225'); return [{ file: d.file, text: fileWithout(d, stableLine('public.products_order_guard')) }]; },
        expect: /products_order_guard : lignes de .+ absentes de la recopie/ },
    { what: 'recopie d’order_quote_compute par un lot suivant (20270110) qui change une ligne → vert',
        changes: () => { const n = 'public.order_quote_compute'; return [{ file: LATER, text: statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;') }]; },
        expect: 'vert' },
]);

// ── 4. l12c-statique S1 : lot 12c = 20261224000001 à 005, borne 20261226 (celle de lotFiles) ─────────────────────────
prove('l12c-statique S1', 'tests/parcours/l12c-statique.test.ts', 'S1 — 5 recopies', [
    temoin,
    { what: 'seconde recopie d’order_daily_portions_set dans le 12c (20261224000099) → rouge',
        changes: () => [{ file: '20261224000099_l12c_zz_simulation.sql', text: statement(inRange('public.order_daily_portions_set', '20261224', '20261225')) }],
        expect: /order_daily_portions_set : une seule recopie dans le lot/ },
    { what: 'ligne perdue dans la recopie d’order_product_regulation_decide du 12c → rouge',
        changes: () => { const d = inRange('public.order_product_regulation_decide', '20261224', '20261225'); return [{ file: d.file, text: fileWithout(d, stableLine('public.order_product_regulation_decide')) }]; },
        expect: /order_product_regulation_decide \(.+ → .+\) : ligne perdue/ },
    { what: 'recopie de products_order_guard par un lot suivant (20270110) qui change une ligne → vert',
        changes: () => { const n = 'public.products_order_guard'; return [{ file: LATER, text: statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;') }]; },
        expect: 'vert' },
]);

// ── 5. cv12d-3 S2 : lot 12d = 20261228000001 à 007 (fichiers _l12d_), « avant » borné au premier fichier du 12d ──────
prove('cv12d-3 S2', 'tests/audit/cv12d-3-statique.test.ts', '^S2\\. six recopies', [
    temoin,
    { what: 'seconde recopie d’order_quote dans le 12d (20261228000099_l12d_) → rouge',
        changes: () => [{ file: '20261228000099_l12d_zz_simulation.sql', text: statement(inRange('public.order_quote', '20261228', '20261229')) }],
        expect: /public\.order_quote : une seule recopie/ },
    { what: 'ligne perdue dans la recopie d’order_payable_refusal du 12d → rouge',
        changes: () => { const d = inRange('public.order_payable_refusal', '20261228', '20261229'); return [{ file: d.file, text: fileWithout(d, stableLine('public.order_payable_refusal')) }]; },
        expect: /public\.order_payable_refusal : lignes perdues/ },
    { what: 'recopie d’order_view par un lot suivant (20270110) qui change une ligne → vert',
        changes: () => { const n = 'public.order_view'; return [{ file: LATER, text: statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;') }]; },
        expect: 'vert' },
]);

// ── 6. f4-recopies sections 1 et 1 bis : finition 4 = 20261125000001 à 006, borne 20261126 (section 2 sans borne) ────
prove('f4-recopies 1 et 1 bis', 'tests/parcours/f4-recopies.test.ts', '^1\\. recopies|^1 bis\\. recopies', [
    temoin,
    { what: 'ligne perdue dans la recopie de payment_confirm de la finition 4 → rouge (section 1)',
        changes: () => { const d = inRange('public.payment_confirm', '20261125', '20261126'); return [{ file: d.file, text: fileWithout(d, stableLine('public.payment_confirm')) }]; },
        expect: /payment_confirm : lignes de .+ perdues dans/ },
    { what: 'seconde recopie de notification_outbox_claim dans la finition 4 (20261125000099) qui perd une ligne → rouge (section 1 bis)',
        changes: () => { const n = 'public.notification_outbox_claim'; return [{ file: '20261125000099_f4_zz_simulation.sql', text: statement(inRange(n, '20261125', '20261126'), stableLine(n), null) }]; },
        expect: /notification_outbox_claim : lignes de 20261125000006_f4_evenement_proche\.sql perdues/ },
    { what: 'recopie de payment_confirm par un lot suivant (20270110) qui change une ligne → vert',
        changes: () => { const n = 'public.payment_confirm'; return [{ file: LATER, text: statement(defsOf(n).at(-1)!, stableLine(n), 'PERFORM 13;') }]; },
        expect: 'vert' },
]);
