// Planche contact : node video/montage/planche.mjs <dossier> <fichier.jpg> [colonnes] [filtre]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const sharp = createRequire(path.join(process.env.EV_NODE_MODULES ?? process.cwd(), 'package.json'))('sharp');
const [, , dossier, sortie, col = '4', filtre = ''] = process.argv, n = Number(col);
const f = fs.readdirSync(dossier).filter((x) => /\.jpg$/.test(x) && (!filtre || new RegExp(filtre).test(x))).sort();
const l = Math.floor(1900 / n), h = Math.round(l * 9 / 16);
const c = await Promise.all(f.map(async (x, i) => ({ input: await sharp(path.join(dossier, x)).resize(l - 6).composite([{ input: Buffer.from(`<svg width="120" height="22"><rect width="120" height="22" fill="#000a"/><text x="4" y="16" font-size="14" fill="#fff" font-family="sans-serif">${x.replace(/^(t|plan-)|\.jpg$/g, '')}</text></svg>`), left: 0, top: 0 }]).toBuffer(), left: (i % n) * l, top: Math.floor(i / n) * h })));
await sharp({ create: { width: l * n, height: h * Math.ceil(f.length / n), channels: 3, background: '#555' } }).composite(c).jpeg({ quality: 84 }).toFile(sortie);
