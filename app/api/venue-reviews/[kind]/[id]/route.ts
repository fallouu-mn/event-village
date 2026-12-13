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
 * Lot « Finitions » — « Donner mon avis » sur une réservation de salle honorée, une réservation de table honorée
 * (client venu) ou une commande remise. GET : la source ouvre-t-elle un avis (90 jours, jamais deux fois) ;
 * POST { rating 1-5, comment? } : avis enregistré, texte passé par la modération existante (ni numéro ni e-mail).
 */
const KINDS = ['SALLE', 'TABLE', 'COMMANDE'] as const;
type Kind = (typeof KINDS)[number];

const ReviewSchema = z.object({
    rating: z.number({ message: 'Choisissez une note de 1 à 5 étoiles.' }).int().min(1, 'Choisissez une note de 1 à 5 étoiles.').max(5, 'Choisissez une note de 1 à 5 étoiles.'),
    comment: z.string().trim().max(500, 'Votre avis fait 500 caractères au plus.').nullable().optional(),
}).strict();

type Ctx = { params: Promise<{ kind: string; id: string }> };

async function sourceOf(ctx: Ctx): Promise<{ kind: Kind; id: string }> {
    const { kind, id } = await ctx.params;
    const k = kind.toUpperCase();
    if (!UUID_RE.test(id) || !(KINDS as readonly string[]).includes(k)) {
        throw new PublicError('Réservation ou commande introuvable.', 'NOT_FOUND', 404);
    }
    return { kind: k as Kind, id };
}

export async function GET(req: NextRequest, ctx: Ctx) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    try {
        const { kind, id } = await sourceOf(ctx);
        const { data, error } = await getServiceRoleClient().rpc('venue_review_eligibility', {
            p_user: active.user.id, p_source_kind: kind, p_source_id: id,
        });
        if (error) throw new Error(`avis du lieu ${id} : ${error.message}`);
        const r = (data ?? {}) as Record<string, unknown>;
        if (r.code === 'NOT_FOUND') throw new PublicError('Réservation ou commande introuvable.', 'NOT_FOUND', 404);
        return NextResponse.json({
            success: true,
            eligible: r.eligible === true, reason: r.code ?? null,
            source_kind: r.source_kind ?? kind, target_kind: r.target_kind ?? null,
            place_name: r.place_name ?? null, partner_name: r.partner_name ?? null, partner_slug: r.partner_slug ?? null,
            hall_id: r.hall_id ?? null, venue_id: r.venue_id ?? null,
            review: r.review ?? null,
        }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/venue-reviews/[kind]/[id]', err, { message: 'Avis momentanément indisponible.', code: 'REVIEW_UNAVAILABLE' });
    }
}

export async function POST(req: NextRequest, ctx: Ctx) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    try {
        const { kind, id } = await sourceOf(ctx);
        const body = await readCampaignBody(req, ReviewSchema);
        await checkPublicTexts([body.comment], { phones: [], emails: [] });
        const r = await pageRpc<{ id: string; partner_slug?: string | null; target_kind?: string | null }>('venue_review_submit', {
            user_id: active.user.id, source_kind: kind, source_id: id, rating: String(body.rating), comment: body.comment ?? null,
        });
        invalidatePartnerPage('avis de lieu donné', r.partner_slug ?? null);
        return NextResponse.json({ success: true, id: r.id, partner_slug: r.partner_slug ?? null }, { status: 201, headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/venue-reviews/[kind]/[id]', err, { message: 'Avis momentanément impossible à enregistrer.', code: 'REVIEW_SAVE_FAILED' });
    }
}
