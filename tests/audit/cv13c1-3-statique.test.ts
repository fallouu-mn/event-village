/**
 * Contre-vérification du lot 13c-1 — contrôles STATIQUES de ce que les gardes générales du 13-0 ne voient pas
 * (tests/audit/lot13-0-recopies-generales.test.ts compte les lignes, sans leur ordre). Sans base : `npx tsx --test`.
 *
 * S1 (trou de garde, faible) — ORDRE des lignes de chaque recopie du lot : les lignes de la dernière définition (moins les
 *    lignes déclarées au registre) doivent se retrouver DANS LE MÊME ORDRE dans la recopie (plus longue sous-suite commune ;
 *    ajouter des lignes reste libre). Rouge attendu pour calculate_referral_commissions : deux « RETURN; » du côté acheteur
 *    devenus « EXIT acheteur; » et le calcul de la date de disponibilité remonté avant la relation N1. La garde du 13-0 ne
 *    le voit pas (le côté vendeur ajoute trois « RETURN; »), le registre ne le porte pas (rapport du lot, « À relire »).
 * S2 (garde) — en-têtes des recopies identiques à la dernière définition (ALTER FUNCTION postérieurs compris) : paramètres,
 *    RETURNS, LANGUAGE, volatilité, SECURITY, search_path ; aucun ALTER FUNCTION dans le lot ; aucun GRANT à anon ou
 *    authenticated.
 * S3 (garde) — DDL du lot sur les tables d'argent : seulement la colonne side, sa contrainte et les deux clés d'unicité ;
 *    aucun déclencheur sur une table d'argent ; aucune table nouvelle hors referral_code_aliases (RLS active, REVOKE) ;
 *    fin_ledger_credit / fin_ledger_debit appelés seulement par les deux recopies ; aucun EXECUTE.
 * S4 (garde) — code TypeScript du lot : aucune écriture (insert, update, upsert, delete) sur une table d'argent.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONEY_TABLES, fileDefs, maskComments, normLine, normLines, readMigrations, type FnDef, type SqlFile } from '../helpers/sql-fonctions';
import { RECOPIES_DECLAREES } from '../helpers/recopies-declarees';

const MIG = join(process.cwd(), 'supabase', 'migrations');
const files = readMigrations(MIG);
const LOT = files.filter((f) => /^\d{14}_l13c1_/.test(f.file));
const defsOf = (f: SqlFile) => fileDefs(f);

/** Dernière définition antérieure au fichier `before`, et la recopie du lot. */
function pairs(): Array<{ name: string; prev: FnDef; mine: FnDef; prevFile: SqlFile; mineFile: SqlFile }> {
    const out: Array<{ name: string; prev: FnDef; mine: FnDef; prevFile: SqlFile; mineFile: SqlFile }> = [];
    for (const lf of LOT) {
        for (const mine of defsOf(lf)) {
            let prev: { d: FnDef; f: SqlFile } | null = null;
            for (const f of files) {
                if (f.file >= lf.file) break;
                for (const d of defsOf(f)) if (d.name === mine.name) prev = { d, f };
            }
            if (prev) out.push({ name: mine.name, prev: prev.d, mine, prevFile: prev.f, mineFile: lf });
        }
    }
    return out;
}

/** Lignes de `a` hors de la plus longue sous-suite commune avec `b` (perdues, changées ou déplacées). */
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

