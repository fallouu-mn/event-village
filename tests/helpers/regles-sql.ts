/**
 * Lot B3 — lecture des règles RLS dans les migrations (garde tests/audit/lb3-regles-recopiees.test.ts).
 *
 * Sans base : CREATE POLICY, ALTER POLICY et DROP POLICY sont rejoués dans l'ordre des fichiers. Une règle est comparée sur
 * TOUT ce qui décide de ce qu'elle ouvre : PERMISSIVE ou RESTRICTIVE, commande, rôles, USING, WITH CHECK. Les commentaires et
 * les espaces ne comptent pas ; tout le reste compte, « public. » compris.
 */
import { fnAt, masked, type SqlFile } from './sql-fonctions';

export type Regle = { genre: string; cmd: string; roles: string; using: string; check: string };
export type ActeRegle = {
    file: string; line: number;
    verbe: 'CREATE' | 'ALTER' | 'DROP';
    /** schéma.table / règle */
    id: string;
    /** Clauses écrites dans l'instruction (vide pour DROP). */
    clauses: Partial<Regle>;
    renomme: string | null;
    /** Dans un corps entre dollars (fonction, bloc DO) ou une chaîne : la garde ne sait pas si, ni quand, elle s'exécute. */
    dynamique: boolean;
};

const IDENT = '(?:"[^"]+"|[A-Za-z_][A-Za-z0-9_$]*)';
const ACTE = new RegExp(`\\b(CREATE|ALTER|DROP)\\s+POLICY\\s+(?:IF\\s+EXISTS\\s+)?(${IDENT})\\s+ON\\s+(?:ONLY\\s+)?((?:${IDENT}\\s*\\.\\s*)?${IDENT})`, 'gi');
const nu = (s: string): string => (s.startsWith('"') ? s.slice(1, -1) : s.toLowerCase());
/** Espaces réduits ; aucun juste à l'intérieur des parenthèses et crochets (les chaînes ne sont pas touchées). */
export function reduit(s: string): string {
    return s.split(/('(?:[^']|'')*')/).map((part, i) => (i % 2 ? part : part.replace(/\s+/g, ' ').replace(/([([]) /g, '$1').replace(/ ([)\],])/g, '$1'))).join('').trim();
}

function tableId(raw: string): string {
    const parts = raw.match(new RegExp(IDENT, 'g'))!.map(nu);
    return parts.length === 2 ? parts.join('.') : `public.${parts[0]}`;
}

/** Fin de l'instruction : premier « ; » hors chaîne et hors parenthèses. */
function finInstruction(t: string, from: number): number {
    let depth = 0;
    let quote: string | null = null;
    for (let k = from; k < t.length; k += 1) {
        const ch = t[k];
        if (quote) { if (ch === quote) quote = null; } else if (ch === "'" || ch === '"') quote = ch;
        else if (ch === '(') depth += 1;
        else if (ch === ')') depth -= 1;
        else if (ch === ';' && depth <= 0) return k;
    }
    return t.length;
}

/** Clauses de premier niveau d'un CREATE ou ALTER POLICY. */
function clausesDe(reste: string): { clauses: Partial<Regle>; renomme: string | null } {
    const marques: Array<{ mot: string; debut: number; fin: number }> = [];
    let depth = 0;
    let quote: string | null = null;
    for (let k = 0; k < reste.length; k += 1) {
        const ch = reste[k];
        if (quote) { if (ch === quote) quote = null; continue; }
        if (ch === "'" || ch === '"') { quote = ch; continue; }
        if (ch === '(') depth += 1;
        else if (ch === ')') depth -= 1;
        else if (depth === 0 && /[A-Za-z]/.test(ch) && !/[A-Za-z0-9_]/.test(reste[k - 1] ?? ' ')) {
            const m = /^(RENAME\s+TO|WITH\s+CHECK|USING|FOR|TO|AS)\b/i.exec(reste.slice(k));
            if (m) { marques.push({ mot: m[1].toUpperCase().replace(/\s+/g, ' '), debut: k, fin: k + m[0].length }); k += m[0].length - 1; }
        }
    }
    const val = (mot: string): string | undefined => {
        const i = marques.findIndex((x) => x.mot === mot);
        return i < 0 ? undefined : reduit(reste.slice(marques[i].fin, marques[i + 1]?.debut ?? reste.length));
    };
    const clauses: Partial<Regle> = {};
    const poser = (cle: keyof Regle, v: string | undefined): void => { if (v !== undefined) clauses[cle] = v; };
    poser('genre', val('AS')?.toUpperCase());
    poser('cmd', val('FOR')?.toUpperCase());
    poser('roles', val('TO')?.toLowerCase().split(',').sort().join(', '));
    poser('using', val('USING'));
    poser('check', val('WITH CHECK'));
    const r = val('RENAME TO');
    return { clauses, renomme: r === undefined ? null : nu(r) };
}

