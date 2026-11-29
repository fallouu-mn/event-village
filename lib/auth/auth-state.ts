/**
 * Lot « poids 2 » — événements de la session pour AuthProvider, sans charger le client Supabase avant l'affichage.
 *
 * Même contrat que client.auth.onAuthStateChange (mêmes événements, même forme de retour), en deux temps :
 *
 *  1. Juste après l'hydratation (afterHydration : page chargée, premier moment libre ; décision du 29/11), d'après le
 *     cookie de session (lib/auth/cookie-session.ts), ce que la bibliothèque annonçait au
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
import { dropSessionEndSnapshot, sessionCloseSignalled, snapshotSessionEnd } from '@/lib/auth/session-signal';

export type AuthStateListener = (event: AuthChangeEvent, session: Session | null) => void | Promise<void>;

/** En deçà, le jeton du cookie n'est pas annoncé : le client est chargé tout de suite et le renouvelle (ou refuse). */
export const FAST_PATH_MIN_MS = 10_000;
/** Marge de renouvellement d'auth-js (EXPIRY_MARGIN_MS = 3 × 30 s) : le client doit être chargé avant. */
export const REFRESH_MARGIN_MS = 90_000;

/**
 * Événement du client à relayer, rapproché de ce qui a déjà été annoncé (seul INITIAL_SESSION est concerné) :
 * `announced` : compte annoncé (undefined : rien encore ; null : sans compte) ; `cookie` : état du cookie de session à cet
 * instant ; `closed` : signal du middleware présent (session close par le serveur). Autre compte → SIGNED_IN ; plus de
 * compte, un compte annoncé, plus aucun cookie ET signal du serveur → SIGNED_OUT ; sinon inchangé.
 * Décision du 29/11 (CV poids 2, T3) : un cookie simplement disparu (échu, effacé par le navigateur) n'est pas une
 * déconnexion : INITIAL_SESSION sans session, comme le faisait auth-js, et les billets hors ligne restent.
 */
export function relayedEvent(
    event: AuthChangeEvent,
    userId: string | null,
    announced: string | null | undefined,
    cookie: CookieSession['kind'],
    closed = false,
): AuthChangeEvent {
    if (event !== 'INITIAL_SESSION' || announced === undefined) return event;
    if (userId && userId !== announced) return 'SIGNED_IN';
    if (!userId && announced && cookie === 'none' && closed) return 'SIGNED_OUT';
    return event;
}

/** Événements que GoTrueClient diffuse entre onglets (_notifyAllSubscribers) et que le relais reprend tels quels. */
const RELAYED_EVENTS = new Set<string>(['SIGNED_IN', 'SIGNED_OUT', 'TOKEN_REFRESHED', 'USER_UPDATED', 'INITIAL_SESSION', 'PASSWORD_RECOVERY', 'MFA_CHALLENGE_VERIFIED']);

/** Message du canal d'auth-js : { event, session } (session nulle, ou avec un jeton et un compte). Null si la forme est autre. */
export function channelMessage(data: unknown): { event: AuthChangeEvent; session: Session | null } | null {
    if (!data || typeof data !== 'object') return null;
    const { event, session } = data as { event?: unknown; session?: unknown };
    if (typeof event !== 'string' || !RELAYED_EVENTS.has(event)) return null;
    if (session === null || session === undefined) return { event: event as AuthChangeEvent, session: null };
    const s = session as { access_token?: unknown; user?: { id?: unknown } };
    if (typeof s.access_token !== 'string' || typeof s.user?.id !== 'string') return null;
    return { event: event as AuthChangeEvent, session: session as Session };
}

type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };

/** Au plus, attente du moment libre avant l'annonce faite d'après le cookie (page jamais libre : animations, minuteries). */
export const ANNOUNCE_IDLE_TIMEOUT_MS = 2_000;

/**
 * Décision du 29/11 (option 1) : les annonces faites d'après le cookie partent APRÈS l'hydratation, jamais pendant le
 * premier rendu. La page doit être entièrement chargée (événement « load » : document lu ET tous ses scripts exécutés,
 * morceaux de la page compris, donc toutes ses parties hydratées avec l'état initial d'AuthProvider, identique au
 * serveur), puis le premier moment libre (requestIdleCallback, 2 s au plus ; sans requestIdleCallback : 50 ms).
 * Run 916 : avec DOMContentLoaded seul, l'annonce tombait avant un morceau de page retardé et déclenchait l'erreur React
 * n° 418 (rejeu d'une partie encore suspendue). Rend l'annulation.
 */
export function afterHydration(run: () => void): () => void {
    let cancelled = false;
    let idleId: number | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const w = window as IdleWindow;
    const fire = (): void => {
        if (!cancelled) run();
    };
    const idle = (): void => {
        if (cancelled) return;
        if (typeof w.requestIdleCallback === 'function') idleId = w.requestIdleCallback(fire, { timeout: ANNOUNCE_IDLE_TIMEOUT_MS });
        else timer = setTimeout(fire, 50);
    };
    const loading = typeof document !== 'undefined' && (document.readyState === 'loading' || document.readyState === 'interactive');
    if (loading) window.addEventListener('load', idle, { once: true });
    else idle();
    return () => {
        cancelled = true;
        if (loading) window.removeEventListener('load', idle);
        clearTimeout(timer);
        if (idleId !== null && typeof w.cancelIdleCallback === 'function') w.cancelIdleCallback(idleId);
    };
}

