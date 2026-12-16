import Link from 'next/link';
import { PosterRow } from '@/app/_accueil/PosterCard';
import { exploreHref } from '@/lib/events/catalog-filters';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import type { HomeWeek } from '@/lib/events/home-week';

/**
 * « Cette semaine » (accueil v3, demandé par Fallou) : les vrais événements des 7 prochains jours, 6 au plus ; semaine vide :
 * les 6 prochains, sous « Prochainement » ; rien à venir : pas de section (lib/events/home-week.ts). Mêmes cartes que
 * « Aussi à la une ».
 */
export function WeekList({ week }: { week: HomeWeek<CatalogEventDto> | null }) {
  if (!week) return null;
  return (
    <section aria-labelledby="semaine-titre" className="ev-section">
      <div className="ev-section-tete">
        <h2 id="semaine-titre" className="ev-titre">{week.titre}</h2>
        <Link href={exploreHref(week.quand ? { quand: week.quand } : {})} prefetch={false} className="ev-lien-tout">Voir tout dans Explorer</Link>
      </div>
      <PosterRow events={week.events} columns={week.events.length > 5 ? 6 : 5} />
    </section>
  );
}
