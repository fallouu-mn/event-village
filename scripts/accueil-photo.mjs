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
 * Accueil v3 (photos générées par IA, fournies par Fallou) : noms `.webp` ci-dessous, déjà cadrées et étalonnées à la source.
 * Le script ne fait que les recadrer au format de leur place et les enregistrer en WebP, sans jamais les agrandir :
 *   node scripts/accueil-photo.mjs <photo-source> <nom> --zone=<gauche>,<haut>,<largeur>
 * (zone de la photo à garder ; la hauteur vient du format). `-mobile` : version du téléphone (moins de 640 px de large).
 *
 * Aucune construction de l'application : ce script n'utilise que sharp (déjà dans les dépendances).
 */
import path from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';

const NOMS = [
  'organisateurs',
];

/** Photos en WebP : format (largeur / hauteur) et poids au plus, en Ko. */
const WEBP = {
  'categorie-concert': { format: 1, max: 40 }, 'categorie-festival': { format: 1, max: 40 },
  'categorie-food': { format: 1, max: 40 }, 'categorie-salle': { format: 1, max: 40 },
  'porte-evenements': { format: 16 / 9, max: 250 }, 'porte-evenements-mobile': { format: 4 / 5, max: 200 },
  'porte-salles': { format: 16 / 9, max: 250 }, 'porte-salles-mobile': { format: 16 / 9, max: 120 },
  'porte-restaurants': { format: 16 / 9, max: 250 }, 'porte-restaurants-mobile': { format: 16 / 9, max: 120 },
};

const [source, nom, option] = process.argv.slice(2);
if (!source || !nom) {
  console.error('Usage : node scripts/accueil-photo.mjs <photo-source.jpg> <nom> [--haut|--bas]');
  console.error(`Noms : ${[...NOMS, ...Object.keys(WEBP)].join(', ')}`);
  process.exit(1);
}
if (!NOMS.includes(nom) && !WEBP[nom]) {
  console.error(`Nom inconnu « ${nom} ». Noms : ${[...NOMS, ...Object.keys(WEBP)].join(', ')}`);
  process.exit(1);
}

if (WEBP[nom]) {
  const { format, max } = WEBP[nom];
  const zone = /^--zone=(\d+),(\d+),(\d+)$/.exec(option ?? '');
  if (!zone) {
    console.error(`« ${nom} » : zone attendue, --zone=<gauche>,<haut>,<largeur>`);
    process.exit(1);
  }
  const [left, top, width] = zone.slice(1).map(Number);
  const photo = await sharp(source).rotate().extract({ left, top, width, height: Math.round(width / format) })
    // Ronds : servis à 256 px au plus, 400 px suffisent
    .resize({ width: format === 1 ? 400 : 2400, withoutEnlargement: true }).toBuffer();
  const fichier = path.join(process.cwd(), 'public', 'accueil', `${nom}.webp`);
  // Meilleure qualité qui tient dans le poids
  for (let quality = 90; ; quality -= 4) {
    const webp = await sharp(photo).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
    if (webp.length <= max * 1024 || quality <= 50) {
      if (webp.length > max * 1024) throw new Error(`${nom} : ${Math.round(webp.length / 1024)} Ko, plus de ${max} Ko`);
      fs.writeFileSync(fichier, webp);
      console.log(`[accueil-photo] public/accueil/${nom}.webp : zone de ${width} px de large, ${Math.round(webp.length / 1024)} Ko (qualité ${quality})`);
      break;
    }
  }
  process.exit(0);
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
