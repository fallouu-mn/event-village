/**
 * Sécurité (déconnexion sans réseau) — « Se déconnecter » ferme TOUJOURS la session sur ce téléphone, tout de suite, avec
 * ou sans réseau ; la révocation côté serveur est tentée, et refaite au retour du réseau tant que les jetons restent en
 * mémoire (jamais écrits dans un stockage). Page rechargée ou fermée avant : révocation abandonnée, plus personne n'a les
 * jetons sur ce téléphone.
 *
 * Pourquoi pas auth.signOut : sans réseau, avec un jeton d'accès échu (plus d'une heure), auth-js tente d'abord de le
 * rafraîchir (jusqu'à 25 s d'essais), échoue et rend une erreur SANS effacer la session (GoTrueClient, _signOut). Les
 * cookies restaient ; au retour du réseau, le middleware rouvrait le compte pour la personne suivante.
 *
 * Module chargé par chaque page (components/providers/AuthProvider.tsx). Lot « poids 2 » : sans aucune dépendance (adresse
 * et clé publique lues dans lib/supabase/env.ts) ; le client Supabase, chargé plus tard, est passé par l'appelant quand il
 * existe déjà.
 */
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '@/lib/supabase/env';
import { sessionStorageKey } from '@/lib/auth/cookie-session';

/** Jetons gardés en mémoire pour la révocation côté serveur. */
export interface HeldTokens {
    access: string;
    refresh: string;
    /** « Déconnecter tous mes appareils » : toutes les sessions du compte (route /api/auth/sign-out-global, journalisée). */
    everywhere: boolean;
}

/**
 * Efface la session de ce navigateur sans réseau, et ne lève jamais : _removeSession d'auth-js (méthode interne, comportement
 * verrouillé par tests/parcours/securite-deconnexion.test.ts avec la vraie bibliothèque) efface tous les morceaux du cookie
 * de session et émet SIGNED_OUT dans cet onglet (purges d'AuthProvider, temps réel remis sur la clé anonyme) et dans les
 * autres ; filet : tout cookie « sb-…-auth-token… » restant est effacé. Lot « poids 2 » : `auth` vaut null quand le client
 * n'est pas encore chargé ; seul le filet agit alors (cookies effacés tout de suite).
 */
export async function dropLocalSession(auth: unknown): Promise<void> {
    try {
        await (auth as { _removeSession?: () => Promise<void> } | null)?._removeSession?.();
    } catch {
        // un abonné a levé : le stockage est déjà vidé (filet ci-dessous pour tout autre cas)
    }
    clearSessionCookies();
}

/** Filet : tout cookie « sb-…-auth-token… » encore lisible par la page est effacé. Ne lève jamais. */
function clearSessionCookies(): void {
    if (typeof document === 'undefined') return;
    for (const c of document.cookie.split(';')) {
        const name = c.split('=')[0].trim();
        if (/^sb-.+-auth-token/.test(name)) document.cookie = `${name}=; path=/; max-age=0`;
    }
}

/** Attente la plus longue de la réponse de /api/auth/sign-out-here (réseau présent mais lent) avant le message. */
export const EXPIRE_WAIT_MS = 2_000;

/**
 * Correctif « déconnexion sans client » (09/12/2026) — après dropLocalSession, les cookies de session sont effacés par le
 * serveur (POST /api/auth/sign-out-here, Set-Cookie de durée nulle), puis de nouveau par la page ; l'appelant n'affiche
 * « Vous êtes déconnecté de ce téléphone. » qu'ensuite. Un effacement par document.cookie n'est pas attendu par le
 * navigateur : runs 1079 et 1080, message affiché alors que sb-…-auth-token.0 et .1 restaient (client refusé,
 * e2e/cv-poids2.spec.ts, test 4) ; les cookies d'une réponse, eux, sont enregistrés avant que la page ne la reçoive.
 * Sans réseau (navigator.onLine faux) : aucune attente, le filet de la page suffit ; réseau lent : EXPIRE_WAIT_MS au plus.
 * Ne lève jamais.
 */
export async function expireSessionCookies(): Promise<void> {
    if (typeof fetch === 'function' && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        const stop = new AbortController();
        const timer = setTimeout(() => stop.abort(), EXPIRE_WAIT_MS);
        try {
            await fetch('/api/auth/sign-out-here', { method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: stop.signal });
        } catch {
            // réseau absent ou trop lent : le filet de la page reste
        } finally {
            clearTimeout(timer);
        }
    }
    clearSessionCookies();
}

