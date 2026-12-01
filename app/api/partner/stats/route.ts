import { NextRequest, NextResponse } from "next/server";
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, serverIsPartner } from '@/lib/auth/session';
import { getServiceRoleClient } from "@/lib/supabase/server";
import {
    EMPTY_BUCKET, LEDGER_SALES_COLUMNS, LEDGER_SALES_TYPES, fetchAllRows, splitLedgerRows, ticketsOfEvents,
    type LedgerSalesRow,
} from '@/lib/partner/partner-dashboard.service';

export const dynamic = 'force-dynamic';

/** Réponse de order_partner_period_figures → chiffres des commandes (erreur de lecture remontée, jamais de zéro par défaut). */
function periodFigures(res: { data: unknown; error: { message: string } | null }): { orders: number; handed: number; basket: number; online_net: number } {
    const r = res.data as { ok?: unknown; figures?: Record<string, unknown> } | null;
    if (res.error || !r || r.ok !== true || !r.figures) throw new Error(`Lecture impossible (chiffres des commandes) : ${res.error?.message ?? JSON.stringify(res.data)}`);
    const f = r.figures;
    return { orders: Number(f.orders), handed: Number(f.handed), basket: Number(f.basket), online_net: Number(f.online_net) };
}

/**
 * GET /api/partner/stats?from&to — statistiques du partenaire sur une période (lot 3, contrat G).
 * Revenus = net organisateur des ventes en ligne de la période, lu dans le grand livre
 * (finance_ledger : écritures VENTE et REMBOURSEMENT datées de la période) ; les ventes espèces
 * (is_platform_payment = false) et les invitations n'y figurent pas. Comptages (événements, billets,
 * réservations, commandes, produits) : toutes les lignes, sans troncature.
 */
export async function GET(request: NextRequest) {
    try {
        const activeSession = await requireActiveSession(request);
        if (activeSession.response) return activeSession.response;
        const user = activeSession.user;
        if (!user || !serverIsPartner(user)) {
            return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
        }

        const { searchParams } = new URL(request.url);
        const from = searchParams.get('from') || undefined;
        const to = searchParams.get('to') || undefined;

        const supabase = getServiceRoleClient();
        const { data: partner, error: pErr } = await supabase
            .from("partners")
            .select("id")
            .eq("user_id", user.id)
            .maybeSingle();
        if (pErr) throw new Error(`Lecture impossible (profil partenaire) : ${pErr.message}`);
        if (!partner) return NextResponse.json({ error: "Profil introuvable." }, { status: 404 });
        const partnerId = partner.id;

        const period = <Q extends { gte: (c: string, v: string) => Q; lte: (c: string, v: string) => Q }>(q: Q): Q => {
            let out = q;
            if (from) out = out.gte('created_at', from);
            if (to) out = out.lte('created_at', to);
            return out;
        };

        const [events, reservations, orders, products, ledgerRows, figuresRes] = await Promise.all([
            fetchAllRows<{ id: string; status: string }>('événements', (f, t) => period(supabase
                .from("events").select("id,status,created_at").eq("partner_id", partnerId))
                .order('id', { ascending: true }).range(f, t)),
            fetchAllRows<{ id: string; status: string }>('réservations de salle', (f, t) => period(supabase
                .from("hall_reservations").select("id,status,created_at").eq("partner_id", partnerId))
                .order('id', { ascending: true }).range(f, t)),
            // Lot 12e-1, correctifs après contre-vérification (T4, décision du 29/11) : mêmes commandes que « Statistiques
            // des commandes » : commandes d'un établissement TRANSMISES (payées ou payables à la remise, jamais une commande
            // non payée), datées de leur réception (répartition par statut) ; avant : toutes les lignes créées
            fetchAllRows<{ id: string; order_status: string }>('commandes', (f, t) => {
                let q = supabase.from("orders").select("id,order_status,received_at")
                    .eq("partner_id", partnerId).not('venue_id', 'is', null).not('received_at', 'is', null);
                if (from) q = q.gte('received_at', from);
                if (to) q = q.lte('received_at', to);
                return q.order('id', { ascending: true }).range(f, t);
            }),
            fetchAllRows<{ id: string; status: string }>('produits', (f, t) => supabase
                .from("products").select("id,status").eq("partner_id", partnerId)
                .order('id', { ascending: true }).range(f, t)),
            fetchAllRows<LedgerSalesRow>('grand livre', (f, t) => period(supabase
                .from('finance_ledger')
                .select(LEDGER_SALES_COLUMNS)
                .eq('partner_id', partnerId)
                .eq('account_kind', 'ORGANISATEUR')
                .in('entry_type', LEDGER_SALES_TYPES))
                .order('id', { ascending: true }).range(f, t)),
            // T4 : chiffres des commandes (nombre, remises, panier moyen, ventes nettes) lus par la même fonction que les
            // statistiques des commandes (private.order_stats_figures via order_partner_period_figures)
            supabase.rpc('order_partner_period_figures', { p: { actor_id: user.id, from: from ?? null, to: to ?? null } }),
        ]);
        const fig = periodFigures(figuresRes);

        const tickets = await ticketsOfEvents<{ id: string; status: string }>(events.map((e) => e.id), 'id,status,created_at', { from, to });

        // Net organisateur des ventes en ligne de la période, par activité
        const split = splitLedgerRows(ledgerRows);
        const net = (key: string) => (split.byTarget[key] ?? EMPTY_BUCKET).net;
        const ticketRevenue = net('TICKET');
        // T4 et T1b : ventes nettes des commandes = statistiques des commandes (créances à reprendre déduites)
        const orderRevenue = fig.online_net;
        const hallRevenue = net('HALL_RESERVATION');
        const tableRevenue = net('TABLE_RESERVATION');

        const ordersByStatus = orders.reduce((acc: Record<string, number>, o) => {
            acc[o.order_status] = (acc[o.order_status] || 0) + 1;
            return acc;
        }, {});

        return NextResponse.json({
            success: true,
            period: { from: from || null, to: to || null },
            stats: {
                events: {
                    total: events.length,
                    byStatus: events.reduce((acc: Record<string, number>, e) => {
                        acc[e.status] = (acc[e.status] || 0) + 1;
                        return acc;
                    }, {}),
                },
                tickets: {
                    total: tickets.length,
                    sold: tickets.filter((t) => ["VALIDE", "UTILISE"].includes(t.status)).length,
                    used: tickets.filter((t) => t.status === "UTILISE").length,
                    revenue: ticketRevenue,
                },
                hallReservations: {
                    total: reservations.length,
                    confirmed: reservations.filter((r) => r.status === "CONFIRMEE").length,
                    revenue: hallRevenue,
                },
                orders: {
                    total: fig.orders,
                    completed: fig.handed,
                    revenue: orderRevenue,
                    avgBasket: fig.basket,
                    byStatus: ordersByStatus,
                },
                products: {
                    total: products.length,
                    active: products.filter((p) => p.status === "DISPONIBLE").length,
                },
                revenue: {
                    total: ticketRevenue + orderRevenue + hallRevenue + tableRevenue,
                    tickets: ticketRevenue,
                    orders: orderRevenue,
                    halls: hallRevenue,
                    tables: tableRevenue,
                },
            },
        });
    } catch (e: unknown) {
        return apiFailure('GET /api/partner/stats', e, { message: 'Statistiques momentanément indisponibles.', code: 'STATS_UNAVAILABLE', status: 500 });
    }
}
