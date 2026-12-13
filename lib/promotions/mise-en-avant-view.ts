/**
 * Lot 13b — mise en forme serveur de la mise en avant d'un organisateur (GET /api/partner/promotions). Tout est relu en
 * base (promotion_partner_view : forfaits visibles, commandes de la fiche, mises en avant en cours, calendrier des 61
 * prochains jours d'un événement). Les libellés sont écrits ici ; aucun mot technique : chaque code est traduit.
 * Fonctions pures (testées sans base dans tests/schema/l13b-ecrans.test.ts).
 */

export type DayState = 'LIBRE' | 'COMPLET' | 'DEJA' | 'APRES';

/** label : nom du forfait choisi par le super-administrateur (« 7 jours », « Week-end »…), sinon la durée */
export interface PromotionPlanView { id: string; days: number; price: number; label: string }
export interface PromotionDayView { day: string; state: DayState }
export interface PromotionOrderView {
    id: string;
    eventId: string;
    eventTitle: string;
    days: number;
    extraDays: number;
    startDay: string;
    endDay: string;
    offered: boolean;
    amount: number;
    statusLabel: string;
    tone: 'success' | 'info' | 'warning' | 'neutral';
    receiptUrl: string | null;
    paymentId: string | null;
}
export interface PromotionRunningView { eventId: string; startDay: string; endDay: string; daysLeft: number }
export interface PromotionEventView {
    id: string;
    title: string;
    day: string;
    imageUrl: string | null;
    place: string;
    eligible: boolean;
    refusal: string | null;
    active: { startDay: string; endDay: string; daysLeft: number } | null;
    extendFrom: string | null;
    calendar: PromotionDayView[];
}
/** Lot « Finitions » : bilan d'une mise en avant (pendant la période vs même durée avant), sans promesse de cause. */
export interface PromotionSalesView {
    orderId: string;
    ticketsDuring: number;
    amountDuring: number;
    ticketsBefore: number;
    amountBefore: number;
}

export interface PromotionPartnerBody {
    today: string;
    maxSlots: number;
    plans: PromotionPlanView[];
    orders: PromotionOrderView[];
    running: PromotionRunningView[];
    event: PromotionEventView | null;
    salesReport: PromotionSalesView[];
}

/** Mise en forme des lignes de promotion_sales_report (montants au franc près, lus en base). */
export function promotionSalesReport(v: Record<string, unknown> | null): PromotionSalesView[] {
    if (!v || v.ok !== true) return [];
    return arr(v.items).map((x) => ({
        orderId: str(x.order_id),
        ticketsDuring: num(x.tickets_during),
        amountDuring: num(x.amount_during),
        ticketsBefore: num(x.tickets_before),
        amountBefore: num(x.amount_before),
    }));
}

/** Explication de chaque état d'un jour du calendrier (affichée sous le calendrier et lue par les lecteurs d'écran). */
export const DAY_STATE_TEXT: Readonly<Record<DayState, string>> = {
    LIBRE: 'Libre',
    COMPLET: 'Complet : toutes les places en tête de l’accueil sont prises ce jour-là',
    DEJA: 'Déjà mis en avant ce jour-là',
    APRES: 'Après votre événement',
};

const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const num = (v: unknown): number => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN);
const day = (v: unknown): string => str(v).slice(0, 10);
const arr = (v: unknown): Record<string, unknown>[] => (Array.isArray(v) ? (v as Record<string, unknown>[]) : []);

export function daysLabel(n: number): string {
    return `${n} jour${n > 1 ? 's' : ''}`;
}

/** Forfait en clair : « 7 jours », ou « Week-end (3 jours) » quand son nom ne dit pas sa durée. */
/** Complément 2 (lot 13b) : prix le plus bas des forfaits proposés (carte « Faites-la connaître »), null sans forfait. */
export function lowestPlanPrice(plans: readonly Pick<PromotionPlanView, 'price'>[]): number | null {
    const prices = plans.map((p) => p.price).filter((n) => Number.isFinite(n) && n > 0);
    return prices.length > 0 ? Math.min(...prices) : null;
}

export function planText(p: Pick<PromotionPlanView, 'label' | 'days'>): string {
    const d = daysLabel(p.days);
    return p.label === d ? d : `${p.label} (${d})`;
}

function orderStatus(o: Record<string, unknown>, today: string): { label: string; tone: PromotionOrderView['tone'] } {
    const status = str(o.status);
    if (status === 'REMBOURSEE') return { label: 'Remboursée en entier', tone: 'neutral' };
    if (status === 'LIBEREE') return { label: 'Paiement non abouti', tone: 'neutral' };
    if (status === 'EN_ATTENTE') return { label: 'Paiement en attente', tone: 'warning' };
    if (o.stopped_code) return { label: 'Arrêtée : événement plus disponible', tone: 'neutral' };
    const start = day(o.start_day);
    const end = day(o.end_day);
    if (end < today) return { label: 'Terminée', tone: 'neutral' };
    if (start > today) return { label: 'À venir', tone: 'info' };
    return { label: 'En cours', tone: 'success' };
}

