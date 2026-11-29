import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { adminStats, statsQuery, statsRefusal } from '@/lib/orders/stats-server';
import { statementFileName, statementWorkbook } from '@/lib/orders/stats-workbook';
import { XLSX_CONTENT_TYPE } from '@/lib/orders/xlsx-writer';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/orders/stats/export?… (mêmes paramètres que /api/admin/orders/stats) — lot 12e-1 : relevé de la période en
 * fichier tableur (.xlsx), avec la feuille des établissements ; droit payments.read ; jamais un code ni une donnée de client.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'payments.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const r = await adminStats(auth.user!.id, statsQuery(req.nextUrl.searchParams), 'RELEVE');
        if (!r.ok) return statsRefusal(r);
        const file = statementWorkbook(r.stats, 'admin');
        return new NextResponse(new Uint8Array(file), {
            status: 200,
            headers: {
                'Content-Type': XLSX_CONTENT_TYPE,
                'Content-Disposition': `attachment; filename="${statementFileName(r.stats)}"`,
                'Cache-Control': 'no-store',
            },
        });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/orders/stats/export', err, { message: 'Relevé momentanément indisponible.', code: 'STATS_EXPORT_UNAVAILABLE', status: 500 });
    }
}
