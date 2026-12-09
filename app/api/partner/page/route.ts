import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, partnerSession, readCampaignBody } from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { PublicError } from '@/lib/api/public-error';
import { toSenegaleseContactE164 } from '@/lib/validations/auth';
import { slugProblem } from '@/lib/partner-page/slug';
import { checkPublicTexts, checkSlugWords, ownPartner, pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (B.1, B.3, B.7) — « Ma page publique » du partenaire connecté.
 * GET : nom court, informations publiques, photos et vidéos, compteur de l'offre (limites), et de quoi faire l'aperçu
 *   (nom, présentation, logo, couverture, activités). Ouvert aussi à une fiche EN_ATTENTE (préparer sa page).
 * PATCH : nom court (forme, mot réservé, mots refusés, unicité et ancien nom en base) et informations publiques
 *   (quartier, horaires, téléphone et e-mail PROFESSIONNELS publics, facultatifs) ; textes passés par la modération.
 */
const PatchSchema = z.object({
    slug: z.string().trim().toLowerCase().max(60).optional(),
    neighborhood: z.string().trim().max(80, 'Le quartier fait 80 caractères au plus.').nullable().optional(),
    public_hours: z.string().trim().max(200, 'Les horaires font 200 caractères au plus.').nullable().optional(),
    public_phone: z.string().trim().max(30).nullable().optional(),
    public_email: z.string().trim().toLowerCase().max(160).nullable().optional(),
}).strict();

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function GET(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] }));
    if (!session.ok) return session.response;
    try {
        const supabase = getServiceRoleClient();
        const { data: p, error } = await supabase.from('partners')
            .select('id, slug, status, commercial_name, description, logo_url, cover_url, city, neighborhood, public_phone, public_email, public_hours, partner_activities(activity_type, is_active)')
            .eq('user_id', session.userId).order('created_at', { ascending: true }).order('id', { ascending: true }).limit(1).maybeSingle();
        if (error) throw new Error(`fiche : ${error.message}`);
        if (!p) return NextResponse.json({ error: 'Aucune fiche professionnelle pour ce compte.', code: 'NOT_PARTNER' }, { status: 403, headers: NO_STORE });
        const row = p as Record<string, unknown>;
        const [media, quota] = await Promise.all([
            supabase.from('partner_media').select('id, kind, image_url, video_provider, video_url, video_ref, caption, position')
                .eq('partner_id', String(row.id)).order('kind').order('position').order('created_at'),
            supabase.rpc('partner_media_quota', { p_partner: String(row.id) }),
        ]);
        if (media.error) throw new Error(`photos et vidéos : ${media.error.message}`);
        if (quota.error) throw new Error(`limites : ${quota.error.message}`);
        const activities = (Array.isArray(row.partner_activities) ? row.partner_activities as Array<Record<string, unknown>> : [])
            .filter((a) => a.is_active !== false).map((a) => String(a.activity_type));
        return NextResponse.json({
            success: true,
            page: {
                slug: row.slug ?? null, status: String(row.status),
                name: typeof row.commercial_name === 'string' && row.commercial_name.trim() ? row.commercial_name : 'Partenaire Event Village',
                description: row.description ?? null, logoUrl: row.logo_url ?? null, coverUrl: row.cover_url ?? null,
                city: row.city ?? null, neighborhood: row.neighborhood ?? null, publicHours: row.public_hours ?? null,
                publicPhone: row.public_phone ?? null, publicEmail: row.public_email ?? null, activities,
            },
            media: (media.data ?? []).map((m) => ({
                id: m.id, kind: m.kind, url: m.kind === 'PHOTO' ? m.image_url : m.video_url,
                provider: m.video_provider ?? null, ref: m.video_ref ?? null, caption: m.caption ?? null,
            })),
            quota: quota.data,
        }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/partner/page', err, { message: 'Votre page est momentanément indisponible.', code: 'PAGE_UNAVAILABLE' });
    }
}

export async function PATCH(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req));
    if (!session.ok) return session.response;
    try {
        const body = await readCampaignBody(req, PatchSchema);
        const partner = await ownPartner(session.userId);
        if (!partner) throw new PublicError('Aucune fiche professionnelle pour ce compte.', 'NOT_PARTNER', 403);
        const before = partner.slug;

        if (body.slug !== undefined && body.slug !== partner.slug) {
            const problem = slugProblem(body.slug);
            if (problem) throw new PublicError(problem, 'INVALID_SLUG', 400);
            await checkSlugWords(body.slug);
        }
        const info = body.neighborhood !== undefined || body.public_hours !== undefined || body.public_phone !== undefined || body.public_email !== undefined;
        let phone: string | null = null;
        let email: string | null = null;
        if (info) {
            if (body.public_phone) {
                phone = toSenegaleseContactE164(body.public_phone);
                if (!phone) throw new PublicError('Numéro sénégalais attendu, par exemple 77 123 45 67 ou 33 821 00 00.', 'INVALID_PHONE', 400);
            }
            if (body.public_email) {
                if (!EMAIL_RE.test(body.public_email)) throw new PublicError('Adresse e-mail invalide.', 'INVALID_EMAIL', 400);
                email = body.public_email;
            }
            // Les textes publics ne citent que les contacts de la fiche
            const own = { phones: [partner.phone, phone].filter((x): x is string => !!x), emails: [partner.email, email].filter((x): x is string => !!x) };
            await checkPublicTexts([body.neighborhood, body.public_hours], own);
        }

        let slug = partner.slug;
        if (body.slug !== undefined && body.slug !== partner.slug) {
            const r = await pageRpc<{ slug: string }>('partner_slug_set', { user_id: session.userId, slug: body.slug });
            slug = r.slug;
        }
        if (info) {
            // Seuls les champs reçus changent (un champ vide efface la valeur)
            await pageRpc('partner_public_info_set', {
                user_id: session.userId,
                ...(body.neighborhood !== undefined ? { neighborhood: body.neighborhood } : {}),
                ...(body.public_hours !== undefined ? { public_hours: body.public_hours } : {}),
                ...(body.public_phone !== undefined ? { public_phone: phone } : {}),
                ...(body.public_email !== undefined ? { public_email: email } : {}),
            });
        }
        invalidatePartnerPage('page modifiée', before, slug);
        return NextResponse.json({ success: true, slug }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('PATCH /api/partner/page', err, { message: 'Enregistrement momentanément impossible.', code: 'PAGE_SAVE_FAILED' });
    }
}
