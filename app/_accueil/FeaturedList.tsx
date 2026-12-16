import React, { type CSSProperties } from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, Ticket } from 'lucide-react';
import { cityLabel } from '@/components/events/EventCard';
import { FavoriteHeart } from '@/components/events/FavoriteHeart';
import { CARD_LINK_ATTR, CARD_RELATIVE_ATTR, CARD_WHEN_ATTR } from '@/components/events/card-attrs';
import { OperatorLogo } from '@/components/payment/OperatorLogo';
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { eventImageSrc } from '@/lib/events/event-image';
import { posterColorOrFallback } from '@/lib/events/poster-color';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * « À la une » de l'accueil — lot design 2c, nouvelle direction de Fallou (14/12, maquette) : GRANDES cartes des seules
 * sorties mises en avant (lot 13b : payées, ou offertes par le super-administrateur ; jamais une sortie qui n'en a pas :
 * elle est dans Explorer). Sans aucune, la liste n'existe pas.
 *
 * Une carte : l'affiche ENTIÈRE contenue sur un fond flou de la même affiche (décision de Fallou : jamais rognée,
 * aucune lettre coupée, quel que soit son format ; cadre carré au téléphone, 16:10 au-delà), le lieu posé dessus, les badges vrais (« Ce soir », « Aujourd’hui », « Demain »
 * calculés sur le téléphone ; « Dernières places » d'après le stock), le cœur des favoris, la date, le titre, UNE ligne
 * (l'organisateur), le prix, « Wave · OM » quand il y a un prix à payer (seuls opérateurs de SamirPay) et « Prendre », qui
 * ouvre la fiche (le parcours d'achat ne change pas). Toute la carte est un seul lien (porté par le titre) ; « Prendre » en
 * est l'appel visible. Composant serveur, aucun JavaScript (cœur et badges : îlots uniques de la page).
 * Pas de doublon (décision de Fallou) : la page ne passe ici que les suivantes (6ᵉ mise en avant et au-delà) ;
 * jamais celles du héros. Toutes les villes, toujours. Colonnes (décision 7) : 1 sur téléphone, 2 sur tablette et
 * téléphone en paysage, 3 sur ordinateur, 4 dès 2xl quand il y a au moins 4 cartes rendues.
 * Photos sous le premier écran : chargement différé, en fondu, `sizes` bornés (une colonne au téléphone, deux sur
 * tablette, trois sur ordinateur).
 */

const CARD_SIZES = '(max-height: 520px) 50vw, (max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px';

function FeaturedCard({ event: e }: { event: CatalogEventDto }) {
  const when = cardWhen(e.startsAt, e.timeFormatted) || e.dateFormatted;
  const place = e.venue || cityLabel(e.city);
  const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
  const paid = (e.price !== null && e.price > 0) || (e.paidFrom !== null && e.paidFrom > 0);
  const image = getImageProps({ src: eventImageSrc(e.imageUrl), alt: '', fill: true, sizes: CARD_SIZES, className: 'ev-card-poster absolute inset-0 h-full w-full object-contain p-3' }).props;
  const backdropSame = getImageProps({ src: eventImageSrc(e.imageUrl), alt: '', fill: true, sizes: CARD_SIZES, className: 'ev-card-backdrop absolute inset-0 h-full w-full object-cover blur-md scale-110' }).props;
  // Fond flou : posterBlur (~24 px déjà floutée) quand elle existe — aucun second téléchargement ; sinon la même
  // image déjà chargée (mêmes tailles, même URL).
  const backdrop = e.posterBlur
    ? { src: e.posterBlur, alt: '', className: 'ev-card-backdrop absolute inset-0 h-full w-full object-cover blur-md scale-110' }
    : backdropSame;
  const style = { '--poster': posterColorOrFallback(e.posterColor) } as CSSProperties;

  return (
    <article className="ev-une ev-press group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
      <div style={style} className="ev-poster-card ev-une-photo relative aspect-square w-full sm:aspect-[16/10] overflow-hidden">
        {/* Fond flou de la même affiche + affiche entière contenue (jamais rognée) */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
        <img {...backdrop} {...{ [POSTER_FADE_ATTR]: '' }} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
        <img {...image} {...{ [POSTER_FADE_ATTR]: '' }} />
        <div className="pointer-events-none absolute left-3 top-3 z-[1] flex max-w-[calc(100%-4.5rem)] flex-wrap gap-1.5">
          {e.startsAt && (
            <small {...{ [CARD_RELATIVE_ATTR]: '' }} data-starts={e.startsAt} hidden className="rounded-full bg-primary px-2.5 py-1 text-caption font-bold text-primary-foreground shadow-sm" />
          )}
          {e.stock === 'LOW' && (
            <small className="rounded-full bg-card px-2.5 py-1 text-caption font-bold text-foreground-strong shadow-sm">Dernières places</small>
          )}
          {/* Lot 13b : seule mention publique d'une mise en avant, sur chaque carte payée (comme dans le héros) */}
          <small className="rounded-full bg-scrim/70 px-2.5 py-1 text-caption font-semibold text-on-tone">Sponsorisé</small>
        </div>
        <FavoriteHeart id={e.id} title={e.title} className="!absolute right-1.5 top-1.5" />
        {place && (
          <p className="pointer-events-none absolute bottom-3 left-3 z-[1] inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full bg-scrim/75 px-2.5 py-1 text-sm font-semibold text-on-tone">
            <MapPin size={14} className="flex-shrink-0" aria-hidden="true" />
            <span className="min-w-0 break-words">{place}</span>
          </p>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-bold text-primary-text">
          <CalendarDays size={16} className="flex-shrink-0" aria-hidden="true" />
          <span className="min-w-0 break-words">
            <span>{when}</span>
            {e.startsAt && <span {...{ [CARD_WHEN_ATTR]: '' }} data-starts={e.startsAt} data-time={e.timeFormatted ?? undefined} hidden />}
          </span>
        </p>
        <h3 className="mt-1.5 break-words text-xl font-extrabold leading-snug tracking-tight text-foreground-strong">
          <Link
            href={`/events/${e.id}`}
            prefetch={false}
            {...{ [CARD_LINK_ATTR]: e.id }}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {e.title}
          </Link>
        </h3>
        {e.subtitle && <p className="mt-1 break-words text-sm text-muted-foreground">{`Par ${e.subtitle}`}</p>}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-3 pt-4">
          <p className="min-w-0 leading-tight">
            {price.lead && <span className="block text-sm font-semibold text-muted-foreground">{price.lead}</span>}
            <span className={price.amount ? 'whitespace-nowrap text-2xl font-extrabold tabular-nums text-foreground-strong' : 'break-words text-base font-extrabold text-foreground-strong'}>{price.value}</span>
          </p>
          <div className="flex items-center gap-2.5">
            {paid && (
              <span className="flex items-center -space-x-1.5">
                <OperatorLogo operator="WAVE" size="sm" className="ring-2 ring-card" />
                <OperatorLogo operator="ORANGE_MONEY" size="sm" className="ring-2 ring-card" />
                <span className="sr-only">Paiement par Wave ou Orange Money</span>
              </span>
            )}
            {/* Appel visible ; le lien est le titre (toute la carte) : un seul lien par carte */}
            <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-foreground-strong px-4 text-sm font-bold text-background transition-transform duration-fast group-hover:translate-x-0.5">
              <Ticket size={16} />
              Prendre
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FeaturedList({ events }: { events: CatalogEventDto[] }) {
  if (events.length === 0) return null;
  return (
    <section aria-labelledby="une-titre" className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <h2 id="une-titre" className="text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">
          À la une
        </h2>
        <Link href="/explore" prefetch={false} className="inline-flex min-h-11 flex-shrink-0 items-center gap-1 rounded-full px-2 text-sm font-semibold text-primary-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Voir tout
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul className={`ev-une-liste grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3${events.length >= 4 ? ' 2xl:grid-cols-4' : ''}`}>
        {events.map((e) => (
          <li key={e.id}>
            <FeaturedCard event={e} />
          </li>
        ))}
      </ul>
    </section>
  );
}
