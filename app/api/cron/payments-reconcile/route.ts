import { NextRequest, NextResponse } from 'next/server';
import { invalidatePublicEvent } from '@/lib/events/public-cache.server';
import { expiringReservationsScope, stockCrossedZero, stockSnapshot } from '@/lib/events/stock-watch.server';
import { logAdminAlert } from '@/lib/admin/alerts';
import { getServerEnv } from '@/lib/env';
import { CashoutService } from '@/lib/payments/cashout.service';
import { reconcilePayment, releasePayment, type ReconcileOptions } from '@/lib/payments/confirmation.service';
import { CHECK_RESERVE_MS, DB_RESERVE_MS, PassBudget, READ_TIMEOUT_MS, sendReserveMs, STEP_ENDS_MS } from '@/lib/payments/pass-budget';
import { clearReconcileFailures, duePayments, recordReconcileFailure, type DuePayment } from '@/lib/payments/payment-watch';
import { rpcWithRetry } from '@/lib/payments/rpc';
import { refuseUnlessCron } from '@/lib/security/cron-auth';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
/** Le passage s'arrête de lui-même avant 45 s (lib/payments/pass-budget.ts) ; l'hébergeur ne le coupe pas avant 60 s. */
export const maxDuration = 60;

/**
 * Lot 2.9 — réconciliation périodique (obligatoire : le webhook SamirPay n'est envoyé qu'en cas de
 * succès ; FAILED et CANCELLED ne se connaissent que par l'endpoint de statut).
 * Planification proposée : toutes les 5 minutes. Protégée par CRON_SECRET.
 *  1. purge des réservations échues ;
 *  2. paiements PENDING plus anciens que la fenêtre d'attente (PAYMENT_RECONCILE_MIN_AGE_MINUTES) :
 *     statut SamirPay (identifiant enregistré) → RPC de confirmation, échec ou annulation ; au-delà
 *     de PAYMENT_PENDING_MAX_AGE_MINUTES encore PENDING → EXPIRED, réservations rendues ;
 *  3. succès tardifs : paiements EXPIRED ou annulés par le client dans la fenêtre
 *     PAYMENT_LATE_SUCCESS_WINDOW_HOURS (au plus un contrôle toutes les 15 minutes) ; lot 9 bis (H1) : aussi les
 *     FAILED encore surveillés (provider_final faux : un FAILED lu au statut n'est définitif qu'après 2 h, S-H) ;
 *  4. PENDING sans identifiant SamirPay (initialisation interrompue) trop anciens → EXPIRED ;
 *  5. envois d'argent : confirmation des ENVOYE ; lot P1 : effets manquants repris ; envoi réservé puis interrompu → INCERTAIN ;
 *     lot 9 bis (R1, B8) : tout versement resté à envoyer (tous types, blocage SOLDE_INSUFFISANT compris) repris
 *     après 5 minutes (clé cashouts_resumed) ; puis retards signalés (cashouts_flag_delayed, refund_overdue_alert).
 *
 * Lot P1 (D1) : chaque paiement est traité à part (une erreur est journalisée, comptée, et le suivant passe) ; chaque étape
 * tourne dans son propre bloc (une étape en panne n'arrête pas les autres, le passage répond 500 avec leur nom) ; un paiement
 * en échec attend de plus en plus longtemps et alerte les administrateurs après 3 échecs ; le passage tient en 45 s, ce qui
 * n'a pas démarré repart au passage suivant.
 * Lot P1-bis : les INCERTAIN qui ont un identifiant sont relus comme les ENVOYE (M-3) ; des étapes remises 3 passages de suite
 * préviennent les administrateurs (M-6, task_deferred_record).
 */
