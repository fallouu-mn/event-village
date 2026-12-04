import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { requireActiveSession, requireVerifiedPhone } from '@/lib/auth/session';
import { startTicketCheckout } from '@/lib/payments/checkout.service';
import { PaymentInputError, paymentService } from '@/lib/payments/payment.service';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { CreatePaymentSchema, type CreatePaymentInput } from '@/lib/validations/payment';
import { startHallPayment } from '@/lib/halls/hall-payment.service';
import { startTablePayment } from '@/lib/tables/table-payment.service';
import { startOrderPayment } from '@/lib/orders/order-payment.service';
import { guardFeature, type Feature } from '@/lib/features/flags';
import { linkAcceptanceToPayment, requirePaymentAcceptance, type AcceptanceTarget } from '@/lib/legal/acceptance.server';

export const dynamic = 'force-dynamic';

/** Lot 7 (7.3, D55) : interrupteur de chaque cible de service ; billets et abonnements hors interrupteur. */
const SERVICE_FEATURE: Record<CreatePaymentInput['targetType'], Feature | null> = {
    HALL_RESERVATION: 'halls',
    TABLE_RESERVATION: 'tables',
    ORDER: 'orders',
    TICKET: null,
    SUBSCRIPTION: null,
    // Lot 13b : mise en avant d'un événement, hors interrupteur (comme l'abonnement)
    PROMOTION: null,
};

/**
 * POST /api/payments/create — paiement d'une cible : commande, réservation de salle ou de table,
 * abonnement ; un billet (targetId = catégorie) passe par le checkout et ses contrôles partagés
 * (en-tête Idempotency-Key obligatoire). Le montant n'est jamais fourni par le client.
 * Lot « Légal A » (G2, Q8) : corps `legal` { conditionsVersion, noWithdrawal } — conditions acceptées (une fois par version),
 * et pour un billet l'accord exprès sur l'absence de rétractation — enregistré AVANT le paiement (409 ou 400 sinon).
 */
