import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
    callSubscriptionAdmin, guardSubscriptionAdmin, identityOf, NO_STORE, readAdminBody, reasonField, subscriptionAdminFailure, UUID_RE,
} from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

const GrantSchema = z.object({
    partner_id: z.string().regex(UUID_RE, 'Choisissez une fiche dans la liste.'),
    plan_id: z.string().regex(UUID_RE, 'Choisissez une offre.'),
    days: z.number({ message: 'Indiquez une durée en jours.' }).int('Indiquez une durée en jours.'),
    founder: z.boolean(),
    reason: reasonField,
}).strict();

/**
 * POST /api/admin/subscriptions/grant — lot 13a-1 : période offerte à une fiche validée (partenaire fondatrice ou geste),
 * sans paiement, à la suite de sa couverture en cours ; durée (1 à 730 jours) et motif notés, fondatrice marquée si
 * demandé, avis « Abonnement activé ». Mot de passe et code administrateur exigés.
 */
export async function POST(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: true });
    if (!guard.ok) return guard.response;
    try {
        const body = await readAdminBody(req, GrantSchema);
        const done = await callSubscriptionAdmin('admin_subscription_grant', { ...identityOf(guard.identity!), ...body });
        return NextResponse.json({ ok: true, starts_at: done.starts_at, ends_at: done.ends_at }, { status: 201, headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('POST /api/admin/subscriptions/grant', err, { message: 'La période offerte n’a pas pu être enregistrée. Réessayez dans un instant.', code: 'GRANT_FAILED' });
    }
}
