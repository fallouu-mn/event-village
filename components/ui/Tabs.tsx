'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from './cn';
import { GESTURE_ATTR } from '@/lib/ui/premier-geste';

export interface TabItem {
  id: string;
  label: string;
  /** Compteur affiché à côté du libellé (et lu : « Publié, 4 »). */
  count?: number;
  /**
   * Lot « Pouce », côté client : quelque chose attend une action derrière cet onglet. Pastille pleine AVANT le libellé (visible à
   * 320 px, hors de la flèche de défilement), lue avec ses mots (« Billets reçus, 1 à accepter »). `null` : rien n'attend, place gardée.
   */
  waiting?: { count: number; text: string } | null;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Nom accessible de la liste d'onglets (« Statut des événements »). */
  ariaLabel: string;
  /** Préfixe des identifiants (onglet et panneau) ; généré si omis. Le panneau utilise tabPanelId(). */
  idPrefix?: string;
  className?: string;
  /**
   * Lot design 2a : réserver la place du compteur même quand il n'est pas encore connu
   * (Mes billets : les compteurs arrivent après la liste et ne doivent pas décaler les onglets).
   */
  reserveCountSpace?: boolean;
  /** Lot « Mes billets rapide » : onglet touché avant l'arrivée du JavaScript, ouvert une fois la page prête (lib/ui/premier-geste.ts). */
  replayable?: boolean;
}

/** Identifiants partagés par un onglet et son panneau. */
export function tabId(prefix: string, id: string): string {
  return `${prefix}-onglet-${id}`;
}

export function tabPanelId(prefix: string, id: string): string {
  return `${prefix}-panneau-${id}`;
}

/**
 * Onglets accessibles (contrat Q) : role tablist et tab, aria-selected, tabulation itinérante (un seul
 * onglet dans l'ordre de tabulation), flèches gauche et droite, Début et Fin ; défilement horizontal
 * interne sans débordement de la page à 390 px ; cibles de 44 px.
 */
export function Tabs({ tabs, value, onChange, ariaLabel, idPrefix, className, reserveCountSpace = false, replayable = false }: TabsProps) {
  const generated = useId();
  const prefix = idPrefix ?? `tabs-${generated}`;
  const refs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const enabled = tabs.filter((t) => !t.disabled);

  const move = (fromId: string, delta: number | 'first' | 'last'): void => {
    if (enabled.length === 0) return;
    const i = enabled.findIndex((t) => t.id === fromId);
    let next: number;
    if (delta === 'first') next = 0;
    else if (delta === 'last') next = enabled.length - 1;
    else next = (Math.max(i, 0) + delta + enabled.length) % enabled.length;
    const target = enabled[next];
    onChange(target.id);
    refs.current.get(target.id)?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, id: string): void => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(id, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(id, -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      move(id, 'first');
    } else if (e.key === 'End') {
      e.preventDefault();
      move(id, 'last');
    }
  };

  useEffect(() => {
    refs.current.get(value)?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
  }, [value]);

  // Design 1b (point 10) : indicateur orange qui glisse d'un onglet à l'autre (translateX + scaleX d'une barre de 1 px :
  // transform seulement, 250 ms ; coupé si « réduire les animations »). Avant la première mesure, la bordure de l'onglet
  // choisi tient lieu d'indicateur (rendu serveur, aucun saut).
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);
  const measure = useCallback(() => {
    const el = refs.current.get(value);
    if (!el) return;
    setBar({ x: el.offsetLeft, w: el.offsetWidth });
  }, [value]);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, tabs.length]);

  return (
    <div className={cn('-mx-4 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:px-0', className)}>
      <div role="tablist" aria-label={ariaLabel} aria-orientation="horizontal" className="relative flex w-max min-w-full gap-1 border-b border-border">
        {tabs.map((tab) => {
          const selected = tab.id === value;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) refs.current.set(tab.id, el);
                else refs.current.delete(tab.id);
              }}
              type="button"
              role="tab"
              id={tabId(prefix, tab.id)}
              {...(replayable ? { [GESTURE_ATTR]: tabId(prefix, tab.id) } : {})}
              aria-label={tab.waiting ? `${tab.label}, ${tab.waiting.text}` : undefined}
              aria-selected={selected}
              aria-controls={tabPanelId(prefix, tab.id)}
              tabIndex={selected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => onKeyDown(e, tab.id)}
              className={cn(
                'relative -mb-px inline-flex min-h-11 flex-shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-[3px] px-3 text-sm font-semibold transition-colors duration-fast',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                'disabled:cursor-not-allowed disabled:opacity-50',
                // Design 1a (direction.md, section 5) : souligné de 3 px à l'orange de la marque, libellé foncé et gras (l'orange vif
                // n'est jamais un texte sur fond clair)
                selected
                  ? cn('font-bold text-foreground-strong', bar ? 'border-transparent' : 'border-brand-vif')
                  : 'border-transparent text-muted-foreground hover:border-input hover:text-foreground-strong',
              )}
            >
              {tab.waiting !== undefined && (
                <span
                  aria-hidden="true"
                  data-ev-attente={tab.waiting ? '' : undefined}
                  className={cn('inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-sm font-bold tabular-nums', tab.waiting && 'bg-primary text-primary-foreground animate-in fade-in zoom-in-75')}
                >
                  {tab.waiting?.count}
                </span>
              )}
              <span>{tab.label}</span>
              {tab.waiting !== undefined ? null : typeof tab.count === 'number' ? (
                <span
                  className={cn(
                    'inline-flex min-w-6 items-center justify-center rounded-full px-1.5 text-sm font-semibold tabular-nums',
                    selected ? 'bg-primary-soft text-primary-text' : 'bg-background text-muted-foreground',
                  )}
                >
                  <span className="sr-only">, </span>
                  {tab.count}
                </span>
              ) : reserveCountSpace ? (
                <span
                  aria-hidden="true"
                  className="inline-flex min-w-6 items-center justify-center rounded-full px-1.5 text-sm font-semibold tabular-nums text-transparent"
                >
                  00
                </span>
              ) : null}
            </button>
          );
        })}
        {bar && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-1px] left-0 h-[3px] w-px origin-left bg-brand-vif motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-out"
            style={{ transform: `translateX(${bar.x}px) scaleX(${bar.w})` }}
          />
        )}
      </div>
    </div>
  );
}

