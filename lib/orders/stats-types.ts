/**
 * Lot 12e-1 — statistiques des commandes : forme de la réponse de la base (order_stats_partner, order_stats_admin) et
 * phrases de l'écran. Module sans dépendance serveur (importable par un composant client).
 *
 * Règle du lot : aucun montant n'est calculé ici ni dans le navigateur. Les sommes, moyennes, parts (en pour cent) et
 * évolutions viennent de la base ; ce module ne fait que les choisir, les comparer à des seuils et les mettre en mots.
 */

export type StatsPeriodKind = 'AUJOURDHUI' | '7J' | '30J' | 'MOIS' | 'DATES';
export type StatsBucket = 'HEURE' | 'JOUR' | 'SEMAINE' | 'MOIS';

export interface StatsPeriod {
    kind: StatsPeriodKind;
    from: string;
    to: string;
    days: number;
    today: string;
    previous_from: string;
    previous_to: string;
    bucket: StatsBucket;
}

export interface StatsFigures {
    orders: number;
    handed: number;
    basket: number;
    online_sales: number;
    /** Reprises sur l'établissement réellement passées au grand livre (correctifs après contre-vérification, T1b). */
    taken_back: number;
    /** Reprises parties en créance, à reprendre sur les prochaines ventes (T1b) ; déduites des ventes nettes. */
    taken_back_debt?: number;
    online_net: number;
    refunds: number;
    refunded: number;
    refunded_taken_back: number;
    /** Part des remboursements de la période partie en créance (T1b). */
    refunded_debt?: number;
    refunded_by_event_village: number;
    cash: number;
}

export interface StatsChanges {
    orders: number | null;
    online_net: number | null;
    basket: number | null;
    cash: number | null;
}

export interface StatsSeriesPoint {
    start: string;
    orders: number;
    handed: number;
    online_net: number;
    cash: number;
}

export interface StatsProduct {
    name: string;
    venue_name: string | null;
    quantity: number;
    amount: number;
    share_pct: number;
}

export interface StatsCourier {
    name: string;
    deliveries: number;
    late: number;
    late_pct: number;
    absents: number;
    minutes: number | null;
    cash: number;
    remitted: number;
    to_remit: number;
}

export interface StatsDetail {
    bucket: StatsBucket;
    series: StatsSeriesPoint[];
    outcomes: {
        received: number; handed: number; handed_pct: number; ongoing: number;
        cancelled_client: number; cancelled_partner: number; cancelled_ev: number; cancelled: number; cancelled_pct: number;
        refused: number; refused_pct: number; no_response: number; no_response_pct: number;
        absent: number; absent_pct: number; not_collected: number;
    };
    modes: { delivery: number; delivery_pct: number; pickup: number; pickup_pct: number; onsite: number; onsite_pct: number };
    payments: { online: number; online_pct: number; deposit: number; deposit_pct: number; handover: number; handover_pct: number };
    times: {
        response_minutes: number | null; response_orders: number;
        prep_minutes: number | null; prep_orders: number;
        delivery_minutes: number | null; delivery_orders: number;
        late: number; late_pct: number;
    };
    /** 7 lignes (lundi → dimanche) de 24 cases (0 h → 23 h) : commandes reçues, heure de Dakar. */
    heatmap: number[][];
    /** Commandes reçues par heure (24 cases, 0 h → 23 h) et par jour de semaine (7 cases, lundi → dimanche). */
    by_hour: number[];
    by_weekday: number[];
    peak: {
        slot: { weekday: number; hour: number; orders: number } | null;
        day: { weekday: number; orders: number } | null;
        hour: { hour: number; orders: number } | null;
    };
    products: { sold: number; quantity: number; top: StatsProduct[]; low: StatsProduct[]; unsold: number; unsold_names: string[] };
    couriers: StatsCourier[];
    /** Nombre total de livreurs de la période (la liste peut être coupée : T2). */
    couriers_total?: number;
    issues: { reports: number; orders: number; orders_pct: number; late: number; incomplete: number; mistake: number; other: number };
}

export type WatchFlag = 'ANNULATIONS' | 'SANS_REPONSE' | 'ABSENCES' | 'SIGNALEMENTS';

