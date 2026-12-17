'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, useTransition } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CalendarDays, List, Map as MapIcon, RefreshCw, RotateCcw, Search, SlidersHorizontal, Store } from 'lucide-react';
import { EventCard, cityLabel } from '@/components/events/EventCard';
import { CardTransitions } from '@/components/events/CardLink';
import { CardLiveBadges } from '@/components/events/CardLiveBadge';
import { CardFavoritesLazy as CardFavorites } from '@/components/events/CardFavoritesLazy';
import { Button } from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select, TextInput } from '@/components/ui/Field';
import { LinkButton } from '@/components/ui/LinkButton';
import { Modal } from '@/components/ui/Modal';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { IconSwap } from '@/components/ui/IconSwap';
import { useRealtimeRefresh } from '@/hooks/useRealtimeRefresh';
import { addRecentSearch, clearRecentSearches, readRecentSearches } from '@/lib/device/device-prefs';
import { readCatalog, type CatalogFilters } from '@/lib/events/catalog-client';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import {
  applyCatalogFilters,
  catalogSearchParams,
  EXPLORE_PAGE_SIZE,
  exploreHref,
  hasActiveFilters,
  whenRange,
  type CatalogFilterState,
  type CatalogWhen,
} from '@/lib/events/catalog-filters';
import type { CategoryOption } from '@/lib/events/event-categories';
import { exploreModeHref, type ExploreMode } from '@/lib/events/explore-view';
import { foldText } from '@/lib/text/fold';

/**
 * Explorer, partie écran (design 1b, point 5 ; lot 5, contrats E, O3, O5 ; lot 9, A28).
 *  - Filtres en puces (`aria-pressed`) : date (aujourd'hui, ce week-end, cette semaine), gratuit, catégorie ; ville et tri
 *    en listes. Chaque choix est écrit dans l'adresse ; la page serveur répond avec la liste filtrée. En attendant, la
 *    liste affichée est restreinte aussitôt sur le téléphone avec la même règle (lib/events/catalog-filters.ts) : un
 *    filtre ajouté se voit tout de suite ; un filtre retiré attend la réponse du serveur (liste estompée, « Recherche… »).
 *  - Recherche envoyée après 300 ms sans frappe.
 *  - « Voir plus » : page suivante (12 cartes de plus), lien utilisable sans JavaScript ; nombre affiché annoncé.
 *  - Temps réel : résumé public public_event_state ; chaque signal relit GET /api/events (sans cache) avec les filtres
 *    en cours, sans recharger la page. Aucune requête n'est annulée : un compteur de séquence écarte une réponse dépassée.
 *  - Lot Carte B (B2) : onglets Liste / Carte / Calendrier (indicateur orange qui glisse, ViewTabs ci-dessous : mêmes règles
 *    que components/ui/Tabs, sans son module partagé, plus lourd pour le premier chargement), mêmes filtres partagés, choix
 *    gardé dans l'adresse (`?vue=`, lib/events/explore-view.ts). La carte et le calendrier sont chargés à l'ouverture de
 *    leur onglet seulement (next/dynamic, module unique components/explore/lazy.ts) : rien au premier chargement
 *    d'Explorer. Tuiles indisponibles :
 *    retour à la Liste avec un message simple. Les signaux temps réel relisent aussi la carte et le calendrier ouverts (un
 *    événement suspendu ou annulé en disparaît).
 */

/** Place réservée pendant le chargement de la carte ou du calendrier (même hauteur : aucun saut de mise en page). */
function ViewSkeleton({ label }: { label: string }) {
  return (
    <div role="status" className="flex h-[62vh] min-h-[20rem] items-center justify-center rounded-xl border border-border bg-muted text-base text-muted-foreground lg:h-[70vh]">
      {label}
    </div>
  );
}

const ExploreMap = dynamic(() => import('@/components/explore/lazy').then((m) => m.ExploreMap), {
  ssr: false,
  loading: () => <ViewSkeleton label="Chargement de la carte…" />,
});
const ExploreCalendar = dynamic(() => import('@/components/explore/lazy').then((m) => m.ExploreCalendar), {
  ssr: false,
  loading: () => <ViewSkeleton label="Chargement du calendrier…" />,
});

