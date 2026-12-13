import React, { Suspense } from 'react';
import Form from 'next/form';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Building2, Gift, LifeBuoy, MessageSquareText, Search, Ticket, Undo2 } from 'lucide-react';
import { CategoryRow } from '@/app/_accueil/CategoryRow';
import { HomeBanner } from '@/app/_accueil/HomeBanner';
import { HomeDoors } from '@/app/_accueil/HomeDoors';
import { HomeLive } from '@/app/_accueil/HomeLive';
import { HomeNearby } from '@/app/_accueil/HomeNearby';
import { LiveNowItem, LiveNowSection } from '@/app/_accueil/LiveNow';
import { CardRow, FeaturedRow, ROW, ROW_ITEM, ROW_SIZES, SectionHead, cardProps } from '@/app/_accueil/sections';
import { DailyDishRow } from '@/components/dishes/DailyDishRow';
import { DISHES_FILTER_HREF } from '@/components/tables/client/search-filters';
import { loadHomeData, type HomeData } from '@/app/_accueil/data.server';
import { EventCard } from '@/components/events/EventCard';
import { CardTransitions } from '@/components/events/CardLink';
import { CardLiveBadges } from '@/components/events/CardLiveBadge';
import { CardFavoritesLazy as CardFavorites } from '@/components/events/CardFavoritesLazy';
import { AccessNotice } from '@/components/layout/AccessNotice';
import { OperatorLogo } from '@/components/payment/OperatorLogo';
import { buttonClasses } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { cn } from '@/components/ui/cn';
import { exploreHref } from '@/lib/events/catalog-filters';
import { formatPercent } from '@/lib/format';

/**
 * Accueil public (lot 5, tâches 5.3 et 5.13 ; contrats E, O3, O5, Q ; design 1b, points 1, 3, 10 et 11).
 *
 * Préparé par le serveur et régénéré au plus toutes les 60 s (`revalidate`, lectures sous unstable_cache) : aucune
 * donnée personnelle dans ce HTML partagé. Parties personnelles et vivantes en îlots client chargés après :
 * message d'accès refusé (lit l'adresse), « Près de chez vous » (ville du profil ou de l'appareil), temps réel
 * (public_event_state), « En ce moment » et badges « En cours » (calculés sur le téléphone à partir des heures).
 *
 * Ordre (Accueil B) : bandeau qui tourne (îlot BannerRotator, 5 vues au plus) ; accroche et recherche ; portes d'entrée et
 * « Ce soir » / « Ce week-end » ; bande de confiance (Accueil A) ; « En ce moment » (seulement s'il y en a) ; « À la une » (choix du Superadmin, sinon
 * les plus vendus des 7 derniers jours, sinon les prochains événements) ; Plats du jour (lot 12e-2, seulement s'il y en a) ; Cette semaine ; Gratuits ; Par catégorie ;
 * Près de chez vous ; comment ça marche ; parrainage (taux lus dans referral_config, bloc absent sans ligne active) ;
 * organisateurs (le seul grand bouton en dégradé de la page) ; pied de page commun (components/layout/SiteFooter.tsx, lot « Légal A »).
 * Aucun chiffre ni promesse inventés (docs/design/stitch/charte-faciloop.md) : les nombres affichés sont des comptes du
 * catalogue ou des réglages lus en base.
 */
export const revalidate = 60;

/**
 * Accueil A (bande de confiance) — quatre faits vérifiables dans l'application, sans aucun chiffre :
 *  - paiement Wave ou Orange Money (seuls opérateurs de SamirPay, lib/samirpay/types.ts) ;
 *  - confirmation d'achat par SMS et par e-mail (PURCHASE_CONFIRMED : IN_APP, SMS, EMAIL, PUSH, lib/notifications/catalog.ts ;
 *    l'e-mail part seulement si le compte en a un) ;
 *  - annulation : remboursement du reste du paiement en ligne, prix et frais de service, vers le compte qui a payé
 *    (docs/guide/08-argent.md, 08.7) ;
 *  - aide et contact : page /aide (WhatsApp, téléphone, e-mail du support, réglés par l'administration).
 */
