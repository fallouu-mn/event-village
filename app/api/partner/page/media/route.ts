import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, partnerSession, readCampaignBody } from '@/lib/campaigns/server';
import { PublicError } from '@/lib/api/public-error';
import { isPartnerImageUrl } from '@/lib/partners/image-url';
import { parseVideoLink, VIDEO_PROVIDER_LABELS } from '@/lib/partner-page/video';
import { checkPublicTexts, ownPartner, PageRefusal, pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (B.4) — ajout d'une photo (déjà déposée par /api/partner/upload, dossier « misc » de la fiche) ou d'une vidéo
 * PAR LIEN (YouTube, TikTok, Instagram, Facebook ; aucun fichier vidéo). Limite de l'offre en base (verrou de la fiche) :
 * au-delà, 409 LIMIT_REACHED avec un message doux qui présente l'offre supérieure.
 */
const AddSchema = z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('PHOTO'), image_url: z.string().trim().min(10).max(600), caption: z.string().trim().max(120).nullable().optional() }).strict(),
    z.object({ kind: z.literal('VIDEO'), url: z.string().trim().min(10, 'Collez le lien de la vidéo.').max(400), caption: z.string().trim().max(120).nullable().optional() }).strict(),
]);

/** Offre supérieure renvoyée avec un refus de limite : champs relus et typés, jamais le détail de la base tel quel. */
function nextPlanOf(r: PageRefusal): { name: string; max_photos: number; max_videos: number } | null {
    const raw = r.details.next_plan as { name?: unknown; max_photos?: unknown; max_videos?: unknown } | null | undefined;
    if (!raw || typeof raw.name !== 'string' || raw.name.length === 0) return null;
    return { name: raw.name, max_photos: Number(raw.max_photos ?? 0), max_videos: Number(raw.max_videos ?? 0) };
}

function limitMessage(r: PageRefusal): string {
    const kind = r.details.kind === 'VIDEO' ? 'vidéos' : 'photos';
    const limit = Number(r.details.limit ?? 0);
    const plan = typeof r.details.plan_name === 'string' ? r.details.plan_name : 'votre offre';
    const next = nextPlanOf(r);
    const base = limit === 0
        ? `Votre offre ${plan} ne comprend pas de ${kind}.`
        : `Votre offre ${plan} comprend ${limit} ${limit > 1 ? kind : kind.slice(0, -1)} : votre page est complète.`;
    if (!next?.name) return `${base} Retirez-en une pour en ajouter une autre.`;
    const more = r.details.kind === 'VIDEO' ? `${next.max_videos} vidéos` : `${next.max_photos} photos`;
    return `${base} Avec l’offre ${next.name}, montrez jusqu’à ${more}.`;
}

export async function POST(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    try {
        const body = await readCampaignBody(req, AddSchema);
        const partner = await ownPartner(session.userId);
        if (!partner) throw new PublicError('Aucune fiche professionnelle pour ce compte.', 'NOT_PARTNER', 403);
        await checkPublicTexts([body.caption], { phones: [partner.phone].filter((x): x is string => !!x), emails: [partner.email].filter((x): x is string => !!x) });
        let payload: Record<string, unknown>;
        if (body.kind === 'PHOTO') {
            if (!isPartnerImageUrl(body.image_url, partner.id)) throw new PublicError('Photo non reconnue : déposez-la de nouveau.', 'INVALID_IMAGE', 400);
            payload = { kind: 'PHOTO', image_url: body.image_url };
        } else {
            const link = parseVideoLink(body.url);
            if (!link) {
                throw new PublicError(`Lien non reconnu : collez le lien d’une vidéo ${Object.values(VIDEO_PROVIDER_LABELS).join(', ')}.`, 'INVALID_VIDEO', 400);
            }
            payload = { kind: 'VIDEO', video_provider: link.provider, video_url: link.url, video_ref: link.ref };
        }
        try {
            const r = await pageRpc<{ id: string }>('partner_media_add', { user_id: session.userId, caption: body.caption ?? null, ...payload });
            invalidatePartnerPage('photo ou vidéo ajoutée', partner.slug);
            return NextResponse.json({ success: true, id: r.id }, { status: 201, headers: NO_STORE });
        } catch (err) {
            if (err instanceof PageRefusal && err.code === 'LIMIT_REACHED') {
                return NextResponse.json({
                    error: limitMessage(err), code: 'LIMIT_REACHED',
                    next_plan: nextPlanOf(err),
                }, { status: 409, headers: NO_STORE });
            }
            throw err;
        }
    } catch (err) {
        return campaignFailure('POST /api/partner/page/media', err, { message: 'Ajout momentanément impossible.', code: 'MEDIA_ADD_FAILED' });
    }
}
