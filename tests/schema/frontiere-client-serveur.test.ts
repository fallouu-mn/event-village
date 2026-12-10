/**
 * Frontière client / serveur — un composant serveur qui importe une VALEUR (constante, fonction) d'un fichier
 * « use client » reçoit à la place une fonction d'erreur (« Attempted to call X() from the server »). Défaut trouvé sur
 * l'accueil : EventCard prenait ainsi les noms de ses attributs, jamais écrits dans la page. Règle : un fichier sans
 * « use client » n'importe d'un fichier « use client » que des composants (nom en PascalCase) ou des types. Une valeur
 * partagée va dans un fichier sans « use client ».
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/** Fichiers sans « use client » rendus seulement par un composant client (jamais par le serveur) : « fichier → nom ». */
const CLIENT_SEULEMENT = new Set([
    'components/orders/client/menu/MenuHeader.tsx → todayHours', // importé par MenuView.tsx (« use client ») seul
]);

const files: string[] = [];
const walk = (dir: string): void => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = `${dir}/${e.name}`;
        if (e.isDirectory()) walk(p);
        else if (/\.tsx?$/.test(e.name)) files.push(p);
    }
};
for (const d of ['app', 'components', 'lib', 'hooks']) if (fs.existsSync(d)) walk(d);

const read = (f: string): string => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const isClient = (f: string): boolean => /^(?:\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*['"]use client['"]/.test(read(f));
const resolve = (from: string, spec: string): string | null => {
    const base = spec.startsWith('@/') ? spec.slice(2) : spec.startsWith('.') ? path.posix.join(path.posix.dirname(from), spec) : null;
    if (!base) return null;
    return ['.ts', '.tsx', '/index.ts', '/index.tsx'].map((x) => base + x).find((x) => fs.existsSync(x)) ?? null;
};
const isComponent = (name: string): boolean => /^[A-Z][A-Za-z0-9]*$/.test(name) && /[a-z]/.test(name);

/** Noms de valeurs importés (ou réexportés) : le nom d'origine, l'alias pour un « default as X », « * » pour un module. */
function names(clause: string): string[] {
    const out: string[] = [];
    if (/\*/.test(clause)) out.push('*');
    const braces = clause.match(/\{([\s\S]*)\}/);
    const def = clause.replace(/\{[\s\S]*\}/, '').replace(/\*\s*(?:as\s+\w+)?/, '').replace(/,/g, '').trim();
    if (def) out.push(def);
    for (const raw of (braces?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
        if (raw.startsWith('type ')) continue;
        const [name, alias] = raw.split(/\s+as\s+/);
        out.push(name === 'default' && alias ? alias : name);
    }
    return out;
}

describe('frontière client / serveur', () => {
    test('aucune valeur d\'un fichier « use client » importée par un fichier sans « use client »', () => {
        const found: string[] = [];
        for (const f of files) {
            if (isClient(f)) continue;
            for (const m of read(f).matchAll(/^(?:import|export)\s+(?!type\b)([^;'"]+?)\s+from\s+['"]([^'"]+)['"]/gm)) {
                const target = resolve(f, m[2]);
                if (!target || !isClient(target)) continue;
                for (const n of names(m[1])) if (!isComponent(n)) found.push(`${f} → ${n}`);
            }
        }
        assert.deepEqual(found.filter((x) => !CLIENT_SEULEMENT.has(x)), []);
        for (const x of CLIENT_SEULEMENT) assert.ok(found.includes(x), `exception devenue inutile : ${x}`);
    });

    test('carte d\'événement : attributs tirés du fichier commun, sans « use client »', () => {
        assert.equal(isClient('components/events/card-attrs.ts'), false);
        for (const f of ['EventCard.tsx', 'CardLink.tsx', 'CardLiveBadge.tsx']) {
            assert.match(read(`components/events/${f}`), /from '\.\/card-attrs';/, f);
        }
    });
});
