import React from 'react';
import { cn } from './cn';

export interface CountBadgeProps {
  /** Nombre de non-lues ; rien n'est affiché à 0. */
  count: number;
  className?: string;
}

/**
 * Lot design 2a — le compteur unique de l'application (cloche de l'en-tête).
 * Orange de la marque, texte sombre gras (5,12:1), petite pulsation une seule fois à chaque
 * nouveau nombre (clé = nombre, posée par l'appelant) ; jamais en boucle.
 * La barre du bas ne porte plus de compteur (décision de Fallou : la cloche suffit).
 */
export const CountBadge: React.FC<CountBadgeProps> = ({ count, className }) => {
  if (count <= 0) return null;
  return (
    <small
      aria-hidden="true"
      className={cn(
        'ev-count-pop absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-caption font-bold tabular-nums leading-none text-primary-foreground ring-2 ring-card',
        className,
      )}
    >
      {count > 99 ? '99+' : count}
    </small>
  );
};
