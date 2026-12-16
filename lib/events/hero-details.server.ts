import { invalidationSafeCache } from '@/lib/cache/invalidation-safe-cache.server';
import { PUBLIC_REVALIDATE_SECONDS } from '@/lib/events/catalog-cache.server';
import { heroDetails, type HeroDetails, type HeroTicketRow } from '@/lib/events/hero-details';
import { getServiceRoleClient } from '@/lib/supabase/server';

/**
 * Accueil v3 — descriptions et catégories des seules sorties du bloc « À la une » (5 au plus), en une requête gardée 60 s
 * sous la même étiquette que le catalogue : un prix ou un texte changé par l'organisateur est relu aussitôt. Le catalogue
 * n'est pas alourdi. Aucune mise en avant : aucune requête.
 */
async function readHeroDetails(ids: string[]): Promise<Record<string, HeroDetails>> {
    const { data, error } = await getServiceRoleClient()
        .from('events')
        .select('id, description, ticket_categories(name, description, price, is_active, sale_online, sale_counter, total_quantity, sold_quantity, held_quantity, sale_start, sale_end)')
        .in('id', ids)
        .eq('status', 'PUBLIE');
    if (error) throw new Error(`détails des sorties à la une illisibles : ${error.code ?? ''} ${error.message}`);
    const now = Date.now();
    return Object.fromEntries(((data ?? []) as unknown as Array<{ id: string; description: string | null; ticket_categories: HeroTicketRow[] | null }>)
        .map((row) => [row.id, heroDetails(row, now)]));
}

const cached = invalidationSafeCache(readHeroDetails, ['accueil-une-details', 'v1'], { revalidate: PUBLIC_REVALIDATE_SECONDS, tags: ['catalogue-public'] });

export async function cachedHeroDetails(ids: readonly string[]): Promise<Record<string, HeroDetails>> {
    return ids.length === 0 ? {} : cached([...ids].sort());
}
