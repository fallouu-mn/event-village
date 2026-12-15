/**
 * Design 1d (point 5), décision de Fallou — image d'aperçu de partage d'un événement publié (1 200 × 630, JPEG
 * ≤ 300 Ko pour WhatsApp, qui réduit au-delà) : affiche entière à gauche,
 * à droite le logo Bras levés, le titre, la date et l'heure (Dakar), le lieu et le prix d'appel en orange.
 * Lot design 2c (idée A) : même famille que l'accueil — l'affiche, agrandie et floutée, couvre tout le fond sous le voile
 * brun de la marque (#3B1A0C), plus dense à droite où est le texte (blanc sur ≥ 88 % de brun : contraste ≥ 12:1) ;
 * sans affiche lisible, la couleur de l'affiche sous le même voile. Rendue par next/og (satori), polices Plus Jakarta Sans statiques (lib/og/fonts, licence OFL).
 * L'affiche n'est lue que dans le stockage public du projet (isProjectStorageImage), convertie en JPEG par sharp ; sans
 * affiche lisible, le logo prend sa place. Module serveur. La règle « événement publié seulement » est appliquée par la
 * route (app/api/events/[id]/apercu/route.ts) AVANT tout appel ici.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import sharp from 'sharp';
import { ImageResponse } from 'next/og';
import { isProjectStorageImage } from '@/lib/events/event-image';
import { posterColorOrFallback } from '@/lib/events/poster-color';
import { SHARE_PREVIEW_HEIGHT, SHARE_PREVIEW_WIDTH } from '@/lib/events/share-preview';
import { IMAGE_MAX_INPUT_PIXELS } from '@/lib/images/encode-image';

export interface SharePreviewData {
    title: string;
    /** « Samedi 21 novembre 2026 · 20:00 ». */
    when: string;
    /** « Grand Théâtre · Dakar ». */
    place: string;
    /** « Dès 5 000 F CFA », null : rien. */
    price: string | null;
    posterUrl: string | null;
    posterColor: string | null;
}

const POSTER_W = 440;
/** Voile de marque de l'aperçu : brun #3B1A0C, 55 % derrière l'affiche, 88 % puis 95 % sous le texte. */
const VEIL = 'linear-gradient(90deg, rgba(59,26,12,0.55) 0%, rgba(59,26,12,0.88) 44%, rgba(59,26,12,0.95) 100%)';
const POSTER_H = 550;
const POSTER_FETCH_TIMEOUT_MS = 5000;
/** Colonne du texte : 1 200 - 2 × 40 (marges) - 440 (affiche) - 48 (écart). */
const TEXT_W = SHARE_PREVIEW_WIDTH - 80 - POSTER_W - 48;

type Font = { name: string; data: Buffer; weight: 600 | 700 | 800; style: 'normal' };
let fontsPromise: Promise<Font[]> | null = null;
let logoPromise: Promise<string> | null = null;

function loadFonts(): Promise<Font[]> {
    fontsPromise ??= Promise.all(([['SemiBold', 600], ['Bold', 700], ['ExtraBold', 800]] as const).map(async ([file, weight]) => ({
        name: 'Plus Jakarta Sans',
        data: await fs.readFile(path.join(process.cwd(), 'lib/og/fonts', `PlusJakartaSans-${file}.ttf`)),
        weight,
        style: 'normal' as const,
    })));
    return fontsPromise;
}

function loadLogo(): Promise<string> {
    logoPromise ??= fs.readFile(path.join(process.cwd(), 'public/branding/bras-leves-symbole.svg'))
        .then((svg) => `data:image/svg+xml;base64,${svg.toString('base64')}`);
    return logoPromise;
}

/** Affiche du stockage du projet en JPEG (data:), réduite pour tenir dans 440 × 550 en gardant sa forme ; null sinon. */
interface PosterImage { src: string; width: number; height: number; backdrop: string }
async function posterData(url: string | null, background: string): Promise<PosterImage | null> {
    if (!isProjectStorageImage(url)) return null;
    try {
        const res = await fetch(url, { signal: AbortSignal.timeout(POSTER_FETCH_TIMEOUT_MS), cache: 'no-store' });
        if (!res.ok) {
            console.warn(`[aperçu] affiche illisible (${res.status}) : ${url}`);
            return null;
        }
        const input = Buffer.from(await res.arrayBuffer());
        const jpeg = await sharp(input, { limitInputPixels: IMAGE_MAX_INPUT_PIXELS })
            .rotate()
            .resize({ width: POSTER_W, height: POSTER_H, fit: 'inside' })
            .flatten({ background })
            .jpeg({ quality: 82 })
            .toBuffer({ resolveWithObject: true });
        // Lot design 2c : fond = l'affiche couvrant 1 200 × 630, floutée (aucun détail ne gêne le texte), JPEG léger
        const back = await sharp(input, { limitInputPixels: IMAGE_MAX_INPUT_PIXELS })
            .rotate()
            .resize({ width: SHARE_PREVIEW_WIDTH / 2, height: SHARE_PREVIEW_HEIGHT / 2, fit: 'cover' })
            .flatten({ background })
            .blur(14)
            .jpeg({ quality: 70 })
            .toBuffer();
        return {
            src: `data:image/jpeg;base64,${jpeg.data.toString('base64')}`,
            width: jpeg.info.width,
            height: jpeg.info.height,
            backdrop: `data:image/jpeg;base64,${back.toString('base64')}`,
        };
    } catch (err) {
        console.warn(`[aperçu] affiche non chargée : ${url} :`, err instanceof Error ? err.message : String(err));
        return null;
    }
}

