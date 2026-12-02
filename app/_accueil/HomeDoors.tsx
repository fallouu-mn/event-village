import React from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarHeart, MoonStar, PartyPopper, Ticket, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { exploreHref } from '@/lib/events/catalog-filters';

/**
 * Accueil B — portes d'entrée et accès « Ce soir » / « Ce week-end », rendus par le serveur (aucun JavaScript).
 *
 * Portes : Événements (toujours), Restaurants (interrupteur `tables`), Salles de fête (interrupteur `halls`) ; un service
 * fermé = porte absente. Les deux interrupteurs sont lus en une requête, gardée 60 s avec la page (app/_accueil/data.server.ts) :
 * aucune lecture de plus par page.
 * « Ce soir » et « Ce week-end » mènent à Explorer avec le filtre de date déjà posé (même règle : lib/events/catalog-filters.ts,
 * heure de Dakar ; ce soir = 17:00 à 6:00, week-end = vendredi 18:00 au lundi 00:00). Le nombre affiché est celui du catalogue
 * au moment du rendu ; sans sortie, l'accès reste affiché et mène à l'état vide d'Explorer, qui propose la suite.
 */

const TILE = 'ev-press group flex rounded-2xl border border-border bg-card transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';
const ICON = 'flex flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text';

function plural(n: number): string {
  return n === 1 ? '1 sortie' : `${n} sorties`;
}

export function HomeDoors({ tablesEnabled, hallsEnabled, tonight, weekend }: {
  tablesEnabled: boolean;
  hallsEnabled: boolean;
  tonight: number;
  weekend: number;
}) {
  const doors = [
    { key: 'evenements', label: 'Événements', hint: 'Concerts, festivals, soirées', href: '/explore', icon: Ticket },
    ...(tablesEnabled ? [{ key: 'restaurants', label: 'Restaurants', hint: 'Réservez votre table', href: '/tables', icon: UtensilsCrossed }] : []),
    ...(hallsEnabled ? [{ key: 'salles', label: 'Salles de fête', hint: 'Mariages, baptêmes, anniversaires', href: '/halls', icon: PartyPopper }] : []),
  ];
  const cols = doors.length === 3 ? 'grid-cols-3' : doors.length === 2 ? 'grid-cols-2' : 'grid-cols-1';
  const when = [
    { key: 'soir', label: 'Ce soir', count: tonight, empty: 'Dès 17 h', href: exploreHref({ quand: 'soir' }), icon: MoonStar },
    { key: 'weekend', label: 'Ce week-end', count: weekend, empty: 'Vendredi à dimanche', href: exploreHref({ quand: 'weekend' }), icon: CalendarHeart },
  ];

  return (
    <div className="space-y-4">
      {/* Portes : icône au-dessus du mot au téléphone (trois colonnes), icône à gauche et phrase dès 640 px */}
      <nav aria-label="Services">
        <ul className={cn('grid gap-2 sm:gap-3', cols)}>
          {doors.map((d) => (
            <li key={d.key}>
              <Link href={d.href} prefetch={false} className={cn(TILE, 'h-full min-h-[5.5rem] flex-col items-center justify-center gap-2 p-3 text-center sm:flex-row sm:justify-start sm:gap-4 sm:p-4 sm:text-left')}>
                <span className={cn(ICON, 'h-11 w-11 sm:h-12 sm:w-12')} aria-hidden="true">
                  <d.icon size={22} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-tight text-foreground-strong sm:text-base">{d.label}</span>
                  <span className="mt-0.5 hidden text-sm text-muted-foreground sm:block">{d.hint}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quand sortir : deux accès rapides vers Explorer, filtre de date posé */}
      <nav aria-labelledby="quand-titre">
        <h2 id="quand-titre" className="sr-only">Quand sortez-vous ?</h2>
        <ul className="grid grid-cols-2 gap-2 sm:gap-3">
          {when.map((w) => (
            <li key={w.key}>
              {/* Téléphone : petite icône sur la ligne du titre (« Ce week-end » tient sur une ligne dans une demi-largeur) ;
                  dès 640 px, icône dans sa pastille à gauche */}
              <Link href={w.href} prefetch={false} className={cn(TILE, 'h-full min-h-16 items-center gap-3 px-3.5 py-3 sm:p-4')}>
                <span className={cn(ICON, 'hidden h-10 w-10 sm:flex')} aria-hidden="true">
                  <w.icon size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-base font-bold leading-tight text-foreground-strong">
                    <w.icon size={18} className="flex-shrink-0 text-primary-text sm:hidden" aria-hidden="true" />
                    <span className="whitespace-nowrap">{w.label}</span>
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted-foreground">{w.count > 0 ? plural(w.count) : w.empty}</span>
                </span>
                <ArrowRight size={18} className="hidden flex-shrink-0 text-muted-foreground transition-transform duration-fast group-hover:translate-x-0.5 sm:block" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
