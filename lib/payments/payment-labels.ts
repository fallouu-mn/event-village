import { OPERATOR_LABELS } from '@/lib/samirpay/types';

/** Lot 9 (9.2, D-cpt 3) : libellés de Mes paiements, faits côté serveur. Une valeur inconnue n'est jamais affichée brute. */

const STATUS_LABELS: Readonly<Record<string, string>> = {
    SUCCESS: 'Confirmé',
    PENDING: 'En attente',
    FAILED: 'Échoué',
    CANCELLED: 'Annulé',
    EXPIRED: 'Expiré',
    REFUND_PENDING: 'Remboursement en cours',
    REFUNDED: 'Remboursé',
    PARTIAL: 'Remboursé en partie',
};

const TARGET_LABELS: Readonly<Record<string, string>> = {
    TICKET: 'Événement',
    SUBSCRIPTION: 'Abonnement',
    ORDER: 'Commande',
    HALL_RESERVATION: 'Réservation de salle',
    TABLE_RESERVATION: 'Réservation de table',
    OTHER: 'Autre paiement',
};

/** Lot 9 bis (B9, contrat 5.1) : état honnête d'un remboursement présent dans « Versements à reprendre ». */
export const REFUND_DELAYED_LABEL = 'Remboursement retardé, l’équipe Event Village s’en occupe.';

/** Lot P1 (D3) : argent encaissé, achat que la base refuse de confirmer. Texte décidé par Fallou (30/12/2026). */
export const PAYMENT_REVIEW_LABEL = 'Paiement reçu, en cours de vérification. Nous vous contactons rapidement.';

/** Lot P1-bis (point 11) : le même état dans « Mes paiements », où la place manque. */
export const PAYMENT_REVIEW_SHORT_LABEL = 'Paiement reçu, en cours de vérification';

/**
 * Lot 9 bis (B9), réuni au lot P1-bis (M-2) : un versement non soldé se dit-il « retardé » au bénéficiaire ? Bloqué (hors
 * simulation), refusé, incertain ou signalé en retard. Jamais s'il est versé chez SamirPay (issue pas encore écrite) ou si une
 * seconde transaction a été reçue : l'argent est peut-être déjà arrivé. Même règle que les avis REFUND_DELAYED et WITHDRAWAL_DELAYED.
 */
export function cashoutIsDelayed(c: { status: string; blocked_reason: string | null; delay_flagged_at: string | null; provider_status: string | null }): boolean {
    if (c.status === 'ECHOUE') return true;
    if (c.provider_status === 'SUCCESS' || c.blocked_reason === 'SECONDE_TRANSACTION') return false;
    return c.status === 'INCERTAIN' || c.delay_flagged_at !== null || (c.blocked_reason !== null && c.blocked_reason !== 'SIMULATED');
}

/**
 * Libellé du statut d'un paiement. Lot 9 bis (B9) : `refundDelayed` (versement du remboursement dans
 * cashouts_to_resume) remplace « Remboursement en cours » par REFUND_DELAYED_LABEL. Lot P1-bis : `underReview` (argent reçu,
 * achat à vérifier) l'emporte sur « En attente », « Échoué », « Annulé » ou « Expiré ».
 */
export function paymentStatusLabel(status: string, opts: { refundDelayed?: boolean; underReview?: boolean } = {}): string {
    if (opts.underReview) return PAYMENT_REVIEW_SHORT_LABEL;
    if (opts.refundDelayed && status === 'REFUND_PENDING') return REFUND_DELAYED_LABEL;
    return STATUS_LABELS[status] ?? 'Statut inconnu';
}

export function paymentTargetLabel(target: string): string {
    return TARGET_LABELS[target] ?? 'Autre paiement';
}

export function paymentOperatorLabel(operator: string | null, isPlatformPayment: boolean): string {
    const known = operator ? (OPERATOR_LABELS as Readonly<Record<string, string>>)[operator] : undefined;
    return known ?? (isPlatformPayment ? 'Mobile Money' : '—');
}
