/**
 * Lot design 2c (idée A) — image de partage de l'accueil (WhatsApp, réseaux) : public/images/og-image.png, 1 200 × 630.
 * Même famille que l'accueil : une photo de public/accueil en plein cadre, le voile brun de la marque (dense à gauche,
 * sous le texte : blanc sur ≥ 90 % de #3B1A0C, contraste ≥ 12:1), le logo Bras levés, le nom et une phrase.
 *
 * À relancer quand la photo change (par exemple après la séance d'un photographe) :
 *     node --import tsx scripts/og-accueil.tsx [public/accueil/<photo>.jpg]
 * Rendu par next/og (satori, même moteur que les aperçus d'événements, polices de lib/og/fonts), puis PNG en palette
 * (sharp) : moins de 300 Ko, poids conseillé pour l'aperçu de WhatsApp. Le chemin reste /images/og-image.png (métadonnées
 * de app/layout.tsx, image générique des événements non publiés : lib/events/share-preview.server.ts).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import sharp from 'sharp';
import { ImageResponse } from 'next/og';

const W = 1200;
const H = 630;
const ROOT = process.cwd();
const PHOTO = process.argv[2] ?? 'public/accueil/porte-evenements.webp';
const OUT = 'public/images/og-image.png';
/** Voile de marque horizontal : brun #3B1A0C dense sous le texte, brun-orangé #9A3412 léger à droite. */
const VEIL = 'linear-gradient(90deg, rgba(59,26,12,0.95) 0%, rgba(59,26,12,0.9) 46%, rgba(154,52,18,0.4) 74%, rgba(154,52,18,0.1) 100%)';

async function main(): Promise<void> {
    const fonts = await Promise.all(([['SemiBold', 600], ['ExtraBold', 800]] as const).map(async ([file, weight]) => ({
        name: 'Plus Jakarta Sans',
        data: await fs.readFile(path.join(ROOT, 'lib/og/fonts', `PlusJakartaSans-${file}.ttf`)),
        weight,
        style: 'normal' as const,
    })));
    const logo = `data:image/svg+xml;base64,${(await fs.readFile(path.join(ROOT, 'public/branding/bras-leves-symbole.svg'))).toString('base64')}`;
    const photo = await sharp(path.join(ROOT, PHOTO)).resize({ width: W, height: H, fit: 'cover', position: 'attention' }).jpeg({ quality: 80 }).toBuffer();
    const h = React.createElement;

    const tree = h('div', { style: { display: 'flex', position: 'relative', width: W, height: H, fontFamily: 'Plus Jakarta Sans', color: '#ffffff' } },
        h('img', { src: `data:image/jpeg;base64,${photo.toString('base64')}`, width: W, height: H, style: { position: 'absolute', left: 0, top: 0 } }),
        h('div', { style: { display: 'flex', position: 'absolute', left: 0, top: 0, width: W, height: H, backgroundImage: VEIL } }),
        h('div', { style: { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640, height: H, padding: 60 } },
            h('div', { style: { display: 'flex', alignItems: 'center', gap: 18 } },
                h('img', { src: logo, width: 64, height: 58 }),
                h('div', { style: { display: 'flex', fontSize: 36, fontWeight: 800, letterSpacing: -0.5 } }, 'Event Village')),
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
                h('div', { style: { display: 'flex', fontSize: 62, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1.5 } }, 'Vos prochaines sorties au Sénégal'),
                h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 600, color: 'rgba(255,255,255,0.9)', lineHeight: 1.3 } },
                    'Concerts, festivals, soirées. Payez avec Wave ou Orange Money.')),
            h('div', { style: { display: 'flex' } },
                h('div', { style: { display: 'flex', backgroundColor: '#F05A1A', color: '#1A1A1A', fontSize: 30, fontWeight: 800, padding: '14px 30px', borderRadius: 999 } },
                    'Réservez vos billets'))));

    const png = Buffer.from(await new ImageResponse(tree, { width: W, height: H, fonts }).arrayBuffer());
    const small = await sharp(png).png({ palette: true, quality: 88, effort: 10, compressionLevel: 9 }).toBuffer();
    await fs.writeFile(path.join(ROOT, OUT), small);
    console.log(`[og-accueil] ${OUT} : ${W} × ${H}, ${Math.round(small.length / 1024)} Ko (photo : ${PHOTO})`);
}

main().catch((err) => {
    console.error('[og-accueil]', err instanceof Error ? err.message : String(err));
    process.exit(1);
});
