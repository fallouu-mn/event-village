import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { callPromotionAdmin, readPromotionBody } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, identityOf, NO_STORE, reasonField, subscriptionAdminFailure, UUID_RE } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    order_id: z.string().regex(UUID_RE, 'Choisissez une mise en avant en cours.'),
    days: z.number({ message: 'Indiquez une durée en jours.' }).int('Indiquez une durée en jours.'),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/mise-en-avant/prolonger — lot 13b : prolongation après une panne d'affichage (1 à 14 jours à la suite,
 * jours libres, au plus tard le jour de l'événement), sans paiement.
 * Mot de passe et code administrateur exigés, motif obligatoire, geste noté (promotion_admin_actions).
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readPromotionBody(req, Schema);
        const done = await callPromotionAdmin('admin_promotion_extend', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json(done, { status: 200, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/mise-en-avant/prolonger', err, { message: 'La prolongation n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'EXTEND_FAILED' });
    }
}
