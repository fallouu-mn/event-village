import React, { Suspense } from 'react';
import { getImageProps } from 'next/image';
import { ArrowRight, BadgeCheck, Gift, Ticket } from 'lucide-react';
import { CategoryRow } from '@/app/_accueil/CategoryRow';
import { FeaturedList } from '@/app/_accueil/FeaturedList';
import { HomeBanner } from '@/app/_accueil/HomeBanner';
import { HomeDoors } from '@/app/_accueil/HomeDoors';
import { HomeLive } from '@/app/_accueil/HomeLive';
import { HowItWorks } from '@/app/_accueil/HowItWorks';
import { VisitorsOnly } from '@/app/_accueil/VisitorsOnly';
import { loadHomeData, type HomeData } from '@/app/_accueil/data.server';
import { CardTransitions } from '@/components/events/CardLink';
import { CardLiveBadges } from '@/components/events/CardLiveBadge';
import { CardFavoritesLazy as CardFavorites } from '@/components/events/CardFavoritesLazy';
import { AccessNotice } from '@/components/layout/AccessNotice';
import { InstallCard } from '@/components/pwa/InstallOffer';
import { LinkButton } from '@/components/ui/LinkButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { HapticTouch } from '@/components/ui/HapticTouch';
import { cn } from '@/components/ui/cn';
import type { BannerSlide } from '@/lib/events/home-banner';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { heroSponsored, listSponsored } from '@/lib/events/sponsored-split';
import { formatPercent } from '@/lib/format';
import { POSTER_FADE_ATTR } from '@/lib/ui/poster-fade';

/**
 * Accueil public — refait au lot design 2c (nouvelle direction de Fallou du 14/12, maquette Stitch ; décisions du
 * soir et « tous les appareils » qui priment sur le reste des documents du lot).
 *
 * Préparé par le serveur et régénéré au plus toutes les 60 s (`revalidate`, lectures sous unstable_cache) : aucune
 * donnée personnelle dans ce HTML partagé. Parties personnelles et vivantes en îlots client chargés après :
 * message d'accès refusé (lit l'adresse), badges « En cours » / « Ce soir » / compte à rebours (calculés sur le
 * téléphone), cœurs des favoris, « Comment ça marche » masqué aux comptes connectés (VisitorsOnly, en bas de page :
 * le masquer ne fait rien sauter dans le premier écran). Aucun filtre de ville : l'accueil montre toujours toutes
 * les villes.
 *
 * Ordre de la page (décisions de Fallou, grille de la décision 7) : héros des mises en avant (5 premières au plus,
 * rotation de 5 s) ; « À la une » (les suivantes, jamais les mêmes — lib/events/sponsored-split.ts) ; catégories en
 * cartes-photos ; gros bouton « Tout explorer » ; portes d'entrée en cartes-photos ; « Comment ça marche »
 * (visiteurs seulement, contrôle segmenté billet/salle/table selon les services ouverts) ; « Vous organisez un
 * événement ? » et « Parrainez vos amis » côte à côte dès la tablette ; carte « Installer l'application »
 * (seulement si le navigateur sait installer, même mémoire que Mes billets) ; pied de page commun (app/layout.tsx).
 * Aucune mise en avant : ni héros ni liste, la page commence aux catégories (première image prioritaire alors).
 * Aucun chiffre ni promesse inventés : prix, badges et nombres viennent du catalogue ; les taux de parrainage
 * viennent de referral_config (data.server), jamais écrits en dur.
 */
export const revalidate = 60;

/** Organisateurs : phrases vérifiées (validation par l'équipe, ventes au guichet, équipe de contrôle, retrait sur demande). */
const ORGANIZER_POINTS = [
  'Publiez vos événements : notre équipe les vérifie avant leur mise en ligne',
  'Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe',
  'Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles',
] as const;

/** Taux de referral_config (en %) : « 5 % », « 2,5 % ». */
function rate(value: number): string {
  return formatPercent(value / 100, 2);
}

async function readHome(): Promise<HomeData | null> {
  try {
    return await loadHomeData();
  } catch (err) {
    // Pendant la construction (base peut-être injoignable), la page se construit quand même avec l'état d'erreur ; ensuite,
    // une panne est levée : en régénération, Next garde la dernière page réussie au lieu de servir une erreur.
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      console.error('[accueil] catalogue indisponible pendant la construction :', err instanceof Error ? err.message : String(err));
      return null;
    }
    throw err;
  }
}

