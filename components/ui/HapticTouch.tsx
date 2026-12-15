'use client';

import { useEffect } from 'react';
import { HAPTIC_ATTR, lightVibration } from '@/lib/ui/haptics';

/**
 * Lot design 2c (idée C) — vibration courte (12 ms) au toucher d'une carte-photo de l'accueil (portes d'entrée,
 * catégories, bandeau des organisateurs). Un seul écouteur pour toute la page (délégation), aucune carte n'hydrate de
 * composant. Android seulement, rien si « réduire les animations » est demandé (lib/ui/haptics.ts).
 */
export function HapticTouch() {
  useEffect(() => {
    const onClick = (e: MouseEvent): void => {
      if ((e.target as Element | null)?.closest?.(`[${HAPTIC_ATTR}]`)) lightVibration();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
