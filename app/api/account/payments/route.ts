import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { noStore } from '@/lib/auth/account-sync';
import { requireActiveSession } from '@/lib/auth/session';
import { isSimulationRun } from '@/lib/integrations/simulation';
import { cashoutIsDelayed, paymentOperatorLabel, paymentStatusLabel, paymentTargetLabel } from '@/lib/payments/payment-labels';
import { REVIEWABLE_STATUSES, underReviewAmong } from '@/lib/payments/payment-watch';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 20;
const PAGE_FORMAT = /^[1-9][0-9]{0,8}$/;

interface PaymentRow {
    id: string;
    created_at: string;
    amount: number;
    refunded_amount: number;
    operator: string | null;
    is_platform_payment: boolean;
    status: string;
    target: string;
    event_title: string | null;
}

/** Remboursements d'un paiement, au sens de GET /api/payments/[id]/status (refundDelayedOf). */
const REFUND_KINDS = ['REFUND', 'EVENT_CANCELLATION_REFUND', 'TICKET_REFUND'];
const UNPAID_REFUND_STATES = ['A_ENVOYER', 'ENVOYE', 'INCERTAIN', 'ECHOUE'];

/**
 * Design 1b (point 8) — « Remboursement en cours » dès qu'un billet du paiement l'est : un paiement confirmé (SUCCESS) ou
 * déjà remboursé en partie (PARTIAL) dont au moins un billet est au statut REMBOURSEMENT_EN_COURS (demande faite, argent
 * pas encore versé : remboursement d'un billet après un report, R32) se lit comme un paiement en remboursement. Avant : le
 * paiement restait « Confirmé » jusqu'au versement. Lecture seule (billets du paiement, quel que soit leur détenteur
 * actuel : le remboursement va à l'acheteur d'origine) ; une erreur de lecture est levée (500, jamais un état deviné).
 */
async function paymentsWithTicketInRefund(rows: PaymentRow[]): Promise<Set<string>> {
    const ids = rows.filter((r) => r.status === 'SUCCESS' || r.status === 'PARTIAL').map((r) => r.id);
    if (ids.length === 0) return new Set();
    const { data, error } = await getServiceRoleClient().from('tickets')
        .select('payment_id')
        .in('payment_id', ids)
        .eq('status', 'REMBOURSEMENT_EN_COURS');
    if (error) throw new Error(`lecture des billets en remboursement : ${error.message}`);
    return new Set((data ?? []).map((t) => String(t.payment_id)));
}

/**
 * Lot 9 bis (B9 ; décision de l'orchestrateur sur S11 : la promesse B9 l'emporte sur « route intacte » du 5.1) :
 * paiements de la page dont un remboursement non versé est bloqué (hors simulation), refusé, incertain ou signalé en
 * retard. Même règle que la page d'attente et que l'avis REFUND_DELAYED ; seuls les REFUND_PENDING sont lus, le libellé
 * ne change que pour eux. Une erreur de lecture est levée (réponse 500, jamais un état deviné).
 */
async function delayedRefundPayments(rows: PaymentRow[]): Promise<Set<string>> {
    const ids = rows.filter((r) => r.status === 'REFUND_PENDING').map((r) => r.id);
    if (ids.length === 0) return new Set();
    const { data, error } = await getServiceRoleClient().from('cashouts')
        .select('payment_id, status, blocked_reason, delay_flagged_at, provider_status')
        .in('payment_id', ids)
        .in('kind', REFUND_KINDS)
        .in('status', UNPAID_REFUND_STATES);
    if (error) throw new Error(`lecture des remboursements des paiements : ${error.message}`);
    return new Set((data ?? []).filter(cashoutIsDelayed).map((c) => String(c.payment_id)));
}

interface PaymentsReply {
    items: PaymentRow[];
    total_count: number;
    total_paid: number;
    total_refunded: number;
}

async function handle(req: NextRequest): Promise<NextResponse> {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;

    const rawPage = req.nextUrl.searchParams.get('page');
    if (rawPage !== null && !PAGE_FORMAT.test(rawPage)) {
        return NextResponse.json({ error: 'Numéro de page invalide.', code: 'INVALID_FIELD', field: 'page' }, { status: 400 });
    }
    const page = rawPage === null ? 1 : Number(rawPage);

    try {
        const { data, error } = await getServiceRoleClient().rpc('client_payments_list', {
            p: { user_id: session.user.id, page, page_size: PAGE_SIZE, include_simulated: isSimulationRun() },
        });
        if (error) throw error;
        const reply = data as PaymentsReply;
        // Design 1b (point 8) : statut retenu pour le libellé (un billet en remboursement → REFUND_PENDING).
        const inRefund = await paymentsWithTicketInRefund(reply.items);
        const items = reply.items.map((row) => (inRefund.has(row.id) ? { ...row, status: 'REFUND_PENDING' } : row));
        const delayed = await delayedRefundPayments(items);
        const underReview = await underReviewAmong(items.filter((r) => REVIEWABLE_STATUSES.includes(r.status)).map((r) => r.id));
        return NextResponse.json({
            items: items.map((row) => ({
                id: row.id,
                created_at: row.created_at,
                amount: row.amount,
                refunded_amount: row.refunded_amount,
                operator_label: paymentOperatorLabel(row.operator, row.is_platform_payment),
                status_label: paymentStatusLabel(row.status, { refundDelayed: delayed.has(row.id), underReview: underReview.has(row.id) }),
                target_label: paymentTargetLabel(row.target),
                event_title: row.event_title,
                // Lot « Légal A » (G5) : reçu disponible pour un paiement en ligne abouti
                has_receipt: row.is_platform_payment && ['SUCCESS', 'PARTIAL', 'REFUND_PENDING', 'REFUNDED'].includes(String(row.status)),
            })),
            page,
            page_size: PAGE_SIZE,
            total_count: reply.total_count,
            total_paid: reply.total_paid,
            total_refunded: reply.total_refunded,
        });
    } catch (err) {
        return apiFailure('GET /api/account/payments', err, { message: 'Vos paiements sont momentanément indisponibles. Réessayez dans un instant.', code: 'PAYMENTS_UNAVAILABLE' });
    }
}

/**
 * GET /api/account/payments?page= — Mes paiements (lot 9, 9.2, contrat 4.3, L33). 20 par page, totaux sur tout le filtre.
 * Le compte vient de la session : tout paramètre de compte est ignoré. Libellés faits ici, aucun identifiant technique rendu.
 * Lot 9 bis (B9) : un remboursement retardé se lit « Remboursement retardé, l’équipe Event Village s’en occupe. ».
 * Lot P1-bis : argent reçu mais achat à vérifier : « Paiement reçu, en cours de vérification », jamais « Échoué » ni « Expiré ».
 */
export async function GET(req: NextRequest) {
    return noStore(await handle(req));
}
