import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { parseEarned } from '@/lib/finance/admin-summary';
import { dakarDay, periodDays, previousPeriod, resolvePeriod } from '@/lib/finance/period';
import { adminSignalLabel } from '@/lib/admin/activity-feed';

export const dynamic = 'force-dynamic';

interface ReadResult { error: { message: string } | null }

/** Lève une erreur explicite si une lecture a échoué (jamais de KPI calculé sur une lecture ratée). */
function ensure<T extends ReadResult>(label: string, res: T): T {
    if (res.error) throw new Error(`Lecture impossible (${label}) : ${res.error.message}`);
    return res;
}

/** Dates de création des billets de la période, lues par pages (le graphique par jour ne tronque jamais en silence). */
async function fetchTicketDates(
    supabase: ReturnType<typeof getServiceRoleClient>,
    from: string,
    to: string,
): Promise<string[]> {
    const out: string[] = [];
    const page = 1000;
    for (let offset = 0; offset < 20_000; offset += page) {
        const { data, error } = await supabase
            .from('tickets')
            .select('created_at')
            .gte('created_at', from)
            .lt('created_at', to)
            .order('created_at', { ascending: true })
            .range(offset, offset + page - 1);
        if (error) throw new Error(`billets par jour : ${error.message}`);
        out.push(...(data ?? []).map((r) => String(r.created_at)));
        if (!data || data.length < page) return out;
    }
    throw new Error('billets par jour : volume trop élevé pour le graphique');
}

/** Nombre exact de lignes (requête HEAD : aucune troncature à max_rows). */
async function countOf(label: string, query: PromiseLike<{ count: number | null; error: { message: string } | null }>): Promise<number> {
    const res = ensure(label, await query);
    return res.count ?? 0;
}

