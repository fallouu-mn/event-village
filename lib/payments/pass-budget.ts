/**
 * Lot P1 (D1) — durée d'un passage de la tâche payments-reconcile.
 *
 * Le planificateur attend 60 s (supabase/ops/schedule-crons.sql) ; un passage s'arrête de lui-même avant 45 s. Rien n'est
 * coupé en plein travail : une opération ne DÉMARRE que si sa durée maximale tient encore dans le temps restant. Ce qui n'a
 * pas démarré reste tel quel en base et repart au passage suivant.
 */

/** Durée maximale d'un passage. */
export const PASS_LIMIT_MS = 45_000;
/** Délai d'une lecture (statut, solde) pendant un passage : une lecture coupée n'a aucun effet, elle se refait. */
export const READ_TIMEOUT_MS = 4_000;
/** Temps à garder pour vérifier un paiement : la lecture, puis les écritures en base. */
export const CHECK_RESERVE_MS = READ_TIMEOUT_MS + 2_000;
/** Temps à garder pour une étape faite seulement en base (alertes, reprises). */
export const DB_RESERVE_MS = 2_000;

/** Fin de démarrage de chaque étape : aucune ne prend le temps des suivantes. Le temps non utilisé leur revient. */
export const STEP_ENDS_MS = { pending: 8_000, late: 13_000, cashoutsSent: 17_000 } as const;

export class PassBudget {
    private readonly startedAt: number;

    constructor(private readonly limitMs: number = PASS_LIMIT_MS, private readonly clock: () => number = () => Date.now()) {
        this.startedAt = this.clock();
    }

    elapsed(): number {
        return this.clock() - this.startedAt;
    }

    /** Une opération qui dure au plus `reserveMs` peut-elle encore démarrer ? */
    canStart(reserveMs: number): boolean {
        return this.elapsed() + reserveMs <= this.limitMs;
    }

    /**
     * Garde d'une étape : démarrages permis jusqu'à `endMs`, et toujours un premier, pour qu'une étape lente ne prive jamais
     * la suivante de tout passage. La durée maximale du passage reste respectée dans les deux cas.
     */
    step(endMs: number, reserveMs: number): () => boolean {
        let first = true;
        return () => {
            const open = this.canStart(reserveMs) && (first || this.elapsed() < endMs);
            first = false;
            return open;
        };
    }
}

/** Temps à garder pour un envoi d'argent : jamais interrompu, son délai entier plus la lecture du solde et les écritures. */
export function sendReserveMs(gatewayTimeoutMs: number): number {
    return READ_TIMEOUT_MS + gatewayTimeoutMs + 2_000;
}

/**
 * Lot P1-bis (M-6) — plafond de SAMIRPAY_TIMEOUT_MS. Au pire, la relecture des versements démarre une dernière fois à 17 s
 * (STEP_ENDS_MS.cashoutsSent) et dure 6 s (CHECK_RESERVE_MS) : la reprise commence à 23 s. Un envoi demande 4 s (solde), son délai
 * entier, et 2 s d'écritures. À 15 s, il finit à 44 s : chaque passage de 45 s garde toujours la place d'un envoi. Au-delà de
 * 16 s ce ne serait plus vrai, et au-delà de 39 s plus aucun versement ne partirait. 15 s est aussi la valeur par défaut.
 */
export const MAX_GATEWAY_TIMEOUT_MS = 15_000;

/** Refus de démarrage si SAMIRPAY_TIMEOUT_MS dépasse le plafond ; null si tout va bien (absente : valeur par défaut). */
export function gatewayTimeoutStartupProblem(env: Readonly<Record<string, string | undefined>>): string | null {
    const raw = env.SAMIRPAY_TIMEOUT_MS?.trim();
    if (!raw || !(Number(raw) > MAX_GATEWAY_TIMEOUT_MS)) return null;
    return `[démarrage refusé] SAMIRPAY_TIMEOUT_MS vaut ${raw} : le maximum est ${MAX_GATEWAY_TIMEOUT_MS} (15 secondes). Au-delà, la tâche des paiements n'aurait plus le temps d'envoyer un versement à chaque passage.`;
}
