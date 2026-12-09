/**
 * Lot « Légal A » (G28) — signaler un contenu : libellés partagés par le formulaire, la route et l'administration
 * (module pur). Motifs et sortes de fiches identiques à public.content_reports
 * (supabase/migrations/20270115000005_llegala_signalements.sql).
 */
// Lot « Nettoyage et passation » (C5) : PARTNER = page publique d'un prestataire (/p/<nom>), migration 20270218000001.
export const REPORT_TARGETS = ['EVENT', 'HALL', 'VENUE', 'PRODUCT', 'PARTNER'] as const;
export type ReportTarget = typeof REPORT_TARGETS[number];

export const REPORT_TARGET_LABEL: Record<ReportTarget, string> = {
    EVENT: 'Événement',
    HALL: 'Salle',
    VENUE: 'Établissement',
    PRODUCT: 'Plat',
    PARTNER: 'Page du prestataire',
};

export const REPORT_REASONS = ['ILLEGAL', 'HATE', 'FRAUD', 'MISLEADING', 'SHOCKING', 'RIGHTS', 'OTHER'] as const;
export type ReportReason = typeof REPORT_REASONS[number];

export const REPORT_REASON_LABEL: Record<ReportReason, string> = {
    ILLEGAL: 'Contenu illégal',
    HATE: 'Haine ou violence',
    FRAUD: 'Arnaque ou fraude',
    MISLEADING: 'Information fausse',
    SHOCKING: 'Image ou texte choquant',
    RIGHTS: 'Mes droits ne sont pas respectés',
    OTHER: 'Autre chose',
};

/** Quotas d'un compte (posés par POST /api/reports avant la base). */
export const REPORT_QUOTA = { perHour: 5, perDay: 20 } as const;

/** Lien « Signaler » d'une fiche (page /signaler, connexion demandée si besoin). */
export function reportHref(target: ReportTarget, id: string): string {
    return `/signaler?type=${target}&id=${encodeURIComponent(id)}`;
}
