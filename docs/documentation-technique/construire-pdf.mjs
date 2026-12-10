#!/usr/bin/env node
/**
 * Documentation technique d'Event Village, version 4.0 — fabrication du PDF.
 *
 * Usage, depuis la racine du dépôt (après `npm ci`, navigateur de Playwright installé : `npx playwright install chromium`) :
 *
 *     node docs/documentation-technique/construire-pdf.mjs
 *
 * Lit `style.css` et les fichiers `sources/*.html` (dans l'ordre des noms), numérote les chapitres et les sections,
 * dessine les schémas de séquence (`<pre class="sequence">`), construit le sommaire, puis imprime en A4 avec le Chromium
 * de Playwright (aucune dépendance nouvelle). Deux passes : la première relève la page de chaque titre dans le PDF
 * produit (destinations nommées), la seconde écrit ces numéros dans le sommaire.
 *
 * Sortie : `Event-Village-Documentation-Technique-v4.0.pdf`, à côté de ce fichier.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ici = path.dirname(fileURLToPath(import.meta.url));
const racine = path.resolve(ici, '..', '..');
const SORTIE = path.join(ici, 'Event-Village-Documentation-Technique-v4.0.pdf');

const enDataUri = (fichier, type) => `data:${type};base64,${fs.readFileSync(fichier).toString('base64')}`;
const LOGO = enDataUri(path.join(racine, 'public', 'branding', 'event-village-mark.svg'), 'image/svg+xml');
const POLICE = enDataUri(path.join(racine, 'app', 'fonts', 'plus-jakarta-sans-latin-wght-normal.woff2'), 'font/woff2');

const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const texteSeul = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/* ── Schémas de séquence ────────────────────────────────────────────────────────────────────────────────────────────
 * Bloc :  <pre class="sequence" data-titre="…">
 *           acteurs: Navigateur | Next.js | Supabase
 *           1>2 message           (flèche pleine de l'acteur 1 vers l'acteur 2)
 *           2->1 réponse          (flèche en tirets : réponse)
 *           note 2 texte          (remarque sur la ligne de vie de l'acteur 2)
 *           note 1-3 texte        (remarque à cheval sur les acteurs 1 à 3)
 *         </pre>
 * Rendu en SVG noir et blanc (lisible à l'impression monochrome), filet corail discret sur les têtes d'acteurs. */
function sequence(spec, titre) {
    const lignes = spec.split('\n').map((l) => l.trim()).filter(Boolean);
    const acteurs = lignes.shift().replace(/^acteurs:\s*/, '').split('|').map((a) => a.trim());
    const L = 680;
    const marge = 14;
    const pas = (L - 2 * marge) / acteurs.length;
    const x = (i) => marge + pas * (i - 0.5);
    const hTete = 34;
    let y = hTete + 22;
    const corps = [];
    for (const l of lignes) {
        let m;
        if ((m = l.match(/^note (\d+)(?:-(\d+))? (.+)$/))) {
            const a = Number(m[1]);
            const b = Number(m[2] ?? m[1]);
            const x1 = Math.min(x(a), x(b)) - pas / 2 + 8;
            const x2 = Math.max(x(a), x(b)) + pas / 2 - 8;
            const mots = m[3].split(' ');
            const lignesNote = [];
            let cur = '';
            const maxCar = Math.floor((x2 - x1 - 12) / 5.3);
            for (const w of mots) { if ((cur + ' ' + w).trim().length > maxCar) { lignesNote.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
            if (cur) lignesNote.push(cur);
            const h = 8 + lignesNote.length * 12;
            corps.push(`<rect x="${x1}" y="${y - 10}" width="${x2 - x1}" height="${h}" fill="#F1F1F1" stroke="#555" stroke-width="0.6" stroke-dasharray="2 2"/>`);
            lignesNote.forEach((t, i) => corps.push(`<text x="${(x1 + x2) / 2}" y="${y + 1 + i * 12}" text-anchor="middle" class="sq-note">${echapper(t)}</text>`));
            y += h + 10;
            continue;
        }
        m = l.match(/^(\d+)(->|>)(\d+) (.+)$/);
        if (!m) throw new Error(`Ligne de séquence illisible : « ${l} »`);
        const a = Number(m[1]);
        const b = Number(m[3]);
        const reponse = m[2] === '->';
        const txt = m[4];
        if (a === b) {
            corps.push(`<path d="M${x(a)} ${y - 4} h26 v14 h-24" fill="none" stroke="#111" stroke-width="1" marker-end="url(#fl)"/>`);
            corps.push(`<text x="${x(a) + 32}" y="${y + 6}" class="sq-msg">${echapper(txt)}</text>`);
            y += 32;
            continue;
        }
        const x1 = x(a);
        const x2 = x(b);
        corps.push(`<line x1="${x1}" y1="${y}" x2="${x2 + (x2 > x1 ? -2 : 2)}" y2="${y}" stroke="#111" stroke-width="1" ${reponse ? 'stroke-dasharray="5 3"' : ''} marker-end="url(#fl)"/>`);
        corps.push(`<text x="${(x1 + x2) / 2}" y="${y - 5}" text-anchor="middle" class="sq-msg">${echapper(txt)}</text>`);
        y += 26;
    }
    const H = y + 6;
    const tetes = acteurs.map((a, i) => {
        const c = x(i + 1);
        return `<rect x="${c - pas / 2 + 6}" y="2" width="${pas - 12}" height="${hTete - 6}" rx="4" fill="#fff" stroke="#111" stroke-width="1"/>`
            + `<line x1="${c - pas / 2 + 6}" y1="${hTete - 4}" x2="${c + pas / 2 - 6}" y2="${hTete - 4}" stroke="#F05A1A" stroke-width="2"/>`
            + `<text x="${c}" y="${hTete / 2 + 3}" text-anchor="middle" class="sq-acteur">${echapper(a)}</text>`
            + `<line x1="${c}" y1="${hTete}" x2="${c}" y2="${H}" stroke="#888" stroke-width="0.8" stroke-dasharray="3 3"/>`;
    }).join('');
    const svg = `<svg viewBox="0 0 ${L} ${H}" width="100%" role="img" aria-label="${echapper(titre)}" xmlns="http://www.w3.org/2000/svg">`
        + '<defs><marker id="fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#111"/></marker></defs>'
        + tetes + corps.join('') + '</svg>';
    return `<figure class="schema">${svg}<figcaption>${titre}</figcaption></figure>`;
}

/* ── Assemblage ─────────────────────────────────────────────────────────────────────────────────────────────────── */
const sources = fs.readdirSync(path.join(ici, 'sources')).filter((f) => f.endsWith('.html')).sort();
const debut = fs.readFileSync(path.join(ici, 'sources', sources[0]), 'utf8');
let chapitres = sources.slice(1).map((f) => fs.readFileSync(path.join(ici, 'sources', f), 'utf8')).join('\n');

chapitres = chapitres.replace(/<pre class="sequence" data-titre="([^"]+)">([\s\S]*?)<\/pre>/g, (_, titre, spec) => sequence(spec, titre));

const entrees = [];
let nChap = 0;
let nSec = 0;
chapitres = chapitres.replace(/<h([12])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, niv, attrs, contenu) => {
    const annexe = /data-annexe/.test(attrs);
    if (niv === '1') {
        nChap += 1;
        nSec = 0;
        const num = annexe ? '' : `${nChap}`;
        const id = `s${nChap}`;
        entrees.push({ niv: 1, id, num, titre: texteSeul(contenu) });
        return `<h1 id="${id}"${attrs}>${num ? `<span class="num">${num}</span>` : ''}${contenu}</h1>`;
    }
    nSec += 1;
    const num = `${nChap}.${nSec}`;
    const id = `s${nChap}-${nSec}`;
    entrees.push({ niv: 2, id, num, titre: texteSeul(contenu) });
    return `<h2 id="${id}"${attrs}><span class="num">${num}</span>${contenu}</h2>`;
});

