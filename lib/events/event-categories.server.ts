import { invalidationSafeCache, noteTagInvalidated } from '@/lib/cache/invalidation-safe-cache.server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { invalidatePublicEvent } from '@/lib/events/public-cache.server';
import type { AdminEventCategory, EventCategory } from '@/lib/events/event-categories';
import { getServiceRoleClient } from '@/lib/supabase/server';

/**
 * Lot « Catégories » — lecture et gestion de la table public.event_categories (service_role, module serveur).
 *  - readEventCategories : toutes les catégories, dans l'ordre du super-administrateur (masquées comprises : leurs événements
 *    gardent leur libellé) ; cachedEventCategories : la même lecture gardée 60 s pour les pages publiques, invalidée à chaque
 *    écriture ;
 *  - écritures : fonctions event_categor* (20270303000001_lcat_categories.sql), appelées seulement par les routes
 *    /api/admin/categories/** après la garde du super-administrateur ; la base revérifie tout et journalise.
 */
export const CATEGORIES_TAG = 'categories-evenement';

interface CategoryRow {
    id: string; name: string; short_name: string; is_visible: boolean; photo_url: string | null; icon: string; color: string;
    events_total?: number; events_upcoming?: number;
}

const toCategory = (r: CategoryRow): EventCategory => ({
    id: r.id, name: r.name, shortName: r.short_name, visible: r.is_visible, photoUrl: r.photo_url, icon: r.icon, color: r.color,
});

/** Lecture directe, sans cache (formulaire de la partenaire). Lève si la table est illisible. */
export async function readEventCategories(): Promise<EventCategory[]> {
    const { data, error } = await getServiceRoleClient()
        .from('event_categories')
        .select('id, name, short_name, is_visible, photo_url, icon, color')
        .order('sort_order')
        .order('id');
    if (error) throw new Error(`catégories illisibles : ${error.code ?? ''} ${error.message}`);
    return ((data ?? []) as CategoryRow[]).map(toCategory);
}

export const cachedEventCategories = invalidationSafeCache(readEventCategories, ['categories-evenement', 'v1'], { revalidate: 60, tags: [CATEGORIES_TAG] });

/**
 * Une catégorie a changé : accueil, Explorer, recherche et fiches publiques se refont tout de suite (le libellé est aussi dans
 * le catalogue et dans chaque fiche). Jamais bloquant, comme invalidatePublicEvent.
 */
export function invalidateCategories(why: string): void {
    try {
        noteTagInvalidated(CATEGORIES_TAG);
        revalidateTag(CATEGORIES_TAG, { expire: 0 });
        revalidatePath('/events/[id]', 'page');
    } catch {
        console.info(`[catégories] ${why} : invalidation sans objet hors du serveur Next`);
    }
    invalidatePublicEvent(null, why);
}

// ── Gestion (super-administrateur) ───────────────────────────────────────────────────────────────────────────────

/** Refus de la base → statut HTTP (le texte français vient de la base). */
const REFUSALS: Readonly<Record<string, number>> = {
    INVALID_INPUT: 400,
    INVALID_NAME: 400,
    INVALID_SHORT_NAME: 400,
    INVALID_ICON: 400,
    INVALID_COLOR: 400,
    INVALID_PHOTO: 400,
    SUPERADMIN_ONLY: 403,
    PASSWORD_CONFIRMATION_REQUIRED: 403,
    ADMIN_CODE_CONFIRMATION_REQUIRED: 403,
    NOT_FOUND: 404,
    NAME_TAKEN: 409,
    LIMIT_REACHED: 409,
    LAST_VISIBLE: 409,
    CATEGORY_USED: 409,
    ORDER_STALE: 409,
};

/** Refus voulu, à montrer tel quel. */
export class CategoryRefusal extends Error {
    constructor(message: string, readonly code: string, readonly status: number) {
        super(message);
        this.name = 'CategoryRefusal';
    }
}

type CategoryRpc =
    | 'event_categories_admin_list' | 'event_category_create' | 'event_category_update'
    | 'event_category_set_visible' | 'event_categories_reorder' | 'event_category_delete';

async function callCategories(fn: CategoryRpc, p: Record<string, unknown>): Promise<Record<string, unknown>> {
    const { data, error } = await getServiceRoleClient().rpc(fn, { p });
    if (error) {
        if (['PGRST202', 'PGRST205', '42883', '42P01'].includes(String(error.code ?? ''))) {
            throw new CategoryRefusal('La page « Catégories » n’est pas encore disponible. Réessayez plus tard.', 'FEATURE_UNAVAILABLE', 503);
        }
        throw new Error(`${fn} : ${error.code ?? ''} ${error.message}`);
    }
    const reply = data as Record<string, unknown> | null;
    if (!reply || typeof reply !== 'object') throw new Error(`${fn} : réponse vide`);
    if (reply.ok === true) {
        if (fn !== 'event_categories_admin_list' && reply.changed !== false) invalidateCategories(fn);
        return reply;
    }
    const status = REFUSALS[String(reply.code)];
    if (!status || typeof reply.message !== 'string') throw new Error(`${fn} : refus inattendu ${JSON.stringify(reply)}`);
    throw new CategoryRefusal(reply.message, String(reply.code), status);
}

/** Preuve d'identité rendue par requireAdminIdentity (session et appareil), revérifiée par la base. */
export interface CategoryIdentity { actorId: string; sessionId: string; deviceKey: string }

const identityOf = (who: CategoryIdentity): Record<string, string> => ({ actor_id: who.actorId, session_id: who.sessionId, device_key: who.deviceKey });

export interface CategoryInput {
    name: string;
    short_name: string;
    icon: string;
    color: string;
    photo_url: string | null;
}

export async function adminListCategories(actorId: string): Promise<AdminEventCategory[]> {
    const reply = await callCategories('event_categories_admin_list', { actor_id: actorId });
    return ((reply.categories ?? []) as CategoryRow[]).map((r) => ({
        ...toCategory(r), eventsTotal: Number(r.events_total ?? 0), eventsUpcoming: Number(r.events_upcoming ?? 0),
    }));
}

export async function adminCreateCategory(who: CategoryIdentity, input: CategoryInput): Promise<EventCategory> {
    const reply = await callCategories('event_category_create', { ...identityOf(who), ...input });
    return toCategory(reply.category as CategoryRow);
}

export async function adminUpdateCategory(who: CategoryIdentity, id: string, input: CategoryInput): Promise<EventCategory> {
    const reply = await callCategories('event_category_update', { ...identityOf(who), ...input, id });
    return toCategory(reply.category as CategoryRow);
}

export async function adminSetCategoryVisible(who: CategoryIdentity, id: string, visible: boolean): Promise<EventCategory> {
    const reply = await callCategories('event_category_set_visible', { ...identityOf(who), id, is_visible: visible });
    return toCategory(reply.category as CategoryRow);
}

export async function adminReorderCategories(who: CategoryIdentity, ids: string[]): Promise<{ changed: boolean }> {
    const reply = await callCategories('event_categories_reorder', { ...identityOf(who), ids });
    return { changed: reply.changed === true };
}

/** Supprime une catégorie jamais utilisée ; rend l'adresse de sa photo, à effacer du stockage. */
export async function adminDeleteCategory(who: CategoryIdentity, id: string): Promise<{ photoUrl: string | null }> {
    const reply = await callCategories('event_category_delete', { ...identityOf(who), id });
    return { photoUrl: typeof reply.photo_url === 'string' ? reply.photo_url : null };
}
