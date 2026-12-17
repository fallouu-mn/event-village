'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Ellipsis } from 'lucide-react';
import { Button, type ButtonProps } from './Button';
import { MoreSheet, shownActions, type MoreActions } from './MoreSheet';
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

const MENU_WIDTH = 288;
const ROW_HEIGHT = 52;
const GAP = 8;

/** Téléphone : feuille du bas (null). Au-delà : sous le bouton, ou au-dessus quand la place manque. */
function anchorFor(button: HTMLElement | null, rows: number): React.CSSProperties | null {
  if (!button || window.innerWidth < 640) return null;
  const r = button.getBoundingClientRect();
  const left = Math.min(Math.max(GAP, r.right - MENU_WIDTH), window.innerWidth - MENU_WIDTH - GAP);
  const height = rows * ROW_HEIGHT + 2 * GAP;
  return r.bottom + GAP + height > window.innerHeight && r.top > window.innerHeight - r.bottom
    ? { left, bottom: window.innerHeight - r.top + GAP, maxHeight: r.top - 2 * GAP }
    : { left, top: r.bottom + GAP, maxHeight: window.innerHeight - r.bottom - 2 * GAP };
}

/**
 * Lot « Pouce » — une action principale par écran, le reste sous « Plus » (règles 6 et 9). Feuille du bas au téléphone,
 * liste sous le bouton au-delà ; lignes de 48 px et plus, flèches du clavier, Échap. Rien ne s'affiche sans action. Une
 * action réussie dessine sa coche sur le bouton « Plus », qui a repris le focus (lib/ui/retour.ts).
 */
export function MoreMenu({ about, actions, label = 'Plus', busy = false, disabled, variant = 'secondary', size, fullWidth, compact = false, className, icon }: MoreMenuProps) {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<React.CSSProperties | null>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const shown = shownActions(actions);

  // La place du menu ne vaut que pour la fenêtre où il s'est ouvert
  useEffect(() => {
    if (!open || !anchor) return undefined;
    const close = (): void => setOpen(false);
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, [open, anchor]);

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
        onClick={() => {
          setAnchor(anchorFor(rootRef.current, shown.length));
          setOpen(true);
        }}
      >
        {compact ? <span className="sr-only">{`${label} : ${about}`}</span> : <>{label}<span className="sr-only">{` : ${about}`}</span></>}
      </Button>
      <MoreSheet open={open} onClose={() => setOpen(false)} title={label} about={about} actions={shown} anchor={anchor} />
    </span>
  );
}
