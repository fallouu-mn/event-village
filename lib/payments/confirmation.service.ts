/**
 * Lot 2 — confirmation et réconciliation d'un paiement, communes au webhook, à la route de statut
 * et au cron de réconciliation.
 *  - Seul le statut renvoyé par SamirPay pour l'identifiant ENREGISTRÉ fait foi.
 *  - Billetterie : la RPC payment_confirm (transaction unique, idempotente, tout ou rien) émet
 *    les billets ou bascule le paiement en remboursement ; les notifications (confirmation d'achat,
 *    nouvelle commande, catégorie ou événement complet) sont mises en file dans la même transaction
 *    (lot 6) ; l'envoi du remboursement n'est lancé qu'au premier passage (REFUND_REQUIRED).
 *  - Salle, table, commande (lots 10a, 11a, 12a) et abonnement (lot 13a-1) : même principe, une RPC de
 *    confirmation propre à chaque cible, transactionnelle et idempotente.
 *  - FAILED / CANCELLED chez SamirPay : payment_release (réservations rendues) ; PENDING trop
 *    ancien, ou identifiant inconnu de SamirPay (NOT_FOUND) au-delà de la même durée : expiration.
 *  - Lot P1 (D3) : payé chez SamirPay mais refusé par la fonction de confirmation : paiement « à vérifier » et avis aux
 *    administrateurs (payment_review_mark). Il n'est ensuite ni confirmé, ni expiré, ni annulé automatiquement.
 *  - Lot P1-bis (M-5) : c'est la base qui refuse de le libérer (payment_release, UNDER_REVIEW), quel que soit le chemin ; un
 *    super-administrateur le clôt (lib/payments/payment-review.service.ts).
 */
import { getServerEnv } from '@/lib/env';
import { samirPayClient } from '@/lib/samirpay/client';
import { isSamirPayError } from '@/lib/samirpay/types';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { CashoutService } from './cashout.service';
import { isUnderReview, markForReview } from './payment-watch';
import { rpcWithRetry } from './rpc';
import { invalidatePublicEvent } from '@/lib/events/public-cache.server';
import { stockCrossedZero, stockSnapshot } from '@/lib/events/stock-watch.server';

/** Lot 7 (D4, contrat 3.5) : CLIENT_CANCEL = vérification chez SamirPay avant une annulation par le client. */
export type ConfirmSource = 'WEBHOOK' | 'STATUS_POLL' | 'RECONCILIATION' | 'CLIENT_CANCEL';

/** Lot P1-bis (M-5) : un paiement mis « à vérifier » entre-temps n'est pas libéré ; la base en décide, sous le verrou du paiement. */
export type ReleaseOutcome = 'CHANGED' | 'UNCHANGED' | 'UNDER_REVIEW';

export interface PaymentRecord {
    id: string;
    status: string;
    client_id: string;
    payment_target: string;
    amount: number;
    currency: string | null;
    external_order_id: string | null;
    external_transaction_id: string | null;
    payer_phone: string | null;
    created_at: string;
    order_id: string | null;
    hall_reservation_id: string | null;
    table_reservation_id: string | null;
    subscription_plan_id: string | null;
    partner_id: string | null;
    event_id: string | null;
    metadata: Record<string, unknown> | null;
}

/**
 * Lot 9 bis (H1, B102, consigne : constante, pas un réglage) : un FAILED lu chez SamirPay n'est pas définitif pendant
 * 2 h après la création du paiement (l'expiration d'un paiement peut redevenir un succès, v1.2).
 */
export const PROVIDER_FAILED_GRACE_MS = 2 * 3_600_000;

export type ReconcileOutcome =
    | 'CONFIRMED' | 'ALREADY_CONFIRMED' | 'REFUND_REQUIRED' | 'REFUND_IN_PROGRESS' | 'FAILED' | 'CANCELLED' | 'EXPIRED'
    | 'STILL_PENDING' | 'NO_PROVIDER_ID' | 'PROVIDER_NOT_FOUND' | 'PROVIDER_UNAVAILABLE' | 'NOT_CONFIRMABLE';

