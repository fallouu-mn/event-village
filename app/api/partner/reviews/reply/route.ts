import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';
import { checkPublicTexts, pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot « Finitions » — réponse du prestataire à un avis.
 * POST { partner_review_id? xor venue_review_id?, body } : une seule réponse publique par avis, modérée ;
 * l'auteur est prévenu par la cloche et le push (base). PATCH { reply_id, body } : correction pendant 48 heures.
 */
const Uuid = z.string().trim().regex(UUID_RE, 'Identifiant illisible.');
const ReplySchema = z.object({
    partner_review_id: Uuid.nullable().optional(),
    venue_review_id: Uuid.nullable().optional(),
    body: z.string().trim().min(1, 'Écrivez votre réponse.').max(500, 'Votre réponse fait 500 caractères au plus.'),
}).strict().refine((v) => (v.partner_review_id ?? null) !== (v.venue_review_id ?? null), { message: 'Choisissez l’avis auquel répondre.', path: ['partner_review_id'] });

const UpdateSchema = z.object({
    reply_id: Uuid,
    body: z.string().trim().min(1, 'Écrivez votre réponse.').max(500, 'Votre réponse fait 500 caractères au plus.'),
}).strict();

async function partnerGate(req: NextRequest) {
    const active = await requireActiveSession(req);
    if (active.response) return { response: active.response };
    if (!active.user || !serverIsPartner(active.user)) {
        return { response: NextResponse.json({ error: 'Accès réservé aux prestataires.', code: 'NOT_PARTNER' }, { status: 403, headers: NO_STORE }) };
    }
    return { user: active.user };
}

export async function POST(req: NextRequest) {
    const gate = await partnerGate(req);
    if (gate.response) return gate.response;
    try {
        const body = await readCampaignBody(req, ReplySchema);
        await checkPublicTexts([body.body], { phones: [], emails: [] });
        const r = await pageRpc<{ id: string }>('review_reply_submit', {
            user_id: gate.user!.id,
            partner_review_id: body.partner_review_id ?? null,
            venue_review_id: body.venue_review_id ?? null,
            body: body.body,
        });
        invalidatePartnerPage('réponse à un avis', null);
        return NextResponse.json({ success: true, id: r.id }, { status: 201, headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/partner/reviews/reply', err, { message: 'Réponse momentanément impossible à enregistrer.', code: 'REPLY_SAVE_FAILED' });
    }
}

export async function PATCH(req: NextRequest) {
    const gate = await partnerGate(req);
    if (gate.response) return gate.response;
    try {
        const body = await readCampaignBody(req, UpdateSchema);
        await checkPublicTexts([body.body], { phones: [], emails: [] });
        const r = await pageRpc<{ id: string }>('review_reply_update', {
            user_id: gate.user!.id, reply_id: body.reply_id, body: body.body,
        });
        invalidatePartnerPage('réponse corrigée', null);
        return NextResponse.json({ success: true, id: r.id }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('PATCH /api/partner/reviews/reply', err, { message: 'Correction momentanément impossible.', code: 'REPLY_UPDATE_FAILED' });
    }
}
