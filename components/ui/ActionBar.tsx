'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { followKeyboard } from '@/lib/ui/clavier';
import { cn } from './cn';

/**
 * À poser dans toute barre fixe du bas (ActionBar, barre d'achat de la fiche événement) :
 *  - une seule barre à la fois : « Navigation rapide » s'efface tant que celle-ci est affichée (app/globals.css) ;
 *  - la page garde sous elle la hauteur réelle de la barre (`--ev-barre`) : le pied de page reste lisible en entier ;
 *  - le clavier du téléphone ne la recouvre pas (lib/ui/clavier.ts).
 */
export function BarRoom() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(followKeyboard, []);
  useEffect(() => {
    const bar = ref.current?.parentElement;
    if (!bar || typeof ResizeObserver !== 'function') return undefined;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => root.style.setProperty('--ev-barre', `${bar.offsetHeight}px`));
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--ev-barre');
    };
  }, []);
  useLayoutEffect(() => {
    document.body.setAttribute('data-form-action-bar', '');
    return () => document.body.removeAttribute('data-form-action-bar');
  }, []);
  return <span ref={ref} hidden />;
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
 * de la zone sûre comprise, au-dessus du clavier quand il s'ouvre (lib/ui/clavier.ts). Le premier bouton prend la place libre, « Plus » ou « Annuler » se range à côté.
 */
export function ActionBar({ children, label = 'Actions', form = false, className }: ActionBarProps) {
  return (
    <div
      role="region"
      aria-label={label}
      data-ev-barre=""
      className={cn(
        'fixed inset-x-0 bottom-[var(--ev-clavier,0px)] z-40 flex items-center gap-2 border-t border-border bg-card px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-lg',
        form ? 'lg:sticky lg:z-20 lg:-mx-4 lg:mt-2 lg:justify-end lg:rounded-t-2xl lg:border-x' : 'lg:hidden',
        className,
      )}
    >
      <BarRoom />
      {children}
    </div>
  );
}

/**
 * Lot « Pouce », côté client (décision 5) — bouton d'un formulaire dans la page : barre fixe au-dessus du clavier sous 1 024 px,
 * à sa place dans le formulaire au-delà. `fixed` à false (rien à enregistrer) : il reste dans la page, et la barre du bas de
 * l'application aussi. `keepPlace` : barre qui paraît en cours de saisie, le bouton garde sa place dans la page et rien ne
 * saute ; sur ordinateur, il reste au bas de la fenêtre tant que le formulaire se lit.
 */
export function FormBar({ children, fixed = true, keepPlace = false }: { children: React.ReactNode; fixed?: boolean; keepPlace?: boolean }) {
  return (
    <div className={keepPlace ? 'min-h-14 lg:sticky lg:bottom-0 lg:z-10 lg:border-t lg:border-border lg:bg-card lg:py-2' : undefined}>
      <div
        data-ev-barre={fixed ? '' : undefined}
        className={cn(
          'flex items-center gap-3',
          fixed && 'fixed inset-x-0 bottom-[var(--ev-clavier,0px)] z-40 border-t border-border bg-card px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-lg lg:static lg:z-auto lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
        )}
      >
        {fixed && <BarRoom />}
        {children}
      </div>
    </div>
  );
}

/**
 * Lot « Pouce », côté client (décision 4) — barre d'une réservation ou d'un paiement : le montant à gauche, le bouton à droite
 * (dessous quand l'écran est trop étroit). Un seul bouton, qui mène toujours à l'étape suivante. Sous 1 024 px seulement.
 */
export function PriceBar({ label, caption, amount, detail, children }: {
  label: string;
  /** Ce qu'est le montant : « Total », « Solde à payer ». */
  caption: React.ReactNode;
  amount: React.ReactNode;
  detail?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <ActionBar label={label}>
      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center gap-x-3 gap-y-2">
        <div className="min-w-[7.5rem] flex-1">
          <p className="break-words text-sm leading-snug text-muted-foreground">{caption}</p>
          <p className="break-words text-base font-bold leading-snug tabular-nums text-foreground-strong">{amount}</p>
          {detail && <p className="break-words text-sm leading-snug tabular-nums text-muted-foreground">{detail}</p>}
        </div>
        {children}
      </div>
    </ActionBar>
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
