'use client';

import React, { useLayoutEffect } from 'react';
import { cn } from './cn';

/** Une seule barre fixe à la fois : « Navigation rapide » s'efface tant que celle-ci est affichée (app/globals.css). */
function QuickNavHidden() {
  useLayoutEffect(() => {
    document.body.setAttribute('data-form-action-bar', '');
    return () => document.body.removeAttribute('data-form-action-bar');
  }, []);
  return null;
}

export interface ActionBarProps {
  children: React.ReactNode;
  /** Nom de la barre pour les lecteurs d'écran. */
  label?: string;
  /**
   * Formulaire long : la barre reste au bas de la fenêtre sur ordinateur aussi. Sans elle, la barre n'existe que sous
   * 1 024 px, et les mêmes actions sont dans l'en-tête de la page au-delà.
   */
  form?: boolean;
  className?: string;
}

/**
 * Lot « Pouce » (règle 8) — l'action principale à portée du pouce : barre fixe en bas du téléphone et de la tablette, marge
 * de la zone sûre comprise. Le premier bouton prend la place libre, « Plus » ou « Annuler » se range à côté.
 */
export function ActionBar({ children, label = 'Actions', form = false, className }: ActionBarProps) {
  return (
    <div
      role="region"
      aria-label={label}
      data-ev-barre=""
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-border bg-card px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-lg',
        form ? 'lg:sticky lg:z-20 lg:-mx-4 lg:mt-2 lg:justify-end lg:rounded-t-2xl lg:border-x' : 'lg:hidden',
        className,
      )}
    >
      <QuickNavHidden />
      {children}
    </div>
  );
}

/**
 * Lot « Pouce » (règle 8) — « Créer », « Inviter », « Ajouter » : bouton flottant en bas à droite d'une liste, au-dessus de la
 * barre du bas (< 1 024 px). Sur ordinateur, la même action est dans l'en-tête de la page.
 */
export function FloatingAction({ children }: { children: React.ReactNode }) {
  return (
    <div data-ev-flottant="" className="fixed bottom-[calc(5rem+max(0.5rem,env(safe-area-inset-bottom)))] right-4 z-30 rounded-full shadow-lg lg:hidden">
      {children}
    </div>
  );
}
