import { isIsoDay, periodFromParam, type StatsPeriodKind } from '@/lib/orders/stats-types';
import type { StatsInitial } from './OrderStatsView';

type SearchParams = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined): string => (typeof v === 'string' ? v : '');

/** Lot 12e-1 — état de départ de l'écran des statistiques lu dans l'adresse (?periode, du, au, etablissement, partenaire, vue). */
export function statsInitial(sp: SearchParams): StatsInitial {
    const period: StatsPeriodKind = periodFromParam(one(sp.periode) || null);
    const from = one(sp.du);
    const to = one(sp.au);
    return {
        period,
        from: isIsoDay(from) ? from : '',
        to: isIsoDay(to) ? to : '',
        venueId: one(sp.etablissement).slice(0, 64),
        partnerId: one(sp.partenaire).slice(0, 64),
        tab: one(sp.vue).slice(0, 20),
    };
}
