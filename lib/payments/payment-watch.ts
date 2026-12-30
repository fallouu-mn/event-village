/**
 * Lot P1 — suivi interne des paiements (table payment_watch, migration 20270316000002) :
 *  - D1 : file des paiements à vérifier, échecs de suite, avis aux administrateurs après 3 échecs ;
 *  - D3 : paiement encaissé que la base refuse de confirmer, mis « à vérifier ».
 * Tout s'écrit par les fonctions de la base ; une erreur de lecture ou d'écriture est levée, jamais ignorée.
 */
import { getServiceRoleClient } from '@/lib/supabase/server';
import type { PaymentRecord } from './confirmation.service';
import { rpcWithRetry } from './rpc';

/** Statuts d'un paiement dont l'argent peut encore attendre une vérification (les autres sont réglés ou remboursés). */
export const REVIEWABLE_STATUSES: readonly string[] = ['PENDING', 'FAILED', 'CANCELLED', 'EXPIRED'];

export type DueQueue = 'PENDING' | 'LATE' | 'ORPHAN';
export interface DuePayment { payment: PaymentRecord; failures: number }

/** Paiements à vérifier : dernière tentative la plus ancienne d'abord ; ni en attente d'un nouvel essai, ni « à vérifier ». */
export async function duePayments(queue: DueQueue, window: { before: string; after?: string }, limit: number): Promise<DuePayment[]> {
    const { data, error } = await rpcWithRetry<DuePayment[]>('payments_reconcile_due', {
        p_kind: queue, p_before: window.before, p_after: window.after ?? null, p_limit: limit,
    });
    if (error) throw new Error(`lecture des paiements à vérifier (${queue}) : ${error.message}`);
    return data ?? [];
}

export async function recordReconcileFailure(paymentId: string, message: string): Promise<number> {
    const { data, error } = await rpcWithRetry<number>('payment_reconcile_failed', { p_payment_id: paymentId, p_error: message });
    if (error) throw new Error(`échec du paiement ${paymentId} non compté : ${error.message}`);
    return Number(data ?? 0);
}

export async function clearReconcileFailures(paymentId: string): Promise<void> {
    const { error } = await rpcWithRetry('payment_reconcile_ok', { p_payment_id: paymentId });
    if (error) throw new Error(`échecs du paiement ${paymentId} non remis à zéro : ${error.message}`);
}

/** Le paiement est-il « à vérifier » (encaissé, achat non confirmable) ? */
export async function isUnderReview(paymentId: string): Promise<boolean> {
    const { data, error } = await getServiceRoleClient().from('payment_watch').select('review_at').eq('payment_id', paymentId).maybeSingle();
    if (error) throw new Error(`suivi du paiement ${paymentId} illisible : ${error.message}`);
    return Boolean(data?.review_at);
}

/** Lot P1-bis (point 11) : parmi ces paiements, ceux qui sont « à vérifier ». */
export async function underReviewAmong(paymentIds: string[]): Promise<Set<string>> {
    if (paymentIds.length === 0) return new Set();
    const { data, error } = await getServiceRoleClient().from('payment_watch').select('payment_id').in('payment_id', paymentIds).not('review_at', 'is', null);
    if (error) throw new Error(`suivi des paiements illisible : ${error.message}`);
    return new Set((data ?? []).map((w) => String(w.payment_id)));
}

/**
 * Met le paiement « à vérifier » et prévient les administrateurs, dans une seule transaction de la base. Rend le statut du
 * paiement ; `underReview` faux si le paiement vient d'être confirmé ou remboursé par un autre chemin.
 */
export async function markForReview(paymentId: string, reason: string, source: string): Promise<{ underReview: boolean; status: string }> {
    const { data, error } = await rpcWithRetry<{ under_review: boolean; status: string }>('payment_review_mark', { p_payment_id: paymentId, p_reason: reason, p_source: source });
    if (error || !data) throw new Error(`Paiement ${paymentId} encaissé, non confirmable (${reason}), et non signalé : ${error?.message ?? 'réponse vide'}`);
    return { underReview: data.under_review, status: data.status };
}
