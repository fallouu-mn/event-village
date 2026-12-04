import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    callSubscriptionAdmin, guardSubscriptionAdmin, identityOf, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure,
} from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const VisibilitySchema = z.object({
    visible: z.boolean({ message: 'Choisissez « visible » ou « coupée ».' }),
    reason: reasonField,
}).strict();

/**
 * PATCH /api/admin/subscriptions/public-offers — complément 2 du lot 13b : « Page publique des offres visible » (/offres).
 * Coupée : la page n'est montrée qu'aux organisateurs connectés. Super-administrateur, mot de passe et code administrateur
 * exigés, motif obligatoire, journal (admin_offers_visibility_set).
 */
export async function PATCH(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readAdminBody(req, VisibilitySchema);
        const done = await callSubscriptionAdmin('admin_offers_visibility_set', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json({ ok: true, public_offers_visible: done.public_offers_visible === true }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('PATCH /api/admin/subscriptions/public-offers', err, { message: 'Le réglage n’a pas pu être enregistré. Réessayez dans un instant.', code: 'PUBLIC_OFFERS_SET_FAILED' });
    }
}