/** Corps de GET /api/partner/promotions, à partir de la réponse de promotion_partner_view. */
export function promotionPartnerBody(v: Record<string, unknown>): PromotionPartnerBody {
    const today = day(v.today);
    const ev = v.event && typeof v.event === 'object' ? (v.event as Record<string, unknown>) : null;
    const active = ev?.active && typeof ev.active === 'object' ? (ev.active as Record<string, unknown>) : null;
    const refusal = ev?.refusal && typeof ev.refusal === 'object' ? (ev.refusal as Record<string, unknown>) : null;
    return {
        today,
        maxSlots: num(v.max_slots),
        plans: arr(v.plans).map((p) => ({ id: str(p.id), days: num(p.days), price: num(p.price), label: str(p.name).trim() || daysLabel(num(p.days)) })),
        orders: arr(v.orders).map((o) => {
            const s = orderStatus(o, today);
            const paid = str(o.payment_status) === 'SUCCESS' && str(o.status) !== 'REMBOURSEE';
            return {
                id: str(o.id), eventId: str(o.event_id), eventTitle: str(o.event_title), days: num(o.days),
                extraDays: num(o.extra_days) || 0, startDay: day(o.start_day), endDay: day(o.end_day), offered: str(o.kind) === 'OFFERT',
                amount: str(o.kind) === 'OFFERT' ? 0 : num(o.list_price), statusLabel: s.label, tone: s.tone,
                receiptUrl: paid && o.payment_id ? `/recu/${str(o.payment_id)}` : null,
                paymentId: o.payment_id ? str(o.payment_id) : null,
            };
        }),
        running: arr(v.running).map((r) => ({ eventId: str(r.event_id), startDay: day(r.start_day), endDay: day(r.end_day), daysLeft: num(r.days_left) })),
        event: ev ? {
            id: str(ev.id), title: str(ev.title), day: day(ev.day), imageUrl: str(ev.image_url) || null,
            place: [str(ev.city), str(ev.location)].filter(Boolean).join(' · '),
            eligible: ev.eligible === true, refusal: refusal ? str(refusal.message) || 'Cet événement ne peut pas être mis en avant pour le moment.' : null,
            active: active ? { startDay: day(active.start_day), endDay: day(active.end_day), daysLeft: num(active.days_left) } : null,
            extendFrom: ev.extend_from ? day(ev.extend_from) : null,
            calendar: arr(ev.calendar).map((c) => ({ day: day(c.day), state: (['LIBRE', 'COMPLET', 'DEJA', 'APRES'].includes(str(c.state)) ? str(c.state) : 'COMPLET') as DayState })),
        } : null,
        salesReport: [],
    };
}

/** Jours d'une période qui commence `start` et dure `days` jours (AAAA-MM-JJ, heure de Dakar = UTC). */
export function periodDays(start: string, days: number): string[] {
    const t = Date.parse(`${start}T00:00:00Z`);
    return Number.isFinite(t) ? Array.from({ length: Math.max(0, days) }, (_, i) => new Date(t + i * 86_400_000).toISOString().slice(0, 10)) : [];
}

/**
 * Jour de début possible pour une durée : chaque jour de la période libre dans le calendrier (le serveur revérifie au
 * paiement, sous verrou). Une prolongation commence au plus tôt le lendemain de la mise en avant en cours.
 */
export function startPossible(calendar: readonly PromotionDayView[], start: string, days: number): boolean {
    const byDay = new Map(calendar.map((c) => [c.day, c.state]));
    const span = periodDays(start, days);
    return span.length === days && span.every((d) => byDay.get(d) === 'LIBRE');
}

/** Premier jour de début possible pour une durée, à partir de `from` (ou du premier jour du calendrier). */
export function firstPossibleStart(calendar: readonly PromotionDayView[], days: number, from?: string | null): string | null {
    for (const c of calendar) {
        if (from && c.day < from) continue;
        if (startPossible(calendar, c.day, days)) return c.day;
    }
    return null;
}

// ── Journal du super-administrateur (lot 13b, complément : historique avant → après) ──

type Json = Record<string, unknown> | null;
const fcfa = (n: number): string => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} F CFA`;

/** Texte d'une ligne du journal : ce qui a changé, en clair (forfait ajouté, changé, retiré ; emplacements ; offerte). */
export function adminActionDetail(kind: string, before: Json, after: Json, date: (d: string) => string = (d) => d): string {
    const b = before ?? {};
    const a = after ?? {};
    const plan = (o: Record<string, unknown>) => `« ${str(o.name)} » (${daysLabel(num(o.days))}, ${fcfa(num(o.price))}${o.is_active === false ? ', masqué' : ''})`;
    if (kind === 'FORFAIT_AJOUTE') return `Ajouté : ${plan(a)}`;
    if (kind === 'FORFAIT_RETIRE') return `Retiré : ${plan(b)}`;
    if (kind === 'FORFAIT') {
        const parts: string[] = [];
        if (str(b.name) !== str(a.name)) parts.push(`nom « ${str(b.name)} » → « ${str(a.name)} »`);
        if (num(b.days) !== num(a.days)) parts.push(`durée ${daysLabel(num(b.days))} → ${daysLabel(num(a.days))}`);
        if (num(b.price) !== num(a.price)) parts.push(`prix ${fcfa(num(b.price))} → ${fcfa(num(a.price))}`);
        if (b.is_active !== a.is_active) parts.push(a.is_active === true ? 'de nouveau proposé' : 'masqué');
        return `« ${str(a.name) || str(b.name)} » : ${parts.length > 0 ? parts.join(', ') : 'aucun changement'}`;
    }
    if (kind === 'EMPLACEMENTS') return `Sorties le même jour : ${num(b.max_slots)} → ${num(a.max_slots)}`;
    if (kind === 'OFFERTE') return `${daysLabel(num(a.days))} offerts, du ${date(day(a.start_day))} au ${date(day(a.end_day))}`;
    if (kind === 'PROLONGATION') return `Fin repoussée du ${date(day(b.end_day))} au ${date(day(a.end_day))}`;
    return '';
}