/** Lot P1 (D1) : limites posées par la tâche payments-reconcile ; absentes ailleurs. */
export interface ReconcileOptions {
    /** Délai d'une lecture chez SamirPay. */
    readTimeoutMs?: number;
    /** Reste-t-il le temps d'envoyer un remboursement ? Sinon il reste à envoyer, repris par la tâche (resumeUnsent). */
    maySend?: () => boolean;
}

export async function loadPayment(id: string): Promise<PaymentRecord | null> {
    const { data, error } = await getServiceRoleClient().from('payments').select('*').eq('id', id).maybeSingle();
    if (error) throw new Error(`Lecture du paiement ${id} impossible : ${error.message}`);
    return data as PaymentRecord | null;
}

/**
 * Confirmation billetterie par la RPC unique. Lot 10a : même chemin pour une réservation de salle, par
 * hall_payment_confirm (acompte puis solde, « payée » au total encaissé, remboursement d'un paiement impossible à
 * honorer).
 */
export async function confirmTicketPayment(
    paymentId: string, source: ConfirmSource,
    rpc: 'payment_confirm' | 'hall_payment_confirm' | 'table_payment_confirm' | 'order_payment_confirm' | 'subscription_payment_confirm' | 'promotion_payment_confirm' = 'payment_confirm',
    options: ReconcileOptions = {},
): Promise<{ result: string; cashout_id?: string; ticket_ids?: string[] }> {
    // Contre-vérification T4 : places restantes de l'événement lues avant la confirmation d'un billet (une confirmation
    // tardive, réservation déjà rendue, peut épuiser une catégorie)
    const scope = rpc === 'payment_confirm' ? await ticketPaymentScope(paymentId) : null;
    const before = scope ? await stockSnapshot(scope) : null;
    const { data, error } = await rpcWithRetry<{ result: string; cashout_id?: string; ticket_ids?: string[]; reason?: string }>(rpc, { p_payment_id: paymentId, p_source: source });
    if (error || !data) throw new Error(`Confirmation du paiement ${paymentId} impossible : ${error?.message}`);
    if (scope) {
        // « Complet » et prix d'appel du catalogue, de l'accueil et de la carte : au plus une invalidation par événement / 5 s
        for (const eventId of await stockCrossedZero(before, scope)) invalidatePublicEvent(eventId, 'stock : vente confirmée');
    }
    if (data.result === 'REFUND_REQUIRED' && data.cashout_id) {
        console.warn(`[confirmation] paiement ${paymentId} encaissé mais non honorable (${data.reason}) : remboursement`);
        if (options.maySend && !options.maySend()) {
            console.warn(`[confirmation] remboursement ${data.cashout_id} non envoyé dans ce passage (temps écoulé) : repris par la tâche payments-reconcile`);
            return data;
        }
        try {
            await CashoutService.send(data.cashout_id, { readTimeoutMs: options.readTimeoutMs });
        } catch (err) {
            console.error(`[confirmation] envoi du remboursement ${data.cashout_id} en échec :`, err instanceof Error ? err.message : String(err));
        }
    }
    return data;
}

async function releaseOther(payment: PaymentRecord, status: 'FAILED' | 'CANCELLED' | 'EXPIRED'): Promise<void> {
    // Lot 10a : un paiement de salle en échec ne touche plus la réservation (l'attente de 15 minutes se libère seule ;
    // avant, l'échec du paiement du solde annulait une réservation dont l'acompte était payé). Lot 11a : de même pour
    // une table (l'attente de paiement se libère seule ; l'état ne change que par les fonctions en base). Lot 12a : de
    // même pour une commande (avant, l'échec annulait la commande par une écriture directe, sans rendre le stock) : ses
    // produits restent tenus jusqu'à la fin de l'attente, l'état ne change que par les fonctions en base.
    void payment;
    void status;
}

