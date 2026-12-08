import { revalidatePath, revalidateTag } from 'next/cache';
import { noteTagInvalidated } from '@/lib/cache/invalidation-safe-cache.server';
import { publicPartnerPageTags } from '@/lib/partner-page/public-page.server';

/**
 * Lot 13e — après une modification de sa page par le partenaire (nom court, informations, photos, vidéos) ou d'un avis :
 * la page publique (ancien et nouveau nom) et la recherche des prestataires sont recalculées à la requête suivante.
 * Même règle que lib/events/public-cache.server.ts : appelé APRÈS l'écriture réussie, jamais bloquant ; hors du serveur
 * Next (tests en Node), rien à invalider.
 */
export function invalidatePartnerPage(why: string, ...slugs: Array<string | null | undefined>): void {
    const failed: string[] = [];
    let done = 0;
    for (const tag of publicPartnerPageTags(...slugs)) {
        try {
            noteTagInvalidated(tag);
            revalidateTag(tag, { expire: 0 });
            done += 1;
        } catch {
            failed.push(`tag:${tag}`);
        }
    }
    for (const slug of slugs) {
        if (!slug) continue;
        try {
            revalidatePath(`/p/${slug}`);
            done += 1;
        } catch {
            failed.push(`path:/p/${slug}`);
        }
    }
    if (failed.length > 0 && done === 0) {
        console.info(`[page-prestataire] ${why} : invalidation sans objet hors du serveur Next (${failed.length} entrée(s))`);
    } else if (failed.length > 0) {
        console.error(`[page-prestataire] ${why} : invalidation partielle, en échec : ${failed.join(', ')}`);
    }
}
