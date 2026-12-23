import { getServiceRoleClient } from '@/lib/supabase/server';

export type ConsultationKind = 'INVITES' | 'EQUIPE' | 'ABSENTS';

/**
 * Lot « Droits admin — A » (M6) — l'administration consulte les invités, l'équipe ou les absents d'un partenaire : une ligne
 * PARTNER_DATA_VIEWED au journal (une par personne, par liste et par 10 minutes : les écrans se relisent seuls). La base ignore
 * un acteur qui n'est pas administrateur. Écrite AVANT de servir la liste : sans journal, pas de liste.
 */
export async function logAdminConsultation(actorId: string, kind: ConsultationKind, object: { type: 'events' | 'partners'; id: string }): Promise<void> {
    const { data, error } = await getServiceRoleClient().rpc('admin_consultation_log', {
        p: { actor_id: actorId, kind, object_type: object.type, object_id: object.id },
    });
    if (error || (data as { ok?: boolean } | null)?.ok !== true) {
        throw new Error(`admin_consultation_log : ${error?.message ?? JSON.stringify(data)}`);
    }
}
