import { getServiceRoleClient } from '@/lib/supabase/server';

/**
 * Lot « Finitions » — avis vérifiés des salles et des établissements, lus côté serveur (rôle de service).
 * Une seule fonction de la base (venue_reviews_summary) : avis visibles seulement (moyenne, nombre, derniers avis),
 * prénom et initiale de l'auteur, réponse visible du prestataire sous l'avis. Une panne lève une erreur.
 */

export interface VenueReviewReply {
    id: string;
    body: string;
    createdAt: string;
    updatedAt: string;
}

export interface VenueReviewItem {
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
    author: string;
    targetKind: string;
    placeName: string | null;
    hallId: string | null;
    venueId: string | null;
    reply: VenueReviewReply | null;
}

export interface VenueReviewsSummary {
    count: number;
    average: number | null;
    latest: VenueReviewItem[];
}

type Row = Record<string, unknown>;
const str = (v: unknown): string | null => (typeof v === 'string' && v.trim().length > 0 ? v : null);
const num = (v: unknown): number => (typeof v === 'number' ? v : Number(v ?? 0)) || 0;

function replyOf(v: unknown): VenueReviewReply | null {
    if (!v || typeof v !== 'object') return null;
    const r = v as Row;
    return { id: String(r.id), body: str(r.body) ?? '', createdAt: String(r.created_at), updatedAt: String(r.updated_at) };
}

export async function venueReviewsSummary(p: { hallId?: string; venueId?: string; partnerId?: string; limit?: number }): Promise<VenueReviewsSummary> {
    const { data, error } = await getServiceRoleClient().rpc('venue_reviews_summary', {
        p: { hall_id: p.hallId ?? null, venue_id: p.venueId ?? null, partner_id: p.partnerId ?? null, limit: p.limit ?? 5 },
    });
    if (error) throw new Error(`avis du lieu illisibles : ${error.code ?? ''} ${error.message}`);
    const s = (data ?? {}) as Row;
    return {
        count: num(s.count),
        average: s.average === null || s.average === undefined ? null : num(s.average),
        latest: (Array.isArray(s.latest) ? (s.latest as Row[]) : []).map((r) => ({
            id: String(r.id), rating: num(r.rating), comment: str(r.comment), createdAt: String(r.created_at),
            author: String(r.author ?? 'Client'), targetKind: String(r.target_kind ?? ''),
            placeName: str(r.place_name), hallId: str(r.hall_id), venueId: str(r.venue_id),
            reply: replyOf(r.reply),
        })),
    };
}

/** Réponses visibles aux avis d'événements affichés sur la page publique : { id de l'avis : réponse }. */
export async function partnerReviewReplies(ids: string[]): Promise<Record<string, VenueReviewReply>> {
    if (ids.length === 0) return {};
    const { data, error } = await getServiceRoleClient().rpc('review_replies_for', { p: { partner_review_ids: ids } });
    if (error) throw new Error(`réponses aux avis illisibles : ${error.code ?? ''} ${error.message}`);
    const out: Record<string, VenueReviewReply> = {};
    for (const [key, v] of Object.entries((data ?? {}) as Record<string, unknown>)) {
        const reply = replyOf(v);
        if (reply) out[key] = reply;
    }
    return out;
}
