import { requireActiveSession } from '@/lib/auth/session';
import { NextRequest, NextResponse } from 'next/server';
import { PublicError } from '@/lib/api/public-error';
import { campaignFailure, campaignRpc, ControlSchema, NO_STORE, partnerSession, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/partner/campagnes/<id>/controle { action: PAUSE | RESUME | CANCEL } : pause, reprise ou annulation
 * d'une campagne de l'organisateur ; la suspension est réservée au super-administrateur (refus de la base).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    const { id } = await context.params;
    try {
        if (!UUID_RE.test(id)) throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, ControlSchema);
        const result = await campaignRpc('campaign_control', {
            actor_id: session.userId, campaign_id: id, action: body.action,
            ...(body.reason !== undefined ? { reason: body.reason } : {}),
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/partner/campagnes/[id]/controle', err, { message: 'Action momentanément impossible.', code: 'CAMPAIGN_CONTROL_FAILED' });
    }
}
