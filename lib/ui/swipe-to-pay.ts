/**
 * Lot « Glisser pour payer » — règles du geste, sans rendu (testées sans navigateur par
 * tests/schema/glisser-payer-statique.test.ts) et appliquées par components/payment/SwipeToPay.tsx.
 *
 *  - Le paiement ne part qu'au-delà de 85 % de la course ; en dessous, la poignée revient au début.
 *  - Clavier : la flèche droite avance d'un quart, Entrée ou Espace valident d'un coup (équivalent du geste complet).
 *  - Toucher sans glisser (WCAG 2.2, 2.5.7 « mouvements de glissement ») : chaque appui avance d'un tiers ; il faut
 *    donc trois appuis rapprochés pour payer, jamais un seul. Sans nouvel appui, la poignée revient au début.
 *  - Verrou : une fois le paiement lancé, tout nouveau geste est ignoré jusqu'à la réponse (pas de double paiement par
 *    double geste ; la clé d'idempotence des écrans, elle, ne change pas).
 */
import { formatInteger } from '@/lib/format';

/** Part de la course à dépasser pour valider. */
export const SWIPE_CONFIRM_RATIO = 0.85;
/** Avance d'un appui sur la flèche droite (part de la course). */
export const SWIPE_KEY_STEP = 0.25;
/** Avance d'un appui sans glisser (part de la course) : trois appuis pour aller au bout. */
export const SWIPE_TAP_STEP = 1 / 3;
/** Délai après lequel une poignée avancée par appuis revient au début, faute de nouvel appui (ms). */
export const SWIPE_TAP_IDLE_MS = 2_500;
/** Déplacement (px) au-delà duquel un appui devient un glissement. */
export const SWIPE_MOVE_SLOP = 4;

/** Position bornée à la course [0, max]. */
export function clampSwipe(x: number, max: number): number {
    if (!Number.isFinite(x) || !Number.isFinite(max) || max <= 0) return 0;
    return Math.min(max, Math.max(0, x));
}

/** Vrai si la position valide le paiement (85 % de la course ou plus). */
export function swipeReached(x: number, max: number): boolean {
    return max > 0 && clampSwipe(x, max) >= max * SWIPE_CONFIRM_RATIO;
}

/** Position après un pas (clavier ou appui) ; jamais au-delà du bout. */
export function swipeStep(x: number, max: number, step: number): number {
    return clampSwipe(x + max * step, max);
}

/** Nom du bouton pour les lecteurs d'écran : « Payer 15 000 francs avec Wave ». */
export function swipeSpokenLabel(amount: number | null, operator: string | null): string {
    const parts = ['Payer'];
    if (amount !== null && Number.isFinite(amount)) parts.push(`${formatInteger(amount)} francs`);
    if (operator) parts.push(`avec ${operator}`);
    return parts.join(' ');
}

/** Ce qui empêche encore de payer, dans l'ordre où le client le règle ; null : la barre est prête. */
export interface SwipeBlockers {
    operatorChosen: boolean;
    termsReady: boolean;
    /** Total encore en calcul par le serveur. */
    waitingTotal?: boolean;
    /** Délai imposé par le serveur après trop d'essais (« 45 s »), ou null. */
    retryIn?: string | null;
}

/** Raison écrite sous la barre grisée (phrase courte, sans mot technique) ; null si rien ne bloque. */
export function swipeBlockReason(b: SwipeBlockers): string | null {
    if (b.retryIn) return `Vous pourrez réessayer dans ${b.retryIn}.`;
    if (b.waitingTotal) return 'Calcul du total en cours…';
    if (!b.operatorChosen) return 'Choisissez Wave ou Orange Money pour payer.';
    if (!b.termsReady) return 'Cochez les conditions ci-dessus pour payer.';
    return null;
}

/**
 * Verrou du paiement : `enter()` ne renvoie vrai qu'une fois tant que `release()` n'a pas été appelé. Deux gestes
 * rapprochés (ou un geste et la touche Entrée) ne lancent donc qu'un seul paiement.
 */
export interface SwipeGate {
    enter(): boolean;
    release(): void;
    readonly locked: boolean;
}

export function createSwipeGate(): SwipeGate {
    let locked = false;
    return {
        enter() {
            if (locked) return false;
            locked = true;
            return true;
        },
        release() {
            locked = false;
        },
        get locked() {
            return locked;
        },
    };
}
