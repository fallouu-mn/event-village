'use client';

import React from 'react';
import { Search, X } from 'lucide-react';
import { Field } from './Field';
import { cn } from './cn';

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  /** Libellé visible, ou masqué avec `hideLabel` quand un titre d'écran le tient déjà. */
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  hideLabel?: boolean;
  fieldClassName?: string;
  /** Nom accessible du bouton d'effacement (« Effacer la recherche »). */
  clearLabel?: string;
  /** Effacement explicite (sinon un événement de changement à valeur vide est émis). */
  onClear?: () => void;
}

/**
 * Lot design 2a — champ de recherche partagé (remplace les recherches réécrites par écran) :
 * pilule de 48 px, icône de recherche à gauche, bouton effacer circulaire de 44 px dès qu'un texte
 * est saisi, clavier adapté (`inputMode=search`, Entrée = soumettre via le formulaire porteur).
 * Même contrat d'accessibilité que `Field` (libellé lié, aide/erreur reliées).
 */
export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, hint, error, hideLabel = false, fieldClassName, clearLabel = 'Effacer la recherche', onClear, id, required, className, value, onChange, ...props },
  ref,
) {
  const hasValue = typeof value === 'string' ? value.length > 0 : value != null && String(value).length > 0;
  return (
    <Field label={label} hint={hint} error={error} required={required} id={id} hideLabel={hideLabel} className={fieldClassName}>
      {(control) => (
        <div className="relative">
          <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={ref}
            type="search"
            inputMode="search"
            autoComplete="off"
            required={required}
            value={value}
            onChange={onChange}
            className={cn(
              'min-h-12 w-full rounded-full border border-input bg-card py-2.5 pl-12 pr-12 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast',
              'focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40',
              'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70',
              'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:ring-danger/40',
              '[&::-webkit-search-cancel-button]:hidden',
              className,
            )}
            {...props}
            id={control.id}
            aria-describedby={control['aria-describedby']}
            aria-invalid={control['aria-invalid']}
          />
          {hasValue && (
            <button
              type="button"
              aria-label={clearLabel}
              onClick={() => {
                if (onClear) {
                  onClear();
                  return;
                }
                if (!onChange) return;
                const event = { target: { value: '' }, currentTarget: { value: '' } } as unknown as React.ChangeEvent<HTMLInputElement>;
                onChange(event);
              }}
              className="absolute right-1 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-fast hover:bg-muted hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="ev-icone-entre" aria-hidden="true"><X size={18} /></span>
            </button>
          )}
        </div>
      )}
    </Field>
  );
});
