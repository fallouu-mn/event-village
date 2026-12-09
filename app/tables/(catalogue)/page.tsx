import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, SearchX, UtensilsCrossed } from 'lucide-react';
import { DailyDishRow } from '@/components/dishes/DailyDishRow';
import { getFeatureFlags } from '@/lib/features/flags';
import { cachedDailyDishes } from '@/lib/orders/daily-dishes.server';
import { dishesWithHref, venueHrefFor, type DailyDish, type DishServices } from '@/lib/orders/daily-dishes';
import { foldText } from '@/lib/text/fold';
import { EmptyState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { RetryError } from '@/components/halls/client/RetryError';
import { VenueResults } from '@/components/tables/client/VenueResults';
import { VenueSearch } from '@/components/tables/client/VenueSearch';
import { relativeDay } from '@/components/tables/client/format';
import { DEFAULT_GUESTS, filtersQuery, readFilters, type VenueFilters } from '@/components/tables/client/search-filters';
import { TableRefusal, searchVenues, type VenueCard } from '@/lib/tables/queries';
import { dakarToday } from '@/lib/tables/views';

/**
 * Lot 11b (écrans du client) : recherche des établissements (restaurants, bars, espaces). Rendue par le serveur
 * (searchVenues de lib/tables/queries, même lecture que GET /api/tables) : ville (parmi celles des établissements
 * proposés), nom ou quartier, genre, jour (aujourd'hui par défaut), heure au quart d'heure, nombre de personnes (2 par
 * défaut), « Seulement les tables libres ». Les filtres sont dans l'adresse : partageable, retour arrière. Résultats en
 * cartes avec les créneaux du jour en pastilles ; « Voir plus » charge la suite dans le navigateur (offset). Filtre
 * refusé : message de la base en français ; panne : « Réessayer ». Service fermé : 404 par la garde du groupe.
 *
 * Lot 12e-2 : filtre « Plats du jour » (`?plats=1`, porte « Restaurants » de l'accueil quand elle porte sa pastille) : la
 * rangée des plats d'aujourd'hui en tête, puis les restaurants qui les servent (même lecture que l'accueil, gardée 60 s ;
 * ville et nom ou quartier appliqués ; jour, heure et personnes sans objet : un plat du jour se sert aujourd'hui).
 */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Réserver une table — Event Village',
    description: 'Trouvez une table libre au restaurant, au bar ou dans un espace, choisissez votre heure et réservez en ligne.',
};

type SearchOutcome =
    | { kind: 'ok'; total: number; venues: VenueCard[]; cities: string[]; date: string | null; time: string | null; guests: number }
    | { kind: 'refused'; message: string }
    | { kind: 'error' };

async function runSearch(f: VenueFilters, today: string): Promise<SearchOutcome> {
    try {
        const r = await searchVenues({
            q: f.q || null,
            city: f.city || null,
            kind: f.kind || null,
            date: f.date || today,
            time: f.time || null,
            guests: f.guests ? Number(f.guests) : DEFAULT_GUESTS,
            available: f.available,
            limit: 24,
            offset: 0,
        });
        return { kind: 'ok', total: r.total, venues: r.venues, cities: r.cities, date: r.date, time: r.time, guests: r.guests || DEFAULT_GUESTS };
    } catch (err) {
        if (err instanceof TableRefusal) return { kind: 'refused', message: err.publicText };
        console.error('[Tables] recherche impossible :', err instanceof Error ? err.message : String(err));
        return { kind: 'error' };
    }
}

type DishLink = DailyDish & { href: string };

/** Lot 12e-2 : plats du jour montrables (avec leur lien) ; une panne n'empêche pas la page : aucun plat, erreur journalisée. */
async function readDishes(): Promise<{ dishes: DishLink[]; services: DishServices }> {
    try {
        const [flags, daily] = await Promise.all([getFeatureFlags(), cachedDailyDishes()]);
        const services = { orders: flags.orders, tables: flags.tables };
        return { dishes: dishesWithHref(daily.dishes, services), services };
    } catch (err) {
        console.error('[Tables] plats du jour non lus :', err instanceof Error ? err.message : String(err));
        return { dishes: [], services: { orders: false, tables: true } };
    }
}

/** Ville et « nom ou quartier » appliqués aux plats (nom du plat, de l'établissement ou ville, sans accents ni casse). */
function dishesFiltered(dishes: DishLink[], f: VenueFilters): DishLink[] {
    const city = foldText(f.city);
    const q = foldText(f.q);
    return dishes.filter((d) => (!city || foldText(d.venue.city ?? '') === city)
        && (!q || [d.name, d.venue.name, d.venue.city ?? ''].some((t) => foldText(t).includes(q))));
}