const TRUST: ReadonlyArray<{ key: string; icon: typeof Undo2 | null; title: string; text: string; href?: string }> = [
  { key: 'paiement', icon: null, title: 'Wave et Orange Money', text: 'Payez depuis votre téléphone, sans carte bancaire.' },
  { key: 'sms', icon: MessageSquareText, title: 'Confirmation par SMS', text: 'Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».' },
  { key: 'remboursement', icon: Undo2, title: 'Remboursé si annulé', text: 'Prix et frais compris, versés sur le compte qui a payé.' },
  { key: 'aide', icon: LifeBuoy, title: 'Aide et contact', text: 'Une question ? Joignez l’équipe Event Village.', href: '/aide' },
];

/** Accueil A : « Comment ça marche » en trois étapes (le code du billet change toutes les 20 s : lib/tickets, guide 07.3). */
const STEPS = [
  { title: 'Choisissez', text: 'Trouvez votre sortie, puis choisissez une catégorie et le nombre de billets.' },
  { title: 'Payez', text: 'Avec Wave ou Orange Money, depuis votre téléphone.' },
  { title: 'Entrez', text: 'Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas.' },
] as const;

/** Accueil A : phrases vérifiées (validation par l'équipe, ventes au guichet, équipe de contrôle, retrait sur demande). */
const ORGANIZER_POINTS = [
  'Publiez vos événements : notre équipe les vérifie avant leur mise en ligne',
  'Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe',
  'Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles',
] as const;

