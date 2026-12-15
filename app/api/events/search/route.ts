import { NextRequest, NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { cachedCatalogEvents, PUBLIC_REVALIDATE_SECONDS } from '@/lib/events/catalog-cache.server';
import { readCatalogEvents } from '@/lib/events/catalog-read.server';
import { getFeatureFlags } from '@/lib/features/flags';
import { instantOrganisateurs, instantRestaurants, instantSalles, instantSearch, type InstantHallLite } from '@/lib/events/instant-search';
import { dishMatches } from '@/lib/orders/daily-dishes';
import { cachedDishSearch } from '@/lib/orders/daily-dishes.server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

function isMissingIncrementalCache(err: unknown): boolean {
    return err instanceof Error && err.message.includes('incrementalCache missing');
}

/**
 * Salles publiées pour la recherche instantanée (mêmes conditions que la fiche publique : active, validée,
 * partenaire VALIDE, prix du jour ≥ 1 F CFA), gardées 60 s comme le catalogue. Une panne ici ne prive pas la
 * recherche des événements : le groupe est simplement vide.
 */
const cachedHallsSearch = unstable_cache(async (): Promise<InstantHallLite[]> => {
    const { data, error } = await getServiceRoleClient()
        .from('halls')
        .select('id, name, city, address, partners!inner(status)')
        .eq('is_active', true)
        .eq('validation_status', 'VALIDEE')
        .eq('partners.status', 'VALIDE')
        .gte('price_per_day', 1)
        .limit(500);
    if (error) throw new Error(`salles illisibles : ${error.message}`);
    return (data ?? []).map((r) => ({ id: String(r.id), name: String(r.name), city: r.city ?? null, address: r.address ?? null }));
}, ['recherche-salles', 'v1'], { revalidate: PUBLIC_REVALIDATE_SECONDS });

/** Lecture facultative d'un groupe : une panne le vide, les autres groupes et les événements restent. */
async function groupe<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
    try {
        return await read();
    } catch (err) {
        console.error(`[recherche] ${label} indisponible :`, err instanceof Error ? err.message : String(err));
        return fallback;
    }
}

/**
 * GET /api/events/search?q=… — design 1d (point 9) : recherche instantanée sur le catalogue public en cache 60 s
 * (aucune lecture en base par frappe pour les événements), 8 résultats au plus, même règle que la recherche
 * d'Explorer. Lot design 2c : groupes Salles (service ouvert), Restaurants (service des tables ouvert, index des
 * plats de cachedDishSearch) et Organisateurs (catalogue déjà lu), posés à côté des événements. Publique, aucune
 * donnée personnelle : réponse gardée 30 s par le navigateur.
 */
export async function GET(req: NextRequest) {
    const q = new URL(req.url).searchParams.get('q');
    try {
        let events;
        try {
            events = await cachedCatalogEvents();
        } catch (err) {
            if (!isMissingIncrementalCache(err)) throw err;
            events = await readCatalogEvents();
        }
        const flags = await groupe('interrupteurs', getFeatureFlags, { halls: false, tables: false, orders: false });
        const salles = flags.halls ? instantSalles(await groupe('salles', cachedHallsSearch, []), q) : [];
        const restaurants = flags.tables
            ? instantRestaurants(dishMatches(
                (await groupe('plats', cachedDishSearch, { services: { orders: false, tables: false }, index: [] })).index,
                q ?? '',
                { orders: flags.orders, tables: flags.tables },
            ))
            : [];
        const organisateurs = instantOrganisateurs(events, q);
        return NextResponse.json({ ...instantSearch(events, q), salles, restaurants, organisateurs }, { headers: { 'Cache-Control': 'public, max-age=30' } });
    } catch (err) {
        console.error('[recherche] catalogue illisible :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'La recherche est momentanément indisponible.', code: 'SEARCH_UNAVAILABLE' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
}
