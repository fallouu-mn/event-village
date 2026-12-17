'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';

const MENU_WIDTH = 288;
const ROW_HEIGHT = 52;
const GAP = 8;

/** Bord du bouton sur lequel le menu s'aligne : la fin (« Plus », à droite d'une rangée) ou le début (« Filtrer », à gauche). */
type MenuSide = 'start' | 'end';

/** Téléphone : feuille du bas (null). Au-delà : sous le bouton, ou au-dessus quand la place manque. */
function anchorFor(button: HTMLElement | null, rows: number, side: MenuSide): CSSProperties | null {
  if (!button || window.innerWidth < 640) return null;
  const r = button.getBoundingClientRect();
  const left = Math.min(Math.max(GAP, side === 'start' ? r.left : r.right - MENU_WIDTH), window.innerWidth - MENU_WIDTH - GAP);
  const height = rows * ROW_HEIGHT + 2 * GAP;
  return r.bottom + GAP + height > window.innerHeight && r.top > window.innerHeight - r.bottom
    ? { left, bottom: window.innerHeight - r.top + GAP, maxHeight: r.top - 2 * GAP }
    : { left, top: r.bottom + GAP, maxHeight: window.innerHeight - r.bottom - 2 * GAP };
}

export interface MenuAnchor<T extends HTMLElement> {
  open: boolean;
  anchor: CSSProperties | null;
  rootRef: RefObject<T | null>;
  /** Ouvre le menu, placé pour `rows` lignes. */
  show: (rows: number, side?: MenuSide) => void;
  close: () => void;
}

/**
 * Lot « Pouce » — place d'un menu « Plus » (MoreSheet) près du bouton qui l'ouvre. À part de MoreMenu : la carte billet ouvre
 * la même liste, mais ne la charge qu'au repos (budget JavaScript de Mes billets).
 */
export function useMenuAnchor<T extends HTMLElement>(): MenuAnchor<T> {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<CSSProperties | null>(null);
  const rootRef = useRef<T>(null);
  const close = useCallback(() => setOpen(false), []);
  const show = useCallback((rows: number, side: MenuSide = 'end') => {
    setAnchor(anchorFor(rootRef.current, rows, side));
    setOpen(true);
  }, []);

  // La place du menu ne vaut que pour la fenêtre où il s'est ouvert
  useEffect(() => {
    if (!open || !anchor) return undefined;
    window.addEventListener('resize', close);
    return () => window.removeEventListener('resize', close);
  }, [open, anchor, close]);

  return { open, anchor, rootRef, show, close };
}
