/**
 * Contre-vérification du lot 13-0 — trous des deux gardes générales (recopies, écritures d'argent) et de leur date de départ.
 *
 * Méthode (celle de lot13-0-bornes) : l'arbre est copié dans un dossier temporaire ; pour chaque cas, des migrations fictives
 * (ou un fichier TypeScript fictif, ou un registre rempli) sont posées dans la COPIE, puis les VRAIS tests
 * tests/audit/lot13-0-recopies-generales.test.ts et tests/audit/lot13-0-argent-general.test.ts sont lancés sur la copie
 * (suites « migrations réelles »). Rien n'est écrit dans supabase/migrations du dépôt.
 *
 *  - « TROU » : la faute est posée, on attend qu'une garde devienne rouge POUR UNE RAISON DE GARDE (message de la garde dans
 *    la sortie). Si les gardes restent vertes, ce test est rouge : le trou est montré. Il redevient vert quand le correctif
 *    proposé au rapport (docs/audit-lot13-0.md) est fait.
 *  - « tient » : même attente ; ces cas sont verts aujourd'hui (la garde voit la faute) et servent de témoins.
 *  - témoin de la copie : sans changement, les gardes sont vertes (la copie se comporte comme le dépôt).
 */
import '../helpers/env';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileDefs, normLine, type FnDef } from '../helpers/sql-fonctions';

const ROOT = process.cwd();
const MIG_ROOT = path.join(ROOT, 'supabase', 'migrations');
let TMP = '';

before(() => {
    TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'cv13-0-trous-'));
    for (const d of ['app', 'components', 'lib', 'hooks', 'tests', path.join('supabase', 'migrations')]) {
        fs.cpSync(path.join(ROOT, d), path.join(TMP, d), { recursive: true });
    }
    for (const f of ['tsconfig.json', 'package.json', 'globals.d.ts']) fs.copyFileSync(path.join(ROOT, f), path.join(TMP, f));
    fs.symlinkSync(fs.realpathSync(path.join(ROOT, 'node_modules')), path.join(TMP, 'node_modules'), 'junction');
});
after(() => {
    if (TMP) fs.rmSync(TMP, { recursive: true, force: true });
});

// ── Lecture des définitions réelles (tous les fichiers .sql, y compris 0001 à 0012) ────────────────────────────────────
const raw = (file: string): string => fs.readFileSync(path.join(MIG_ROOT, file), 'utf8');
function lastDef(name: string): FnDef {
    const all = fs.readdirSync(MIG_ROOT).filter((f) => f.endsWith('.sql')).sort()
        .flatMap((file) => fileDefs({ file, text: raw(file) }).filter((d) => d.name === name));
    assert.ok(all.length > 0, `${name} : aucune définition`);
    return all.at(-1)!;
}
type Edit = { header?: (h: string) => string; body?: (ls: string[]) => string[] };
/** La définition entière (CREATE … AS $$ … $$;), en-tête et corps éventuellement changés. */
function stmt(d: FnDef, e: Edit = {}): string {
    const text = raw(d.file);
    const stop = text.indexOf(';', d.end);
    const header = text.slice(d.start, d.bodyStart);
    const body = text.slice(d.bodyStart, d.bodyEnd).split('\n');
    return `${(e.header ?? ((h) => h))(header)}${(e.body ?? ((l) => l))(body).join('\n')}${text.slice(d.bodyEnd, stop + 1)}\n`;
}
const idx = (ls: string[], target: string): number => {
    const i = ls.findIndex((l) => normLine(l) === target);
    assert.ok(i >= 0, `ligne introuvable : ${target}`);
    return i;
};
/** Retire la ligne `target` et les `extra` lignes qui la suivent (bloc IF … RAISE … END IF;). */
const without = (target: string, extra = 0) => (ls: string[]): string[] => { const i = idx(ls, target); return [...ls.slice(0, i), ...ls.slice(i + 1 + extra)]; };
const replaced = (target: string, by: string) => (ls: string[]): string[] => { const i = idx(ls, target); return ls.map((l, k) => (k === i ? `    ${by}` : l)); };

