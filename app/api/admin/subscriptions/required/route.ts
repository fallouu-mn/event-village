import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    callSubscriptionAdmin, guardSubscriptionAdmin, identityOf, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure,
} from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const RequiredSchema = z.object({
    required: z.boolean({ message: 'Choisissez « obligatoire » ou « facultatif ».' }),
    reason: reasonField,
}).strict();

/**
 * PATCH /api/admin/subscriptions/required — ajustements du cahier (décision de Fallou du 05/12, point 1) : interrupteur
 * « Abonnement obligatoire », coupé par défaut. Coupé : la fin de l'essai ou d'une offre ne bloque rien. Activé : le
 * blocage du lot 13a-1 revient tel quel. Super-administrateur, mot de passe et code administrateur exigés, motif
 * obligatoire, journal (admin_subscription_required_set).
 */
export async function PATCH(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readAdminBody(req, RequiredSchema);
        const done = await callSubscriptionAdmin('admin_subscription_required_set', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json({ ok: true, subscription_required: done.subscription_required === true }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('PATCH /api/admin/subscriptions/required', err, { message: 'Le réglage n’a pas pu être enregistré. Réessayez dans un instant.', code: 'SUBSCRIPTION_REQUIRED_SET_FAILED' });
    }
}
