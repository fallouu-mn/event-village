/**
 * Lot 13g-1 — libellés du fil « Activité récente » du tableau de bord (signaux admin_signals).
 * Pur (sans next/server) : lu par la route métriques, testable seul.
 */

export const ADMIN_SIGNAL_LABELS: Readonly<Record<string, string>> = {
    EVENT_SUBMITTED: 'Événement soumis à validation',
    PARTNER_REGISTERED: 'Nouvelle candidature de partenaire',
    NOTIFICATION_FAILED: 'Envoi de notification en échec',
    SMS_DAILY_THRESHOLD: 'Plafond SMS quotidien atteint',
    SMS_OPTIONAL_80: 'SMS optionnels : seuil des 80 % atteint',
    SMS_FORECAST: 'Prévision d’épuisement du budget SMS',
    CASHOUT_UNCERTAIN: 'Versement au statut incertain',
    REFUND_TO_RETRY: 'Remboursement ou retrait à reprendre',
};

export function adminSignalLabel(kind: string): string {
    return ADMIN_SIGNAL_LABELS[kind] ?? 'Activité de la plateforme';
}
