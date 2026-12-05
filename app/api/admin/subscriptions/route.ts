import { NextRequest, NextResponse } from 'next/server';
import { callSubscriptionAdmin, guardSubscriptionAdmin, NO_STORE, subscriptionAdminFailure } from '@/lib/subscriptions/admin.server';
import { publicOffersVisible } from '@/lib/subscriptions/offers-visibility.server';
import { subscriptionRequired } from '@/lib/subscriptions/required.server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/subscriptions — lot 13a-1 : offres (visibles et masquées, nombre d'abonnements en cours), durée de
 * l'essai par défaut, historique des modifications, abonnements qui expirent (14 jours) ou ont expiré (30 jours),
 * périodes offertes, réglage de la page publique des offres (lot 13b), réglage « Abonnement obligatoire » (ajustements du
 * cahier, 05/12). `?q=` : recherche d'une fiche validée par son nom (période offerte, durée de l'essai).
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
        // Complément 2 du lot 13b : réglage « Page publique des offres visible »
        const [visible, required] = await Promise.all([publicOffersVisible(), subscriptionRequired()]);
        return NextResponse.json({ ...overview, public_offers_visible: visible, subscription_required: required }, { headers: NO_STORE });
    } catch (err) {
        return subscriptionAdminFailure('GET /api/admin/subscriptions', err, { message: 'Les abonnements n’ont pas pu être chargés. Réessayez dans un instant.', code: 'SUBSCRIPTIONS_UNAVAILABLE' });
    }
}
