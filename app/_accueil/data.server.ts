import { unstable_cache } from 'next/cache';
import { getFeatureFlags } from '@/lib/features/flags';
import { cachedCatalogEvents, PUBLIC_REVALIDATE_SECONDS } from '@/lib/events/catalog-cache.server';
import { catalogCities, type CatalogEventDto } from '@/lib/events/catalog.server';
import { homeSections, type HomeSections } from '@/lib/events/catalog-home';
import { cachedEventCategories } from '@/lib/events/event-categories.server';
import { cachedHeroDetails } from '@/lib/events/hero-details.server';
import type { HeroDetails } from '@/lib/events/hero-details';
import { homeWeek, type HomeWeek } from '@/lib/events/home-week';
import { sponsoredOf, sponsoredSlides } from '@/lib/events/home-banner';
import { heroSponsored } from '@/lib/events/sponsored-split';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { cachedDailyDishes } from '@/lib/orders/daily-dishes.server';
import { dishesWithHref } from '@/lib/orders/daily-dishes';

/**
 * Design 1b (points 1 et 3) — données de l'accueil, lues côté serveur et mises en cache 60 s (unstable_cache : les
 * lectures Supabase n'y rendent pas la page dynamique). Tout est public et identique pour chaque visiteur : aucune
 * session, aucune ville de profil, aucun panier. Les parties personnelles sont des îlots client chargés après.
 *
 * Lot design 2c, nouvelle direction de Fallou (14/12) : l'accueil ne montre en héros et en « À la une » QUE les
 * sorties mises en avant (lot 13b : payées ou offertes, rang lu avec le catalogue, sponsoredSlides). Le partage
 * héros (5 premières) / liste (les suivantes) est calculé par la page (lib/events/sponsored-split.ts) ; ici, seule la
 * liste ordonnée des mises en avant part, dans l'ordre de sponsoredRank. Les anciennes rangées (« Ce soir »,
 * « Ce week-end », « À la une » éditoriale/populaire, « Plats du jour ») ne sont plus lues pour l'accueil : leurs
 * événements restent dans Explorer (les fonctions pures de lib/events/catalog-home.ts sont gardées, testées).
 *
 * Accueil v3 (maquette validée du 16/12) : « Cette semaine » (lib/events/home-week.ts, catalogue déjà lu) et, pour les
 * seules sorties du bloc « À la une », leur description et leurs catégories de billets (lib/events/hero-details.server.ts).
 */

export interface ReferralOffer {
    /** Taux N1 et N2 de referral_config (en %), durée en mois : lignes actives seulement. */
    rateN1: number;
    rateN2: number;
    months: number;
}

export interface HomeData {
    renderedAt: number;
    /** Sorties mises en avant du jour (lot 13b), dans leur rang : héros et « À la une » les partagent sans doublon. */
    sponsored: CatalogEventDto[];
    /** Accueil v3 : description et catégories de billets des sorties du bloc « À la une », par identifiant. */
    heroDetails: Record<string, HeroDetails>;
    /** Accueil v3 : « Cette semaine » ou « Prochainement » ; null quand rien n'est à venir. */
    week: HomeWeek<CatalogEventDto> | null;
    /** Sections du catalogue déjà lu : seule `byCategory` est rendue (cartes-photos des catégories). */
    sections: HomeSections<CatalogEventDto>;
    cities: string[];
    referral: ReferralOffer | null;
    hallsEnabled: boolean;
    /** Accueil B : porte « Restaurants » (interrupteur tables), lu dans la même requête que celui des salles. */
    tablesEnabled: boolean;
    /**
     * Lot 12e-2 : nombre exact de plats du jour montrables (pastille de la porte « Restaurants »), lu seulement si le
     * service des commandes ou celui des tables est ouvert. null : nombre non sûr (non affiché).
     */
    dishCount: number | null;
}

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
// celui des commandes aussi (pastille des plats du jour) ; forme changée, clé v2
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

/**
 * Données de l'accueil. Le catalogue et les catégories (lot « Catégories ») sont obligatoires (leur panne est levée : en
 * régénération, Next garde la dernière page réussie) ; le parrainage et les interrupteurs des services sont facultatifs.
 */
export async function loadHomeData(now = new Date()): Promise<HomeData> {
    const t = now.getTime();
    const [catalog, categories, referral, services] = await Promise.all([
        cachedCatalogEvents(t),
        cachedEventCategories(),
        optional('parrainage', cachedReferral, null),
        optional('interrupteurs des services', cachedServices, { halls: false, tables: false, orders: false }),
    ]);
    // Lot 12e-2 : nombre de plats du jour seulement si un service qui y mène est ouvert (une requête, gardée 60 s)
    const daily = services.orders || services.tables
        ? await optional('plats du jour', () => cachedDailyDishes(now), { dishes: [], count: 0 })
        : { dishes: [], count: 0 };
    const dishes = dishesWithHref(daily.dishes, services);
    const sponsored = sponsoredSlides(sponsoredOf(catalog), now).map((s) => s.event);
    const heroDetails = await optional('détails des sorties à la une', () => cachedHeroDetails(heroSponsored(sponsored).map((e) => e.id)), {});

    return {
        renderedAt: t,
        sponsored,
        heroDetails,
        week: homeWeek(catalog, now),
        sections: homeSections(catalog, now, categories),
        cities: catalogCities(catalog),
        referral,
        hallsEnabled: services.halls,
        tablesEnabled: services.tables,
        // Nombre exact des plats qui mènent quelque part (la pastille ne compte jamais un plat qu'on ne peut pas ouvrir)
        dishCount: daily.count === null ? null : dishes.length,
    };
}
