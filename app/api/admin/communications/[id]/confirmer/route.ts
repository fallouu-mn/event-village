import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { requireAdminIdentity } from '@/lib/admin/identity-check';
import { PublicError } from '@/lib/api/public-error';
import {
    campaignFailure, campaignRpc, checkCampaignText, ConfirmSchema, moderationRules, NO_STORE, readCampaignBody, UUID_RE,
} from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/admin/communications/<id>/confirmer { mode: NOW | SCHEDULE, scheduled_at? } : envoi d'une campagne
 * d'Event Village, maintenant ou programmé. Confirmation par le code de sécurité existant (mot de passe et code
 * administrateur récents : requireAdminIdentity, revérifiés par la base avec la session et l'appareil). Le texte repasse
 * la modération avec les réglages du moment ; la base contrôle la plage d'envoi, le budget mensuel des SMS (refus avant
 * tout envoi), fige les destinataires et journalise (public.campaign_confirm).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    const { id } = await context.params;
    try {
        if (!UUID_RE.test(id)) throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, ConfirmSchema);
        const identity = await requireAdminIdentity(req, auth.user!.id);
        if (!identity.ok) return identity.response;
        const { data: c, error } = await getServiceRoleClient()
            .from('campaigns').select('kind, title, message, sms_text, channels, sender_profile').eq('id', id).maybeSingle();
        if (error) throw new Error(`campagne : ${error.message}`);
        if (!c || c.kind !== 'EV') throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const rules = await moderationRules();
        checkCampaignText({ title: c.title, message: c.message, sms_text: c.sms_text, channels: c.channels ?? [] }, String(c.sender_profile ?? ''), rules);
        const result = await campaignRpc('campaign_confirm', {
            actor_id: auth.user!.id, campaign_id: id, mode: body.mode,
            ...(body.mode === 'SCHEDULE' ? { scheduled_at: body.scheduled_at ?? null } : {}),
            session_id: identity.sessionId, device_key: identity.deviceKey,
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications/[id]/confirmer', err, { message: 'Envoi de la campagne momentanément impossible.', code: 'CAMPAIGN_CONFIRM_FAILED' });
    }
}