function titleSize(title: string): number {
    if (title.length > 70) return 44;
    if (title.length > 40) return 52;
    return 62;
}

/** Titre coupé proprement (trois lignes au plus à l'écran : 110 caractères au plus). */
function shortTitle(title: string): string {
    const clean = title.replace(/\s+/g, ' ').trim();
    if (clean.length <= 110) return clean;
    return `${clean.slice(0, 107).replace(/\s+\S*$/, '')}…`;
}

/** JPEG de l'aperçu (1 200 × 630, ≤ 300 Ko : WhatsApp accepte sans réduire jusqu'à ce seuil). */
export async function renderSharePreview(data: SharePreviewData): Promise<Buffer> {
    const color = posterColorOrFallback(data.posterColor);
    const [fonts, logo, poster] = await Promise.all([loadFonts(), loadLogo(), posterData(data.posterUrl, color)]);
    const title = shortTitle(data.title);
    const h = React.createElement;

    const tree = h('div', {
        style: {
            display: 'flex', position: 'relative', width: '100%', height: '100%', backgroundColor: color, color: '#ffffff',
            fontFamily: 'Plus Jakarta Sans', padding: 40, gap: 48, alignItems: 'center',
        },
    },
    // Lot design 2c : fond d'affiche floutée, puis voile brun de la marque (plus dense sous le texte)
    poster ? h('img', { src: poster.backdrop, width: SHARE_PREVIEW_WIDTH, height: SHARE_PREVIEW_HEIGHT, style: { position: 'absolute', left: 0, top: 0 } }) : null,
    h('div', { style: { display: 'flex', position: 'absolute', left: 0, top: 0, width: SHARE_PREVIEW_WIDTH, height: SHARE_PREVIEW_HEIGHT, backgroundImage: VEIL } }),
    // Colonne de l'affiche de taille fixe ; le cadre prend la forme de l'affiche (paysage ou portrait), centré
    h('div', { style: { display: 'flex', width: POSTER_W, height: POSTER_H, flexShrink: 0, alignItems: 'center', justifyContent: 'center' } },
        h('div', {
            style: {
                display: 'flex', width: poster ? poster.width : POSTER_W, height: poster ? poster.height : POSTER_H, borderRadius: 24,
                overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.18)',
                boxShadow: '0 24px 48px rgba(0,0,0,0.35)',
            },
        }, poster
            ? h('img', { src: poster.src, width: poster.width, height: poster.height })
            : h('img', { src: logo, width: 220, height: 200 }))),
    h('div', { style: { display: 'flex', flexDirection: 'column', width: TEXT_W, height: POSTER_H, justifyContent: 'space-between' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 16 } },
            h('img', { src: logo, width: 56, height: 51 }),
            h('div', { style: { display: 'flex', fontSize: 30, fontWeight: 800, letterSpacing: -0.5 } }, 'Event Village')),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 18 } },
            h('div', { style: { display: 'flex', width: TEXT_W, fontSize: titleSize(title), fontWeight: 800, lineHeight: 1.1, letterSpacing: -1 } }, title),
            h('div', { style: { display: 'flex', fontSize: 30, fontWeight: 700 } }, data.when),
            data.place ? h('div', { style: { display: 'flex', fontSize: 26, fontWeight: 600, color: 'rgba(255,255,255,0.88)' } }, data.place) : null),
        h('div', { style: { display: 'flex', alignItems: 'center' } },
            data.price
                ? h('div', {
                    style: {
                        display: 'flex', backgroundColor: '#F05A1A', color: '#1A1A1A', fontSize: 32, fontWeight: 800,
                        padding: '14px 28px', borderRadius: 999,
                    },
                }, data.price)
                : h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700 } }, 'Billets sur Event Village'))));

    const res = new ImageResponse(tree, { width: SHARE_PREVIEW_WIDTH, height: SHARE_PREVIEW_HEIGHT, fonts });
    const png = Buffer.from(await res.arrayBuffer());
    // WhatsApp réduit les aperçus de plus de 300 Ko : le PNG de satori (photo floutée comprise) dépassait ce seuil
    // (437 Ko mesurés). Conversion en JPEG aux mêmes dimensions, qualité dégressive jusqu'à tenir le seuil.
    let jpeg = await sharp(png).jpeg({ quality: 82 }).toBuffer();
    for (const quality of [70, 58, 46] as const) {
        if (jpeg.length <= 300 * 1024) break;
        jpeg = await sharp(png).jpeg({ quality }).toBuffer();
    }
    return jpeg;
}
