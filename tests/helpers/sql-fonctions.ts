/**
 * Lot 13-0 — lecture des migrations pour les deux gardes générales (recopies, écritures d'argent).
 *
 * Sans base : on lit les fichiers SQL. Les commentaires (-- et /* *\/) sont effacés (remplacés par des espaces, positions
 * gardées) avant toute recherche, pour qu'un « $$ » ou un « UPDATE public.payments » écrit dans un commentaire ne compte pas.
 * Une fonction est repérée par « CREATE [OR REPLACE] FUNCTION schéma.nom( » (schéma absent = public) ; son corps est le
 * texte entre « AS $étiquette$ » et la même étiquette fermante. Un corps sans dollars (BEGIN ATOMIC, AS '…') est signalé
 * par `body: null` : les gardes le refusent au lieu de le croire vide.
 *
 * Lot 13-0 bis (trous de la contre-vérification, docs/audit-lot13-0.md) : tous les fichiers que Supabase applique sont lus
 * (C3, F1) ; quinze tables d'argent (C1) ; chaînes E'…' et identifiants "…" reconnus par le lecteur des commentaires (F5) ;
 * écritures cherchées aussi dans le texte brut (F5) ; colonnes de montant des commandes ; en-têtes normalisés et ALTER
 * FUNCTION (M1) ; écrivains par fermeture transitive (M8) ; DDL sur les tables d'argent (M6, M7, F4, F6, F7) ; EXECUTE (M9) ;
 * tables créées (C1) ; empreintes du manifeste (M3, M4).
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Premier horodatage gardé par les deux gardes générales : le lendemain de la dernière migration de main au lot 13-0
 * (20261230000007, lot avis). Les lots antérieurs restent gardés par leurs propres tests, bornés à leur intervalle ; tout
 * ce qui vient après (12e-1 en 20270105…, correctifs urgents en 20270106-09, lots 13 dès 20270110…) l'est par ces gardes.
 * Lot 13-0 bis (M3) : un fichier absent du manifeste (tests/helpers/manifeste-migrations.ts) est gardé quelle que soit sa date.
 */
export const GARDES_DEPUIS = '20261231';

/** Les douze migrations d'origine, seules admises hors du modèle de nom (F1, liste figée). */
export const ANCIENNES_MIGRATIONS = [
    '0001_initial_schema.sql', '0002_functions.sql', '0003_rls.sql', '0004_indexes.sql', '0005_storage_and_auth.sql',
    '0006_superadmin_bootstrap.sql', '0007_superadmin_complete.sql', '0008_partner_auth_production.sql',
    '0009_hall_reservations_exclusion.sql', '0010_table_reservations_exclusion.sql', '0011_referral_codes.sql',
    '0012_platform_financial_settings.sql',
] as const;
/** Modèle de nom de toute migration nouvelle (F1) : 14 chiffres, mot du lot, nom. */
export const NOM_MIGRATION = /^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$/;
/** Ce que le CLI de Supabase applique : tout préfixe numérique suivi de « _ » (C3, F1). */
export const SUPABASE_APPLIQUE = /^\d+_.+\.sql$/;

export type SqlFile = { file: string; text: string };
export type FnDef = {
    file: string;
    /** schéma.nom, en minuscules (public si le schéma est absent). */
    name: string;
    /** Début de « CREATE … FUNCTION » et fin de l'étiquette fermante du corps (recopie d'une définition entière). */
    start: number;
    end: number;
    /** Position du corps dans le texte (pour savoir dans quelle fonction tombe une écriture). */
    bodyStart: number;
    bodyEnd: number;
    /** Corps sans commentaires ; null si la fonction n'a pas de corps entre dollars. */
    body: string | null;
};

/**
 * Tables d'argent : toute écriture y est gardée (cvavis2-3 S3, rendue générale). Lot 13-0 bis (C1, décision du 29/11) :
 * les huit d'origine, plus sponsored_promotions, subscription_plans, platform_settings, event_cash_refund_marks,
 * payment_webhook_events, orders (colonnes de montant seulement pour un UPDATE, voir ORDERS_AMOUNT_COLUMNS) et order_items
 * (toute la table : presque chaque colonne y fait un montant). Une table créée et classée « argent » au registre des tables
 * (tests/helpers/registres-gardes.ts) s'y ajoute d'elle-même (moneyTables).
 */