describe('S1 — ordre des lignes des recopies du lot (la garde du 13-0 compte les lignes, sans leur ordre)', () => {
    const all = pairs();
    test('cinq recopies trouvées', () => {
        assert.deepEqual(all.map((p) => p.name).sort(), [
            'private.notif_referral_signup', 'public.calculate_referral_commissions', 'public.fin_referral_on_refund',
            'public.partner_register_finalize', 'public.set_referral_code_on_insert',
        ]);
    });
    for (const p of all) {
        test(`${p.name} (depuis ${p.prevFile.file}) : lignes d’origine gardées dans leur ordre, ou déclarées`, () => {
            const declared = RECOPIES_DECLAREES.filter((r) => r.fichier === p.mineFile.file && r.fonction === p.name).map((r) => normLine(r.ligneOrigine));
            // Lot 13-0 bis (S1 repris de lot13/cv13c1-rouges ; décompte repris de lot13/c1-correctifs b2efb52b1 ; modification
            // signalée au rapport docs/lot13-0bis-rapport.md, assertion inchangée) : chaque entrée du registre excuse
            // UNE occurrence parmi les lignes réellement hors de l'ordre d'origine. Avant, l'entrée retirait la PREMIÈRE
            // occurrence de la ligne dans la définition précédente : pour une ligne répétée (« RETURN; », « IF NOT FOUND THEN »,
            // « END IF; »), c'était une occurrence restée en place, et il fallait déclarer des lignes qui n'avaient pas bougé.
            const lost = outOfOrder(normLines(p.prev.body ?? ''), normLines(p.mine.body ?? ''));
            for (const d of declared) {
                const k = lost.indexOf(d);
                if (k >= 0) lost.splice(k, 1);
            }
            console.log(`[CV13C1-S1] ${p.name} : ${lost.length} ligne(s) d’origine changée(s) ou déplacée(s) sans déclaration`);
            for (const l of lost) console.log(`[CV13C1-S1]   ${l}`);
            assert.deepEqual(lost, [], `${p.name} : lignes changées ou déplacées hors du registre`);
        });
    }
});

// ── S2. En-têtes ───────────────────────────────────────────────────────────────────────────────────────────────────

interface Attrs { params: string; returns: string; language: string; volatility: string; security: string; searchPath: string }

