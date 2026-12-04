import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { callPromotionAdmin, readPromotionBody } from '@/lib/promotions/admin.server';
import { guardSubscriptionAdmin, identityOf, NO_STORE, reasonField, subscriptionAdminFailure, UUID_RE } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const Schema = z.object({
    plan_id: z.string().regex(UUID_RE, 'Forfait introuvable : rechargez la page.'),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/mise-en-avant/forfait/retirer — lot 13b (complément) : forfait retiré (plus proposé ni affiché) ;
 * les commandes gardent leur durée et leur prix ; au moins un forfait proposé reste.
 * Mot de passe et code administrateur exigés, motif obligatoire, valeurs retirées notées (promotion_admin_actions).
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readPromotionBody(req, Schema);
        const done = await callPromotionAdmin('admin_promotion_plan_remove', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json(done, { status: 200, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/mise-en-avant/forfait/retirer', err, { message: 'Le forfait n’a pas pu être retiré. Réessayez dans un instant.', code: 'PLAN_REMOVE_FAILED' });
    }
}
