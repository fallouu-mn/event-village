import '@/app/_accueil/accueil.css';
import React, { Suspense } from 'react';
import { Ticket } from 'lucide-react';
import { BrandBanner } from '@/app/_accueil/BrandBanner';
import { CategoryRow } from '@/app/_accueil/CategoryRow';
import { FeaturedList } from '@/app/_accueil/FeaturedList';
import { HomeBanner } from '@/app/_accueil/HomeBanner';
import { HomeDoors } from '@/app/_accueil/HomeDoors';
import { HomeInvites } from '@/app/_accueil/HomeInvites';
import { HomeLive } from '@/app/_accueil/HomeLive';
import { MapTeaser } from '@/app/_accueil/MapTeaser';
import { WeekList } from '@/app/_accueil/WeekList';
import { loadHomeData, type HomeData } from '@/app/_accueil/data.server';
import { CardTransitions } from '@/components/events/CardLink';
import { CardLiveBadges } from '@/components/events/CardLiveBadge';
import { AccessNotice } from '@/components/layout/AccessNotice';
import { EmptyState } from '@/components/ui/EmptyState';
import type { BannerSlide } from '@/lib/events/home-banner';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { heroSponsored, listSponsored } from '@/lib/events/sponsored-split';

/**
 * Accueil public — version 3, maquettes validées par Fallou le 16/12 (docs/design/maquettes/accueil-telephone.dc.html,
 * accueil-ordinateur.dc.html, categories-options.dc.html option 3) et règles de mouvement (design-system/event-village/MASTER.md).
 * Tout ce qui n'est pas dans ces maquettes n'a pas sa place ici.
 *
 * Préparé par le serveur et régénéré au plus toutes les 60 s (`revalidate`, lectures sous unstable_cache) : aucune donnée
 * personnelle dans ce HTML partagé. Parties vivantes en îlots client chargés après : message d'accès refusé (lit l'adresse),
 * badges « Ce soir » et « Demain » (à l'heure du téléphone), relecture en temps réel, rotation d'« À la une ».
 *
 * Ordre : À la une (5 premières mises en avant payées ; aucune : bandeau de marque) ; Aussi à la une (les suivantes, sans
 * doublon : lib/events/sponsored-split.ts) ; Catégories en ronds ; carte-aperçu et « Tout explorer » ; Cette semaine ; Réserver
 * (services ouverts seulement) ; Vous organisez et Parrainez ; pied de page commun (app/layout.tsx).
 * Aucun chiffre ni promesse inventés : prix, badges et nombres viennent du catalogue.
 */
export const revalidate = 60;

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
  // Pas de doublon (décision de Fallou) : « À la une » garde les 5 premières mises en avant, « Aussi à la une » les suivantes.
  const heroSlides: BannerSlide<CatalogEventDto>[] = heroSponsored(sponsored).map((event) => ({ event, source: 'prioritaire' }));
  // Une porte fermée n'est pas annoncée : le texte de « Tout explorer » suit les services ouverts
  const services = [...(data?.hallsEnabled ? ['salles'] : []), ...(data?.tablesEnabled ? ['tables'] : [])];
  const allLabel = services.length === 2 ? 'Toutes les sorties, salles et tables' : services.length === 1 ? `Toutes les sorties et ${services[0]}` : 'Toutes les sorties';

  return (
    <>
      {/* Îlots sans rendu visible, HORS du conteneur de la page (Accueil B, cause du saut de mise en page de 0,052) :
          AccessNotice lit l'adresse, donc sur cette page statique Next écrit à sa place un <template> (rendu laissé au
          navigateur) ; dans le conteneur, il prenait une marge que l'hydratation retirait, et toute la page remontait. */}
      <Suspense fallback={null}>
        <AccessNotice className="mb-6" />
        {/* Un seul îlot pour les transitions des cartes, un seul pour leurs badges « Ce soir », « Demain » */}
        <CardTransitions />
        <CardLiveBadges />
        {/* Temps réel de l'accueil (contrat O5) : relit la page sur un signal public_event_state, sans indicateur à l'écran */}
        <HomeLive />
      </Suspense>

      {/* Titre de page masqué, hors du conteneur comme les îlots ci-dessus */}
      <h1 id="accueil-titre" className="sr-only">Accueil</h1>

      <div className="ev-accueil">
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
            {heroSlides.length > 0 ? <HomeBanner slides={heroSlides} details={data.heroDetails} /> : <BrandBanner />}
            <FeaturedList events={listSponsored(sponsored)} />
            <CategoryRow categories={data.sections.byCategory} />
          </>
        )}
        <MapTeaser allLabel={allLabel} />
        <WeekList week={data?.week ?? null} />
        <HomeDoors tablesEnabled={data?.tablesEnabled ?? false} hallsEnabled={data?.hallsEnabled ?? false} dishCount={data?.dishCount ?? null} />
        <HomeInvites referral={Boolean(data?.referral)} />
      </div>
    </>
  );
}
