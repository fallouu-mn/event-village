import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Search, Star } from 'lucide-react';
import { CardImage } from '@/components/ui/CardImage';
import { PageHeader } from '@/components/ui/PageHeader';
import { Select, TextInput } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { ratingText } from '@/components/partner-page/PartnerHero';
import { eventImageSrc, isProjectStorageImage } from '@/lib/events/event-image';
import { PARTNER_ACTIVITY_LABELS, partnerActivityLabel } from '@/lib/partner/activity-labels';
import { PARTNER_SEARCH_PAGE_SIZE, parsePartnerSearch, searchPartners } from '@/lib/partner-page/search.server';

/**
 * Lot 13e (B.5) — Explorer, « Prestataires » : recherche par nom, activité et ville, préparée par le serveur. Formulaire
 * ordinaire (adresse ?q=&activite=&ville=), utilisable sans JavaScript ; fiches validées seulement, champs publics
 * seulement. Chaque carte mène à la page publique /p/<nom-court>.
 */
export const metadata: Metadata = {
    title: 'Prestataires — Event Village',
    description: 'Organisateurs, salles, restaurants et traiteurs au Sénégal : trouvez un prestataire par nom, activité ou ville.',
};

type SearchParams = Record<string, string | string[] | undefined>;

const ACTIVITY_OPTIONS = Object.keys(PARTNER_ACTIVITY_LABELS).map((value) => ({ value, label: partnerActivityLabel(value) }));

function pageHref(f: { q: string; activity: string; city: string }, page: number): string {
    const sp = new URLSearchParams();
    if (f.q) sp.set('q', f.q);
    if (f.activity) sp.set('activite', f.activity);
    if (f.city) sp.set('ville', f.city);
    if (page > 1) sp.set('page', String(page));
    const qs = sp.toString();
    return qs ? `/explore/prestataires?${qs}` : '/explore/prestataires';
}

export default async function PartnerSearchPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
    const filters = parsePartnerSearch(await searchParams);
    const { total, items } = await searchPartners(filters);
    const filtered = Boolean(filters.q || filters.activity || filters.city);
    const hasMore = filters.page * PARTNER_SEARCH_PAGE_SIZE < total;

    return (
        <div className="space-y-6 pb-24 lg:pb-12">
            <PageHeader
                title="Prestataires"
                description="Organisateurs, salles, restaurants et traiteurs : trouvez celui qu’il vous faut."
                back={{ href: '/explore', label: 'Retour aux événements' }}
            />

            <form method="get" action="/explore/prestataires" role="search" aria-label="Rechercher un prestataire" className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto] sm:items-end">
                <TextInput
                    label="Nom"
                    name="q"
                    type="search"
                    inputMode="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    maxLength={80}
                    defaultValue={filters.q}
                    placeholder="Nom du prestataire"
                />
                <Select label="Activité" name="activite" defaultValue={filters.activity} placeholder="Toutes les activités" options={ACTIVITY_OPTIONS} />
                <TextInput label="Ville" name="ville" autoComplete="address-level2" maxLength={60} defaultValue={filters.city} placeholder="Dakar, Thiès…" />
                <Button type="submit" leftIcon={<Search size={18} />}>Rechercher</Button>
            </form>

            <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
                {total === 0 ? 'Aucun prestataire' : total === 1 ? '1 prestataire' : `${total} prestataires`}
            </p>

            {items.length === 0 ? (
                <EmptyState
                    illustrated
                    title={filtered ? 'Aucun prestataire ne correspond' : 'Aucun prestataire pour le moment'}
                    description={filtered ? 'Essayez un autre nom, une autre activité ou une autre ville.' : 'Les prestataires apparaîtront ici dès leur validation.'}
                    actionLabel={filtered ? 'Effacer la recherche' : undefined}
                    actionHref={filtered ? '/explore/prestataires' : undefined}
                />
            ) : (
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((p) => {
                        const place = [p.neighborhood, p.city].filter(Boolean).join(', ');
                        const logo = isProjectStorageImage(p.logoUrl) ? p.logoUrl : null;
                        return (
                            <li key={p.slug}>
                                <Link
                                    href={`/p/${p.slug}`}
                                    prefetch={false}
                                    className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow duration-fast ease-standard hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <span className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full bg-primary-soft">
                                        {logo ? (
                                            <CardImage as="span" src={eventImageSrc(logo)} alt="" sizes="56px" aspectClass="" className="absolute inset-0" />
                                        ) : (
                                            <span className="flex h-full w-full items-center justify-center text-lg font-bold text-primary-text" aria-hidden="true">
                                                {p.name.trim().slice(0, 2).toUpperCase()}
                                            </span>
                                        )}
                                    </span>
                                    <span className="min-w-0 flex-1 space-y-1">
                                        <span className="block break-words text-base font-bold text-foreground-strong group-hover:underline">{p.name}</span>
                                        {p.activities.length > 0 && (
                                            <span className="block text-sm text-foreground">{p.activities.slice(0, 2).map(partnerActivityLabel).join(' · ')}</span>
                                        )}
                                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                                            {place && (
                                                <span className="inline-flex items-center gap-1">
                                                    <MapPin size={14} aria-hidden="true" />
                                                    {place}
                                                </span>
                                            )}
                                            {p.rating !== null && p.reviewsCount > 0 && (
                                                <span className="inline-flex items-center gap-1 tabular-nums">
                                                    <Star size={14} className="fill-current text-primary-text" aria-hidden="true" />
                                                    {`${ratingText(p.rating)} (${p.reviewsCount} avis)`}
                                                </span>
                                            )}
                                        </span>
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}

            {hasMore && (
                <div className="flex justify-center">
                    <LinkButton href={pageHref(filters, filters.page + 1)} variant="secondary">Prestataires suivants</LinkButton>
                </div>
            )}
        </div>
    );
}
