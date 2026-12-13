import Link from 'next/link';
import { Building2, Music, Tent, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { exploreHref } from '@/lib/events/catalog-filters';
import type { HomeCategorySection } from '@/lib/events/catalog-home';
import type { CatalogEventDto } from '@/lib/events/catalog.server';

/**
 * Lot « Finitions » — rangée de catégories sous le bandeau de l'accueil : seulement les catégories qui ont des
 * sorties à venir (sections.byCategory du catalogue déjà lu et mis en cache 60 s : aucune lecture de plus par page),
 * défilement horizontal au doigt, chaque puce mène à Explorer déjà filtré (?categorie=).
 */
const CATEGORY_ICONS: Readonly<Record<string, LucideIcon>> = {
    CONCERT: Music,
    FESTIVAL: Tent,
    FOOD: UtensilsCrossed,
    SALLE: Building2,
};

export function CategoryRow({ categories }: { categories: HomeCategorySection<CatalogEventDto>[] }) {
    const visible = categories.filter((c) => c.total > 0);
    if (visible.length === 0) return null;
    return (
        <nav aria-label="Catégories de sorties" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <ul className="no-scrollbar flex min-w-0 gap-2 pb-1">
                {visible.map((c) => {
                    const Icon = CATEGORY_ICONS[c.id] ?? Music;
                    return (
                        <li key={c.id} className="flex-none">
                            <Link
                                href={exploreHref({ categorie: c.id })}
                                prefetch={false}
                                className="ev-press inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <Icon size={18} aria-hidden="true" className="text-primary-text" />
                                {c.label}
                                <span className="text-sm tabular-nums text-muted-foreground">{c.total}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
