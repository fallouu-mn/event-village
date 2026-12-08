import { NextRequest, NextResponse } from 'next/server';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, partnerSession } from '@/lib/campaigns/server';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { accountBalance } from '@/lib/finance/ledger';
import { partnerSubscriptionBody } from '@/lib/subscriptions/subscription-view';
import { spacesOfActivities } from '@/lib/partner/activity-spaces';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (A.4) — « Toutes mes activités » : chiffres clés de chaque espace de la fiche côte à côte (ventes du mois, nombre
 * de ventes, éléments en ligne), puis ce que la fiche a en commun (solde disponible, prochaine échéance de l'abonnement).
 * Le solde et l'abonnement sont ceux de la fiche (décision de Fallou du 08/12 : une fiche, plusieurs activités) : ils
 * sont montrés une fois, jamais répartis entre les activités. Lecture seule ; ouvert aussi à une fiche EN_ATTENTE.
 */
export async function GET(req: NextRequest) {
    const session = partnerSession(await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] }));
    if (!session.ok) return session.response;
    try {
        const supabase = getServiceRoleClient();
        const [overview, activities, sub] = await Promise.all([
            supabase.rpc('partner_activity_overview', { p_user: session.userId }),
            supabase.from('partners').select('status, partner_activities(activity_type, is_active)').eq('user_id', session.userId)
                .order('created_at', { ascending: true }).order('id', { ascending: true }).limit(1).maybeSingle(),
            supabase.rpc('subscription_partner_view', { p_user: session.userId }),
        ]);
        if (overview.error) throw new Error(`chiffres des activités : ${overview.error.message}`);
        if (activities.error) throw new Error(`activités : ${activities.error.message}`);
        if (sub.error) throw new Error(`abonnement : ${sub.error.message}`);
        if (!overview.data || !activities.data) {
            return NextResponse.json({ error: 'Aucune fiche professionnelle pour ce compte.', code: 'NOT_PARTNER' }, { status: 403, headers: NO_STORE });
        }
        const row = activities.data as { status: string; partner_activities: Array<{ activity_type: string; is_active: boolean }> | null };
        const types = (row.partner_activities ?? []).filter((a) => a.is_active !== false).map((a) => a.activity_type);
        const balance = row.status === 'VALIDE' || row.status === 'SUSPENDU' ? await accountBalance(session.userId, 'ORGANISATEUR') : null;
        const subscription = sub.data && typeof sub.data === 'object' ? partnerSubscriptionBody(sub.data as Record<string, unknown>) : null;
        const spaces = (overview.data as { spaces?: Record<string, { sales?: number; count?: number; items?: number }> }).spaces ?? {};
        return NextResponse.json({
            success: true,
            activities: types,
            spaces: spacesOfActivities(types).map((s) => ({
                key: s,
                sales: Number(spaces[s]?.sales ?? 0),
                count: Number(spaces[s]?.count ?? 0),
                items: Number(spaces[s]?.items ?? 0),
            })),
            balance: balance ? { withdrawable: balance.withdrawable, pending: balance.pending } : null,
            subscription: subscription ? { label: subscription.state.label, coveredUntil: subscription.state.coveredUntil, tone: subscription.state.tone } : null,
        }, { headers: NO_STORE });
    } catch (err) {
        return campaignFailure('GET /api/partner/overview', err, { message: 'Vos activités sont momentanément indisponibles.', code: 'OVERVIEW_UNAVAILABLE' });
    }
}
