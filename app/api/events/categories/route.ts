import { NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { cachedCatalogEvents } from '@/lib/events/catalog-cache.server';
import { browsableCategories } from '@/lib/events/event-categories';
import { cachedEventCategories } from '@/lib/events/event-categories.server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/events/categories — lot « Catégories » : raccourcis de la recherche, `{ categories: [{ id, label }] }`, seulement les
 * catégories visibles qui ont un événement à venir (aucun ne mène à une page vide), dans l'ordre du super-administrateur.
 * Publique ; lectures sous cache de 60 s invalidé à chaque changement, réponse jamais gardée par le navigateur.
 */
export async function GET() {
    try {
        const [categories, catalog] = await Promise.all([cachedEventCategories(), cachedCatalogEvents()]);
        return NextResponse.json({ categories: browsableCategories(categories, catalog, Date.now()) }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        const response = apiFailure('GET /api/events/categories', err, { message: 'Catégories momentanément indisponibles.', code: 'CATEGORIES_UNAVAILABLE' });
        response.headers.set('Cache-Control', 'no-store');
        return response;
    }
}
