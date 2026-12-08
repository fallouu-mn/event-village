import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { PublicError } from '@/lib/api/public-error';
import { checkPublicTexts, pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (B.2, décision de Fallou du 08/12 : avis vérifiés) — « Donner mon avis » sur un billet.
 * GET : le billet ouvre-t-il un avis (billet du compte, scanné à l'entrée, événement fini depuis moins de 90 jours, fiche
 *   validée, pas sa propre activité, pas encore d'avis) ; l'avis déjà donné sinon.
 * POST { rating 1-5, comment? } : avis enregistré (une fois par événement) ; texte passé par la modération, sans aucun
 *   numéro ni adresse e-mail (page publique).
 */
const ReviewSchema = z.object({
    rating: z.number({ message: 'Choisissez une note de 1 à 5 étoiles.' }).int().min(1, 'Choisissez une note de 1 à 5 étoiles.').max(5, 'Choisissez une note de 1 à 5 étoiles.'),
    comment: z.string().trim().max(500, 'Votre avis fait 500 caractères au plus.').nullable().optional(),
}).strict();

type Ctx = { params: Promise<{ ticketId: string }> };

async function ticketOf(ctx: Ctx): Promise<string> {
    const { ticketId } = await ctx.params;
    if (!UUID_RE.test(ticketId)) throw new PublicError('Billet introuvable.', 'NOT_FOUND', 404);
    return ticketId;
}

export async function GET(req: NextRequest, ctx: Ctx) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    try {
        const ticketId = await ticketOf(ctx);
        const { data, error } = await getServiceRoleClient().rpc('partner_review_eligibility', { p_user: active.user.id, p_ticket: ticketId });
        if (error) throw new Error(`avis du billet ${ticketId} : ${error.message}`);
        const r = (data ?? {}) as Record<string, unknown>;
        if (r.code === 'NOT_FOUND') throw new PublicError('Billet introuvable.', 'NOT_FOUND', 404);
        return NextResponse.json({
            success: true,
            eligible: r.eligible === true, reason: r.code ?? null,
            event_title: r.event_title ?? null, partner_name: r.partner_name ?? null, partner_slug: r.partner_slug ?? null,
            review: r.review ?? null,
        }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/reviews/[ticketId]', err, { message: 'Avis momentanément indisponible.', code: 'REVIEW_UNAVAILABLE' });
    }
}

export async function POST(req: NextRequest, ctx: Ctx) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    try {
        const ticketId = await ticketOf(ctx);
        const body = await readCampaignBody(req, ReviewSchema);
        // Aucun numéro ni adresse dans un avis public (aucun contact admis)
        await checkPublicTexts([body.comment], { phones: [], emails: [] });
        const r = await pageRpc<{ id: string; partner_slug?: string | null }>('partner_review_submit', {
            user_id: active.user.id, ticket_id: ticketId, rating: String(body.rating), comment: body.comment ?? null,
        });
        invalidatePartnerPage('avis donné', r.partner_slug ?? null);
        return NextResponse.json({ success: true, id: r.id, partner_slug: r.partner_slug ?? null }, { status: 201, headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/reviews/[ticketId]', err, { message: 'Avis momentanément impossible à enregistrer.', code: 'REVIEW_SAVE_FAILED' });
    }
}
