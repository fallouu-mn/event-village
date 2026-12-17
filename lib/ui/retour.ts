import { lightVibration } from './haptics';

/**
 * Lot « Mouvement et retours » (règle 1) — « l'élément touché réagit lui-même ». Une seule brique pour toute l'application :
 *
 *  1. le dernier bouton touché est retenu (boutons partagés Button et IconButton, marqués `data-ev-action`) ;
 *  2. quand l'action réussit (`toast.success`, donc APRÈS la réponse du serveur, jamais avant), ce bouton devient une coche
 *     qui se dessine pendant un peu plus d'une seconde, puis reprend son contenu (app/globals.css, [data-ev-fait]), avec une
 *     vibration courte sur Android ;
 *  3. la fenêtre s'est refermée entre-temps : la coche se pose sur le bouton qui l'avait ouverte, si le focus y est revenu
 *     (Modal) ; sinon rien de plus que le message, dont la coche se dessine aussi ;
 *  4. le bouton a changé de nom (étape suivante qui réutilise le même élément, « Mettre en pause » devenu « Reprendre ») : pas
 *     de coche, elle cacherait une action que la personne n'a pas encore faite ; le nouveau nom est déjà le retour.
 *
 * Aucun état React, aucun rendu : un attribut sur un élément déjà là, que React ne connaît pas. Les lecteurs d'écran ont le
 * message (rôle `status`) ; le bouton garde son nom et le focus.
 *
 * Jamais pour un paiement : la barre « Glisser pour payer » et les confettis sont le seul grand moment (pas de marque sur
 * leurs boutons). Pour retirer un bouton de la règle : `data-ev-action={undefined}`.
 */
export const ACTION_ATTR = 'data-ev-action';
export const DONE_ATTR = 'data-ev-fait';
/** Juste moins que l'animation (1 100 ms) : l'attribut part pendant sa dernière image, sans éclair. */
export const DONE_MS = 1_080;
/** Au-delà, le message n'a plus de rapport avec le toucher. */
export const ACTION_MAX_AGE_MS = 30_000;

let touched: { el: HTMLElement; at: number; name: string } | null = null;

const nameOf = (el: HTMLElement): string => el.getAttribute('aria-label') ?? el.textContent ?? '';

function onClick(e: MouseEvent): void {
    const el = (e.target as Element | null)?.closest?.<HTMLElement>('button, a, [role="switch"]');
    if (!el) return;
    el.removeAttribute(DONE_ATTR);
    touched = el.hasAttribute(ACTION_ATTR) ? { el, at: Date.now(), name: nameOf(el) } : null;
}

/** Écoute unique de la page (ToastProvider) ; rend la fonction d'arrêt. */
export function watchActions(): () => void {
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
}

/** La coche se dessine sur `el` ; relancée si elle jouait déjà. */
export function markDone(el: HTMLElement): void {
    el.removeAttribute(DONE_ATTR);
    void el.offsetWidth;
    el.setAttribute(DONE_ATTR, '');
    window.setTimeout(() => el.removeAttribute(DONE_ATTR), DONE_MS);
}

function visible(el: Element | null): el is HTMLElement {
    return el instanceof HTMLElement && el.isConnected && el.hasAttribute(ACTION_ATTR) && el.getClientRects().length > 0;
}

/** L'action du dernier bouton touché a réussi (réponse du serveur reçue). */
export function actionSucceeded(): void {
    const last = touched;
    touched = null;
    if (!last || Date.now() - last.at > ACTION_MAX_AGE_MS) return;
    lightVibration();
    // Deux images : le temps que la page ferme sa fenêtre et rende le bouton de nouveau utilisable
    requestAnimationFrame(() => requestAnimationFrame(() => {
        if (visible(last.el) && nameOf(last.el) !== last.name) return;
        const target = visible(last.el) ? last.el : document.activeElement;
        if (visible(target)) markDone(target);
    }));
}