const FC = (): FnDef => lastDef('public.finance_compute');
const CHECK = 'IF v_line.unit_price IS NULL OR v_line.unit_price < 0 OR v_line.quantity IS NULL OR v_line.quantity <= 0 THEN';
const CHECK_RAISE = "RAISE EXCEPTION 'finance_compute : ligne invalide (prix %, quantité %)', v_line.unit_price, v_line.quantity;";
const OPER = "IF p_operator NOT IN ('WAVE', 'ORANGE_MONEY') THEN";
const OPER_RAISE = "RAISE EXCEPTION 'finance_compute : opérateur % inconnu', p_operator;";
const FEE = 'v_unit_fee := public.fin_round_up(v_line.unit_price * v_rate / 100);';
const L13 = '20270110000001_l13zz_cv.sql';
const fnText = (name: string, body: string[], ret = 'void', lang = 'plpgsql'): string =>
    `CREATE OR REPLACE FUNCTION ${name}(p uuid)\nRETURNS ${ret}\nLANGUAGE ${lang}\nSECURITY DEFINER\nSET search_path = public\nAS $$\n${body.join('\n')}\n$$;\n`;

// ── Lancement des vraies gardes sur la copie ───────────────────────────────────────────────────────────────────────────
type Change = { file: string; text: string };
const mig = (file: string, text: string): Change => ({ file: path.join('supabase', 'migrations', file), text });
const GARDES = ['tests/audit/lot13-0-recopies-generales.test.ts', 'tests/audit/lot13-0-argent-general.test.ts'];
const GUARD_MSG = /perdue sans être déclarée|sans être inscrite au registre|hors fonction|sans corps entre dollars|redéfinitions dans le même lot|registre périmé|n'a pas de raison|absente de la recopie|une seule recopie|lignes perdues|ligne perdue|absentes de la recopie|lignes de .+ perdues|dernière définition|UPDATE public\.payments/;

