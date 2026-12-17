import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { adminReorderCategories } from '@/lib/events/event-categories.server';
import { categoryFailure, guardWrite, idField, NO_STORE, readBody } from '../_shared';

export const dynamic = 'force-dynamic';

const OrderSchema = z.object({ ids: z.array(idField).min(1, 'Ordre illisible.').max(30, 'Ordre illisible.') }).strict();

/** POST /api/admin/categories/ordre — nouvel ordre : `{ ids }`, toutes les catégories (sinon 409 ORDER_STALE : rechargez). */
export async function POST(req: NextRequest) {
    const guard = await guardWrite(req);
    if (!guard.ok) return guard.response;
    try {
        const { ids } = await readBody(req, OrderSchema);
        return NextResponse.json({ ok: true, ...(await adminReorderCategories(guard.who, ids)) }, { headers: NO_STORE });
    } catch (err) {
        return categoryFailure('POST /api/admin/categories/ordre', err, { message: 'L’ordre n’a pas pu être enregistré. Réessayez dans un instant.', code: 'CATEGORY_ORDER_FAILED' });
    }
}
