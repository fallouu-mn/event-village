import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { readEventCategories } from '@/lib/events/event-categories.server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/partner/event-categories — lot « Catégories » : types d'événement proposés par le formulaire, `{ categories: [{ id,
 * label }] }`, visibles seulement, dans l'ordre du super-administrateur. `?actuelle=<identifiant>` (édition) : le type déjà
 * enregistré reste proposé même masqué depuis. Lecture directe, sans cache : un type ajouté est proposé aussitôt.
 */
export async function GET(request: NextRequest) {
    const activeSession = await requireActiveSession(request);
    if (activeSession.response) return activeSession.response;
    if (!serverIsPartner(activeSession.user)) {
        return NextResponse.json({ error: 'Accès réservé aux organisateurs.', code: 'FORBIDDEN' }, { status: 403 });
    }
    try {
        const current = new URL(request.url).searchParams.get('actuelle');
        const categories = (await readEventCategories()).filter((c) => c.visible || c.id === current).map((c) => ({ id: c.id, label: c.name }));
        return NextResponse.json({ categories }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        const response = apiFailure('GET /api/partner/event-categories', err, { message: 'Types d’événement momentanément indisponibles.', code: 'CATEGORIES_UNAVAILABLE' });
        response.headers.set('Cache-Control', 'no-store');
        return response;
    }
}
