/**
 * Lot « Catégories » — photo du rond d'une catégorie : carré de 400 px (les ronds sont servis à 256 px au plus), cadré
 * automatiquement sur le sujet (stratégie « attention » de sharp), WebP à la meilleure qualité qui tient dans 40 Ko. Même
 * recette que les quatre photos d'origine (scripts/accueil-photo.mjs) ; aucune métadonnée recopiée. Module serveur.
 */
import sharp from 'sharp';
import { IMAGE_MAX_INPUT_PIXELS, storedImageName } from '@/lib/images/encode-image';
import { sniffImage } from '@/lib/images/sniff';
import { storagePathOf } from '@/lib/events/poster-storage';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const CATEGORY_PHOTO_SIDE = 400;
/** En dessous, la photo serait floue dans le rond d'un ordinateur (96 px, écran double). */
export const CATEGORY_PHOTO_MIN_SIDE = 256;
export const CATEGORY_PHOTO_MAX_BYTES = 40 * 1024;

const BUCKET = 'public-images';
const DATA_URL_PREFIX = 'data:image/webp;base64,';
const STORED_PATH = /^categories\/\d{13}_[0-9a-f]{8}\.webp$/;

/** Photo refusée, message à montrer tel quel. */
export class CategoryPhotoError extends Error {}

const UNREADABLE = 'Photo illisible : choisissez une autre image JPEG, PNG ou WebP.';

export async function encodeCategoryPhoto(input: Buffer): Promise<Buffer> {
    if (!sniffImage(input)) throw new CategoryPhotoError('Format non pris en charge : choisissez une image JPEG, PNG ou WebP.');
    let square: Buffer;
    try {
        const meta = await sharp(input, { limitInputPixels: IMAGE_MAX_INPUT_PIXELS }).metadata();
        const small = Math.min(meta.width ?? 0, meta.height ?? 0);
        if (small < CATEGORY_PHOTO_MIN_SIDE) {
            throw new CategoryPhotoError(`Photo trop petite : ${CATEGORY_PHOTO_MIN_SIDE} pixels de côté au moins, pour rester nette dans le rond.`);
        }
        const side = Math.min(CATEGORY_PHOTO_SIDE, small);
        square = await sharp(input, { limitInputPixels: IMAGE_MAX_INPUT_PIXELS })
            .rotate()
            .resize({ width: side, height: side, fit: 'cover', position: sharp.strategy.attention })
            .flatten({ background: '#FFFFFF' })
            .toColourspace('srgb')
            .png()
            .toBuffer();
    } catch (err) {
        if (err instanceof CategoryPhotoError) throw err;
        throw new CategoryPhotoError(UNREADABLE);
    }
    for (let quality = 90; quality >= 22; quality -= 4) {
        const webp = await sharp(square).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
        if (webp.length <= CATEGORY_PHOTO_MAX_BYTES) return webp;
    }
    throw new CategoryPhotoError('Photo trop chargée pour un petit rond : choisissez une image plus simple, avec un seul sujet.');
}

/** Photo préparée, rendue à l'écran pour l'aperçu exact (rien n'est encore stocké). */
export function categoryPhotoDataUrl(webp: Buffer): string {
    return DATA_URL_PREFIX + webp.toString('base64');
}

/**
 * Enregistre la photo renvoyée par l'écran (celle de l'aperçu) dans public-images/categories/ et rend son adresse publique. Le
 * contenu est contrôlé de nouveau : un fichier qui n'a pas la forme préparée (carré, WebP, 40 Ko) repasse par le traitement.
 */
export async function storeCategoryPhoto(dataUrl: string): Promise<string> {
    if (!dataUrl.startsWith(DATA_URL_PREFIX)) throw new CategoryPhotoError(UNREADABLE);
    const bytes = Buffer.from(dataUrl.slice(DATA_URL_PREFIX.length), 'base64');
    const meta = await sharp(bytes).metadata().catch(() => null);
    const prepared = meta !== null && meta.format === 'webp' && bytes.length <= CATEGORY_PHOTO_MAX_BYTES && meta.width === meta.height
        && (meta.width ?? 0) >= CATEGORY_PHOTO_MIN_SIDE && (meta.width ?? 0) <= CATEGORY_PHOTO_SIDE && !meta.exif && !meta.xmp && !meta.iptc;
    const path = `categories/${storedImageName()}`;
    const storage = getServiceRoleClient().storage.from(BUCKET);
    const { error } = await storage.upload(path, prepared ? bytes : await encodeCategoryPhoto(bytes), { contentType: 'image/webp', upsert: false });
    if (error) throw new Error(`dépôt de ${path} impossible : ${error.message}`);
    return storage.getPublicUrl(path).data.publicUrl;
}

/** Efface une photo remplacée, retirée, ou dont la catégorie n'a pas été enregistrée. Jamais bloquant : un échec est journalisé. */
export async function removeCategoryPhoto(url: string | null): Promise<void> {
    const path = storagePathOf(url);
    if (!path || !STORED_PATH.test(path)) return;
    try {
        const { error } = await getServiceRoleClient().storage.from(BUCKET).remove([path]);
        if (error) console.error(`[catégories] effacement de ${path} impossible : ${error.message}`);
    } catch (err) {
        console.error(`[catégories] effacement de ${path} impossible :`, err instanceof Error ? err.message : String(err));
    }
}
