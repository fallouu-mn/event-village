import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { adminStats, statsQuery, statsRefusal } from '@/lib/orders/stats-server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/orders/stats?periode=…&du=&au=&partenaire=&etablissement= — lot 12e-1 : statistiques des commandes de toute
 * la plateforme, filtrables par partenaire et par établissement, établissements à surveiller en tête ; droit payments.read
 * (vérifié ici et en base : order_stats_admin). Aucune donnée de client. Pas d'interrupteur : l'équipe garde la vue des
 * commandes passées service fermé (comme /api/admin/orders).
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const r = await adminStats(auth.user!.id, statsQuery(req.nextUrl.searchParams), 'ECRAN');
        if (!r.ok) return statsRefusal(r);
        return NextResponse.json({ success: true, stats: r.stats }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/orders/stats', err, { message: 'Statistiques momentanément indisponibles.', code: 'STATS_UNAVAILABLE', status: 500 });
    }
}
