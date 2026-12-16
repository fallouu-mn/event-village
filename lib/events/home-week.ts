import { matchesWhen, type FilterableEvent } from '@/lib/events/catalog-filters';

/**
 * Accueil v3 (décision de Fallou du 16/12) — section « Cette semaine » : les vrais événements des 7 prochains jours (même
 * règle que le filtre « Cette semaine » d'Explorer), 6 au plus, les sponsorisés d'abord dans leur rang, puis l'ordre du
 * catalogue. Semaine vide : les 6 prochains événements, sous le titre « Prochainement ». Rien à venir : null, la section
 * disparaît. Fonction pure : aucune lecture de plus, le catalogue est déjà là.
 */
export const HOME_WEEK_CARDS = 6;

export interface HomeWeek<T> {
    titre: 'Cette semaine' | 'Prochainement';
    /** Filtre d'Explorer du lien « Voir tout dans Explorer » (null : toute la liste). */
    quand: 'semaine' | null;
    events: T[];
}

export function homeWeek<T extends FilterableEvent & { id: string }>(catalog: readonly T[], now: Date): HomeWeek<T> | null {
    const t = now.getTime();
    const upcoming = catalog.filter((e) => Date.parse(e.endsAt) > t);
    const week = upcoming
        .filter((e) => matchesWhen(e, 'semaine', now))
        .sort((a, b) => (a.sponsoredRank ?? Infinity) === (b.sponsoredRank ?? Infinity) ? 0 : (a.sponsoredRank ?? Infinity) - (b.sponsoredRank ?? Infinity));
    if (week.length > 0) return { titre: 'Cette semaine', quand: 'semaine', events: week.slice(0, HOME_WEEK_CARDS) };
    if (upcoming.length === 0) return null;
    const next = [...upcoming].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
    return { titre: 'Prochainement', quand: null, events: next.slice(0, HOME_WEEK_CARDS) };
}
