import type { CatalogEventDto } from '@/lib/events/catalog.server';

/**
 * Accueil B — sélection du bandeau qui tourne en haut de l'accueil, en fonction pure (calculée par le serveur sur le
 * catalogue déjà lu : aucune lecture de plus, page en cache 60 s).
 *
 * Choix automatique : événements à venir (pas encore commencés), avec une affiche, des billets achetables en ligne
 * (prix « à partir de » connu, pas « Complet »), les plus proches d'abord ; 5 au plus.
 *
 * Place prévue pour le lot 13b : `prioritaires` (emplacements payés et acceptés) passent devant, dans leur ordre, s'ils
 * remplissent les mêmes conditions ; le reste est complété par le choix automatique, sans doublon. La source de chaque vue
 * est gardée (`source`) mais rien n'est affiché à l'écran : l'étiquette du 13b viendra avec le 13b.
 */

export const HOME_BANNER_MAX = 5;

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

/** Vues du bandeau : prioritaires (lot 13b) d'abord, puis les plus proches ; 5 au plus, sans doublon. */
export function homeBanner<T extends BannerEvent>(catalog: readonly T[], now: Date, prioritaires: readonly T[] = []): BannerSlide<T>[] {
    const seen = new Set<string>();
    const slides: BannerSlide<T>[] = [];
    const take = (e: T, source: BannerSource): void => {
        if (slides.length >= HOME_BANNER_MAX || seen.has(e.id) || !bannerEligible(e, now)) return;
        seen.add(e.id);
        slides.push({ event: e, source });
    };
    for (const e of prioritaires) take(e, 'prioritaire');
    const auto = catalog
        .map((e, i) => ({ e, i, start: Date.parse(e.startsAt) }))
        .sort((a, b) => a.start - b.start || a.i - b.i);
    for (const { e } of auto) take(e, 'auto');
    return slides;
}
