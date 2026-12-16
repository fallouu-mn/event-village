import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { BannerRotator } from '@/app/_accueil/BannerRotator';
import { Poster } from '@/app/_accueil/Poster';
import { cityLabel } from '@/components/events/EventCard';
import { CARD_LINK_ATTR, CARD_RELATIVE_ATTR, CARD_WEEK_ATTR, CARD_WHEN_ATTR } from '@/components/events/card-attrs';
import { OperatorLogo } from '@/components/payment/OperatorLogo';
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import type { HeroDetails } from '@/lib/events/hero-details';
import type { BannerSlide } from '@/lib/events/home-banner';
import { posterColorOrFallback, posterHalo } from '@/lib/events/poster-color';

/**
 * « À la une » (accueil v3, maquette validée par Fallou le 16/12) : SEULEMENT les sorties mises en avant (lot 13b), les 5
 * premières, qui tournent toutes les 5 s (îlot BannerRotator) ; sans aucune, la page montre le bandeau de marque
 * (BrandBanner). Les suivantes sont dans « Aussi à la une », jamais les mêmes (lib/events/sponsored-split.ts).
 *
 * Une vue = une carte. Téléphone : l'affiche ENTIÈRE (cadre 4:5, jamais rognée : Poster.tsx), puis badge et date, titre, lieu,
 * prix et logos Wave et Orange Money, « Réserver ». Tablette et téléphone en paysage : affiche à gauche, texte à droite.
 * Ordinateur : en plus, deux lignes de description, date, ouverture et lieu, catégories de billets achetables avec leurs
 * prix (lib/events/hero-details.ts). Toute la carte est un seul lien (porté par le titre) vers la fiche : le parcours d'achat
 * ne change pas ; « Réserver » en est l'appel visible.
 *
 * Halo : un calque par vue derrière la carte, de la couleur de l'affiche calculée par le serveur (posterColor, éclaircie par
 * posterHalo) ; il suit la vue affichée en fondu de 400 ms (opacité seule ; coupé par « réduire les animations »).
 *
 * Élément principal du premier écran (LCP) : la première affiche est demandée tout de suite, en priorité haute ; les
 * suivantes une fois la page au repos, juste avant leur tour. Toutes les vues sont dans le HTML, empilées dans la même case :
 * le cadre a la hauteur de la plus haute, rien ne saute, aucun texte n'est coupé.
 *
 * Commandes : points décoratifs (toucher la bande de 44 px qui les porte va au point le plus proche), flèches ← → en vrais
 * boutons (au survol et au clavier sur ordinateur ; ailleurs, pour le clavier et les lecteurs d'écran), flèches du clavier
 * partout dans la section, bouton de pause au clavier ; choisir soi-même une vue arrête la rotation.
 */

export const HERO_ROOT_ID = 'accueil-bandeau';
const POSTER_SIZES = '(max-height: 520px) 260px, (max-width: 640px) calc(100vw - 32px), 420px';