export interface StatsWatchItem {
    venue_id: string;
    venue_name: string;
    partner_name: string;
    orders: number;
    cancelled: number; cancelled_pct: number; cancelled_client: number;
    no_response: number; no_response_pct: number;
    absent: number; absent_pct: number;
    issues: number; issues_pct: number;
    problems: number; problems_pct: number;
    flags: WatchFlag[];
}

export interface StatsWatch {
    min_orders: number;
    thresholds: { cancelled_pct: number; no_response_pct: number; absent_pct: number; issues_pct: number };
    venues: number;
    flagged: number;
    items: StatsWatchItem[];
}

export interface StatsVenueOption { id: string; name: string }
export interface StatsPartnerOption { id: string; name: string; venues: StatsVenueOption[] }

export interface OrderStats {
    scope: { partner_name: string | null; venue_id: string | null; venue_name: string | null; partner_id?: string | null };
    period: StatsPeriod;
    venues?: StatsVenueOption[];
    filters?: StatsPartnerOption[];
    figures: StatsFigures;
    previous: StatsFigures;
    changes: StatsChanges;
    detail: StatsDetail;
    watch?: StatsWatch;
    /** Administration seulement (T1a) : paiements de commande remboursés sans avoir été une vente. */
    orphans?: { payments: number; refunded: number };
}

// ─────────────────────────────────────────────────────────────────────────────
// Période : paramètres d'adresse (français) ↔ valeurs de la base
// ─────────────────────────────────────────────────────────────────────────────

export const PERIOD_CHOICES: ReadonlyArray<{ key: StatsPeriodKind; param: string; label: string }> = [
    { key: 'AUJOURDHUI', param: 'aujourdhui', label: 'Aujourd’hui' },
    { key: '7J', param: '7j', label: '7 jours' },
    { key: '30J', param: '30j', label: '30 jours' },
    { key: 'MOIS', param: 'mois', label: 'Ce mois-ci' },
    { key: 'DATES', param: 'dates', label: 'Dates' },
];

export function periodFromParam(value: string | null | undefined): StatsPeriodKind {
    return PERIOD_CHOICES.find((c) => c.param === value)?.key ?? '7J';
}

export function periodParam(kind: StatsPeriodKind): string {
    return PERIOD_CHOICES.find((c) => c.key === kind)?.param ?? '7j';
}

/** AAAA-MM-JJ (forme du champ date) ; la base revérifie et refuse le reste. */
export function isIsoDay(value: string | null | undefined): value is string {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// ─────────────────────────────────────────────────────────────────────────────
// Mots
// ─────────────────────────────────────────────────────────────────────────────

export const WEEKDAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const WEEKDAYS_SHORT = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const;
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'] as const;
const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] as const;

/** isodow de la base (1 = lundi) → « lundi ». */
export function weekdayName(isodow: number): string {
    return WEEKDAYS[(isodow - 1 + 7) % 7];
}

/** « 20 h » */
export function hourLabel(hour: number): string {
    return `${hour} h`;
}

function parts(day: string): { y: number; m: number; d: number } {
    const [y, m, d] = day.slice(0, 10).split('-').map(Number);
    return { y, m, d };
}

/** « 3 novembre 2026 » (jour de Dakar, sans conversion de fuseau : la base sert déjà le jour local). */
export function dayLabel(day: string): string {
    const { y, m, d } = parts(day);
    return `${d === 1 ? '1er' : d} ${MONTHS[m - 1]} ${y}`;
}

/** « 3 nov. » */
export function shortDayLabel(day: string): string {
    const { m, d } = parts(day);
    return `${d} ${MONTHS_SHORT[m - 1]}`;
}

/** Libellé d'un point de la courbe selon le découpage. */
export function bucketLabel(start: string, bucket: StatsBucket): string {
    if (bucket === 'HEURE') return hourLabel(Number(start.slice(11, 13)));
    if (bucket === 'MOIS') {
        const { y, m } = parts(start);
        return `${MONTHS_SHORT[m - 1]} ${String(y).slice(2)}`;
    }
    return shortDayLabel(start);
}

