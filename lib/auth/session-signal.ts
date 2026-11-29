/**
 * Cvf2b 6.5 — session close à l'insu du navigateur (« Déconnecter tous mes appareils » depuis un autre appareil, session
 * révoquée ou expirée côté serveur). Le navigateur ne reçoit alors jamais SIGNED_OUT : au chargement suivant, le
 * middleware efface les cookies de session et la page ne voit qu'un INITIAL_SESSION sans compte. Sans ce module, les
 * billets hors ligne (codes d'entrée compris, montrés par la page publique /billet/hors-ligne), la mémoire du contrôle
 * et les brouillons du compte restaient sur le téléphone.
 *
 *  - middleware.ts : quand il efface une session (cookie de session présent dans la requête, vidé dans la réponse), il
 *    pose le signal SESSION_CLOSED_COOKIE (lisible par la page, cinq minutes) ;
 *  - components/providers/AuthProvider.tsx : sur INITIAL_SESSION sans compte, si sessionEnded() est vrai, tout est
 *    effacé (billets hors ligne, mémoire du contrôle, brouillons).
 *
 * « Session absente » veut dire : aucun cookie de session NON VIDE dans ce navigateur, ou le signal du middleware. Un
 * cookie de session présent avec une session illisible (sans réseau, jeton d'accès échu : le rafraîchissement échoue)
 * n'est PAS une fin de session : les billets hors ligne restent, c'est leur raison d'être.
 *
 * Module minuscule et sans dépendance : importé par AuthProvider (chaque page) et par le middleware.
 */

/** Signal posé par le middleware quand il efface une session (valeur « 1 »). */
export const SESSION_CLOSED_COOKIE = 'ev-session-close';

/** Cookie de session @supabase/ssr (`sb-<projet>-auth-token`, découpé en `.0`, `.1`…). */
export const SESSION_COOKIE = /^sb-.+-auth-token(?:\.\d+)?$/;

/** Lot « poids 2 », CV (T3) : la dernière fin de session vue par sessionEnded() venait-elle du signal du middleware ? */
let closedBySignal = false;

/** Signal du middleware présent (session close côté serveur), sans le consommer. Faux hors du navigateur. */
export function sessionCloseSignalled(): boolean {
    try {
        return /(?:^|;\s*)ev-session-close=1(?:;|$)/.test(document.cookie);
    } catch {
        return false;
    }
}

/**
 * Vrai quand la dernière fin de session vue par sessionEnded() venait du signal du middleware (session révoquée côté
 * serveur, « Déconnecter tous mes appareils » depuis un autre appareil) ; faux quand elle tenait seulement à l'absence de
 * cookie (cookie expiré ou effacé par le navigateur, visiteur). Décision du 29/11 (CV poids 2, T3) : les billets hors ligne
 * ne sont effacés que dans le premier cas (lib/tickets/offline-store.ts, clearOfflineStore(true)).
 */
export function sessionClosedBySignal(): boolean {
    return closedBySignal;
}

/** Décision du 29/11 (annonce après l'hydratation) : état relevé au chargement, rendu par le prochain sessionEnded(). */
let snapshot: { ended: boolean; bySignal: boolean } | null = null;

/**
 * Relève tout de suite l'état de la session (même lecture que sessionEnded(), signal consommé) pour l'annonce « aucune
 * session » faite plus tard, après l'hydratation : le prochain sessionEnded() rend cet état du chargement et non celui
 * du moment de l'annonce (un autre onglet a pu se connecter entre-temps). Comme auth-js, qui annonçait au chargement.
 */
export function snapshotSessionEnd(): void {
    snapshot = null;
    const ended = sessionEnded();
    snapshot = { ended, bySignal: closedBySignal };
}

/** Oublie un état relevé et non utilisé (abonnement retiré avant l'annonce). */
export function dropSessionEndSnapshot(): void {
    snapshot = null;
}

/**
 * Vrai quand ce navigateur n'a plus de session : signal du middleware (consommé ici), ou aucun cookie de session non
 * vide. Faux hors du navigateur. Ne lève jamais. État relevé au chargement (snapshotSessionEnd) : rendu une fois.
 */
export function sessionEnded(): boolean {
    if (snapshot) {
        const taken = snapshot;
        snapshot = null;
        closedBySignal = taken.bySignal;
        return taken.ended;
    }
    try {
        const signalled = sessionCloseSignalled();
        closedBySignal = signalled;
        if (signalled) document.cookie = `${SESSION_CLOSED_COOKIE}=; path=/; max-age=0`;
        // Cookie de session non vide (même règle que SESSION_COOKIE, valeur en plus)
        return signalled || !/(?:^|;\s*)sb-[^=;]+-auth-token(?:\.\d+)?=[^;]/.test(document.cookie);
    } catch {
        return false;
    }
}