export const MONEY_TABLES = [
    'finance_ledger', 'payments', 'cashouts', 'refunds', 'withdrawals', 'referral_commissions', 'referral_commission_payouts', 'finance_debts',
    'sponsored_promotions', 'subscription_plans', 'platform_settings', 'event_cash_refund_marks', 'payment_webhook_events', 'orders', 'order_items',
] as const;

/**
 * Colonnes de montant de orders (0001_initial_schema.sql, 20261130000003_l12a_commandes_schema.sql, 20261228000001_l12d_schema.sql) :
 * un UPDATE de orders n'est une écriture d'argent que s'il en change une. INSERT, DELETE, MERGE, TRUNCATE : toujours.
 * Un UPDATE dont la liste SET ne se lit pas est compté comme écriture d'argent (prudence).
 */
export const ORDERS_AMOUNT_COLUMNS = [
    'subtotal', 'delivery_fee', 'service_fee', 'total_amount', 'paid_amount', 'balance_amount', 'payment_type', 'payment_status',
    'items_amount', 'goods_total', 'deposit_percent', 'first_goods', 'first_fee', 'service_fee_rate', 'commission_rate', 'paid_goods',
    'paid_fees', 'refunded_amount', 'onsite_amount', 'refund_percent', 'refund_payer',
] as const;

/** Nom de table pour une expression régulière : public facultatif pour une table de public, schéma exigé sinon. */
function tableRe(t: string): string {
    const [schema, name] = t.includes('.') ? t.split('.') : ['public', t];
    return schema === 'public' ? `(?:"?public"?\\s*\\.\\s*)?"?(${name})"?` : `"?${schema}"?\\s*\\.\\s*"?(${name})"?`;
}

/** Tables d'argent : les quinze, plus les tables classées « argent » au registre des tables (schéma.nom ou nom). */
export function moneyTables(extra: readonly string[] = []): string[] {
    return [...MONEY_TABLES, ...extra.map((t) => t.replace(/^public\./, ''))];
}

/** INSERT, UPDATE, DELETE, MERGE, TRUNCATE sur une des tables données (groupe 2 : verbe, groupes suivants : nom). */
export function moneyWriteRe(tables: readonly string[] = MONEY_TABLES): RegExp {
    return new RegExp(
        `\\b(INSERT\\s+INTO|UPDATE|DELETE\\s+FROM|MERGE\\s+INTO|TRUNCATE(?:\\s+TABLE)?)\\s+(?:ONLY\\s+)?(?:${tables.map(tableRe).join('|')})(?![A-Za-z0-9_])`,
        'gi',
    );
}

/** INSERT, UPDATE, DELETE (et MERGE, TRUNCATE) sur une table d'argent, schéma public écrit ou non, sur une ou plusieurs lignes. */
export const MONEY_WRITE = moneyWriteRe();

/**
 * Fichiers .sql d'un dossier de migrations, dans l'ordre des noms.
 * Lot 13c-1 : les douze migrations d'origine 0001 à 0012 sont lues aussi. Lot 13-0 bis (F1) : tout ce que Supabase applique
 * (préfixe numérique quelconque, par exemple 13 ou 15 chiffres) est lu ; un nom hors du modèle est refusé par
 * tests/audit/lot13-0bis-manifeste.test.ts.
 */
export function readMigrations(dir: string): SqlFile[] {
    return readdirSync(dir).filter((f) => SUPABASE_APPLIQUE.test(f)).sort().map((file) => ({ file, text: readFileSync(join(dir, file), 'utf8') }));
}

/** Empreinte d'une migration (fins de ligne ramenées à \n, comme FROZEN_LOT6/7 de migration-lot7-rejouable). */
export function empreinte(text: string): string {
    return createHash('sha256').update(text.replace(/\r\n/g, '\n'), 'utf8').digest('hex');
}

/** Lot d'un fichier : le premier mot après l'horodatage (20270110000001_l13c1_x.sql → l13c1). */
export function lotOf(file: string): string {
    return /^\d{14}_([A-Za-z0-9]+)_/.exec(file)?.[1]?.toLowerCase() ?? file;
}

