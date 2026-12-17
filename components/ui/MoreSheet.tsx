'use client';

import React, { useRef } from 'react';
import { Check } from 'lucide-react';
import Link from './IntentLink';
import { Modal } from './Modal';
import { cn } from './cn';

export interface MoreAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Action sur place… */
  onSelect?: () => void;
  /** … ou page à ouvrir. */
  href?: string;
  /** Ce que fait l'action, si son nom ne suffit pas. */
  hint?: string;
  /** Action grave (annuler, supprimer) : en rouge, à mettre en dernier. */
  danger?: boolean;
  disabled?: boolean;
  /** Liste de choix (« Filtrer ») : le choix en cours, coché. */
  current?: boolean;
}

/** Vrai, l'action s'affiche ; faux et null sont ignorés : l'appelant écrit `condition && { … }`. */
export type MoreActions = ReadonlyArray<MoreAction | false | null | undefined>;

export function shownActions(actions: MoreActions): MoreAction[] {
  return actions.filter((a): a is MoreAction => Boolean(a));
}

/**
 * Lot « Pouce » — la liste ouverte par « Plus » (MoreMenu) : feuille du bas au téléphone, liste près du bouton au-delà
 * (`anchor`). Lignes de 48 px et plus, flèches du clavier, Échap. À part du bouton : le scanner ne la charge qu'après le
 * départ du contrôle (budget JavaScript). `children` : ce qui se lit sous les actions (derniers scans, réglages).
 */
export function MoreSheet({ open, onClose, title, about, actions, anchor = null, children }: {
  open: boolean;
  onClose: () => void;
  title: string;
  about?: string;
  actions: MoreActions;
  anchor?: React.CSSProperties | null;
  children?: React.ReactNode;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const shown = shownActions(actions);
  const onKeyDown = (e: React.KeyboardEvent): void => {
    const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (step === 0) return;
    e.preventDefault();
    const rows = Array.from(listRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    const at = rows.indexOf(document.activeElement as HTMLElement);
    rows[(at + step + rows.length) % rows.length]?.focus();
  };

  const rowClass = (a: MoreAction): string => cn(
    'flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-base font-semibold no-underline transition-colors duration-fast sm:text-sm',
    'hover:bg-muted active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
    a.danger ? 'text-danger-text' : 'text-foreground-strong',
  );
  const rowContent = (a: MoreAction): React.ReactNode => (
    <>
      <span className={cn('flex-shrink-0', !a.danger && 'text-muted-foreground')} aria-hidden="true">{a.icon}</span>
      <span className="min-w-0">
        {a.label}
        {a.hint && <span className="block text-sm font-normal leading-snug text-muted-foreground">{a.hint}</span>}
      </span>
      {a.current && <Check size={18} aria-hidden="true" className="ml-auto flex-shrink-0 text-primary-text" />}
    </>
  );

  return (
    <Modal isOpen={open} onClose={onClose} title={title} subtitle={about} maxWidth="sm" anchor={anchor}>
      <ul ref={listRef} className={cn('flex flex-col gap-0.5', anchor ? '-m-4' : '-mx-2 -my-1')} onKeyDown={onKeyDown}>
        {shown.map((a) => (
          <li key={a.id}>
            {a.href && !a.disabled ? (
              <Link href={a.href} className={rowClass(a)} onClick={() => onClose()}>{rowContent(a)}</Link>
            ) : (
              <button
                type="button"
                data-ev-action=""
                className={cn('relative', rowClass(a))}
                disabled={a.disabled}
                aria-current={a.current ? 'true' : undefined}
                onClick={() => {
                  onClose();
                  a.onSelect?.();
                }}
              >
                {rowContent(a)}
              </button>
            )}
          </li>
        ))}
      </ul>
      {children}
    </Modal>
  );
}
