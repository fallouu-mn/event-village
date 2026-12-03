'use client';

import React, { useId } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { cn } from './cn';

type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/** Nom de transition posé sur l'icône du seul bouton touché (deux éléments du même nom annuleraient la transition). */
const ICON_TRANSITION_NAME = 'ev-theme-icon';
/** Classe posée sur <html> pendant le changement : durée du fondu propre au changement de couleurs (app/globals.css). */
const SWITCHING_CLASS = 'ev-theme-switching';

/**
 * Bouton « Mode d'affichage » de l'en-tête et du menu « Mon compte » (relecture des captures du run 50 : cible de
 * 44 × 44 px, focus visible). La logique et la mémorisation du choix restent celles de ThemeProvider (toggleTheme).
 *
 * Lot « theme/animation » : soleil en mode clair, lune en mode sombre, d'un seul dessin vecteur. Un disque d'ombre (masque)
 * glisse devant le soleil pendant que les rayons rentrent en tournant ; il reste un croissant de lune. L'état de l'icône et
 * le nom annoncé ne dépendent QUE de la classe `dark` de <html>, posée avant le premier affichage par THEME_BOOT_SCRIPT
 * (CSS `.ev-theme-*`, app/globals.css) : l'icône est juste dès le premier affichage, le rendu du serveur et celui du
 * navigateur sont identiques (aucun état lu après le montage, aucune exception d'hydratation). Le choix « Automatique »
 * suit donc le mode réellement affiché.
 *
 * Changement des couleurs : fondu de toute la page (API View Transitions du navigateur, 250 ms, deux calques composés par
 * le processeur graphique, aucun saut de mise en page) ; sans cette API, ou si « réduire les animations » est demandé,
 * les couleurs changent d'un coup.
 */
export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const { toggleTheme } = useTheme();
  const maskId = `ev-theme-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const onClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const doc = document as TransitionDocument;
    if (typeof doc.startViewTransition !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggleTheme();
      return;
    }
    const root = document.documentElement;
    const icon = e.currentTarget.querySelector<HTMLElement>('[data-ev-theme-icon]');
    root.classList.add(SWITCHING_CLASS);
    if (icon) icon.style.viewTransitionName = ICON_TRANSITION_NAME;
    // toggleTheme pose la classe `dark` sur <html> sans attendre React (ThemeProvider, apply) : la mise à jour est synchrone
    const transition = doc.startViewTransition(() => toggleTheme());
    void transition.finished.finally(() => {
      root.classList.remove(SWITCHING_CLASS);
      if (icon) icon.style.viewTransitionName = '';
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'ev-theme-toggle inline-flex h-11 w-11 min-h-11 min-w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-foreground-strong',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card',
        className,
      )}
    >
      <span className="sr-only">Mode d&apos;affichage : </span>
      <span className="sr-only ev-theme-when-light">passer en mode sombre</span>
      <span className="sr-only ev-theme-when-dark">passer en mode clair</span>
      <span aria-hidden="true" data-ev-theme-icon="" className="inline-flex">
        <svg className="ev-theme-icon" width="22" height="22" viewBox="0 0 24 24" focusable="false">
          <mask id={maskId}>
            <rect width="24" height="24" fill="white" />
            <circle className="ev-theme-shadow" cx="15.5" cy="8.5" r="8.5" fill="black" />
          </mask>
          <g mask={`url(#${maskId})`}>
            <circle className="ev-theme-core" cx="12" cy="12" r="4.5" fill="currentColor" />
          </g>
          <path
            className="ev-theme-rays"
            d="M12 1.5V4M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.75 1.75M17.65 17.65l1.75 1.75M4.6 19.4l1.75-1.75M17.65 6.35l1.75-1.75"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </button>
  );
};
