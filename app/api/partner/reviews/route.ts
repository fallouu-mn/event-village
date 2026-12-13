import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { campaignFailure, NO_STORE } from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot « Finitions » — boîte de réception des avis du prestataire connecté (réponse à donner ou à corriger 48 h).
 * GET : avis d'événements et de lieux de SA fiche seulement (partner_reviews_inbox retrouve la fiche par le compte).
 */
export async function GET(req: NextRequest) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    const user = active.user;
    if (!user || !serverIsPartner(user)) {
        return NextResponse.json({ error: 'Accès réservé aux prestataires.', code: 'NOT_PARTNER' }, { status: 403, headers: NO_STORE });
    }
    try {
        const { data, error } = await getServiceRoleClient().rpc('partner_reviews_inbox', { p: { user_id: user.id } });
        if (error) throw new Error(`avis reçus : ${error.message}`);
        const r = (data ?? {}) as Record<string, unknown>;
        if (r.ok !== true) {
            return NextResponse.json({ error: 'Fiche prestataire introuvable.', code: 'NOT_PARTNER' }, { status: 404, headers: NO_STORE });
        }
        return NextResponse.json({
            success: true,
            event_reviews: Array.isArray(r.event_reviews) ? r.event_reviews : [],
            venue_reviews: Array.isArray(r.venue_reviews) ? r.venue_reviews : [],
        }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/partner/reviews', err, { message: 'Avis momentanément indisponibles.', code: 'REVIEWS_UNAVAILABLE' });
    }
}
