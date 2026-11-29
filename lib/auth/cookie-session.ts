/**
 * Lot « poids 2 » — session du navigateur lue dans son cookie, sans le client Supabase.
 *
 * Le cookie de session est celui que @supabase/ssr écrit et relit (createBrowserClient, cookies de document.cookie) :
 * nom `sb-<projet>-auth-token` (projet : premier mot de l'hôte de NEXT_PUBLIC_SUPABASE_URL, règle de supabase-js),
 * découpé en `.0`, `.1`… au-delà de 3 180 caractères, valeur `base64-<base64url du JSON>` (encodage par défaut de
 * @supabase/ssr 0.12) ou JSON brut. Même lecture que la bibliothèque (cookie entier d'abord, sinon les morceaux dans
 * l'ordre), même contrôle que GoTrueClient._isValidSession (access_token, refresh_token, expires_at présents).
 *
 * Ce module ne fait QUE lire : il n'accorde aucun droit. Le serveur vérifie le jeton à chaque appel (middleware :
 * getUser auprès de GoTrue, routes : getServerSessionUser), et le client Supabase, chargé après l'affichage, reprend la
 * main sur la session (renouvellement, refus, déconnexion) ; lib/auth/auth-state.ts relaie ses événements.
 *
 * Module sans dépendance d'exécution (types seulement), chargé par chaque page.
 */
import type { Session } from '@supabase/supabase-js';
import { SUPABASE_URL } from '@/lib/supabase/env';

/** Préfixe de la valeur encodée par @supabase/ssr (cookieEncoding « base64url », défaut). */
const BASE64_PREFIX = 'base64-';

export type CookieSession =
    /** Aucun cookie de session (visiteur, session effacée). */
    | { kind: 'none' }
    /** Session lisible. */
    | { kind: 'session'; session: Session }
    /** Cookie de session présent mais illisible (morceaux incomplets, encodage inconnu) : le client Supabase tranche. */
    | { kind: 'unreadable' };

/** Clé de stockage de supabase-js : `sb-${hostname.split('.')[0]}-auth-token` (null si l'adresse est illisible). */
export function sessionStorageKey(url: string = SUPABASE_URL): string | null {
    try {
        return `sb-${new URL(url).hostname.split('.')[0]}-auth-token`;
    } catch {
        return null;
    }
}

/** Valeurs des cookies, décodées comme le paquet `cookie` (decodeURIComponent, valeur brute si illisible). */
function parseCookies(header: string): Map<string, string> {
    const out = new Map<string, string>();
    for (const part of header.split(';')) {
        const eq = part.indexOf('=');
        if (eq < 0) continue;
        const name = part.slice(0, eq).trim();
        if (!name || out.has(name)) continue;
        // CV poids 2 (T2) : pas de retrait des guillemets. @supabase/ssr lit la valeur telle quelle (une valeur entre
        // guillemets lui est illisible) : même lecture, jamais un compte que la bibliothèque ne lirait pas.
        let value = part.slice(eq + 1).trim();
        if (value.includes('%')) {
            try {
                value = decodeURIComponent(value);
            } catch {
                // valeur gardée telle quelle, comme le paquet cookie
            }
        }
        out.set(name, value);
    }
    return out;
}

function fromBase64Url(input: string): string {
    const b64 = input.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function isSession(value: unknown): value is Session {
    if (!value || typeof value !== 'object') return false;
    const s = value as Record<string, unknown>;
    const user = s.user as Record<string, unknown> | undefined;
    return typeof s.access_token === 'string' && s.access_token.length > 0
        && typeof s.refresh_token === 'string' && s.refresh_token.length > 0
        && typeof s.expires_at === 'number' && Number.isFinite(s.expires_at)
        && !!user && typeof user === 'object' && typeof user.id === 'string' && user.id.length > 0;
}

/**
 * Session de ce navigateur d'après son cookie (`cookieHeader` : document.cookie par défaut). Ne lève jamais ; hors du
 * navigateur : « none ».
 */
export function readCookieSession(cookieHeader?: string, url: string = SUPABASE_URL): CookieSession {
    let header: string;
    try {
        header = cookieHeader ?? (typeof document === 'undefined' ? '' : document.cookie);
    } catch {
        return { kind: 'unreadable' };
    }
    const key = sessionStorageKey(url);
    const cookies = parseCookies(header);
    const anySessionCookie = [...cookies].some(([name, value]) => value !== '' && /^sb-.+-auth-token(?:\.\d+)?$/.test(name));
    if (!key) return anySessionCookie ? { kind: 'unreadable' } : { kind: 'none' };

    // combineChunks de @supabase/ssr : le cookie entier, sinon `.0`, `.1`… jusqu'au premier absent
    let raw = cookies.get(key) || '';
    if (!raw) {
        const parts: string[] = [];
        for (let i = 0; ; i++) {
            const chunk = cookies.get(`${key}.${i}`);
            if (!chunk) break;
            parts.push(chunk);
        }
        raw = parts.join('');
    }
    if (!raw) return anySessionCookie ? { kind: 'unreadable' } : { kind: 'none' };

    try {
        const json = raw.startsWith(BASE64_PREFIX) ? fromBase64Url(raw.slice(BASE64_PREFIX.length)) : raw;
        const parsed: unknown = JSON.parse(json);
        return isSession(parsed) ? { kind: 'session', session: parsed } : { kind: 'unreadable' };
    } catch {
        return { kind: 'unreadable' };
    }
}

/** Millisecondes avant l'échéance du jeton d'accès (négatif : échu). */
export function sessionRemainingMs(session: Session, now: number = Date.now()): number {
    return (session.expires_at ?? 0) * 1000 - now;
}
