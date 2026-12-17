import { isFree, matchesWhen, type FilterableEvent } from '@/lib/events/catalog-filters';
import type { EventCategory } from '@/lib/events/event-categories';
import { isLiveAt, liveWindowFromIso } from '@/lib/events/live-status';

/**
 * Design 1b (point 3) — sections de l'accueil, calculées sur le catalogue public (fonctions pures, testées sans base).
 * Chaque section n'existe que si elle a au moins un événement réel ; aucun chiffre n'est inventé (les nombres affichés
 * sont des comptes du catalogue).
 *  - « En ce moment » : événements en cours au moment du rendu, plus ceux qui commencent dans les 12 heures (le téléphone
 *    fait apparaître la rangée à la bonne minute, page ouverte) ;
 *  - « Cette semaine » : aujourd'hui et les six jours suivants (même règle que le filtre de l'Explorer) ;
 *  - « Gratuits » : au moins une catégorie gratuite achetable ;
 *  - « Par catégorie » : une rangée par catégorie visible qui a des événements, dans l'ordre choisi par le super-administrateur.
 */

export const HOME_LIVE_HORIZON_MS = 12 * 3_600_000;
export const HOME_LIVE_MAX = 12;
export const HOME_WEEK_MAX = 6;
export const HOME_FREE_MAX = 8;
export const HOME_CATEGORY_MAX = 4;
/** Lot design 2c : cartes des rangées « Ce soir » et « Ce week-end ». */
export const HOME_WHEN_MAX = 8;

export interface HomeSection<T> {
    events: T[];
    /** Nombre total d'événements de la section dans le catalogue (lien « Tout voir »). */
    total: number;
}

export interface HomeCategorySection<T> extends HomeSection<T> {
    id: string;
    label: string;
    /** Lot « Catégories » : photo, icône, couleur et nom court du rond. */
    category: EventCategory;
}

export interface HomeSections<T> {
    /** Candidats de « En ce moment » (en cours ou qui commencent dans les 12 heures), par heure de début. */
    liveCandidates: T[];
    /** Identifiants en cours au moment du rendu (état initial de la rangée, identique au rendu serveur). */
    liveAtRender: string[];
    week: HomeSection<T>;
    free: HomeSection<T>;
    byCategory: HomeCategorySection<T>[];
}

type HomeEvent = FilterableEvent & { id: string };

function section<T>(all: T[], max: number): HomeSection<T> {
    return { events: all.slice(0, max), total: all.length };
}

/** « En cours » à l'heure `now` (ms) : règle unique de lib/events/live-status.ts. */
export function isLiveAtMs(evt: Pick<FilterableEvent, 'startsAt' | 'endsAt'>, now: number): boolean {
    return isLiveAt(liveWindowFromIso(evt.startsAt, evt.endsAt), new Date(now));
}

export function homeSections<T extends HomeEvent>(catalog: readonly T[], now: Date, categories: readonly EventCategory[]): HomeSections<T> {
    const t = now.getTime();
    const upcoming = catalog.filter((e) => Date.parse(e.endsAt) > t);
    const liveCandidates = upcoming
        .filter((e) => Date.parse(e.startsAt) <= t + HOME_LIVE_HORIZON_MS)
        .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
        .slice(0, HOME_LIVE_MAX);
    return {
        liveCandidates,
        liveAtRender: liveCandidates.filter((e) => isLiveAtMs(e, t)).map((e) => e.id),
        week: section(upcoming.filter((e) => matchesWhen(e, 'semaine', now)), HOME_WEEK_MAX),
        free: section(upcoming.filter(isFree), HOME_FREE_MAX),
        byCategory: categories
            .filter((c) => c.visible)
            .map((c) => ({ id: c.id, label: c.name, category: c, ...section(upcoming.filter((e) => e.category === c.id), HOME_CATEGORY_MAX) }))
            .filter((s) => s.total > 0),
    };
}

/**
 * Lot design 2c — rangée « Ce soir » ou « Ce week-end » : même règle que le filtre d'Explorer (matchesWhen), même ordre
 * que sa liste par défaut (sorties sponsorisées d'abord dans leur rang, puis l'ordre du catalogue : tri stable), 8 cartes
 * au plus. `exclude` : sorties déjà montrées juste au-dessus (la soirée d'un samedi est aussi dans le week-end) ; le
 * total reste celui d'Explorer (« Voir les N sorties », lien `?quand=`), jamais un nombre inventé.
 */
export function whenRow<T extends HomeEvent>(
    catalog: readonly T[],
    quand: 'soir' | 'weekend',
    now: Date,
    exclude: ReadonlySet<string> = new Set(),
    max = HOME_WHEN_MAX,
): HomeSection<T> {
    const t = now.getTime();
    const all = catalog.filter((e) => Date.parse(e.endsAt) > t && matchesWhen(e, quand, now));
    const shown = all
        .filter((e) => !exclude.has(e.id))
        .sort((a, b) => (a.sponsoredRank ?? 99) - (b.sponsoredRank ?? 99));
    return { events: shown.slice(0, max), total: all.length };
}
