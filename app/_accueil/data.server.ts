import { unstable_cache } from 'next/cache';
import { getFeatureFlags } from '@/lib/features/flags';
import { cachedCatalogEvents, PUBLIC_REVALIDATE_SECONDS } from '@/lib/events/catalog-cache.server';
import { catalogCities, type CatalogEventDto } from '@/lib/events/catalog.server';
import { homeSections, type HomeSections } from '@/lib/events/catalog-home';
import { matchesWhen } from '@/lib/events/catalog-filters';
import { homeBanner, sponsoredOf, type BannerSlide } from '@/lib/events/home-banner';
import { featuredBadgeText } from '@/lib/events/catalog-display';
import { listHomeFeatured } from '@/lib/events/featured.server';
import { getPopularEvents } from '@/lib/events/popular.service';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { cachedDailyDishes } from '@/lib/orders/daily-dishes.server';
import { HOME_DISHES_LIMIT, dishesWithHref, type DailyDish } from '@/lib/orders/daily-dishes';

/**
 * Design 1b (points 1 et 3) — données de l'accueil, lues côté serveur et mises en cache 60 s (unstable_cache : les
 * lectures Supabase n'y rendent pas la page dynamique). Tout est public et identique pour chaque visiteur : aucune
 * session, aucune ville de profil, aucun panier. Les parties personnelles sont des îlots client chargés après.
 */

/** Cartes de la rangée « À la une ». */
export const HOME_FEATURED_LIMIT = 10;

export type HomeCard = CatalogEventDto & { highlight: string | null };

export type FeaturedSource = 'a-la-une' | 'populaires' | 'prochainement';

export interface ReferralOffer {
    /** Taux N1 et N2 de referral_config (en %), durée en mois : lignes actives seulement. */
    rateN1: number;
    rateN2: number;
    months: number;
}

export interface HomeData {
    renderedAt: number;
    /** Accueil B : bandeau qui tourne (5 vues au plus, choix automatique) ; lot 13b : sponsorisées seules s'il y en a. */
    banner: BannerSlide<CatalogEventDto>[];
    /** Accueil B : nombre de sorties « Ce soir » et « Ce week-end » (même règle qu'Explorer), au moment du rendu. */
    tonight: number;
    weekend: number;
    featured: { source: FeaturedSource; events: HomeCard[] };
    sections: HomeSections<CatalogEventDto>;
    cities: string[];
    referral: ReferralOffer | null;
    hallsEnabled: boolean;
    /** Accueil B : porte « Restaurants » (interrupteur tables), lu dans la même requête que celui des salles. */
    tablesEnabled: boolean;
    /**
     * Lot 12e-2 : plats du jour d'aujourd'hui (rangée, 12 au plus, avec leur lien) et leur nombre exact (pastille de la
     * porte « Restaurants ») ; lus seulement si le service des commandes ou celui des tables est ouvert. null : nombre
     * non sûr (non affiché).
     */
    dishes: Array<DailyDish & { href: string }>;
    dishCount: number | null;
    /** Lot 12e-2 : la recherche trouve aussi les plats (service des commandes ou des tables ouvert). */
    dishSearch: boolean;
}

const cachedFeatured = unstable_cache(() => listHomeFeatured(HOME_FEATURED_LIMIT), ['accueil-a-la-une', 'v2'], { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ['accueil'] });
const cachedPopular = unstable_cache(() => getPopularEvents(), ['accueil-populaires', 'v2'], { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ['accueil'] });

/**
 * Offre de parrainage d'un client (sponsor STANDARD, filleul client), lue dans referral_config : jamais écrite en dur.
 * Aucune ligne active : null (le bloc n'est pas affiché).
 */
async function readReferralOffer(): Promise<ReferralOffer | null> {
    const { data, error } = await getServiceRoleClient()
        .from('referral_config')
        .select('rate_n1, rate_n2, duration_months')
        .eq('sponsor_status', 'STANDARD')
        .eq('referral_type', 'CLIENT_TO_CLIENT')
        .eq('is_active', true)
        .maybeSingle();
    if (error) throw new Error(`referral_config illisible : ${error.message}`);
    if (!data) return null;
    const rateN1 = Number(data.rate_n1);
    const rateN2 = Number(data.rate_n2);
    const months = Number(data.duration_months);
    if (!(rateN1 > 0) || !(months > 0) || !Number.isFinite(rateN2) || rateN2 < 0) return null;
    return { rateN1, rateN2, months };
}

