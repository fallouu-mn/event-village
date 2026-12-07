import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { PublicError } from '@/lib/api/public-error';
import { campaignFailure, campaignRpc, ControlSchema, NO_STORE, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/admin/communications/<id>/controle { action, reason? } :
 *  - PAUSE, RESUME, CANCEL : campagne d'Event Village (administrateur qui gère les communications) ;
 *  - SUSPEND : campagne d'un organisateur, super-administrateur seulement, motif obligatoire, mot de passe et code
 *    administrateur récents.
 * La base contrôle l'état, annule ce qui n'est pas encore parti et journalise (public.campaign_control).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    const { id } = await context.params;
    try {
        if (!UUID_RE.test(id)) throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, ControlSchema);
        let identity: { session_id: string; device_key: string } | null = null;
        if (body.action === 'SUSPEND') {
            const check = await requireAdminIdentity(req, auth.user!.id);
            if (!check.ok) return check.response;
            identity = { session_id: check.sessionId, device_key: check.deviceKey };
        }
        const result = await campaignRpc('campaign_control', {
            actor_id: auth.user!.id, campaign_id: id, action: body.action,
            ...(body.reason !== undefined ? { reason: body.reason } : {}),
            ...(identity ?? {}),
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications/[id]/controle', err, { message: 'Action momentanément impossible.', code: 'CAMPAIGN_CONTROL_FAILED' });
    }
}
