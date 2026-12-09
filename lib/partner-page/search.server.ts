import { getServiceRoleClient } from '@/lib/supabase/server';
import { invalidationSafeCache } from '@/lib/cache/invalidation-safe-cache.server';
import { PARTNER_ACTIVITY_LABELS } from '@/lib/partner/activity-labels';

/**
 * Lot 13e (B.5) — recherche « Prestataires » d'Explorer (nom, activité, ville), par public.partner_public_search : fiches
 * validées seulement, champs publics seulement (nom, logo, ville, quartier, activités, note). Résultat mis en cache 60 s,
 * invalidé avec les pages publiques. Une panne lève une erreur (page d'erreur), jamais une liste vide présentée comme vraie.
 */
export interface PartnerSearchItem {
    slug: string;
    name: string;
    logoUrl: string | null;
    city: string | null;
    neighborhood: string | null;
    activities: string[];
    reviewsCount: number;
    rating: number | null;
}

export interface PartnerSearchFilters { q: string; activity: string; city: string; page: number }

export const PARTNER_SEARCH_PAGE_SIZE = 24;

const first = (v: string | string[] | undefined): string => (Array.isArray(v) ? v[0] ?? '' : v ?? '');

/** Filtres lus dans l'adresse (?q=&activite=&ville=&page=), bornés. */
export function parsePartnerSearch(params: Record<string, string | string[] | undefined>): PartnerSearchFilters {
    const activity = first(params.activite).toUpperCase();
    const page = Number.parseInt(first(params.page), 10);
    return {
        q: first(params.q).trim().slice(0, 80),
        activity: Object.prototype.hasOwnProperty.call(PARTNER_ACTIVITY_LABELS, activity) ? activity : '',
        city: first(params.ville).trim().slice(0, 60),
        page: Number.isFinite(page) && page > 1 && page <= 50 ? page : 1,
    };
}

type Row = Record<string, unknown>;

async function search(f: PartnerSearchFilters): Promise<{ total: number; items: PartnerSearchItem[] }> {
    const { data, error } = await getServiceRoleClient().rpc('partner_public_search', {
        p: { q: f.q, activity: f.activity, city: f.city, limit: PARTNER_SEARCH_PAGE_SIZE, offset: (f.page - 1) * PARTNER_SEARCH_PAGE_SIZE },
    });
    if (error) throw new Error(`recherche des prestataires impossible : ${error.code ?? ''} ${error.message}`);
    const out = (data ?? {}) as Row;
    const items = Array.isArray(out.items) ? (out.items as Row[]) : [];
    return {
        total: Number(out.total ?? 0) || 0,
        items: items.map((r) => ({
            slug: String(r.slug),
            name: String(r.name),
            logoUrl: typeof r.logo_url === 'string' ? r.logo_url : null,
            city: typeof r.city === 'string' ? r.city : null,
            neighborhood: typeof r.neighborhood === 'string' ? r.neighborhood : null,
            activities: Array.isArray(r.activities) ? r.activities.filter((a): a is string => typeof a === 'string') : [],
            reviewsCount: Number(r.reviews_count ?? 0) || 0,
            rating: r.rating === null || r.rating === undefined ? null : Number(r.rating),
        })),
    };
}

export function searchPartners(f: PartnerSearchFilters): Promise<{ total: number; items: PartnerSearchItem[] }> {
    return invalidationSafeCache(() => search(f), ['recherche-prestataires', 'v1', f.q.toLowerCase(), f.activity, f.city.toLowerCase(), String(f.page)], {
        revalidate: 60, tags: ['pages-prestataires'],
    })();
}