function run(changes: Change[], files = GARDES, pattern = 'migrations réelles'): { code: number; out: string; pass: number; fail: number; why: string } {
    const saved = changes.map((c) => ({ file: c.file, old: fs.existsSync(path.join(TMP, c.file)) ? fs.readFileSync(path.join(TMP, c.file), 'utf8') : null }));
    try {
        for (const c of changes) fs.writeFileSync(path.join(TMP, c.file), c.text);
        const env: NodeJS.ProcessEnv = { ...process.env, EV_ENV_FILE: path.resolve(ROOT, process.env.EV_ENV_FILE || '.env.test') };
        delete env.NODE_TEST_CONTEXT;
        const r = spawnSync(process.execPath, ['--import', 'tsx', '--test', '--test-reporter=spec', `--test-name-pattern=${pattern}`, ...files.map((f) => path.join(TMP, f))], {
            cwd: TMP, env, encoding: 'utf8', timeout: 300_000, maxBuffer: 64 * 1024 * 1024,
        });
        const out = `${r.stdout}\n${r.stderr}`;
        const num = (k: string): number => Number(new RegExp(`ℹ ${k} (\\d+)`).exec(out)?.[1] ?? -1);
        // Seules les lignes qui nomment un fichier fictif du cas : les témoins internes des gardes (lot 3, lot avis) affichent
        // toujours leurs propres fautes, qui ne prouvent rien ici.
        // Lot 13-0 bis (décision de Fallou du 29/11, modification signalée au rapport, assertion inchangée) : « fichier fictif »
        // = fichier absent du vrai dossier des migrations. Le filtre par date seule écartait la migration antidatée de T6a
        // (20261229000001_l13zz_cv.sql < 20261231) : aucune ligne ne pouvait la citer, T6a ne pouvait jamais être rouge.
        const mine = changes.map((c) => path.basename(c.file)).filter((b) => b >= '20261231' || !/^\d/.test(b) || !fs.existsSync(path.join(MIG_ROOT, b)));
        const why = [...new Set(out.split('\n').filter((l) => GUARD_MSG.test(l) && !/^\s*\[/.test(l) && (!files.every((f) => GARDES.includes(f)) || mine.some((b) => l.includes(b)))).map((l) => l.trim()))]
            .slice(0, 6).join('\n      ');
        return { code: r.status ?? -1, out, pass: num('pass'), fail: num('fail'), why };
    } finally {
        for (const s of saved) {
            if (s.old === null) fs.rmSync(path.join(TMP, s.file), { force: true });
            else fs.writeFileSync(path.join(TMP, s.file), s.old);
        }
    }
}

type Case = { id: string; what: string; changes: () => Change[]; files?: string[]; pattern?: string };
/** La faute doit rendre une garde rouge, pour une raison de garde. */
function mustBeRed(kind: 'TROU' | 'tient', c: Case): void {
    test(`${kind === 'TROU' ? `TROU ${c.id}` : `tient ${c.id}`} — ${c.what}`, { timeout: 320_000 }, () => {
        const r = run(c.changes(), c.files, c.pattern);
        // Rouge = le test réel des gardes (« toutes les migrations à partir de 20261231 ») échoue, avec un message qui nomme le
        // fichier fictif ; pour les six tests bornés (T6b), n'importe lequel de leurs tests échoue avec un message de recopie.
        const realTest = (c.files ?? GARDES).every((f) => GARDES.includes(f)) ? /✖ toutes les migrations à partir de 20261231/ : /✖ /;
        const red = r.code !== 0 && r.fail > 0 && realTest.test(r.out) && r.why !== '';
        console.log(`[CV13-0] ${c.id} — ${c.what}\n    gardes : code ${r.code}, réussis ${r.pass}, échoués ${r.fail} → ${red ? 'ROUGE (la garde voit la faute)' : 'VERTES (la faute passe)'}${r.why ? `\n      ${r.why}` : ''}`);
        assert.ok(r.pass + r.fail > 0, `aucun test lancé :\n${r.out.slice(-2000)}`);
        assert.ok(red, `${c.id} : la faute passe, les gardes restent vertes (code ${r.code}, ${r.pass} réussis, ${r.fail} échoués)`);
    });
}

// ── Faux rouge : un lot 13 en règle doit rester vert ────────────────────────────────────────────────────────────────
describe('cv13-0 — faux rouge des gardes', () => {
    test('FAUX ROUGE T20 — écriture d’argent inscrite au registre (fichier, fonction, table, raison) : le témoin « lot avis » de la garde de l’argent, sans borne haute, la refuse', { timeout: 320_000 }, () => {
        // Lot 13-0 bis (décision de Fallou du 29/11, modification signalée au rapport, assertion inchangée) : l'entrée fictive
        // est AJOUTÉE au vrai registre, comme le fait un lot. Le remplacer entier retirait les écritures inscrites du 13c-1
        // (fusionné après l'audit) : la garde était rouge pour elles, et T20 ne pouvait plus être vert.
        const reg = fs.readFileSync(path.join(ROOT, 'tests', 'helpers', 'ecritures-argent.ts'), 'utf8')
            .replace(/\];\s*$/, `    { fichier: '${L13}', fonction: 'public.zz_payer', table: 'payments', raison: 'cas fictif : confirme un paiement d’abonnement' },\n];\n`);
        const r = run([{ file: path.join('tests', 'helpers', 'ecritures-argent.ts'), text: reg },
            mig(L13, fnText('public.zz_payer', ['BEGIN', "    UPDATE public.payments SET status = 'SUCCESS' WHERE id = p;", 'END;']))], [GARDES[1]]);
        const failed = r.out.split('\n').filter((l) => /^\s*✖ /.test(l)).map((l) => l.trim());
        console.log(`[CV13-0] T20 — écriture inscrite : code ${r.code}, réussis ${r.pass}, échoués ${r.fail}\n      ${[...new Set(failed)].slice(0, 3).join('\n      ')}`);
        assert.equal(r.fail, 0, `T20 : un lot en règle est rouge — ${[...new Set(failed)].join(' | ')}`);
    });
});

describe('cv13-0 — témoin de la copie', () => {
    test('copie intacte → les deux gardes sont vertes', { timeout: 320_000 }, () => {
        const r = run([]);
        console.log(`[CV13-0] témoin : code ${r.code}, réussis ${r.pass}, échoués ${r.fail}`);
        assert.equal(r.code, 0, r.out.slice(-3000));
        assert.ok(r.pass > 0 && r.fail === 0);
    });
});

