import React from 'react';
import { cn } from './cn';

export interface ProgressBarProps {
  /** Avancement en pourcentage (0–100, borné ici). */
  value: number;
  /** Nom accessible (« Part de l'essai écoulée »). */
  label: string;
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

const TONES: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  brand: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
};

/**
 * Lot design 2a — barre de progression partagée (remplace les trois bricolages à `role=progressbar` :
 * essai d'abonnement, plafond SMS des campagnes). Piste de 8 px sur `muted`, remplissage animé en
 * largeur seulement quand la valeur change (transition 250 ms, coupée par « réduire les animations »).
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ value, label, tone = 'brand', className }) => {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-slow ease-out motion-reduce:transition-none', TONES[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};