/**
 * Commentaires effacés (même longueur, sauts de ligne gardés), sans toucher aux chaînes '…' ni aux corps entre dollars.
 * Lot 13-0 bis (F5) : une chaîne E'…' suit les échappements par « \ » (E'\'' ne ferme plus la chaîne au second « ' ») et un
 * identifiant entre guillemets "…" est sauté (une apostrophe ou « -- » dedans ne compte pas).
 */
export function maskComments(text: string): string {
    const out = text.split('');
    let i = 0;
    while (i < text.length) {
        const c = text[i];
        if (c === "'") {
            const eStr = i > 0 && (text[i - 1] === 'E' || text[i - 1] === 'e') && !(i > 1 && /[A-Za-z0-9_$]/.test(text[i - 2]));
            let j = i + 1;
            while (j < text.length) {
                if (eStr && text[j] === '\\') { j += 2; continue; }
                if (text[j] === "'") {
                    if (text[j + 1] === "'") { j += 2; continue; }
                    break;
                }
                j += 1;
            }
            i = j + 1;
            continue;
        }
        if (c === '"') {
            const end = text.indexOf('"', i + 1);
            i = end < 0 ? text.length : end + 1;
            continue;
        }
        if (c === '-' && text[i + 1] === '-') {
            while (i < text.length && text[i] !== '\n') out[i++] = ' ';
            continue;
        }
        if (c === '/' && text[i + 1] === '*') {
            const end = text.indexOf('*/', i + 2);
            const stop = end < 0 ? text.length : end + 2;
            for (; i < stop; i += 1) if (text[i] !== '\n') out[i] = ' ';
            continue;
        }
        i += 1;
    }
    return out.join('');
}

const maskedCache = new WeakMap<SqlFile, string>();
/** Texte sans commentaires d'un fichier (mis en cache : les gardes le relisent souvent). */
export function masked(f: SqlFile): string {
    let t = maskedCache.get(f);
    if (t === undefined) {
        t = maskComments(f.text);
        maskedCache.set(f, t);
    }
    return t;
}

