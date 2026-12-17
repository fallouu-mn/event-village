'use client';

import React, { useEffect, useId, useRef } from 'react';
import { AlertCircle, Check, Minus } from 'lucide-react';
import { cn } from './cn';

export interface CheckboxProps {
  /** Libellé visible, lié au contrôle. */
  label: React.ReactNode;
  checked: boolean;
  onChange: (next: boolean) => void;
  /** État indéterminé (sélection partielle) : ni coché ni décoché, annoncé aux lecteurs d'écran. */
  indeterminate?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  /** Contenu aligné à droite sur la même ligne (prix d'un supplément, compteur…). */
  aside?: React.ReactNode;
  id?: string;
  className?: string;
}

/**
 * Lot design 2a — case à cocher partagée (remplace les 24 `<input type=checkbox>` copiés dans les écrans).
 * Zone tactile de 44 px (le libellé entier), case de 24 px bordée `input`, coche Lucide sur orange de la
 * marque, état lu par le contrôle natif (clavier : espace ; lecteurs d'écran : « case à cocher, coché »).
 * Aide et erreur reliées par `aria-describedby`, erreur sous la ligne comme dans `Field`.
 */
export function Checkbox({ label, checked, onChange, indeterminate = false, description, error, disabled = false, aside, id, className }: CheckboxProps) {
  const generated = useId();
  const controlId = id ?? `case-${generated}`;
  const ref = useRef<HTMLInputElement>(null);
  const descriptionId = description ? `${controlId}-aide` : undefined;
  const errorId = error ? `${controlId}-erreur` : undefined;
  const describedBy = [errorId, descriptionId].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label
        htmlFor={controlId}
        className={cn('flex min-h-11 cursor-pointer items-center gap-3', disabled && 'cursor-not-allowed opacity-60')}
      >
        <input
          ref={ref}
          id={controlId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            'grid h-6 w-6 flex-shrink-0 place-items-center rounded-md border bg-card text-white transition-colors duration-fast',
            'border-input peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
            (checked || indeterminate) && 'border-primary bg-primary text-primary-foreground-large',
          )}
        >
          {(indeterminate || checked) && <span key={indeterminate ? 'moins' : 'coche'} className="ev-icone-entre">{indeterminate ? <Minus size={16} strokeWidth={3} /> : <Check size={16} strokeWidth={3} />}</span>}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-snug text-foreground-strong">{label}</span>
          {description && (
            <span id={descriptionId} className="mt-0.5 block text-sm leading-snug text-muted-foreground">
              {description}
            </span>
          )}
        </span>
        {aside && <span className="flex-shrink-0 text-sm font-semibold tabular-nums text-foreground-strong">{aside}</span>}
      </label>
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-sm font-medium leading-snug text-danger-text">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
