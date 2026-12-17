import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from './cn';

/**
 * Lot « Pouce » (règles 6 et 9) — section repliée par défaut : son titre et son état en une ligne, le détail au toucher.
 * `<details>` natif : clavier et lecteurs d'écran sans script, recherche dans la page du navigateur comprise. Une valeur
 * qui change l'état (« Facultatif », « 3 sur 5 ») se lit sans ouvrir la section.
 */
export function FoldSection({ id, title, state, icon, children, defaultOpen = false, as: Heading = 'h2', className }: {
  /** Identifiant du titre (la section le prend pour nom). */
  id: string;
  title: string;
  /** État lu sans ouvrir (valeur du réglage, nombre d'éléments). */
  state?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  return (
    <section aria-labelledby={id} className={cn('rounded-xl border border-border bg-card', className)}>
      <details className="group" open={defaultOpen || undefined}>
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 [&::-webkit-details-marker]:hidden">
          {icon && <span className="flex-shrink-0 text-muted-foreground" aria-hidden="true">{icon}</span>}
          <span className="min-w-0 flex-1">
            <Heading id={id} className="text-base font-bold text-foreground-strong">{title}</Heading>
            {state && <span className="block text-sm text-muted-foreground">{state}</span>}
          </span>
          <ChevronDown size={20} aria-hidden="true" className="flex-shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <div className="ev-arrive space-y-4 px-4 pb-4 pt-1 sm:px-5 sm:pb-5">{children}</div>
      </details>
    </section>
  );
}
