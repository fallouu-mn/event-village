import { NextRequest, NextResponse } from 'next/server';
import { PublicError } from '@/lib/api/public-error';
import { categoryPhotoDataUrl, encodeCategoryPhoto } from '@/lib/images/category-photo.server';
import { categoryFailure, guardSuperadmin, NO_STORE } from '../_shared';

export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

/**
 * POST /api/admin/categories/photo — prépare une photo pour l'aperçu : cadrée en carré sur le sujet, compressée à 40 Ko au plus,
 * rendue à l'écran (`{ photo: 'data:…' }`). Rien n'est stocké : la photo l'est avec la catégorie, à l'enregistrement.
 */
export async function POST(req: NextRequest) {
    const guard = await guardSuperadmin(req);
    if (!guard.ok) return guard.response;
    try {
        if (Number(req.headers.get('content-length') ?? 0) > MAX_FILE_SIZE_BYTES + 64 * 1024) throw new PublicError('Photo trop lourde : 5 Mo au plus.', 'FILE_TOO_LARGE', 413);
        const form = await req.formData().catch(() => null);
        const file = form?.get('file');
        if (!(file instanceof File)) throw new PublicError('Aucune photo reçue : choisissez-en une.', 'FILE_REQUIRED', 400);
        if (file.size > MAX_FILE_SIZE_BYTES) throw new PublicError('Photo trop lourde : 5 Mo au plus.', 'FILE_TOO_LARGE', 413);
        const webp = await encodeCategoryPhoto(Buffer.from(await file.arrayBuffer()));
        return NextResponse.json({ photo: categoryPhotoDataUrl(webp) }, { headers: NO_STORE });
    } catch (err) {
        return categoryFailure('POST /api/admin/categories/photo', err, { message: 'La photo n’a pas pu être préparée. Réessayez dans un instant.', code: 'PHOTO_FAILED' });
    }
}