export async function POST(req: NextRequest) {
    const session = await requireActiveSession(req);
    if (session.response) return session.response;
    // Lot 9 quater (A2 : AUD-03, G-36) : numéro prouvé par un code SMS exigé avant toute action qui donne quelque chose
    const unverified = requireVerifiedPhone(session.user);
    if (unverified) return unverified;
    let body: unknown;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ success: false, error: 'Demande illisible. Rechargez la page, puis réessayez.' }, { status: 400 });
    }
    const parsed = CreatePaymentSchema.safeParse(body);
    if (!parsed.success) {
        const operatorIssue = parsed.error.issues.some((i) => i.path[0] === 'operator');
        return NextResponse.json({
            success: false,
            error: operatorIssue ? 'Choisissez Wave ou Orange Money.' : 'Données de paiement invalides.',
            code: operatorIssue ? 'OPERATOR_REQUIRED' : 'INVALID_PAYMENT',
            details: parsed.error.flatten().fieldErrors,
        }, { status: 400 });
    }
    const input = parsed.data;
    // Lot 7 (7.3, D56) : après la session, interrupteur selon la cible (404 si le service est fermé) ;
    // billets et abonnements ne sont jamais concernés.
    const feature = SERVICE_FEATURE[input.targetType];
    if (feature) {
        const closed = await guardFeature(feature, `POST /api/payments/create (${input.targetType})`);
        if (closed) return closed;
    }
    try {
        if (input.targetType === 'TICKET') {
            const { data: cat, error } = await getServiceRoleClient().from('ticket_categories').select('id, event_id').eq('id', input.targetId).maybeSingle();
            if (error) throw new Error(`lecture de la catégorie : ${error.message}`);
            if (!cat) return NextResponse.json({ success: false, error: 'Catégorie de billet introuvable.', code: 'CATEGORY_NOT_FOUND' }, { status: 400 });
            const ticketAcceptance = await requirePaymentAcceptance({ userId: session.user.id, body, target: 'TICKET', targetId: cat.event_id });
            if (!ticketAcceptance.ok) return ticketAcceptance.response;
            const outcome = await startTicketCheckout({
                userId: session.user.id,
                body: { eventId: cat.event_id, items: [{ categoryId: cat.id, quantity: input.quantity ?? 1 }], operator: input.operator, payerPhone: input.payerPhone },
                idempotencyKey: req.headers.get('idempotency-key'),
            });
            await linkAcceptanceToPayment(ticketAcceptance.acceptanceId, session.user.id, outcome.body);
            return NextResponse.json(outcome.body, { status: outcome.status });
        }
        const acceptance = await requirePaymentAcceptance({
            userId: session.user.id, body, target: input.targetType as AcceptanceTarget, targetId: input.targetId,
        });
        if (!acceptance.ok) return acceptance.response;
        // Lot 10a (S4) : réservation de salle, paiement créé en base (hall_payment_create), montant relu sur la réservation
        if (input.targetType === 'HALL_RESERVATION') {
            const outcome = await startHallPayment({
                userId: session.user.id, reservationId: input.targetId, part: input.part, operator: input.operator, payerPhone: input.payerPhone,
            });
            await linkAcceptanceToPayment(acceptance.acceptanceId, session.user.id, outcome.body);
            return NextResponse.json(outcome.body, { status: outcome.status });
        }
        // Lot 11a (T3) : acompte d'une réservation de table, paiement créé en base (table_payment_create), montant relu
        // sur la réservation
        if (input.targetType === 'TABLE_RESERVATION') {
            const outcome = await startTablePayment({
                userId: session.user.id, reservationId: input.targetId, operator: input.operator, payerPhone: input.payerPhone,
            });
            await linkAcceptanceToPayment(acceptance.acceptanceId, session.user.id, outcome.body);
            return NextResponse.json(outcome.body, { status: outcome.status });
        }
        // Lot 12a : commande, paiement créé en base (order_payment_create), montant relu sur la commande (part payée au
        // départ, ou solde avec part: 'SOLDE'). Lot 12b : clé d'idempotence (en-tête Idempotency-Key) et montant affiché
        // comparé en base (order_payment_start)
        if (input.targetType === 'ORDER') {
            const outcome = await startOrderPayment({
                userId: session.user.id, orderId: input.targetId, part: input.part === 'SOLDE' ? 'SOLDE' : 'PREMIER',
                operator: input.operator, payerPhone: input.payerPhone,
                idempotencyKey: req.headers.get('idempotency-key'), expectedAmount: input.expectedAmount ?? null,
            });
            await linkAcceptanceToPayment(acceptance.acceptanceId, session.user.id, outcome.body);
            return NextResponse.json(outcome.body, { status: outcome.status });
        }
        // Lot 13a-1 : abonnement, paiement créé en base (subscription_payment_start), montant relu sur l'offre (période ou
        // prorata d'un changement d'offre), clé d'idempotence (en-tête Idempotency-Key) et montant affiché comparé
        // Lot 13b : mise en avant, même chemin (promotion_payment_start : forfait, jours retenus, prix relu et comparé)
        const outcome = await paymentService.createPayment(session.user.id, input, req.headers.get('idempotency-key'));
        await linkAcceptanceToPayment(acceptance.acceptanceId, session.user.id, outcome.body);
        return NextResponse.json(outcome.body, { status: outcome.status });
    } catch (err) {
        if (err instanceof PaymentInputError) {
            return NextResponse.json({ success: false, error: err.message, code: err.code }, { status: err.httpStatus });
        }
        // Erreurs métier de résolution de la cible (commande d'un tiers, déjà payée…) : PublicError, 400
        return apiFailure('POST /api/payments/create', err, { message: 'Paiement impossible pour le moment. Réessayez.', code: 'PAYMENT_CREATE_FAILED', status: 400 });
    }
}