function Slide({ event: e, details, index, count, sponsored }: {
  event: CatalogEventDto; details: HeroDetails | undefined; index: number; count: number; sponsored: boolean;
}) {
  const first = index === 0;
  const when = cardWhen(e.startsAt, e.timeFormatted) || e.dateFormatted;
  const day = cardWhen(e.startsAt) || e.dateFormatted;
  const time = e.timeFormatted && /^\d{2}:\d{2}/.test(e.timeFormatted) ? e.timeFormatted.slice(0, 5) : null;
  const city = cityLabel(e.city);
  const place = [e.venue, city].filter(Boolean).join(', ');
  const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
  const paid = (e.price !== null && e.price > 0) || (e.paidFrom !== null && e.paidFrom > 0);
  const tickets = details?.tickets ?? [];
  const facts = [
    { label: 'Date', value: day.charAt(0).toUpperCase() + day.slice(1) },
    ...(time ? [{ label: 'Ouverture', value: time }] : []),
    ...(e.venue || city ? [{ label: 'Lieu', value: e.venue || city }] : []),
  ];

  return (
    <article
      data-ev-slide=""
      data-on={first ? '' : undefined}
      data-title={e.title}
      aria-roledescription="diapositive"
      aria-label={`${index + 1} sur ${count}`}
      aria-hidden={first ? undefined : true}
      inert={!first}
      style={{ '--poster': posterColorOrFallback(e.posterColor) } as CSSProperties}
      className="ev-une"
    >
      <div data-ev-poster="" className="ev-une-affiche">
        <Poster url={e.imageUrl} blur={e.posterBlur} sizes={POSTER_SIZES} priority={first} />
      </div>
      <div className="ev-une-texte">
        <div className="ev-une-badges">
          {sponsored && <small className="ev-une-pastille">Sponsorisé</small>}
          <small className="ev-une-quand">
            <span>{when}</span>
            {e.startsAt && <span {...{ [CARD_WHEN_ATTR]: '', [CARD_WEEK_ATTR]: '' }} data-starts={e.startsAt} data-time={e.timeFormatted ?? undefined} hidden />}
          </small>
          {e.startsAt && <small {...{ [CARD_RELATIVE_ATTR]: '', [CARD_WEEK_ATTR]: '' }} data-starts={e.startsAt} hidden className="ev-une-pastille ev-une-relatif" />}
          {e.stock === 'LOW' && <small className="ev-une-pastille" data-ton="places">Dernières places</small>}
        </div>
        <div>
          <h3 className="ev-une-titre">
            <Link href={`/events/${e.id}`} prefetch={false} {...{ [CARD_LINK_ATTR]: e.id }} className="ev-une-lien">{e.title}</Link>
          </h3>
          {place && <p className="ev-une-lieu">{place}</p>}
          {details?.summary && <p className="ev-une-resume">{details.summary}</p>}
        </div>
        <dl className="ev-une-faits">
          {facts.map((f) => (
            <div key={f.label}>
              <dt><small>{f.label}</small></dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        {tickets.length > 0 && (
          <ul aria-label="Catégories de billets" className="ev-une-billets">
            {tickets.map((t, i) => (
              <li key={i}>
                <span>
                  <b>{t.name}</b>
                  {t.hint && <small>{t.hint}</small>}
                </span>
                <b className="ev-une-tarif">{t.price}</b>
              </li>
            ))}
          </ul>
        )}
        <div className="ev-une-pied">
          <p className="ev-une-prix" data-billets={tickets.length > 0 ? '' : undefined}>
            <span className="ev-une-montant">
              {price.lead && <>{price.lead} </>}
              <b className={price.amount ? 'whitespace-nowrap tabular-nums' : undefined}>{price.value}</b>
            </span>
            {paid && (
              <span className="ev-une-paiement">
                <small className="ev-une-par">Paiement par</small>
                <span className="ev-une-op" data-op="wave"><OperatorLogo operator="WAVE" size="sm" className="h-6 w-6 rounded-md" /><small>Wave</small></span>
                <span className="ev-une-op" data-op="om"><OperatorLogo operator="ORANGE_MONEY" size="sm" className="h-6 w-6 rounded-md" /><small>Orange Money</small></span>
              </span>
            )}
          </p>
          {/* Appel visible ; le lien est le titre (toute la carte) : un seul lien par vue */}
          <span aria-hidden="true" className="ev-bouton ev-une-bouton">
            <span>Réserver<span className="ev-large"> un billet</span></span>
            <ArrowRight size={18} strokeWidth={2.4} className="ev-large" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function HomeBanner({ slides, details }: { slides: BannerSlide<CatalogEventDto>[]; details: Record<string, HeroDetails> }) {
  if (slides.length === 0) return null;
  const count = slides.length;
  const several = count > 1;
  return (
    <section id={HERO_ROOT_ID} data-ev-banner="" data-ev-several={several ? '' : undefined} aria-roledescription="carrousel" aria-labelledby="bandeau-titre" className="ev-bandeau">
      <h2 id="bandeau-titre" className="sr-only">À la une</h2>
      <div aria-hidden="true" className="ev-halos">
        {slides.map((s, i) => (
          <div key={s.event.id} data-ev-halo="" data-on={i === 0 ? '' : undefined} className="ev-halo" style={{ '--halo': posterHalo(posterColorOrFallback(s.event.posterColor)) } as CSSProperties} />
        ))}
      </div>
      <div className="ev-bandeau-scene">
        {several && (
          <button type="button" data-ev-prev="" aria-label="Sortie précédente" className="ev-fleche" data-cote="gauche">
            <ChevronLeft size={20} strokeWidth={2.4} aria-hidden="true" />
          </button>
        )}
        <div data-ev-track="" className="ev-bandeau-vues">
          {slides.map((s, i) => <Slide key={s.event.id} event={s.event} details={details[s.event.id]} index={i} count={count} sponsored={s.source === 'prioritaire'} />)}
        </div>
        {several && (
          <>
            <button type="button" data-ev-next="" aria-label="Sortie suivante" className="ev-fleche" data-cote="droite">
              <ChevronRight size={20} strokeWidth={2.4} aria-hidden="true" />
            </button>
            <button type="button" data-ev-pause="" aria-label="Mettre en pause le défilement" aria-pressed="false" className="ev-bandeau-pause">
              <Pause size={18} data-ev-icon="pause" aria-hidden="true" />
              <Play size={18} data-ev-icon="play" aria-hidden="true" />
            </button>
            <div data-ev-dots="" aria-hidden="true" className="ev-points">
              {slides.map((s, i) => <span key={s.event.id} data-ev-dot="" data-on={i === 0 ? '' : undefined} className="ev-hero-point" />)}
            </div>
          </>
        )}
      </div>
      {several && (
        <>
          <p data-ev-say="" aria-live="polite" className="sr-only" />
          <BannerRotator rootId={HERO_ROOT_ID} />
        </>
      )}
    </section>
  );
}