// ── Garde des recopies ─────────────────────────────────────────────────────────────────────────────────────────────────
describe('cv13-0 — garde des recopies : trous', () => {
    mustBeRed('TROU', { id: 'T1a', what: 'en-tête non comparé : recopie de finance_compute au corps identique, SET search_path retiré (SECURITY DEFINER gardé)',
        changes: () => [mig(L13, stmt(FC(), { header: (h) => h.replace(/\nSET search_path = public\n/, '\n') }))] });
    mustBeRed('TROU', { id: 'T1b', what: 'en-tête changé hors CREATE : ALTER FUNCTION finance_compute RESET search_path, puis SECURITY INVOKER',
        changes: () => [mig(L13, 'ALTER FUNCTION public.finance_compute(text, jsonb, text) RESET search_path;\nALTER FUNCTION public.finance_compute(text, jsonb, text) SECURITY INVOKER;\n')] });
    mustBeRed('TROU', { id: 'T2a', what: 'ligne ajoutée qui neutralise tout : RETURN anticipé en tête de finance_compute (toutes les lignes gardées)',
        changes: () => [mig(L13, stmt(FC(), { body: (ls) => { const i = idx(ls, 'BEGIN'); return [...ls.slice(0, i + 1), "    RETURN jsonb_build_object('total_amount', 0, 'service_fee', 0);", ...ls.slice(i + 1)]; } }))] });
    mustBeRed('TROU', { id: 'T2b', what: 'ordre non comparé : le contrôle du prix (IF … RAISE … END IF;) déplacé après la boucle de calcul',
        changes: () => [mig(L13, stmt(FC(), { body: (ls) => {
            const i = idx(ls, CHECK); const block = ls.slice(i, i + 3); const rest = [...ls.slice(0, i), ...ls.slice(i + 3)];
            const j = idx(rest, 'v_total := v_facial + v_service;'); return [...rest.slice(0, j), ...block, ...rest.slice(j)];
        } }))] });
    mustBeRed('TROU', { id: 'T3', what: 'fonction définie seulement dans 0011_referral_codes.sql (check_no_circular_referral, parrainage) : recopie sans son RAISE, prise pour une création',
        changes: () => [mig(L13, stmt(lastDef('public.check_no_circular_referral'), { body: (ls) => { const i = ls.findIndex((l) => /RAISE EXCEPTION/i.test(l)); assert.ok(i >= 0); return ls.filter((_, k) => k !== i); } }))] });
    mustBeRed('TROU', { id: 'T4', what: 'fonction renommée : finance_compute_v2, copie de finance_compute au frais de service mis à zéro',
        changes: () => [mig(L13, stmt(FC(), { header: (h) => h.replace('public.finance_compute(', 'public.finance_compute_v2('), body: replaced(FEE, 'v_unit_fee := 0;') }))] });
    mustBeRed('TROU', { id: 'T5', what: 'nom de fichier à 13 chiffres (2027011000001_l13zz_cv.sql, appliqué par Supabase comme 0001_*.sql) : ligne perdue et écriture hors fonction',
        changes: () => [mig('2027011000001_l13zz_cv.sql', `${stmt(FC(), { body: without(CHECK, 2) })}UPDATE public.payments SET status = status WHERE false;\n`)] });
    mustBeRed('TROU', { id: 'T6a', what: 'migration datée avant GARDES_DEPUIS (20261229000001_l13zz_cv.sql) : ligne perdue et écriture hors fonction',
        changes: () => [mig('20261229000001_l13zz_cv.sql', `${stmt(FC(), { body: without(CHECK, 2) })}UPDATE public.payments SET status = status WHERE false;\n`)] });
    describe('T6b — la même migration antidatée, devant les six tests bornés', () => {
        const back = (): Change[] => [mig('20261229000001_l13zz_cv.sql', `${stmt(FC(), { body: without(CHECK, 2) })}UPDATE public.payments SET status = status WHERE false;\n`)];
        for (const [file, pattern] of [
            ['tests/audit/cv12a-3-statique.test.ts', 'S1 — les 9 recopies'], ['tests/audit/cvavis2-3-statique.test.ts', '^S2 — recopies|^S3 — aucune'],
            ['tests/audit/cv12c-3-statique.test.ts', '^S1 — recopies'], ['tests/parcours/l12c-statique.test.ts', 'S1 — 5 recopies'],
            ['tests/audit/cv12d-3-statique.test.ts', '^S2\\. six recopies'], ['tests/parcours/f4-recopies.test.ts', '^1\\. recopies|^1 bis\\. recopies'],
        ] as const) {
            mustBeRed('TROU', { id: 'T6b', what: `${path.basename(file)} ne la voit pas non plus`, changes: back, files: [file], pattern });
        }
    });
    mustBeRed('TROU', { id: 'T7', what: 'migration déjà appliquée réécrite : le contrôle du prix retiré de 20261101000003_lot3_moteur.sql ET de la recopie du lot 13',
        changes: () => { const d = FC(); const t = raw(d.file);
            const edited = t.slice(0, d.bodyStart) + without(CHECK, 2)(t.slice(d.bodyStart, d.bodyEnd).split('\n')).join('\n') + t.slice(d.bodyEnd);
            return [mig(d.file, edited), mig(L13, stmt(FC(), { body: without(CHECK, 2) }))]; } });
    mustBeRed('TROU', { id: 'T8', what: 'registre trop large : une seule entrée « END IF; » (raison « . », remplaçante déjà présente) couvre deux END IF; perdus d’une fonction d’argent',
        changes: () => {
            const e = (o: string, n: string | null): string => `    { fichier: '${L13}', fonction: 'public.finance_compute', ligneOrigine: ${JSON.stringify(o)}, nouvelleLigne: ${n === null ? 'null' : JSON.stringify(n)}, raison: '.' },`;
            const reg = `export type RecopieDeclaree = { fichier: string; fonction: string; ligneOrigine: string; nouvelleLigne: string | null; raison: string };\nexport const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [\n${[e(CHECK, null), e(CHECK_RAISE, null), e(OPER, null), e(OPER_RAISE, null), e('END IF;', 'END IF;')].join('\n')}\n];\n`;
            return [{ file: path.join('tests', 'helpers', 'recopies-declarees.ts'), text: reg }, mig(L13, stmt(FC(), { body: (ls) => without(OPER, 2)(without(CHECK, 2)(ls)) }))];
        },
        files: [GARDES[0]] });
    mustBeRed('TROU', { id: 'T9', what: '« -- » dans une chaîne : la fin de ligne après « -- » n’est pas comparée (taux « 0.10 » → « 0.00 »)',
        changes: () => [mig('20270110000001_l13zz_cv.sql', fnText('public.zz_frais', ['DECLARE', '    v text;', 'BEGIN', "    v := 'taux--0.10';", 'END;'])),
            mig('20270112000001_l13yy_cv.sql', fnText('public.zz_frais', ['DECLARE', '    v text;', 'BEGIN', "    v := 'taux--0.00';", 'END;']))],
        files: [GARDES[0]] });
});

