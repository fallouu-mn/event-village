#!/usr/bin/env node
/**
 * Contre-vérification du lot « poids 2 » — fuite de code serveur dans les morceaux du navigateur (point 6 de la consigne).
 * Job « perf » de la CI (construction avec EV_ANALYSE_POIDS=1), après le build. Lecture seule ; n'imprime JAMAIS une valeur
 * secrète, seulement le NOM de la variable trouvée et le fichier.
 *
 *  1. Relevé des modules (.verify/poids-modules.tsv) : aucun module serveur dans un morceau du navigateur (`*.server.ts`,
 *     `server-only`, lib/supabase/server|admin|service, lib/integrations, lib/auth/session.ts, adaptateurs SMS / email /
 *     paiement, app/api) ; le morceau ui-base (groupe evCommun) est listé en entier.
 *  2. Octets des fichiers .next/static/**.js : noms des variables secrètes (hors NEXT_PUBLIC_*) et VALEURS des secrets du
 *     run (.env.e2e, .env.test : valeurs de 12 caractères ou plus des variables hors NEXT_PUBLIC_*).
 * Code de sortie : 1 si une fuite est trouvée, 0 sinon, 2 si un fichier attendu manque.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TAG = '[CV-POIDS2][morceaux]';
const tsv = path.join(ROOT, '.verify/poids-modules.tsv');
const staticDir = path.join(ROOT, '.next/static');
if (!fs.existsSync(tsv) || !fs.existsSync(staticDir)) {
    console.log(`${TAG} fichier absent : ${fs.existsSync(tsv) ? '' : tsv} ${fs.existsSync(staticDir) ? '' : staticDir}`);
    process.exit(2);
}

const SERVER_MODULE = [
    /\.server\.(?:ts|tsx|js|mjs)$/,
    /node_modules\/server-only\//,
    /\/lib\/supabase\/(?:server|admin|service[-_a-z]*)\.ts$/,
    /\/lib\/integrations\//,
    /\/lib\/auth\/session\.ts$/,
    /\/lib\/(?:sms|email|mailer|payments?\/provider|push\/send)[^/]*\.ts$/,
    /\/app\/api\//,
    /node_modules\/(?:resend|web-push|nodemailer|pg|postgres)\//,
];

let fuites = 0;
const lignes = fs.readFileSync(tsv, 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t'));
console.log(`${TAG} relevé : ${lignes.length} lignes (morceau, fichiers, module, octets)`);
const serveur = lignes.filter(([, , mod]) => SERVER_MODULE.some((re) => re.test(String(mod).replace(/\\/g, '/'))));
console.log(`${TAG} 1. modules serveur dans un morceau du navigateur : ${serveur.length}`);
for (const [id, files, mod] of serveur) console.log(`${TAG}    FUITE ${mod} (morceau ${id} : ${files})`);
fuites += serveur.length;

const uiBase = lignes.filter(([, files]) => /(?:^|,|\/)ui-base[.-]/.test(files));
const uiFiles = [...new Set(uiBase.map(([, f]) => f))];
console.log(`${TAG} 1. ui-base : ${uiBase.length} module(s) dans ${uiFiles.join(' ; ') || 'aucun fichier'}`);
for (const [, , mod, taille] of uiBase) console.log(`${TAG}    ui-base ${mod} ${taille}`);
const libsUi = uiBase.filter(([, , mod]) => /\/(?:lib|app)\//.test(String(mod).replace(/\\/g, '/')));
console.log(`${TAG} 1. ui-base : ${libsUi.length} module(s) de lib/ ou app/ (à relire : aucun ne doit lire une variable secrète)`);

// 2. Octets des morceaux
const files = [];
const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) walk(f);
        else if (e.name.endsWith('.js')) files.push(f);
    }
};
walk(staticDir);
const noms = new Set();
for (const ex of ['.env.example', '.env.test.example']) {
    const p = path.join(ROOT, ex);
    if (!fs.existsSync(p)) continue;
    for (const m of fs.readFileSync(p, 'utf8').matchAll(/^\s*#?\s*([A-Z][A-Z0-9_]{3,})\s*=/gm)) if (!m[1].startsWith('NEXT_PUBLIC_')) noms.add(m[1]);
}
const valeurs = new Map();
for (const envFile of ['.env.e2e', '.env.test']) {
    const p = path.join(ROOT, envFile);
    if (!fs.existsSync(p)) continue;
    for (const m of fs.readFileSync(p, 'utf8').matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*"?([^"\n]*)"?\s*$/gm)) {
        const [, k, v] = m;
        noms.add(k);
        if (!k.startsWith('NEXT_PUBLIC_') && v.trim().length >= 12 && !/^https?:\/\/(?:127\.0\.0\.1|localhost)/.test(v.trim())) valeurs.set(`${envFile}:${k}`, v.trim());
    }
}
for (const k of [...noms]) if (k.startsWith('NEXT_PUBLIC_') || /^(NODE_ENV|NEXT_PHASE|LOCALE)$/.test(k)) noms.delete(k);
console.log(`${TAG} 2. ${files.length} fichier(s) .js ; ${noms.size} nom(s) de variable serveur ; ${valeurs.size} valeur(s) secrète(s) du run cherchée(s)`);
const nomsTrouves = [];
const valeursTrouvees = [];
for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    const rel = path.relative(ROOT, f).replace(/\\/g, '/');
    for (const k of noms) if (new RegExp(`\\b${k}\\b`).test(src)) nomsTrouves.push(`${k} dans ${rel}`);
    for (const [k, v] of valeurs) if (src.includes(v)) valeursTrouvees.push(`${k} dans ${rel}`);
}
console.log(`${TAG} 2. noms de variables serveur trouvés : ${nomsTrouves.length}`);
for (const l of nomsTrouves) console.log(`${TAG}    NOM ${l}`);
console.log(`${TAG} 2. valeurs secrètes du run trouvées : ${valeursTrouvees.length}`);
for (const l of valeursTrouvees) console.log(`${TAG}    FUITE valeur de ${l}`);
fuites += valeursTrouvees.length;
console.log(`${TAG} verdict : ${fuites === 0 ? 'AUCUNE FUITE' : `${fuites} FUITE(S)`}${nomsTrouves.length ? ` (noms seuls à relire : ${nomsTrouves.length})` : ''}`);
process.exit(fuites === 0 ? 0 : 1);