const HEADER = /\bCREATE\s+(?:OR\s+REPLACE\s+)?FUNCTION\s+(?:"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\.\s*)?"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\(/gi;

const defsCache = new WeakMap<SqlFile, FnDef[]>();
/** Définitions de fonctions d'un fichier, dans l'ordre. */
export function fileDefs(f: SqlFile): FnDef[] {
    const cached = defsCache.get(f);
    if (cached) return cached;
    const text = masked(f);
    const out: FnDef[] = [];
    const header = new RegExp(HEADER.source, 'gi');
    let m: RegExpExecArray | null;
    while ((m = header.exec(text)) !== null) {
        const name = `${(m[1] ?? 'public').toLowerCase()}.${m[2].toLowerCase()}`;
        const after = header.lastIndex;
        const as = /\bAS\s+(\$[A-Za-z0-9_]*\$)/gi;
        as.lastIndex = after;
        const a = as.exec(text);
        const semi = text.indexOf(';', after);
        if (!a || (semi >= 0 && semi < a.index)) {
            out.push({ file: f.file, name, start: m.index, end: after, bodyStart: after, bodyEnd: after, body: null });
            continue;
        }
        const bodyStart = a.index + a[0].length;
        const close = text.indexOf(a[1], bodyStart);
        const bodyEnd = close < 0 ? text.length : close;
        out.push({ file: f.file, name, start: m.index, end: close < 0 ? text.length : close + a[1].length, bodyStart, bodyEnd, body: text.slice(bodyStart, bodyEnd) });
        header.lastIndex = close < 0 ? text.length : close + a[1].length;
    }
    defsCache.set(f, out);
    return out;
}

/** Lignes comparables : commentaires retirés, espaces réduits, lignes vides ôtées (même règle que les tests de recopie). */
export function normLines(body: string): string[] {
    return body.split(/\r?\n/).map((l) => normLine(l)).filter(Boolean);
}
export function normLine(l: string): string {
    return l.replace(/--.*$/, '').replace(/\s+/g, ' ').trim();
}

/**
 * Lot 13-0 bis (F3) : lignes d'un corps DÉJÀ sans commentaires (FnDef.body), sans nouvelle coupe sur « -- » : un « -- » qui
 * reste est dans une chaîne ('taux--0.10') et la fin de la ligne compte.
 */
export function bodyLines(body: string): string[] {
    return body.split(/\r?\n/).map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}
/** Ligne écrite au registre : commentaire de fin retiré par le lecteur des chaînes (pas de coupe dans 'a--b'), espaces réduits. */
export function regLine(l: string): string {
    return maskComments(l).replace(/\s+/g, ' ').trim();
}

/** Fonction dont le corps contient la position (null = hors fonction : instruction directe, bloc DO). */
export function fnAt(f: SqlFile, pos: number): string | null {
    return fileDefs(f).find((d) => d.body !== null && d.bodyStart <= pos && pos < d.bodyEnd)?.name ?? null;
}
const lineAt = (text: string, pos: number): number => text.slice(0, pos).split('\n').length;

/** Position de la parenthèse fermante qui répond à celle de `open` (chaînes déjà masquées ou non : on compte seulement). */
function closeParen(text: string, open: number): number {
    let depth = 0;
    for (let k = open; k < text.length; k += 1) {
        if (text[k] === '(') depth += 1;
        else if (text[k] === ')') {
            depth -= 1;
            if (depth === 0) return k;
        }
    }
    return text.length;
}

/**
 * UPDATE de orders : la liste SET touche-t-elle une colonne de montant ? `from` = juste après le nom de la table.
 * Lecture : alias facultatif, SET, affectations séparées par des virgules au premier niveau, jusqu'à FROM, WHERE,
 * RETURNING, « ; » ou la parenthèse qui ferme un WITH. Faute de lire la liste : oui.
 */
function ordersUpdateTouchesAmount(text: string, from: number): boolean {
    const head = /^\s*(?:(?:AS\s+)?(?!SET\b)[A-Za-z_][A-Za-z0-9_]*\s+)?SET\b/i.exec(text.slice(from, from + 200));
    if (!head) return true;
    let k = from + head[0].length;
    let depth = 0;
    let start = k;
    const targets: string[] = [];
    let quote: string | null = null;
    for (; k < text.length; k += 1) {
        const ch = text[k];
        if (quote) { if (ch === quote) quote = null; continue; }
        if (ch === "'" || ch === '"') { quote = ch; continue; }
        if (ch === '(') depth += 1;
        else if (ch === ')') { if (depth === 0) break; depth -= 1; }
        else if (depth === 0 && (ch === ',' || ch === ';')) {
            targets.push(text.slice(start, k));
            start = k + 1;
            if (ch === ';') break;
        } else if (depth === 0 && /[A-Za-z]/.test(ch) && !/[A-Za-z0-9_]/.test(text[k - 1] ?? ' ')
            && /^(FROM|WHERE|RETURNING)\b/i.test(text.slice(k, k + 10))) break;
    }
    if (start < k) targets.push(text.slice(start, k));
    const cols: string[] = [];
    for (const a of targets) {
        const lhs = a.split('=')[0];
        if (lhs === undefined || !a.includes('=')) return true;
        for (const c of lhs.replace(/[()"]/g, ' ').split(/[\s,]+/).filter(Boolean)) cols.push(c.toLowerCase().split('.').pop()!);
    }
    if (cols.length === 0) return true;
    return cols.some((c) => (ORDERS_AMOUNT_COLUMNS as readonly string[]).includes(c));
}

export type MoneyWrite = { table: string; line: number; pos: number; fn: string | null; text: string; brut: boolean };

/**
 * Écritures d'argent d'un fichier : table, ligne (1 = première), fonction qui la contient (null = hors fonction).
 * Lot 13-0 bis (F5) : cherchées dans le texte sans commentaires ET dans le texte brut ; une écriture vue seulement dans le
 * texte brut porte `brut: true` (commentaire qui cite une écriture : faux rouge assumé ; lecteur trompé : vrai rouge).
 * Pour orders, un UPDATE ne compte que s'il change une colonne de montant (lu sur le texte sans commentaires).
 */
export function moneyWrites(f: SqlFile, tables: readonly string[] = MONEY_TABLES): MoneyWrite[] {
    const text = masked(f);
    const out: MoneyWrite[] = [];
    const seen = new Set<number>();
    for (const [src, brut] of [[text, false], [f.text, true]] as const) {
        const re = moneyWriteRe(tables);
        let m: RegExpExecArray | null;
        while ((m = re.exec(src)) !== null) {
            const pos = m.index;
            if (seen.has(pos)) continue;
            const table = m.slice(2).find((g) => g !== undefined)!.toLowerCase();
            const verb = m[1].toUpperCase();
            if (table === 'orders' && verb === 'UPDATE' && !ordersUpdateTouchesAmount(src, pos + m[0].length)) {
                seen.add(pos);
                continue;
            }
            seen.add(pos);
            out.push({ table, line: lineAt(src, pos), pos, fn: fnAt(f, pos), text: m[0].replace(/\s+/g, ' '), brut });
        }
    }
    return out.sort((a, b) => a.pos - b.pos);
}

// ── En-têtes (M1) ──────────────────────────────────────────────────────────────────────────────────────────────────

const ATTR_STOP = '(?:LANGUAGE|AS|VOLATILE|STABLE|IMMUTABLE|SECURITY|SET|STRICT|CALLED|PARALLEL|LEAKPROOF|NOT\\s+LEAKPROOF|COST|ROWS|WINDOW|SUPPORT|RETURNS|EXTERNAL)';
const tidy = (s: string): string => s.replace(/\s+/g, ' ').replace(/\s*([(),=[\]])\s*/g, '$1').trim();

export type Header = { params: string; returns: string; language: string; volatility: string; security: string; strict: string; sets: Map<string, string> };

/** En-tête normalisé d'une définition (paramètres et DEFAULT, RETURNS, LANGUAGE, volatilité, SECURITY, STRICT, SET). */
export function headerOf(f: SqlFile, d: FnDef): Header {
    const text = masked(f);
    const open = text.indexOf('(', d.start);
    const close = closeParen(text, open);
    const before = d.body === null ? text.slice(close + 1, (text.indexOf(';', close) + 1 || text.length + 1) - 1)
        : text.slice(close + 1, d.bodyStart).replace(/\bAS\s+\$[A-Za-z0-9_]*\$\s*$/i, '');
    const semi = text.indexOf(';', d.end);
    const tail = d.body === null ? '' : text.slice(d.end, semi < 0 ? text.length : semi);
    let head = ` ${before} ${tail} `.replace(/\s+/g, ' ');
    let strict = 'CALLED ON NULL INPUT';
    if (/\bRETURNS\s+NULL\s+ON\s+NULL\s+INPUT\b|\bSTRICT\b/i.test(head)) strict = 'STRICT';
    head = head.replace(/\bRETURNS\s+NULL\s+ON\s+NULL\s+INPUT\b|\bCALLED\s+ON\s+NULL\s+INPUT\b/gi, ' ');
    const pick = (re: RegExp, dflt: string): string => (re.exec(head)?.[1] ?? dflt);
    const sets = new Map<string, string>();
    const setRe = new RegExp(`\\bSET\\s+([A-Za-z_.]+)\\s*(?:=|\\bTO\\b)\\s*(.+?)(?=\\s+${ATTR_STOP}\\b|\\s*$)`, 'gi');
    let m: RegExpExecArray | null;
    while ((m = setRe.exec(head)) !== null) sets.set(m[1].toLowerCase(), tidy(m[2]).toLowerCase().replace(/,/g, ', '));
    const fromCurrent = /\bSET\s+([A-Za-z_.]+)\s+FROM\s+CURRENT\b/gi;
    while ((m = fromCurrent.exec(head)) !== null) sets.set(m[1].toLowerCase(), 'from current');
    return {
        params: tidy(text.slice(open + 1, close)).toLowerCase().replace(/,/g, ', '),
        returns: tidy(pick(new RegExp(`\\bRETURNS\\s+(.+?)(?=\\s+${ATTR_STOP}\\b|\\s*$)`, 'i'), '(aucun)')).toLowerCase(),
        language: pick(/\bLANGUAGE\s+'?([A-Za-z]+)'?/i, '?').toLowerCase(),
        volatility: pick(/\b(VOLATILE|STABLE|IMMUTABLE)\b/i, 'VOLATILE').toUpperCase(),
        security: pick(/\bSECURITY\s+(DEFINER|INVOKER)\b/i, 'INVOKER').toUpperCase(),
        strict,
        sets,
    };
}

/** Lignes d'en-tête comparées comme des lignes du corps (une ligne perdue ou changée s'inscrit au registre). */
export function headerLines(h: Header): string[] {
    return [
        `PARAMÈTRES (${h.params})`, `RETURNS ${h.returns}`, `LANGUAGE ${h.language}`, h.volatility, `SECURITY ${h.security}`, h.strict,
        ...[...h.sets].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `SET ${k} = ${v}`),
    ];
}

export type AlterFn = { file: string; name: string; line: number; pos: number; stmt: string; actions: string };

/** Instructions ALTER FUNCTION / ROUTINE / PROCEDURE d'un fichier (texte sans commentaires). */
export function alterFunctions(f: SqlFile): AlterFn[] {
    const text = masked(f);
    const out: AlterFn[] = [];
    const re = /\bALTER\s+(?:FUNCTION|ROUTINE|PROCEDURE)\s+(?:"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\.\s*)?"?([A-Za-z_][A-Za-z0-9_]*)"?/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        const semi = text.indexOf(';', m.index);
        const stmt = text.slice(m.index, semi < 0 ? text.length : semi + 1).replace(/\s+/g, ' ').trim();
        const afterName = text.slice(re.lastIndex, semi < 0 ? text.length : semi);
        const args = /^\s*\(/.test(afterName) ? afterName.slice(0, closeParen(afterName, afterName.indexOf('(')) + 1) : '';
        out.push({ file: f.file, name: `${(m[1] ?? 'public').toLowerCase()}.${m[2].toLowerCase()}`, line: lineAt(text, m.index), pos: m.index, stmt,
            actions: afterName.slice(args.length).replace(/\s+/g, ' ').trim() });
    }
    return out;
}

/** Applique à un en-tête les ALTER FUNCTION donnés (SET, RESET, SECURITY, volatilité, STRICT ; RENAME et OWNER ignorés). */
export function applyAlters(h: Header, alters: readonly AlterFn[]): Header {
    const out: Header = { ...h, sets: new Map(h.sets) };
    for (const a of alters) {
        const s = a.actions;
        let m: RegExpExecArray | null;
        const setRe = new RegExp(`\\bSET\\s+([A-Za-z_.]+)\\s*(?:=|\\bTO\\b)\\s*(.+?)(?=\\s+${ATTR_STOP}\\b|\\s*$)`, 'gi');
        while ((m = setRe.exec(s)) !== null) out.sets.set(m[1].toLowerCase(), tidy(m[2]).toLowerCase().replace(/,/g, ', '));
        const reset = /\bRESET\s+([A-Za-z_.]+)/gi;
        while ((m = reset.exec(s)) !== null) {
            if (m[1].toUpperCase() === 'ALL') out.sets.clear();
            else out.sets.delete(m[1].toLowerCase());
        }
        const sec = /\bSECURITY\s+(DEFINER|INVOKER)\b/i.exec(s);
        if (sec) out.security = sec[1].toUpperCase();
        const vol = /\b(VOLATILE|STABLE|IMMUTABLE)\b/i.exec(s);
        if (vol) out.volatility = vol[1].toUpperCase();
        if (/\bSTRICT\b|\bRETURNS\s+NULL\s+ON\s+NULL\s+INPUT\b/i.test(s)) out.strict = 'STRICT';
        if (/\bCALLED\s+ON\s+NULL\s+INPUT\b/i.test(s)) out.strict = 'CALLED ON NULL INPUT';
    }
    return out;
}

// ── Appels, écrivains (M8) ─────────────────────────────────────────────────────────────────────────────────────────

/** Fonctions appelées dans un corps (schéma.nom ; sans schéma = public), parmi les noms connus. */
export function callsIn(body: string, known: ReadonlySet<string>): Set<string> {
    const out = new Set<string>();
    const re = /(?:\b([A-Za-z_][A-Za-z0-9_]*)\s*\.\s*)?\b([A-Za-z_][A-Za-z0-9_]*)\s*\(/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(body)) !== null) {
        const n = `${(m[1] ?? 'public').toLowerCase()}.${m[2].toLowerCase()}`;
        if (known.has(n)) out.add(n);
    }
    return out;
}

/** Dernière définition de chaque fonction (parmi les fichiers donnés). */
export function lastDefs(files: readonly SqlFile[]): Map<string, { f: SqlFile; d: FnDef }> {
    const out = new Map<string, { f: SqlFile; d: FnDef }>();
    for (const f of files) for (const d of fileDefs(f)) out.set(d.name, { f, d });
    return out;
}

/**
 * Écrivains (M8) : fonctions dont la dernière définition écrit une table d'argent, ou appelle un écrivain (fermeture
 * transitive). Calculé par la garde, jamais écrit à la main.
 */
export function writers(files: readonly SqlFile[], tables: readonly string[] = MONEY_TABLES): Set<string> {
    const last = lastDefs(files);
    const known = new Set(last.keys());
    const out = new Set<string>();
    const calls = new Map<string, Set<string>>();
    for (const [name, { f, d }] of last) {
        if (d.body === null) continue;
        if (moneyWrites(f, tables).some((w) => w.pos >= d.bodyStart && w.pos < d.bodyEnd)) out.add(name);
        calls.set(name, callsIn(d.body, known));
    }
    let grew = true;
    while (grew) {
        grew = false;
        for (const [name, cs] of calls) {
            if (out.has(name)) continue;
            if ([...cs].some((c) => out.has(c) && c !== name)) { out.add(name); grew = true; }
        }
    }
    return out;
}

// ── DDL sur les tables d'argent (M6, M7, F4, F6, F7), EXECUTE (M9), tables créées (C1), U& (F7) ────────────────────

export type Stmt = { file: string; line: number; pos: number; fn: string | null; kind: string; stmt: string; tables: string[] };

const DDL_KINDS: Array<[string, RegExp]> = [
    ['CREATE TRIGGER', /\bCREATE\s+(?:OR\s+REPLACE\s+)?(?:CONSTRAINT\s+)?TRIGGER\b/gi],
    ['DROP TRIGGER', /\bDROP\s+TRIGGER\b/gi],
    ['ALTER TABLE', /\bALTER\s+TABLE\b/gi],
    ['CREATE RULE', /\bCREATE\s+(?:OR\s+REPLACE\s+)?RULE\b/gi],
    ['DROP RULE', /\bDROP\s+RULE\b/gi],
    ['CREATE VIEW', /\bCREATE\s+(?:OR\s+REPLACE\s+)?(?:TEMP(?:ORARY)?\s+)?(?:RECURSIVE\s+)?(?:MATERIALIZED\s+)?VIEW\b/gi],
    ['CREATE TABLE', /\bCREATE\s+(?:(?:GLOBAL|LOCAL)\s+)?(?:UNLOGGED\s+|TEMP(?:ORARY)?\s+)?TABLE\b/gi],
    ['COPY', /\bCOPY\b/gi],
    ['DROP TABLE', /\bDROP\s+TABLE\b/gi],
    ['TRUNCATE', /\bTRUNCATE\b/gi],
    ['POLICY', /\b(?:CREATE|ALTER|DROP)\s+POLICY\b/gi],
    ['GRANT', /\bGRANT\b/gi],
    ['REVOKE', /\bREVOKE\b/gi],
    ['CREATE INDEX', /\bCREATE\s+(?:UNIQUE\s+)?INDEX\b/gi],
];

/** Tables d'argent nommées dans une instruction (hors « REFERENCES table » : une clé vers payments n'est pas un DDL de payments). */
export function moneyTablesIn(stmt: string, tables: readonly string[] = MONEY_TABLES): string[] {
    const found = new Set<string>();
    for (const t of tables) {
        const re = new RegExp(`(?<![A-Za-z0-9_."])${tableRe(t)}(?![A-Za-z0-9_"])`, 'gi');
        let m: RegExpExecArray | null;
        while ((m = re.exec(stmt)) !== null) {
            if (/\bREFERENCES\s*$/i.test(stmt.slice(Math.max(0, m.index - 20), m.index))) continue;
            found.add(t.replace(/^public\./, ''));
        }
    }
    return [...found];
}

/**
 * Instructions de DDL qui nomment une table d'argent : CREATE/DROP TRIGGER, ALTER TABLE, CREATE/DROP RULE, vues, CREATE
 * TABLE … INHERITS / PARTITION OF / LIKE, COPY, DROP TABLE, TRUNCATE, POLICY, GRANT, REVOKE, CREATE INDEX. Instruction lue
 * du mot-clé au « ; » suivant (texte sans commentaires) ; partout, y compris dans un corps ou un bloc DO.
 * Pour CREATE TABLE, seule la table mère (INHERITS, PARTITION OF, LIKE) compte ; GRANT et REVOKE sur une fonction ne
 * comptent pas (ON FUNCTION…).
 */
export function ddlStatements(f: SqlFile, tables: readonly string[] = MONEY_TABLES): Stmt[] {
    const text = masked(f);
    const out: Stmt[] = [];
    for (const [kind, re0] of DDL_KINDS) {
        const re = new RegExp(re0.source, 'gi');
        let m: RegExpExecArray | null;
        while ((m = re.exec(text)) !== null) {
            const semi = text.indexOf(';', m.index);
            const stmt = text.slice(m.index, semi < 0 ? text.length : semi).replace(/\s+/g, ' ').trim();
            if (kind === 'CREATE TABLE') {
                const parent = /\b(?:INHERITS\s*\(([^)]*)\)|PARTITION\s+OF\s+(\S+)|\(\s*LIKE\s+(\S+))/i.exec(stmt);
                if (!parent) continue;
                const ts = moneyTablesIn(parent[0], tables); // la table mère, cherchée dans la clause seule
                if (ts.length) out.push({ file: f.file, line: lineAt(text, m.index), pos: m.index, fn: fnAt(f, m.index), kind, stmt, tables: ts });
                continue;
            }
            if ((kind === 'GRANT' || kind === 'REVOKE') && /\bON\s+(?:ALL\s+)?(?:FUNCTIONS?|ROUTINES?|PROCEDURES?|SCHEMA|SEQUENCES?|TYPES?)\b/i.test(stmt)) continue;
            const ts = moneyTablesIn(stmt, tables);
            if (ts.length) out.push({ file: f.file, line: lineAt(text, m.index), pos: m.index, fn: fnAt(f, m.index), kind, stmt, tables: ts });
        }
    }
    return out.sort((a, b) => a.pos - b.pos);
}

/** EXECUTE (SQL dynamique) d'un fichier, hors EXECUTE FUNCTION / PROCEDURE (déclencheurs) et EXECUTE ON (droits). */
export function executes(f: SqlFile): Stmt[] {
    const text = masked(f);
    const out: Stmt[] = [];
    const re = /\bEXECUTE\b(?!\s+(?:FUNCTION|PROCEDURE|ON)\b)/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        const semi = text.indexOf(';', m.index);
        out.push({ file: f.file, line: lineAt(text, m.index), pos: m.index, fn: fnAt(f, m.index), kind: 'EXECUTE',
            stmt: text.slice(m.index, semi < 0 ? text.length : semi).replace(/\s+/g, ' ').trim(), tables: [] });
    }
    return out;
}

/** Tables créées par un fichier (schéma.nom, public si absent). */
export function createdTables(f: SqlFile): Array<{ table: string; line: number }> {
    const text = masked(f);
    const out: Array<{ table: string; line: number }> = [];
    const re = /\bCREATE\s+(?:(?:GLOBAL|LOCAL)\s+)?(?:UNLOGGED\s+|TEMP(?:ORARY)?\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\.\s*)?"?([A-Za-z_][A-Za-z0-9_]*)"?/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) out.push({ table: `${(m[1] ?? 'public').toLowerCase()}.${m[2].toLowerCase()}`, line: lineAt(text, m.index) });
    return out;
}

/** U&"…" ou U&'…' (identifiant ou chaîne en échappements Unicode), cherché dans le texte brut : toujours refusé. */
export function unicodeEscapes(f: SqlFile): Array<{ line: number; text: string }> {
    const out: Array<{ line: number; text: string }> = [];
    const re = /\bU&["']/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(f.text)) !== null) out.push({ line: lineAt(f.text, m.index), text: f.text.slice(m.index, m.index + 30).split('\n')[0] });
    return out;
}

/** Nombre de mots d'une raison (lettres ou chiffres) : quatre au moins pour l'argent (F2). */
export function words(s: string): number {
    return (s.match(/[\p{L}\p{N}]+/gu) ?? []).length;
}

/**
 * Lignes de `a` hors de la plus longue sous-suite commune avec `b` (perdues, changées ou déplacées), dans l'ordre
 * (règle R5 du lot 13c-1, S1 de docs/audit-lot13c1.md ; même calcul que outOfOrder de tests/audit/cv13c1-3-statique.test.ts).
 */
export function outOfOrder(a: string[], b: string[]): string[] {
    const n = a.length;
    const m = b.length;
    const L: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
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
