/**
 * Lot « Catégories » — les quatre catégories reprises par la migration 20270303000001_lcat_categories.sql (nom, nom court,
 * photo, icône et couleur de l'accueil v3), pour les tests sans base. tests/schema/categories.test.ts vérifie qu'elles sont
 * bien celles de la migration.
 */
import type { EventCategory } from '../../lib/events/event-categories';

export const CATEGORIES_D_ORIGINE: readonly EventCategory[] = [
    { id: 'CONCERT', name: 'Concerts & Musique', shortName: 'Musique', visible: true, photoUrl: '/accueil/categorie-concert.webp', icon: 'music', color: 'orange' },
    { id: 'FESTIVAL', name: 'Festivals', shortName: 'Festivals', visible: true, photoUrl: '/accueil/categorie-festival.webp', icon: 'star', color: 'violet' },
    { id: 'FOOD', name: 'Gastronomie & Tables', shortName: 'Gastronomie', visible: true, photoUrl: '/accueil/categorie-food.webp', icon: 'utensils', color: 'rose' },
    { id: 'SALLE', name: 'Salles & Réceptions', shortName: 'Réceptions', visible: true, photoUrl: '/accueil/categorie-salle.webp', icon: 'party-popper', color: 'turquoise' },
];

export const SPORT: EventCategory = { id: 'SPORT', name: 'Sport', shortName: 'Sport', visible: true, photoUrl: null, icon: 'trophy', color: 'jaune' };

/** Section de l'accueil (catégorie et nombre d'événements à venir), telle que la rend homeSections. */
export function categorySection(category: EventCategory, total: number) {
    return { id: category.id, label: category.name, category, total, events: [] };
}

export const originale = (id: string): EventCategory => {
    const c = CATEGORIES_D_ORIGINE.find((x) => x.id === id);
    if (!c) throw new Error(`catégorie d'origine inconnue : ${id}`);
    return c;
};