async function run(req: NextRequest) {
    const refused = refuseUnlessCron(req);
    if (refused) return refused;
    const env = getServerEnv();
    const supabase = getServiceRoleClient();
    const now = Date.now();
    const budget = new PassBudget();
    const summary: Record<string, number> = {};
    const count = (k: string) => { summary[k] = (summary[k] ?? 0) + 1; };
    const minutesAgo = (minutes: number) => new Date(now - minutes * 60_000).toISOString();

    /** Une étape, isolée des autres. Sans le temps de la finir, elle est laissée au passage suivant. */
    const failedSteps: string[] = [];
    const deferredSteps: string[] = [];
    const step = async (name: string, reserveMs: number, work: () => Promise<void>) => {
        if (!budget.canStart(reserveMs)) {
            count('steps_deferred');
            deferredSteps.push(name);
            console.warn(`[cron payments-reconcile] ${name} : remis au passage suivant (temps écoulé)`);
            return;
        }
        try {
            await work();
        } catch (err) {
            failedSteps.push(name);
            console.error(`[cron payments-reconcile] ${name} en échec :`, err instanceof Error ? err.message : String(err));
        }
    };

    const sendMs = env.SAMIRPAY_TIMEOUT_MS;
    const checkOptions: ReconcileOptions = { readTimeoutMs: READ_TIMEOUT_MS, maySend: () => budget.canStart(sendReserveMs(sendMs)) };

    /** Un paiement, isolé des autres. Un échec est compté en base : essai suivant plus tard, alerte au troisième. */
    const handle = async (due: DuePayment, prefix: string, work: () => Promise<string | null>) => {
        let failure: string | null = null;
        try {
            const outcome = await work();
            if (outcome) count(`${prefix}_${outcome.toLowerCase()}`);
            if (outcome === 'PROVIDER_UNAVAILABLE') failure = 'statut du prestataire indisponible';
        } catch (err) {
            failure = err instanceof Error ? err.message : String(err);
            count(`${prefix}_error`);
            console.error(`[cron payments-reconcile] paiement ${due.payment.id} en erreur, on passe au suivant :`, failure);
        }
        try {
            if (failure !== null) await recordReconcileFailure(due.payment.id, failure);
            else if (due.failures > 0) await clearReconcileFailures(due.payment.id);
        } catch (err) {
            console.error('[cron payments-reconcile] suivi du paiement non enregistré :', err instanceof Error ? err.message : String(err));
        }
    };
    /** Vérifie les paiements d'une file tant que `mayStart` le permet ; la file garde ceux qui restent. */
    const check = async (queue: DuePayment[], prefix: string, mayStart: () => boolean) => {
        while (queue.length > 0 && mayStart()) {
            const due = queue.shift()!;
            await handle(due, prefix, () => reconcilePayment(due.payment, 'RECONCILIATION', checkOptions));
        }
    };

    await step('purge des réservations', DB_RESERVE_MS, async () => {
        // Contre-vérification T4 : une réservation rendue peut faire repartir une catégorie de zéro place
        const stockScope = await expiringReservationsScope();
        const stockBefore = stockScope ? await stockSnapshot(stockScope) : null;
        const { data: purged, error: purgeErr } = await rpcWithRetry<{ expired: number }>('stock_reservations_expire', {});
        if (purgeErr) throw new Error(purgeErr.message);
        if (stockScope) {
            for (const eventId of await stockCrossedZero(stockBefore, stockScope)) invalidatePublicEvent(eventId, 'stock : réservations échues');
        }
        summary.reservations_expired = purged?.expired ?? 0;
    });

    let pending: DuePayment[] = [];
    await step('paiements en attente', CHECK_RESERVE_MS, async () => {
        pending = await duePayments('PENDING', { before: minutesAgo(env.PAYMENT_RECONCILE_MIN_AGE_MINUTES) }, env.PAYMENT_RECONCILE_BATCH);
        await check(pending, 'pending', budget.step(STEP_ENDS_MS.pending, CHECK_RESERVE_MS));
    });

    let late: DuePayment[] = [];
    await step('succès tardifs', CHECK_RESERVE_MS, async () => {
        late = await duePayments('LATE', { before: minutesAgo(15), after: minutesAgo(env.PAYMENT_LATE_SUCCESS_WINDOW_HOURS * 60) }, env.PAYMENT_RECONCILE_BATCH);
        await check(late, 'late', budget.step(STEP_ENDS_MS.late, CHECK_RESERVE_MS));
    });

    await step('initialisations interrompues', DB_RESERVE_MS, async () => {
        const orphans = await duePayments('ORPHAN', { before: minutesAgo(env.PAYMENT_PENDING_MAX_AGE_MINUTES) }, env.PAYMENT_RECONCILE_BATCH);
        const mayStart = budget.step(STEP_ENDS_MS.late, DB_RESERVE_MS);
        for (const due of orphans) {
            if (!mayStart()) break;
            await handle(due, 'orphan', async () => (await releasePayment(due.payment, 'EXPIRED', 'INIT_INTERRUPTED') === 'CHANGED' ? 'EXPIRED' : null));
        }
    });

    await step('confirmation des versements envoyés', CHECK_RESERVE_MS, async () => {
        const cash = await CashoutService.confirmSent(env.PAYMENT_RECONCILE_BATCH, { readTimeoutMs: READ_TIMEOUT_MS, mayStart: budget.step(STEP_ENDS_MS.cashoutsSent, CHECK_RESERVE_MS) });
        summary.cashouts_confirmed = cash.confirmed;
        summary.cashouts_confirm_failed = cash.failed;
        if (cash.stale > 0) summary.cashouts_confirm_stale = cash.stale;
    });

    // Lot P1 (D2) : avant le passage en INCERTAIN ci-dessous, qui ne concerne que les envois sans réponse
    await step('versements sans suite', DB_RESERVE_MS, async () => {
        const effects = await CashoutService.resumeEffects(env.PAYMENT_RECONCILE_BATCH);
        summary.cashouts_effects_resumed = effects.resumed;
        summary.cashouts_effects_failed = effects.failed;
    });

    await step('envois interrompus', DB_RESERVE_MS, async () => {
        // REFUS_A_APPLIQUER (REFUSAL_TO_APPLY, cashout.service) : refus connu, en attente de ses effets, jamais incertain
        const { data: stale, error: sErr } = await supabase.from('cashouts').update({ status: 'INCERTAIN', last_error: 'envoi interrompu (réservation sans réponse enregistrée)', updated_at: new Date().toISOString() })
            .eq('status', 'A_ENVOYER').not('send_started_at', 'is', null).lt('send_started_at', minutesAgo(5))
            .or('provider_status.is.null,provider_status.neq.REFUS_A_APPLIQUER').select('id, idempotency_key, amount');
        if (sErr) throw new Error(sErr.message);
        for (const c of stale ?? []) {
            // Lot 6 (J2.2) : l'avis aux administrateurs (ADMIN_CASHOUT_UNCERTAIN) est mis en file par le trigger
            // trg_cashouts_notify dans la transaction de la mise à jour ci-dessus ; ici, le journal d'audit seul.
            const logged = await logAdminAlert({ action: 'CASHOUT_UNCERTAIN', objectType: 'cashouts', objectId: c.id, metadata: { cashout_id: c.id, idempotency_key: c.idempotency_key, amount: c.amount, detail: 'envoi interrompu (réservation sans réponse enregistrée)' } });
            if (!logged) console.error(`[cron payments-reconcile] alerte de l'envoi ${c.idempotency_key} non journalisée`);
        }
        summary.cashouts_interrupted = stale?.length ?? 0;
    });

    await step('reprise des versements', sendReserveMs(sendMs), async () => {
        const resumed = await CashoutService.resumeUnsent(env.PAYMENT_RECONCILE_BATCH, { readTimeoutMs: READ_TIMEOUT_MS, maySend: () => budget.canStart(sendReserveMs(sendMs) - READ_TIMEOUT_MS) });
        summary.cashouts_resumed = resumed.resumed;
        summary.cashouts_resume_failed = resumed.failed;
        if (resumed.deferred > 0) summary.cashouts_deferred = resumed.deferred;
    });

    // Lot 9 bis (B1, B11) : retard de plus de 30 minutes signalé une fois ; les avis partent par trg_cashouts_notify.
    await step('versements en retard', DB_RESERVE_MS, async () => {
        const { data: flagged, error: fErr } = await rpcWithRetry<number>('cashouts_flag_delayed', {});
        if (fErr) throw new Error(fErr.message);
        summary.cashouts_delayed_flagged = Number(flagged ?? 0);
    });

    // Lot « Légal A » (Q9) : remboursement non versé 10 jours après sa décision (délai promis : 15 jours) → alerte aux
    // administrateurs qui ont le droit des remboursements (cloche et notification), une fois par remboursement
    await step('remboursements en retard (10 jours)', DB_RESERVE_MS, async () => {
        const { data: overdue, error: overdueErr } = await rpcWithRetry<number>('refund_overdue_alert', {});
        if (overdueErr) throw new Error(overdueErr.message);
        summary.refunds_overdue_alerted = Number(overdue ?? 0);
    });

    // Le temps qui reste revient aux paiements non vérifiés plus haut, en gardant de quoi écrire la dernière alerte
    const leftover = () => budget.canStart(CHECK_RESERVE_MS + DB_RESERVE_MS);
    await check(pending, 'pending', leftover);
    await check(late, 'late', leftover);
    if (pending.length + late.length > 0) summary.payments_deferred = pending.length + late.length;

    await step('alerte des paiements en échec', DB_RESERVE_MS, async () => {
        const { data: alerted, error: aErr } = await rpcWithRetry<number>('payments_reconcile_alert', {});
        if (aErr) throw new Error(aErr.message);
        summary.payments_stuck_alerted = Number(alerted ?? 0);
    });

    // Lot P1-bis (M-6) : étapes remises 3 passages de suite : avis aux administrateurs. Toujours fait, même à court de temps : une
    // seule écriture, et c'est justement quand le temps manque qu'elle sert. Sans étape remise, la série repart de zéro.
    try {
        const { data: watched, error: lErr } = await rpcWithRetry<{ runs: number; alerted: boolean }>('task_deferred_record', { p_task: 'payments-reconcile', p_steps: deferredSteps });
        if (lErr) throw new Error(lErr.message);
        if (watched?.alerted) summary.steps_deferred_alerted = watched.runs;
    } catch (err) {
        failedSteps.push('suivi des étapes remises');
        console.error('[cron payments-reconcile] suivi des étapes remises en échec :', err instanceof Error ? err.message : String(err));
    }

    if (failedSteps.length > 0) {
        return NextResponse.json({ ok: false, error: 'Réconciliation incomplète.', failed_steps: failedSteps, ...summary }, { status: 500 });
    }
    return NextResponse.json({ ok: true, ...summary });
}

export const GET = run;
export const POST = run;
