'use client';

import { useSyncExternalStore } from 'react';

const noop = (): (() => void) => () => {};

/**
 * Lot « Mes billets rapide » — valeur propre au navigateur (compte connecté…) dans un composant dont le HTML vient du
 * serveur : `whileHydrating` (ce que le serveur a rendu) tant que React reprend ce HTML, `value` ensuite. Une partie de page
 * envoyée en flux peut être reprise APRÈS l'annonce de la session : sans cela, le premier rendu du navigateur différerait du
 * HTML du serveur (erreur d'hydratation n° 418, partie redessinée). Aucun rendu de plus si les deux valeurs sont égales, ni
 * pour un composant monté dans le navigateur. `T` : valeur simple (comparée par Object.is).
 */
export function useAfterHydration<T extends string | number | boolean | null>(value: T, whileHydrating: T): T {
    return useSyncExternalStore(noop, () => value, () => whileHydrating);
}
