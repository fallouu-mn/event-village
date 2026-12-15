/**
 * Design 1d (point 9) — recherche instantanée : résultats pendant la saisie, calculés par le serveur sur le catalogue
 * public (même règle que la recherche d'Explorer : titre, lieu, organisateur, ville, comparés sur leur forme pliée),
 * 8 résultats au plus. Aucune donnée personnelle. Module sans dépendance serveur (route et tests).
 */
import { cardPrice, cardWhen } from '@/lib/events/catalog-display';
import type { CatalogEventDto } from '@/lib/events/catalog.server';
import { isProjectStorageImage } from '@/lib/events/event-image';
import { foldText } from '@/lib/text/fold';
import type { DishMatch } from '@/lib/orders/daily-dishes';

export const INSTANT_SEARCH_LIMIT = 8;
export const INSTANT_SEARCH_MIN = 2;
export const INSTANT_SEARCH_MAX = 60;

export interface InstantResult {
    id: string;
    title: string;
    /** « sam. 21 nov. · 20:00 ». */
    when: string;
    /** « Dakar · Grand Théâtre ». */
    place: string;
    price: string;
    imageUrl: string | null;
    posterColor: string;
}

export interface InstantSearchResponse {
    q: string;
    results: InstantResult[];
    /** Nombre total de correspondances (« Voir les 12 résultats »). */
    total: number;
    /** Lot design 2c : résultats groupés des autres services (posés par la route, absents du moteur Événements). */
    salles?: InstantGroupedResult[];
    restaurants?: InstantGroupedResult[];
    organisateurs?: InstantGroupedResult[];
}

/** Résultat d'un groupe autre que les événements (salle, restaurant, organisateur) : une ligne, un lien. */
export interface InstantGroupedResult {
    id: string;
    title: string;
    /** Ligne d'aide (« Dakar · Almadies », plats trouvés), vide si rien de vrai à dire. */
    detail: string;
    href: string;
}

/** Groupe au plus dans la liste déroulante (la recherche complète se poursuit dans Explorer / les listes). */
export const INSTANT_GROUP_MAX = 4;

/** Saisie nettoyée : caractères de contrôle retirés, espaces regroupés, 60 caractères au plus. */
export function cleanInstantQuery(raw: string | null | undefined): string {
    return String(raw ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, INSTANT_SEARCH_MAX);
}

function cityLabel(city: string | null | undefined): string {
    if (!city) return '';
    return city.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_m, sep: string, ch: string) => `${sep}${ch.toUpperCase()}`);
}

export function instantSearch(events: readonly CatalogEventDto[], rawQuery: string | null | undefined): InstantSearchResponse {
    const q = cleanInstantQuery(rawQuery);
    const folded = foldText(q);
    if (folded.length < INSTANT_SEARCH_MIN) return { q, results: [], total: 0 };
    const matches = events.filter((e) => [e.title, e.venue, e.subtitle ?? '', e.city ?? ''].some((field) => foldText(field).includes(folded)));
    return {
        q,
        total: matches.length,
        results: matches.slice(0, INSTANT_SEARCH_LIMIT).map((e) => {
            const price = cardPrice({ price: e.price, paidFrom: e.paidFrom, saleLabel: e.saleLabel });
            return {
                id: e.id,
                title: e.title,
                when: cardWhen(e.startsAt, e.timeFormatted),
                place: [cityLabel(e.city), e.venue].filter(Boolean).join(' · '),
                price: [price.lead, price.value].filter(Boolean).join(' '),
                imageUrl: isProjectStorageImage(e.imageUrl) ? e.imageUrl : null,
                posterColor: e.posterColor,
            };
        }),
    };
}

/** Salle publiée résumée pour la recherche (route : halls actifs, validés, partenaire VALIDE). */
export interface InstantHallLite {
    id: string;
    name: string;
    city?: string | null;
    address?: string | null;
}

/** Salles dont le nom, la ville ou l'adresse contiennent la recherche (pliée), 4 au plus, dans l'ordre reçu. */
export function instantSalles(halls: readonly InstantHallLite[], rawQuery: string | null | undefined): InstantGroupedResult[] {
    const folded = foldText(cleanInstantQuery(rawQuery));
    if (folded.length < INSTANT_SEARCH_MIN) return [];
    const out: InstantGroupedResult[] = [];
    for (const h of halls) {
        if (out.length >= INSTANT_GROUP_MAX) break;
        if (![h.name, h.city ?? '', h.address ?? ''].some((f) => foldText(f).includes(folded))) continue;
        out.push({
            id: h.id,
            title: h.name,
            detail: [cityLabel(h.city), h.address].filter(Boolean).join(' · '),
            href: `/halls/${h.id}`,
        });
    }
    return out;
}

/**
 * Organisateurs du catalogue dont le nom contient la recherche : un par partenaire (page publique si le slug est
 * posé — partenaire VALIDE, lib/events/catalog.server.ts — sinon Explorer avec la recherche sur son nom).
 */
export function instantOrganisateurs(events: readonly { subtitle: string; partnerSlug?: string | null }[], rawQuery: string | null | undefined): InstantGroupedResult[] {
    const folded = foldText(cleanInstantQuery(rawQuery));
    if (folded.length < INSTANT_SEARCH_MIN) return [];
    const seen = new Set<string>();
    const out: InstantGroupedResult[] = [];
    for (const e of events) {
        if (out.length >= INSTANT_GROUP_MAX) break;
        const name = e.subtitle.trim();
        if (!name || !foldText(name).includes(folded)) continue;
        const key = (e.partnerSlug ?? foldText(name));
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
            id: key,
            title: name,
            detail: '',
            href: e.partnerSlug ? `/p/${e.partnerSlug}` : `/explore?q=${encodeURIComponent(name)}`,
        });
    }
    return out;
}

/** Restaurants déjà appariés par plat (lib/orders/daily-dishes, dishMatches) : une ligne par établissement. */
export function instantRestaurants(matches: readonly DishMatch[]): InstantGroupedResult[] {
    return matches.slice(0, INSTANT_GROUP_MAX).map((m) => ({
        id: m.venue.id,
        title: m.venue.name,
        detail: [
            m.dishes.map((d) => d.name).join(' · '),
            m.more > 0 ? `+${m.more} autre${m.more > 1 ? 's' : ''}` : '',
        ].filter(Boolean).join(' · '),
        href: m.href,
    }));
}
