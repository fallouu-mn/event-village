import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { buildReceiptPdf } from '@/lib/legal/receipt-pdf';
import type { Receipt } from '@/lib/legal/receipt';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/payments/<paiement>/receipt[?format=pdf] — lot « Légal A » (G5) : reçu d'un paiement abouti, pour son seul
 * propriétaire (session : cookie ou jeton). Contenu préparé en base (payment_receipt) : vendeur, détail, frais de
 * service, total, TVA selon le réglage, moyen de paiement, numéros, date, identité d'Event Village. Le paramètre porte
 * l'identifiant du paiement (même nom de dossier que /status et /cancel). 404 si le paiement n'existe pas, n'est pas au
 * compte ou n'a pas abouti (jamais de différence visible entre ces cas).
 */
export async function GET(req: NextRequest, ctx: { params: Promise<{ transactionId: string }> }) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    const { transactionId: paymentId } = await ctx.params;
    if (!UUID.test(paymentId)) return NextResponse.json({ error: 'Reçu introuvable.', code: 'NOT_FOUND' }, { status: 404 });
    const { data, error } = await getServiceRoleClient().rpc('payment_receipt', { p_payment: paymentId, p_user: session.user.id });
    if (error) {
        console.error('[GET /api/payments/receipt] lecture impossible :', error.message);
        return NextResponse.json({ error: 'Reçu momentanément indisponible. Réessayez dans un instant.', code: 'RECEIPT_UNAVAILABLE' }, { status: 503 });
    }
    const r = data as (Receipt | { ok: false; code?: string; message?: string }) | null;
    if (!r || r.ok !== true) {
        return NextResponse.json({ error: (r && 'message' in r && r.message) || 'Reçu introuvable.', code: 'NOT_FOUND' }, { status: 404 });
    }
    if (req.nextUrl.searchParams.get('format') === 'pdf') {
        const pdf = buildReceiptPdf(r);
        return new NextResponse(new Uint8Array(pdf), {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="recu-${r.receipt_number}.pdf"`,
                'Cache-Control': 'private, no-store',
            },
        });
    }
    return NextResponse.json(r, { headers: { 'Cache-Control': 'private, no-store' } });
}
