/**
 * Lot « Droits admin — A » — valeurs et gestes communs aux suites : raison fermée d'un remboursement décidé par
 * l'administration (Q3), motif destiné au partenaire (M7), motif d'une réactivation (Q6), et fin d'un événement par
 * l'automate (l'administration ne termine plus un événement publié, Q6).
 */
import assert from 'node:assert/strict';
import { refundReason } from '../../lib/admin/refund-motives';
import { writeLocal } from './db';

/** Corps des routes d'administration qui remboursent (POST /api/admin/tickets/[id]/refund, …/reservations/[id]/cancel). */
export const REFUND_BODY = { motive: 'CLIENT_EMPECHE', comment: 'Demande reçue au support (essai)' } as const;
/** Même raison, telle que la base la reçoit : « libellé — commentaire ». */
export const REFUND_REASON: string = refundReason(REFUND_BODY.motive, REFUND_BODY.comment) as string;
assert.ok(REFUND_REASON, 'raison fermée de test');

/** Motif destiné au partenaire à l'annulation de son événement par l'administration (10 caractères au moins). */
export const PARTNER_REASON = 'Contrôle de sécurité défavorable (essai)';
/** Motif d'une réactivation par l'administration, envoyé au partenaire. */
export const REACTIVATION_REASON = 'Vérification terminée, tout est en ordre (essai)';

/**
 * Fin d'un événement publié comme le fait la tâche planifiée events_finish_overdue pour cet événement (acteur SYSTEM, canal
 * CRON), sans attendre son passage ni toucher les événements des autres suites. Base LOCALE seulement.
 */
export async function finishBySystem(eventId: string): Promise<void> {
    await writeLocal(async (c) => {
        await c.query(`SELECT public.event_status_apply($1::uuid, 'PUBLIE', 'TERMINE', NULL, 'SYSTEM', NULL, 'CRON')`, [eventId]);
    });
}
