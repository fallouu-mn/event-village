import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { permissionMissingResponse, verifyAdminAuth } from '@/lib/admin/admin-auth';
import { campaignFailure, readCampaignBody, UUID_RE } from '@/lib/campaigns/server';
import { PublicError } from '@/lib/api/public-error';
import { pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot « Finitions » — masquer un avis de salle ou d'établissement (motif obligatoire, journal) ou le remettre.
 * Même droit que les avis d'événements (revérifié en base : admin_venue_review_hide).
 */
const HideSchema = z.object({
    hidden: z.boolean({ message: 'Choisissez « masquer » ou « remettre ».' }),
    reason: z.string().trim().max(300, 'Le motif fait 300 caractères au plus.').nullable().optional(),
}).strict();

export async function PATCH(req: NextRequest, props: { params: Promise<{ id: string }> }) {
    const auth = await verifyAdminAuth(req);
    if (!auth.authorized) return auth.errorResponse!;
    if (!auth.user!.roles.includes('SUPERADMIN') && !(auth.permissions ?? []).includes('partners.validate')) return permissionMissingResponse('partners.validate');
    try {
        const { id } = await props.params;
        if (!UUID_RE.test(id)) throw new PublicError('Avis introuvable.', 'NOT_FOUND', 404);
        const body = await readCampaignBody(req, HideSchema);
        await pageRpc('admin_venue_review_hide', { actor_id: auth.user!.id, review_id: id, hidden: body.hidden, reason: body.reason ?? null });
        invalidatePartnerPage(body.hidden ? 'avis de lieu masqué' : 'avis de lieu remis', null);
        return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (err) {
        return campaignFailure('PATCH /api/admin/reviews/lieu/[id]', err, { message: 'Action momentanément impossible.', code: 'REVIEW_HIDE_FAILED' });
    }
}
