import React from 'react';
import { cn } from './cn';

/**
 * Lot « Mouvement et retours » (règle 3) — deux icônes au même endroit : fondu croisé, flou de 3 px, légère échelle, 180 ms
 * (app/globals.css, .ev-echange) ; jamais un changement d'un coup. `on` faux : `off` ; vrai : `onIcon`.
 * Décoratif (`aria-hidden`) : le nom et l'état sont portés par le bouton. « Réduire les animations » : échange immédiat.
 */
export function IconSwap({ on, off, onIcon, className }: { on: boolean; off: React.ReactNode; onIcon: React.ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('ev-echange', className)} data-etat={on ? 'b' : 'a'}>
      <span>{off}</span>
      <span>{onIcon}</span>
    </span>
  );
}

/**
 * Coche qui se dessine (règle 1), 20 px, couleur du texte : confirmation posée dans la page (message, bandeau, pastille).
 * Dans un bouton, rien à poser : la coche vient d'elle-même au succès (lib/ui/retour.ts).
 */
export function DrawnCheck({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('ev-coche', className)} />;
}
