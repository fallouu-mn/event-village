import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { guardFeature } from '@/lib/features/flags';
import { partnerStats, statsQuery, statsRefusal } from '@/lib/orders/stats-server';
import { statementFileName, statementWorkbook } from '@/lib/orders/stats-workbook';
import { XLSX_CONTENT_TYPE } from '@/lib/orders/xlsx-writer';

export const dynamic = 'force-dynamic';

/**
 * GET /api/partner/orders/stats/export?… (mêmes paramètres que /api/partner/orders/stats) — lot 12e-1 : relevé de la période
 * en fichier tableur (.xlsx) : résumé, par jour, plats, heures, livreurs ; libellés en français, montants en F CFA tels que
 * servis par la base (order_stats_partner, détail RELEVE), jamais un code ni une donnée de client.
 */
export async function GET(request: NextRequest) {
    try {
        const activeSession = await requireActiveSession(request);
        if (activeSession.response) return activeSession.response;
        const closed = await guardFeature('orders', '/api/partner/orders/stats/export');
        if (closed) return closed;
        const user = activeSession.user;
        if (!user || !serverIsPartner(user)) {
            return NextResponse.json({ error: 'Accès non autorisé.' }, { status: 403 });
        }
        const r = await partnerStats(user.id, statsQuery(request.nextUrl.searchParams), 'RELEVE');
        if (!r.ok) return statsRefusal(r);
        const file = statementWorkbook(r.stats, 'partner');
        return new NextResponse(new Uint8Array(file), {
            status: 200,
            headers: {
                'Content-Type': XLSX_CONTENT_TYPE,
                'Content-Disposition': `attachment; filename="${statementFileName(r.stats)}"`,
                'Cache-Control': 'no-store',
            },
        });
    } catch (error: unknown) {
        return apiFailure('GET /api/partner/orders/stats/export', error, { message: 'Relevé momentanément indisponible.', code: 'STATS_EXPORT_UNAVAILABLE', status: 500 });
    }
}
