import { reducedMotion } from './mouvement';

/**
 * Lot « Pouce », côté client (décision 4) — le bouton de la barre mène à l'étape qui manque (date, heure, conditions) au lieu de
 * rester grisé : l'étape vient en haut de l'écran et reçoit le focus (lecteur d'écran, clavier).
 */
export function bringToView(id: string, focus?: string): void {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
    const field = focus ? document.getElementById(focus) : target.querySelector<HTMLElement>('input, select, button');
    field?.focus({ preventScroll: true });
}

/** À poser en `ref` sur un message d'erreur : il vient à l'écran en paraissant, même derrière la barre fixe ou plus haut. */
export function showMessage(message: HTMLElement | null): void {
    message?.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
}
