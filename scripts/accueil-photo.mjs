#!/usr/bin/env node
/**
 * Lot design 2c — étalonnage commun des photos de l'accueil (portes d'entrée, catégories, bandeau des organisateurs).
 *
 * Toutes les photos de l'accueil reçoivent le même traitement, pour avoir l'air prises par le même photographe :
 * redimensionnement (1 280 px de large au plus), recadrage facultatif, saturation un peu baissée, balance chaude
 * (rouges un peu montés, bleus baissés), contraste léger. Le voile de marque (brun-orangé) n'est PAS dans le fichier :
 * il est posé par la page (classe `ev-voile` d'app/globals.css), le même partout, plus dense en sombre.
 *
 * Remplacer une photo (photographe engagé plus tard) : garder le NOM du fichier, puis
 *   node scripts/accueil-photo.mjs <photo-source.jpg> <nom> [--haut|--bas]
 * où <nom> est l'un des noms de docs/design/credits-images.md (par exemple `porte-evenements`). Le fichier
 * public/accueil/<nom>.jpg est réécrit ; aucune ligne de code à changer. Next sert ensuite l'image en AVIF ou WebP, à la
 * taille de la carte (attribut `sizes`).
 * Toutes les photos sont recadrées au format 4:3 (même cadrage pour toute la famille, et aucun pixel envoyé pour rien :
 * Next sert l'image entière, la carte la recadre) ; `--haut` / `--bas` gardent le haut ou le bas de la photo, sinon la
 * partie la plus intéressante (visages, contraste) est choisie automatiquement.
 *
 * Aucune construction de l'application : ce script n'utilise que sharp (déjà dans les dépendances).
 */
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';

const NOMS = [
  'porte-evenements', 'porte-salles', 'porte-restaurants',
  'categorie-concert', 'categorie-festival', 'categorie-food', 'categorie-salle',
  'organisateurs',
];

const [source, nom, option] = process.argv.slice(2);
if (!source || !nom) {
  console.error('Usage : node scripts/accueil-photo.mjs <photo-source.jpg> <nom> [--haut|--bas]');
  console.error(`Noms : ${NOMS.join(', ')}`);
  process.exit(1);
}
if (!NOMS.includes(nom)) {
  console.error(`Nom inconnu « ${nom} ». Noms : ${NOMS.join(', ')}`);
  process.exit(1);
}

const LARGEUR = 1280;
const sortie = path.join(process.cwd(), 'public', 'accueil', `${nom}.jpg`);
fs.mkdirSync(path.dirname(sortie), { recursive: true });

let image = sharp(source).rotate();
const meta = await image.metadata();
const largeur = Math.min(LARGEUR, meta.width ?? LARGEUR);
const position = option === '--haut' ? 'north' : option === '--bas' ? 'south' : sharp.strategy.attention;
image = image.resize(largeur, Math.round((largeur * 3) / 4), { fit: 'cover', position });

await image
  // Même étalonnage pour toutes : un peu moins saturé, balance chaude, contraste léger
  .modulate({ saturation: 0.88, brightness: 0.98 })
  .recomb([
    [1.06, 0.02, 0],
    [0.01, 1.0, 0],
    [0, 0.02, 0.86],
  ])
  .linear(1.04, -4)
  // Léger adoucissement (rendu « cinéma » sous le voile) : moins de détails fins, image AVIF ≤ 40 Ko par carte
  .blur(1.1)
  .jpeg({ quality: 78, mozjpeg: true, progressive: true })
  .toFile(sortie);

const { size } = fs.statSync(sortie);
console.log(`[accueil-photo] ${path.relative(process.cwd(), sortie)} : ${largeur} px de large, ${(size / 1024).toFixed(0)} Ko (source)`);
