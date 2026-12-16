/**
 * Lot « Mes billets rapide » (16/12) — commentaire « compilation en arrière-plan » (scripts/compile-hints.mjs), vérifié sur une
 * petite construction webpack (celui de Next) : en première ligne des morceaux du premier chargement et de ceux du client
 * Supabase, après la minification ; absent des morceaux à la demande ; code inchangé ; construction du navigateur seulement.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { COMPILE_HINT, CompileHintsPlugin } from '../../scripts/compile-hints.mjs';

const require = createRequire(path.join(process.cwd(), 'package.json'));

test('morceaux du premier chargement et client Supabase marqués une fois ; morceaux à la demande et code : inchangés', async () => {
    const bundle = require('next/dist/compiled/webpack/bundle5') as () => { webpack: (c: unknown, cb: (e: Error | null, s: { hasErrors: () => boolean; toString: () => string }) => void) => void };
    const { webpack } = bundle();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'compile-hints-'));
    const write = (f: string, s: string): void => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), s); };
    write('index.js', "globalThis.resultat = 41 + 1; import('./carte'); import('./session');");
    write('carte.js', 'export const carte = "carte";');
    write('session.js', "export { client } from '@supabase/faux';");
    write('node_modules/@supabase/faux/index.js', 'export const client = "client";');
    const build = (plugins: unknown[], out: string): Promise<void> => new Promise((resolve, reject) => {
        webpack({ mode: 'production', context: dir, entry: './index.js', output: { path: path.join(dir, out), chunkFilename: '[name].js' }, optimization: { chunkIds: 'named', minimize: false }, plugins }, (e, s) => {
            if (e) reject(e); else if (s.hasErrors()) reject(new Error(s.toString())); else resolve();
        });
    });
    try {
        await build([], 'sans');
        await build([new CompileHintsPlugin()], 'avec');
        const files = fs.readdirSync(path.join(dir, 'sans')).sort();
        assert.deepEqual(fs.readdirSync(path.join(dir, 'avec')).sort(), files, 'mêmes noms de fichiers');
        assert.equal(files.length, 3, files.join(', '));
        for (const f of files) {
            const [a, b] = ['sans', 'avec'].map((d) => fs.readFileSync(path.join(dir, d, f), 'utf8'));
            assert.equal(b, (f.startsWith('carte') ? '' : COMPILE_HINT) + a, f);
        }
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('next.config.mjs : construction du navigateur en production seulement ; posé après la minification', () => {
    const conf = fs.readFileSync('next.config.mjs', 'utf8').replace(/\r\n/g, '\n');
    assert.match(conf, /if \(!isServer && !dev\) \{\n\s+config\.plugins\.push\(new CompileHintsPlugin\(\)\);\n\s+\}/);
    assert.match(fs.readFileSync('scripts/compile-hints.mjs', 'utf8'), /PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE \+ 50/);
    assert.equal(COMPILE_HINT, '//# allFunctionsCalledOnLoad\n');
});
