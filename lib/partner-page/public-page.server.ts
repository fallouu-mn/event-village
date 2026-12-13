import { getServiceRoleClient } from '@/lib/supabase/server';
import { getFeatureFlags, type FeatureFlags } from '@/lib/features/flags';
import { readPartnerCatalogEvents } from '@/lib/events/catalog-read.server';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { invalidationSafeCache } from '@/lib/cache/invalidation-safe-cache.server';
import { partnerReviewReplies, venueReviewsSummary, type VenueReviewReply, type VenueReviewsSummary } from '@/lib/venue-reviews/server';

/**
 * Lot 13e (B.2, B.3) — page publique d'un prestataire, lue par le serveur (rôle de service).
 *  - fiche, activités, photos et vidéos (dans la limite de l'offre), avis : public.partner_public_page, qui ne rend
 *    jamais le numéro, l'adresse ni l'e-mail de l'inscription, et NOT_FOUND pour une fiche non VALIDE ;
 *  - prochains événements : même contrat que le catalogue ; salles et établissements : mêmes conditions que leurs
 *    fiches publiques (actifs, validés), et seulement si le service est ouvert (features.*_enabled).
 * Une panne lève une erreur (page d'erreur), jamais une page vide présentée comme vraie.
 */

export interface PublicPartnerPhoto { id: string; url: string; caption: string | null }
export interface PublicPartnerVideo { id: string; provider: string; url: string; ref: string; caption: string | null }
export interface PublicPartnerReview { id: string; rating: number; comment: string | null; createdAt: string; author: string; eventTitle: string; reply: VenueReviewReply | null }
export interface PublicPartnerHall { id: string; name: string; city: string | null; capacity: number; pricePerDay: number; photo: string | null }
export interface PublicPartnerVenue { id: string; name: string; city: string | null; kind: string; photo: string | null; hours: Array<{ weekday: number; opensAt: string; closesAt: string }> }

export interface PublicPartnerPage {
    partner: {
        id: string; slug: string; name: string; description: string | null; logoUrl: string | null; coverUrl: string | null;
        city: string | null; neighborhood: string | null; publicPhone: string | null; publicEmail: string | null; publicHours: string | null;
    };
    activities: string[];
    photos: PublicPartnerPhoto[];
    videos: PublicPartnerVideo[];
    reviews: { count: number; average: number | null; latest: PublicPartnerReview[] };
    /** Lot « Finitions » : avis vérifiés des salles et établissements du prestataire (même cache 60 s que la page). */
    venueReviews: VenueReviewsSummary;
    events: CatalogEventDto[];
    halls: PublicPartnerHall[];
    venues: PublicPartnerVenue[];
    flags: Pick<FeatureFlags, 'halls' | 'tables' | 'orders'>;
}

export type PublicPartnerLookup =
    | { status: 'FOUND'; page: PublicPartnerPage }
    | { status: 'REDIRECT'; slug: string }
    | { status: 'NOT_FOUND' };

type Row = Record<string, unknown>;
const str = (v: unknown): string | null => (typeof v === 'string' && v.trim().length > 0 ? v : null);
const num = (v: unknown): number => (typeof v === 'number' ? v : Number(v ?? 0)) || 0;
const rows = (v: unknown): Row[] => (Array.isArray(v) ? (v as Row[]) : []);

/** Forme du nom court reçu dans l'adresse (le reste : 404 sans lecture). */
export const PUBLIC_SLUG_RE = /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/;

async function readCore(slug: string): Promise<Row | null> {
    const { data, error } = await getServiceRoleClient().rpc('partner_public_page', { p_slug: slug });
    if (error) throw new Error(`page publique ${slug} illisible : ${error.code ?? ''} ${error.message}`);
    return (data ?? null) as Row | null;
}

async function readHalls(partnerId: string): Promise<PublicPartnerHall[]> {
    const { data, error } = await getServiceRoleClient().from('halls')
        .select('id, name, city, capacity, price_per_day, images')
        .eq('partner_id', partnerId).eq('is_active', true).eq('validation_status', 'VALIDEE')
        .order('created_at', { ascending: true }).limit(12);
    if (error) throw new Error(`salles de la fiche ${partnerId} illisibles : ${error.message}`);
    return ((data ?? []) as Row[])
        .filter((h) => num(h.price_per_day) >= 1)
        .map((h) => ({
            id: String(h.id), name: String(h.name), city: str(h.city), capacity: num(h.capacity), pricePerDay: num(h.price_per_day),
            photo: Array.isArray(h.images) && typeof h.images[0] === 'string' ? (h.images[0] as string) : null,
        }));
}

async function readVenues(partnerId: string): Promise<PublicPartnerVenue[]> {
    const supabase = getServiceRoleClient();
    const { data, error } = await supabase.from('venues')
        .select('id, name, city, kind, photos')
        .eq('partner_id', partnerId).eq('is_active', true).eq('validation_status', 'VALIDEE')
        .order('created_at', { ascending: true }).limit(6);
    if (error) throw new Error(`établissements de la fiche ${partnerId} illisibles : ${error.message}`);
    const list = (data ?? []) as Row[];
    if (list.length === 0) return [];
    const { data: hours, error: hErr } = await supabase.from('venue_opening_hours')
        .select('venue_id, weekday, opens_at, closes_at').in('venue_id', list.map((v) => String(v.id))).order('weekday').order('opens_at');
    if (hErr) throw new Error(`horaires de la fiche ${partnerId} illisibles : ${hErr.message}`);
    const clock = (v: unknown): string => String(v ?? '').slice(0, 5);
    return list.map((v) => ({
        id: String(v.id), name: String(v.name), city: str(v.city), kind: String(v.kind ?? 'RESTAURANT'),
        photo: Array.isArray(v.photos) && typeof v.photos[0] === 'string' ? (v.photos[0] as string) : null,
        hours: ((hours ?? []) as Row[]).filter((h) => h.venue_id === v.id)
            .map((h) => ({ weekday: num(h.weekday), opensAt: clock(h.opens_at), closesAt: clock(h.closes_at) })),
    }));
}

