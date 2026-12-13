import { NextRequest, NextResponse } from 'next/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { permissionMissingResponse, verifyAdminAuth } from '@/lib/admin/admin-auth';
import { apiFailure } from '@/lib/api/public-error';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e + lot « Finitions » — avis des clients, pour l'administration (super-administrateur, ou administrateur qui
 * valide les partenaires) : les 100 derniers avis d'événements, de salles et d'établissements, visibles et masqués,
 * et les 100 dernières réponses des prestataires. L'auteur n'est montré que par prénom et initiale.
 */
type Row = Record<string, unknown>;

function authorOf(u: Row | null | undefined): string {
    const first = typeof u?.first_name === 'string' && u.first_name.trim() ? u.first_name.trim() : 'Client';
    const last = typeof u?.last_name === 'string' && u.last_name.trim() ? ` ${u.last_name.trim().charAt(0).toUpperCase()}.` : '';
    return `${first}${last}`;
}

export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    const perms = auth.permissions ?? [];
    if (!auth.user!.roles.includes('SUPERADMIN') && !perms.includes('partners.validate')) {
        return permissionMissingResponse('partners.validate');
    }
    try {
        const db = getServiceRoleClient();
        const [ev, lieu, rep] = await Promise.all([
            db.from('partner_reviews')
                .select('id, rating, comment, status, hidden_reason, created_at, partners(commercial_name, slug), events(title), users!partner_reviews_user_id_fkey(first_name, last_name)')
                .order('created_at', { ascending: false }).limit(100),
            db.from('venue_reviews')
                .select('id, rating, comment, status, hidden_reason, created_at, target_kind, hall_id, venue_id, partners(commercial_name, slug), users!venue_reviews_user_id_fkey(first_name, last_name)')
                .order('created_at', { ascending: false }).limit(100),
            db.from('review_replies')
                .select('id, body, status, hidden_reason, created_at, partner_review_id, venue_review_id, partner_id')
                .order('created_at', { ascending: false }).limit(100),
        ]);
        if (ev.error) throw new Error(`avis : ${ev.error.message}`);
        if (lieu.error) throw new Error(`avis de lieux : ${lieu.error.message}`);
        if (rep.error) throw new Error(`réponses : ${rep.error.message}`);

        const reviews = (ev.data ?? []).map((r) => {
            const row = r as unknown as Row;
            const p = (row.partners ?? {}) as Row;
            const e = (row.events ?? {}) as Row;
            return {
                id: row.id, rating: row.rating, comment: row.comment ?? null, status: row.status, hiddenReason: row.hidden_reason ?? null,
                createdAt: row.created_at, partnerName: p.commercial_name ?? 'Partenaire', partnerSlug: p.slug ?? null,
                eventTitle: e.title ?? '', author: authorOf(row.users as Row | undefined),
            };
        });

        const lieuRows = (lieu.data ?? []) as unknown as Row[];
        const hallIds = lieuRows.map((r) => r.hall_id).filter((v): v is string => typeof v === 'string');
        const venueIds = lieuRows.map((r) => r.venue_id).filter((v): v is string => typeof v === 'string');
        const [hallsRes, venuesRes] = await Promise.all([
            hallIds.length ? db.from('halls').select('id, name').in('id', hallIds) : Promise.resolve({ data: [] as Row[] }),
            venueIds.length ? db.from('venues').select('id, name').in('id', venueIds) : Promise.resolve({ data: [] as Row[] }),
        ]);
        const placeNames = new Map<string, string>();
        for (const h of (hallsRes.data ?? []) as Row[]) placeNames.set(String(h.id), String(h.name ?? ''));
        for (const v of (venuesRes.data ?? []) as Row[]) placeNames.set(String(v.id), String(v.name ?? ''));

        const venueReviews = lieuRows.map((row) => {
            const p = (row.partners ?? {}) as Row;
            const placeId = typeof row.hall_id === 'string' ? row.hall_id : typeof row.venue_id === 'string' ? row.venue_id : '';
            return {
                id: row.id, rating: row.rating, comment: row.comment ?? null, status: row.status, hiddenReason: row.hidden_reason ?? null,
                createdAt: row.created_at, partnerName: p.commercial_name ?? 'Partenaire', partnerSlug: p.slug ?? null,
                placeName: placeNames.get(placeId) ?? '', targetKind: row.target_kind ?? '',
                author: authorOf(row.users as Row | undefined),
            };
        });

        const replies = ((rep.data ?? []) as unknown as Row[]).map((row) => ({
            id: row.id, body: row.body, status: row.status, hiddenReason: row.hidden_reason ?? null,
            createdAt: row.created_at,
            reviewKind: row.partner_review_id ? 'Événement' : 'Lieu',
        }));

        return NextResponse.json({ ok: true, reviews, venueReviews, replies }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return apiFailure('GET /api/admin/reviews', err, { message: 'Avis momentanément indisponibles.', code: 'REVIEWS_UNAVAILABLE' });
    }
}
