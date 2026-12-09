/**
 * Lot « Nettoyage et passation » (B) — le dossier de passation reste exact.
 *  - les sept documents existent (docs/passation/01 à 06, README.md à la racine) et le README les cite ;
 *  - la liste des variables de docs/passation/01-deploiement-serveur.md (§ 5) est IDENTIQUE aux variables de
 *    .env.example (une variable ajoutée d'un côté doit l'être de l'autre) ;
 *  - toute variable du schéma lib/env.ts, et toute variable lue par process.env dans app/, lib/, components/, hooks/,
 *    middleware.ts et instrumentation.ts, figure dans .env.example, sauf celles posées par Node, Next ou la CI ;
 *  - les variables retirées au lot (lues nulle part) ne reviennent pas.
 * Sans base.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const read = (p: string) => readFileSync(p, 'utf8');
const DOCS = ['01-deploiement-serveur.md', '02-base-de-production.md', '03-sms.md', '04-email-et-carte.md',
    '05-application-mobile.md', '06-exploitation.md'];

function exampleVars(): Set<string> {
    const out = new Set<string>();
    for (const line of read('.env.example').split(/\r?\n/)) {
        const m = /^#?\s?([A-Z][A-Z0-9_]{3,})=/.exec(line);
        if (m) out.add(m[1]);
    }
    return out;
}

function docVars(): Set<string> {
    const doc = read('docs/passation/01-deploiement-serveur.md');
    const start = doc.indexOf('## 5. Variables');
    const end = doc.indexOf('## 6.', start);
    assert.ok(start > 0 && end > start, 'section « 5. Variables » du document 01 introuvable');
    return new Set(Array.from(doc.slice(start, end).matchAll(/`([A-Z][A-Z0-9_]{3,})`/g), (m) => m[1]));
}

function walk(dir: string, out: string[] = []): string[] {
    for (const e of readdirSync(dir)) {
        const p = join(dir, e);
        if (statSync(p).isDirectory()) walk(p, out);
        else if (/\.(ts|tsx|mjs)$/.test(e)) out.push(p);
    }
    return out;
}

describe('Passation — documents et variables', () => {
    test('les six documents et le README existent ; le README cite chacun', () => {
        assert.ok(existsSync('README.md'), 'README.md absent à la racine');
        const readme = read('README.md');
        for (const d of DOCS) {
            assert.ok(existsSync(`docs/passation/${d}`), `docs/passation/${d} absent`);
            assert.ok(readme.includes(`docs/passation/${d}`), `README.md ne cite pas ${d}`);
        }
    });

    test('variables du document 01 = variables de .env.example', () => {
        const ex = exampleVars();
        const doc = docVars();
        assert.deepEqual([...ex].filter((v) => !doc.has(v)).sort(), [], 'dans .env.example, absentes du document 01');
        assert.deepEqual([...doc].filter((v) => !ex.has(v)).sort(), [], 'dans le document 01, absentes de .env.example');
    });

    test('toute variable du schéma et toute variable lue par le code figure dans .env.example', () => {
        const ex = exampleVars();
        const posees = new Set(['NODE_ENV', 'NEXT_PHASE', 'NEXT_RUNTIME', 'NEXT_PUBLIC_SESSION_COOKIE_SECURE',
            'EV_ESSAI_SIMULATION', 'EV_ANALYSE_POIDS', 'EV_VITRINE_DESIGN']);
        const lues = new Set<string>();
        for (const m of read('lib/env.ts').matchAll(/^\s+([A-Z][A-Z0-9_]+):/gm)) lues.add(m[1]);
        const files = [...['app', 'lib', 'components', 'hooks'].flatMap((d) => walk(d)), 'middleware.ts', 'instrumentation.ts'];
        for (const f of files) {
            for (const m of read(f).matchAll(/process\.env(?:\.|\[['"])([A-Z][A-Z0-9_]+)/g)) lues.add(m[1]);
        }
        const manquantes = [...lues].filter((v) => !ex.has(v) && !posees.has(v)).sort();
        assert.deepEqual(manquantes, [], 'variables lues par le code mais absentes de .env.example (et du document 01)');
    });

    test('variables lues nulle part, retirées au lot, absentes des exemples et du schéma', () => {
        for (const f of ['.env.example', '.env.test.example', 'lib/env.ts']) {
            assert.doesNotMatch(read(f), /PAYMENT_PROVIDER_NAME|SUPERADMIN_PHONE\b/, f);
        }
    });
});
