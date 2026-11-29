/**
 * Contre-vérification du lot « poids 2 » — faux navigateur pour un processus de scénario (tests/audit/cvpoids2/scenario.ts).
 *
 * Un processus = un onglet : modules neufs (lib/supabase/browser.ts et client.ts gardent un client unique par onglet).
 *  - document.cookie : pot de cookies d'un seul chemin « / », mêmes règles qu'un navigateur pour ce qui sert ici
 *    (écriture `nom=valeur; attributs`, effacement par Max-Age ≤ 0 ou Expires passé, lecture `n1=v1; n2=v2`) ; le mode
 *    « brut » rend un en-tête fixé tel quel (doublons, guillemets, valeurs abîmées) ;
 *  - window / document : EventTarget (online, offline, focus, pageshow, visibilitychange), location, requestIdleCallback
 *    retenu jusqu'à `releaseIdle()` (le scénario décide quand « la page est affichée et le téléphone libre ») ;
 *  - navigator.onLine commutable (`setOnline`) avec les événements online / offline ;
 *  - fetch : faux GoTrue sur http://127.0.0.1:54321 (renouvellement OK, refusé ou réseau absent ; /user ; /logout), aucune
 *    autre adresse (rien ne sort du processus) ; chaque requête notée avec son jeton (preuve « ancien jeton »).
 * Les autres onglets du même navigateur sont des clients @supabase/ssr ouverts dans ce processus (isSingleton: false) sur
 * le même pot de cookies : le BroadcastChannel de Node relie les instances d'un même processus comme des onglets.
 */
import type { Session } from '@supabase/supabase-js';

export const URL_PROJET = 'http://127.0.0.1:54321';
export const CLE_ANON = 'cle-anon-de-test';

const g = globalThis as unknown as Record<string, unknown>;

// ── Cookies ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const jar = new Map<string, string>();
/** Écritures reçues par document.cookie (texte complet), dans l'ordre. */
export const cookieWrites: string[] = [];
let rawHeader: string | null = null;

/** En-tête rendu tel quel par document.cookie (null : pot de cookies ordinaire). */
export function setRawCookieHeader(header: string | null): void {
    rawHeader = header;
}

function writeCookie(text: string): void {
    cookieWrites.push(text);
    const [pair, ...attrs] = text.split(';');
    const eq = pair.indexOf('=');
    if (eq < 0) return;
    const name = pair.slice(0, eq).trim();
    const value = pair.slice(eq + 1).trim();
    let remove = false;
    for (const a of attrs) {
        const [k, v = ''] = a.split('=');
        const key = k.trim().toLowerCase();
        if (key === 'max-age' && Number(v) <= 0) remove = true;
        if (key === 'expires' && Date.parse(v) <= Date.now()) remove = true;
    }
    if (remove) jar.delete(name);
    else jar.set(name, value);
}

const readCookies = (): string => rawHeader ?? Array.from(jar, ([n, v]) => `${n}=${v}`).join('; ');

// ── Réseau ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export type RefreshMode = 'ok' | 'refuse' | 'reseau';
export const net = { online: true, refresh: 'ok' as RefreshMode, userOk: true };
export interface Sent { t: number; method: string; url: string; bearer: string | null; body: string }
export const sent: Sent[] = [];
const t0 = Date.now();

const listeners = new EventTarget();

export function setOnline(on: boolean): void {
    net.online = on;
    (g.navigator as { onLine: boolean }).onLine = on;
    (g.window as EventTarget).dispatchEvent(new Event(on ? 'online' : 'offline'));
}

let serial = 0;
/** Session au format d'auth-js (jeton d'accès lisible : sub, exp, numéro). */
export function makeSession(userId: string, remainingS: number, label: string): Session {
    const now = Math.floor(Date.now() / 1000);
    const payload = Buffer.from(JSON.stringify({ sub: userId, exp: now + remainingS, n: label, role: 'authenticated', aud: 'authenticated' })).toString('base64url');
    return {
        access_token: `eyJhbGciOiJIUzI1NiJ9.${payload}.sig-${label}`,
        refresh_token: `refresh-${label}`,
        expires_in: remainingS,
        expires_at: now + remainingS,
        token_type: 'bearer',
        user: { id: userId, aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: { first_name: `Prénom-${userId.slice(0, 4)}` }, created_at: new Date().toISOString() },
    } as Session;
}

