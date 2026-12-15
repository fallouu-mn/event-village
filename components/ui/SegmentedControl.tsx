'use client';

import React, { useCallback, useRef } from 'react';
import { cn } from './cn';

export interface SegmentedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  /** Nom accessible du groupe (« Durée affichée »). */
  label: string;
  value: string;
  onChange: (next: string) => void;
  options: readonly SegmentedOption[];
  className?: string;
}

/**
 * Lot design 2a — choix exclusif segmenté (2 à 4 valeurs courtes) : la durée d'un abonnement
 * (« Au mois / Au trimestre »), la part à payer d'une commande, le mode de remise…
 * `radiogroup` à tabulation itinérante, flèches gauche/droite ; l'état choisi est porté par le
 * fond, le gras et `aria-checked` — jamais par la couleur seule.
 */
export function SegmentedControl({ label, value, onChange, options, className }: SegmentedControlProps) {
  const refs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const move = useCallback(
    (from: string, delta: number) => {
      const enabled = options.filter((o) => !o.disabled);
      if (enabled.length === 0) return;
      const i = enabled.findIndex((o) => o.value === from);
      const target = enabled[(i + delta + enabled.length) % enabled.length];
      if (!target) return;
      onChange(target.value);
      refs.current.get(target.value)?.focus();
    },
    [onChange, options],
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, optionValue: string) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      move(optionValue, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(optionValue, -1);
    }
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn('inline-flex max-w-full items-stretch gap-1 rounded-full bg-muted p-1', className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              if (el) refs.current.set(option.value, el);
              else refs.current.delete(option.value);
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            disabled={option.disabled}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, option.value)}
            className={cn(
              'inline-flex min-h-11 min-w-0 flex-1 cursor-pointer items-center justify-center whitespace-normal rounded-full px-2 text-center text-sm leading-tight transition-colors duration-fast ease-standard sm:px-4',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted',
              'disabled:cursor-not-allowed disabled:opacity-50',
              selected ? 'bg-card font-bold text-foreground-strong shadow-sm' : 'font-medium text-muted-foreground hover:text-foreground-strong',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
