/**
 * Lot 13e (A.3) — espaces de travail d'une fiche, tirés de ses activités (partner_activities). Une activité décrit la
 * structure ; l'espace dit ce qu'on gère dans l'espace professionnel :
 *  - EVENEMENTS : organisation d'événements, prestataire, autre (billetterie, scanner, équipe) ;
 *  - SALLES : salle de fête (salles, calendrier) ;
 *  - RESTAURANT : restaurant, traiteur, pâtisserie, établissement alimentaire (tables, produits et carte, commandes).
 * Le sélecteur d'activité ne fait que filtrer le menu : le solde, l'abonnement et la validation restent ceux de la fiche.
 * Aucune dépendance (chargé dans la mise en page de toutes les pages : quelques centaines d'octets).
 */
export type PartnerSpace = 'EVENEMENTS' | 'SALLES' | 'RESTAURANT';

export const PARTNER_SPACES: readonly PartnerSpace[] = ['EVENEMENTS', 'SALLES', 'RESTAURANT'];

const SPACE_OF: Readonly<Record<string, PartnerSpace>> = {
    ORGANISATEUR: 'EVENEMENTS',
    PRESTATAIRE: 'EVENEMENTS',
    AUTRE: 'EVENEMENTS',
    SALLE: 'SALLES',
    RESTAURANT: 'RESTAURANT',
    TRAITEUR: 'RESTAURANT',
    PATISSERIE: 'RESTAURANT',
    ETABLISSEMENT_ALIMENTAIRE: 'RESTAURANT',
};

/** Espaces d'une liste d'activités, dans l'ordre fixe ; jamais vide (la billetterie est toujours ouverte). */
export function spacesOfActivities(activities: readonly string[]): PartnerSpace[] {
    const set = new Set(activities.map((a) => SPACE_OF[a]).filter((s): s is PartnerSpace => !!s));
    const out = PARTNER_SPACES.filter((s) => set.has(s));
    return out.length > 0 ? out : ['EVENEMENTS'];
}

/** Nom de l'espace à l'écran, d'après les activités déclarées (« Restaurant », « Commerce » ou les deux). */
export function spaceLabel(space: PartnerSpace, activities: readonly string[] = []): string {
    if (space === 'EVENEMENTS') return 'Événements';
    if (space === 'SALLES') return 'Salle de fête';
    const restaurant = activities.includes('RESTAURANT');
    const shop = activities.some((a) => a === 'TRAITEUR' || a === 'PATISSERIE' || a === 'ETABLISSEMENT_ALIMENTAIRE');
    return restaurant && shop ? 'Restaurant et commerce' : shop ? 'Commerce' : 'Restaurant';
}

/** Choix mémorisé sur l'appareil (préfixe des préférences effacées à la déconnexion). */
export const ACTIVE_SPACE_KEY = 'event-village:appareil:activite';
export const ACTIVE_SPACE_EVENT = 'ev-activite';
export type ActiveSpace = PartnerSpace | 'TOUTES';

// Stockage refusé (navigation privée) : le choix vaut pour la page ouverte seulement
let inMemory: ActiveSpace = 'TOUTES';

function asSpace(v: string | null): ActiveSpace {
    return v === 'EVENEMENTS' || v === 'SALLES' || v === 'RESTAURANT' ? v : 'TOUTES';
}

export function readActiveSpace(): ActiveSpace {
    try {
        return asSpace(window.localStorage.getItem(ACTIVE_SPACE_KEY));
    } catch {
        return inMemory;
    }
}

export function writeActiveSpace(space: ActiveSpace): void {
    inMemory = space;
    try {
        if (space === 'TOUTES') window.localStorage.removeItem(ACTIVE_SPACE_KEY);
        else window.localStorage.setItem(ACTIVE_SPACE_KEY, space);
    } catch (err) {
        console.info('[activite] choix gardé pour cette page seulement :', err instanceof Error ? err.message : String(err));
    }
    window.dispatchEvent(new Event(ACTIVE_SPACE_EVENT));
}

/** Page d'arrivée d'une activité (sélecteur de l'en-tête, « Toutes mes activités »). */
export function spaceHome(space: ActiveSpace, flags: { tables: boolean; orders: boolean }): string {
    if (space === 'EVENEMENTS') return '/partner/events';
    if (space === 'SALLES') return '/partner/halls';
    if (space === 'RESTAURANT') return flags.tables ? '/partner/tables' : flags.orders ? '/partner/orders' : '/partner/products';
    return '/partner/dashboard';
}
