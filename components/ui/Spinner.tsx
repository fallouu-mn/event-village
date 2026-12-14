import React from 'react';
import { cn } from './cn';

export interface SpinnerProps {
  /** Diamètre en px (16 dans un bouton, 20 en ligne, 32 en pleine page). */
  size?: 16 | 20 | 24 | 32 | 40;
  className?: string;
}

/**
 * Lot design 2a — l'unique indicateur de chargement circulaire de l'application.
 * Rotation bornée par la configuration d'animation (`spin` : 10 tours puis fixe, tailwind.config.ts) et
 * coupée par « réduire les animations » (`motion-safe:`). Le texte « Chargement… » qui l'accompagne
 * reste lu par les lecteurs d'écran ; ce composant est décoratif (`aria-hidden`).
 */
export const Spinner: React.FC<SpinnerProps> = ({ size = 16, className }) => (
  <span
    aria-hidden="true"
    style={{ width: size, height: size }}
    className={cn('inline-block flex-shrink-0 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin', className)}
  />
);
