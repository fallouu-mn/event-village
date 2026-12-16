import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Poster } from '@/app/_accueil/Poster';
import { cityLabel } from '@/components/events/EventCard';
import { CARD_LINK_ATTR, CARD_RELATIVE_ATTR } from '@/components/events/card-attrs';
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { posterColorOrFallback } from '@/lib/events/poster-color';

/**
 * Accueil v3 — carte-affiche de « Aussi à la une » et de « Cette semaine » (maquette : une seule famille). L'affiche entière,
 * puis : au téléphone, le titre et « mar. 30 déc. · Gorée » ; sur écran plus large, la date et l'heure, le titre, le prix.
 * Badges vrais seulement : « Ce soir », « Aujourd’hui », « Demain » (îlot CardLiveBadges, à l'heure du téléphone) et
 * « Dernières places » (stock). « Sponsorisé » sur chaque carte payée (règle du lot 13b). Toute la carte est le lien ; au
 * survol, l'affiche se soulève et « Réserver » monte ; au toucher, léger enfoncement de 150 ms (app/globals.css).
 * Composant serveur, aucun JavaScript.
 */
const SIZES = '(max-width: 640px) 148px, (max-width: 1024px) 180px, 220px';

export function PosterCard({ event: e }: { event: CatalogEventDto }) {
  const day = cardWhen(e.startsAt) || e.dateFormatted;
  const when = cardWhen(e.startsAt, e.timeFormatted) || e.dateFormatted;
  const place = e.venue || cityLabel(e.city);
  const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
  const style = { '--poster': posterColorOrFallback(e.posterColor) } as CSSProperties;

  return (
    <article className="ev-carte-cadre">
      <Link href={`/events/${e.id}`} prefetch={false} {...{ [CARD_LINK_ATTR]: e.id }} className="ev-carte">
        <span data-ev-poster="" className="ev-carte-affiche" style={style}>
          <Poster url={e.imageUrl} blur={e.posterBlur} sizes={SIZES} />
          <span className="ev-carte-badges">
            {e.startsAt && <small {...{ [CARD_RELATIVE_ATTR]: '' }} data-starts={e.startsAt} hidden className="ev-badge ev-badge-jour" />}
            {e.stock === 'LOW' && <small className="ev-badge ev-badge-places">Dernières places</small>}
          </span>
          {/* Appel du survol (ordinateur) : la carte entière est déjà le lien */}
          <span aria-hidden="true" className="ev-carte-appel">Réserver</span>
        </span>
        <small className="ev-carte-quand">{when}</small>
        <span className="ev-carte-titre">{e.title}</span>
        <small className="ev-carte-meta">{[day, place].filter(Boolean).join(' · ')}</small>
        <span className="ev-carte-prix">{price.text}</span>
        {/* Sous l'affiche, jamais dessus : elle reste entière */}
        {e.sponsoredRank != null && <small className="ev-carte-sponsor">Sponsorisé</small>}
      </Link>
    </article>
  );
}

/** Rangée de cartes : défile au doigt au téléphone et sur tablette, en colonnes sur ordinateur. */
export function PosterRow({ events, columns = 5 }: { events: CatalogEventDto[]; columns?: 5 | 6 }) {
  return (
    <ul className="ev-rangee no-scrollbar" data-colonnes={columns}>
      {events.map((e) => <li key={e.id}><PosterCard event={e} /></li>)}
    </ul>
  );
}
