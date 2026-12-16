/**
 * Lot design 2c (urgence réelle, décision 6) — « Ce soir », « Aujourd'hui », « Demain » à la place de la date d'une carte,
 * calculés dans le navigateur APRÈS le chargement (îlot CardLiveBadges), jamais dans une page en cache : le HTML garde la
 * date (« Sam. 19 déc. · 20:00 »), le téléphone la remplace quand elle est proche. Heure de Dakar = UTC (aucun décalage,
 * pas d'heure d'été), comme tout le catalogue (lib/events/catalog-display.ts).
 *
 * Même soirée que le filtre « Ce soir » d'Explorer (lib/events/catalog-filters.ts, whenRange) : de 17:00 à 6:00, et entre
 * minuit et 6:00 c'est encore la soirée de la veille. Module sans dépendance (navigateur et serveur).
 *  - début dans la soirée en cours : « Ce soir » ;
 *  - sinon, même jour : « Aujourd’hui » ;
 *  - sinon, le lendemain : « Demain » ;
 *  - sinon : rien (la date reste).
 */

const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
/** Mêmes bornes que whenRange('soir') (test : tests/schema/design2c-accueil.test.ts). */
export const EVENING_START_HOUR = 17;
export const EVENING_END_HOUR = 6;

export type RelativeDay = 'Ce soir' | 'Aujourd’hui' | 'Demain';

function dayStart(ms: number): number {
    return Math.floor(ms / DAY_MS) * DAY_MS;
}

/** Libellé du jour de `startsAt` vu à `now` (ms), null : la date reste. */
export function relativeDay(now: number, startsAt: string | null | undefined): RelativeDay | null {
    const start = Date.parse(startsAt ?? '');
    if (!Number.isFinite(start) || !Number.isFinite(now)) return null;
    const today = dayStart(now);
    const evening = now - today < EVENING_END_HOUR * HOUR_MS ? today - DAY_MS : today;
    if (start >= evening + EVENING_START_HOUR * HOUR_MS && start < evening + DAY_MS + EVENING_END_HOUR * HOUR_MS) return 'Ce soir';
    const day = dayStart(start);
    if (day === today) return 'Aujourd’hui';
    if (day === today + DAY_MS) return 'Demain';
    return null;
}

/** Prochain instant (ms) où un libellé peut changer : 6:00, 17:00 ou minuit, le premier après `now`. */
export function nextRelativeChange(now: number): number {
    const today = dayStart(now);
    for (const at of [today + EVENING_END_HOUR * HOUR_MS, today + EVENING_START_HOUR * HOUR_MS, today + DAY_MS]) {
        if (at > now) return at;
    }
    return today + DAY_MS + EVENING_END_HOUR * HOUR_MS;
}

/** « Ce soir · 20:00 » ; sans heure connue, le libellé seul. */
export function relativeWhen(label: string, time: string | null | undefined): string {
    const clock = time && /^\d{2}:\d{2}/.test(time) ? time.slice(0, 5) : null;
    return clock ? `${label} · ${clock}` : label;
}

const WEEKDAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

/**
 * Accueil v3 (bloc « À la une ») — « Ce samedi » pour une sortie des six jours suivants, quand `relativeDay` n'a rien à dire ;
 * `inDays` : nombre de jours avant elle (« dans 3 jours »). null : la date reste.
 */
export function comingWeekday(now: number, startsAt: string | null | undefined): { label: string; inDays: number } | null {
    const start = Date.parse(startsAt ?? '');
    if (!Number.isFinite(start) || !Number.isFinite(now)) return null;
    const inDays = Math.round((dayStart(start) - dayStart(now)) / DAY_MS);
    return inDays >= 2 && inDays <= 6 ? { label: `Ce ${WEEKDAYS[new Date(start).getUTCDay()]}`, inDays } : null;
}
