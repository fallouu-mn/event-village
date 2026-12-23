/**
 * Lot « Droits admin — A » (Q3) — raisons fermées d'un remboursement de billet, ou de l'annulation d'une réservation de salle ou
 * de table, par l'administration : sur demande du client ou en modération, jamais autrement. Le texte envoyé à la base est
 * « libellé — commentaire » ; private.admin_refund_reason_ok (20270310000003_ldroa_argent.sql) n'accepte que ces libellés
 * (égalité vérifiée par tests/schema/ldroa-statique.test.ts). Module sans dépendance : utilisé par les écrans.
 */
export const REFUND_MOTIVES = [
    { code: 'CLIENT_ERREUR', label: 'Demande du client : achat en double ou par erreur' },
    { code: 'CLIENT_EMPECHE', label: 'Demande du client : ne peut plus venir' },
    { code: 'CLIENT_NON_CONFORME', label: 'Demande du client : prestation non assurée ou non conforme' },
    { code: 'MODERATION_REGLES', label: 'Modération : contenu ou partenaire contraire aux règles' },
    { code: 'MODERATION_IRREGULIERE', label: 'Modération : opération irrégulière' },
] as const;

export type RefundMotiveCode = (typeof REFUND_MOTIVES)[number]['code'];

/** Commentaire exigé en plus de la raison. */
export const REFUND_COMMENT_MIN = 5;
export const REFUND_COMMENT_MAX = 300;

export const REFUND_MOTIVE_REQUIRED_TEXT = 'Choisissez une raison dans la liste et ajoutez un commentaire (5 caractères au moins) : le client et le partenaire les reçoivent.';

/** « libellé — commentaire », ou null si la raison n'est pas dans la liste ou si le commentaire est trop court. */
export function refundReason(motive: unknown, comment: unknown): string | null {
    const found = REFUND_MOTIVES.find((m) => m.code === motive);
    const text = typeof comment === 'string' ? comment.replace(/\s+/g, ' ').trim() : '';
    if (!found || text.length < REFUND_COMMENT_MIN) return null;
    return `${found.label} — ${text.slice(0, REFUND_COMMENT_MAX)}`;
}
