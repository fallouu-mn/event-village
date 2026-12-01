import { NextRequest, NextResponse } from 'next/server';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { refuseUnlessCron } from '@/lib/security/cron-auth';
import { purgePartnerDocuments } from '@/lib/retention/partner-documents.server';

export const dynamic = 'force-dynamic';

/**
 * Lot « Légal B » (G11, G12, G13, G15) — durées de conservation de la partie 6 de la politique de confidentialité,
 * appliquées chaque heure (tâche ev_retention, supabase/ops/schedule-crons.sql ; idempotentes). Protégée par CRON_SECRET.
 *  1. retention_purge : toutes les purges en base, idempotentes, avec leur compte rendu (nombre de lignes par purge,
 *     jamais leur contenu, table retention_purge_runs) ;
 *  2. pièces des partenaires : fichiers retirés par l'API de stockage, puis lignes.
 * La réponse ne donne que des nombres.
 */
async function run(req: NextRequest) {
    const refused = refuseUnlessCron(req);
    if (refused) return refused;
    const { data, error } = await rpcWithRetry<{ ok?: boolean; counts?: Record<string, number> }>('retention_purge', {});
    if (error || data?.ok !== true) {
        console.error('[cron retention] purges impossibles :', error?.message ?? JSON.stringify(data));
        return NextResponse.json({ error: 'Purges impossibles.' }, { status: 500 });
    }
    let documents: { files: number; uploads: number; partners: number };
    try {
        documents = await purgePartnerDocuments();
    } catch (err) {
        console.error('[cron retention] pièces des partenaires :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ ok: false, counts: data.counts, error: 'Pièces des partenaires non retirées.' }, { status: 500 });
    }
    return NextResponse.json({ ok: true, counts: data.counts, partner_documents: documents });
}

export const GET = run;
export const POST = run;
