/**
 * Lot 12e-1 — statistiques des commandes, côté serveur : paramètres de l'adresse → appel de la base
 * (order_stats_partner, order_stats_admin, rôle de service), refus en français avec le bon statut HTTP.
 * Aucun calcul de montant ici : la réponse de la base est servie telle quelle.
 */
import { NextResponse } from 'next/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { releaseQuota, reserveQuota, type QuotaRule } from '@/lib/security/quota';
import { PERIOD_CHOICES, type OrderStats, type StatsPartnerOption } from '@/lib/orders/stats-types';

export interface StatsQuery {
    period: string;
    from: string | null;
    to: string | null;
    venueId: string | null;
    partnerId: string | null;
    /** « Voir plus » (correctifs après contre-vérification, T2) : listes de l'écran jusqu'à 500 lignes. */
    more: boolean;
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
        more: sp.get('plus') === '1',
    };
}

export type StatsResult = { ok: true; stats: OrderStats } | { ok: false; code: string; message: string; retryAfterSeconds?: number };

/**
 * Correctifs après contre-vérification (T3, décision du 29/11) : quota par compte, mécanisme existant (public.quota_reserve,
 * lib/security/quota.ts) : 300 consultations et 20 relevés par heure. Seules les statistiques SERVIES comptent : une demande refusée par la base
 * (période invalide ou trop longue, établissement d'autrui, droit manquant) rend son unité (quota_release), elle ne coûte
 * qu'un contrôle. Garde indisponible : refus (fail-closed, 503).
 */
export const STATS_QUOTA = { ECRAN: { scope: 'order_stats', max: 300 }, RELEVE: { scope: 'order_stats_export', max: 20 } } as const;
export const STATS_QUOTA_WINDOW_SECS = 3600;
export const TOO_MANY = 'Trop de demandes en peu de temps. Réessayez dans quelques minutes.';

function quotaRule(actorId: string, detail: 'ECRAN' | 'RELEVE'): QuotaRule {
    return { scope: STATS_QUOTA[detail].scope, bucket: actorId, windowSecs: STATS_QUOTA_WINDOW_SECS, max: STATS_QUOTA[detail].max };
}

function statusOf(code: string): number {
    switch (code) {
        case 'TOO_MANY_REQUESTS': return 429;
        case 'QUOTA_UNAVAILABLE': return 503;
        case 'FORBIDDEN': return 403;
        case 'VENUE_NOT_FOUND':
        case 'PARTNER_NOT_FOUND': return 404;
        case 'INVALID_PERIOD':
        case 'PERIOD_TOO_LONG': return 400;
        default: return 409;
    }
}

export function statsRefusal(r: { code: string; message: string; retryAfterSeconds?: number }): NextResponse {
    const headers: Record<string, string> = { 'Cache-Control': 'no-store' };
    if (r.retryAfterSeconds !== undefined) headers['Retry-After'] = String(r.retryAfterSeconds);
    return NextResponse.json({ success: false, error: r.message, code: r.code }, { status: statusOf(r.code), headers });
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

/** Appel sous quota (T3) : unité réservée avant, rendue si la base refuse ou si l'appel échoue. */
async function quotaCall(fn: 'order_stats_partner' | 'order_stats_admin', actorId: string, detail: 'ECRAN' | 'RELEVE',
                         p: Record<string, unknown>): Promise<StatsResult> {
    const rule = quotaRule(actorId, detail);
    const label = detail === 'RELEVE' ? 'relevé des commandes' : 'statistiques des commandes';
    const q = await reserveQuota([rule], label);
    if (!q.allowed) {
        return q.reason === 'EXCEEDED'
            ? { ok: false, code: 'TOO_MANY_REQUESTS', message: TOO_MANY, retryAfterSeconds: q.retryAfterSeconds }
            : { ok: false, code: 'QUOTA_UNAVAILABLE', message: 'Statistiques momentanément indisponibles.' };
    }
    let result: StatsResult;
    try {
        result = await call(fn, p);
    } catch (err) {
        await releaseQuota([rule], label);
        throw err;
    }
    if (!result.ok) await releaseQuota([rule], label);
    return result;
}

/** Statistiques de la partenaire du compte (ses établissements seulement : la base le vérifie). */
export function partnerStats(actorId: string, q: StatsQuery, detail: 'ECRAN' | 'RELEVE'): Promise<StatsResult> {
    return quotaCall('order_stats_partner', actorId, detail, { actor_id: actorId, venue_id: q.venueId, period: q.period, from: q.from, to: q.to, detail, more: q.more });
}

/** Statistiques de la plateforme (droit payments.read : la base le vérifie aussi). */
export function adminStats(actorId: string, q: StatsQuery, detail: 'ECRAN' | 'RELEVE'): Promise<StatsResult> {
    return quotaCall('order_stats_admin', actorId, detail, { actor_id: actorId, partner_id: q.partnerId, venue_id: q.venueId, period: q.period, from: q.from, to: q.to, detail, more: q.more });
}

/** Recherche d'une partenaire pour les filtres de l'administration (T2 : au lieu d'une liste coupée). */
export async function searchPartners(actorId: string, q: string): Promise<{ ok: true; items: StatsPartnerOption[] } | { ok: false; code: string; message: string }> {
    const { data, error } = await getServiceRoleClient().rpc('order_partners_search', { p: { actor_id: actorId, q: q.slice(0, 80) } });
    if (error) throw new Error(`order_partners_search : ${error.message}`);
    const r = data as Record<string, unknown> | null;
    if (!r || r.ok !== true) return { ok: false, code: String(r?.code ?? 'UNKNOWN'), message: String(r?.message ?? 'Recherche momentanément indisponible.') };
    return { ok: true, items: (r.items ?? []) as StatsPartnerOption[] };
}
