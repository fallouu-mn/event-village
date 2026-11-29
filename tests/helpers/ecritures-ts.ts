/**
 * Lot 13-0 bis (C2) — écritures d'argent faites depuis le code TypeScript (clé de service ou non).
 *
 * Lecture statique de app/, lib/ et supabase/functions/ (fichiers .ts, .tsx, .js, .jsx, .mjs, .cjs) : chaque
 * `.from('<table d'argent>')` est lu jusqu'à la fin de son instruction (« ; ») ou jusqu'au `.from(` suivant ; s'il est
 * suivi de `.insert(`, `.update(`, `.upsert(` ou `.delete(` (sur une ou plusieurs lignes), c'est une écriture. Pour orders,
 * toute écriture compte (la liste des colonnes d'un objet passé en variable ne se lit pas).
 *
 * Limites (écrites dans CLAUDE.md) : nom de table dans une variable, chaîne de requête coupée en deux instructions
 * (`const q = from('payments'); q.update(…)`), appel rpc d'une fonction qui écrit (garde des migrations), point-virgule dans
 * une chaîne de la même instruction.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { MONEY_TABLES } from './sql-fonctions';

export const TS_DIRS = ['app', 'lib', join('supabase', 'functions')];
const EXT = /\.(ts|tsx|js|jsx|mjs|cjs)$/;

export type TsWrite = { file: string; line: number; table: string; method: string; text: string };

function walk(dir: string, out: string[]): void {
    for (const e of readdirSync(dir)) {
        if (e === 'node_modules' || e === '.next') continue;
        const p = join(dir, e);
        if (statSync(p).isDirectory()) walk(p, out);
        else if (EXT.test(e)) out.push(p);
    }
}

/** Écritures d'un texte (fichier = chemin affiché). */
export function tsWritesIn(file: string, text: string, tables: readonly string[] = MONEY_TABLES): TsWrite[] {
    const out: TsWrite[] = [];
    const names = tables.map((t) => t.split('.').pop()!); // .from('x') : nom seul, le schéma passe par .schema()
    const re = new RegExp(`\\.from\\(\\s*(['"\`])(${names.join('|')})\\1\\s*\\)`, 'g');
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
        const rest = text.slice(re.lastIndex);
        const stops = [rest.indexOf(';'), rest.search(/\.from\(/)].filter((k) => k >= 0);
        const chain = rest.slice(0, stops.length ? Math.min(...stops) : rest.length);
        const w = /\.(insert|update|upsert|delete)\s*\(/.exec(chain);
        if (w) out.push({ file, line: text.slice(0, m.index).split('\n').length, table: m[2], method: w[1], text: `${m[0]}${chain.slice(0, w.index + w[0].length)}`.replace(/\s+/g, ' ').slice(0, 140) });
    }
    return out;
}

/** Écritures d'argent de app/, lib/, supabase/functions/ sous `root` (chemins en « / »). */
export function tsMoneyWrites(root: string, tables: readonly string[] = MONEY_TABLES): TsWrite[] {
    const files: string[] = [];
    for (const d of TS_DIRS) if (existsSync(join(root, d))) walk(join(root, d), files);
    return files.sort().flatMap((p) => tsWritesIn(relative(root, p).split(sep).join('/'), readFileSync(p, 'utf8'), tables));
}

/** Nombre d'écritures par fichier. */
export function countByFile(ws: readonly TsWrite[]): Record<string, number> {
    const out: Record<string, number> = {};
    for (const w of ws) out[w.file] = (out[w.file] ?? 0) + 1;
    return out;
}