/**
 * GET /api/admin/metrics
 * KPIs agrégés depuis Supabase (CDC V3, lot 3 contrat G).
 *  - Comptages par requêtes HEAD exactes (pas de troncature à 1 000 lignes).
 * Finition 3a (1a) : plus aucune ligne du journal d'audit dans la réponse (champ recentAuditLogs retiré) : le journal est
 * réservé au SUPERADMIN (GET /api/admin/audit) alors que cette route ne demande que statistics.read.
 * Finition 3a (3) : un seul « revenu », le même que « Gagné par Event Village » de la page Finance (finance_admin_earned,
 * paiements plateforme uniquement) : earnedMonth et encashedMonth pour le mois en cours à Dakar (accueil) ; netRevenue
 * et totalVolume gardent leurs noms et donnent la même mesure depuis le début. Plus de second calcul du revenu
 * (finance_platform_revenue, commissions additionnées à part).
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'statistics.read' });
    if (!auth.authorized) return auth.errorResponse!;

    // Lot 13g-1 : période du tableau de bord (7 jours, 30 jours, ce mois-ci), période précédente comparable.
    const periodParam = req.nextUrl.searchParams.get('period') ?? 'month';
    if (periodParam !== '7d' && periodParam !== '30d' && periodParam !== 'month') {
        return NextResponse.json({ error: 'Période inconnue. Choisissez 7 jours, 30 jours ou ce mois-ci.', code: 'INVALID_PERIOD' }, { status: 400 });
    }
    const currentRes = resolvePeriod({ period: periodParam });
    if (!currentRes.ok) {
        return NextResponse.json({ error: currentRes.error, code: 'INVALID_PERIOD' }, { status: 400 });
    }
    const current = currentRes.period;
    // Lot « Droits admin — A » (Q10) : les montants (gagné, encaissé) sont des finances globales, rendus au SUPERADMIN seul
    const seesMoney = (auth.user?.roles ?? []).includes('SUPERADMIN');
    const money = (amount: number): number | null => (seesMoney ? amount : null);
    const previous = previousPeriod(periodParam);

    try {
        const supabase = getServiceRoleClient();
        const head = { count: 'exact' as const, head: true };
        const month = current;

        const [
            totalPartners, pendingPartners, validatedPartners, rejectedPartners,
            totalUsers, clientsCount, controllersCount, adminsCount, activeAmbassadors,
            totalTickets, earnedMonthRes, earnedAllRes, earnedPrevRes,
            newUsers, newUsersPrev, newPartners, newPartnersPrev, ticketsSold, ticketsSoldPrev,
            signalsRes,
        ] = await Promise.all([
            countOf('partenaires', supabase.from('partners').select('id', head)),
            countOf('partenaires en attente', supabase.from('partners').select('id', head).eq('status', 'EN_ATTENTE')),
            countOf('partenaires validés', supabase.from('partners').select('id', head).eq('status', 'VALIDE')),
            countOf('partenaires refusés', supabase.from('partners').select('id', head).eq('status', 'REJETE')),
            countOf('utilisateurs', supabase.from('users').select('id', head)),
            countOf('clients', supabase.from('users').select('id', head).eq('role', 'CLIENT')),
            countOf('contrôleurs', supabase.from('users').select('id', head).eq('role', 'CONTROLEUR')),
            countOf('administrateurs', supabase.from('users').select('id', head).in('role', ['ADMIN', 'SUPERADMIN'])),
            countOf('ambassadeurs', supabase.from('users').select('id', head).eq('referral_status', 'AMBASSADEUR')),
            countOf('billets', supabase.from('tickets').select('id', head)),
            // Paiements plateforme seulement (is_platform_payment, dans finance_admin_earned) : espèces et paiements directs exclus
            supabase.rpc('finance_admin_earned', { p_from: month.from, p_to: month.to }),
            supabase.rpc('finance_admin_earned', { p_from: null, p_to: null }),
            supabase.rpc('finance_admin_earned', { p_from: previous.from, p_to: previous.to }),
            countOf('nouveaux comptes', supabase.from('users').select('id', head).gte('created_at', current.from).lt('created_at', current.to)),
            countOf('nouveaux comptes (période précédente)', supabase.from('users').select('id', head).gte('created_at', previous.from).lt('created_at', previous.to)),
            countOf('nouveaux partenaires', supabase.from('partners').select('id', head).gte('created_at', current.from).lt('created_at', current.to)),
            countOf('nouveaux partenaires (période précédente)', supabase.from('partners').select('id', head).gte('created_at', previous.from).lt('created_at', previous.to)),
            countOf('billets vendus', supabase.from('tickets').select('id', head).gte('created_at', current.from).lt('created_at', current.to)),
            countOf('billets vendus (période précédente)', supabase.from('tickets').select('id', head).gte('created_at', previous.from).lt('created_at', previous.to)),
            supabase.from('admin_signals').select('kind, created_at').order('created_at', { ascending: false }).limit(10),
        ]);
        const earnedMonth = parseEarned(ensure('gagné de la période', earnedMonthRes).data);
        const earnedAll = parseEarned(ensure('gagné depuis le début', earnedAllRes).data);
        const earnedPrev = parseEarned(ensure('gagné (période précédente)', earnedPrevRes).data);

        // Ventes par jour de la période (billets créés, jour de Dakar), tous les jours y compris sans vente.
        const byDay = new Map<string, number>(periodDays(current).map((d) => [d, 0]));
        for (const createdAt of await fetchTicketDates(supabase, current.from, current.to)) {
            const day = dakarDay(new Date(createdAt));
            const key = `${day.y}-${String(day.m).padStart(2, '0')}-${String(day.d).padStart(2, '0')}`;
            if (byDay.has(key)) byDay.set(key, (byDay.get(key) ?? 0) + 1);
        }
        const salesByDay = [...byDay.entries()].map(([day, count]) => ({ day, count }));

        const signals = ensure('activité récente', signalsRes).data ?? [];
        const recentActivity = signals.map((s) => ({
            kind: String(s.kind),
            label: adminSignalLabel(String(s.kind)),
            createdAt: String(s.created_at),
        }));

        return NextResponse.json({
            success: true,
            kpis: {
                earnedMonth: money(earnedMonth.total),
                encashedMonth: money(earnedMonth.volume),
                month: { label: month.label, range: month.range, from: month.from, to: month.to },
                netRevenue: money(earnedAll.total),
                totalVolume: money(earnedAll.volume),
                validatedPartners,
                pendingPartners,
                rejectedPartners,
                totalPartners,
                totalUsers,
                clientsCount,
                controllersCount,
                adminsCount,
                activeAmbassadors,
                totalTickets,
                // Lot 13g-1 : période choisie, période précédente, flux et graphique du tableau de bord.
                period: {
                    key: current.key,
                    label: current.label,
                    range: current.range,
                    from: current.from,
                    to: current.to,
                    previous: { label: previous.label, range: previous.range, from: previous.from, to: previous.to },
                },
                earned: money(earnedMonth.total),
                earnedPrevious: money(earnedPrev.total),
                encashed: money(earnedMonth.volume),
                encashedPrevious: money(earnedPrev.volume),
                ticketsSold,
                ticketsSoldPrevious: ticketsSoldPrev,
                newUsers,
                newUsersPrevious: newUsersPrev,
                newPartners,
                newPartnersPrevious: newPartnersPrev,
                salesByDay,
                recentActivity,
            },
            configWarning: null,
        });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/metrics', err, { message: 'Indicateurs momentanément indisponibles.', code: 'METRICS_UNAVAILABLE' });
    }
}
