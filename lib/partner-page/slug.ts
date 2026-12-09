/**
 * Lot 13e (B.1) — nom court de la page publique /p/<nom>. Même règle que la base (public.partner_slug_set,
 * migration 20270215000002) pour répondre tout de suite à l'écran ; la base reste juge (unicité, verrou, ancien nom).
 *  - 3 à 40 caractères : lettres sans accent, chiffres, tirets (ni au début, ni à la fin, jamais deux de suite) ;
 *  - jamais « Event Village » sous aucune variante (règle des émetteurs du lot 13f-1) ni un mot de l'application.
 * Aucune dépendance (écran du partenaire).
 */
export const SLUG_RE = /^[a-z0-9]([a-z0-9-]{1,38})[a-z0-9]$/;

const RESERVED = new Set([
    'admin', 'administration', 'api', 'p', 'pro', 'partner', 'partenaire', 'partenaires', 'prestataire', 'prestataires',
    'support', 'aide', 'contact', 'explore', 'explorer', 'offres', 'connexion', 'inscription', 'compte', 'evenement',
    'evenements', 'events', 'billets', 'tickets', 'avis', 'moderateur', 'officiel', 'null', 'undefined',
]);

/** Lettres sans accent, minuscules, tout le reste retiré (comparaison « Event Village »). */
export function foldLetters(value: string): string {
    return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]/g, '');
}

/**
 * Saisie ramenée à la forme d'un nom court (« Chez Awa & Fils » → « chez-awa-fils »). Pendant la frappe (`typing`), un
 * tiret final est gardé : on peut écrire « chez- » avant « awa ».
 */
export function slugFromText(value: string, typing = false): string {
    const s = value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+/g, '').slice(0, 40);
    return typing ? s : s.replace(/-+$/g, '');
}

export function isReservedSlug(slug: string): boolean {
    const joined = slug.replace(/-/g, '');
    // Nom du rôle le plus élevé : même mot que la liste SQL, écrit en motif (ce n'est pas un texte affiché)
    return /events?villages?/.test(foldLetters(slug)) || RESERVED.has(joined) || /^superadmin$/.test(joined);
}

/** Message d'erreur à afficher, ou null si la forme est bonne (l'unicité est vérifiée par la base). */
export function slugProblem(slug: string): string | null {
    if (!SLUG_RE.test(slug) || slug.includes('--')) {
        return 'De 3 à 40 caractères : lettres sans accent, chiffres et tirets, sans tiret au début ni à la fin.';
    }
    if (isReservedSlug(slug)) return 'Ce nom est réservé : choisissez-en un autre.';
    return null;
}