function attrsOf(f: SqlFile, d: FnDef): Attrs {
    const text = maskComments(f.text);
    const open = text.indexOf('(', d.start);
    let depth = 0;
    let close = open;
    for (let k = open; k < text.length; k += 1) {
        if (text[k] === '(') depth += 1;
        if (text[k] === ')') { depth -= 1; if (depth === 0) { close = k; break; } }
    }
    const tailEnd = text.indexOf(';', d.end);
    const head = `${text.slice(close + 1, d.bodyStart)} ${text.slice(d.end, tailEnd < 0 ? text.length : tailEnd)}`.replace(/\s+/g, ' ');
    const pick = (re: RegExp, dflt: string) => (re.exec(head)?.[1] ?? dflt).toUpperCase().replace(/\s+/g, ' ').trim();
    return {
        params: text.slice(open + 1, close).replace(/\s+/g, ' ').trim().toLowerCase(),
        returns: pick(/RETURNS\s+(.+?)\s+(?:LANGUAGE|AS|VOLATILE|STABLE|IMMUTABLE|SECURITY|SET|STRICT)\b/i, '?'),
        language: pick(/LANGUAGE\s+([A-Za-z]+)/i, '?'),
        volatility: pick(/\b(VOLATILE|STABLE|IMMUTABLE)\b/i, 'VOLATILE'),
        security: pick(/SECURITY\s+(DEFINER|INVOKER)/i, 'INVOKER'),
        searchPath: pick(/SET\s+search_path\s*(?:=|TO)\s*([A-Za-z0-9_, "]+?)(?=\s+(?:AS|LANGUAGE|VOLATILE|STABLE|IMMUTABLE|SECURITY)\b|$)/i, '(aucun)').replace(/\s*,\s*/g, ', '),
    };
}

/** ALTER FUNCTION <nom> … entre deux fichiers : SET search_path et SECURITY appliqués à la définition précédente. */
function applyAlters(name: string, from: string, to: string, a: Attrs): Attrs {
    const short = name.replace(/^public\./, '');
    const out = { ...a };
    for (const f of files) {
        if (f.file <= from || f.file >= to) continue;
        const re = new RegExp(`ALTER\\s+FUNCTION\\s+(?:public\\.)?${short.split('.').pop()}\\s*\\([^)]*\\)([^;]*);`, 'gi');
        let m: RegExpExecArray | null;
        while ((m = re.exec(maskComments(f.text))) !== null) {
            const sp = /SET\s+search_path\s*(?:=|TO)\s*([A-Za-z0-9_, "]+)/i.exec(m[1]);
            if (sp) out.searchPath = sp[1].toUpperCase().replace(/\s*,\s*/g, ', ').trim();
            const sec = /SECURITY\s+(DEFINER|INVOKER)/i.exec(m[1]);
            if (sec) out.security = sec[1].toUpperCase();
        }
    }
    return out;
}

describe('S2 — en-têtes des recopies, ALTER FUNCTION, droits', () => {
    for (const p of pairs()) {
        test(`${p.name} : en-tête identique à la dernière définition`, () => {
            const before = applyAlters(p.name, p.prevFile.file, p.mineFile.file, attrsOf(p.prevFile, p.prev));
            const after = attrsOf(p.mineFile, p.mine);
            console.log(`[CV13C1-S2] ${p.name} : avant ${JSON.stringify(before)} ; après ${JSON.stringify(after)}`);
            assert.deepEqual(after, before);
        });
    }
    test('aucun ALTER FUNCTION, aucun GRANT à anon, authenticated ou PUBLIC dans le lot', () => {
        const bad: string[] = [];
        for (const f of LOT) {
            const t = maskComments(f.text);
            for (const m of t.matchAll(/ALTER\s+FUNCTION[^;]*;/gi)) bad.push(`${f.file} : ${m[0].replace(/\s+/g, ' ')}`);
            for (const m of t.matchAll(/GRANT\s+[^;]*\bTO\s+[^;]*\b(anon|authenticated|PUBLIC)\b[^;]*;/gi)) bad.push(`${f.file} : ${m[0].replace(/\s+/g, ' ')}`);
        }
        assert.deepEqual(bad, []);
    });
});

// ── S3. Tables d'argent, tables nouvelles, écrivains du grand livre ────────────────────────────────────────────────

describe('S3 — DDL sur les tables d’argent, tables nouvelles, grand livre, SQL dynamique', () => {
    const statements = LOT.flatMap((f) => maskComments(f.text).split(';').map((s) => ({ file: f.file, s: s.replace(/\s+/g, ' ').trim() })).filter((x) => x.s));
    const money = new RegExp(`\\b(?:public\\.)?(${MONEY_TABLES.join('|')})\\b`, 'i');
    test('DDL sur une table d’argent : la colonne side, sa contrainte, deux clés d’unicité ; aucun déclencheur', () => {
        const ddl = statements.filter((x) => /^(ALTER\s+TABLE|CREATE\s+(UNIQUE\s+)?INDEX|CREATE\s+TRIGGER|DROP\s+TRIGGER|CREATE\s+POLICY|DROP\s+POLICY)/i.test(x.s)
            && money.test(x.s.split(/\bEXECUTE\b/i)[0]));
        const kinds = ddl.map((x) => x.s.replace(/^(ALTER TABLE public\.referral_commissions (ADD COLUMN IF NOT EXISTS side|DROP CONSTRAINT IF EXISTS referral_commissions_side_check|ADD CONSTRAINT referral_commissions_side_check)|CREATE UNIQUE INDEX IF NOT EXISTS (uq_referral_commissions_side|uq_referral_commissions_sponsor)).*$/i, '$1'));
        console.log(`[CV13C1-S3] DDL sur les tables d’argent : ${JSON.stringify(kinds)}`);
        assert.deepEqual(kinds, [
            'ALTER TABLE public.referral_commissions ADD COLUMN IF NOT EXISTS side',
            'ALTER TABLE public.referral_commissions DROP CONSTRAINT IF EXISTS referral_commissions_side_check',
            'ALTER TABLE public.referral_commissions ADD CONSTRAINT referral_commissions_side_check',
            'CREATE UNIQUE INDEX IF NOT EXISTS uq_referral_commissions_side',
            'CREATE UNIQUE INDEX IF NOT EXISTS uq_referral_commissions_sponsor',
        ]);
    });
    test('table nouvelle : referral_code_aliases seule, RLS active, fermée à anon et authenticated', () => {
        const created = statements.filter((x) => /^CREATE\s+TABLE/i.test(x.s)).map((x) => /CREATE TABLE (?:IF NOT EXISTS )?(\S+)/i.exec(x.s)![1]);
        assert.deepEqual(created, ['public.referral_code_aliases']);
        const all = statements.map((x) => x.s);
        assert.ok(all.includes('ALTER TABLE public.referral_code_aliases ENABLE ROW LEVEL SECURITY'));
        assert.ok(all.includes('REVOKE ALL ON TABLE public.referral_code_aliases FROM PUBLIC, anon, authenticated'));
        assert.ok(!all.some((s) => /CREATE POLICY[^;]*referral_code_aliases/i.test(s)), 'aucune règle : fermée à la REST');
    });
    test('fin_ledger_credit et fin_ledger_debit : appelés seulement par les deux recopies ; aucun EXECUTE', () => {
        const callers = new Set<string>();
        for (const f of LOT) {
            const t = maskComments(f.text);
            const defs = fileDefs(f);
            for (const m of t.matchAll(/\b(fin_ledger_credit|fin_ledger_debit|fin_ledger_[a-z_]+)\s*\(/gi)) {
                callers.add(defs.find((d) => d.body !== null && d.bodyStart <= m.index! && m.index! < d.bodyEnd)?.name ?? '(hors fonction)');
            }
            // EXECUTE FUNCTION (déclencheur) et GRANT/REVOKE EXECUTE ON FUNCTION ne sont pas du SQL dynamique
            const dyn = [...t.matchAll(/\bEXECUTE\b(?!\s+(?:FUNCTION|PROCEDURE|ON)\b)/gi)].map((m) => t.slice(m.index!, m.index! + 60).replace(/\s+/g, ' '));
            assert.deepEqual(dyn, [], `${f.file} : EXECUTE (SQL dynamique)`);
        }
        assert.deepEqual([...callers].sort(), ['public.calculate_referral_commissions', 'public.fin_referral_on_refund']);
    });
});

// ── S4. TypeScript ─────────────────────────────────────────────────────────────────────────────────────────────────

describe('S4 — code TypeScript du lot : aucune écriture d’argent', () => {
    const LOT_TS = [
        'app/api/auth/register/route.ts', 'app/api/partner/register/route.ts', 'app/api/referrals/code/route.ts', 'app/api/referrals/my-stats/route.ts',
        'app/partner/register/page.tsx', 'app/wallet/page.tsx', 'components/referral/InviteCodeField.tsx', 'components/referral/ReferralInvite.tsx',
        'lib/referrals/invite.ts', 'lib/referrals/resolve.ts', 'lib/notifications/catalog.ts', 'lib/notifications/outbox-labels.ts', 'middleware.ts',
    ];
    test('aucun .from(<table d’argent>) suivi d’un insert, update, upsert ou delete', () => {
        const bad: string[] = [];
        // Chaque appel .from(<table d'argent>) lu jusqu'à la fin de son instruction (« ; ») : aucune méthode d'écriture
        const re = new RegExp(`\\.from\\(\\s*['"\`](${MONEY_TABLES.join('|')})['"\`]\\s*\\)[^;]*`, 'g');
        let reads = 0;
        for (const file of LOT_TS) {
            const t = readFileSync(join(process.cwd(), file), 'utf8');
            for (const m of t.matchAll(re)) {
                if (/\.(insert|update|upsert|delete)\s*\(/.test(m[0])) bad.push(`${file} : ${m[0].replace(/\s+/g, ' ').slice(0, 120)}`);
                else reads += 1;
            }
        }
        console.log(`[CV13C1-S4] ${reads} lecture(s) de tables d’argent dans le code du lot, ${bad.length} écriture(s)`);
        assert.ok(reads > 0, 'précondition : les lectures de my-stats sont vues');
        assert.deepEqual(bad, []);
    });
});