function DishesView({ dishes, services, filtered }: { dishes: DishLink[]; services: DishServices; filtered: boolean }) {
    if (dishes.length === 0) {
        return (
            <EmptyState
                icon={<UtensilsCrossed size={28} />}
                title={filtered ? 'Aucun plat du jour ne correspond' : 'Plus de plat du jour pour aujourd’hui'}
                description={filtered ? 'Essayez une autre ville ou un autre nom.' : 'Les restaurants publient leurs plats du jour chaque jour : revenez demain, ou réservez une table dès maintenant.'}
                actionLabel="Voir tous les établissements"
                actionHref="/tables"
            />
        );
    }
    const venues = new Map<string, { href: string; name: string; city: string | null; dishes: string[] }>();
    for (const d of dishes) {
        const v = venues.get(d.venue.id) ?? { href: venueHrefFor(d.venue, services) ?? d.href, name: d.venue.name, city: d.venue.city, dishes: [] };
        v.dishes.push(d.name);
        venues.set(d.venue.id, v);
    }
    return (
        <div className="space-y-8">
            <section aria-labelledby="tables-plats-titre" className="space-y-4">
                <div className="space-y-1">
                    <h2 id="tables-plats-titre" className="text-xl font-bold tracking-tight text-foreground-strong">Plats du jour</h2>
                    <p className="text-sm text-muted-foreground">Cuisinés aujourd’hui, tant qu’il en reste. Touchez un plat pour voir la carte du restaurant.</p>
                </div>
                <DailyDishRow id="tables-plats" dishes={dishes} />
            </section>
            <section aria-labelledby="tables-plats-restaurants" className="space-y-3">
                <h2 id="tables-plats-restaurants" className="text-xl font-bold tracking-tight text-foreground-strong">
                    {venues.size === 1 ? 'Le restaurant qui en sert aujourd’hui' : 'Les restaurants qui en servent aujourd’hui'}
                </h2>
                <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                    {[...venues.entries()].map(([id, v]) => (
                        <li key={id}>
                            <Link href={v.href} prefetch={false} className="ev-press flex min-h-16 items-center gap-3 px-4 py-3 transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                                <span className="min-w-0 flex-1">
                                    <span className="block text-base font-semibold text-foreground-strong">{v.name}{v.city ? <span className="font-normal text-muted-foreground">, {v.city}</span> : null}</span>
                                    <span className="mt-0.5 block text-sm text-muted-foreground">{v.dishes.join(' · ')}</span>
                                </span>
                                <ArrowRight size={18} className="flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default async function TablesSearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
    const filters = readFilters(await searchParams);
    const query = filtersQuery(filters);
    // Jour de Dakar (UTC+0) : aucune date passée proposée, 90 jours au plus
    const today = dakarToday();
    const maxDate = new Date(Date.parse(`${today}T00:00:00Z`) + 90 * 86_400_000).toISOString().slice(0, 10);
    const [outcome, daily] = await Promise.all([runSearch(filters, today), readDishes()]);
    const cities = outcome.kind === 'ok' ? outcome.cities : [];

    let content: ReactNode;
    if (filters.dishes) {
        content = <DishesView dishes={dishesFiltered(daily.dishes, filters)} services={daily.services} filtered={Boolean(filters.city || filters.q)} />;
    } else if (outcome.kind === 'refused') {
        content = (
            <StatusBanner
                tone="warning"
                title="Cette recherche n’est pas possible"
                action={<LinkButton href="/tables" variant="secondary" size="sm">Effacer les filtres</LinkButton>}
            >
                {outcome.message}
            </StatusBanner>
        );
    } else if (outcome.kind === 'error') {
        content = <RetryError title="Les établissements n’ont pas pu être chargés" />;
    } else if (outcome.total === 0 || outcome.venues.length === 0) {
        content = query ? (
            <EmptyState
                icon={<SearchX size={28} />}
                title="Aucun établissement ne correspond"
                description="Essayez un autre jour, une autre heure, moins de personnes ou une autre ville."
                actionLabel="Effacer les filtres"
                actionHref="/tables"
            />
        ) : (
            <EmptyState
                icon={<UtensilsCrossed size={28} />}
                title="Aucun établissement proposé pour le moment"
                description="Les restaurants, bars et espaces apparaissent ici dès qu’ils sont validés par l’équipe d’Event Village. Revenez bientôt."
            />
        );
    } else {
        const date = outcome.date ?? (filters.date || today);
        content = (
            <VenueResults
                key={query}
                initial={outcome.venues}
                total={outcome.total}
                query={query}
                date={date}
                time={outcome.time}
                guests={outcome.guests}
                dayLabel={relativeDay(date, today)}
            />
        );
    }

    return (
        <div className="space-y-2">
            <PageHeader
                title="Réserver une table"
                description="Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
                actions={
                    <LinkButton href="/tables/reservations" variant="secondary" leftIcon={<CalendarCheck size={18} />}>
                        Mes réservations
                    </LinkButton>
                }
            />
            <VenueSearch key={query} cities={cities} initial={filters} today={today} maxDate={maxDate} dishCount={daily.dishes.length}>
                {content}
            </VenueSearch>
        </div>
    );
}
