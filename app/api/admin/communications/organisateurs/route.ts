import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { campaignFailure, campaignRpc, NO_STORE } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — GET /api/admin/communications/organisateurs : campagnes de tous les organisateurs (super-administrateur :
 * la base refuse tout autre compte), avec leurs états et leurs nombres, pour les suivre et en suspendre une
 * (POST ./<id>/controle { action: SUSPEND }). Jamais la liste des destinataires.
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const list = await campaignRpc<{ campaigns: unknown[] }>('campaign_list', { actor_id: auth.user!.id, scope: 'PARTNERS' });
        return NextResponse.json({ success: true, campaigns: list.campaigns }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/admin/communications/organisateurs', err, { message: 'Campagnes momentanément indisponibles.', code: 'CAMPAIGNS_UNAVAILABLE' });
    }
}
