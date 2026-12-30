// Aperçus publics du tournage, légers, pour relire et recadrer sans télécharger les gros fichiers : quelques images par étape (780 px),
// les journaux (places des éléments), les constats d'échec. node video/ci/apercus.mjs <sortie>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
const sortie = process.argv[2], V = '.video';
fs.mkdirSync(path.join(sortie, 'images'), { recursive: true });
for (const d of ['journal', 'echecs']) if (fs.existsSync(path.join(V, d))) fs.cpSync(path.join(V, d), path.join(sortie, d), { recursive: true });
const etapes = fs.existsSync(`${V}/images`) ? fs.readdirSync(`${V}/images`) : [];
let total = 0, poids = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
    for (let e; (e = etapes.pop());) {
        const l = fs.readdirSync(`${V}/images/${e}`).sort(), n = l.length;
        const garder = new Set([0, n - 1, ...(n > 6 ? [Math.floor(n / 4), Math.floor(n / 2), Math.floor(3 * n / 4)] : [])]);
        fs.mkdirSync(path.join(sortie, 'images', e), { recursive: true });
        for (const [i, f] of l.entries()) { poids += fs.statSync(`${V}/images/${e}/${f}`).size; total++; if (garder.has(i)) await sharp(`${V}/images/${e}/${f}`).resize(780).webp({ quality: 78 }).toFile(path.join(sortie, 'images', e, `${path.parse(f).name}.webp`)); }
    }
}));
console.log(`${total} images filmées (${(poids / 1e6).toFixed(0)} Mo)`);
