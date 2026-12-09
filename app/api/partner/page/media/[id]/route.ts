import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, partnerSession, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';
import { PublicError } from '@/lib/api/public-error';
import { ownPartner, pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (B.4) — une photo ou une vidéo de la page : PATCH { direction: 'UP' | 'DOWN' } la déplace d'une place, DELETE
 * la retire. Seulement les éléments de la fiche du compte (contrôlé en base).
 */
const MoveSchema = z.object({ direction: z.enum(['UP', 'DOWN'], { message: 'Sens inconnu.' }) }).strict();

type Ctx = { params: Promise<{ id: string }> };

async function mediaId(ctx: Ctx): Promise<string> {
    const { id } = await ctx.params;
    if (!UUID_RE.test(id)) throw new PublicError('Élément introuvable.', 'NOT_FOUND', 404);
    return id;
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    try {
        const id = await mediaId(ctx);
        const body = await readCampaignBody(req, MoveSchema);
        await pageRpc('partner_media_move', { user_id: session.userId, media_id: id, direction: body.direction });
        invalidatePartnerPage('photo ou vidéo déplacée', (await ownPartner(session.userId))?.slug);
        return NextResponse.json({ success: true }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('PATCH /api/partner/page/media/[id]', err, { message: 'Déplacement momentanément impossible.', code: 'MEDIA_MOVE_FAILED' });
    }
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    try {
        const id = await mediaId(ctx);
        await pageRpc('partner_media_remove', { user_id: session.userId, media_id: id });
        invalidatePartnerPage('photo ou vidéo retirée', (await ownPartner(session.userId))?.slug);
        return NextResponse.json({ success: true }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('DELETE /api/partner/page/media/[id]', err, { message: 'Retrait momentanément impossible.', code: 'MEDIA_REMOVE_FAILED' });
    }
}
