import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { guardSubscriptionAdmin, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure } from '@/lib/subscriptions/admin.server';
import { pageRpc } from '@/lib/partner-page/server';
import { invalidatePartnerPage } from '@/lib/partner-page/invalidate.server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (B.4) — nombre de photos et de vidéos des pages publiques, par offre (Starter aussi sans abonnement en cours).
 * GET : les trois offres. PATCH { plan_code, max_photos, max_videos, reason } : super-administrateur, mot de passe et code
 * administrateur ; journal avec motif en base. Une baisse ne retire rien : la page n'affiche que les premières.
 */
const LimitsSchema = z.object({
    plan_code: z.enum(['STARTER', 'BUSINESS', 'PREMIUM'], { message: 'Offre inconnue.' }),
    max_photos: z.number({ message: 'Nombre de photos : entier de 0 à 200.' }).int('Nombre de photos : entier de 0 à 200.').min(0).max(200, 'Nombre de photos : entier de 0 à 200.'),
    max_videos: z.number({ message: 'Nombre de vidéos : entier de 0 à 50.' }).int('Nombre de vidéos : entier de 0 à 50.').min(0).max(50, 'Nombre de vidéos : entier de 0 à 50.'),
    reason: reasonField,
}).strict();

export async function GET(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: false });
    if (!guard.ok) return guard.response;
    try {
        const { data, error } = await getServiceRoleClient().from('partner_media_limits').select('plan_code, max_photos, max_videos, updated_at');
        if (error) throw new Error(`limites des pages : ${error.message}`);
        const order = ['STARTER', 'BUSINESS', 'PREMIUM'];
        const limits = (data ?? []).sort((a, b) => order.indexOf(String(a.plan_code)) - order.indexOf(String(b.plan_code)));
        return NextResponse.json({ ok: true, limits }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('GET /api/admin/subscriptions/media-limits', err, { message: 'Limites momentanément indisponibles.', code: 'LIMITS_UNAVAILABLE' });
    }
}

export async function PATCH(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readAdminBody(req, LimitsSchema);
        const done = await pageRpc('admin_partner_media_limits_set', { actor_id: guard.actorId, ...body });
        invalidatePartnerPage('limites des pages changées');
        return NextResponse.json({ ok: true, limits: { plan_code: done.plan_code, max_photos: done.max_photos, max_videos: done.max_videos } }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('PATCH /api/admin/subscriptions/media-limits', err, { message: 'Les limites n’ont pas pu être enregistrées.', code: 'LIMITS_SAVE_FAILED' });
    }
}