export interface TabPanelProps {
  idPrefix: string;
  tabIdValue: string;
  children: React.ReactNode;
  className?: string;
}

/** Panneau d'un onglet, relié à son onglet (aria-labelledby). */
export function TabPanel({ idPrefix, tabIdValue, children, className }: TabPanelProps) {
  // Lot « Mouvement et retours » : rien au premier affichage ; à chaque changement d'onglet, le contenu glisse de 6 px
  const [seen, setSeen] = useState({ id: tabIdValue, n: 0 });
  if (seen.id !== tabIdValue) setSeen({ id: tabIdValue, n: seen.n + 1 });
  return (
    <div role="tabpanel" id={tabPanelId(idPrefix, tabIdValue)} aria-labelledby={tabId(idPrefix, tabIdValue)} tabIndex={0} className={cn('min-h-11 focus-visible:outline-none', seen.n > 0 && (seen.n % 2 ? 'ev-panneau-a' : 'ev-panneau-b'), className)}>
      {children}
    </div>
  );
}

/**
 * Onglet courant porté par l'URL (`?tab=` par défaut) : lu au montage, écrit par router.replace sans
 * défilement. Une valeur hors de `allowed` revient à `fallback`. Ne dépend pas de useSearchParams
 * (pas de frontière Suspense imposée à la page).
 */
export function useTabParam<T extends string>(allowed: readonly T[], fallback: T, param = 'tab', initial?: T): [T, (next: T) => void] {
  const router = useRouter();
  const pathname = usePathname();
  // Décision du 19/11 : onglet lu par le serveur (page préparée par le serveur) : même onglet au premier rendu
  const [current, setCurrent] = useState<T>(initial && (allowed as readonly string[]).includes(initial) ? initial : fallback);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(param);
    if (fromUrl && (allowed as readonly string[]).includes(fromUrl)) setCurrent(fromUrl as T);
    // lecture initiale seulement
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param]);

  const select = useCallback((next: T) => {
    setCurrent(next);
    const params = new URLSearchParams(window.location.search);
    if (next === fallback) params.delete(param);
    else params.set(param, next);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [fallback, param, pathname, router]);

  return [current, select];
}
