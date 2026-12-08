import { requireActiveSession } from '@/lib/auth/session';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    campaignFailure, campaignRpc, channelsField, checkCampaignText, moderationRules, NO_STORE, partnerContacts, partnerSession,
    readCampaignBody, textFields, UUID_RE,
} from '@/lib/campaigns/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13f-1 — « Écrire à mes clients » (campagnes d'un organisateur).
 *
 * GET (?channels=PUSH,IN_APP… facultatif : nombre de personnes distinctes sur ces canaux) : nombre de clients atteints par
 *   canal (clients des 12 derniers mois qui ont donné leur accord ; jamais leur liste),
 *   quota de SMS du mois, plage d'envoi, limite hebdomadaire, et les campagnes de l'organisateur avec leurs nombres.
 * POST : brouillon (création ou modification) : titre, message, canaux (SMS seulement avec un quota accordé), texte du SMS.
 *   Émetteur : le nom de l'organisateur. Modération comme Event Village, plus : aucun numéro ni adresse e-mail d'une autre
 *   personne (les siens seulement) ; la base refuse en plus le nom complet d'un de ses clients (public.campaign_save).
 */
const SaveSchema = z.object({
    campaign_id: z.string().regex(UUID_RE, 'Campagne inconnue.').optional(),
    ...textFields,
    channels: channelsField,
}).strict();

const CHANNELS = new Set(['IN_APP', 'PUSH', 'EMAIL', 'SMS']);

export async function GET(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    const raw = req.nextUrl.searchParams.get('channels');
    const channels = raw ? Array.from(new Set(raw.split(',').filter((c) => CHANNELS.has(c)))) : [];
    try {
        const [preview, list] = await Promise.all([
            campaignRpc('campaign_preview', { actor_id: session.userId, kind: 'PARTNER', ...(channels.length > 0 ? { channels } : {}) }),
            campaignRpc<{ campaigns: unknown[] }>('campaign_list', { actor_id: session.userId, scope: 'MINE' }),
        ]);
        return NextResponse.json({ success: true, preview, campaigns: list.campaigns }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/partner/campagnes', err, { message: 'Vos campagnes sont momentanément indisponibles.', code: 'CAMPAIGNS_UNAVAILABLE' });
    }
}

export async function POST(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    try {
        const body = await readCampaignBody(req, SaveSchema);
        const preview = await campaignRpc<{ partner_name?: string }>('campaign_preview', { actor_id: session.userId, kind: 'PARTNER', channels: body.channels });
        const rules = await moderationRules(await partnerContacts(session.userId));
        const { smsText } = checkCampaignText(body, String(preview.partner_name ?? ''), rules);
        const saved = await campaignRpc<{ campaign_id: string; status: string }>('campaign_save', {
            actor_id: session.userId, kind: 'PARTNER',
            ...(body.campaign_id ? { campaign_id: body.campaign_id } : {}),
            title: body.title, message: body.message, sms_text: smsText, channels: body.channels,
        });
        return NextResponse.json({ success: true, campaign_id: saved.campaign_id, status: saved.status }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/partner/campagnes', err, { message: 'Enregistrement momentanément impossible.', code: 'CAMPAIGN_SAVE_FAILED' });
    }
}
