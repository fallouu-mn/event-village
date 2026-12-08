/**
 * Image du stockage public du projet déposée pour une fiche (`public-images/<dossier>/<partner_id>/…`), jamais le dossier
 * des affiches. Sortie telle quelle de app/api/partner/profile/route.ts au lot 13e, pour servir aussi aux photos de la
 * page publique (app/api/partner/page/media/route.ts). Règle inchangée.
 */
export function isPartnerImageUrl(url: string, partnerId: string): boolean {
    const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '');
    if (!base) return false;
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        return false;
    }
    const baseUrl = new URL(base);
    // https exigé, sauf si le projet lui-même est servi en http (base locale de développement et de test).
    if (parsed.protocol !== 'https:' && !(baseUrl.protocol === 'http:' && parsed.protocol === 'http:')) return false;
    if (parsed.origin !== baseUrl.origin) return false;
    const prefix = '/storage/v1/object/public/public-images/';
    if (!parsed.pathname.startsWith(prefix)) return false;
    // Correctifs de la contre-vérification de la finition 2a (T6) : segments lus décodés (le stockage les décode), jamais le
    // dossier des affiches events/ : une affiche citée par le profil serait effacée avec l'événement (remplacement, purge)
    const segments = parsed.pathname.slice(prefix.length).split('/').map((s) => {
        try {
            return decodeURIComponent(s);
        } catch {
            return s;
        }
    });
    return segments.length >= 3 && segments[0] !== 'events' && segments[1] === partnerId
        && !segments.includes('..') && segments.every((s) => s.length > 0 && !s.includes('/') && !s.includes('\\'));
}
