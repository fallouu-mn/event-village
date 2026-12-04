/**
 * Complément 2 du lot 13b — réglage « Page publique des offres visible » (subscription_settings.public_offers_visible,
 * vrai par défaut). Lu au rôle de service seulement. Réglage illisible (base en panne, migration pas encore appliquée) :
 * la page reste visible, comme avant le réglage, et l'erreur est journalisée.
 */
import { getServiceRoleClient } from '@/lib/supabase/server';

export async function publicOffersVisible(): Promise<boolean> {
    const { data, error } = await getServiceRoleClient()
        .from('subscription_settings')
        .select('public_offers_visible')
        .eq('id', true)
        .maybeSingle();
    if (error) {
        console.error('[offres] réglage de visibilité illisible :', error.message);
        return true;
    }
    const row = data as { public_offers_visible?: unknown } | null;
    return row?.public_offers_visible !== false;
}
