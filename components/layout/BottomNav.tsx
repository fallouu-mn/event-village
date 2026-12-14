'use client';

import React, { useEffect, useState } from 'react';
import Link from '@/components/ui/IntentLink';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/components/ui/cn';

export interface BottomNavItem {
  name: string;
  short?: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Lot design 2a (décision de Fallou) — barre de navigation basse PLATE (< 1024 px), qui remplace la
 * pilule flottante du design 1e : pleine largeur, fond de carte sur filet supérieur, hauteur fixe
 * (64 px + zone sûre), libellés sur une ligne (`nowrap`, jamais coupés au milieu d'un mot).
 * L'onglet actif se reconnaît au gras + à la couleur orange foncé (l'icône et le libellé ensemble,
 * jamais la couleur seule) ; la pastille part dès le toucher, sans attendre la fin de la navigation.
 * Aucun compteur ici : celui des non-lues ne vit que sur la cloche de l'en-tête (pas de doublon).
 * Client : Accueil · Explorer · Billets · Favoris · Portefeuille.
 */
function BottomNavView({ items, activeHref }: { items: BottomNavItem[]; activeHref: string | null }) {
  const [pending, setPending] = useState<string | null>(null);
  useEffect(() => {
    setPending(null);
  }, [activeHref]);
  const current = pending ?? activeHref;

  return (
    <nav aria-label="Navigation rapide" className="safe-bottom fixed inset-x-0 bottom-0 z-40 ev-bottom-nav pointer-events-none px-0 lg:hidden">
      <div className="pointer-events-auto flex items-stretch border-t border-border bg-nav-bar px-2">
        {items.map((item) => {
          const active = item.href === current;
          const Icon = item.icon;
          // Largeurs proportionnelles au libellé : à 320 px, « Portefeuille » (12 caractères) tient sur une
          // ligne dans sa case élargie au lieu de déborder d'un onglet égal (contrôle responsive du run 1160).
          const label = item.short ?? item.name;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setPending(item.href)}
              aria-current={item.href === activeHref ? 'page' : undefined}
              style={{ flexGrow: label.length, flexShrink: 1, flexBasis: '2.75rem' }}
              className={cn(
                'relative flex h-16 min-w-11 flex-col items-center justify-center gap-1 rounded-none px-1 transition-colors duration-fast ease-standard',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                active ? 'font-bold text-primary-text' : 'font-medium text-muted-foreground hover:text-foreground-strong',
              )}
            >
              <Icon size={22} aria-hidden="true" className={cn(active && 'text-primary-text')} />
              <small className="max-w-full whitespace-nowrap text-caption font-semibold leading-[1.1]">{label}</small>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * La barre ne se redessine que si ses onglets ou l'onglet actif changent.
 */
const sameBar = (a: { items: BottomNavItem[]; activeHref: string | null }, b: { items: BottomNavItem[]; activeHref: string | null }): boolean =>
  a.activeHref === b.activeHref &&
  a.items.length === b.items.length &&
  a.items.every((x, i) => x.href === b.items[i].href && x.name === b.items[i].name && x.short === b.items[i].short && x.icon === b.items[i].icon);
export const BottomNav = React.memo(BottomNavView, sameBar);
