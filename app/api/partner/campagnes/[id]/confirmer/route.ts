import { requireActiveSession } from '@/lib/auth/session';
import { NextRequest, NextResponse } from 'next/server';
import { PublicError } from '@/lib/api/public-error';
import {
    campaignFailure, campaignRpc, checkCampaignText, ConfirmSchema, moderationRules, NO_STORE, partnerContacts, partnerSession,
    readCampaignBody, UUID_RE,
} from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — POST /api/partner/campagnes/<id>/confirmer { mode: NOW | SCHEDULE, scheduled_at? } : envoi d'une campagne de
 * l'organisateur. Texte remodéré avec les réglages du moment ; la base contrôle la propriété, la plage d'envoi en vigueur
 * (réglée par le super-administrateur, jamais par l'organisateur), une campagne par semaine (réglable), le quota de SMS,
 * puis fige les destinataires (public.campaign_confirm).
 */
export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    const { id } = await context.params;
    try {
        if (!UUID_RE.test(id)) throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, ConfirmSchema);
        const { data: c, error } = await getServiceRoleClient()
            .from('campaigns').select('kind, title, message, sms_text, channels, sender_profile').eq('id', id).maybeSingle();
        if (error) throw new Error(`campagne : ${error.message}`);
        if (!c || c.kind !== 'PARTNER') throw new PublicError('Campagne introuvable.', 'NOT_FOUND', 404);
        const rules = await moderationRules(await partnerContacts(session.userId));
        checkCampaignText({ title: c.title, message: c.message, sms_text: c.sms_text, channels: c.channels ?? [] }, String(c.sender_profile ?? ''), rules);
        const result = await campaignRpc('campaign_confirm', {
            actor_id: session.userId, campaign_id: id, mode: body.mode,
            ...(body.mode === 'SCHEDULE' ? { scheduled_at: body.scheduled_at ?? null } : {}),
        });
        return NextResponse.json({ success: true, result }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/partner/campagnes/[id]/confirmer', err, { message: 'Envoi momentanément impossible.', code: 'CAMPAIGN_CONFIRM_FAILED' });
    }
}
