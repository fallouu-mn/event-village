import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { partnerSubscriptionBody } from '@/lib/subscriptions/subscription-view';
import { supportEmail } from '@/lib/support';

export const dynamic = 'force-dynamic';

/**
 * GET /api/partner/subscription — « Mon abonnement » de la partenaire connectée.
 * Lot 13a-1 : une seule lecture en base (subscription_partner_view : état, période en cours et suivante, offres visibles
 * avec le montant exact de chaque choix — mois, trimestre, passage immédiat au prorata —, historique des périodes et des
 * paiements avec leur reçu). Tout chiffre affiché est calculé ici, à l'horloge du serveur ; les champs servis depuis le
 * lot 7 (trial_percent_used, subscription.*, plans) sont gardés.
 */
export async function GET(request: NextRequest) {
    const activeSession = await requireActiveSession(request);
    if (activeSession.response) return activeSession.response;
    const user = activeSession.user;
    if (!user || !serverIsPartner(user)) {
        return NextResponse.json({ error: 'Accès réservé aux partenaires.', code: 'NOT_PARTNER' }, { status: 403 });
    }

    try {
        const { data, error } = await getServiceRoleClient().rpc('subscription_partner_view', { p_user: user.id });
        if (error) {
            console.error(`[GET /api/partner/subscription] compte ${user.id} :`, error.message);
            return NextResponse.json({ error: 'Abonnement momentanément indisponible.', code: 'SUBSCRIPTION_UNAVAILABLE' }, { status: 500 });
        }
        if (!data || typeof data !== 'object') {
            return NextResponse.json({ error: 'Profil partenaire introuvable.', code: 'PARTNER_NOT_FOUND' }, { status: 404 });
        }
        return NextResponse.json({
            ...partnerSubscriptionBody(data as Record<string, unknown>),
            // Lot 9 bis (R70, B88, fix(9b.41-SB)) : adresse de support lue côté serveur (SUPPORT_EMAIL), jamais écrite
            // dans l'écran.
            support_email: supportEmail(),
        }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error: unknown) {
        console.error(`[GET /api/partner/subscription] compte ${user.id} :`, error instanceof Error ? error.message : String(error));
        return NextResponse.json({ error: 'Abonnement momentanément indisponible.', code: 'SUBSCRIPTION_UNAVAILABLE' }, { status: 500 });
    }
}
