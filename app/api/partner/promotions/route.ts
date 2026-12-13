import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { promotionPartnerBody, promotionSalesReport } from '@/lib/promotions/mise-en-avant-view';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/partner/promotions[?event=<id>] — mises en avant de l'organisateur connecté (lot 13b). Une seule lecture en
 * base (promotion_partner_view, au rôle de service seul) : forfaits visibles, commandes de SA fiche (jamais celles d'une
 * autre : la fiche est retrouvée par le compte de la session), mises en avant en cours, et pour un événement de sa fiche
 * l'éligibilité et le calendrier des 61 prochains jours. Un événement d'une autre fiche n'est jamais renvoyé.
 */
export async function GET(request: NextRequest) {
    const session = await requireActiveSession(request);
    if (session.response) return session.response;
    const user = session.user;
    if (!user || !serverIsPartner(user)) {
        return NextResponse.json({ error: 'Accès réservé aux organisateurs.', code: 'NOT_PARTNER' }, { status: 403 });
    }
    const eventParam = request.nextUrl.searchParams.get('event');
    if (eventParam !== null && !UUID.test(eventParam)) {
        return NextResponse.json({ error: 'Événement introuvable.', code: 'EVENT_NOT_FOUND' }, { status: 404 });
    }
    try {
        const { data, error } = await getServiceRoleClient().rpc('promotion_partner_view', { p: { user_id: user.id, event_id: eventParam } });
        if (error) throw new Error(error.message);
        const v = data as Record<string, unknown> | null;
        if (!v || v.ok !== true) {
            return NextResponse.json({ error: 'Profil organisateur introuvable.', code: 'PARTNER_NOT_FOUND' }, { status: 404 });
        }
        const body = promotionPartnerBody(v);
        // Lot « Finitions » : bilan des mises en avant en cours ou terminées (lecture seule, même durée avant).
        if (eventParam === null) {
            try {
                const { data: report, error: reportError } = await getServiceRoleClient().rpc('promotion_sales_report', { p: { user_id: user.id } });
                if (reportError) console.error('[GET /api/partner/promotions] bilan :', reportError.message);
                else body.salesReport = promotionSalesReport(report as Record<string, unknown> | null);
            } catch (err) {
                console.error('[GET /api/partner/promotions] bilan :', err instanceof Error ? err.message : String(err));
            }
        }
        if (eventParam !== null && body.event === null) {
            return NextResponse.json({ error: 'Événement introuvable.', code: 'EVENT_NOT_FOUND' }, { status: 404 });
        }
        return NextResponse.json(body, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        console.error(`[GET /api/partner/promotions] compte ${user.id} :`, err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Mise en avant momentanément indisponible.', code: 'PROMOTION_UNAVAILABLE' }, { status: 500 });
    }
}
