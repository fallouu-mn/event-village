import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminRecord } from '@/lib/admin/consultation-log';
import { PARTNER_SHEET_COLUMNS } from '@/lib/admin/partner-sheet';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET /api/admin/partners/[id] — lot B2 (décision 3) : dossier d'un partenaire, demandé à chaque ouverture par l'écran
 * « Partenaires ». Droit partners.read, comme la liste ; l'ouverture est écrite au journal (PARTNER_RECORD_VIEWED) AVANT que le
 * dossier soit servi : sans journal, pas de dossier.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'partners.read' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const { id } = await params;
        const notFound = NextResponse.json({ error: 'Partenaire introuvable.', code: 'PARTNER_NOT_FOUND' }, { status: 404, headers: NO_STORE });
        if (!UUID_RE.test(id)) return notFound;
        const { data: partner, error } = await getServiceRoleClient().from('partners').select(PARTNER_SHEET_COLUMNS).eq('id', id).maybeSingle();
        if (error) throw new Error(`lecture du dossier : ${error.message}`);
        if (!partner) return notFound;
        await logAdminRecord(auth.user!, 'PARTNER', { type: 'partners', id }, 'DOSSIER');
        return NextResponse.json({ success: true, partner }, { headers: NO_STORE });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/partners/[id]', err, { message: 'Le dossier n’a pas pu être ouvert. Réessayez dans un instant.', code: 'PARTNER_UNAVAILABLE' });
    }
}
