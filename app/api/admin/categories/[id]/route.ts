import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { PublicError } from '@/lib/api/public-error';
import { adminDeleteCategory, adminListCategories, adminSetCategoryVisible, adminUpdateCategory } from '@/lib/events/event-categories.server';
import { removeCategoryPhoto, storeCategoryPhoto } from '@/lib/images/category-photo.server';
import { categoryFailure, CategorySchema, guardWrite, NO_STORE, readBody, routeId } from '../_shared';

export const dynamic = 'force-dynamic';

type Context = { params: Promise<{ id: string }> };

const PatchSchema = z.union([z.object({ visible: z.boolean() }).strict(), CategorySchema]);

/**
 * PATCH /api/admin/categories/[id] — `{ visible }` : masque ou réaffiche ; `{ name, short_name, icon, color, photo }` : modifie
 * (photo « inchangee » : l'actuelle est gardée). L'identifiant ne change jamais. L'ancienne photo est effacée une fois la
 * nouvelle enregistrée ; la nouvelle l'est si la base refuse.
 */
export async function PATCH(req: NextRequest, { params }: Context) {
    const guard = await guardWrite(req);
    if (!guard.ok) return guard.response;
    let stored: string | null = null;
    try {
        const id = await routeId(params);
        const body = await readBody(req, PatchSchema);
        if ('visible' in body) {
            return NextResponse.json({ ok: true, category: await adminSetCategoryVisible(guard.who, id, body.visible) }, { headers: NO_STORE });
        }
        const { photo, ...fields } = body;
        const current = (await adminListCategories(guard.who.actorId)).find((c) => c.id === id);
        if (!current) throw new PublicError('Cette catégorie n’existe plus : rechargez la page.', 'NOT_FOUND', 404);
        if (photo !== null && photo !== 'inchangee') stored = await storeCategoryPhoto(photo);
        const category = await adminUpdateCategory(guard.who, id, { ...fields, photo_url: photo === 'inchangee' ? current.photoUrl : stored });
        stored = null;
        if (current.photoUrl !== category.photoUrl) await removeCategoryPhoto(current.photoUrl);
        return NextResponse.json({ ok: true, category }, { headers: NO_STORE });
    } catch (err) {
        await removeCategoryPhoto(stored);
        return categoryFailure('PATCH /api/admin/categories/[id]', err, { message: 'La catégorie n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'CATEGORY_UPDATE_FAILED' });
    }
}

/** DELETE /api/admin/categories/[id] — supprime une catégorie jamais utilisée ; utilisée : 409 CATEGORY_USED (la masquer). */
export async function DELETE(req: NextRequest, { params }: Context) {
    const guard = await guardWrite(req);
    if (!guard.ok) return guard.response;
    try {
        const { photoUrl } = await adminDeleteCategory(guard.who, await routeId(params));
        await removeCategoryPhoto(photoUrl);
        return NextResponse.json({ ok: true }, { headers: NO_STORE });
    } catch (err) {
        return categoryFailure('DELETE /api/admin/categories/[id]', err, { message: 'La catégorie n’a pas pu être supprimée. Réessayez dans un instant.', code: 'CATEGORY_DELETE_FAILED' });
    }
}
