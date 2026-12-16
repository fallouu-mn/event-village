import { exploreHref } from '@/lib/events/catalog-filters';

/**
 * Accueil v3 — liste des catégories de l'accueil (ronds, option 3 retenue par Fallou), isolée derrière UNE fonction :
 * `homeCategories`. Un lot suivant les rendra gérables par le super-administrateur : seule la table ci-dessous sera
 * remplacée par une lecture, ni la page ni le composant ne changeront.
 *
 * `photo: null` : le rond montre l'icône fine sur la couleur propre à la catégorie (`ton`), jamais un rond vide ; même chose
 * tant que la photo charge, ou si elle ne se charge pas.
 * Nombres : ceux du catalogue (sections.byCategory), jamais inventés ; une catégorie sans événement à venir est masquée.
 */
export type CategoryIcon = 'musique' | 'festival' | 'repas' | 'reception' | 'autre';
export type CategoryTone = 'orange' | 'violet' | 'rose' | 'turquoise' | 'jaune';

interface CategoryLook {
    /** Libellé court, sur une ligne sous le rond (le libellé complet reste celui d'Explorer). */
    label: string;
    photo: string | null;
    /** Cadrage de la photo dans le rond : point visé (en % de la photo) et agrandissement, pour un sujet net et centré. */
    cadrage: string;
    zoom: number;
    icon: CategoryIcon;
    ton: CategoryTone;
}

const LOOKS: Readonly<Record<string, CategoryLook>> = {
    CONCERT: { label: 'Musique', photo: '/accueil/categorie-concert.webp', cadrage: '50% 50%', zoom: 1, icon: 'musique', ton: 'orange' },
    FESTIVAL: { label: 'Festivals', photo: '/accueil/categorie-festival.webp', cadrage: '50% 50%', zoom: 1, icon: 'festival', ton: 'violet' },
    FOOD: { label: 'Gastronomie', photo: '/accueil/categorie-food.webp', cadrage: '50% 50%', zoom: 1, icon: 'repas', ton: 'rose' },
    SALLE: { label: 'Réceptions', photo: '/accueil/categorie-salle.webp', cadrage: '50% 50%', zoom: 1, icon: 'reception', ton: 'turquoise' },
};

export interface HomeCategory extends CategoryLook {
    id: string;
    href: string;
    /** « 12 événements », « 1 événement ». */
    nombre: string;
}

export function countText(n: number): string {
    return n === 1 ? '1 événement' : `${n} événements`;
}

export function homeCategories(sections: ReadonlyArray<{ id: string; label: string; total: number }>): HomeCategory[] {
    return sections
        .filter((c) => c.total > 0)
        .map((c) => ({
            ...(LOOKS[c.id] ?? { label: c.label, photo: null, cadrage: '50% 50%', zoom: 1, icon: 'autre', ton: 'jaune' } satisfies CategoryLook),
            id: c.id,
            href: exploreHref({ categorie: c.id }),
            nombre: countText(c.total),
        }));
}
