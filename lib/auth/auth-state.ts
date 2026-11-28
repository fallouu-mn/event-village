/**
 * Lot « poids 2 » — événements de la session pour AuthProvider, sans charger le client Supabase avant l'affichage.
 *
 * Même contrat que client.auth.onAuthStateChange (mêmes événements, même forme de retour), en deux temps :
 *
 *  1. Tout de suite, d'après le cookie de session (lib/auth/cookie-session.ts), ce que la bibliothèque annonçait au
 *     chargement : session lisible et jeton valable encore plus de 10 s → SIGNED_IN puis INITIAL_SESSION (ordre
 *     d'auth-js : _recoverAndRefresh puis _emitInitialSession) ; aucun cookie de session → INITIAL_SESSION sans session.
 *     Cookie illisible ou jeton à moins de 10 s de son échéance : rien d'annoncé ici, le client est chargé tout de suite et
 *     ses propres événements font foi (comportement d'avant le lot).
 *  2. Dès que le client existe (chargé par n'importe qui : ce module après l'affichage, le temps réel, la connexion), ses
 *     événements sont relayés tels quels (TOKEN_REFRESHED, SIGNED_OUT d'un autre onglet, USER_UPDATED…), dans l'ordre.
 *     Seul son INITIAL_SESSION est rapproché de ce qui a déjà été annoncé : autre compte que celui annoncé → SIGNED_IN ;
 *     plus de compte alors qu'un compte était annoncé ET plus aucun cookie de session → SIGNED_OUT (la session a été
 *     close entre-temps, par exemple dans un autre onglet : l'écran « déconnecté » et les purges s'appliquent comme avant).
 *     Plus de compte avec un cookie encore là (jeton non renouvelable sans réseau) : INITIAL_SESSION sans session, comme
 *     avant le lot, sans purge (les billets hors ligne restent).
 *
 * Quand le client est-il chargé ? Session présente : après l'affichage (afterDisplay), et au plus tard 90 s avant l'échéance
 * du jeton (marge de renouvellement d'auth-js), ou au retour du réseau. Visiteur : jamais par ce module, sauf si un cookie
 * de session apparaît (connexion dans un autre onglet), vu au retour sur l'onglet.
 *
 * Autres onglets : tant que le client n'est pas chargé, ce module écoute lui-même le canal d'auth-js (BroadcastChannel nommé
 * comme la clé de stockage, messages { event, session } de GoTrueClient._notifyAllSubscribers) : SIGNED_OUT d'un autre
 * onglet est relayé tout de suite ; toute autre annonce (connexion, renouvellement) fait charger le client, qui relit le
 * cookie. Une fois le client chargé, c'est lui qui écoute ce canal (canal de ce module fermé). Sans réseau, aucun
 * téléchargement n'est tenté (page hors ligne : aucun morceau demandé), il l'est au retour du réseau.
 *
 * Rien ici n'accorde de droit : le serveur vérifie chaque requête (middleware, routes), et le profil comme les rôles ne
 * viennent que de /api/auth/me (AuthProvider).
 */
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { afterDisplay, loadBrowserClient, onBrowserClientReady, peekBrowserClient, type BrowserClient } from '@/lib/supabase/browser';
import { readCookieSession, sessionRemainingMs, sessionStorageKey, type CookieSession } from '@/lib/auth/cookie-session';

export type AuthStateListener = (event: AuthChangeEvent, session: Session | null) => void | Promise<void>;

/** En deçà, le jeton du cookie n'est pas annoncé : le client est chargé tout de suite et le renouvelle (ou refuse). */
export const FAST_PATH_MIN_MS = 10_000;
/** Marge de renouvellement d'auth-js (EXPIRY_MARGIN_MS = 3 × 30 s) : le client doit être chargé avant. */
export const REFRESH_MARGIN_MS = 90_000;

/**
 * Événement du client à relayer, rapproché de ce qui a déjà été annoncé (seul INITIAL_SESSION est concerné) :
 * `announced` : compte annoncé (undefined : rien encore ; null : sans compte) ; `cookie` : état du cookie de session à cet
 * instant. Autre compte → SIGNED_IN ; plus de compte, un compte annoncé et plus aucun cookie → SIGNED_OUT ; sinon inchangé.
 */
export function relayedEvent(
    event: AuthChangeEvent,
    userId: string | null,
    announced: string | null | undefined,
    cookie: CookieSession['kind'],
): AuthChangeEvent {
    if (event !== 'INITIAL_SESSION' || announced === undefined) return event;
    if (userId && userId !== announced) return 'SIGNED_IN';
    if (!userId && announced && cookie === 'none') return 'SIGNED_OUT';
    return event;
}

function loadClient(reason: string): void {
    // Sans réseau : rien n'est demandé (le morceau n'est pas dans le cache de la page hors ligne) ; écouteur « online »
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    loadBrowserClient().catch((err: unknown) => {
        // Nouvel essai au retour du réseau (écouteur « online » ci-dessous) ou au prochain besoin
        console.warn(`[auth-state] client de la session non chargé (${reason}) :`, err instanceof Error ? err.message : String(err));
    });
}