// Rendu côté client seulement : faux au rendu serveur et à l'hydratation, vrai ensuite (même patron que
// components/ui/Modal.tsx). Le champ de recherche d'Explorer est monté sous cette condition : la copie rendue
// par le serveur (segment différé du flux, <div hidden id="S:…"> jusqu'à sa révélation) ne porte alors aucun
// champ, et le rendu de React avant cette révélation ne peut pas en créer un second à côté d'elle.
const noopSubscribe = (): (() => void) => () => {};
function useIsClient(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const SEARCH_DEBOUNCE_MS = 300;

const WHEN_CHIPS: Array<{ value: CatalogWhen; label: string }> = [
  { value: 'aujourdhui', label: 'Aujourd’hui' },
  { value: 'soir', label: 'Ce soir' },
  { value: 'weekend', label: 'Ce week-end' },
  { value: 'semaine', label: 'Cette semaine' },
];

/**
 * Accueil B : état vide chaleureux quand seule une date est choisie (accès « Ce soir » et « Ce week-end » de l'accueil) :
 * on propose la suite logique au lieu d'« Effacer les filtres ».
 */
const WHEN_EMPTY: Record<CatalogWhen, { title: string; description: string; actionLabel: string; next: CatalogWhen | null }> = {
  aujourdhui: { title: 'Rien de prévu aujourd’hui pour l’instant', description: 'De nouvelles sorties sont publiées chaque semaine. Le week-end a peut-être de quoi vous plaire.', actionLabel: 'Voir ce week-end', next: 'weekend' },
  soir: { title: 'Rien de prévu ce soir pour l’instant', description: 'Les sorties de ce soir apparaîtront ici dès leur publication. Le week-end a peut-être de quoi vous plaire.', actionLabel: 'Voir ce week-end', next: 'weekend' },
  weekend: { title: 'Rien de prévu ce week-end pour l’instant', description: 'De nouvelles sorties sont publiées chaque semaine. Découvrez tout le programme à venir.', actionLabel: 'Voir toutes les sorties', next: null },
  semaine: { title: 'Rien de prévu cette semaine pour l’instant', description: 'De nouvelles sorties sont publiées chaque semaine. Découvrez tout le programme à venir.', actionLabel: 'Voir toutes les sorties', next: null },
};

const SORT_OPTIONS = [
  // Lot UX-B : libellé court — « Date la plus proche » était tronqué dans la case sur petit téléphone.
  { value: 'date', label: 'Date' },
  { value: 'prix', label: 'Prix croissant' },
];

/** Clé stable des filtres (adresse sans la page). */
function filtersKey(f: CatalogFilterState): string {
  return catalogSearchParams({ ...f, page: 1 }).toString();
}

/** Filtres pour GET /api/events (mêmes noms que les écrans existants pour la ville et la catégorie). */
function apiFilters(f: CatalogFilterState): CatalogFilters {
  return { q: f.q, city: f.ville ?? undefined, category: f.categorie ?? undefined, quand: f.quand, gratuit: f.gratuit, tri: f.tri };
}

interface LiveList {
  key: string;
  events: CatalogEventDto[];
  total: number;
  cities: string[];
  categories: CategoryOption[] | null;
}

export function ExploreView({ filters, events: serverEvents, total: serverTotal, hasMore: serverHasMore, cities: serverCities, categories: serverCategories, failed, mode: serverMode = 'liste', dishResults = null }: {
  filters: CatalogFilterState;
  events: CatalogEventDto[];
  total: number;
  hasMore: boolean;
  cities: string[];
  /** Lot « Catégories » : puces, dans l'ordre du super-administrateur (catégories visibles qui ont un événement à venir). */
  categories: CategoryOption[];
  failed: boolean;
  mode?: ExploreMode;
  /** Lot 12e-2 : restaurants trouvés par un plat (rendus par le serveur, app/explore/page.tsx), au-dessus des événements. */
  dishResults?: React.ReactNode;
}) {
  const router = useRouter();
  const isClient = useIsClient();
  const [isPending, startTransition] = useTransition();
  const serverKey = filtersKey(filters);
  /** Lot Carte B : vue choisie (aussitôt à l'écran, l'adresse suit). */
  const [mode, setMode] = useState<ExploreMode>(serverMode);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  useEffect(() => setMode(serverMode), [serverMode]);
  // Lot design 2b (D4) : deux feuilles seulement, la rangée de puces reste courte.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [whenOpen, setWhenOpen] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  /** Signaux temps réel reçus : la carte et le calendrier ouverts se relisent. */
  const [liveTick, setLiveTick] = useState(0);

  /** Filtres choisis à l'écran (en avance sur la réponse du serveur), null quand l'écran suit l'adresse. */
  const [draft, setDraft] = useState<CatalogFilterState | null>(null);
  const [query, setQuery] = useState(filters.q);
  /** Design 1d (point 9) : recherches récentes de l'appareil, lues après le chargement (jamais au rendu du serveur). */
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => setRecent(readRecentSearches()), []);
  const rememberQuery = () => {
    if (query.trim().length >= 2) setRecent(addRecentSearch(query));
  };
  const [live, setLive] = useState<LiveList | null>(null);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const loadSeq = useRef(0);
  const filtersRef = useRef(filters);
  filtersRef.current = filters;
  /** Dernier texte envoyé par la recherche : une réponse plus ancienne n'efface pas ce qui est en train d'être tapé. */
  const sentQuery = useRef(filters.q);

  // Réponse du serveur arrivée (nouvelle adresse) : l'écran suit de nouveau l'adresse, sauf si un choix plus récent
  // attend encore sa réponse. Une adresse changée d'ailleurs (retour arrière) remet le champ de recherche à jour.
  useEffect(() => {
    setDraft((current) => (current && filtersKey(current) !== serverKey ? current : null));
    if (filters.q !== sentQuery.current) {
      sentQuery.current = filters.q;
      setQuery(filters.q);
    }
  }, [serverKey, filters.q]);

  const shown = draft ?? filters;

  const navigate = useCallback((next: CatalogFilterState) => {
    sentQuery.current = next.q;
    setDraft(next);
    startTransition(() => {
      router.replace(exploreModeHref(next, modeRef.current), { scroll: false });
    });
  }, [router]);

  /** Nouveau filtre : retour à la première page. */
  const choose = (patch: Partial<CatalogFilterState>) => navigate({ ...shown, ...patch, page: 1 });

  // Recherche : envoyée après le délai de frappe.
  useEffect(() => {
    const next = query.trim();
    if (next === shown.q) return undefined;
    const timer = window.setTimeout(() => navigate({ ...shown, q: next, page: 1 }), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [query, shown, navigate]);

  // Temps réel : relecture par le serveur avec les filtres en cours, la liste reste affichée pendant la lecture.
  const refreshEvents = useCallback(async () => {
    const seq = ++loadSeq.current;
    const current = filtersRef.current;
    const result = await readCatalog('catalogue', apiFilters(current));
    if (seq !== loadSeq.current) return;
    if (!result.ok) {
      setRefreshError(result.message);
      return;
    }
    setRefreshError(null);
    setLive({
      key: filtersKey(current),
      events: result.events.slice(0, current.page * EXPLORE_PAGE_SIZE) as unknown as CatalogEventDto[],
      total: result.total,
      cities: result.cities,
      categories: result.categories,
    });
  }, []);

  const onLiveSignal = useCallback(async () => {
    setLiveTick((t) => t + 1);
    await refreshEvents();
  }, [refreshEvents]);

  useRealtimeRefresh({
    channelKey: 'catalogue-public',
    subscriptions: [{ table: 'public_event_state' }],
    onSignal: onLiveSignal,
  });

  const chooseMode = (m: ExploreMode) => {
    if (m !== 'liste') setMapFailed(false);
    setMode(m);
    modeRef.current = m;
    startTransition(() => {
      router.replace(exploreModeHref(shown, m), { scroll: false });
    });
  };

  // Lot Carte B : filtres écrits en adresse pour la carte et le calendrier (mêmes règles que la liste), plage du week-end
  const mapQuery = useMemo(() => catalogSearchParams({ ...shown, tri: 'date', page: 1 }).toString(), [shown]);
  const weekendRange = whenRange('weekend', new Date());
  const weekend = { from: weekendRange.from.getTime(), to: weekendRange.to.getTime() };

  const onTilesFailed = useCallback(() => {
    setMapFailed(true);
    setMode('liste');
    modeRef.current = 'liste';
    router.replace(exploreModeHref(filtersRef.current, 'liste'), { scroll: false });
  }, [router]);

  const fresh = live && live.key === serverKey ? live : null;
  const events = fresh ? fresh.events : serverEvents;
  const total = fresh ? fresh.total : serverTotal;
  const cities = fresh ? fresh.cities : serverCities;
  const categories = fresh?.categories ?? serverCategories;
  const hasMore = fresh ? fresh.events.length < fresh.total : serverHasMore;

  // Filtre choisi, réponse du serveur pas encore arrivée : la liste est restreinte tout de suite (même règle que le serveur).
  const visible = useMemo(
    () => (draft && filtersKey(draft) !== serverKey ? applyCatalogFilters(events, draft, new Date()) : events),
    [draft, serverKey, events],
  );

  const serverFiltersActive = hasActiveFilters(filters);
  // Accueil B : seule une date est choisie (accès « Ce soir » ou « Ce week-end » de l'accueil)
  const whenEmpty = shown.quand && !shown.q.trim() && !shown.categorie && !shown.gratuit && !shown.ville ? WHEN_EMPTY[shown.quand] : null;
  const filtersActive = hasActiveFilters(shown) || shown.tri !== 'date';
  /** Lot design 2b (D4) : ce que la feuille « Filtres » contient (ville, tri, gratuit) et qui est actif. */
  const sheetFilterCount = (shown.ville ? 1 : 0) + (shown.tri !== 'date' ? 1 : 0) + (shown.gratuit ? 1 : 0);
  const waiting = isPending;

  // Ville choisie sous la forme du catalogue quand une ville a la même forme pliée (« Thiès » et « THIES »).
  const selectedCity = shown.ville ? cities.find((value) => foldText(value) === foldText(shown.ville ?? '')) ?? shown.ville : '';
  const cityOptions = useMemo(() => {
    const values = selectedCity && !cities.includes(selectedCity) ? [...cities, selectedCity] : cities;
    return values
      .map((value) => ({ value, label: cityLabel(value) ?? value }))
      .sort((a, b) => a.label.localeCompare(b.label, 'fr-FR'));
  }, [cities, selectedCity]);

  const resetFilters = () => {
    setQuery('');
    navigate({ ...shown, q: '', quand: null, categorie: null, gratuit: false, ville: null, tri: 'date', page: 1 });
  };

  const countLabel = waiting
    ? 'Recherche…'
    : total === 0
      ? 'Aucun événement'
      : visible.length < total
        ? `${visible.length} sur ${total} événements`
        : total === 1 ? '1 événement' : `${total} événements`;

  const nextHref = exploreHref({ ...filters, page: filters.page + 1 });

  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      <h1 className="sr-only">Explorer les événements</h1>
      <CardTransitions />
      <CardLiveBadges />
      <CardFavorites />
      {/* Lot design 2b (D4, décision de Fallou) : pas de titre ni de phrase d'introduction ; la recherche
          d'abord, les filtres en feuilles, une seule rangée de puces. */}
      <section aria-label="Recherche et filtres" className="space-y-3">
        <div className="flex items-start gap-2">
          <div className="relative min-w-0 flex-1">
            {isClient ? (
              <TextInput
                label="Rechercher un événement"
                hideLabel
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                maxLength={120}
                placeholder="Titre, lieu, organisateur…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') rememberQuery(); }}
                onBlur={rememberQuery}
                className="min-h-12 pl-11"
              />
            ) : (
              // Place du champ avant son montage (même hauteur : aucun saut) ; aucun champ dans la copie du serveur.
              <div aria-hidden="true" className="min-h-12 rounded-xl border border-input bg-card" />
            )}
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="min-h-12 flex-shrink-0"
            onClick={() => setFiltersOpen(true)}
            leftIcon={<SlidersHorizontal size={16} aria-hidden="true" />}
          >
            Filtres
            {sheetFilterCount > 0 && (
              <small className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary-soft px-1.5 text-caption font-bold tabular-nums text-primary-text">
                {sheetFilterCount} actif{sheetFilterCount > 1 ? 's' : ''}
              </small>
            )}
          </Button>
        </div>

        {recent.length > 0 && query.trim() === '' && (
          <div role="group" aria-label="Recherches récentes" className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <span className="flex-shrink-0 text-sm font-semibold text-muted-foreground">Récentes</span>
            {recent.map((r) => (
              <FilterChip key={r} pressed={false} onClick={() => setQuery(r)} className="ev-press">
                {r}
              </FilterChip>
            ))}
            <Button variant="ghost" size="sm" className="flex-shrink-0" onClick={() => { clearRecentSearches(); setRecent([]); }}>
              Effacer
            </Button>
          </div>
        )}

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0">
          {/* Noms de groupes gardés : la mesure du toucher (scripts/e2e/perf-mobile.mjs) les vise. */}
          <div role="group" aria-label="Date et prix" className="flex flex-shrink-0 gap-2">
            <FilterChip pressed={Boolean(shown.quand)} onClick={() => setWhenOpen(true)} className="ev-press">
              <CalendarDays size={16} aria-hidden="true" />
              {shown.quand ? WHEN_CHIPS.find((w) => w.value === shown.quand)?.label ?? 'Quand ?' : 'Quand ?'}
            </FilterChip>
          </div>
          <div role="group" aria-label="Catégorie" className="flex flex-shrink-0 gap-2">
            <FilterChip pressed={!shown.categorie} onClick={() => choose({ categorie: null })} className="ev-press">
              Toutes
            </FilterChip>
            {categories.map((c) => (
              <FilterChip key={c.id} pressed={shown.categorie === c.id} onClick={() => choose({ categorie: shown.categorie === c.id ? null : c.id })} className="ev-press">
                {c.label}
              </FilterChip>
            ))}
          </div>
          {/* Lot 13e (B.5) : recherche des prestataires, gardée dans la rangée. */}
          <Link href="/explore/prestataires" prefetch={false} className="ev-press inline-flex min-h-11 flex-shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Store size={16} aria-hidden="true" />
            Prestataires
          </Link>
        </div>
      </section>

      {mapFailed && mode === 'liste' && (
        <StatusBanner tone="warning" announce="alert" title="La carte ne peut pas s’afficher pour le moment">
          Voici la liste des mêmes événements. Vous pourrez réessayer la carte un peu plus tard.
        </StatusBanner>
      )}

      {mode === 'carte' && (
        // ExploreMap porte déjà sa région nommée « Carte des événements » : pas de second rôle ici.
        <div>
          <ExploreMap filtersQuery={mapQuery} onTilesFailed={onTilesFailed} refreshKey={liveTick} />
        </div>
      )}

      {mode === 'calendrier' && (
        // Adresse historique (?vue=calendrier) : même calendrier que la feuille « Quand ? », gardé pour les liens.
        <div role="region" aria-label="Calendrier des événements">
          <ExploreCalendar filtersQuery={mapQuery} weekend={weekend} refreshKey={liveTick} />
        </div>
      )}

      {mode === 'liste' && refreshError && !failed && (
        <StatusBanner
          tone="warning"
          announce="alert"
          title="La liste n’a pas pu être mise à jour"
          action={(
            <Button variant="secondary" size="sm" onClick={() => void refreshEvents()} leftIcon={<RefreshCw size={16} />}>
              Réessayer
            </Button>
          )}
        >
          {refreshError} Les événements affichés sont ceux du dernier chargement.
        </StatusBanner>
      )}

      {mode === 'liste' && (
        <section role="region" aria-label="Liste des événements" className="space-y-4">
          {dishResults}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="resultats-titre" className="text-base font-semibold text-foreground-strong tabular-nums" aria-live="polite">
              {failed ? 'Liste indisponible' : countLabel}
            </h2>
            {filtersActive && (
              <Button variant="ghost" size="sm" onClick={resetFilters} leftIcon={<RotateCcw size={16} />}>
                Effacer les filtres
              </Button>
            )}
          </div>

          {failed ? (
            <ErrorState
              title="Impossible d’afficher les événements"
              description="Le catalogue n’a pas pu être chargé. Vérifiez votre connexion, puis réessayez."
              onRetry={() => startTransition(() => router.refresh())}
              isRetrying={isPending}
            />
          ) : visible.length > 0 ? (
            <>
              <ul
                className={cn('ev-stagger grid grid-cols-2 gap-3 transition-opacity duration-base sm:grid-cols-3 sm:gap-5 lg:grid-cols-4', waiting && 'opacity-60')}
                aria-busy={waiting || undefined}
              >
                {visible.map((evt, i) => (
                  <li key={evt.id}>
                    <EventCard
                      id={evt.id}
                      title={evt.title}
                      subtitle={evt.subtitle}
                      imageUrl={evt.imageUrl}
                      posterColor={evt.posterColor}
                      size="compact"
                      dateFormatted={evt.dateFormatted}
                      dayNumber={evt.dayNumber}
                      monthShort={evt.monthShort}
                      timeFormatted={evt.timeFormatted}
                      venue={evt.venue}
                      city={evt.city}
                      categoryLabel={evt.categoryLabel}
                      price={evt.price}
                      paidFrom={evt.paidFrom}
                      saleLabel={evt.saleLabel}
                      stock={evt.stock}
                      startsAt={evt.startsAt}
                      endsAt={evt.endsAt}
                      highlight={evt.sponsoredRank === undefined ? null : 'Sponsorisé'}
                      priority={i === 0}
                    />
                  </li>
                ))}
              </ul>
              {hasMore && (
                <div className="flex justify-center pt-2">
                  {/* Pendant la lecture, le bouton reste à sa place et le dit (règle 2) */}
                  <LinkButton
                    href={nextHref}
                    aria-busy={waiting || undefined}
                    className={waiting ? 'pointer-events-none opacity-60' : undefined}
                    variant="secondary"
                    onClick={(e) => {
                      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      startTransition(() => router.replace(nextHref, { scroll: false }));
                    }}
                  >
                    {waiting ? 'Chargement…' : 'Voir plus d’événements'}
                  </LinkButton>
                </div>
              )}
            </>
          ) : waiting ? (
            <div role="status">
              <span className="sr-only">Recherche…</span>
              {/* Même grille que les résultats : aucun saut quand ils arrivent */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[4/5] rounded-2xl bg-muted motion-safe:animate-pulse" />)}
              </div>
            </div>
          ) : events.length === 0 && !serverFiltersActive ? (
            <EmptyState illustrated
              title="Aucun événement à venir pour le moment"
              description="Les prochains événements apparaîtront ici dès leur publication, sans recharger la page."
            />
          ) : whenEmpty ? (
            <EmptyState illustrated
              title={whenEmpty.title}
              description={whenEmpty.description}
              actionLabel={whenEmpty.actionLabel}
              onAction={() => choose({ quand: whenEmpty.next })}
            />
          ) : (
            <EmptyState illustrated
              title="Aucun événement ne correspond à votre recherche"
              description="Modifiez la recherche ou les filtres pour voir plus d’événements."
              actionLabel="Effacer les filtres"
              onAction={resetFilters}
            />
          )}
        </section>
      )}

      {/* Bouton flottant unique : la carte ou la liste, jamais les deux (lot design 2b, D4). */}
      <button
        type="button"
        onClick={() => chooseMode(mode === 'liste' ? 'carte' : 'liste')}
        aria-pressed={mode === 'carte'}
        className="ev-press fixed bottom-24 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground-strong px-4 text-sm font-semibold text-background shadow-lg transition-transform duration-fast hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:bottom-8"
      >
        <IconSwap on={mode === 'carte'} off={<MapIcon size={18} />} onIcon={<List size={18} />} />
        {mode === 'carte' ? 'Liste' : 'Carte'}
      </button>

      {/* Feuille « Filtres » : ville, tri et gratuit, avec le compte des filtres actifs sur le bouton. */}
      <Modal
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Filtres"
        subtitle="Affinez la liste sans quitter l’écran."
        sheetOnMobile
        maxWidth="md"
        footer={(
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
            <Button variant="ghost" onClick={() => { resetFilters(); setFiltersOpen(false); }} leftIcon={<RotateCcw size={16} />}>
              Tout effacer
            </Button>
            <Button onClick={() => setFiltersOpen(false)}>Voir les résultats</Button>
          </div>
        )}
      >
        <div className="space-y-4">
          <Select
            label="Ville"
            value={selectedCity}
            onChange={(e) => choose({ ville: e.target.value || null })}
            options={[{ value: '', label: 'Toutes les villes' }, ...cityOptions]}
          />
          <Select
            label="Trier par"
            value={shown.tri}
            onChange={(e) => choose({ tri: e.target.value === 'prix' ? 'prix' : 'date' })}
            options={SORT_OPTIONS}
          />
          <FilterChip pressed={shown.gratuit} onClick={() => choose({ gratuit: !shown.gratuit })} className="ev-press">
            Gratuit seulement
          </FilterChip>
        </div>
      </Modal>

      {/* Feuille « Quand ? » : les raccourcis de date et le calendrier complet (chargé à l'ouverture seulement). */}
      <Modal
        isOpen={whenOpen}
        onClose={() => setWhenOpen(false)}
        title="Quand ?"
        subtitle="Un jour précis dans le calendrier, ou un raccourci."
        sheetOnMobile
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <FilterChip pressed={!shown.quand} onClick={() => { choose({ quand: null }); setWhenOpen(false); }} className="ev-press">
              Toutes les dates
            </FilterChip>
            {WHEN_CHIPS.map((w) => (
              <FilterChip
                key={w.value}
                pressed={shown.quand === w.value}
                onClick={() => { choose({ quand: shown.quand === w.value ? null : w.value }); setWhenOpen(false); }}
                className="ev-press"
              >
                {w.label}
              </FilterChip>
            ))}
          </div>
          <ExploreCalendar filtersQuery={mapQuery} weekend={weekend} refreshKey={liveTick} />
        </div>
      </Modal>
    </div>
  );
}
