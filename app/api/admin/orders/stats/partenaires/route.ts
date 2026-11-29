import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { searchPartners, statsRefusal } from '@/lib/orders/stats-server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/orders/stats/partenaires?q= — lot 12e-1, correctifs après contre-vérification (T2) : recherche d'une
 * partenaire pour les filtres des statistiques des commandes, au lieu d'une liste coupée à 500 (order_partners_search :
 * 20 résultats au plus, nom et établissements qui prennent ou ont pris des commandes ; aucune donnée de client). Droit
 * payments.read, vérifié ici et en base.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const r = await searchPartners(auth.user!.id, req.nextUrl.searchParams.get('q') ?? '');
        if (!r.ok) return statsRefusal(r);
        return NextResponse.json({ success: true, partners: r.items }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/orders/stats/partenaires', err, { message: 'Recherche momentanément indisponible.', code: 'PARTNER_SEARCH_UNAVAILABLE', status: 500 });
    }
}
