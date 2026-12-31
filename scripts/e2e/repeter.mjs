#!/usr/bin/env node
/**
 * Lot « tests intermittents » — répétitions d'un test de bout en bout : la preuve qu'un test réparé ne casse plus au hasard.
 *
 *   node scripts/e2e/repeter.mjs <nombre> <cible>
 *
 * <cible> : `lot12b.responsive` (e2e/lot12b.responsive.spec.ts, projet « responsive »), ou `captures:<écran>` (un écran des
 * captures, projets « mobile » et « desktop », deux thèmes).
 *
 * Ce ne sont PAS des relances (`retries` reste à 0) : chaque passage est un lancement entier de Playwright, neuf, et UN SEUL
 * passage rouge rend la commande rouge. Tous les passages tournent, même après un échec : on veut le nombre de rouges sur le
 * nombre de passages. Les états de connexion (.auth/) viennent de la phase « connexion », lancée une fois avant.
 *
 * CI : ligne « ci-repetitions: <nombre> <cible> <cible>… » du message du commit (job « repetitions », mode rapide seulement).
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { assertLocalServices, fail, loadE2eEnv, ROOT } from './env.mjs';

const TAG = 'repetitions';
const [nombre, cible] = process.argv.slice(2);
const total = Number(nombre);
if (!Number.isInteger(total) || total < 1 || total > 100) fail(TAG, `nombre de passages entre 1 et 100 attendu (reçu : ${nombre ?? 'rien'}).`);

let args;
const ecran = /^captures:([a-z0-9-]+)$/.exec(cible ?? '');
if (ecran) {
    args = ['--project=mobile', '--project=desktop', '--grep', ` ${ecran[1]} —`, '--workers=2'];
} else {
    const spec = `e2e/${cible}.spec.ts`;
    if (!/^[a-z0-9.-]+\.responsive$/.test(cible ?? '') || !fs.existsSync(path.join(ROOT, spec))) {
        fail(TAG, `cible inconnue : ${cible ?? 'rien'} (attendu : <spec>.responsive ou captures:<écran>).`);
    }
    args = [spec, '--project=responsive', '--workers=2'];
}

loadE2eEnv(TAG);
assertLocalServices(TAG);
const cli = createRequire(import.meta.url).resolve('@playwright/test/cli');
const nom = cible.replace(/[^a-z0-9]+/g, '-');
const passages = [];
for (let i = 1; i <= total; i += 1) {
    console.log(`\n═══════════════ répétition ${i}/${total} : ${cible} ═══════════════`);
    const debut = Date.now();
    const r = spawnSync(process.execPath, [cli, 'test', ...args, '--reporter=list'], {
        cwd: ROOT, stdio: 'inherit', env: { ...process.env, E2E_PHASE: `rep-${nom}-${i}` },
    });
    const secondes = Math.round((Date.now() - debut) / 1000);
    passages.push({ i, ok: r.status === 0, secondes });
    console.log(`[${TAG}] ${cible} passage ${i}/${total} : ${r.status === 0 ? 'VERT' : `ROUGE (code ${r.status ?? r.signal})`} en ${secondes} s`);
}
const rouges = passages.filter((p) => !p.ok);
console.log(`\n[${TAG}] BILAN ${cible} : ${total - rouges.length} vert(s) sur ${total}${rouges.length > 0 ? ` ; rouge(s) aux passages ${rouges.map((p) => p.i).join(', ')}` : ''}`);
process.exit(rouges.length === 0 ? 0 : 1);
