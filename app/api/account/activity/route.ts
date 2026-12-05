import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { noStore } from '@/lib/auth/account-sync';
import { requireActiveSession } from '@/lib/auth/session';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/account/activity — lot « Ajustements du cahier des charges » (décision de Fallou du 05/12, point 5, § 157) :
 * synthèse du compte connecté, en lecture seule et en une requête agrégée (RPC client_activity_summary) : dépenses du
 * mois et de l'année (paiements en ligne réussis, remboursements déduits, heure de Dakar), sorties de l'année
 * (événements où un billet du compte a été scanné), commissions gagnées et disponibles au retrait.
 * Toujours le compte de la session : aucun paramètre ne désigne un autre compte. Lecture impossible ou réponse
 * incomplète : erreur, jamais un zéro inventé (« rien plutôt que faux » : l'écran n'affiche alors rien).
 */
const KEYS = ['spent_month', 'spent_year', 'outings_year', 'commissions_earned', 'commissions_available', 'year'] as const;

export async function GET(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    try {
        const { data, error } = await getServiceRoleClient().rpc('client_activity_summary', { p_user: session.user.id });
        if (error) throw new Error(`client_activity_summary : ${error.code ?? ''} ${error.message}`);
        const r = data as Record<string, unknown> | null;
        if (!r || KEYS.some((k) => !Number.isFinite(Number(r[k])) || r[k] === null)) {
            throw new Error(`client_activity_summary : réponse incomplète ${JSON.stringify(data)}`);
        }
        return noStore(NextResponse.json({
            activity: {
                spentMonth: Number(r.spent_month),
                spentYear: Number(r.spent_year),
                outingsYear: Number(r.outings_year),
                commissionsEarned: Number(r.commissions_earned),
                commissionsAvailable: Number(r.commissions_available),
                year: Number(r.year),
            },
        }));
    } catch (err) {
        return apiFailure('GET /api/account/activity', err, { message: 'Votre synthèse est momentanément indisponible.', code: 'ACTIVITY_UNAVAILABLE' });
    }
}
