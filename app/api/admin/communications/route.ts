import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { PublicError } from '@/lib/api/public-error';
import {
    AudienceSchema, campaignFailure, campaignRpc, channelsField, checkCampaignText, moderationRules, NO_STORE, readCampaignBody, textFields, UUID_RE,
} from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — campagnes d'Event Village (cahier § 120-126), administrateurs qui gèrent les communications
 * (communications.manage) et super-administrateur.
 *
 * GET : campagnes d'Event Village (états, prévus, envoyés, échoués, désabonnements), jamais la liste des destinataires.
 * POST : brouillon (création, ou modification avec campaign_id) : titre, message, texte du SMS (si SMS), canaux, émetteur,
 *   destinataires et filtres. Modération (mots interdits, liens hors des domaines autorisés) et SMS d'un seul segment
 *   contrôlés ici ; la base revérifie le compte, l'émetteur, les longueurs, puis enregistre et journalise
 *   (public.campaign_save). Aucun envoi ici : l'envoi se confirme par POST /api/admin/communications/<id>/confirmer.
 */

const SaveSchema = z.object({
    campaign_id: z.string().regex(UUID_RE, 'Campagne inconnue.').optional(),
    ...textFields,
    channels: channelsField,
    sender_id: z.string({ message: 'Choisissez un émetteur.' }).regex(UUID_RE, 'Choisissez un émetteur de la liste.'),
    audience: AudienceSchema,
}).strict();

export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const list = await campaignRpc<{ campaigns: unknown[] }>('campaign_list', { actor_id: auth.user!.id, scope: 'EV' });
        return NextResponse.json({ success: true, campaigns: list.campaigns }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/admin/communications', err, { message: 'Campagnes momentanément indisponibles.', code: 'CAMPAIGNS_UNAVAILABLE' });
    }
}

export async function POST(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'communications.manage' });
    if (!auth.authorized) return auth.errorResponse!;
    try {
        const body = await readCampaignBody(req, SaveSchema);
        const { data: sender, error: senderErr } = await getServiceRoleClient()
            .from('campaign_senders').select('name, hidden').eq('id', body.sender_id).maybeSingle();
        if (senderErr) throw new Error(`émetteur : ${senderErr.message}`);
        if (!sender || sender.hidden) throw new PublicError('Choisissez un émetteur de la liste.', 'INVALID_SENDER', 400);
        const rules = await moderationRules();
        const { smsText } = checkCampaignText(body, String(sender.name), rules);
        const saved = await campaignRpc<{ campaign_id: string; status: string }>('campaign_save', {
            actor_id: auth.user!.id,
            kind: 'EV',
            ...(body.campaign_id ? { campaign_id: body.campaign_id } : {}),
            title: body.title,
            message: body.message,
            sms_text: smsText,
            channels: body.channels,
            sender_id: body.sender_id,
            audience: body.audience,
        });
        return NextResponse.json({ success: true, campaign_id: saved.campaign_id, status: saved.status }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/admin/communications', err, { message: 'Enregistrement de la campagne momentanément impossible.', code: 'CAMPAIGN_SAVE_FAILED' });
    }
}