/** Événement d'un paiement de billets (périmètre de la surveillance du stock, contre-vérification T4), ou null. */
async function ticketPaymentScope(paymentId: string): Promise<{ eventIds: string[] } | null> {
    const { data, error } = await getServiceRoleClient().from('payments').select('event_id, payment_target').eq('id', paymentId).maybeSingle();
    if (error) {
        console.error(`[confirmation] événement du paiement ${paymentId} illisible (aucune invalidation du stock, cache de 60 s) :`, error.message);
        return null;
    }
    return data?.event_id && data.payment_target === 'TICKET' ? { eventIds: [String(data.event_id)] } : null;
}

/** Passage en échec, annulation ou expiration (réservations rendues). */
export async function releasePayment(payment: PaymentRecord, status: 'FAILED' | 'CANCELLED' | 'EXPIRED', reason: string): Promise<ReleaseOutcome> {
    // Contre-vérification T4 : une réservation rendue peut faire repartir une catégorie de zéro place
    const scope = payment.payment_target === 'TICKET' && payment.event_id ? { eventIds: [payment.event_id] } : null;
    const before = scope ? await stockSnapshot(scope) : null;
    const { data, error } = await rpcWithRetry<{ changed: boolean; status: string | null; code?: string }>('payment_release', { p_payment_id: payment.id, p_status: status, p_reason: reason });
    if (error) throw new Error(`Libération du paiement ${payment.id} impossible : ${error.message}`);
    if (scope && data?.changed) {
        for (const eventId of await stockCrossedZero(before, scope)) invalidatePublicEvent(eventId, 'stock : réservation rendue');
    }
    if (data?.changed && payment.payment_target !== 'TICKET') await releaseOther(payment, status);
    if (data?.code === 'UNDER_REVIEW') return 'UNDER_REVIEW';
    return data?.changed ? 'CHANGED' : 'UNCHANGED';
}

/** Lot P1 (D3) : argent encaissé, achat refusé par la base. Un paiement réglé entre-temps par un autre chemin garde son issue. */
async function putUnderReview(paymentId: string, reason: string, source: ConfirmSource): Promise<ReconcileOutcome> {
    const { underReview, status } = await markForReview(paymentId, reason, source);
    if (underReview) return 'NOT_CONFIRMABLE';
    return status === 'SUCCESS' ? 'ALREADY_CONFIRMED' : 'REFUND_IN_PROGRESS';
}

/**
 * Interroge SamirPay avec l'identifiant enregistré et applique le résultat (commun au webhook,
 * à la route de statut et au cron).
 */
