import React, { type CSSProperties } from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { BannerRotator } from '@/app/_accueil/BannerRotator';
import { cityLabel } from '@/components/events/EventCard';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/components/ui/cn';
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { eventImageSrc } from '@/lib/events/event-image';
import type { BannerSlide } from '@/lib/events/home-banner';
import { posterColorOrFallback } from '@/lib/events/poster-color';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Accueil B — bandeau qui tourne en haut de l'accueil (5 vues au plus, 5 s chacune ; sélection : lib/events/home-banner.ts).
 *
 * Rendu par le serveur : toutes les vues sont dans le HTML, empilées dans la même case d'une grille ; seule la première est
 * visible. Rien ne saute : le cadre prend la hauteur de la plus haute vue dès le premier affichage (les autres sont mises en
 * page, invisibles), l'affiche est en 4:5 sur sa couleur, aucun texte n'est coupé ni limité en lignes (run 1012). Seule la
 * première affiche est demandée tout de suite (prioritaire) ; la suivante une fois la page au repos, les autres juste avant
 * leur tour (chargement différé : l'image d'une vue lointaine n'est pas affichée, donc pas demandée).
 * L'affiche reste petite (≈ 40 % de la largeur au téléphone) : le texte d'accroche reste l'élément principal du premier
 * affichage (leçon du design 1b : une grande affiche en tête avait coûté 10 points).
 * Mouvement : îlot BannerRotator (lib/ui/home-banner-motion.ts) ; styles : app/globals.css, « Accueil B ».
 * Lot 13b : une vue payée porte « Sponsorisé » (sponsorisées seules dans le bandeau s'il y en a ; une seule : vue fixe).
 * Toute la vue est un seul lien (porté par le titre) ; « Voir l'événement » en est l'appel visible (pastille claire : le seul
 * grand bouton en dégradé de l'accueil reste celui des organisateurs, tests/schema/design1b-catalogue.test.ts).
 */

const ROOT_ID = 'accueil-bandeau';
const POSTER_SIZES = '(max-width: 640px) 40vw, (max-width: 1024px) 176px, 224px';

function Slide({ event: e, index, count, sponsored }: { event: CatalogEventDto; index: number; count: number; sponsored: boolean }) {
  const first = index === 0;
  const when = cardWhen(e.startsAt, e.timeFormatted) || e.dateFormatted;
  const place = [cityLabel(e.city), e.venue].filter(Boolean).join(' · ');
  const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
  const image = getImageProps({ src: eventImageSrc(e.imageUrl), alt: '', fill: true, sizes: POSTER_SIZES, priority: first, className: 'object-contain' }).props;
  const style = { '--poster': posterColorOrFallback(e.posterColor) } as CSSProperties;

  return (
    <article
      data-ev-slide=""
      data-on={first ? '' : undefined}
      data-title={e.title}
      aria-roledescription="diapositive"
      aria-label={`${index + 1} sur ${count}`}
      aria-hidden={first ? undefined : true}
      inert={!first}
      style={style}
      className="ev-poster-card ev-poster-foot group flex gap-4 p-3 [grid-area:1/1] sm:gap-6 sm:p-5 lg:gap-8 lg:p-6"
    >
      <div className="relative aspect-[4/5] w-[40%] max-w-60 flex-shrink-0 self-start overflow-hidden rounded-2xl sm:w-44 lg:w-56">
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
        <img {...image} {...(first ? {} : { [POSTER_FADE_ATTR]: '' })} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-0.5 sm:py-2">
        {/* Lot 13b : vue payée, libellé « Sponsorisé » ni plus ni moins */}
        {sponsored && <small className="mb-1.5 self-start rounded-full bg-card px-2.5 py-0.5 text-caption font-bold text-foreground-strong">Sponsorisé</small>}
        <p className="text-sm font-semibold">{when}</p>
        <h3 className="mt-1 break-words text-lg font-extrabold leading-snug tracking-tight sm:text-2xl lg:text-4xl lg:leading-tight">
          <Link href={`/events/${e.id}`} prefetch={false} className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {e.title}
          </Link>
        </h3>
        {place && <p className="mt-1 break-words text-sm font-medium">{place}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span
            className={cn(
              'inline-flex max-w-full flex-wrap items-baseline gap-x-1.5 rounded-full px-3 py-1 text-sm font-extrabold',
              price.amount || price.value === 'Gratuit' ? 'bg-brand-vif text-brand-vif-foreground' : 'bg-card text-foreground-strong',
            )}
          >
            {price.lead && <span className="font-semibold">{price.lead}</span>}
            <span className={price.amount ? 'whitespace-nowrap tabular-nums' : 'min-w-0 break-words'}>{price.value}</span>
          </span>
          {e.stock === 'LOW' && <Badge variant="warning">Dernières places</Badge>}
        </div>
        {/* Appel visible ; le lien est le titre (toute la vue), pour qu'il n'y ait qu'un seul lien par vue */}
        <span aria-hidden="true" className="mt-3 hidden min-h-10 items-center gap-1.5 self-start rounded-full bg-card px-4 text-sm font-bold text-foreground-strong shadow-sm transition-transform duration-fast group-hover:translate-x-0.5 sm:inline-flex">
          Voir l’événement
          <ArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}

export function HomeBanner({ slides }: { slides: BannerSlide<CatalogEventDto>[] }) {
  if (slides.length === 0) return null;
  const count = slides.length;
  return (
    <section id={ROOT_ID} data-ev-banner="" aria-roledescription="carrousel" aria-labelledby="bandeau-titre">
      <h2 id="bandeau-titre" className="sr-only">Sorties à ne pas manquer</h2>
      <div data-ev-track="" className="relative grid touch-pan-y overflow-hidden rounded-3xl bg-muted shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background lg:min-h-80">
        {slides.map((s, i) => <Slide key={s.event.id} event={s.event} index={i} count={count} sponsored={s.source === 'prioritaire'} />)}
      </div>
      {count > 1 && (
        <>
          <div className="mt-1 flex items-center justify-between gap-2">
            <div role="group" aria-label="Choisir une sortie" className="-ml-2.5 flex items-center">
              {slides.map((s, i) => (
                <button
                  key={s.event.id}
                  type="button"
                  data-ev-dot=""
                  aria-current={i === 0 ? 'true' : 'false'}
                  aria-label={`Sortie ${i + 1} sur ${count} : ${s.event.title}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="ev-banner-dot relative h-1.5 w-7 overflow-hidden rounded-full">
                    <span data-ev-bar="" className="absolute inset-0 rounded-full bg-primary" />
                  </span>
                </button>
              ))}
            </div>
            <button
              type="button"
              data-ev-pause=""
              aria-label="Mettre en pause le défilement"
              aria-pressed="false"
              className="-mr-1.5 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-fast hover:bg-muted hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Pause size={18} data-ev-icon="pause" aria-hidden="true" />
              <Play size={18} data-ev-icon="play" aria-hidden="true" />
            </button>
          </div>
          <p data-ev-live="" aria-live="polite" className="sr-only" />
          <BannerRotator rootId={ROOT_ID} />
        </>
      )}
    </section>
  );
}
