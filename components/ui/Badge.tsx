import React from 'react';
import { clsx } from 'clsx';
import { TONE_SOFT } from './tones';

export type BadgeVariant = 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  icon,
}) => {
  // Lot 5 (contrat Q) : tons sur les tokens sémantiques (components/ui/tones.ts), 12 px au moins.
  const variants: Record<BadgeVariant, string> = {
    default: TONE_SOFT.neutral,
    brand: TONE_SOFT.brand,
    success: TONE_SOFT.success,
    warning: TONE_SOFT.warning,
    danger: TONE_SOFT.danger,
    info: TONE_SOFT.info,
    neutral: 'bg-muted text-muted-foreground border-border',
  };

  const sizes = {
    sm: 'text-caption px-2 py-0.5 font-bold rounded-full gap-1',
    md: 'text-caption px-2.5 py-1 font-bold rounded-full gap-1.5',
  };

  return (
    <span
      // Lot 6 (contrat A6) : texte de 12 px admis par le contrôle des captures (pastille, MASTER.md).
      data-ev-caption=""
      className={clsx(
        'inline-flex items-center border select-none leading-tight',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