export async function reconcilePayment(payment: PaymentRecord, source: ConfirmSource, options: ReconcileOptions = {}): Promise<ReconcileOutcome> {
    if (!payment.external_transaction_id) return 'NO_PROVIDER_ID';
    // Lot P1 (D3) : un paiement « à vérifier » attend une décision humaine, quel que soit le chemin (webhook, écran, tâche)
    if (await isUnderReview(payment.id)) return 'NOT_CONFIRMABLE';
    const supabase = getServiceRoleClient();
    let providerStatus: string;
    try {
        providerStatus = (await samirPayClient.checkTransactionStatus(payment.external_transaction_id, { timeoutMs: options.readTimeoutMs })).status;
    } catch (err) {
        if (isSamirPayError(err) && err.kind === 'NOT_FOUND') {
            providerStatus = 'NOT_FOUND';
        } else {
            console.error(`[réconciliation] statut SamirPay du paiement ${payment.id} indisponible :`, err instanceof Error ? err.message : String(err));
            return 'PROVIDER_UNAVAILABLE';
        }
    }
    const { error: stampErr } = await supabase.from('payments').update({ last_reconciled_at: new Date().toISOString() }).eq('id', payment.id);
    if (stampErr) console.error(`[réconciliation] horodatage du paiement ${payment.id} impossible :`, stampErr.message);

    // Lot 9 bis (H5, R103) : un identifiant que SamirPay ne connaît pas (404 NOT_FOUND, format C) n'attend plus sans
    // fin. Au-delà de la durée maximale d'attente, le paiement PENDING expire (réservations rendues, provider_final
    // faux) : il reste surveillé par le cron des succès tardifs.
    if (providerStatus === 'NOT_FOUND') {
        const ageMinutes = (Date.now() - new Date(payment.created_at).getTime()) / 60_000;
        if (payment.status === 'PENDING' && ageMinutes > getServerEnv().PAYMENT_PENDING_MAX_AGE_MINUTES) {
            return await releasePayment(payment, 'EXPIRED', 'PROVIDER_NOT_FOUND') === 'UNDER_REVIEW' ? 'NOT_CONFIRMABLE' : 'EXPIRED';
        }
        return 'PROVIDER_NOT_FOUND';
    }

    if (providerStatus === 'SUCCESS') {
        // Lot 13a-1 : l'abonnement est confirmé en base (subscription_payment_confirm : période créée, grand livre, paiement
        // en double remboursé, dans une seule transaction) ; avant, activateSubscription écrivait la fiche après le passage
        // en SUCCESS, hors transaction (un échec laissait un paiement encaissé sans abonnement).
        const rpc = payment.payment_target === 'TICKET' ? 'payment_confirm'
            : payment.payment_target === 'HALL_RESERVATION' ? 'hall_payment_confirm'
            : payment.payment_target === 'TABLE_RESERVATION' ? 'table_payment_confirm'
            : payment.payment_target === 'ORDER' ? 'order_payment_confirm'
            : payment.payment_target === 'SUBSCRIPTION' ? 'subscription_payment_confirm'
            // Lot 13b : mise en avant activée en base au succès confirmé (jours repris ou paiement remboursé en entier)
            : payment.payment_target === 'PROMOTION' ? 'promotion_payment_confirm' : null;
        if (!rpc) {
            console.error(`[réconciliation] paiement ${payment.id} payé chez SamirPay, cible inconnue (${payment.payment_target})`);
            return putUnderReview(payment.id, 'UNKNOWN_TARGET', source);
        }
        const r = await confirmTicketPayment(payment.id, source, rpc, options);
        if (r.result === 'CONFIRMED' || r.result === 'ALREADY_CONFIRMED' || r.result === 'REFUND_REQUIRED' || r.result === 'REFUND_IN_PROGRESS') return r.result;
        console.error(`[réconciliation] paiement ${payment.id} payé chez SamirPay mais non confirmable (${r.result})`);
        return putUnderReview(payment.id, r.result, source);
    }
    if (providerStatus === 'FAILED' || providerStatus === 'CANCELLED') {
        // Lot 9 bis (H1, B102) : un FAILED peut être l'expiration d'un paiement qui redevient un succès (v1.2) ; il
        // n'est définitif qu'à partir de 2 h après la création. CANCELLED reste définitif tout de suite.
        const final = providerStatus === 'CANCELLED' || Date.now() - new Date(payment.created_at).getTime() >= PROVIDER_FAILED_GRACE_MS;
        if (payment.status === 'PENDING' && await releasePayment(payment, providerStatus, `PROVIDER_${providerStatus}`) === 'UNDER_REVIEW') return 'NOT_CONFIRMABLE';
        if (final && (providerStatus === 'FAILED' || payment.status !== 'PENDING')) {
            const { error } = await supabase.from('payments').update({ provider_final: true, provider_status: `PROVIDER_${providerStatus}` })
                .eq('id', payment.id).in('status', ['FAILED', 'CANCELLED', 'EXPIRED']);
            if (error) throw new Error(`Statut final du paiement ${payment.id} non enregistré : ${error.message}`);
        }
        return providerStatus;
    }
    // PENDING chez SamirPay
    const ageMinutes = (Date.now() - new Date(payment.created_at).getTime()) / 60_000;
    if (payment.status === 'PENDING' && ageMinutes > getServerEnv().PAYMENT_PENDING_MAX_AGE_MINUTES) {
        return await releasePayment(payment, 'EXPIRED', 'PENDING_TOO_OLD') === 'UNDER_REVIEW' ? 'NOT_CONFIRMABLE' : 'EXPIRED';
    }
    return 'STILL_PENDING';
}
