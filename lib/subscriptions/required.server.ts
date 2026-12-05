/**
 * Ajustements du cahier (décision de Fallou du 05/12, point 1) — réglage « Abonnement obligatoire »
 * (subscription_settings.subscription_required, COUPÉ par défaut). Lu au rôle de service seulement, pour l'écran du
 * super-administrateur. Une lecture en échec lève une erreur (la route répond 500) : jamais une valeur devinée.
 * Le blocage lui-même est décidé par la base (private.subscription_blocked, public.subscription_state).
 */
import { getServiceRoleClient } from '@/lib/supabase/server';

export async function subscriptionRequired(): Promise<boolean> {
    const { data, error } = await getServiceRoleClient()
        .from('subscription_settings')
        .select('subscription_required')
        .eq('id', true)
        .maybeSingle();
    if (error) throw new Error(`réglage « abonnement obligatoire » illisible : ${error.message}`);
    const row = data as { subscription_required?: unknown } | null;
    if (typeof row?.subscription_required !== 'boolean') throw new Error('réglage « abonnement obligatoire » absent');
    return row.subscription_required;
}
