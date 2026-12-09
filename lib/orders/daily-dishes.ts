import { isProjectStorageImage } from '@/lib/events/event-image';
import { foldText } from '@/lib/text/fold';
import { dishVisual, type DishVisual } from './dish-visual';

/**
 * Lot 12e-2 — plats du jour de l'accueil et recherche par plat, règles pures (sans base ni navigateur : testées seules).
 *
 * Un plat du jour est montré seulement s'il est vrai MAINTENANT (heure de Dakar, UTC+0) :
 *  - plat du jour (`products.is_daily_special`) avec une ligne de portions pour AUJOURD'HUI (`product_daily_portions.day`,
 *    comme la carte des plats : un plat d'hier n'a pas de ligne aujourd'hui) et des portions restantes (portions − vendues > 0) ;
 *  - en vente : état DISPONIBLE, non retiré (`archived_at`), stock non épuisé quand il est tenu ;
 *  - exposable : ni réglementé (case de la partenaire ou décision de l'administration), ni « à vérifier » (`review_state`),
 *    même règle que `product_regulated` (20261224000001) ; un produit non exposable n'est jamais montré ;
 *  - d'un établissement publié (actif, validé, partenaire VALIDE, produit de la même partenaire) et encore ouvert
 *    aujourd'hui : une plage d'ouverture du jour pas encore finie, qui n'est pas entièrement couverte par une fermeture
 *    exceptionnelle (sans horaires connus : rien, plutôt qu'un plat qu'on ne peut pas avoir).
 * Rien n'est inventé : prix, portions et nombre sont ceux de la base ; le nombre de la pastille est celui des plats montrables.
 */

export type Row = Record<string, unknown>;

export interface DishVenue {
    id: string;
    name: string;
    city: string | null;
    /** Première photo de l'établissement (stockage du projet seulement). */
    photo: string | null;
    /** L'établissement prend des commandes (vers sa carte des plats quand le service des commandes est ouvert). */
    ordersOpen: boolean;
}

export interface DailyDish {
    id: string;
    name: string;
    price: number;
    /** Photo du plat (stockage du projet seulement), sinon null : visuel dessiné `visual`. */
    image: string | null;
    visual: DishVisual;
    portionsLeft: number;
    portionsTotal: number;
    venue: DishVenue;
}

export interface DishServices {
    orders: boolean;
    tables: boolean;
}

/** Cartes de la rangée « Plats du jour » (le nombre de la pastille compte tous les plats montrables). */
export const HOME_DISHES_LIMIT = 12;
/** Lignes lues au plus pour les plats du jour d'une journée : au-delà, le nombre n'est plus sûr et n'est pas affiché. */
export const DAILY_READ_MAX = 2000;
/** « Plus que 3 portions » à partir de ce seuil (et en dessous). */
export const FEW_PORTIONS = 5;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() !== '' ? v.trim() : null);
const one = (v: unknown): Row | null => {
    const x = Array.isArray(v) ? v[0] : v;
    return x && typeof x === 'object' ? (x as Row) : null;
};
const list = (v: unknown): Row[] => (Array.isArray(v) ? v.filter((x): x is Row => !!x && typeof x === 'object') : []);
const firstImage = (v: unknown): string | null => {
    const first = Array.isArray(v) ? v.find((x) => typeof x === 'string' && x.trim() !== '') : null;
    return typeof first === 'string' && isProjectStorageImage(first) ? first : null;
};
const int = (v: unknown): number | null => {
    const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
    return Number.isFinite(n) ? n : null;
};

/** Jour de Dakar (UTC+0), AAAA-MM-JJ. */
export function dakarDay(now: Date): string {
    return now.toISOString().slice(0, 10);
}

/** « HH:MM[:SS] » → minutes depuis minuit, ou null. */
function minutes(v: unknown): number | null {
    const m = typeof v === 'string' ? /^(\d{2}):(\d{2})/.exec(v) : null;
    if (!m) return null;
    const h = Number(m[1]);
    const mi = Number(m[2]);
    return h <= 24 && mi < 60 ? h * 60 + mi : null;
}

/** Horodatage de Dakar sans fuseau (« 2026-12-09T18:00:00 ») → millisecondes (Dakar = UTC). */
function dakarMs(v: unknown): number | null {
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(v)) return null;
    const ms = Date.parse(`${v.replace(' ', 'T').slice(0, 19)}Z`);
    return Number.isFinite(ms) ? ms : null;
}

/**
 * L'établissement est-il encore ouvert aujourd'hui ? Plages d'ouverture (jour ISO, `closes_at <= opens_at` = fermeture le
 * lendemain, 00:00-00:00 = toute la journée, comme 20261123000102) : reste-t-il, d'ici la fin de la journée de Dakar ou
 * de la plage commencée, un moment ouvert qu'aucune fermeture exceptionnelle (non annulée) ne couvre ?
 */
