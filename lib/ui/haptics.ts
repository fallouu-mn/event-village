/**
 * Design 1d (point 10) — vibration légère (12 ms) au favori ajouté et à l'achat confirmé, quand le téléphone sait le
 * faire. Jamais d'erreur : un navigateur sans vibration (iPhone, ordinateur) ou qui la refuse ne fait rien.
 *
 * Lot design 2c (idée C, décision de Fallou) : 10 à 15 ms, Android seulement, et rien quand la personne a demandé de
 * réduire les animations (réglage du téléphone) ; un téléphone en silencieux ou sans vibration n'en fait rien de lui-même.
 * Aussi au toucher des cartes-photos de l'accueil (attribut lu par l'îlot HapticTouch).
 */
export const LIGHT_VIBRATION_MS = 12;

/** Lot design 2c : élément dont le toucher fait vibrer (cartes-photos de l'accueil), lu par l'îlot HapticTouch. */
export const HAPTIC_ATTR = 'data-ev-haptic';

export function lightVibration(): void {
    try {
        if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
        if (!/Android/i.test(navigator.userAgent)) return;
        if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        navigator.vibrate(LIGHT_VIBRATION_MS);
    } catch {
        // vibration refusée par le navigateur : rien d'autre à faire
    }
}
