import { NextRequest, NextResponse } from 'next/server';
import { scheduleReminders } from '@/lib/notifications/reminders';
import { refuseUnlessCron } from '@/lib/security/cron-auth';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 6.5 (contrat I3) — planification des rappels J-1, H-3 et du rappel du contrôleur : crée dans la boîte
 * d'envoi les rappels dont l'échéance vient de passer (fenêtre de 15 min, sans rattrapage, idempotent).
 * L'envoi revient à /api/cron/notifications-dispatch. Planification : toutes les 5 minutes
 * (supabase/ops/schedule-crons.sql). Protégée par CRON_SECRET (Authorization: Bearer), sans repli.
 * Aucune heure ni aucun filtre ne vient de la requête.
 * Finition 1 (E-20) : clôt aussi les invitations de contrôleur échues (RPC controller_invitations_expire_due :
 * EXPIRED et avis CONTROLLER_INVITATION_EXPIRED à la partenaire, une fois par invitation), sans nouvelle tâche planifiée.
 */
async function expireControllerInvitations(): Promise<number> {
    const { data, error } = await getServiceRoleClient().rpc('controller_invitations_expire_due');
    if (error) throw new Error(`controller_invitations_expire_due : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: boolean; expired?: number } | null;
    if (!reply || reply.ok !== true) throw new Error(`controller_invitations_expire_due : réponse inattendue ${JSON.stringify(data)}`);
    return Number(reply.expired ?? 0);
}

/**
 * Lot 11c-a : rappel la veille au titulaire d'une table d'un événement qui a encore des places à envoyer
 * (event_table_seats_reminders : une fois par table, à partir de 10 h, avis facultatif EVENT_TABLE_SEATS_REMINDER).
 */
async function remindTableSeats(): Promise<number> {
    const { data, error } = await getServiceRoleClient().rpc('event_table_seats_reminders', { p: {} });
    if (error) throw new Error(`event_table_seats_reminders : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: boolean; created?: number } | null;
    if (!reply || reply.ok !== true) throw new Error(`event_table_seats_reminders : réponse inattendue ${JSON.stringify(data)}`);
    return Number(reply.created ?? 0);
}

/**
 * Lot 13a-1 : rappels de fin d'essai et de fin d'offre (subscription_daily : J-7, J-3 et fin, une fois chacun, à partir de
 * 9 h ; avis SUBSCRIPTION_*), et plan de la fiche tenu à jour quand une période payée d'avance commence. Sans nouvelle
 * tâche planifiée.
 */
async function remindSubscriptions(): Promise<number> {
    const { data, error } = await getServiceRoleClient().rpc('subscription_daily', { p: {} });
    if (error) throw new Error(`subscription_daily : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: boolean; created?: number } | null;
    if (!reply || reply.ok !== true) throw new Error(`subscription_daily : réponse inattendue ${JSON.stringify(data)}`);
    return Number(reply.created ?? 0);
}

/**
 * Lot « theme/animation » : rappels des favoris (favorite_reminders_run : « C'est demain » la veille à partir de 18 h,
 * « Il reste peu de places » ; une fois par sorte, client et événement, deux par jour au plus, rien la nuit sauf événement
 * dans moins de 12 h ; avis FAVORITE_*, cloche et notification du téléphone). Sans nouvelle tâche planifiée.
 */
async function remindFavorites(): Promise<number> {
    const { data, error } = await getServiceRoleClient().rpc('favorite_reminders_run', { p: {} });
    if (error) throw new Error(`favorite_reminders_run : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: boolean; tomorrow?: number; few_left?: number } | null;
    if (!reply || reply.ok !== true) throw new Error(`favorite_reminders_run : réponse inattendue ${JSON.stringify(data)}`);
    return Number(reply.tomorrow ?? 0) + Number(reply.few_left ?? 0);
}

/**
 * Lot 13b : mises en avant (promotion_daily) : jours retenus par un paiement qui n'aboutit pas rendus, mise en avant
 * arrêtée quand l'événement n'est plus disponible (annulé, retiré, terminé ou commencé : retour à l'automatique), rappels
 * la veille du dernier jour (à partir de 9 h) et à la fin, une fois chacun (avis PROMOTION_*). Sans nouvelle tâche planifiée.
 */
async function runPromotions(): Promise<number> {
    const { data, error } = await getServiceRoleClient().rpc('promotion_daily', { p: {} });
    if (error) throw new Error(`promotion_daily : ${error.code ?? ''} ${error.message}`);
    const reply = data as { ok?: boolean; created?: number } | null;
    if (!reply || reply.ok !== true) throw new Error(`promotion_daily : réponse inattendue ${JSON.stringify(data)}`);
    return Number(reply.created ?? 0);
}

async function run(req: NextRequest) {
    const refused = refuseUnlessCron(req);
    if (refused) return refused;
    try {
        const report = await scheduleReminders();
        const invitationsExpired = await expireControllerInvitations();
        const tableSeatReminders = await remindTableSeats();
        const subscriptionReminders = await remindSubscriptions();
        const favoriteReminders = await remindFavorites();
        const promotionReminders = await runPromotions();
        return NextResponse.json({ ok: true, created: report.created, events: report.events, invitations_expired: invitationsExpired, table_seat_reminders: tableSeatReminders, subscription_reminders: subscriptionReminders, favorite_reminders: favoriteReminders, promotion_reminders: promotionReminders });
    } catch (err) {
        console.error('[cron reminders] planification des rappels impossible :', err instanceof Error ? err.message : String(err));
        return NextResponse.json({ error: 'Planification des rappels momentanément impossible.', code: 'REMINDERS_FAILED' }, { status: 500 });
    }
}

export const GET = run;
export const POST = run;
