/**
 * Lot 13-0 bis (M3, M4, F1) — contrôles du manifeste figé des migrations (tests/helpers/manifeste-migrations.ts).
 *
 *  - manifesteFautes : chaque fichier du manifeste existe et n'a pas changé ; tout .sql absent du manifeste a un
 *    horodatage (valeur numérique du préfixe) strictement supérieur au plus grand du manifeste ; tout .sql porte un nom du
 *    modèle ^\d{14}_[a-z0-9]+_[a-z0-9_]+\.sql$, sauf les douze anciens (liste figée).
 *  - figeesAvantGardes : la part de ces contrôles qui concerne les fichiers d'avant GARDES_DEPUIS (pour les six tests
 *    bornés : leurs fenêtres finissent avant 20261231 ; un fichier antidaté ou réécrit dans cette zone changerait ce qu'ils
 *    lisent sans qu'aucune garde générale le juge).
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ANCIENNES_MIGRATIONS, GARDES_DEPUIS, NOM_MIGRATION, empreinte } from './sql-fonctions';
import { MANIFESTE_MIGRATIONS } from './manifeste-migrations';

export const MIGRATIONS_DIR = join(process.cwd(), 'supabase', 'migrations');

/** Valeur numérique du préfixe d'une migration (null si le nom ne commence pas par des chiffres). */
export function version(file: string): bigint | null {
    const m = /^(\d+)/.exec(file);
    return m ? BigInt(m[1]) : null;
}
const GARDES_V = BigInt(`${GARDES_DEPUIS}000000`);

export type Lecture = { names: string[]; text: (f: string) => string };
export const lectureDossier = (dir: string): Lecture => ({
    names: readdirSync(dir).filter((f) => f.endsWith('.sql')).sort(),
    text: (f) => readFileSync(join(dir, f), 'utf8'),
});

/** Fautes du manifeste (vide = vert). */
export function manifesteFautes(l: Lecture, manifeste: Readonly<Record<string, string>> = MANIFESTE_MIGRATIONS): string[] {
    const problems: string[] = [];
    const present = new Set(l.names);
    for (const [f, sha] of Object.entries(manifeste)) {
        if (!present.has(f)) { problems.push(`${f} : migration du manifeste absente du dossier (une migration fusionnée ne disparaît jamais)`); continue; }
        const got = empreinte(l.text(f));
        if (got !== sha) problems.push(`${f} : migration fusionnée modifiée (empreinte ${got}, manifeste ${sha}) ; toute correction passe par une migration nouvelle`);
    }
    const max = Object.keys(manifeste).map(version).filter((v): v is bigint => v !== null).reduce((a, b) => (b > a ? b : a), BigInt(0));
    for (const f of l.names) {
        if (!NOM_MIGRATION.test(f) && !(ANCIENNES_MIGRATIONS as readonly string[]).includes(f)) {
            problems.push(`${f} : nom hors du modèle ^\\d{14}_[a-z0-9]+_[a-z0-9_]+\\.sql$ (seules les douze migrations d'origine 0001 à 0012 y échappent)`);
        }
        if (f in manifeste) continue;
        const v = version(f);
        if (v === null || v <= max) problems.push(`${f} : absente du manifeste et datée avant ou à la dernière migration fusionnée (${max}) : migration antidatée`);
    }
    return problems;
}

/** Fautes qui touchent les fichiers d'avant GARDES_DEPUIS : absents du manifeste, ou du manifeste et modifiés ou retirés. */
export function figeesAvantGardes(l: Lecture, manifeste: Readonly<Record<string, string>> = MANIFESTE_MIGRATIONS): string[] {
    const problems: string[] = [];
    const present = new Set(l.names);
    for (const [f, sha] of Object.entries(manifeste)) {
        const v = version(f);
        if (v === null || v >= GARDES_V) continue;
        if (!present.has(f)) problems.push(`${f} : migration fusionnée retirée`);
        else if (empreinte(l.text(f)) !== sha) problems.push(`${f} : migration fusionnée modifiée`);
    }
    for (const f of l.names) {
        const v = version(f);
        if (!(f in manifeste) && (v === null || v < GARDES_V)) problems.push(`${f} : migration absente du manifeste, datée avant ${GARDES_DEPUIS} (antidatée)`);
    }
    return problems;
}
