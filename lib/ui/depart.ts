import { reducedMotion } from './mouvement';

/**
 * Lot « Mouvement et retours » (règle 2) — une fenêtre qui se ferme ne disparaît plus d'un coup : une copie inerte de ce
 * qu'elle affichait descend de 12 px et s'efface en 150 ms, pendant que la vraie fenêtre, elle, est déjà fermée. Le focus, le
 * défilement et les touchers sont donc rendus à la page tout de suite : l'animation ne retarde rien.
 *
 * La copie ne reçoit ni toucher, ni focus, ni lecture d'écran (`inert`, `aria-hidden`, identifiants et rôles retirés). Rien
 * si « réduire les animations » est demandé, ou si l'onglet est caché.
 */
export const LEAVE_MS = 150;

export function leaveSoftly(root: HTMLElement, scrollTop = 0): void {
    if (document.visibilityState === 'hidden') return;
    if (typeof root.animate !== 'function' || reducedMotion()) return;
    // Après la mise à jour de la page, avant la prochaine image : une fenêtre toujours là (simple nouveau rendu) reste seule
    queueMicrotask(() => {
        if (root.isConnected) return;
        const ghost = root.cloneNode(true) as HTMLElement;
        for (const el of [ghost, ...ghost.querySelectorAll('*')]) {
            for (const name of ['id', 'role', 'aria-modal', 'aria-live', 'autofocus', 'name', 'for']) el.removeAttribute(name);
            if (el instanceof HTMLElement) el.style.animation = 'none';
        }
        ghost.inert = true;
        ghost.setAttribute('aria-hidden', 'true');
        ghost.setAttribute('data-ev-depart', '');
        ghost.style.pointerEvents = 'none';
        // Au début de <body> : une fenêtre ouverte à la suite passe devant
        document.body.prepend(ghost);
        const scroller = ghost.querySelector('[data-modal-corps]');
        if (scroller) scroller.scrollTop = scrollTop;
        const options: KeyframeAnimationOptions = { duration: LEAVE_MS, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' };
        ghost.lastElementChild?.animate([{ transform: 'none' }, { transform: 'translateY(12px)' }], options);
        ghost.animate([{ opacity: 1 }, { opacity: 0 }], options);
        window.setTimeout(() => ghost.remove(), LEAVE_MS);
    });
}