/** Libellé lisible d'un jeton (numéro inscrit dans le jeton d'accès ou de renouvellement). */
export function tokenLabel(token: string | null | undefined): string | null {
    if (!token) return null;
    const m = /\.sig-([^.]+)$/.exec(token) ?? /^refresh-(.+)$/.exec(token);
    if (m) return m[1];
    if (token === CLE_ANON) return 'anon';
    return `?${token.slice(0, 12)}`;
}

/** Comptes connus du faux GoTrue (jeton de renouvellement → compte). */
const refreshOwners = new Map<string, string>();
export function knowRefresh(session: Session): void {
    refreshOwners.set(session.refresh_token, session.user.id);
}

async function fakeFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const headers = new Headers(init.headers ?? (typeof input === 'object' && 'headers' in input ? (input as Request).headers : undefined));
    const auth = headers.get('authorization');
    const body = typeof init.body === 'string' ? init.body : '';
    sent.push({ t: Date.now() - t0, method: (init.method ?? 'GET').toUpperCase(), url: url.replace(URL_PROJET, ''), bearer: tokenLabel(auth?.replace(/^Bearer /, '')), body: body.replace(/"refresh_token":"([^"]+)"/, (_m, r: string) => `"refresh_token":"${tokenLabel(r)}"`) });
    if (!url.startsWith(URL_PROJET)) throw new TypeError(`banc : adresse refusée ${url}`);
    if (!net.online || (net.refresh === 'reseau' && /grant_type=refresh_token/.test(url))) throw new TypeError('Failed to fetch');
    const json = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
    if (/\/auth\/v1\/token\?grant_type=refresh_token/.test(url)) {
        const r = (JSON.parse(body || '{}') as { refresh_token?: string }).refresh_token ?? '';
        const owner = refreshOwners.get(r);
        if (net.refresh === 'refuse' || !owner) return json(400, { code: 400, error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token: Refresh Token Not Found' });
        const fresh = makeSession(owner, 600, `${tokenLabel(r)}+${++serial}`);
        knowRefresh(fresh);
        return json(200, fresh);
    }
    if (/\/auth\/v1\/user$/.test(url)) {
        return net.userOk ? json(200, { id: 'inconnu', aud: 'authenticated' }) : json(403, { code: 403, error_code: 'session_not_found', msg: 'Session from session_id claim in JWT does not exist' });
    }
    if (/\/auth\/v1\/logout/.test(url)) return new Response(null, { status: 204 });
    return json(404, { msg: 'banc : route inconnue' });
}

// ── Fenêtre, document, navigateur ──────────────────────────────────────────────────────────────────────────────────
const idleQueue: Array<() => void> = [];
let idleReleased = false;

/** « Page affichée, téléphone libre » : les rappels de requestIdleCallback retenus partent (et les suivants aussi). */
export function releaseIdle(): void {
    idleReleased = true;
    for (const cb of idleQueue.splice(0)) setTimeout(cb, 0);
}

export function installBrowser(path = '/tickets'): void {
    const w = new EventTarget() as EventTarget & Record<string, unknown>;
    const d = new EventTarget() as EventTarget & Record<string, unknown>;
    Object.defineProperty(d, 'cookie', { get: readCookies, set: writeCookie, configurable: true });
    d.visibilityState = 'visible';
    d.hidden = false;
    d.querySelector = () => null;
    d.body = {};
    w.document = d;
    w.location = new URL(`http://localhost:3000${path}`);
    w.requestIdleCallback = (cb: () => void) => {
        if (idleReleased) setTimeout(cb, 0);
        else idleQueue.push(cb);
        return idleQueue.length;
    };
    w.cancelIdleCallback = () => undefined;
    const store = new Map<string, string>();
    w.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, String(v)); }, removeItem: (k: string) => { store.delete(k); }, key: (i: number) => [...store.keys()][i] ?? null, get length() { return store.size; } };
    g.window = w;
    g.document = d;
    for (const k of ['addEventListener', 'removeEventListener', 'dispatchEvent']) g[k] = (w[k] as (...a: unknown[]) => unknown).bind(w);
    Object.defineProperty(globalThis, 'navigator', { value: { onLine: true, userAgent: 'banc-cvpoids2', language: 'fr-FR' }, configurable: true, writable: true });
    Object.defineProperty(globalThis, 'fetch', { value: fakeFetch, configurable: true, writable: true });
    void listeners;
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const since = (): number => Date.now() - t0;
