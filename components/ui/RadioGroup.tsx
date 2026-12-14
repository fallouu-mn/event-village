'use client';

import React, { useCallback, useId, useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from './cn';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Nom accessible du groupe (« Mode de remise »). */
  label: string;
  value: string;
  onChange: (next: string) => void;
  options: readonly RadioOption[];
  /** `rows` : lignes à case radio native (formulaires) ; `pills` : pastilles choisissables (filtres, heures). */
  variant?: 'rows' | 'pills';
  error?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/**
 * Lot design 2a — choix exclusif partagé (remplace les radios natifs épars et les groupes maison sans flèches).
 * Variante `rows` : vrais `<input type=radio>` (les flèches du clavier sont natives dans le groupe).
 * Variante `pills` : `radiogroup` à tabulation itinérante, flèches gauche/droite et Début/Fin comme les onglets.
 * La couleur ne porte jamais seule l'état : coche + gras sur la pilule choisie, point dans le cercle en lignes.
 */
export function RadioGroup({ label, value, onChange, options, variant = 'rows', error, description, className }: RadioGroupProps) {
  const generated = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const name = `radio-${generated}`;
  const errorId = error ? `radio-${generated}-erreur` : undefined;
  const refs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const move = useCallback(
    (from: string, delta: number | 'first' | 'last') => {
      const enabled = options.filter((o) => !o.disabled);
      if (enabled.length === 0) return;
      const i = enabled.findIndex((o) => o.value === from);
      const nextIndex =
        delta === 'first' ? 0 : delta === 'last' ? enabled.length - 1 : (i + delta + enabled.length) % enabled.length;
      const target = enabled[nextIndex];
      if (!target) return;
      onChange(target.value);
      refs.current.get(target.value)?.focus();
    },
    [onChange, options],
  );

  const onPillKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, optionValue: string) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      move(optionValue, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(optionValue, -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      move(optionValue, 'first');
    } else if (e.key === 'End') {
      e.preventDefault();
      move(optionValue, 'last');
    }
  };

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {variant === 'rows' ? (
        <div role="radiogroup" aria-label={label} aria-describedby={errorId} className="flex flex-col">
          {options.map((option) => {
            const selected = option.value === value;
            const inputId = `${name}-${option.value}`;
            return (
              <label
                key={option.value}
                htmlFor={inputId}
                className={cn(
                  'flex min-h-11 cursor-pointer items-center gap-3 border-b border-border py-2 last:border-b-0',
                  option.disabled && 'cursor-not-allowed opacity-60',
                )}
              >
                <input
                  id={inputId}
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={selected}
                  disabled={option.disabled}
                  onChange={() => onChange(option.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid h-6 w-6 flex-shrink-0 place-items-center rounded-full border bg-card transition-colors duration-fast',
                    'border-input peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
                    selected && 'border-primary',
                  )}
                >
                  {selected && <span className="h-3 w-3 rounded-full bg-primary" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn('block text-sm leading-snug text-foreground-strong', selected ? 'font-bold' : 'font-medium')}>{option.label}</span>
                  {option.description && <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{option.description}</span>}
                </span>
              </label>
            );
          })}
        </div>
      ) : (
        <div role="radiogroup" aria-label={label} aria-invalid={error ? true : undefined} aria-describedby={errorId} className="flex flex-wrap gap-2">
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
                onKeyDown={(e) => onPillKeyDown(e, option.value)}
                className={cn(
                  'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors duration-fast ease-standard',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                  'disabled:cursor-not-allowed disabled:opacity-50',
                  selected
                    ? 'border-primary-text bg-primary-soft text-primary-text'
                    : 'border-border bg-card text-foreground-strong hover:bg-muted',
                )}
              >
                {selected && (
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary-text" />
                )}
                {option.label}
              </button>
            );
          })}
        </div>
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-sm font-medium leading-snug text-danger-text">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
