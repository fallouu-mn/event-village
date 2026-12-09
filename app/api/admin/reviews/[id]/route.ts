import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { permissionMissingResponse, verifyAdminAuth } from '@/lib/admin/admin-auth';
import { campaignFailure, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';
import { PublicError } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e — masquer un avis (motif obligatoire, journal) ou le remettre. Super-administrateur, ou administrateur qui
 * valide les partenaires (contrôlé aussi en base : admin_partner_review_hide).
 */
const HideSchema = z.object({
    hidden: z.boolean({ message: 'Choisissez « masquer » ou « remettre ».' }),
    reason: z.string().trim().max(300, 'Le motif fait 300 caractères au plus.').nullable().optional(),
}).strict();

export async function PATCH(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    // Droit vérifié avant de lire la demande (run complet 1073, f3b-securite) ; la base le revérifie
    if (!auth.user!.roles.includes('SUPERADMIN') && !(auth.permissions ?? []).includes('partners.validate')) return permissionMissingResponse('partners.validate');
    try {
        const { id } = await props.params;
        if (!UUID_RE.test(id)) throw new PublicError('Avis introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, HideSchema);
        await pageRpc('admin_partner_review_hide', { actor_id: auth.user!.id, review_id: id, hidden: body.hidden, reason: body.reason ?? null });
        const { data } = await getServiceRoleClient().from('partner_reviews').select('partners(slug)').eq('id', id).maybeSingle();
        const slug = ((data as unknown as { partners?: { slug?: string | null } | null } | null)?.partners?.slug) ?? null;
        invalidatePartnerPage(body.hidden ? 'avis masqué' : 'avis remis', slug);
        return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return campaignFailure('PATCH /api/admin/reviews/[id]', err, { message: 'Action momentanément impossible.', code: 'REVIEW_HIDE_FAILED' });
    }
}
