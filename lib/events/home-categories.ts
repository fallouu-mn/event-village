import { exploreHref } from '@/lib/events/catalog-filters';
import { FALLBACK_COLOR, isCategoryColor, type CategoryColorId, type EventCategory } from '@/lib/events/event-categories';

/**
 * Accueil v3 — ronds des catégories (option 3 retenue par Fallou), préparés par UNE fonction : `homeCategories`.
 * Lot « Catégories » : nom court, photo, icône et couleur viennent de la table gérée par le super-administrateur.
 *
 * `photo: null` : le rond montre l'icône fine sur la couleur propre à la catégorie (`ton`), jamais un rond vide ; même chose
 * tant que la photo charge, ou si elle ne se charge pas.
 * Nombres : ceux du catalogue (sections.byCategory), jamais inventés ; une catégorie sans événement à venir est masquée.
 */
export interface HomeCategory {
    id: string;
    /** Libellé court, sur une ligne sous le rond (le libellé complet reste celui d'Explorer). */
    label: string;
    photo: string | null;
    /** Nom Lucide de l'icône (components/events/category-icons.ts). */
    icon: string;
    ton: CategoryColorId;
    href: string;
    /** « 12 événements », « 1 événement ». */
    nombre: string;
}

export function countText(n: number): string {
    return n === 1 ? '1 événement' : `${n} événements`;
}

export function homeCategories(sections: ReadonlyArray<{ category: EventCategory; total: number }>): HomeCategory[] {
    return sections
        .filter((s) => s.total > 0)
        .map(({ category: c, total }) => ({
            id: c.id,
            label: c.shortName,
            photo: c.photoUrl,
            icon: c.icon,
            ton: isCategoryColor(c.color) ? c.color : FALLBACK_COLOR,
            href: exploreHref({ categorie: c.id }),
            nombre: countText(total),
        }));
}
