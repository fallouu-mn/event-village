import type { CatalogEventDto } from '@/lib/events/catalog.server';

/**
 * Accueil B — sélection du bandeau qui tourne en haut de l'accueil, en fonction pure (calculée par le serveur sur le
 * catalogue déjà lu : aucune lecture de plus, page en cache 60 s).
 *
 * Choix automatique : événements à venir (pas encore commencés), avec une affiche, des billets achetables en ligne
 * (prix « à partir de » connu, pas « Complet »), les plus proches d'abord ; 5 au plus.
 *
 * Lot 13b (règle de Fallou) : s'il y a au moins une sortie sponsorisée en cours (mise en avant payée ou offerte, rang du
 * jour lu dans la même requête que le catalogue), le bandeau n'affiche QUE les sponsorisées, dans leur rang (tournée
 * équitable : le rang change chaque minute, lib/events/catalog-read.server.ts) ; une seule = vue fixe, sans rotation.
 * Le choix automatique ne revient que lorsqu'aucune sponsorisée n'est en cours. Une sponsorisée doit être à venir, avec
 * des billets achetables, pas « Complet » (son affiche est exigée à l'achat ; sans elle, la couleur de l'affiche). Seules
 * les vues payées (`source` « prioritaire ») portent « Sponsorisé ».
 */

export const HOME_BANNER_MAX = 5;
/** Lot 13b : plafond des emplacements payants réglable par le super-administrateur (1 à 10, 5 par défaut). */
export const HOME_BANNER_SPONSORED_MAX = 10;

export type BannerSource = 'auto' | 'prioritaire';

export type BannerEvent = Pick<CatalogEventDto, 'id' | 'imageUrl' | 'price' | 'stock' | 'startsAt'>;

export interface BannerSlide<T extends BannerEvent> {
    event: T;
    source: BannerSource;
}

/** Un événement peut-il être montré dans le bandeau maintenant ? */
export function bannerEligible(e: BannerEvent, now: Date): boolean {
    const start = Date.parse(e.startsAt);
    return Number.isFinite(start) && start > now.getTime()
        && Boolean(e.imageUrl)
        && e.price !== null && Number.isFinite(e.price)
        && e.stock !== 'SOLD_OUT';
}

/** Lot 13b : une sortie sponsorisée peut-elle être montrée maintenant ? Mêmes conditions, affiche non exigée ici. */
export function sponsoredEligible(e: BannerEvent, now: Date): boolean {
    const start = Date.parse(e.startsAt);
    return Number.isFinite(start) && start > now.getTime()
        && e.price !== null && Number.isFinite(e.price)
        && e.stock !== 'SOLD_OUT';
}

/** Lot 13b : sorties sponsorisées du catalogue (rang du jour connu), dans leur rang. */
export function sponsoredOf<T extends { sponsoredRank?: number }>(catalog: readonly T[]): T[] {
    return catalog.filter((e) => typeof e.sponsoredRank === 'number').sort((a, b) => a.sponsoredRank! - b.sponsoredRank!);
}

/**
 * Vues du bandeau. Lot 13b : sponsorisées seules s'il y en a (dans leur ordre, sans doublon, 10 au plus) ; sinon les plus
 * proches (5 au plus).
 */
export function homeBanner<T extends BannerEvent>(catalog: readonly T[], now: Date, prioritaires: readonly T[] = []): BannerSlide<T>[] {
    const seen = new Set<string>();
    const paid: BannerSlide<T>[] = [];
    for (const e of prioritaires) {
        if (paid.length >= HOME_BANNER_SPONSORED_MAX || seen.has(e.id) || !sponsoredEligible(e, now)) continue;
        seen.add(e.id);
        paid.push({ event: e, source: 'prioritaire' });
    }
    if (paid.length > 0) return paid;
    const slides: BannerSlide<T>[] = [];
    const auto = catalog
        .map((e, i) => ({ e, i, start: Date.parse(e.startsAt) }))
        .sort((a, b) => a.start - b.start || a.i - b.i);
    for (const { e } of auto) {
        if (slides.length >= HOME_BANNER_MAX || seen.has(e.id) || !bannerEligible(e, now)) continue;
        seen.add(e.id);
        slides.push({ event: e, source: 'auto' });
    }
    return slides;
}

/**
 * Lot design 2c, nouvelle direction de Fallou (14/12) : héros et « À la une » de l'accueil = SEULEMENT les sorties mises en
 * avant (lot 13b : rang du jour connu, payées ou offertes par le super-administrateur), dans leur rang, sans doublon, 10 au
 * plus, à venir, achetables, pas « Complet » (sponsoredEligible). Aucune : liste vide (héros et « À la une » absents ; le
 * choix automatique de homeBanner n'est plus montré sur l'accueil). Une sortie sans mise en avant n'apparaît jamais ici.
 */
export function sponsoredSlides<T extends BannerEvent>(prioritaires: readonly T[], now: Date): BannerSlide<T>[] {
    const seen = new Set<string>();
    const slides: BannerSlide<T>[] = [];
    for (const e of prioritaires) {
        if (slides.length >= HOME_BANNER_SPONSORED_MAX || seen.has(e.id) || !sponsoredEligible(e, now)) continue;
        seen.add(e.id);
        slides.push({ event: e, source: 'prioritaire' });
    }
    return slides;
}
