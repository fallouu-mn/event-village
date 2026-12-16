import Link from 'next/link';
import { PosterRow } from '@/app/_accueil/PosterCard';
import type { CatalogEventDto } from '@/lib/events/catalog.server';

/**
 * « Aussi à la une » (accueil v3, maquette) : les mises en avant payées qui suivent les 5 premières, jamais les mêmes
 * (lib/events/sponsored-split.ts). Aucune : la section n'existe pas. Composant serveur, aucun JavaScript.
 */
export function FeaturedList({ events }: { events: CatalogEventDto[] }) {
  if (events.length === 0) return null;
  return (
    <section aria-labelledby="une-titre" className="ev-section ev-section-aussi">
      <div className="ev-section-tete">
        <h2 id="une-titre" className="ev-titre">Aussi à la une</h2>
        <Link href="/explore" prefetch={false} className="ev-lien-tout">Tout voir</Link>
      </div>
      <PosterRow events={events} />
    </section>
  );
}
