'use client';

import React from 'react';
import { Ellipsis } from 'lucide-react';
import { Button, type ButtonProps } from './Button';
import { MoreSheet, shownActions, type MoreActions } from './MoreSheet';
import { useMenuAnchor } from './useMenuAnchor';
import { cn } from './cn';

export interface MoreMenuProps {
  /** Ce que vise le menu (« Nuit du Sabar ») : lu après le nom du bouton, écrit en tête de la feuille. */
  about: string;
  actions: MoreActions;
  /** « Plus », ou « Gérer » dans l'administration. */
  label?: string;
  /** Une action du menu est en cours : le bouton l'indique. */
  busy?: boolean;
  disabled?: boolean;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  fullWidth?: boolean;
  /** Place comptée (deux réponses à côté) : l'icône seule, le nom reste lu. */
  compact?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export type { MoreAction } from './MoreSheet';

/**
 * Lot « Pouce » — une action principale par écran, le reste sous « Plus » (règles 6 et 9). Feuille du bas au téléphone,
 * liste sous le bouton au-delà ; lignes de 48 px et plus, flèches du clavier, Échap. Rien ne s'affiche sans action. Une
 * action réussie dessine sa coche sur le bouton « Plus », qui a repris le focus (lib/ui/retour.ts).
 */
export function MoreMenu({ about, actions, label = 'Plus', busy = false, disabled, variant = 'secondary', size, fullWidth, compact = false, className, icon }: MoreMenuProps) {
  const { open, anchor, rootRef, show, close } = useMenuAnchor<HTMLSpanElement>();
  const shown = shownActions(actions);

  if (shown.length === 0) return null;

  return (
    <span ref={rootRef} className={cn('inline-flex', fullWidth && 'w-full', className)}>
      <Button
        type="button"
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        leftIcon={icon ?? <Ellipsis size={18} />}
        isLoading={busy}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => show(shown.length)}
      >
        {compact ? <span className="sr-only">{`${label} : ${about}`}</span> : <>{label}<span className="sr-only">{` : ${about}`}</span></>}
      </Button>
      <MoreSheet open={open} onClose={close} title={label} about={about} actions={shown} anchor={anchor} />
    </span>
  );
}