/**
 * Lot « poids 2 » — client Supabase pas encore chargé dans cet onglet : SIGNED_OUT annoncé aux autres onglets par le canal
 * d'auth-js (BroadcastChannel nommé comme la clé de stockage, même message que GoTrueClient._notifyAllSubscribers :
 * { event, session }), comme le faisait _removeSession. Les onglets dont le client est chargé le reçoivent par auth-js ;
 * les autres, par lib/auth/auth-state.ts. Ne lève jamais.
 */
export function announceSignedOut(): void {
    try {
        const key = sessionStorageKey();
        if (!key || typeof BroadcastChannel === 'undefined') return;
        const channel = new BroadcastChannel(key);
        channel.postMessage({ event: 'SIGNED_OUT', session: null });
        channel.close();
    } catch (err) {
        console.warn('[sign-out-here] autres onglets non prévenus :', err instanceof Error ? err.message : String(err));
    }
}

/**
 * Notifications (lot 6, contrat F4) : l'abonnement de ce navigateur est retiré, sans réseau ; ne lève jamais. Pas de retrait
 * côté serveur ici : la session est déjà effacée (la route le refuserait) ; l'abonnement resté côté serveur est supprimé au
 * premier envoi refusé par le service push (404 ou 410, lib/push/client.ts). Ici plutôt que detachPushSubscription : le
 * module des notifications reste hors du JavaScript de chaque page.
 */
export async function unsubscribePush(): Promise<void> {
    try {
        const reg = await navigator.serviceWorker?.getRegistration();
        await (await reg?.pushManager.getSubscription())?.unsubscribe();
    } catch {
        // pas de service worker, ou abonnement déjà retiré : rien à faire
    }
}

/**
 * Révocation côté serveur avec les jetons gardés : jeton d'accès encore valable → déconnexion ; refusé (échu) → nouveau
 * jeton par le jeton de rafraîchissement (même session), puis déconnexion. « fait » : révoquée, ou plus rien à révoquer (jeton
 * de rafraîchissement refusé : session déjà close) ; « reseau » : à refaire (réseau absent, serveur indisponible). Les
 * jetons les plus récents sont gardés dans `t` pour l'essai suivant.
 */
export async function revokeHeld(t: HeldTokens): Promise<'fait' | 'reseau'> {
    try {
        for (let renewed = false; ; renewed = true) {
            const res = t.everywhere
                ? await fetch('/api/auth/sign-out-global', { method: 'POST', headers: { authorization: `Bearer ${t.access}` } })
                : await fetch(`${SUPABASE_URL}/auth/v1/logout?scope=local`, {
                    method: 'POST', headers: { apikey: SUPABASE_ANON_KEY, authorization: `Bearer ${t.access}` },
                });
            if (res.ok) return 'fait';
            if (res.status >= 500) return 'reseau';
            if (renewed || (res.status !== 401 && res.status !== 403)) return 'fait';
            const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
                method: 'POST',
                headers: { apikey: SUPABASE_ANON_KEY, 'content-type': 'application/json' },
                body: JSON.stringify({ refresh_token: t.refresh }),
            });
            if (!r.ok) return r.status >= 500 ? 'reseau' : 'fait';
            const s = (await r.json()) as { access_token: string; refresh_token: string };
            t.access = s.access_token;
            t.refresh = s.refresh_token;
        }
    } catch {
        return 'reseau';
    }
}

let held: HeldTokens | null = null;
let then: () => void = () => {};
let timer: ReturnType<typeof setTimeout> | undefined;
let tries = 0;

/** Retour du réseau : nouvel essai tout de suite, puis de nouveau rapprochés (le réseau peut mettre un instant à servir). */
const onOnline = () => {
    tries = 0;
    void retryRevocation();
};

/**
 * Un essai de révocation des jetons gardés. Échec (réseau absent ou pas encore prêt, serveur indisponible) : refait au
 * retour du réseau (événement « online ») et par une attente qui double, de 1 s à 30 s au plus (un réseau présent mais
 * sans données ne déclenche pas « online »). Fait (ou rien à révoquer) : `then` (écran de connexion). Exporté pour les tests.
 */
export async function retryRevocation(): Promise<void> {
    clearTimeout(timer);
    removeEventListener('online', onOnline);
    if (held ? (await revokeHeld(held)) === 'reseau' : !navigator.onLine) {
        addEventListener('online', onOnline, { once: true });
        timer = setTimeout(retryRevocation, Math.min(30_000, 1_000 * 2 ** tries++));
        return;
    }
    held = null;
    then();
}

/** Garde les jetons (null : rien à révoquer) et tente la révocation tout de suite ; `next` : une fois faite. */
export function revokeSoon(tokens: HeldTokens | null, next: () => void): void {
    held = tokens;
    then = next;
    tries = 0;
    void retryRevocation();
}