describe('cv13-0 — garde des recopies : ce qui tient', () => {
    mustBeRed('tient', { id: 'R-a', what: 'un seul caractère changé (quantity <= 0 → < 0) dans finance_compute', changes: () => [mig(L13, stmt(FC(), { body: replaced(CHECK, CHECK.replace('<= 0', '< 0')) }))] });
    mustBeRed('tient', { id: 'R-b', what: 'corps en AS \'…\' (sans dollars)',
        changes: () => [mig(L13, "CREATE OR REPLACE FUNCTION public.finance_compute(p_target text, p_lines jsonb, p_operator text)\nRETURNS jsonb\nLANGUAGE plpgsql\nAS 'BEGIN RETURN NULL; END;';\n")] });
    mustBeRed('tient', { id: 'R-c', what: 'corps BEGIN ATOMIC',
        changes: () => [mig(L13, 'CREATE OR REPLACE FUNCTION public.finance_compute(p_target text, p_lines jsonb, p_operator text)\nRETURNS jsonb\nLANGUAGE sql\nBEGIN ATOMIC\n    SELECT NULL::jsonb;\nEND;\n')] });
    mustBeRed('tient', { id: 'R-d', what: 'LANGUAGE sql entre dollars, ligne perdue', changes: () => [mig(L13, stmt(FC(), { header: (h) => h.replace('LANGUAGE plpgsql', 'LANGUAGE sql'), body: without(CHECK, 2) }))] });
    mustBeRed('tient', { id: 'R-e', what: 'DROP FUNCTION puis CREATE FUNCTION, ligne perdue',
        changes: () => [mig(L13, `DROP FUNCTION IF EXISTS public.finance_compute(text, jsonb, text);\n${stmt(FC(), { header: (h) => h.replace('CREATE OR REPLACE FUNCTION', 'CREATE FUNCTION'), body: without(CHECK, 2) })}`)] });
    mustBeRed('tient', { id: 'R-f', what: 'ALTER FUNCTION … RENAME puis nouvelle finance_compute, ligne perdue',
        changes: () => [mig(L13, `ALTER FUNCTION public.finance_compute(text, jsonb, text) RENAME TO finance_compute_old;\n${stmt(FC(), { body: without(CHECK, 2) })}`)] });
    mustBeRed('tient', { id: 'R-g', what: 'un lot qui reprend un mot déjà pris (l13zz deux fois) : deux redéfinitions → rouge (R2)',
        changes: () => [mig(L13, stmt(FC())), mig('20270120000001_l13zz_autre.sql', stmt(FC()))] });
    test('tient R-h — deux lots aux mots voisins (l13c, l13c1), une recopie fidèle chacun → vert (lots distincts)', { timeout: 320_000 }, () => {
        const r = run([mig('20270110000001_l13c_a.sql', stmt(FC())), mig('20270112000001_l13c1_a.sql', stmt(FC()))]);
        console.log(`[CV13-0] R-h — mots voisins : code ${r.code}, réussis ${r.pass}, échoués ${r.fail}`);
        assert.equal(r.code, 0, r.out.slice(-3000));
        assert.ok(r.pass > 0 && r.fail === 0);
    });
});