function onAuthStateChange(listener: AuthStateListener): { data: { subscription: { unsubscribe: () => void } } } {
    let active = true;
    /** Compte annoncé en dernier (undefined : rien d'annoncé encore ; null : annoncé sans compte). */
    let announced: string | null | undefined;
    const cleanups: Array<() => void> = [];
    // Un événement à la fois, dans l'ordre (auth-js attend chaque abonné avant l'événement suivant)
    let chain: Promise<void> = Promise.resolve();
    const deliver = (event: AuthChangeEvent, session: Session | null): Promise<void> => {
        announced = session?.user?.id ?? null;
        chain = chain
            .then(() => (active ? listener(event, session) : undefined))
            .catch((err: unknown) => {
                console.error('[auth-state] écouteur de la session :', err);
            });
        return chain;
    };

    // Canal d'auth-js entre onglets, écouté ici tant que le client n'est pas chargé
    let channel: BroadcastChannel | null = null;
    const closeChannel = (): void => {
        channel?.close();
        channel = null;
    };

    const attach = (client: BrowserClient): void => {
        closeChannel(); // le client écoute désormais lui-même les autres onglets
        if (!active) return;
        const { data } = client.auth.onAuthStateChange((event: AuthChangeEvent, session: Session | null) => {
            if (!active) return undefined;
            const cookie = event === 'INITIAL_SESSION' ? readCookieSession().kind : 'session';
            return deliver(relayedEvent(event, session?.user?.id ?? null, announced, cookie), session);
        });
        cleanups.push(() => data.subscription.unsubscribe());
    };

    const initial = readCookieSession();
    const fromCookie = initial.kind === 'session' && sessionRemainingMs(initial.session) > FAST_PATH_MIN_MS;
    if (initial.kind === 'session' && fromCookie) {
        const session = initial.session;
        void deliver('SIGNED_IN', session);
        void deliver('INITIAL_SESSION', session);
        // Client chargé après l'affichage, au plus tard 90 s avant l'échéance du jeton (renouvellement)
        cleanups.push(afterDisplay(() => loadClient('après l’affichage')));
        const timer = setTimeout(() => loadClient('échéance du jeton'), Math.max(0, sessionRemainingMs(session) - REFRESH_MARGIN_MS));
        cleanups.push(() => clearTimeout(timer));
    } else if (initial.kind === 'none') {
        void deliver('INITIAL_SESSION', null);
    } else {
        // Cookie illisible, ou jeton presque échu : le client tranche tout de suite (renouvellement ou refus)
        loadClient(initial.kind === 'unreadable' ? 'cookie illisible' : 'jeton presque échu');
    }

    // Retour du réseau, retour sur l'onglet : client chargé si une session existe et qu'il ne l'est pas encore (échec de
    // chargement sans réseau ; connexion faite dans un autre onglet pendant la visite ; page rendue par le cache de retour
    // arrière). Session annoncée d'après le cookie : seul le retour du réseau avance le chargement (sinon après l'affichage).
    const recheck = (e: Event): void => {
        if (!active || peekBrowserClient() || document.visibilityState === 'hidden') return;
        if (e.type === 'pageshow' && !(e as PageTransitionEvent).persisted) return; // chargement normal : rien à revoir
        if (fromCookie && e.type !== 'online') return;
        if (readCookieSession().kind !== 'none') loadClient('session présente');
    };
    for (const type of ['online', 'focus', 'pageshow']) window.addEventListener(type, recheck);
    document.addEventListener('visibilitychange', recheck);
    cleanups.push(() => {
        for (const type of ['online', 'focus', 'pageshow']) window.removeEventListener(type, recheck);
        document.removeEventListener('visibilitychange', recheck);
    });

    const key = sessionStorageKey();
    if (key && typeof BroadcastChannel !== 'undefined' && !peekBrowserClient()) {
        try {
            channel = new BroadcastChannel(key);
            channel.onmessage = (message: MessageEvent<{ event?: string }>) => {
                if (!active || peekBrowserClient()) return;
                if (message.data?.event === 'SIGNED_OUT') void deliver('SIGNED_OUT', null);
                else loadClient('annonce d’un autre onglet');
            };
        } catch (err) {
            console.warn('[auth-state] canal des autres onglets indisponible :', err instanceof Error ? err.message : String(err));
        }
    }
    cleanups.push(closeChannel);

    // En dernier : si le client existe déjà, ses événements suivent ceux du cookie
    cleanups.push(onBrowserClientReady(attach));

    return {
        data: {
            subscription: {
                unsubscribe: () => {
                    active = false;
                    for (const cleanup of cleanups.splice(0)) cleanup();
                },
            },
        },
    };
}

/** Source des événements de la session d'AuthProvider (même contrat que client.auth.onAuthStateChange). */
export const authState = { onAuthStateChange };