export default async function HomePage() {
  const data = await readHome();
  const sponsored = data?.sponsored ?? [];
  // Pas de doublon (décision de Fallou) : le héros garde les 5 premières mises en avant, « À la une » les suivantes.
  const heroSlides: BannerSlide<CatalogEventDto>[] = heroSponsored(sponsored).map((event) => ({ event, source: 'prioritaire' }));
  const featuredEvents = listSponsored(sponsored);
  // Photo du bandeau des organisateurs : bas de page, chargement différé, en fondu (jamais prioritaire)
  const organizerPhoto = getImageProps({ src: '/accueil/organisateurs.jpg', alt: '', fill: true, sizes: '(max-width: 1024px) 100vw, 640px', className: 'object-cover' }).props;

  return (
    <>
      {/* Îlots sans rendu visible, HORS du conteneur espacé (Accueil B, cause du saut de mise en page de 0,052 mesuré depuis
          le design 1b) : AccessNotice lit l'adresse, donc sur cette page statique Next écrit à sa place un <template> (rendu
          laissé au navigateur). Premier enfant du conteneur « space-y », ce <template> donnait 48 px de marge à l'accroche ;
          l'hydratation le retirait et toute la page remontait de 48 px (0,93 × 48 / 844 ≈ 0,052). Lighthouse ne le voyait pas :
          sans ralentissement réel, l'hydratation y précède le premier affichage. Accès refusé (8.2 j) : rien sans clé connue. */}
      <Suspense fallback={null}>
        <AccessNotice className="mb-6" />
        {/* Design 1b (run 376) : un seul îlot pour les transitions des cartes, un seul pour leurs badges « En cours » (et, lot
            design 2c, « Ce soir · 20:00 » et le compte à rebours du héros) */}
        <CardTransitions />
        <CardLiveBadges />
        {/* Design 1d (point 8) : un seul îlot pour les cœurs des favoris */}
        <CardFavorites />
        {/* Temps réel de l'accueil (contrat O5) : relit la page sur un signal public_event_state, sans indicateur à l'écran */}
        <HomeLive />
        {/* Lot design 2c : vibration courte au toucher des cartes-photos (idée C) ; « Comment ça marche » masqué aux comptes */}
        <HapticTouch />
        <VisitorsOnly targetId="fonctionnement" />
      </Suspense>

      {/* Titre de page masqué, HORS du conteneur espacé comme les îlots ci-dessus (décision de Fallou) : premier
          enfant du conteneur « space-y », même masqué (sr-only), il donnait sa marge de 48/64 px au héros —
          l'espace vide entre l'en-tête et le héros. Dehors, le héros est le premier enfant du conteneur :
          marge normale du conteneur de page, aucune valeur négative. */}
      <h1 id="accueil-titre" className="sr-only">Accueil</h1>

      <div className="space-y-12 sm:space-y-16">

        {!data ? (
          <EmptyState illustrated
            icon={<Ticket size={28} />}
            title="Impossible d’afficher les événements"
            description="La liste n’a pas pu être chargée. Vérifiez votre connexion, puis réessayez."
            actionLabel="Réessayer"
            actionHref="/"
          />
        ) : (
          <>
            {/* Héros des mises en avant (les 5 premières au plus, rotation 5 s) : rien si aucune */}
            <HomeBanner slides={heroSlides} />

            {/* « À la une » : les suivantes (6e et au-delà, jamais celles du héros) ; la liste disparaît s'il n'en reste aucune */}
            <FeaturedList events={featuredEvents} />
          </>
        )}

        {/* Catégories en cartes-photos (seulement celles qui ont des sorties ; Explorer filtré par le serveur).
            Sans mise en avant, c'est le premier contenu : sa première image est alors prioritaire (l'élément principal). */}
        <CategoryRow categories={data?.sections.byCategory ?? []} firstPriority={sponsored.length === 0} />

        {/* Tout explorer : pleine largeur sur téléphone, centré à sa taille dès la tablette (décision 7) */}
        <div className="flex justify-center">
          <LinkButton href="/explore" rightIcon={<ArrowRight size={18} />} className="w-full sm:w-auto sm:min-w-[20rem]">
            Tout explorer
          </LinkButton>
        </div>

        {/* Portes d'entrée en cartes-photos (un service fermé = porte absente). Composant serveur, aucun JavaScript ;
            interrupteurs lus avec la page (cache 60 s). La pastille des plats du jour reste sur la porte Restaurants. */}
        <HomeDoors
          tablesEnabled={data?.tablesEnabled ?? false}
          hallsEnabled={data?.hallsEnabled ?? false}
          dishCount={data?.dishCount ?? null}
          firstPriority={sponsored.length === 0}
        />

        {/* Comment ça marche (visiteurs seulement : masqué aux comptes connectés par l'îlot VisitorsOnly) : contrôle
            segmenté billet/salle/table selon les services ouverts, 3 étapes courtes. Bloc borné et centré sur écran
            large (décision 7) ; empilé sur téléphone, il tient dans un écran. */}
        <section id="fonctionnement" aria-labelledby="fonctionnement-titre" className="ev-offscreen mx-auto w-full max-w-5xl space-y-4">
          <h2 id="fonctionnement-titre" className="text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">Comment ça marche</h2>
          <HowItWorks hallsEnabled={data?.hallsEnabled ?? false} tablesEnabled={data?.tablesEnabled ?? false} />
        </section>

        {/* Vous organisez + Parrainez vos amis : empilées sur téléphone, côte à côte dès la tablette (décision 7).
            Sans offre de parrainage lisible, la carte organisateurs prend toute la largeur. */}
        <div className="grid items-stretch gap-6 md:grid-cols-2">
          <section aria-labelledby="organisateurs-titre" className={cn('ev-offscreen ev-orga flex flex-col overflow-hidden rounded-3xl', !data?.referral && 'md:col-span-2 lg:flex-row-reverse')}>
            <div className={cn('ev-heros-cover relative aspect-[16/9] w-full flex-shrink-0 overflow-hidden', !data?.referral && 'lg:aspect-auto lg:w-1/2')}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- props de next/image (srcset, tailles), photo décorative */}
              <img {...organizerPhoto} {...{ [POSTER_FADE_ATTR]: '' }} />
            </div>
            <div className={cn('px-6 pb-7 pt-5 sm:px-8', !data?.referral && 'lg:w-1/2 lg:self-center lg:py-10')}>
              <p className="text-sm font-semibold text-on-tone/85">Organisateurs</p>
              <h2 id="organisateurs-titre" className="mt-2 max-w-2xl text-2xl font-bold leading-tight tracking-tight text-on-tone sm:text-3xl">
                Vous organisez un événement&nbsp;?
              </h2>
              <p className="mt-2 text-base leading-relaxed text-on-tone/90">Vendez vos billets avec Event Village.</p>
              <ul className="mt-5 space-y-3">
                {ORGANIZER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base text-on-tone/90">
                    <BadgeCheck size={20} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <LinkButton href="/partner/register" variant="gradient" rightIcon={<ArrowRight size={20} />}>
                  Vendre mes billets
                </LinkButton>
              </div>
            </div>
          </section>

          {/* Parrainez vos amis : taux NORMAUX lus dans referral_config (data.referral), jamais écrits en dur ;
              sans réglage lisible, pas de carte. La commission est un pourcentage de ce que gagne Event Village sur
              chaque achat en ligne du filleul, pas du prix payé : la phrase le dit. */}
          {data?.referral && (
            <section aria-labelledby="parrainage-titre" className="ev-offscreen flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                  <Gift size={20} />
                </span>
                <div className="min-w-0 space-y-1.5">
                  <h2 id="parrainage-titre" className="text-xl font-bold tracking-tight text-foreground-strong">Parrainez vos amis</h2>
                  <p className="max-w-2xl text-base leading-relaxed text-foreground">
                    Partagez votre lien : vous recevez <strong className="tabular-nums text-foreground-strong">{rate(data.referral.rateN1)}</strong> de
                    ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant{' '}
                    <strong className="tabular-nums text-foreground-strong">{data.referral.months} mois</strong>
                    {data.referral.rateN2 > 0 && (
                      <>, et <strong className="tabular-nums text-foreground-strong">{rate(data.referral.rateN2)}</strong> sur ceux des personnes qu’ils invitent</>
                    )}
                    .
                  </p>
                </div>
              </div>
              <div className="mt-auto flex">
                <LinkButton href="/wallet" variant="secondary" rightIcon={<ArrowRight size={16} />}>
                  Obtenir mon lien
                </LinkButton>
              </div>
            </section>
          )}
        </div>

        {/* Installer l'application : seulement si le navigateur sait installer (même mémoire que Mes billets) ;
            demi-largeur dès la tablette (décision 7) */}
        <div className="md:grid md:grid-cols-2 md:gap-6">
          <InstallCard />
        </div>
      </div>
    </>
  );
}
