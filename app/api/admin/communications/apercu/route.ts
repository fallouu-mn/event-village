import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { AudienceSchema, campaignFailure, campaignRpc, channelsField, NO_STORE, readCampaignBody } from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/admin/communications/apercu { audience, channels? } : nombre exact de personnes par canal (seules
 * celles qui acceptent ce canal, compte actif, accord donné, numéro ou adresse vérifié), nombre de SMS et coût estimé,
 * budget du mois, plage d'envoi en vigueur (public.campaign_preview). Jamais la liste des personnes.
 */
const PreviewSchema = z.object({ audience: AudienceSchema, channels: channelsField.optional() }).strict();

export async function POST(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const body = await readCampaignBody(req, PreviewSchema);
        const preview = await campaignRpc('campaign_preview', {
            actor_id: auth.user!.id, kind: 'EV', audience: body.audience, ...(body.channels ? { channels: body.channels } : {}),
        });
        return NextResponse.json({ success: true, preview }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications/apercu', err, { message: 'Destinataires momentanément indisponibles.', code: 'RECIPIENTS_UNAVAILABLE' });
    }
}
