/**
 * Lot 12e-1 — statistiques des commandes, côté serveur : paramètres de l'adresse → appel de la base
 * (order_stats_partner, order_stats_admin, rôle de service), refus en français avec le bon statut HTTP.
 * Aucun calcul de montant ici : la réponse de la base est servie telle quelle.
 */
import { NextResponse } from 'next/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { PERIOD_CHOICES, type OrderStats } from '@/lib/orders/stats-types';

export interface StatsQuery {
    period: string;
    from: string | null;
    to: string | null;
    venueId: string | null;
    partnerId: string | null;
}

/** ?periode=aujourdhui|7j|30j|mois|dates&du=AAAA-MM-JJ&au=AAAA-MM-JJ&etablissement=…&partenaire=… */
export function statsQuery(sp: URLSearchParams): StatsQuery {
    // Sans période : 7 jours ; période inconnue : transmise, la base la refuse (« Période inconnue. »), jamais remplacée en silence
    const raw = sp.get('periode');
    const known = PERIOD_CHOICES.find((c) => c.param === raw)?.key;
    const kind: string = raw === null || raw === '' ? '7J' : known ?? `INCONNUE-${raw.slice(0, 20)}`;
    const du = sp.get('du');
    const au = sp.get('au');
    // Identifiant mal formé : transmis tel quel, la base répond « introuvable » (jamais ignoré en silence)
    const id = (v: string | null) => (v && v.trim() !== '' ? v.trim().slice(0, 64) : null);
    return {
        period: kind,
        // Date mal formée : transmise telle quelle, la base la refuse avec son message (INVALID_PERIOD)
        from: kind === 'DATES' ? du : null,
        to: kind === 'DATES' ? au : null,
        venueId: id(sp.get('etablissement')),
        partnerId: id(sp.get('partenaire')),
    };
}

export type StatsResult = { ok: true; stats: OrderStats } | { ok: false; code: string; message: string };

function statusOf(code: string): number {
    switch (code) {
        case 'FORBIDDEN': return 403;
        case 'VENUE_NOT_FOUND':
        case 'PARTNER_NOT_FOUND': return 404;
        case 'INVALID_PERIOD':
        case 'PERIOD_TOO_LONG': return 400;
        default: return 409;
    }
}

export function statsRefusal(r: { code: string; message: string }): NextResponse {
    return NextResponse.json({ success: false, error: r.message, code: r.code }, { status: statusOf(r.code), headers: { 'Cache-Control': 'no-store' } });
}

async function call(fn: 'order_stats_partner' | 'order_stats_admin', p: Record<string, unknown>): Promise<StatsResult> {
    const { data, error } = await getServiceRoleClient().rpc(fn, { p });
    if (error) throw new Error(`${fn} : ${error.message}`);
    const r = data as Record<string, unknown> | null;
    if (!r || r.ok !== true) {
        return { ok: false, code: String(r?.code ?? 'UNKNOWN'), message: String(r?.message ?? 'Statistiques momentanément indisponibles.') };
    }
    const { ok: _ok, ...stats } = r;
    return { ok: true, stats: stats as unknown as OrderStats };
}

/** Statistiques de la partenaire du compte (ses établissements seulement : la base le vérifie). */
export function partnerStats(actorId: string, q: StatsQuery, detail: 'ECRAN' | 'RELEVE'): Promise<StatsResult> {
    return call('order_stats_partner', { actor_id: actorId, venue_id: q.venueId, period: q.period, from: q.from, to: q.to, detail });
}

/** Statistiques de la plateforme (droit payments.read : la base le vérifie aussi). */
export function adminStats(actorId: string, q: StatsQuery, detail: 'ECRAN' | 'RELEVE'): Promise<StatsResult> {
    return call('order_stats_admin', { actor_id: actorId, partner_id: q.partnerId, venue_id: q.venueId, period: q.period, from: q.from, to: q.to, detail });
}