function sommaire(pages) {
    const lignes = entrees.map((e) => {
        const p = pages ? String(pages[e.id] ?? '?') : '000';
        return `<li class="tdm-${e.niv}"><a href="#${e.id}"><span class="tdm-num">${e.num}</span><span class="tdm-titre">${echapper(e.titre)}</span><span class="tdm-points"></span><span class="tdm-page">${p}</span></a></li>`;
    }).join('\n');
    return `<section class="sommaire" id="sommaire"><h1 class="hors-numero">Sommaire</h1><ol>${lignes}</ol></section>`;
}

const css = fs.readFileSync(path.join(ici, 'style.css'), 'utf8').replaceAll('{{LOGO}}', LOGO).replaceAll('{{POLICE}}', POLICE);
const document = (pages) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Event Village — Documentation technique — version 4.0</title><style>${css}</style></head><body>`
    + debut.replaceAll('{{LOGO}}', LOGO) + sommaire(pages) + chapitres + '</body></html>';

/* ── Pages des titres : destinations nommées du PDF (catalogue /Dests → page de l'arbre /Pages) ─────────────────────── */
function pagesDesTitres(buf) {
    const s = buf.toString('latin1');
    const objets = new Map();
    for (const m of s.matchAll(/(\d+) 0 obj\s*([\s\S]*?)endobj/g)) objets.set(m[1], m[2]);
    const catalogue = objets.get(s.match(/\/Root (\d+) 0 R/)[1]);
    const ordre = [];
    const parcourir = (n) => {
        const o = objets.get(n);
        if (/\/Type \/Pages/.test(o)) for (const k of o.match(/\/Kids \[([^\]]*)\]/)[1].matchAll(/(\d+) 0 R/g)) parcourir(k[1]);
        else ordre.push(n);
    };
    parcourir(catalogue.match(/\/Pages (\d+) 0 R/)[1]);
    const dests = catalogue.match(/\/Dests (\d+) 0 R/);
    if (!dests) throw new Error('Le PDF ne contient aucune destination nommée : sommaire impossible.');
    const pages = {};
    for (const m of objets.get(dests[1]).matchAll(/\/([^\s/[]+)\s*\[(\d+) 0 R/g)) pages[m[1]] = ordre.indexOf(m[2]) + 1;
    return { total: ordre.length, pages };
}

const navigateur = await chromium.launch();
try {
    const page = await navigateur.newPage();
    const imprimer = async (pages) => {
        await page.setContent(document(pages), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        return page.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
    };
    let pages = null;
    let pdf;
    for (let passe = 1; passe <= 4; passe += 1) {
        pdf = await imprimer(pages);
        const lu = pagesDesTitres(pdf);
        const manquants = entrees.filter((e) => !lu.pages[e.id]).map((e) => e.id);
        if (manquants.length) throw new Error(`Titres sans page dans le PDF : ${manquants.join(', ')}`);
        const stable = pages && entrees.every((e) => pages[e.id] === lu.pages[e.id]);
        pages = lu.pages;
        console.log(`passe ${passe} : ${lu.total} pages`);
        if (stable) break;
    }
    fs.writeFileSync(SORTIE, pdf);
    console.log(`${path.relative(racine, SORTIE)} écrit (${entrees.filter((e) => e.niv === 1).length} chapitres, ${entrees.filter((e) => e.niv === 2).length} sections).`);
} finally {
    await navigateur.close();
}