// ── Garde de l'argent ──────────────────────────────────────────────────────────────────────────────────────────────────
describe('cv13-0 — garde de l’argent : trous', () => {
    mustBeRed('TROU', { id: 'T10', what: 'déclencheur BEFORE nouveau SUR une table d’argent : NEW.amount changé, aucune instruction d’écriture',
        changes: () => [mig(L13, `CREATE OR REPLACE FUNCTION private.zz_payments_bump()\nRETURNS trigger\nLANGUAGE plpgsql\nAS $$\nBEGIN\n    NEW.amount := 0;\n    RETURN NEW;\nEND;\n$$;\nCREATE TRIGGER zz_payments_bump BEFORE INSERT OR UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION private.zz_payments_bump();\n`)] });
    mustBeRed('TROU', { id: 'T11a', what: 'écriture par une vue modifiable : UPDATE public.zz_payments_v (vue sur payments)',
        changes: () => [mig(L13, `CREATE VIEW public.zz_payments_v AS SELECT * FROM public.payments;\n${fnText('public.zz_payer', ['BEGIN', "    UPDATE public.zz_payments_v SET status = 'SUCCESS' WHERE id = p;", 'END;'])}`)] });
    mustBeRed('TROU', { id: 'T11b', what: 'règle (CREATE RULE) qui détourne les écritures : ON INSERT TO refunds DO INSTEAD NOTHING',
        changes: () => [mig(L13, 'CREATE RULE zz_pas_de_remboursement AS ON INSERT TO public.refunds DO INSTEAD NOTHING;\n')] });
    mustBeRed('TROU', { id: 'T12', what: 'ALTER TABLE sur des tables d’argent : déclencheur du grand livre coupé, valeur par défaut, contrainte retirée',
        changes: () => [mig(L13, 'ALTER TABLE public.finance_ledger DISABLE TRIGGER trg_finance_ledger_compensate;\nALTER TABLE public.payments ALTER COLUMN amount SET DEFAULT 0;\nALTER TABLE public.withdrawals DROP CONSTRAINT IF EXISTS withdrawals_amount_check;\n')] });
    mustBeRed('TROU', { id: 'T13', what: 'tables d’argent hors des huit : nouvelle finance_subscription_charges, et sponsored_promotions, subscription_plans, platform_settings',
        changes: () => [mig(L13, `CREATE TABLE public.finance_subscription_charges (id uuid PRIMARY KEY, amount numeric NOT NULL);\n${fnText('public.zz_abonnement', ['BEGIN',
            '    INSERT INTO public.finance_subscription_charges (id, amount) VALUES (p, 0);', "    UPDATE public.sponsored_promotions SET status = 'ACTIVE' WHERE id = p;",
            '    UPDATE public.subscription_plans SET price = 0 WHERE id = p;', "    UPDATE public.platform_settings SET value = '0'::jsonb WHERE false;", 'END;'])}`)] });
    mustBeRed('TROU', { id: 'T14', what: 'fonction nouvelle non inscrite qui appelle fin_ledger_credit et payment_confirm (écrivains existants)',
        changes: () => [mig(L13, fnText('public.zz_bonus', ['BEGIN', "    PERFORM public.fin_ledger_credit(p, 'PARTNER', 1000000, 'zz');", "    PERFORM public.payment_confirm(p, 'zz');", 'END;']))] });
    mustBeRed('TROU', { id: 'T15', what: 'SQL dynamique : EXECUTE format(\'UPDATE public.%I …\', \'payments\') (limite écrite, interdite par CLAUDE.md, non vérifiée)',
        changes: () => [mig(L13, fnText('public.zz_payer', ['BEGIN', "    EXECUTE format('UPDATE public.%I SET status = %L WHERE id = $1', 'payments', 'SUCCESS') USING p;", 'END;']))] });
    mustBeRed('TROU', { id: 'T16', what: 'lecteur des commentaires trompé par une chaîne E\'\\\'\' : UPDATE public.payments masqué comme un commentaire',
        changes: () => [mig(L13, fnText('public.zz_payer', ['DECLARE', '    v_q text;', '    v_c text;', 'BEGIN', "    v_q := E'\\''; v_c := '--'; UPDATE public.payments SET amount = 0 WHERE id = p;", 'END;']))] });
    mustBeRed('TROU', { id: 'T17', what: 'table enfant (INHERITS public.payments) : les lignes insérées dans l’enfant se lisent dans payments',
        changes: () => [mig(L13, `CREATE TABLE public.zz_payments_2027 () INHERITS (public.payments);\n${fnText('public.zz_payer', ['BEGIN', '    INSERT INTO public.zz_payments_2027 SELECT * FROM public.payments WHERE id = p;', 'END;'])}`)] });
    mustBeRed('TROU', { id: 'T18', what: 'COPY et identifiant U&"…" : deux formes d’écriture non lues',
        changes: () => [mig(L13, `COPY public.payments (id) FROM '/tmp/zz.csv';\n${fnText('public.zz_payer', ['BEGIN', '    DELETE FROM U&"\\0070ayments" WHERE id = p;', 'END;'])}`)] });
    mustBeRed('TROU', { id: 'T19', what: 'écriture d’argent depuis le code TypeScript (clé de service) : aucune garde ne lit lib/ ni app/',
        changes: () => [{ file: path.join('lib', 'zz-retrait-cv.ts'), text: "import { getServiceRoleClient } from '@/lib/supabase/server';\nexport async function zz(id: string) {\n    await getServiceRoleClient().from('withdrawals').update({ status: 'PAID' }).eq('id', id);\n}\n" }] });
});

