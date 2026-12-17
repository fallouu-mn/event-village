import type { Metadata } from 'next';
import { ExploreView } from './ExploreView';
import { cachedCatalogEvents } from '@/lib/events/catalog-cache.server';
import { catalogCities, type CatalogEventDto } from '@/lib/events/catalog.server';
import { applyCatalogFilters, paginate, parseCatalogParams, withKnownCategory } from '@/lib/events/catalog-filters';
import { browsableCategories, type EventCategory } from '@/lib/events/event-categories';
import { cachedEventCategories } from '@/lib/events/event-categories.server';
import { parseExploreMode } from '@/lib/events/explore-view';
import { DishMatches } from '@/components/dishes/DishMatches';
import { cachedDishSearch } from '@/lib/orders/daily-dishes.server';
import { DISH_QUERY_MIN, dishMatches, type DishMatch } from '@/lib/orders/daily-dishes';
import { foldText } from '@/lib/text/fold';

/**
 * Catalogue public, Explorer (lot 5, tâches 5.3 et 5.13 ; contrats E, O3, O5 ; design 1b, points 1 et 5).
 *  - Page préparée par le serveur : filtres lus dans l'adresse (`?q=&quand=aujourdhui|soir|weekend|semaine&categorie=&gratuit=1
 *    &ville=&tri=prix&page=`), catalogue lu sous cache de 60 s (lib/events/catalog-cache.server.ts, le même pour tous),
 *    filtré et découpé ici par les fonctions pures de lib/events/catalog-filters.ts (mêmes règles que GET /api/events).
 *    Aucune donnée personnelle : la session n'est pas lue.
 *  - L'écran (ExploreView, îlot client) applique un filtre aussitôt choisi pendant que le serveur répond, puis affiche
 *    la réponse du serveur ; temps réel sur le résumé public public_event_state (relecture par GET /api/events, sans cache).
 *  - Pagination : « Voir plus » (lien vers la page suivante, utilisable sans JavaScript) ajoute 12 cartes.
 *  - Lot Carte B : vue Liste, Carte ou Calendrier gardée dans l'adresse (`?vue=carte|calendrier`) ; la carte et le calendrier
 *    sont chargés par l'écran à l'ouverture de leur vue (rien au premier chargement), la liste reste préparée ici.
 *  - Lot 12e-2 : une recherche d'au moins 3 lettres trouve aussi les restaurants qui proposent ce plat ou ce produit
 *    (« yassa », « thieb » pour « Thiéboudienne ») : bloc rendu ici, par le serveur (aucun JavaScript de plus), au-dessus
 *    des événements ; seulement si le service des commandes ou des tables est ouvert. Une panne n'empêche pas les événements.
 *  - Lot « Catégories » : puces lues dans la table (visibles, avec au moins un événement à venir) ; une catégorie inconnue ou
 *    masquée dans l'adresse est ignorée. Table illisible : la liste reste entière, sans puces de catégories.
 */
export const metadata: Metadata = {
  title: 'Explorer les événements — Event Village',
  description: 'Concerts, festivals, soirées et rencontres à venir au Sénégal : filtrez par date, catégorie, ville ou gratuité.',
};

type SearchParams = Record<string, string | string[] | undefined>;

export default async function ExplorePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  let filters = parseCatalogParams(params);
  const mode = parseExploreMode(params);
  let catalog: CatalogEventDto[] | null = null;
  try {
    catalog = await cachedCatalogEvents();
  } catch (err) {
    console.error('[explorer] catalogue indisponible :', err instanceof Error ? err.message : String(err));
  }
  let categories: EventCategory[] = [];
  try {
    categories = await cachedEventCategories();
    filters = withKnownCategory(filters, categories);
  } catch (err) {
    console.error('[explorer] catégories indisponibles :', err instanceof Error ? err.message : String(err));
  }
  const results = catalog ? applyCatalogFilters(catalog, filters, new Date()) : [];
  const { shown, total, hasMore, page } = paginate(results, filters.page);
  let dishes: DishMatch[] = [];
  if (foldText(filters.q).length >= DISH_QUERY_MIN) {
    try {
      const search = await cachedDishSearch();
      dishes = dishMatches(search.index, filters.q, search.services);
    } catch (err) {
      console.error('[explorer] recherche des plats indisponible :', err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <ExploreView
      filters={{ ...filters, page }}
      events={shown}
      total={total}
      hasMore={hasMore}
      cities={catalog ? catalogCities(catalog) : []}
      categories={browsableCategories(categories, catalog ?? [], Date.now(), filters.categorie)}
      failed={catalog === null}
      mode={mode}
      dishResults={dishes.length > 0 ? <DishMatches matches={dishes} query={filters.q} /> : null}
    />
  );
}
