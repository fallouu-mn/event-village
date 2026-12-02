/**
 * Lot « salles/justificatif » (règle « rien plutôt que faux ») — date et heure d'un billet pour Mes billets
 * (GET /api/tickets). Date absente ou illisible : chaîne vide (plus la date du jour) ; heure absente : chaîne vide (plus
 * « 20:00 »). L'écran n'affiche pas une valeur vide (components/tickets/TicketCard.tsx).
 */

const MONTHS = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEP', 'OCT', 'NOV', 'DÉC'] as const;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})/;
const CLOCK_RE = /^([01]\d|2[0-3]):([0-5]\d)/;

export function ticketDateTime(startDate: unknown, startTime: unknown): { dateFormatted: string; timeFormatted: string } {
    const d = typeof startDate === 'string' ? DATE_RE.exec(startDate) : null;
    const month = d ? MONTHS[Number(d[2]) - 1] : undefined;
    const dateFormatted = d && month && Number(d[3]) >= 1 && Number(d[3]) <= 31 ? `${d[3]} ${month} ${d[1]}` : '';
    const t = typeof startTime === 'string' ? CLOCK_RE.exec(startTime) : null;
    return { dateFormatted, timeFormatted: t ? `${t[1]}:${t[2]}` : '' };
}

/** « 05 DÉC 2026 à 20:00, Grand Théâtre » ; chaque morceau absent est omis (chaîne vide si rien n'est connu). */
export function whenAndWhere(t: { dateFormatted: string; timeFormatted: string; venue: string }): string {
    const time = t.timeFormatted ? (t.dateFormatted ? `à ${t.timeFormatted}` : t.timeFormatted) : '';
    const when = [t.dateFormatted, time].filter(Boolean).join(' ');
    return [when, t.venue].filter(Boolean).join(', ');
}
