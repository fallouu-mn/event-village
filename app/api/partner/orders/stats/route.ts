import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { guardFeature } from '@/lib/features/flags';
import { partnerStats, statsQuery, statsRefusal } from '@/lib/orders/stats-server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/partner/orders/stats?periode=aujourdhui|7j|30j|mois|dates&du=&au=&etablissement= — lot 12e-1 : statistiques des
 * commandes des établissements de la partenaire de la session (un ou tous), calculées en base (order_stats_partner :
 * propriétaire vérifié, période de 366 jours au plus, heure de Dakar) ; aucun montant calculé ici ni dans le navigateur,
 * aucune donnée de client. Session d'abord, puis interrupteur des commandes (404 si le service est fermé).
 */
export async function GET(request: NextRequest) {
    try {
        const activeSession = await requireActiveSession(request);
        if (activeSession.response) return activeSession.response;
        const closed = await guardFeature('orders', '/api/partner/orders/stats');
        if (closed) return closed;
        const user = activeSession.user;
        if (!user || !serverIsPartner(user)) {
            return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 403 });
        }
        const r = await partnerStats(user.id, statsQuery(request.nextUrl.searchParams), 'ECRAN');
        if (!r.ok) return statsRefusal(r);
        return NextResponse.json({ success: true, stats: r.stats }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error: unknown) {
        return apiFailure('GET /api/partner/orders/stats', error, { message: 'Statistiques momentanément indisponibles.', code: 'STATS_UNAVAILABLE', status: 500 });
    }
}