async function readPage(slug: string): Promise<PublicPartnerLookup> {
    if (!PUBLIC_SLUG_RE.test(slug)) return { status: 'NOT_FOUND' };
    const core = await readCore(slug);
    if (!core || core.status === 'NOT_FOUND') return { status: 'NOT_FOUND' };
    if (core.status === 'REDIRECT' && typeof core.slug === 'string') return { status: 'REDIRECT', slug: core.slug };
    if (core.status !== 'FOUND') return { status: 'NOT_FOUND' };
    const p = (core.partner ?? {}) as Row;
    const partnerId = String(p.id);
    const flags = await getFeatureFlags();
    const reviewsRow = (core.reviews ?? {}) as Row;
    const latestRows = rows(reviewsRow.latest);
    const [events, halls, venues, venueReviews, replies] = await Promise.all([
        readPartnerCatalogEvents(partnerId),
        flags.halls ? readHalls(partnerId) : Promise.resolve([]),
        flags.tables || flags.orders ? readVenues(partnerId) : Promise.resolve([]),
        venueReviewsSummary({ partnerId, limit: 5 }),
        partnerReviewReplies(latestRows.map((r) => String(r.id))),
    ]);
    const reviews = reviewsRow;
    return {
        status: 'FOUND',
        page: {
            partner: {
                id: partnerId, slug: String(p.slug), name: String(p.name), description: str(p.description),
                logoUrl: str(p.logo_url), coverUrl: str(p.cover_url), city: str(p.city), neighborhood: str(p.neighborhood),
                publicPhone: str(p.public_phone), publicEmail: str(p.public_email), publicHours: str(p.public_hours),
            },
            activities: (Array.isArray(core.activities) ? core.activities : []).filter((a): a is string => typeof a === 'string'),
            photos: rows(core.photos).map((m) => ({ id: String(m.id), url: String(m.url), caption: str(m.caption) })),
            videos: rows(core.videos).map((m) => ({ id: String(m.id), provider: String(m.provider), url: String(m.url), ref: String(m.ref), caption: str(m.caption) })),
            reviews: {
                count: num(reviews.count),
                average: reviews.average === null || reviews.average === undefined ? null : num(reviews.average),
                latest: latestRows.map((r) => ({
                    id: String(r.id), rating: num(r.rating), comment: str(r.comment), createdAt: String(r.created_at),
                    author: String(r.author ?? 'Client'), eventTitle: String(r.event_title ?? ''),
                    reply: replies[String(r.id)] ?? null,
                })),
            },
            venueReviews,
            events, halls, venues,
            flags: { halls: flags.halls, tables: flags.tables, orders: flags.orders },
        },
    };
}

/** Page publique mise en cache 60 s (étiquette par nom court, invalidée à chaque modification par le partenaire). */
export function readPublicPartnerPage(slug: string): Promise<PublicPartnerLookup> {
    return invalidationSafeCache(() => readPage(slug), ['page-prestataire', 'v1', slug], {
        revalidate: 60, tags: ['pages-prestataires', `page-prestataire:${slug}`],
    })();
}

/** Étiquettes de cache à invalider après une modification de la page (ancien et nouveau nom court). */
export function publicPartnerPageTags(...slugs: Array<string | null | undefined>): string[] {
    return ['pages-prestataires', ...slugs.filter((s): s is string => typeof s === 'string' && s.length > 0).map((s) => `page-prestataire:${s}`)];
}

async function readSlug(partnerId: string): Promise<string | null> {
    const { data, error } = await getServiceRoleClient().rpc('partner_public_slugs', { p_partners: [partnerId] });
    if (error) throw new Error(`nom court de la fiche ${partnerId} illisible : ${error.code ?? ''} ${error.message}`);
    const slug = (data as Record<string, unknown> | null)?.[partnerId];
    return typeof slug === 'string' && PUBLIC_SLUG_RE.test(slug) ? slug : null;
}

/**
 * Lot 13e (B.5) — nom court de la page publique d'une fiche validée (lien « Proposé par … » des fiches d'événement, de
 * salle et d'établissement) ; null sinon. Une panne n'empêche pas la fiche de s'afficher : le nom reste, sans lien.
 */
export async function publicPartnerSlug(partnerId: string | null | undefined): Promise<string | null> {
    if (!partnerId || !/^[0-9a-f-]{36}$/i.test(partnerId)) return null;
    try {
        return await invalidationSafeCache(() => readSlug(partnerId), ['nom-court-prestataire', 'v1', partnerId], {
            revalidate: 60, tags: ['pages-prestataires'],
        })();
    } catch (err) {
        console.error('[page prestataire] lien « Proposé par » sans nom court :', err instanceof Error ? err.message : String(err));
        return null;
    }
}