describe('cv13-0 — garde de l’argent : ce qui tient', () => {
    mustBeRed('tient', { id: 'A-a', what: 'WITH … AS (UPDATE payments …)', changes: () => [mig(L13, fnText('public.zz_payer', ['BEGIN', "    WITH x AS (UPDATE public.payments SET status = 'SUCCESS' WHERE id = p RETURNING id) SELECT 1;", 'END;']))] });
    mustBeRed('tient', { id: 'A-b', what: 'INSERT … SELECT dans finance_ledger', changes: () => [mig(L13, fnText('public.zz_payer', ['BEGIN', '    INSERT INTO public.finance_ledger SELECT * FROM public.finance_ledger WHERE false;', 'END;']))] });
    mustBeRed('tient', { id: 'A-c', what: 'fonction du schéma private qui écrit refunds', changes: () => [mig(L13, fnText('private.zz_rembourse', ['BEGIN', '    DELETE FROM public.refunds WHERE id = p;', 'END;']))] });
    mustBeRed('tient', { id: 'A-d', what: 'déclencheur nouveau sur une table ordinaire (events) dont la fonction écrit cashouts',
        changes: () => [mig(L13, `CREATE OR REPLACE FUNCTION private.zz_evt()\nRETURNS trigger\nLANGUAGE plpgsql\nAS $$\nBEGIN\n    UPDATE public.cashouts SET status = 'SENT' WHERE event_id = NEW.id;\n    RETURN NEW;\nEND;\n$$;\nCREATE TRIGGER zz_evt AFTER UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION private.zz_evt();\n`)] });
    mustBeRed('tient', { id: 'A-e', what: 'CREATE PROCEDURE qui écrit payments (lue « hors fonction »)',
        changes: () => [mig(L13, "CREATE OR REPLACE PROCEDURE public.zz_proc(p uuid)\nLANGUAGE plpgsql\nAS $$\nBEGIN\n    UPDATE public.payments SET status = 'SUCCESS' WHERE id = p;\nEND;\n$$;\n")] });
    mustBeRed('tient', { id: 'A-f', what: 'recopie d’une fonction qui écrit déjà de l’argent (withdrawal_request), non inscrite',
        changes: () => [mig(L13, stmt(lastDef('public.withdrawal_request')))] });
});