const CHIP = 'ev-press inline-flex min-h-11 flex-shrink-0 items-center whitespace-nowrap rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const FEATURED_HEAD: Record<HomeData['featured']['source'], { title: string; hint: string }> = {
  'a-la-une': { title: 'À la une', hint: 'La sélection de l’équipe Event Village.' },
  populaires: { title: 'Populaires', hint: 'Les événements les plus demandés des 7 derniers jours.' },
  prochainement: { title: 'Prochainement', hint: 'Les prochains événements à l’affiche.' },
};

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
  const banner = data?.banner ?? [];
  const live = data?.sections.liveCandidates ?? [];
  const liveAtRender = data?.sections.liveAtRender ?? [];
  // Image principale du premier écran : la première affiche du bandeau ; sans bandeau, la première carte en cours si la
  // rangée est rendue, sinon la première de « À la une ». Une seule image prioritaire par page.
  const firstLiveId = banner.length > 0 ? null : live.find((e) => liveAtRender.includes(e.id))?.id ?? null;
  const featuredPriority = banner.length === 0 && firstLiveId === null;

  return (
    <>
      {/* Îlots sans rendu visible, HORS du conteneur espacé (Accueil B, cause du saut de mise en page de 0,052 mesuré depuis
          le design 1b) : AccessNotice lit l'adresse, donc sur cette page statique Next écrit à sa place un <template> (rendu
          laissé au navigateur). Premier enfant du conteneur « space-y », ce <template> donnait 48 px de marge à l'accroche ;
          l'hydratation le retirait et toute la page remontait de 48 px (0,93 × 48 / 844 ≈ 0,052). Lighthouse ne le voyait pas :
          sans ralentissement réel, l'hydratation y précède le premier affichage. Accès refusé (8.2 j) : rien sans clé connue. */}
      <Suspense fallback={null}>
        <AccessNotice className="mb-6" />
        {/* Design 1b (run 376) : un seul îlot pour les transitions des cartes, un seul pour leurs badges « En cours » */}
        <CardTransitions />
        <CardLiveBadges />
        {/* Design 1d (point 8) : un seul îlot pour les cœurs des favoris */}
        <CardFavorites />
        {/* Temps réel de l'accueil (contrat O5) : relit la page sur un signal, sans indicateur à l'écran (Accueil A : « En direct »
            décrivait l'état de la connexion, pas les événements) */}
        <HomeLive />
      </Suspense>

      <div className="space-y-12 sm:space-y-16">
      {/* 1. Bandeau qui tourne, accroche et recherche, portes d'entrée, « Ce soir » / « Ce week-end », puis la bande de
          confiance (un seul bloc : écarts resserrés) */}
      <div className="space-y-6 sm:space-y-8">
        <HomeBanner slides={banner} />

        <CategoryRow categories={data?.sections.byCategory ?? []} />

        <section aria-labelledby="accueil-titre" className={cn(banner.length === 0 && 'pt-2 sm:pt-6')}>
          <h1 id="accueil-titre" className="max-w-3xl text-balance text-2xl font-extrabold leading-tight tracking-tight text-foreground-strong sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            Vos prochaines sorties au Sénégal
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Concerts, festivals, soirées et sorties en famille&nbsp;: choisissez votre place, payez avec Wave ou Orange Money et
            entrez avec le billet de votre téléphone.
          </p>
          {/* Lot « Next 16 » : next/form précharge son action à l'affichage ; Next 16 en fait deux requêtes RSC traitées par le
              cache par segments pendant le chargement (run 977). Préchargée à l'envoi seulement, comme les autres liens. */}
          <Form action="/explore" prefetch={false} role="search" className="mt-5 flex max-w-xl gap-2">
            {/* Lot 12e-2 : la recherche trouve aussi les plats quand un service de restauration est ouvert */}
            <label htmlFor="accueil-recherche" className="sr-only">{data?.dishSearch ? 'Rechercher un événement ou un plat' : 'Rechercher un événement'}</label>
            <div className="relative min-w-0 flex-1">
              <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                id="accueil-recherche"
                data-ev-search=""
                name="q"
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                maxLength={120}
                placeholder={data?.dishSearch ? 'Artiste, lieu, plat…' : 'Artiste, lieu…'}
                className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-3 text-base text-foreground-strong placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              />
            </div>
            <button type="submit" className={buttonClasses({ variant: 'primary', size: 'lg', className: 'min-h-12 flex-shrink-0' })}>
              Rechercher
            </button>
          </Form>
        </section>

        {/* Accueil B : portes d'entrée (un service fermé = porte absente) et accès « Ce soir » / « Ce week-end » (Explorer,
            filtre de date posé). Composant serveur, aucun JavaScript ; interrupteurs lus avec la page (cache 60 s) */}
        <HomeDoors
          tablesEnabled={data?.tablesEnabled ?? false}
          hallsEnabled={data?.hallsEnabled ?? false}
          tonight={data?.tonight ?? 0}
          weekend={data?.weekend ?? 0}
          dishCount={data?.dishCount ?? null}
        />

        {/* Accueil A : bande de confiance, juste sous l'accroche et les portes d'entrée. Composant serveur, aucun JavaScript ;
            titres seuls au téléphone (deux colonnes), titre et phrase dès 640 px, une ligne de quatre dès 1 024 px */}
        <section aria-labelledby="confiance-titre">
          <h2 id="confiance-titre" className="sr-only">Acheter en confiance</h2>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
            {TRUST.map((item) => {
              const body = (
                <>
                  {item.icon ? (
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-text sm:h-10 sm:w-10" aria-hidden="true">
                      <item.icon size={18} />
                    </span>
                  ) : (
                    <span className="flex flex-shrink-0 gap-1" aria-hidden="true">
                      <OperatorLogo operator="WAVE" size="sm" className="h-8 w-8 sm:h-10 sm:w-10" />
                      <OperatorLogo operator="ORANGE_MONEY" size="sm" className="h-8 w-8 sm:h-10 sm:w-10" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-foreground-strong">{item.title}</span>
                    <span className="mt-0.5 hidden text-sm leading-snug text-muted-foreground sm:block">{item.text}</span>
                  </span>
                </>
              );
              // Téléphone : icône au-dessus du titre (titres sur une ligne dans une demi-largeur) ; dès 640 px, icône à gauche
              const cell = 'flex h-full flex-col gap-2 bg-card p-3 sm:flex-row sm:items-start sm:gap-3 sm:p-4';
              return (
                <li key={item.key}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      prefetch={false}
                      className={cn(cell, 'ev-press transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring')}
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className={cell}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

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
          {/* 2. En ce moment : rendu par le serveur, affiné sur le téléphone à la bonne minute */}
          {live.length > 0 && (
            <LiveNowSection items={live.map((e) => ({ id: e.id, startsAt: e.startsAt, endsAt: e.endsAt }))} liveAtRender={liveAtRender} labelledBy="en-ce-moment-titre">
              <SectionHead id="en-ce-moment-titre" title="En ce moment" hint="Ces événements ont déjà commencé." />
              <ul data-ev-row="" className={ROW}>
                {live.map((e) => (
                  <LiveNowItem key={e.id} id={e.id} className={ROW_ITEM}>
                    <EventCard {...cardProps(e)} sizes={ROW_SIZES} priority={e.id === firstLiveId} />
                  </LiveNowItem>
                ))}
              </ul>
            </LiveNowSection>
          )}

          {/* 3. À la une */}
          {data.featured.events.length > 0 ? (
            <section aria-labelledby="une-titre" className="space-y-4">
              <SectionHead
                id="une-titre"
                title={FEATURED_HEAD[data.featured.source].title}
                hint={FEATURED_HEAD[data.featured.source].hint}
                href="/explore"
                linkLabel="Tout voir"
              />
              <FeaturedRow events={data.featured.events} priorityFirst={featuredPriority} />
            </section>
          ) : (
            <section aria-labelledby="une-titre" className="space-y-4">
              <SectionHead id="une-titre" title="À l’affiche" />
              <EmptyState illustrated
                icon={<Ticket size={28} />}
                title="Aucun événement à l’affiche pour le moment"
                description="Les prochains événements apparaîtront ici dès leur publication."
                className="my-0"
              />
            </section>
          )}

          {/* 3 bis. Lot 12e-2 : plats du jour d'aujourd'hui (heure de Dakar), encore disponibles, d'établissements publiés et
              ouverts ; seulement si le service des commandes ou des tables est ouvert ET s'il y a au moins un plat. Lus avec
              la page (une requête, même cache de 60 s) ; plats de la ville du client d'abord sur le téléphone */}
          {data.dishes.length > 0 && (
            <section aria-labelledby="plats-titre" className="ev-offscreen space-y-4">
              <SectionHead
                id="plats-titre"
                title="Plats du jour"
                hint="Cuisinés aujourd’hui, tant qu’il en reste."
                href={data.tablesEnabled ? DISHES_FILTER_HREF : undefined}
                linkLabel={data.tablesEnabled ? 'Tout voir' : undefined}
              />
              <DailyDishRow id="accueil-plats" dishes={data.dishes} />
            </section>
          )}

          {/* 4. Cette semaine */}
          {data.sections.week.total > 0 && (
            <section aria-labelledby="semaine-titre" className="ev-offscreen space-y-4">
              <SectionHead
                id="semaine-titre"
                title="Cette semaine"
                hint="Aujourd’hui et les six prochains jours."
                href={exploreHref({ quand: 'semaine' })}
                linkLabel={`Tout voir (${data.sections.week.total})`}
              />
              <CardRow events={data.sections.week.events} />
            </section>
          )}

          {/* 5. Gratuits */}
          {data.sections.free.total > 0 && (
            <section aria-labelledby="gratuits-titre" className="ev-offscreen space-y-4">
              <SectionHead
                id="gratuits-titre"
                title="Gratuits"
                hint="Des événements avec une entrée gratuite."
                href={exploreHref({ gratuit: true })}
                linkLabel={`Tout voir (${data.sections.free.total})`}
              />
              <CardRow events={data.sections.free.events} />
            </section>
          )}

          {/* 6. Par catégorie */}
          {data.sections.byCategory.length > 0 && (
            <section aria-labelledby="categories-titre" className="ev-offscreen space-y-6">
              <div className="space-y-3">
                <h2 id="categories-titre" className="text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">Par catégorie</h2>
                <ul className="flex flex-wrap gap-2">
                  {data.sections.byCategory.map((c) => (
                    <li key={c.id}>
                      <Link href={exploreHref({ categorie: c.id })} prefetch={false} className={CHIP}>
                        {c.label}
                        <span className="ml-1.5 tabular-nums text-muted-foreground">{c.total}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {data.sections.byCategory.map((c) => (
                <div key={c.id} className="space-y-3">
                  <div className="flex items-end justify-between gap-3">
                    <h3 className="text-lg font-bold text-foreground-strong">{c.label}</h3>
                    <Link
                      href={exploreHref({ categorie: c.id })}
                      prefetch={false}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-primary-text hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={`Tout voir : ${c.label}`}
                    >
                      Tout voir
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                  <CardRow events={c.events} />
                </div>
              ))}
            </section>
          )}
        </>
      )}

      {/* 7. Près de chez vous : îlot client (ville du profil ou de l'appareil, jamais dans le HTML en cache) */}
      <HomeNearby cities={data?.cities ?? []} />

      {/* 8. Comment ça marche : trois étapes numérotées, en ligne dès 640 px (Accueil A : plus d'encadrés égaux) */}
      <section aria-labelledby="fonctionnement-titre" className="ev-offscreen space-y-5">
        <h2 id="fonctionnement-titre" className="text-xl font-bold tracking-tight text-foreground-strong sm:text-2xl">Comment ça marche</h2>
        <ol className="grid gap-5 sm:grid-cols-3 sm:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex items-start gap-4 sm:flex-col sm:gap-3">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold tabular-nums text-primary-foreground" aria-hidden="true">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-base font-semibold text-foreground-strong">
                  <span className="sr-only">Étape {i + 1} : </span>{step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <LinkButton href="/explore" variant="secondary" rightIcon={<ArrowRight size={16} />}>
          Explorer les sorties
        </LinkButton>
      </section>

      {/* 9. Parrainage : taux réels de referral_config, bloc absent sans ligne active */}
      {data?.referral && (
        <section aria-labelledby="parrainage-titre" className="ev-offscreen flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
              <Gift size={20} />
            </span>
            <div className="min-w-0 space-y-1.5">
              <h2 id="parrainage-titre" className="text-xl font-bold tracking-tight text-foreground-strong">Invitez vos proches</h2>
              {/* Accueil A : la commission est un pourcentage de ce que gagne Event Village sur chaque paiement en ligne du
                  filleul (calculate_referral_commissions), pas du prix payé : la phrase le dit */}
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
          <LinkButton href="/wallet" variant="secondary" rightIcon={<ArrowRight size={16} />} className="flex-shrink-0">
            Obtenir mon lien
          </LinkButton>
        </section>
      )}

      {/* 10. Organisateurs et salles : le seul grand bouton en dégradé de la page */}
      <section aria-labelledby="organisateurs-titre" className={cn('ev-offscreen grid gap-5', data?.hallsEnabled && 'lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]')}>
        <div className="rounded-xl bg-muted p-6 sm:p-10">
          <p className="text-sm font-semibold text-primary-text">Organisateurs</p>
          <h2 id="organisateurs-titre" className="mt-2 max-w-2xl text-2xl font-bold leading-tight tracking-tight text-foreground-strong sm:text-3xl">
            Vous organisez des événements&nbsp;? Vendez vos billets avec Event Village.
          </h2>
          <ul className="mt-5 space-y-3">
            {ORGANIZER_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-foreground">
                <BadgeCheck size={20} className="mt-0.5 flex-shrink-0 text-success-text" aria-hidden="true" />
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

        {data?.hallsEnabled && (
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 sm:p-8">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                <Building2 size={20} />
              </span>
              <h2 className="mt-4 text-xl font-bold tracking-tight text-foreground-strong">Une salle pour votre fête&nbsp;?</h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                Mariages, baptêmes, anniversaires, séminaires&nbsp;: comparez les salles et réservez en ligne.
              </p>
            </div>
            <LinkButton href="/halls" variant="secondary" rightIcon={<ArrowRight size={16} />}>
              Voir les salles
            </LinkButton>
          </div>
        )}
      </section>

      </div>
    </>
  );
}
