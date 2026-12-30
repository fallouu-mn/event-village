/**
 * Lot P1-bis (point 10) — clore un paiement « à vérifier » : l'argent est reçu, mais la base a refusé de confirmer l'achat.
 * Un super-administrateur décide, note à l'appui :
 *  - DELIVER : livrer l'achat, par la fonction de confirmation de sa cible. Impossible (événement annulé, plus de place…) :
 *    rien n'est écrit et le refus dit pourquoi ;
 *  - REFUND : rembourser ce qui a été reçu, par refund_request, comme pour tout achat impossible à honorer ; l'envoi part
 *    ensuite par CashoutService (une seule fois) ; s'il n'aboutit pas, la tâche des paiements le reprend.
 * SamirPay est relu juste avant : sans succès constaté, rien n'est livré ni remboursé. Droit, mot de passe récent, verrou, note
 * et journal d'audit sont dans payment_review_close (une transaction).
 */
import { PublicError } from '@/lib/api/public-error';
import { invalidatePublicEvent } from '@/lib/events/public-cache.server';
import { stockCrossedZero, stockSnapshot } from '@/lib/events/stock-watch.server';
import { samirPayClient } from '@/lib/samirpay/client';
import { isSamirPayError } from '@/lib/samirpay/types';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { CashoutService } from './cashout.service';
import { loadPayment } from './confirmation.service';
import { isUnderReview } from './payment-watch';

export type ReviewDecision = 'DELIVER' | 'REFUND';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NOTE_MIN = 10;
const NOTE_MAX = 500;
const NOT_UNDER_REVIEW = 'Ce paiement n’est plus à vérifier : relisez la liste.';

/** Refus de payment_review_close → statut HTTP ; tout autre code est une panne. */
const REFUSALS: Readonly<Record<string, number>> = {
    INVALID_FIELD: 400,
    REASON_REQUIRED: 400,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    PAYMENT_NOT_FOUND: 404,
    NOT_UNDER_REVIEW: 409,
    PROVIDER_NOT_PAID: 409,
    NOT_DELIVERABLE: 409,
};

export interface ReviewOutcome {
    ok: true;
    decision: ReviewDecision;
    /** Remboursement seulement : l'argent est-il déjà parti ? Sinon la tâche des paiements s'en charge. */
    refund_sent?: boolean;
}

export async function closePaymentReview(input: { paymentId: string; actorId: string; sessionId: string; decision: unknown; note: unknown }): Promise<ReviewOutcome> {
    if (!UUID_RE.test(input.paymentId)) throw new PublicError('Paiement introuvable.', 'PAYMENT_NOT_FOUND', 404);
    if (input.decision !== 'DELIVER' && input.decision !== 'REFUND') throw new PublicError('Choisissez de livrer l’achat ou de rembourser le paiement.', 'INVALID_FIELD', 400);
    const decision: ReviewDecision = input.decision;
    const note = typeof input.note === 'string' ? input.note.trim() : '';
    if (note.length < NOTE_MIN || note.length > NOTE_MAX) throw new PublicError(`Écrivez une note (de ${NOTE_MIN} à ${NOTE_MAX} caractères).`, 'REASON_REQUIRED', 400);

    const payment = await loadPayment(input.paymentId);
    if (!payment) throw new PublicError('Paiement introuvable.', 'PAYMENT_NOT_FOUND', 404);
    if (!payment.external_transaction_id || !(await isUnderReview(payment.id))) throw new PublicError(NOT_UNDER_REVIEW, 'NOT_UNDER_REVIEW', 409);

    let providerStatus: string;
    try {
        providerStatus = (await samirPayClient.checkTransactionStatus(payment.external_transaction_id)).status;
    } catch (err) {
        if (isSamirPayError(err) && err.kind === 'NOT_FOUND') {
            providerStatus = 'NOT_FOUND';
        } else {
            console.error(`[paiement à vérifier] statut SamirPay du paiement ${payment.id} illisible avant décision :`, err instanceof Error ? err.message : String(err));
            throw new PublicError('Statut SamirPay momentanément illisible : réessayez dans un instant.', 'PROVIDER_STATUS_UNAVAILABLE', 503);
        }
    }

    // Une vente livrée ou des places rendues changent « Complet » et le prix d'appel, comme à la confirmation d'un paiement
    const scope = payment.payment_target === 'TICKET' && payment.event_id ? { eventIds: [payment.event_id] } : null;
    const before = scope ? await stockSnapshot(scope) : null;
    // Appel unique, sans nouvel essai : une réponse perdue ne doit pas faire croire à un refus
    const { data, error } = await getServiceRoleClient().rpc('payment_review_close', {
        p: { payment_id: payment.id, actor_id: input.actorId, session_id: input.sessionId, decision, note, provider_status: providerStatus, seen_transaction_id: payment.external_transaction_id },
    });
    if (error || !data) throw new Error(`Décision ${decision} sur le paiement ${payment.id} impossible : ${error?.message ?? 'réponse vide'}`);
    const out = data as { ok?: boolean; code?: string; message?: string; cashout_id?: string };
    if (out.ok !== true) {
        const code = String(out.code ?? '');
        if (!(code in REFUSALS) || !out.message) throw new Error(`Refus inattendu de payment_review_close : ${JSON.stringify(out).slice(0, 300)}`);
        throw new PublicError(out.message, code, REFUSALS[code]);
    }
    if (scope) {
        for (const eventId of await stockCrossedZero(before, scope)) invalidatePublicEvent(eventId, 'stock : paiement vérifié');
    }
    if (decision === 'DELIVER') return { ok: true, decision };
    if (!out.cashout_id) throw new Error(`Remboursement du paiement ${payment.id} décidé sans versement`);
    try {
        const sent = await CashoutService.send(out.cashout_id);
        return { ok: true, decision, refund_sent: !sent.skipped && (sent.status === 'CONFIRME' || sent.status === 'ENVOYE') };
    } catch (err) {
        // La décision est écrite : le versement suit son cours (tâche des paiements, ou « Versements à reprendre »)
        console.error(`[paiement à vérifier] envoi du remboursement ${out.cashout_id} en échec :`, err instanceof Error ? err.message : String(err));
        return { ok: true, decision, refund_sent: false };
    }
}
