import React from 'react';
import { cn } from '@/components/ui/cn';
import { PhotoCard } from '@/components/ui/PhotoCard';
import { dishCountText } from '@/lib/orders/daily-dishes';
import { DISHES_FILTER_HREF } from '@/components/tables/client/search-filters';

/**
 * Accueil B, refait au lot design 2c — portes d'entrée en CARTES-PHOTOS (vraie photo, voile de marque, titre en gras posé
 * dessus, une ligne d'aide), rendues par le serveur (aucun JavaScript).
 *
 * Portes : Événements (toujours), Salles de fête (interrupteur `halls`), Restaurants et tables (interrupteur `tables`) ; un
 * service fermé = porte absente. Les interrupteurs sont lus en une requête, gardée 60 s avec la page
 * (app/_accueil/data.server.ts) : aucune lecture de plus par page.
 * Disposition au téléphone : une porte = pleine largeur ; deux = côte à côte (format portrait) ; trois = « Événements » en
 * pleine largeur, les deux autres côte à côte. Dès 640 px : une seule rangée.
 * « Ce soir » et « Ce week-end » ne sont plus des tuiles ici : ce sont des rangées de vrais événements (app/page.tsx).
 * Repère nommé « Portes d’entrée » (le pied de page a déjà un repère « Services » : deux repères du même nom se confondent).
 *
 * Lot 12e-2 : pastille corail « 12 plats du jour » sur la porte « Restaurants » (nombre exact des plats du jour montrables,
 * lu avec la page dans la même requête que la rangée « Plats du jour » ; « 1 plat du jour » ; absente à 0 ou si le
 * nombre n'est pas sûr). Posée en surimpression (position absolue) : la carte garde sa taille, rien ne saute. Avec elle,
 * la porte mène à la liste des restaurants filtrée « Plats du jour » et se lit « Restaurants, 12 plats du jour
 * aujourd'hui » (la pastille elle-même est masquée aux lecteurs d'écran : le nom de la porte la dit).
 */

type Door = { key: string; label: string; hint: string; href: string; src: string };

export function HomeDoors({ tablesEnabled, hallsEnabled, dishCount = null, firstPriority = false }: {
  tablesEnabled: boolean;
  hallsEnabled: boolean;
  /** Lot 12e-2 : nombre exact des plats du jour d'aujourd'hui (null : inconnu, aucune pastille). */
  dishCount?: number | null;
  /** Lot design 2c : sans mise en avant, la première porte (pleine largeur, plus grande image du premier écran —
   *  l'élément LCP mesuré au run 1206 : 2,76 s en différé) est prioritaire avec la première catégorie. */
  firstPriority?: boolean;
}) {
  const dishes = dishCount !== null && dishCount > 0 ? dishCount : 0;
  const doors: Door[] = [
    { key: 'evenements', label: 'Événements', hint: 'Concerts, festivals, soirées', href: '/explore', src: '/accueil/porte-evenements.jpg' },
    ...(hallsEnabled ? [{ key: 'salles', label: 'Salles de fête', hint: 'Mariages, baptêmes, anniversaires', href: '/halls', src: '/accueil/porte-salles.jpg' }] : []),
    ...(tablesEnabled ? [{ key: 'restaurants', label: 'Restaurants et tables', hint: 'Réservez votre table', href: '/tables', src: '/accueil/porte-restaurants.jpg' }] : []),
  ];
  const n = doors.length;

  return (
    <nav aria-label="Portes d’entrée">
      <ul className={cn('grid gap-3 sm:gap-4', n === 1 ? 'grid-cols-1' : 'grid-cols-2', n === 3 && 'sm:grid-cols-3')}>
        {doors.map((d, i) => {
          const pill = d.key === 'restaurants' && dishes > 0;
          // Pleine largeur au téléphone : la seule porte, ou « Événements » quand il y en a trois
          const wide = n === 1 || (n === 3 && i === 0);
          // Petites portes au téléphone : format portrait (4:5), à deux comme à trois. En 4:3, une carte de 138 px (écran de
          // 320 px) n'avait que 103 px de haut : le titre et l'aide, sur deux lignes chacun, montaient sous la pastille des
          // plats du jour (contrôle responsive, run 1192).
          const format = wide ? 'aspect-[16/9] sm:aspect-[16/10]' : 'aspect-[4/5] sm:aspect-[16/10]';
          const sizes = wide
            ? n === 1 ? '(max-width: 1280px) 100vw, 1200px' : '(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 400px'
            : n === 2 ? '(max-width: 1280px) 50vw, 600px' : '(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 400px';
          return (
            <li key={d.key} className={cn(wide && n === 3 && 'col-span-2 sm:col-span-1')}>
              <PhotoCard
                href={pill ? DISHES_FILTER_HREF : d.href}
                src={d.src}
                title={d.label}
                hint={d.hint}
                sizes={sizes}
                priority={firstPriority && i === 0}
                className={format}
                ariaLabel={pill ? `${d.label}, ${dishCountText(dishes)} aujourd’hui` : undefined}
              >
                {pill && (
                  <small
                    data-ev-dish-pill=""
                    aria-hidden="true"
                    className="ev-dish-pill pointer-events-none absolute right-2 top-2 z-[2] inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-caption font-bold tabular-nums"
                  >
                    <span className="ev-dish-dot h-1.5 w-1.5 flex-shrink-0 rounded-full" />
                    {dishCountText(dishes)}
                  </small>
                )}
              </PhotoCard>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
