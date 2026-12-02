import { NextRequest, NextResponse } from 'next/server';
import { callSubscriptionAdmin, guardSubscriptionAdmin, NO_STORE, subscriptionAdminFailure } from '@/lib/subscriptions/admin.server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/subscriptions — lot 13a-1 : offres (visibles et masquées, nombre d'abonnements en cours), durée de
 * l'essai par défaut, historique des modifications, abonnements qui expirent (14 jours) ou ont expiré (30 jours),
 * périodes offertes. `?q=` : recherche d'une fiche validée par son nom (période offerte, durée de l'essai).
 * Super-administrateur seulement.
 */
export async function GET(req: NextRequest) {
    const guard = await guardSubscriptionAdmin(req, { write: false });
    if (!guard.ok) return guard.response;
    const q = req.nextUrl.searchParams.get('q');
    try {
        if (q !== null) {
            const found = await callSubscriptionAdmin('admin_subscription_partner_search', { actor_id: guard.actorId, q: q.slice(0, 80) });
            return NextResponse.json({ partners: found.partners ?? [] }, { headers: NO_STORE });
        }
        const overview = await callSubscriptionAdmin('admin_subscription_overview', { actor_id: guard.actorId });
        return NextResponse.json(overview, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('GET /api/admin/subscriptions', err, { message: 'Les abonnements n’ont pas pu être chargés. Réessayez dans un instant.', code: 'SUBSCRIPTIONS_UNAVAILABLE' });
    }
}
