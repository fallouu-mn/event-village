'use client';

import React, { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Building2, Clock, Search, Store, Utensils, X, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { CardImage } from '@/components/ui/CardImage';
import { IconButton } from '@/components/ui/IconButton';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/components/ui/cn';
import { addRecentSearch, clearRecentSearches, readRecentSearches, removeRecentSearch } from '@/lib/device/device-prefs';
import { exploreHref } from '@/lib/events/catalog-filters';
import type { CategoryOption } from '@/lib/events/event-categories';
import { INSTANT_SEARCH_MIN, type InstantGroupedResult, type InstantResult, type InstantSearchResponse } from '@/lib/events/instant-search';
import { ListMotion } from '@/components/ui/ListMotion';

/** Attente après la dernière frappe avant de demander les résultats au serveur. */
const DEBOUNCE_MS = 250;

type State =
  | { kind: 'idle' }
  | { kind: 'loading'; q: string }
  | { kind: 'ready'; data: InstantSearchResponse }
  | { kind: 'error'; q: string };

/**
 * Design 1d (point 9) — recherche instantanée : résultats pendant la saisie, calculés par le serveur
 * (GET /api/events/search : catalogue public en cache, 8 événements au plus), après 250 ms sans frappe ; une réponse
 * dépassée est abandonnée (AbortController). Recherches récentes gardées sur l'appareil (6 au plus), « Effacer »
 * les retire toutes, la croix retire une ligne. « Entrée » ou « Voir tous les résultats dans Explorer » ouvre
 * Explorer avec la recherche. Sur téléphone, la fenêtre monte du bas ; le nombre de résultats est annoncé une fois
 * la réponse arrivée (jamais à chaque frappe).
 *
 * Lot design 2c (nouvelle direction, décision 7 tous appareils) — UN seul moteur, deux présentations :
 * téléphone et tablette (< lg), plein écran sans barre de titre (Modal `bare`) : retour à gauche (ferme, focus
 * rendu à la loupe par la modale), champ en haut, bouton effacer dans le champ, liste qui défile ; avant de taper,
 * recherches récentes supprimables une par une et catégories en puces ; en tapant, résultats groupés Événements,
 * Salles, Restaurants, Organisateurs (la route pose les groupes selon les services ouverts) et, en bas, « Voir
 * tous les résultats dans Explorer ». Ordinateur (≥ lg) : liste déroulante ancrée sous le champ de l'en-tête
 * (hauteur bornée), mêmes résultats. Flèches haut/bas : résultat suivant/précédent ; Échap et retour ferment.
 *
 * Lot « Catégories » : les catégories en puces sont lues à l'ouverture (GET /api/events/categories : visibles, avec au moins un
 * événement à venir) ; places réservées pendant la lecture, partie absente s'il n'y en a aucune ou en cas de panne.
 */
export function InstantSearch({ initialQuery = '', onClose }: { initialQuery?: string; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [recent, setRecent] = useState<string[]>([]);
  const [attempt, setAttempt] = useState(0);
  /** null : pas encore lues. */
  const [categories, setCategories] = useState<CategoryOption[] | null>(null);
  const cache = useRef(new Map<string, InstantSearchResponse>());

  useEffect(() => setRecent(readRecentSearches()), []);

  useEffect(() => {
    // Petite lecture, jamais annulée : la recherche fermée avant la réponse l'ignore
    let closed = false;
    fetch('/api/events/categories', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) throw new Error(`réponse ${res.status}`);
        const body = (await res.json()) as { categories: CategoryOption[] };
        if (!closed) setCategories(body.categories);
      })
      .catch((err: unknown) => {
        if (closed) return;
        console.warn('[recherche] catégories indisponibles :', err instanceof Error ? err.message : String(err));
        setCategories([]);
      });
    return () => { closed = true; };
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (q.length < INSTANT_SEARCH_MIN) {
      setState({ kind: 'idle' });
      return undefined;
    }
    const known = cache.current.get(q.toLowerCase());
    if (known) {
      setState({ kind: 'ready', data: known });
      return undefined;
    }
    setState({ kind: 'loading', q });
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/events/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`réponse ${res.status}`);
        const data = (await res.json()) as InstantSearchResponse;
        cache.current.set(q.toLowerCase(), data);
        setState({ kind: 'ready', data });
      } catch (err) {
        if (controller.signal.aborted) return;
        console.warn('[recherche] résultats indisponibles :', err instanceof Error ? err.message : String(err));
        setState({ kind: 'error', q });
      }
    }, DEBOUNCE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, attempt]);

  const remember = (q: string): void => {
    if (q.trim().length >= INSTANT_SEARCH_MIN) setRecent(addRecentSearch(q));
  };

  const seeAll = (q: string): void => {
    remember(q);
    onClose();
    router.push(exploreHref({ q: q.trim() }));
  };

  const results: InstantResult[] = state.kind === 'ready' ? state.data.results : [];
  const total = state.kind === 'ready' ? state.data.total : 0;
  const salles: InstantGroupedResult[] = state.kind === 'ready' ? state.data.salles ?? [] : [];
  const restaurants: InstantGroupedResult[] = state.kind === 'ready' ? state.data.restaurants ?? [] : [];
  const organisateurs: InstantGroupedResult[] = state.kind === 'ready' ? state.data.organisateurs ?? [] : [];
  const trimmed = query.trim();
  const announcement = state.kind === 'ready'
    ? total === 0 ? 'Aucun événement trouvé.' : total === 1 ? '1 événement trouvé.' : `${total} événements trouvés.`
    : state.kind === 'error' ? 'La recherche est momentanément indisponible.' : '';

  // Flèches haut/bas dans les résultats : résultat suivant/précédent (les liens restent aussi à la tabulation).
  const onResultsKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[data-instant-result]'));
    if (links.length === 0) return;
    e.preventDefault();
    const i = links.indexOf(document.activeElement as HTMLElement);
    const next = e.key === 'ArrowDown'
      ? links[Math.min(i + 1, links.length - 1)]
      : links[Math.max(i - 1, 0)];
    next?.focus();
  };

  const groupSection = (label: string, items: InstantGroupedResult[], Icon: LucideIcon) => items.length === 0 ? null : (
    <section key={label} aria-label={label} className="space-y-1">
      <h3 className="px-2 text-sm font-semibold text-muted-foreground">{label}</h3>
      <ul className="space-y-1">
        {items.map((r) => (
          <li key={`${label}-${r.id}`}>
            <Link
              href={r.href}
              prefetch={false}
              data-instant-result=""
              onClick={() => { remember(trimmed); onClose(); }}
              className="flex min-h-11 items-center gap-3 rounded-xl p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-text" aria-hidden="true">
                <Icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block break-words text-base font-semibold text-foreground-strong">{r.title}</span>
                {r.detail && <span className="block break-words text-sm text-muted-foreground">{r.detail}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <Modal isOpen onClose={onClose} title="Rechercher un événement" maxWidth="2xl" initialFocusRef={inputRef as React.RefObject<HTMLElement>} bare dropdownOnDesktop>
      <div className="flex items-center gap-1 [padding-top:max(0px,env(safe-area-inset-top))]">
        <IconButton aria-label="Retour" onClick={onClose} className="flex-shrink-0 lg:hidden">
          <ArrowLeft size={20} />
        </IconButton>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (trimmed.length > 0) seeAll(trimmed);
          }}
          className="relative min-w-0 flex-1"
        >
          <label htmlFor="recherche-instantanee" className="sr-only">Rechercher un événement</label>
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            id="recherche-instantanee"
            type="search"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            maxLength={60}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Artiste, lieu, organisateur…"
            aria-describedby="recherche-instantanee-etat"
            className="h-12 w-full rounded-xl border border-input bg-card pl-11 pr-12 text-base text-foreground-strong placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          {query.length > 0 && (
            <IconButton aria-label="Effacer la recherche" onClick={() => { setQuery(''); inputRef.current?.focus(); }} className="absolute right-1 top-1/2 -translate-y-1/2">
              <X size={18} />
            </IconButton>
          )}
        </form>
      </div>

      <p id="recherche-instantanee-etat" role="status" className="sr-only">{announcement}</p>

      <div className="mt-4 min-h-40">
        {trimmed.length < INSTANT_SEARCH_MIN ? (
          <div className="space-y-5">
            {recent.length > 0 ? (
              <section aria-labelledby="recherches-recentes-titre" className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="recherches-recentes-titre" className="text-sm font-semibold text-muted-foreground">Recherches récentes</h3>
                  <Button variant="ghost" size="sm" onClick={() => { clearRecentSearches(); setRecent([]); }}>
                    Effacer
                  </Button>
                </div>
                <ListMotion className="space-y-1">
                  {recent.map((r) => (
                    <li key={r} className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setQuery(r)}
                        className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl px-3 text-left text-base text-foreground-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Clock size={16} className="flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="min-w-0 break-words">{r}</span>
                      </button>
                      <IconButton aria-label={`Retirer « ${r} » des recherches récentes`} onClick={() => setRecent(removeRecentSearch(r))} className="flex-shrink-0">
                        <X size={16} />
                      </IconButton>
                    </li>
                  ))}
                </ListMotion>
              </section>
            ) : (
              <p className="text-center text-sm text-muted-foreground">Tapez au moins deux lettres : un artiste, un lieu, une ville…</p>
            )}
            {(categories === null || categories.length > 0) && <section aria-labelledby="recherche-categories-titre" aria-busy={categories === null || undefined} className="space-y-2">
              <h3 id="recherche-categories-titre" className="text-sm font-semibold text-muted-foreground">Catégories</h3>
              <div className="flex flex-wrap gap-2">
                {categories === null && ['w-28', 'w-40', 'w-32'].map((w) => <Skeleton key={w} className={cn('h-11 rounded-full', w)} />)}
                {categories?.map((c) => (
                  <Link
                    key={c.id}
                    href={exploreHref({ categorie: c.id })}
                    prefetch={false}
                    onClick={() => onClose()}
                    className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </section>}
          </div>
        ) : state.kind === 'error' ? (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <p className="text-sm text-muted-foreground">La recherche est momentanément indisponible. Vérifiez votre connexion, puis réessayez.</p>
            <Button variant="secondary" size="sm" onClick={() => setAttempt((n) => n + 1)}>Réessayer</Button>
          </div>
        ) : state.kind === 'loading' ? (
          // Même forme que les résultats : petite affiche, titre, date
          <div aria-hidden="true" className="space-y-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-2">
                <Skeleton className="aspect-[4/5] w-12 flex-shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4 rounded-md" />
                  <Skeleton className="h-4 w-1/2 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : state.kind === 'ready' && results.length === 0 && salles.length === 0 && restaurants.length === 0 && organisateurs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- symbole SVG local, servi tel quel */}
            <img src="/branding/bras-leves-symbole.svg" alt="" width={66} height={60} className="h-14 w-auto" />
            <p className="text-base font-semibold text-foreground-strong">Aucun événement ne correspond à « {trimmed} ».</p>
            <Button variant="secondary" size="sm" onClick={() => seeAll('')}>Voir tous les événements</Button>
          </div>
        ) : (
          <div onKeyDown={onResultsKeyDown} className="ev-arrive space-y-4">
            {results.length > 0 && (
              <section aria-label="Événements" className="space-y-1">
                <h3 className="px-2 text-sm font-semibold text-muted-foreground">Événements</h3>
                <ul className="space-y-1" aria-label="Résultats">
                  {results.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={`/events/${r.id}`}
                        prefetch={false}
                        data-instant-result=""
                        onClick={() => { remember(trimmed); onClose(); }}
                        className="flex min-h-11 items-center gap-3 rounded-xl p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span
                          style={{ '--poster': r.posterColor } as CSSProperties}
                          className="ev-poster-card relative block aspect-[4/5] w-12 flex-shrink-0 overflow-hidden rounded-lg"
                          aria-hidden="true"
                        >
                          {r.imageUrl && (
                            // Design 2c (D10) : vignette servie à 48 px (l'affiche entière n'est plus chargée), entière sur sa couleur
                            <CardImage as="span" src={r.imageUrl} alt="" sizes="48px" aspectClass="" className="absolute inset-0 bg-transparent" imgClassName="object-contain" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block break-words text-base font-semibold text-foreground-strong">{r.title}</span>
                          <span className="block break-words text-sm text-muted-foreground">{[r.when, r.place].filter(Boolean).join(' · ')}</span>
                        </span>
                        <span className="hidden flex-shrink-0 rounded-full bg-brand-vif px-2.5 py-1 text-sm font-bold text-brand-vif-foreground sm:inline">{r.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {groupSection('Salles', salles, Building2)}
            {groupSection('Restaurants', restaurants, Utensils)}
            {groupSection('Organisateurs', organisateurs, Store)}
            {state.kind === 'ready' && total > 0 && (
              <Button variant="secondary" fullWidth onClick={() => seeAll(trimmed)} rightIcon={<ArrowRight size={16} />}>
                Voir tous les résultats dans Explorer
              </Button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