/** Attente avant un nouvel essai de chargement du client : 1 s, 2 s, 4 s… jusqu'à 30 s. */
export function retryDelayMs(failures: number): number {
    return Math.min(30_000, 1_000 * 2 ** Math.max(0, failures - 1));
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

    // Chargement du client : sans réseau, rien n'est demandé (le morceau n'est pas dans le cache de la page hors ligne) ;
    // échec (réseau présent sans données, morceau retiré par un déploiement) : nouvel essai après une attente qui double,
    // au retour du réseau et au retour sur l'onglet (CV poids 2, T4). Tant que rien n'est annoncé, « aucune session »
    // est annoncé, comme le faisait auth-js après ses essais (T1) : aucune purge des billets (le cookie est là).
    let failures = 0;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    // Décision du 29/11 : l'annonce faite d'après le cookie attend la fin de l'hydratation (afterHydration). Si un autre
    // événement arrive avant (autre onglet, client chargé), elle part juste AVANT lui : même ordre qu'avant, rien de perdu.
    let pending: (() => void) | null = null;
    const flushPending = (): void => {
        const announce = pending;
        pending = null;
        if (active) announce?.();
    };
    const announceLater = (announce: () => void): void => {
        pending = announce;
        cleanups.push(afterHydration(flushPending));
    };
    const announceNoSession = (): void => {
        if (!active || announced !== undefined || pending) return;
        announceLater(() => {
            if (announced === undefined) void deliver('INITIAL_SESSION', null);
        });
    };
    const tryLoad = (reason: string): void => {
        if (!active || peekBrowserClient()) return;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            announceNoSession();
            return;
        }
        loadBrowserClient()
            .then(() => {
                failures = 0;
            })
            .catch((err: unknown) => {
                console.warn(`[auth-state] client de la session non chargé (${reason}) :`, err instanceof Error ? err.message : String(err));
                if (!active) return;
                failures += 1;
                announceNoSession();
                clearTimeout(retryTimer);
                retryTimer = setTimeout(() => {
                    if (document.visibilityState !== 'hidden') tryLoad('nouvel essai');
                }, retryDelayMs(failures));
            });
    };
    cleanups.push(() => clearTimeout(retryTimer));

    const attach = (client: BrowserClient): void => {
        closeChannel(); // le client écoute désormais lui-même les autres onglets
        if (!active) return;
        const { data } = client.auth.onAuthStateChange((event: AuthChangeEvent, session: Session | null) => {
            if (!active) return undefined;
            flushPending(); // annonce du cookie encore en attente : avant les événements du client
            const cookie = event === 'INITIAL_SESSION' ? readCookieSession().kind : 'session';
            const closed = event === 'INITIAL_SESSION' && sessionCloseSignalled();
            return deliver(relayedEvent(event, session?.user?.id ?? null, announced, cookie, closed), session);
        });
        cleanups.push(() => data.subscription.unsubscribe());
    };

    const initial = readCookieSession();
    const fromCookie = initial.kind === 'session' && sessionRemainingMs(initial.session) > FAST_PATH_MIN_MS;
    if (initial.kind === 'session' && fromCookie) {
        const session = initial.session;
        // Décision du 29/11 : annoncé après l'hydratation, au premier moment libre (ou juste avant tout autre événement)
        announceLater(() => {
            void deliver('SIGNED_IN', session);
            void deliver('INITIAL_SESSION', session);
        });
        // Client chargé après l'affichage, au plus tard 90 s avant l'échéance du jeton (renouvellement)
        cleanups.push(afterDisplay(() => tryLoad('après l’affichage')));
        const timer = setTimeout(() => tryLoad('échéance du jeton'), Math.max(0, sessionRemainingMs(session) - REFRESH_MARGIN_MS));
        cleanups.push(() => clearTimeout(timer));
    } else if (initial.kind === 'none') {
        // État de la session relevé au chargement : l'annonce faite après l'hydratation dit ce qu'auth-js disait alors
        snapshotSessionEnd();
        cleanups.push(dropSessionEndSnapshot);
        announceNoSession();
    } else {
        // Cookie illisible, ou jeton presque échu : le client tranche tout de suite (renouvellement ou refus). Sans réseau ou
        // en échec : « aucune session » annoncé (T1), le client tranche au retour du réseau.
        tryLoad(initial.kind === 'unreadable' ? 'cookie illisible' : 'jeton presque échu');
    }

    // Retour du réseau, retour sur l'onglet : client chargé si une session existe et qu'il ne l'est pas encore (échec de
    // chargement sans réseau ; connexion faite dans un autre onglet pendant la visite ; page rendue par le cache de retour
    // arrière). Session annoncée d'après le cookie : le retour du réseau, ou un chargement déjà en échec (T4), avance le
    // chargement (sinon après l'affichage).
    const recheck = (e: Event): void => {
        if (!active || peekBrowserClient() || document.visibilityState === 'hidden') return;
        if (e.type === 'pageshow' && !(e as PageTransitionEvent).persisted) return; // chargement normal : rien à revoir
        if (fromCookie && e.type !== 'online' && failures === 0) return;
        if (readCookieSession().kind !== 'none') tryLoad('session présente');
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
            // CV poids 2 (T4) : chaque annonce est relayée telle quelle, comme auth-js le fait lui-même
            // (GoTrueClient : _notifyAllSubscribers(event.data.event, event.data.session, false)) ; puis le client est chargé
            channel.onmessage = (message: MessageEvent<unknown>) => {
                if (!active || peekBrowserClient()) return;
                const m = channelMessage(message.data);
                if (!m) return;
                flushPending(); // annonce du cookie encore en attente : avant celle de l'autre onglet
                void deliver(m.event, m.session);
                if (m.event !== 'SIGNED_OUT') tryLoad('annonce d’un autre onglet');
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