const cachedReferral = unstable_cache(readReferralOffer, ['accueil-parrainage', 'v1'], { revalidate: PUBLIC_REVALIDATE_SECONDS });
// Accueil B : les interrupteurs des portes d'entrée (salles, restaurants) en une seule lecture, gardée 60 s. Lot 12e-2 :
// celui des commandes aussi (rangée « Plats du jour ») ; forme changée, clé v2
const cachedServices = unstable_cache(async () => {
    const flags = await getFeatureFlags();
    return { halls: flags.halls, tables: flags.tables, orders: flags.orders };
}, ['accueil-services', 'v2'], { revalidate: PUBLIC_REVALIDATE_SECONDS });

/** Lecture facultative : une panne n'empêche pas l'accueil, la partie concernée est seulement absente. */
async function optional<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
    try {
        return await read();
    } catch (err) {
        console.error(`[accueil] ${label} indisponible :`, err instanceof Error ? err.message : String(err));
        return fallback;
    }
}

/** Lot 13b : libellé des sorties payées, ni plus ni moins (décision de Fallou). */
const SPONSORED_TEXT = 'Sponsorisé';

function card(e: CatalogEventDto, highlight: string | null = null): HomeCard {
    return { ...e, highlight };
}

/**
 * Données de l'accueil. Le catalogue est obligatoire (sa panne est levée : en régénération, Next garde la dernière page
 * réussie) ; « À la une », les plus vendus, le parrainage et l'interrupteur des salles sont facultatifs.
 * « À la une » : choix du Superadmin (étiquette « À la une », « Sponsorisé » prévu) ; sinon les plus vendus des 7 derniers
 * jours (sans étiquette) ; sinon les prochains événements.
 * Lot 13b : les sorties sponsorisées du jour (rang lu avec le catalogue, aucune lecture de plus) passent en tête de la
 * rangée, avec « Sponsorisé », dans leur rang ; puis la rangée habituelle, sans doublon.
 */
export async function loadHomeData(now = new Date()): Promise<HomeData> {
    const t = now.getTime();
    const stillOn = (e: CatalogEventDto): boolean => Date.parse(e.endsAt) > t;
    const [catalog, featured, referral, services] = await Promise.all([
        cachedCatalogEvents(t),
        optional('à la une', cachedFeatured, []),
        optional('parrainage', cachedReferral, null),
        optional('interrupteurs des services', cachedServices, { halls: false, tables: false, orders: false }),
    ]);
    // Lot 12e-2 : plats du jour lus seulement si un service qui y mène est ouvert (une requête, gardée 60 s)
    const daily = services.orders || services.tables
        ? await optional('plats du jour', () => cachedDailyDishes(now), { dishes: [], count: 0 })
        : { dishes: [], count: 0 };
    const dishes = dishesWithHref(daily.dishes, services);

    let featuredBlock: HomeData['featured'];
    const chosen = featured.filter(stillOn);
    if (chosen.length > 0) {
        featuredBlock = { source: 'a-la-une', events: chosen.map((e) => card(e, featuredBadgeText(e.featuredLabel))) };
    } else {
        const popular = (await optional('populaires', cachedPopular, [])).filter(stillOn);
        featuredBlock = popular.length > 0
            ? { source: 'populaires', events: popular.slice(0, HOME_FEATURED_LIMIT).map((e) => card(e)) }
            : { source: 'prochainement', events: catalog.slice(0, HOME_FEATURED_LIMIT).map((e) => card(e)) };
    }

    const sponsored = sponsoredOf(catalog).filter(stillOn);
    if (sponsored.length > 0) {
        const ids = new Set(sponsored.map((e) => e.id));
        featuredBlock = {
            source: featuredBlock.source,
            events: [...sponsored.map((e) => card(e, SPONSORED_TEXT)), ...featuredBlock.events.filter((e) => !ids.has(e.id))].slice(0, HOME_FEATURED_LIMIT),
        };
    }

    return {
        renderedAt: t,
        banner: homeBanner(catalog, now, sponsored),
        tonight: catalog.filter((e) => matchesWhen(e, 'soir', now)).length,
        weekend: catalog.filter((e) => matchesWhen(e, 'weekend', now)).length,
        featured: featuredBlock,
        sections: homeSections(catalog, now),
        cities: catalogCities(catalog),
        referral,
        hallsEnabled: services.halls,
        tablesEnabled: services.tables,
        dishes: dishes.slice(0, HOME_DISHES_LIMIT),
        // Nombre exact des plats qui mènent quelque part (la pastille ne compte jamais un plat qu'on ne peut pas ouvrir)
        dishCount: daily.count === null ? null : dishes.length,
        dishSearch: services.orders || services.tables,
    };
}
