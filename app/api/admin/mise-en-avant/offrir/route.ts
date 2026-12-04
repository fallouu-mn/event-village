import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { callPromotionAdmin, readPromotionBody } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, identityOf, NO_STORE, reasonField, subscriptionAdminFailure, UUID_RE } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    event_id: z.string().regex(UUID_RE, 'Choisissez un événement dans la liste.'),
    days: z.number({ message: 'Indiquez une durée en jours.' }).int('Indiquez une durée en jours.'),
    start_day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choisissez le jour de début.'),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/mise-en-avant/offrir — lot 13b : mise en avant offerte (sans paiement, durée et motif notés) sur des jours
 * libres ; mêmes conditions que la mise en avant payée (événement publié, à venir, affiche, billets en vente).
 * Mot de passe et code administrateur exigés, motif obligatoire, geste noté (promotion_admin_actions).
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readPromotionBody(req, Schema);
        const done = await callPromotionAdmin('admin_promotion_grant', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json(done, { status: 200, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/mise-en-avant/offrir', err, { message: 'La mise en avant offerte n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'GRANT_FAILED' });
    }
}