export function venueOpenToday(hours: Row[], closures: Row[], now: Date): boolean {
    const nowMs = now.getTime();
    const dayStart = Date.parse(`${dakarDay(now)}T00:00:00Z`);
    const isoToday = ((now.getUTCDay() + 6) % 7) + 1;
    const isoYesterday = isoToday === 1 ? 7 : isoToday - 1;
    const ranges: Array<[number, number]> = [];
    for (const h of hours) {
        const wd = int(h.weekday);
        const open = minutes(h.opens_at);
        const close = minutes(h.closes_at);
        if (wd === null || open === null || close === null) continue;
        const end = close <= open ? close + 1440 : close;
        if (wd === isoToday) ranges.push([dayStart + open * 60_000, dayStart + end * 60_000]);
        // Plage de la veille qui passe minuit (18:00-02:00) : encore ouverte ce matin
        if (wd === isoYesterday && end > 1440) ranges.push([dayStart - 86_400_000 + open * 60_000, dayStart - 86_400_000 + end * 60_000]);
    }
    const closed = closures
        .filter((c) => c.cancelled_at === null || c.cancelled_at === undefined)
        .map((c) => [dakarMs(c.starts_at), dakarMs(c.ends_at)] as const)
        .filter((c): c is readonly [number, number] => c[0] !== null && c[1] !== null && c[1] > c[0])
        .sort((a, b) => a[0] - b[0]);
    for (const [from, to] of ranges) {
        let start = Math.max(from, nowMs);
        if (start >= to) continue;
        for (const [cs, ce] of closed) {
            if (ce <= start || cs >= to) continue;
            if (cs > start) break; // un moment ouvert avant cette fermeture
            start = Math.max(start, ce);
            if (start >= to) break;
        }
        if (start < to) return true;
    }
    return false;
}

/** Établissement publié : actif, validé, partenaire VALIDE. */
function venueOf(r: Row | null): (DishVenue & { partnerId: string; hours: Row[]; closures: Row[] }) | null {
    if (!r || typeof r.id !== 'string' || !UUID_RE.test(r.id)) return null;
    const partner = one(r.partners);
    if (r.is_active !== true || r.validation_status !== 'VALIDEE' || partner?.status !== 'VALIDE') return null;
    const name = str(r.name);
    if (!name || typeof r.partner_id !== 'string') return null;
    return {
        id: r.id,
        name,
        city: str(r.city),
        photo: firstImage(r.photos),
        ordersOpen: r.orders_open === true,
        partnerId: r.partner_id,
        hours: list(r.venue_opening_hours),
        closures: list(r.venue_closures),
    };
}

/**
 * Produit exposable et en vente : ni réglementé (case de la partenaire OU décision de l'administration), ni « à vérifier »,
 * ni retiré, état DISPONIBLE (ou ÉPUISÉ si `soldOutToo`), stock tenu non épuisé, prix entier lisible.
 */
export function exposableProduct(p: Row, soldOutToo = false): boolean {
    if (p.is_regulated !== false || p.regulated_admin === true) return false;
    if (p.review_state !== null && p.review_state !== undefined) return false;
    if (p.archived_at !== null && p.archived_at !== undefined) return false;
    if (!(p.status === 'DISPONIBLE' || (soldOutToo && p.status === 'EPUISE'))) return false;
    const price = int(p.price);
    if (price === null || price < 0 || price !== Math.trunc(price)) return false;
    if (!str(p.name) || typeof p.id !== 'string' || !UUID_RE.test(p.id)) return false;
    return true;
}

function stockEmpty(p: Row): boolean {
    const stock = int(p.stock_quantity);
    return p.is_stock_managed === true && stock !== null && stock <= 0;
}

/**
 * Plats du jour montrables, à partir des lignes de `product_daily_portions` du jour (produit et établissement joints).
 * Ordre : plats avec photo d'abord, puis établissement, puis plat (ordre stable ; la ville du client passe devant sur
 * le téléphone). Chaque condition est revérifiée ici, même quand la requête l'a déjà posée.
 */
export function dailyDishesFrom(rows: unknown, now: Date): DailyDish[] {
    const day = dakarDay(now);
    const out: DailyDish[] = [];
    const seen = new Set<string>();
    for (const r of list(rows)) {
        if (r.day !== undefined && r.day !== day) continue;
        const portions = int(r.portions);
        const sold = int(r.sold);
        if (portions === null || sold === null || portions - sold <= 0) continue;
        const p = one(r.products);
        if (!p || p.is_daily_special !== true || !exposableProduct(p) || stockEmpty(p)) continue;
        const v = venueOf(one(p.venues));
        if (!v || v.partnerId !== p.partner_id || !venueOpenToday(v.hours, v.closures, now)) continue;
        if (seen.has(String(p.id))) continue;
        seen.add(String(p.id));
        const category = one(p.product_categories);
        const name = str(p.name) ?? '';
        out.push({
            id: String(p.id),
            name,
            price: int(p.price) ?? 0,
            image: firstImage(p.images),
            visual: dishVisual(str(category?.name), name),
            portionsLeft: portions - sold,
            portionsTotal: portions,
            venue: { id: v.id, name: v.name, city: v.city, photo: v.photo, ordersOpen: v.ordersOpen },
        });
    }
    return out.sort((a, b) => Number(b.image !== null) - Number(a.image !== null)
        || a.venue.name.localeCompare(b.venue.name, 'fr-FR')
        || a.name.localeCompare(b.name, 'fr-FR')
        || a.id.localeCompare(b.id));
}

