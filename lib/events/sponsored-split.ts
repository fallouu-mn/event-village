/**
 * Lot design 2c (nouvelle direction, décision de Fallou du 14/12) — partage sans doublon des mises en avant de
 * l'accueil : le héros tourne sur les 5 premières au plus (dans l'ordre de `sponsoredRank`, garanti par
 * `sponsoredSlides` de lib/events/home-banner.ts), « À la une » montre les suivantes, jamais les mêmes. S'il n'en
 * reste aucune, la liste disparaît (le héros reste) ; aucune mise en avant : ni héros ni liste.
 * L'accueil montre toujours toutes les villes : aucun filtre de ville ne s'applique ici.
 */

export const HERO_MAX = 5;

/** Événements distincts (par identifiant), dans l'ordre reçu. */
function distinct<T extends { id: string }>(events: readonly T[]): T[] {
    const seen = new Set<string>();
    const out: T[] = [];
    for (const e of events) {
        if (seen.has(e.id)) continue;
        seen.add(e.id);
        out.push(e);
    }
    return out;
}

/** Vues du héros : les 5 premières mises en avant au plus. */
export function heroSponsored<T extends { id: string }>(events: readonly T[]): T[] {
    return distinct(events).slice(0, HERO_MAX);
}

/** Cartes « À la une » : les suivantes (6ᵉ et au-delà), jamais celles du héros. */
export function listSponsored<T extends { id: string }>(events: readonly T[]): T[] {
    return distinct(events).slice(HERO_MAX);
}
