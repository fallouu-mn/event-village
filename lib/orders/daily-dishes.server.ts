import { unstable_cache } from 'next/cache';
import { PUBLIC_REVALIDATE_SECONDS } from '@/lib/events/catalog-cache.server';
import { getFeatureFlags } from '@/lib/features/flags';
import { getServiceRoleClient } from '@/lib/supabase/server';
import {
    DAILY_READ_MAX, DISH_INDEX_MAX, dailyDishesFrom, dakarDay, dishIndexFrom, type DailyDish, type DishIndexEntry, type DishServices,
} from './daily-dishes';

/**
 * Lot 12e-2 — lectures des plats du jour (accueil, porte « Restaurants », liste des restaurants filtrée) et de l'index de
 * la recherche par plat (Explorer). Rôle de service, côté serveur seulement ; rien de personnel : mêmes données pour
 * chaque visiteur, gardées 60 s comme l'accueil (unstable_cache).
 *
 * Plats du jour : UNE requête (portions du jour, produit, catégorie, établissement, partenaire, horaires et fermetures à
 * venir joints) ; la rangée ET le nombre de la pastille en sortent. Toutes les conditions sont revérifiées par
 * dailyDishesFrom (lib/orders/daily-dishes.ts). Au-delà de DAILY_READ_MAX lignes, le nombre n'est plus sûr : null.
 */

export interface DailyDishesRead {
    dishes: DailyDish[];
    /** Nombre exact des plats montrables, ou null si la lecture a atteint sa limite (nombre non affiché). */
    count: number | null;
}

const VENUE_COLUMNS = 'id, name, city, photos, orders_open, is_active, validation_status, partner_id, partners!inner(status)';

export async function readDailyDishes(now: Date = new Date()): Promise<DailyDishesRead> {
    const day = dakarDay(now);
    const { data, error } = await getServiceRoleClient()
        .from('product_daily_portions')
        .select(`day, portions, sold, products!inner(id, name, price, images, status, is_daily_special, is_regulated, regulated_admin, review_state, archived_at, is_stock_managed, stock_quantity, partner_id, product_categories(name), venues!inner(${VENUE_COLUMNS}, venue_opening_hours(weekday, opens_at, closes_at), venue_closures(starts_at, ends_at, cancelled_at)))`)
        .eq('day', day)
        .gt('portions', 0)
        .eq('products.is_daily_special', true)
        .eq('products.status', 'DISPONIBLE')
        .eq('products.is_regulated', false)
        .is('products.archived_at', null)
        .is('products.review_state', null)
        .eq('products.venues.is_active', true)
        .eq('products.venues.validation_status', 'VALIDEE')
        .eq('products.venues.partners.status', 'VALIDE')
        .gt('products.venues.venue_closures.ends_at', now.toISOString().slice(0, 19))
        .limit(DAILY_READ_MAX);
    if (error) throw new Error(`plats du jour illisibles : ${error.message}`);
    const rows = data ?? [];
    const dishes = dailyDishesFrom(rows, now);
    return { dishes, count: rows.length >= DAILY_READ_MAX ? null : dishes.length };
}

// Clé par jour de Dakar : à minuit, les plats de la veille ne sont plus servis par le cache
const cachedDaily = unstable_cache((_day: string) => readDailyDishes(), ['plats-du-jour', 'v1'], { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ['accueil'] });

/** Plats du jour gardés 60 s (même cache que l'accueil). */
export function cachedDailyDishes(now: Date = new Date()): Promise<DailyDishesRead> {
    return cachedDaily(dakarDay(now));
}

/** Index de la recherche par plat : produits exposables des établissements publiés (UNE requête). */
export async function readDishIndex(): Promise<DishIndexEntry[]> {
    const { data, error } = await getServiceRoleClient()
        .from('products')
        .select(`id, name, price, status, is_daily_special, is_regulated, regulated_admin, review_state, archived_at, partner_id, venues!inner(${VENUE_COLUMNS})`)
        .is('archived_at', null)
        .is('review_state', null)
        .eq('is_regulated', false)
        .in('status', ['DISPONIBLE', 'EPUISE'])
        .eq('venues.is_active', true)
        .eq('venues.validation_status', 'VALIDEE')
        .eq('venues.partners.status', 'VALIDE')
        // Les plus récents d'abord si le catalogue dépassait la limite (aucun cas aujourd'hui ; limite dite au rapport)
        .order('created_at', { ascending: false })
        .limit(DISH_INDEX_MAX);
    if (error) throw new Error(`produits illisibles : ${error.message}`);
    return dishIndexFrom(data ?? []);
}

/**
 * Recherche par plat (Explorer) : interrupteurs des commandes et des tables, puis l'index seulement si l'un est ouvert
 * (sinon aucun plat ne mène nulle part). Gardé 60 s, lu seulement quand une recherche d'au moins 3 lettres est faite.
 */
export const cachedDishSearch = unstable_cache(async (): Promise<{ services: DishServices; index: DishIndexEntry[] }> => {
    const flags = await getFeatureFlags();
    const services = { orders: flags.orders, tables: flags.tables };
    return { services, index: services.orders || services.tables ? await readDishIndex() : [] };
}, ['recherche-plats', 'v1'], { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ['accueil'] });