/**
 * Où mène un plat (ou un établissement trouvé par un plat) : sa carte des plats, plat mis en avant, quand le service des
 * commandes est ouvert et que l'établissement prend des commandes ; sinon sa fiche (service des tables ouvert) ; sinon
 * nulle part : il n'est pas montré.
 */
export function venueHrefFor(venue: DishVenue, services: DishServices, dishId: string | null = null): string | null {
    if (services.orders && venue.ordersOpen) return `/restaurants/${venue.id}/menu${dishId ? `?plat=${dishId}` : ''}`;
    if (services.tables) return `/tables/${venue.id}`;
    return null;
}

/** Plats montrables avec leur lien (aucun service ouvert : aucun plat). */
export function dishesWithHref(dishes: DailyDish[], services: DishServices): Array<DailyDish & { href: string }> {
    return dishes.flatMap((d) => {
        const href = venueHrefFor(d.venue, services, d.id);
        return href ? [{ ...d, href }] : [];
    });
}

/** « 1 plat du jour », « 12 plats du jour ». */
export function dishCountText(n: number): string {
    return n === 1 ? '1 plat du jour' : `${n} plats du jour`;
}

/** « Dernière portion », « Plus que 3 portions » (seulement s'il en reste peu), sinon null. */
export function fewPortionsText(left: number): string | null {
    if (left <= 0 || left > FEW_PORTIONS) return null;
    return left === 1 ? 'Dernière portion' : `Plus que ${left} portions`;
}

// ── Recherche par plat ou produit ────────────────────────────────────────────────────────────────────────────────────

export interface DishIndexEntry {
    id: string;
    name: string;
    /** Nom plié (sans accents ni casse : lib/text/fold). */
    key: string;
    price: number;
    daily: boolean;
    venue: DishVenue;
}

export interface DishMatch {
    venue: DishVenue;
    href: string;
    /** Plats trouvés, deux au plus (nom et prix), puis le nombre des autres. */
    dishes: Array<{ id: string; name: string; price: number }>;
    more: number;
}

/** Produits lus au plus pour la recherche par plat (catalogue de tous les établissements publiés). */
export const DISH_INDEX_MAX = 5000;
/** Recherche par plat à partir de 3 lettres (« thieb », « yassa », « pizza »). */
export const DISH_QUERY_MIN = 3;
/** Établissements montrés au plus pour une recherche. */
export const DISH_MATCH_MAX = 6;

/** Index de recherche : produits exposables (en vente ou épuisés) des établissements publiés. */
export function dishIndexFrom(rows: unknown): DishIndexEntry[] {
    const out: DishIndexEntry[] = [];
    for (const p of list(rows)) {
        if (!exposableProduct(p, true)) continue;
        const v = venueOf(one(p.venues));
        if (!v || v.partnerId !== p.partner_id) continue;
        const name = str(p.name) ?? '';
        out.push({
            id: String(p.id), name, key: foldText(name), price: int(p.price) ?? 0, daily: p.is_daily_special === true,
            venue: { id: v.id, name: v.name, city: v.city, photo: v.photo, ordersOpen: v.ordersOpen },
        });
    }
    return out;
}

/**
 * Établissements qui proposent un produit dont le nom contient la recherche (pliée : « thieb » trouve « Thiéboudienne »,
 * « YASSA » trouve « Yassa poulet »). Les plus nombreux en plats trouvés d'abord, puis par nom ; liens selon les services.
 */
export function dishMatches(index: DishIndexEntry[], q: string, services: DishServices): DishMatch[] {
    const key = foldText(q);
    if (key.length < DISH_QUERY_MIN) return [];
    const byVenue = new Map<string, { venue: DishVenue; dishes: DishIndexEntry[] }>();
    for (const e of index) {
        if (!e.key.includes(key)) continue;
        const g = byVenue.get(e.venue.id) ?? { venue: e.venue, dishes: [] };
        g.dishes.push(e);
        byVenue.set(e.venue.id, g);
    }
    const out: DishMatch[] = [];
    for (const g of byVenue.values()) {
        const href = venueHrefFor(g.venue, services);
        if (!href) continue;
        const dishes = [...g.dishes].sort((a, b) => Number(b.daily) - Number(a.daily) || a.name.localeCompare(b.name, 'fr-FR'));
        out.push({ venue: g.venue, href, dishes: dishes.slice(0, 2).map((d) => ({ id: d.id, name: d.name, price: d.price })), more: Math.max(dishes.length - 2, 0) });
    }
    return out
        .sort((a, b) => (b.dishes.length + b.more) - (a.dishes.length + a.more) || a.venue.name.localeCompare(b.venue.name, 'fr-FR'))
        .slice(0, DISH_MATCH_MAX);
}
