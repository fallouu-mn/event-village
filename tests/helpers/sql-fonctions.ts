/**
 * Lot 13-0 — lecture des migrations pour les deux gardes générales (recopies, écritures d'argent).
 *
 * Sans base : on lit les fichiers SQL. Les commentaires (-- et /* *\/) sont effacés (remplacés par des espaces, positions
 * gardées) avant toute recherche, pour qu'un « $$ » ou un « UPDATE public.payments » écrit dans un commentaire ne compte pas.
 * Une fonction est repérée par « CREATE [OR REPLACE] FUNCTION schéma.nom( » (schéma absent = public) ; son corps est le
 * texte entre « AS $étiquette$ » et la même étiquette fermante. Un corps sans dollars (BEGIN ATOMIC, AS '…') est signalé
 * par `body: null` : les gardes le refusent au lieu de le croire vide.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Premier horodatage gardé par les deux gardes générales : le lendemain de la dernière migration de main au lot 13-0
 * (20261230000007, lot avis). Les lots antérieurs restent gardés par leurs propres tests, bornés à leur intervalle ; tout
 * ce qui vient après (12e-1 en 20270105…, correctifs urgents en 20270106-09, lots 13 dès 20270110…) l'est par ces gardes.
 */
export const GARDES_DEPUIS = '20261231';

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

/** Tables d'argent : toute écriture y est gardée (cvavis2-3 S3, rendue générale). */
export const MONEY_TABLES = [
    'finance_ledger', 'payments', 'cashouts', 'refunds', 'withdrawals', 'referral_commissions', 'referral_commission_payouts', 'finance_debts',
] as const;

/** INSERT, UPDATE, DELETE (et MERGE, TRUNCATE) sur une table d'argent, schéma public écrit ou non, sur une ou plusieurs lignes. */
export const MONEY_WRITE = new RegExp(
    `\\b(INSERT\\s+INTO|UPDATE|DELETE\\s+FROM|MERGE\\s+INTO|TRUNCATE(?:\\s+TABLE)?)\\s+(?:ONLY\\s+)?(?:"?public"?\\s*\\.\\s*)?"?(${MONEY_TABLES.join('|')})"?(?![A-Za-z0-9_])`,
    'gi',
);

/**
 * Fichiers .sql d'un dossier de migrations, dans l'ordre des noms.
 * Lot 13c-1 (trou de la garde, signalé en tête du rapport) : les douze migrations d'origine 0001 à 0012 (quatre chiffres)
 * sont lues aussi. Sans elles, une recopie d'une fonction née là (set_referral_code_on_insert, generate_referral_code…)
 * n'avait aucune définition précédente et passait sans contrôle. Elles se rangent avant les migrations datées (ordre des
 * noms, comme l'outil de Supabase).
 */
export function readMigrations(dir: string): SqlFile[] {
    return readdirSync(dir).filter((f) => /^(?:\d{14}|\d{4})_.+\.sql$/.test(f)).sort().map((file) => ({ file, text: readFileSync(join(dir, file), 'utf8') }));
}

/** Lot d'un fichier : le premier mot après l'horodatage (20270110000001_l13c1_x.sql → l13c1). */
export function lotOf(file: string): string {
    return /^\d{14}_([A-Za-z0-9]+)_/.exec(file)?.[1]?.toLowerCase() ?? file;
}

/** Commentaires effacés (même longueur, sauts de ligne gardés), sans toucher aux chaînes '…' ni aux corps entre dollars. */
export function maskComments(text: string): string {
    const out = text.split('');
    let i = 0;
    while (i < text.length) {
        const c = text[i];
        if (c === "'") {
            const end = text.indexOf("'", i + 1);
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

const HEADER = /\bCREATE\s+(?:OR\s+REPLACE\s+)?FUNCTION\s+(?:"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\.\s*)?"?([A-Za-z_][A-Za-z0-9_]*)"?\s*\(/gi;

/** Définitions de fonctions d'un fichier, dans l'ordre. */
export function fileDefs(f: SqlFile): FnDef[] {
    const text = maskComments(f.text);
    const out: FnDef[] = [];
    HEADER.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = HEADER.exec(text)) !== null) {
        const name = `${(m[1] ?? 'public').toLowerCase()}.${m[2].toLowerCase()}`;
        const after = HEADER.lastIndex;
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
        HEADER.lastIndex = close < 0 ? text.length : close + a[1].length;
    }
    return out;
}

/** Lignes comparables : commentaires retirés, espaces réduits, lignes vides ôtées (même règle que les tests de recopie). */
export function normLines(body: string): string[] {
    return body.split(/\r?\n/).map((l) => normLine(l)).filter(Boolean);
}
export function normLine(l: string): string {
    return l.replace(/--.*$/, '').replace(/\s+/g, ' ').trim();
}

/** Écritures d'argent d'un fichier : table, ligne (1 = première), fonction qui la contient (null = hors fonction). */
export function moneyWrites(f: SqlFile): Array<{ table: string; line: number; fn: string | null; text: string }> {
    const text = maskComments(f.text);
    const defs = fileDefs(f);
    const out: Array<{ table: string; line: number; fn: string | null; text: string }> = [];
    MONEY_WRITE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = MONEY_WRITE.exec(text)) !== null) {
        const pos = m.index;
        const fn = defs.find((d) => d.body !== null && d.bodyStart <= pos && pos < d.bodyEnd)?.name ?? null;
        out.push({ table: m[2].toLowerCase(), line: text.slice(0, pos).split('\n').length, fn, text: m[0].replace(/\s+/g, ' ') });
    }
    return out;
}
