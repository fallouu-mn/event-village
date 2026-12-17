import { NextRequest, NextResponse } from 'next/server';
import { adminCreateCategory, adminListCategories } from '@/lib/events/event-categories.server';
import { removeCategoryPhoto, storeCategoryPhoto } from '@/lib/images/category-photo.server';
import { categoryFailure, CategorySchema, guardSuperadmin, guardWrite, NO_STORE, readBody } from './_shared';

export const dynamic = 'force-dynamic';

/** GET /api/admin/categories — lot « Catégories » : toutes les catégories, dans l'ordre, masquées comprises, avec leur nombre d'événements. */
export async function GET(req: NextRequest) {
    const guard = await guardSuperadmin(req);
    if (!guard.ok) return guard.response;
    try {
        return NextResponse.json({ categories: await adminListCategories(guard.actorId) }, { headers: NO_STORE });
    } catch (err) {
        return categoryFailure('GET /api/admin/categories', err, { message: 'Les catégories n’ont pas pu être chargées. Réessayez dans un instant.', code: 'CATEGORIES_UNAVAILABLE' });
    }
}

/**
 * POST /api/admin/categories — crée une catégorie visible, à la fin de la liste : `{ name, short_name, icon, color, photo }`
 * (photo : celle de l'aperçu, ou null). La photo est stockée d'abord, et effacée si la base refuse la catégorie.
 */
export async function POST(req: NextRequest) {
    const guard = await guardWrite(req);
    if (!guard.ok) return guard.response;
    let stored: string | null = null;
    try {
        const { photo, ...fields } = await readBody(req, CategorySchema);
        stored = photo === null || photo === 'inchangee' ? null : await storeCategoryPhoto(photo);
        const category = await adminCreateCategory(guard.who, { ...fields, photo_url: stored });
        return NextResponse.json({ ok: true, category }, { status: 201, headers: NO_STORE });
    } catch (err) {
        await removeCategoryPhoto(stored);
        return categoryFailure('POST /api/admin/categories', err, { message: 'La catégorie n’a pas pu être créée. Réessayez dans un instant.', code: 'CATEGORY_CREATE_FAILED' });
    }
}
