import { getServiceRoleClient } from '@/lib/supabase/server';
import { PARTNER_DOCUMENTS_BUCKET } from '@/lib/partners/documents';

/**
 * Lot « Légal B » (G13) — pièces des partenaires : l'ancienne pièce est effacée quand une plus récente du même type est
 * rattachée ; toutes sont effacées 1 an après la fin du partenariat (dossier refusé, ou compte du gérant anonymisé).
 * La base dit quoi retirer (retention_partner_documents_due), l'API de stockage retire les fichiers, puis la base efface
 * les lignes et vide les adresses de la fiche (retention_partner_documents_done, qui revérifie). Un échec du stockage
 * laisse les lignes : la tâche du lendemain recommence.
 */
export async function purgePartnerDocuments(now: Date = new Date()): Promise<{ files: number; uploads: number; partners: number }> {
    const supabase = getServiceRoleClient();
    const { data, error } = await supabase.rpc('retention_partner_documents_due', { p_now: now.toISOString() });
    if (error) throw new Error(`pièces à retirer : ${error.message}`);
    const rows = (data ?? []) as Array<{ kind: string; upload_id: string | null; partner_id: string; object_path: string }>;
    if (rows.length === 0) return { files: 0, uploads: 0, partners: 0 };
    const paths = Array.from(new Set(rows.map((r) => r.object_path).filter((p) => typeof p === 'string' && p.length > 0)));
    for (let i = 0; i < paths.length; i += 100) {
        const { error: rmErr } = await supabase.storage.from(PARTNER_DOCUMENTS_BUCKET).remove(paths.slice(i, i + 100));
        if (rmErr) throw new Error(`retrait des pièces : ${rmErr.message}`);
    }
    const uploadIds = rows.map((r) => r.upload_id).filter((id): id is string => typeof id === 'string');
    const partnerIds = Array.from(new Set(rows.filter((r) => r.kind === 'FIN_PARTENARIAT').map((r) => r.partner_id)));
    const { data: done, error: doneErr } = await supabase.rpc('retention_partner_documents_done', {
        p_upload_ids: uploadIds, p_partner_ids: partnerIds, p_now: now.toISOString(),
    });
    if (doneErr) throw new Error(`effacement des lignes des pièces : ${doneErr.message}`);
    const d = (done ?? {}) as { uploads?: number; partners?: number };
    return { files: paths.length, uploads: Number(d.uploads ?? 0), partners: Number(d.partners ?? 0) };
}
