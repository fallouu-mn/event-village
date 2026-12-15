import React, { type CSSProperties } from 'react';
import { getImageProps } from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Pause, Play, Timer } from 'lucide-react';
import { BannerRotator } from '@/app/_accueil/BannerRotator';
import { cityLabel } from '@/components/events/EventCard';
import { CARD_COUNTDOWN_ATTR, CARD_RELATIVE_ATTR, CARD_WHEN_ATTR, COUNTDOWN_WITHIN_ATTR } from '@/components/events/card-attrs';
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { eventImageSrc } from '@/lib/events/event-image';
import type { BannerSlide } from '@/lib/events/home-banner';
import { posterColorOrFallback } from '@/lib/events/poster-color';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Héros de l'accueil — refait au lot design 2c, nouvelle direction de Fallou (14/12, maquette) : SEULEMENT les sorties mises
 * en avant (lot 13b : payées, ou offertes par le super-administrateur ; lib/events/home-banner.ts, sponsoredSlides) ; sans
 * aucune, le héros n'existe pas et la page commence aux portes. Plusieurs : rotation de 5 s (îlot BannerRotator).
 *
 * Téléphone/tablette : l'affiche ENTIÈRE, contenue à son format sur un fond flou de la même affiche (décision de
 * Fallou : jamais rognée, aucune lettre coupée, quel que soit son format), et le panneau texte en dessous — date,
 * lieu, titre, prix, « Réserver un billet ». Ordinateur : l'affiche en couverture recadrée vers le haut, texte en
 * surimpression à gauche. Des badges vrais seulement (« Ce soir », « Aujourd’hui », « Demain » et le compte à rebours
 * à moins de 48 h, calculés sur le téléphone ; « Dernières places » d'après le stock ; lien ouvert sur la fiche : le
 * parcours d'achat ne change pas). Le texte est TOUJOURS sur la couleur pleine de l'affiche (--poster, contraste du
 * blanc ≥ 4,5:1, lib/images/poster-style.ts) : au téléphone le panneau repose sur le fond de la vue (--poster plein) ;
 * sur ordinateur son fond part transparent en haut du bloc de texte et devient plein 72 px plus bas, là où commence
 * le texte, quelle que soit sa hauteur (titre long, grande police).
 *
 * Élément principal du premier écran (LCP) au téléphone : la première affiche est demandée tout de suite, en priorité haute
 * (`fetchpriority="high"`, que getImageProps ne pose pas seul, run 1192), en AVIF (next.config.mjs), à la taille du cadre
 * (`sizes` borné à 1 200 px) ; les suivantes une fois la page au repos, juste avant leur tour.
 * Rendu par le serveur : toutes les vues sont dans le HTML, empilées dans la même case d'une grille ; seule la première est
 * visible. Rien ne saute : le cadre prend la hauteur de la plus haute vue (au moins 4:5 au téléphone), aucun texte n'est
 * coupé ni limité en lignes (run 1012).
 * Pas de doublon (décision de Fallou) : la page ne passe ici que les 5 premières mises en avant ; « À la une »
 * montre les suivantes, jamais les mêmes (lib/events/sponsored-split.ts). Toutes les villes, toujours.
 * Sur ordinateur, des flèches précédent/suivant (44 px) apparaissent au survol ou dès que le clavier est dans le héros
 * (app/globals.css) ; elles marchent aussi au clavier. Toute la vue est un seul lien (porté par le titre) ; « Réserver un
 * billet » en est l'appel visible.
 */

export const HERO_ROOT_ID = 'accueil-bandeau';
const POSTER_SIZES = '(max-width: 640px) 100vw, (max-width: 1280px) 92vw, 1200px';
/** Compte à rebours du héros : seulement à moins de 48 h du début. */
const HERO_COUNTDOWN_WITHIN_MS = 48 * 3_600_000;

function Slide({ event: e, index, count, sponsored }: { event: CatalogEventDto; index: number; count: number; sponsored: boolean }) {
  const first = index === 0;
  const when = cardWhen(e.startsAt, e.timeFormatted) || e.dateFormatted;
  const place = [cityLabel(e.city), e.venue].filter(Boolean).join(' · ');
  const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
  // Téléphone/tablette (décision de Fallou) : l'affiche ENTIÈRE, contenue à son format sur un fond flou de la
  // même affiche — jamais rognée, aucune lettre coupée. Ordinateur : couverture comme avant (le panneau texte à
  // gauche couvre la couture).
  const image = getImageProps({ src: eventImageSrc(e.imageUrl), alt: '', fill: true, sizes: POSTER_SIZES, priority: first, fetchPriority: first ? 'high' : undefined, className: 'ev-hero-poster absolute inset-0 h-full w-full object-contain p-3 sm:p-4 lg:object-cover lg:object-[50%_22%] lg:p-0' }).props;
  const backdropSame = getImageProps({ src: eventImageSrc(e.imageUrl), alt: '', fill: true, sizes: POSTER_SIZES, className: 'ev-hero-backdrop absolute inset-0 h-full w-full object-cover blur-md scale-110 lg:hidden' }).props;
  // Fond flou : la petite image déjà floutée de l'affiche (posterBlur, ~24 px, data:) quand elle existe — aucun
  // second téléchargement ; sinon la même image déjà chargée (mêmes tailles, même URL, cache partagé).
  const backdrop = e.posterBlur
    ? { src: e.posterBlur, alt: '', className: 'ev-hero-backdrop absolute inset-0 h-full w-full object-cover blur-md scale-110 lg:hidden' }
    : backdropSame;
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
      className="ev-poster-card ev-heros group relative isolate flex flex-col overflow-hidden [grid-area:1/1] lg:grid"
    >
      {/* Cadre minimal sur ordinateur (21:9, hauteur bornée : app/globals.css, .ev-heros-cadre) : seule la grille
          d'ordinateur en a besoin (la zone d'affiche y est absolue) ; au téléphone et sur tablette, la zone
          ci-dessous porte son propre ratio (4:5, 16:9 sur tablette, 21:9 en paysage court — jamais rognée). */}
      <div aria-hidden="true" className="ev-heros-cadre hidden [grid-area:1/1] lg:block lg:aspect-[21/9]" />
      {/* Hauteur bornée sur téléphone (max-h-[42svh]) : même une affiche verticale entière laisse le panneau texte
          — bouton « Réserver un billet » compris, au-dessus de la barre du bas — visible sans défiler sur un
          écran de 390 × 844 (décision de Fallou ; 42 % pour absorber le panneau en deux rangées de boutons). */}
      <div className="ev-heros-photo relative aspect-[4/5] max-h-[42svh] w-full shrink-0 overflow-hidden sm:aspect-[16/9] paysage:aspect-[21/9] paysage:max-h-[85svh] lg:aspect-auto lg:absolute lg:inset-0 lg:-z-10 lg:max-h-none">
        {/* Fond flou de la même affiche (téléphone/tablette) ; sur ordinateur, l'affiche en couverture seule */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
        <img {...backdrop} {...(first ? {} : { [POSTER_FADE_ATTR]: '' })} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), sans composant client */}
        <img {...image} {...(first ? {} : { [POSTER_FADE_ATTR]: '' })} />
      </div>

      {/* Badges vrais seulement, en haut ; « Sponsorisé » (lot 13b : vue mise en avant, ni plus ni moins) à droite */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] flex items-start justify-between gap-2 p-3 sm:p-5">
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {e.startsAt && (
            <small {...{ [CARD_RELATIVE_ATTR]: '' }} data-starts={e.startsAt} hidden className="rounded-full bg-primary px-2.5 py-1 text-caption font-bold text-primary-foreground shadow-sm" />
          )}
          {e.stock === 'LOW' && (
            <small className="rounded-full bg-card px-2.5 py-1 text-caption font-bold text-foreground-strong shadow-sm">Dernières places</small>
          )}
          {e.startsAt && e.endsAt && (
            <small className="ev-heros-cd inline-flex items-center gap-1.5 rounded-full bg-scrim/80 px-2.5 py-1 text-caption font-bold text-on-tone">
              <Timer size={14} aria-hidden="true" />
              <span
                {...{ [CARD_COUNTDOWN_ATTR]: '', [COUNTDOWN_WITHIN_ATTR]: String(HERO_COUNTDOWN_WITHIN_MS) }}
                data-starts={e.startsAt}
                data-ends={e.endsAt}
                hidden
              />
            </small>
          )}
        </div>
        {sponsored && <small className="flex-shrink-0 rounded-full bg-scrim/70 px-2.5 py-1 text-caption font-semibold text-on-tone">Sponsorisé</small>}
      </div>

      {/* Texte sur la couleur pleine de l'affiche (fond du bloc : transparent en haut, plein 72 px plus bas). Bloc NON
          positionné : le lien étiré du titre couvre toute la vue (la photo est sous le texte, en z négatif dans la vue isolée) */}
      {/* Panneau texte lg:w-[64%] (retouches Fallou, runs 1206-1209) : avec le fondu raccourci de globals.css, le
          texte imprimé sur l'affiche ne transparaît plus au milieu du héros sur ordinateur — ni en clair ni en
          fragments à la couture du dégradé. */}
      {/* Téléphone/tablette : panneau SOUS l'affiche entière, sur la couleur pleine de l'affiche (fond de la vue).
          Ordinateur : panneau en surimpression à gauche, comme avant. */}
      <div className="ev-heros-texte flex flex-col px-4 pb-5 pt-4 sm:px-6 sm:pb-6 lg:[grid-area:1/1] lg:w-[64%] lg:justify-end lg:self-stretch lg:py-10 lg:pl-10 lg:pr-24">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <CalendarDays size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>{when}</span>
            {e.startsAt && <span {...{ [CARD_WHEN_ATTR]: '' }} data-starts={e.startsAt} data-time={e.timeFormatted ?? undefined} hidden />}
          </span>
          {place && (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin size={16} className="flex-shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">{place}</span>
            </span>
          )}
        </p>
        <h3 className="mt-2 break-words text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.05]">
          <Link href={`/events/${e.id}`} prefetch={false} className="rounded-sm after:absolute after:inset-0 after:z-[3] after:content-[''] focus-visible:outline-none">
            {e.title}
          </Link>
        </h3>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <p className="min-w-0 leading-tight">
            {price.lead && <span className="block text-sm font-semibold text-on-tone/85">{price.lead}</span>}
            <span className={price.amount ? 'whitespace-nowrap text-2xl font-extrabold tabular-nums sm:text-3xl' : 'break-words text-lg font-extrabold'}>{price.value}</span>
          </p>
          {/* Appel visible ; le lien est le titre (toute la vue), pour qu'il n'y ait qu'un seul lien par vue */}
          <span aria-hidden="true" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground shadow-md transition-transform duration-fast group-hover:translate-x-0.5 max-sm:w-full max-sm:justify-center">
            Réserver un billet
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function HomeBanner({ slides }: { slides: BannerSlide<CatalogEventDto>[] }) {
  // Pas de doublon : la page ne passe ici que les 5 premières mises en avant ; les suivantes sont « À la une ».
  if (slides.length === 0) return null;
  const count = slides.length;
  return (
    <section id={HERO_ROOT_ID} data-ev-banner="" aria-roledescription="carrousel" aria-labelledby="bandeau-titre">
      <h2 id="bandeau-titre" className="sr-only">Sorties mises en avant</h2>
      <div className="relative">
        <div data-ev-track="" className="relative grid touch-pan-y overflow-hidden rounded-3xl bg-muted shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background">
          {slides.map((s, i) => <Slide key={s.event.id} event={s.event} index={i} count={count} sponsored={s.source === 'prioritaire'} />)}
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              data-ev-prev=""
              data-ev-hero-controls=""
              aria-label="Sortie précédente"
              className="ev-heros-fleche absolute left-2 top-1/2 z-[4] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground-strong shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:inline-flex"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              data-ev-next=""
              data-ev-hero-controls=""
              aria-label="Sortie suivante"
              className="ev-heros-fleche absolute right-2 top-1/2 z-[4] hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground-strong shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:inline-flex"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <>
          <div data-ev-hero-controls="" className="mt-1 flex items-center justify-between gap-2">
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
                  {/* Idée F essai 2 (retenu par Fallou) : point rond — celui de la vue affichée, grand au dégradé de la
                      marque, se remplit en 5 s (data-ev-bar : sa fin d'animation fait passer à la vue suivante) ;
                      les autres restent des points neutres. La cible du bouton reste 44 px. */}
                  <span data-ev-bar="" className="ev-hero-point" />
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
          <p data-ev-say="" aria-live="polite" className="sr-only" />
          <BannerRotator rootId={HERO_ROOT_ID} />
        </>
      )}
    </section>
  );
}
