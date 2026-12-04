import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { publicPlans } from '@/lib/subscriptions/subscription-view';

export const dynamic = 'force-dynamic';

/**
 * GET /api/partner/offres — complément 2 du lot 13b : offres visibles pour un organisateur connecté, quand la page
 * publique des offres est coupée par le super-administrateur (/offres ne les montre alors qu'aux organisateurs).
 */
export async function GET(request: NextRequest) {
    const session = await requireActiveSession(request);
    if (session.response) return session.response;
    const user = session.user;
    if (!user || !serverIsPartner(user)) {
        return NextResponse.json({ error: 'Accès réservé aux organisateurs.', code: 'NOT_PARTNER' }, { status: 403 });
    }
    try {
        return NextResponse.json({ plans: await publicPlans() }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        console.error(`[GET /api/partner/offres] compte ${user.id} :`, err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Offres momentanément indisponibles.', code: 'OFFERS_UNAVAILABLE' }, { status: 500 });
    }
}
