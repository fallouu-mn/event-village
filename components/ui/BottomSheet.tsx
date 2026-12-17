'use client';

import React, { useId, useRef, useState } from 'react';
import { cn } from './cn';

export type SheetState = 'replie' | 'moitie' | 'ouvert';

/**
 * Design 1a (direction.md, section 5) — feuille glissante (carte, liste d'événements sur téléphone).
 *
 * Trois états : repliée (poignée et titre), à mi-hauteur, ouverte. On la fait glisser par la poignée, ET un bouton
 * « Tout afficher » / « Réduire » fait la même chose pour qui ne peut pas glisser (WCAG 2.5.7). Haut arrondi de 20 px,
 * fond `popover`, ombre forte. Translation seule en 250 ms (lot design 2a), coupée si « réduire les animations ».
 * Région non modale (la carte reste utilisable derrière) : nommée par son titre.
 */
// Lot design 2a : hauteur fixe (88 vh, ou 16 rem en aperçu) et translation seule — aucun recalcul de
// mise en page pendant le geste (transform sur le compositeur, 250 ms, coupé si « réduire les animations »).
const ORDER: SheetState[] = ['replie', 'moitie', 'ouvert'];
function sheetTransform(state: SheetState, preview: boolean): string {
  if (preview) return state === 'replie' ? 'translateY(calc(100% - 5.5rem))' : 'translateY(0)';
  if (state === 'ouvert') return 'translateY(0)';
  if (state === 'moitie') return 'translateY(calc(100% - 50vh))';
  return 'translateY(calc(100% - 5.5rem))';
}

export function BottomSheet({
  title,
  children,
  initial = 'moitie',
  preview = false,
  className,
}: {
  title: string;
  children: React.ReactNode;
  initial?: SheetState;
  /** Aperçu dans le flux de la page (vitrine), au lieu d'être fixée en bas de l'écran. */
  preview?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<SheetState>(initial);
  const titleId = useId();
  const startY = useRef<number | null>(null);

  const step = (delta: 1 | -1): void => {
    const i = ORDER.indexOf(state) + delta;
    if (i >= 0 && i < ORDER.length) setState(ORDER[i]);
  };

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        preview ? 'relative flex flex-col overflow-hidden rounded-t-3xl border border-border bg-popover shadow-popover'
          : 'fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden rounded-t-3xl border-t border-border bg-popover shadow-popover',
        'motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-out',
        className,
      )}
      style={{ height: preview ? '16rem' : '88vh', transform: sheetTransform(state, preview) }}
    >
      <div
        className="flex touch-none flex-col items-center pt-2"
        onPointerDown={(e) => { startY.current = e.clientY; }}
        onPointerUp={(e) => {
          if (startY.current === null) return;
          const dy = e.clientY - startY.current;
          startY.current = null;
          if (Math.abs(dy) > 24) step(dy < 0 ? 1 : -1);
        }}
      >
        <span aria-hidden="true" className="h-1.5 w-10 rounded-full bg-input" />
        <div className="flex w-full items-center justify-between gap-3 px-4 pb-2 pt-2">
          <h2 id={titleId} className="truncate text-base font-bold text-foreground-strong">{title}</h2>
          <button
            type="button"
            onClick={() => setState(state === 'ouvert' ? 'replie' : 'ouvert')}
            aria-expanded={state === 'ouvert'}
            className="min-h-11 flex-shrink-0 rounded-lg px-3 text-sm font-semibold text-primary-text hover:bg-primary-soft"
          >
            {state === 'ouvert' ? 'Réduire' : 'Tout afficher'}
          </button>
        </div>
      </div>
      <div className={cn('min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6', state === 'replie' && 'invisible')}>{children}</div>
    </section>
  );
}