/** Libellé long d'un point (titre de la barre, lecteurs d'écran). */
export function bucketLongLabel(start: string, bucket: StatsBucket): string {
    if (bucket === 'HEURE') return `de ${hourLabel(Number(start.slice(11, 13)))} à ${hourLabel((Number(start.slice(11, 13)) + 1) % 24)}`;
    if (bucket === 'SEMAINE') return `semaine du ${dayLabel(start)}`;
    if (bucket === 'MOIS') {
        const { y, m } = parts(start);
        return `${MONTHS[m - 1]} ${y}`;
    }
    const { y, m, d } = parts(start);
    const weekday = WEEKDAYS[(new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7];
    return `${weekday} ${dayLabel(start)}`;
}

/** Période en clair : « aujourd’hui », « du 1er au 28 novembre 2026 ». */
export function periodLabel(p: Pick<StatsPeriod, 'kind' | 'from' | 'to'>): string {
    if (p.kind === 'AUJOURDHUI') return 'aujourd’hui';
    if (p.from === p.to) return `le ${dayLabel(p.from)}`;
    const a = parts(p.from);
    const b = parts(p.to);
    const first = a.d === 1 ? '1er' : String(a.d);
    if (a.y === b.y && a.m === b.m) return `du ${first} au ${dayLabel(p.to)}`;
    if (a.y === b.y) return `du ${first} ${MONTHS[a.m - 1]} au ${dayLabel(p.to)}`;
    return `du ${dayLabel(p.from)} au ${dayLabel(p.to)}`;
}

/** Ce à quoi on compare : « qu’hier », « que les 7 jours précédents »… */
export function comparedTo(kind: StatsPeriodKind): string {
    switch (kind) {
        case 'AUJOURDHUI': return 'qu’hier';
        case '7J': return 'que les 7 jours précédents';
        case '30J': return 'que les 30 jours précédents';
        case 'MOIS': return 'que le mois dernier à la même date';
        default: return 'que la période précédente';
    }
}

export type Trend = 'up' | 'down' | 'flat' | 'none';

/** Sens d'une évolution servie par la base (en pour cent, NULL si rien à comparer). */
export function trendOf(change: number | null): Trend {
    if (change === null || change === undefined) return 'none';
    if (change > 0) return 'up';
    if (change < 0) return 'down';
    return 'flat';
}

/** « 12 % de plus que les 7 jours précédents » ; « Rien à comparer sur … ». */
export function changeSentence(change: number | null, kind: StatsPeriodKind): string {
    const t = trendOf(change);
    if (t === 'none') return kind === 'AUJOURDHUI' ? 'Rien hier pour comparer.' : 'Rien sur la période précédente pour comparer.';
    if (t === 'flat') return `Autant ${comparedTo(kind)}.`;
    return `${Math.abs(change as number)} % de ${t === 'up' ? 'plus' : 'moins'} ${comparedTo(kind)}.`;
}

export const WATCH_FLAG_LABELS: Record<WatchFlag, string> = {
    ANNULATIONS: 'Beaucoup de refus ou d’annulations',
    SANS_REPONSE: 'Beaucoup de commandes sans réponse',
    ABSENCES: 'Beaucoup de clients absents',
    SIGNALEMENTS: 'Beaucoup de signalements',
};

/** Phrase de l'heure de pointe : « Votre heure la plus chargée : vendredi 20 h. » */
export function peakSentence(d: StatsDetail, you = true): string | null {
    const slot = d.peak.slot;
    if (!slot || slot.orders <= 0) return null;
    return `${you ? 'Votre heure la plus chargée' : 'L’heure la plus chargée'} : ${weekdayName(slot.weekday)} ${hourLabel(slot.hour)}.`;
}

export function plural(n: number, one: string, many: string): string {
    return Math.abs(n) >= 2 ? many : one;
}

// ─────────────────────────────────────────────────────────────────────────────
// Conseils concrets tirés des chiffres (comparaisons à des seuils, aucun calcul de montant)
// ─────────────────────────────────────────────────────────────────────────────

export type AdviceTone = 'warning' | 'info' | 'success';

export interface Advice {
    id: string;
    tone: AdviceTone;
    text: string;
    /** Page de l'espace partenaire où agir. */
    href?: string;
    action?: string;
}

/**
 * Trois conseils au plus, du plus urgent au moins urgent, pour la partenaire. `formatAmount` met en forme un montant
 * servi par la base (espèces à remettre), sans le recalculer.
 */
export function partnerAdvice(s: OrderStats, formatAmount: (n: number) => string): Advice[] {
    const d = s.detail;
    const o = d.outcomes;
    const out: Advice[] = [];
    const span = s.period.kind === 'AUJOURDHUI' ? 'aujourd’hui' : s.period.kind === '7J' ? 'cette semaine' : 'sur la période';
    if (o.no_response > 0) {
        out.push({
            id: 'sans-reponse', tone: 'warning', href: '/partner/orders', action: 'Ouvrir les commandes',
            text: `${o.no_response} ${plural(o.no_response, 'commande sans réponse', 'commandes sans réponse')} ${span} : quand vous êtes débordé, pensez à la pause de 15 minutes.`,
        });
    }
    const toRemit = d.couriers.filter((c) => c.to_remit > 0);
    if (toRemit.length > 0) {
        const biggest = toRemit.reduce((a, b) => (b.to_remit > a.to_remit ? b : a));
        out.push({
            id: 'especes', tone: 'warning', href: '/partner/orders/livreurs', action: 'Voir les livreurs',
            text: toRemit.length === 1
                ? `${biggest.name} a encore ${formatAmount(biggest.to_remit)} en espèces à vous remettre : confirmez la remise dès réception.`
                : `${toRemit.length} livreurs ont encore des espèces à vous remettre (dont ${formatAmount(biggest.to_remit)} pour ${biggest.name}).`,
        });
    }
    if (o.refused >= 2 && o.refused_pct >= 10) {
        out.push({
            id: 'refus', tone: 'warning', href: '/partner/products', action: 'Ouvrir le catalogue',
            text: `${o.refused} commandes refusées (${o.refused_pct} %) : quand un plat manque, mettez-le en rupture en un geste pour éviter les refus.`,
        });
    }
    if (d.times.delivery_orders >= 3 && d.times.late_pct >= 20) {
        out.push({
            id: 'retards', tone: 'warning',
            text: `${d.times.late} ${plural(d.times.late, 'commande remise', 'commandes remises')} plus de 10 minutes après l’heure prévue : prévoyez un temps de préparation un peu plus long aux heures chargées.`,
        });
    }
    if (o.absent >= 2 && o.absent_pct >= 10) {
        out.push({
            id: 'absents', tone: 'info',
            text: `${o.absent} clients absents ou commandes non retirées : le paiement en ligne avant la préparation vous protège de ces pertes.`,
        });
    }
    if (d.times.response_minutes !== null && d.times.response_orders >= 3 && d.times.response_minutes > 5) {
        out.push({
            id: 'reponse', tone: 'info',
            text: `Vous répondez en ${d.times.response_minutes} min en moyenne : une réponse en moins de 5 minutes rassure les clients.`,
        });
    }
    if (d.products.unsold > 0 && d.products.sold > 0) {
        const names = d.products.unsold_names.slice(0, 2).map((n) => `« ${n} »`).join(' et ');
        out.push({
            id: 'invendus', tone: 'info', href: '/partner/products', action: 'Ouvrir le catalogue',
            text: d.products.unsold === 1
                ? `${names} n’a pas été commandé ${span} : une photo ou une description peut le relancer.`
                : `${d.products.unsold} plats n’ont pas été commandés ${span}, dont ${names} : une photo ou une description peut les relancer.`,
        });
    }
    const peak = d.peak.slot;
    if (peak && peak.orders >= 3) {
        out.push({
            id: 'pointe', tone: 'success',
            text: `C’est le ${weekdayName(peak.weekday)} vers ${hourLabel(peak.hour)} que vous recevez le plus de commandes : prévoyez du renfort en cuisine.`,
        });
    }
    return out.slice(0, 3);
}