export function actesRegles(f: SqlFile): ActeRegle[] {
    const t = masked(f);
    const out: ActeRegle[] = [];
    const re = new RegExp(ACTE.source, 'gi');
    let m: RegExpExecArray | null;
    while ((m = re.exec(t)) !== null) {
        const verbe = m[1].toUpperCase() as ActeRegle['verbe'];
        const { clauses, renomme } = verbe === 'DROP' ? { clauses: {}, renomme: null } : clausesDe(t.slice(re.lastIndex, finInstruction(t, re.lastIndex)));
        const avant = t.slice(0, m.index);
        const dansBloc = (avant.match(/\$[A-Za-z0-9_]*\$/g) ?? []).length % 2 === 1;
        out.push({ file: f.file, line: avant.split('\n').length, verbe, id: `${tableId(m[3])} / ${nu(m[2])}`, clauses, renomme, dynamique: dansBloc || fnAt(f, m.index) !== null });
    }
    return out;
}

/** Texte d'une règle, tel qu'il s'écrit au registre. */
export function texteRegle(r: Regle): string {
    return `${r.genre === 'PERMISSIVE' ? '' : `${r.genre} `}${r.cmd} TO ${r.roles}${r.using ? ` USING ${r.using}` : ''}${r.check ? ` WITH CHECK ${r.check}` : ''}`;
}

const DEFAUT: Regle = { genre: 'PERMISSIVE', cmd: 'ALL', roles: 'public', using: '', check: '' };

export type ChangementRegle = { file: string; id: string; avant: string; depuis: string; apres: string | null };

/**
 * Rejoue les règles ; pour chaque fichier de `garde`, une ligne par règle qui existait déjà et qui en sort changée ou
 * retirée. DROP puis CREATE dans un même fichier : une redéfinition, comparée à l'état d'avant le fichier.
 */
export function changementsRegles(files: readonly SqlFile[], garde: (file: string) => boolean): { changements: ChangementRegle[]; fautes: string[]; etat: Map<string, { r: Regle; file: string }> } {
    const etat = new Map<string, { r: Regle; file: string }>();
    const changements: ChangementRegle[] = [];
    const fautes: string[] = [];
    for (const f of files) {
        const avant = new Map(etat);
        const vus = new Set<string>();
        const suivi = garde(f.file);
        for (const a of actesRegles(f)) {
            if (a.dynamique) {
                if (suivi) fautes.push(`${f.file}:${a.line} ${a.verbe} POLICY ${a.id} dans une fonction, un bloc DO ou une chaîne : à écrire en clair`);
                continue;
            }
            vus.add(a.id);
            if (a.verbe === 'DROP') { etat.delete(a.id); continue; }
            const base = a.verbe === 'ALTER' ? etat.get(a.id)?.r : DEFAUT;
            if (!base) {
                if (suivi) fautes.push(`${f.file}:${a.line} ALTER POLICY ${a.id} : règle inconnue des migrations, dernière version non vérifiable`);
                continue;
            }
            const r = { ...base, ...a.clauses };
            if (a.renomme) {
                const id = `${a.id.split(' / ')[0]} / ${a.renomme}`;
                etat.delete(a.id);
                etat.set(id, { r, file: f.file });
                vus.add(id);
            } else etat.set(a.id, { r, file: f.file });
        }
        if (!suivi) continue;
        for (const id of vus) {
            const old = avant.get(id);
            if (!old) continue; // règle nouvelle : comptée par tests/schema/lc1-regles-administration.test.ts
            const now = etat.get(id);
            const [x, y] = [texteRegle(old.r), now ? texteRegle(now.r) : null];
            if (x !== y) changements.push({ file: f.file, id, avant: x, depuis: old.file, apres: y });
        }
    }
    return { changements, fautes, etat };
}
