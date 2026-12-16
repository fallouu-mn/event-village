/**
 * Contre-vérification du lot « poids 2 » — un scénario, un onglet, un processus :
 *   node --import tsx tests/audit/cvpoids2/scenario.ts <scénario> <avant|apres>
 * Imprime une ligne « RESULTAT {json} » (événements reçus, effets d'AuthProvider, requêtes, cookies, état final).
 *
 *  - « avant » : AuthProvider de main (avant le lot) : le client Supabase créé au montage (lib/supabase/client.ts,
 *    getBrowserClient) et l'écouteur branché sur client.auth.onAuthStateChange ;
 *  - « apres » : AuthProvider du lot : écouteur branché sur authState.onAuthStateChange (lib/auth/auth-state.ts), client
 *    chargé par lib/supabase/browser.ts après l'affichage (releaseIdle) ou plus tôt.
 * L'écouteur exécuté est le VRAI texte de components/providers/AuthProvider.tsx (extrait, transpilé), avec des doublures
 * qui notent chaque effet (purges, écran « déconnecté », lecture du profil, état). Vraie bibliothèque (auth-js 2.114,
 * @supabase/ssr 0.12.5), vrais modules du lot ; seul GoTrue est simulé (navigateur.ts).
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Session } from '@supabase/supabase-js';
import {
    CLE_ANON, URL_PROJET, cookieWrites, installBrowser, jar, knowRefresh, makeSession, net, releaseIdle, sent, setOnline,
    setRawCookieHeader, since, sleep, tokenLabel,
} from './navigateur';

process.env.NEXT_PUBLIC_SUPABASE_URL = URL_PROJET;
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = CLE_ANON;

const ROOT = process.cwd();
const KEY = 'sb-127-auth-token';
export const A = 'aaaaaaaa-0000-4000-8000-00000000000a';
export const B = 'bbbbbbbb-0000-4000-8000-00000000000b';
export const C = 'cccccccc-0000-4000-8000-00000000000c';
const who = (id: string | null | undefined): string => (id == null ? '∅' : id === A ? 'A' : id === B ? 'B' : id === C ? 'C' : `?${String(id).slice(0, 8)}`);

const [name, mode] = process.argv.slice(2) as [string, 'avant' | 'apres'];
if (!name || (mode !== 'avant' && mode !== 'apres')) {
    console.error('usage : scenario.ts <scénario> <avant|apres>');
    process.exit(2);
}

// ── Écouteur réel d'AuthProvider, avec doublures ────────────────────────────────────────────────────────────────────
const events: string[] = [];
const effects: string[] = [];
const state = { user: null as string | null, token: null as string | null, profile: null as string | null, isLoading: true, signedOut: false };
let sessionEndedReal: () => boolean = () => false;

function stripComments(src: string): string {
    return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
}

async function realListener(): Promise<(event: string, s: Session | null) => Promise<void>> {
    const full = stripComments(fs.readFileSync(path.join(ROOT, 'components/providers/AuthProvider.tsx'), 'utf8').replace(/\r\n/g, '\n'));
    const at = full.search(/onAuthStateChange\(\s*async \(event: string, newSession: any\) => \{/);
    if (at < 0) throw new Error('AuthProvider : écouteur introuvable');
    const open = full.indexOf('(', at);
    let depth = 0;
    let end = open;
    for (let i = open; i < full.length; i++) {
        if (full[i] === '(') depth++;
        else if (full[i] === ')' && --depth === 0) { end = i; break; }
    }
    const text = full.slice(open + 1, end).trim().replace(/,\s*$/, '');
    const ts = await import('typescript');
    const js = ts.transpileModule(`const __ecouteur = ${text};`, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
    const scope: Record<string, unknown> = {
        lastUserIdRef: { current: null },
        appliedTokenRef: { current: null },
        // Lot « Mes billets rapide » : première annonce en transition (React l'applique ensuite, mêmes valeurs)
        firstAnnounceRef: { current: true },
        startTransition: (change: () => void) => change(),
        applyNow: (change: () => void) => change(),
        clearOfflineStore: (onlyIfPresent?: boolean) => { effects.push(`clearOfflineStore(${onlyIfPresent ? 'true' : ''})`); return Promise.resolve(true); },
        clearAllScanMemory: () => { effects.push('clearAllScanMemory()'); },
        clearAllDrafts: (uid?: string) => { effects.push(`clearAllDrafts(${uid ? who(uid) : ''})`); },
        clearPaymentHandoffs: () => { effects.push('clearPaymentHandoffs()'); },
        clearDevicePrefs: (scopeName?: string) => { effects.push(`clearDevicePrefs(${scopeName ?? ''})`); },
        setSignedOut: (v: boolean) => { state.signedOut = v; effects.push(`setSignedOut(${v})`); },
        unsubscribePush: () => { effects.push('unsubscribePush()'); return Promise.resolve(); },
        sessionEnded: () => { const r = sessionEndedReal(); effects.push(`sessionEnded()=${r}`); return r; },
        setSession: (s: Session | null) => { state.token = tokenLabel(s?.access_token); },
        setUser: (u: { id: string } | null) => { state.user = u ? who(u.id) : null; },
        fetchUserProfile: async (uid: string, s?: Session | null) => {
            effects.push(`profil(${who(uid)}, jeton ${tokenLabel(s?.access_token)})`);
            await sleep(20);
            state.profile = who(uid);
        },
        setProfile: (p: unknown) => { if (p === null) state.profile = null; },
        setPartner: () => undefined,
        setAdminPermissions: () => undefined,
        setIsLoading: (v: boolean) => { state.isLoading = v; },
    };
    const proxy = new Proxy(scope, { has: (_t, k) => typeof k === 'string' && k in scope });
    const factory = new Function('scope', `with (scope) { ${js}\n return __ecouteur; }`) as (s: unknown) => (e: string, s: Session | null) => Promise<void>;
    const inner = factory(proxy);
    return async (event, s) => {
        events.push(`${event} ${who(s?.user?.id)}${s ? ` ${tokenLabel(s.access_token)}` : ''} @${Math.round(since() / 100) / 10}s`);
        await inner(event, s);
    };
}

// ── Cookies de départ ───────────────────────────────────────────────────────────────────────────────────────────────
const encode = (s: Session | Record<string, unknown>): string => `base64-${Buffer.from(JSON.stringify(s)).toString('base64url')}`;
function putSession(s: Session): void {
    knowRefresh(s);
    jar.set(KEY, encode(s));
}

// ── Montage ─────────────────────────────────────────────────────────────────────────────────────────────────────────
let mounted: { peek: () => unknown; client: () => { auth: unknown; realtime?: { accessTokenValue?: string | null } } | null } | null = null;

async function mount(): Promise<void> {
    const listener = await realListener();
    const browser = await import('../../../lib/supabase/browser');
    if (mode === 'avant') {
        const { getBrowserClient } = await import('../../../lib/supabase/client');
        const client = getBrowserClient();
        client.auth.onAuthStateChange(listener as never);
        mounted = { peek: () => client, client: () => client as never };
    } else {
        const { authState } = await import('../../../lib/auth/auth-state');
        authState.onAuthStateChange(listener as never);
        mounted = { peek: () => browser.peekBrowserClient(), client: () => browser.peekBrowserClient() as never };
    }
}

/** Autre onglet du même navigateur : client @supabase/ssr sur le même pot de cookies, initialisé. */
async function otherTab() {
    const { createBrowserClient } = await import('@supabase/ssr');
    const other = createBrowserClient(URL_PROJET, CLE_ANON, { isSingleton: false, auth: { autoRefreshToken: false, detectSessionInUrl: false } });
    await other.auth.getSession();
    return other.auth as unknown as { _removeSession(): Promise<void>; _saveSession(s: Session): Promise<void>; _notifyAllSubscribers(e: string, s: Session | null): Promise<void> };
}

/** « Se déconnecter » de cet onglet : même suite que AuthProvider.signOut (avant : client toujours là ; après : peek). */
let signOutAt = -1;
async function signOutHere(): Promise<void> {
    const so = await import('../../../lib/auth/sign-out-here');
    signOutAt = since();
    effects.push('— bouton « Se déconnecter » —');
    state.signedOut = true; state.user = null; state.profile = null; state.token = null;
    if (mode === 'avant') {
        const { getBrowserClient } = await import('../../../lib/supabase/client');
        await so.dropLocalSession(getBrowserClient().auth);
    } else {
        const { peekBrowserClient } = await import('../../../lib/supabase/browser');
        const loaded = peekBrowserClient() as { auth: unknown } | null;
        await so.dropLocalSession(loaded?.auth ?? null);
        if (!loaded) so.announceSignedOut();
    }
}

const phases: Record<string, unknown>[] = [];
function snapshot(label: string): void {
    const c = mounted?.client();
    phases.push({
        phase: label,
        events: [...events],
        effects: [...effects],
        state: { ...state },
        clientLoaded: !!mounted?.peek(),
        realtimeToken: tokenLabel(c?.realtime?.accessTokenValue ?? null),
        cookies: [...jar.keys()].sort(),
    });
}

// ── Scénarios ───────────────────────────────────────────────────────────────────────────────────────────────────────
const scenarios: Record<string, () => Promise<void>> = {
    'session-valide': async () => {
        putSession(makeSession(A, 600, 'A1'));
        await mount(); await sleep(150); snapshot('avant l’affichage');
        releaseIdle(); await sleep(1500); snapshot('après l’affichage');
    },
    visiteur: async () => {
        await mount(); await sleep(150); releaseIdle(); await sleep(1000); snapshot('fin');
    },
    'echu-renouvele': async () => {
        putSession(makeSession(A, -60, 'A1'));
        await mount(); await sleep(1500); snapshot('fin');
    },
    'echu-refuse': async () => {
        putSession(makeSession(A, -60, 'A1')); net.refresh = 'refuse';
        await mount(); await sleep(1500); snapshot('fin');
    },
    'echu-hors-ligne': async () => {
        putSession(makeSession(A, -60, 'A1')); setOnline(false);
        await mount(); releaseIdle(); await sleep(mode === 'avant' ? 30_000 : 3_000); snapshot('hors ligne');
        setOnline(true); await sleep(1500); snapshot('retour du réseau');
    },
    'illisible-hors-ligne': async () => {
        const v = encode(makeSession(A, 600, 'A1'));
        jar.set(`${KEY}.0`, v.slice(0, 40)); setOnline(false);
        await mount(); releaseIdle(); await sleep(3_000); snapshot('hors ligne');
    },
    'autre-projet-hors-ligne': async () => {
        jar.set('sb-autreprojet-auth-token', encode(makeSession(C, 600, 'C1'))); setOnline(false);
        await mount(); releaseIdle(); await sleep(3_000); snapshot('hors ligne');
    },
    'session-valide-hors-ligne': async () => {
        putSession(makeSession(A, 600, 'A1')); setOnline(false);
        await mount(); releaseIdle(); await sleep(1500); snapshot('hors ligne');
        setOnline(true); await sleep(1500); snapshot('retour du réseau');
    },
    'presque-echu-9s': async () => {
        putSession(makeSession(A, 9, 'A1'));
        await mount(); await sleep(1500); snapshot('fin');
    },
    'presque-echu-30s': async () => {
        putSession(makeSession(A, 30, 'A1'));
        await mount(); await sleep(1500); snapshot('fin');
    },
    'echeance-sans-moment-libre': async () => {
        putSession(makeSession(A, 92, 'A1'));
        await mount(); await sleep(500); snapshot('0,5 s');
        await sleep(3_000); snapshot('3,5 s (aucun moment libre)');
    },
    'autre-onglet-deconnecte': async () => {
        putSession(makeSession(A, 600, 'A1'));
        const other = await otherTab();
        await mount(); await sleep(150);
        signOutAt = since(); effects.push('— autre onglet : « Se déconnecter » (client chargé là-bas) —');
        const so = await import('../../../lib/auth/sign-out-here');
        await so.dropLocalSession(other);
        await sleep(300); snapshot('après la déconnexion de l’autre onglet');
        releaseIdle(); await sleep(1500); snapshot('après l’affichage');
    },
    'autre-onglet-sans-client-deconnecte': async () => {
        putSession(makeSession(A, 600, 'A1'));
        await mount(); await sleep(150);
        signOutAt = since(); effects.push('— autre onglet sans client : « Se déconnecter » —');
        const so = await import('../../../lib/auth/sign-out-here');
        await so.dropLocalSession(null);
        so.announceSignedOut();
        await sleep(300); snapshot('après la déconnexion de l’autre onglet');
        releaseIdle(); await sleep(1500); snapshot('après l’affichage');
    },
    'autre-onglet-autre-compte': async () => {
        putSession(makeSession(A, 600, 'A1'));
        const other = await otherTab();
        await mount(); await sleep(150);
        effects.push('— autre onglet : connexion de B —');
        const b = makeSession(B, 600, 'B1'); knowRefresh(b);
        await other._saveSession(b);
        await other._notifyAllSubscribers('SIGNED_IN', b);
        await sleep(1500); snapshot('sans moment libre');
    },
    'visiteur-puis-connexion-autre-onglet': async () => {
        await mount(); await sleep(150);
        const other = await otherTab();
        effects.push('— autre onglet : connexion de A —');
        const a = makeSession(A, 600, 'A1'); knowRefresh(a);
        await other._saveSession(a);
        await other._notifyAllSubscribers('SIGNED_IN', a);
        await sleep(1500); snapshot('sans moment libre');
    },
    'deconnexion-ici-avant-chargement': async () => {
        putSession(makeSession(A, 600, 'A1'));
        await mount(); await sleep(150);
        await signOutHere();
        await sleep(300); snapshot('après « Se déconnecter »');
        releaseIdle(); await sleep(1500); snapshot('après l’affichage');
    },
    'deconnexion-ici-hors-ligne': async () => {
        putSession(makeSession(A, 600, 'A1'));
        await mount(); await sleep(150); releaseIdle(); await sleep(1000);
        setOnline(false);
        await signOutHere();
        await sleep(300); snapshot('après « Se déconnecter » sans réseau');
        setOnline(true); await sleep(1500); snapshot('retour du réseau');
    },
    'hors-ligne-sans-cookie': async () => {
        setOnline(false);
        await mount(); releaseIdle(); await sleep(1500); snapshot('hors ligne');
    },
    'session-close-signal': async () => {
        jar.set('ev-session-close', '1');
        await mount(); await sleep(150); releaseIdle(); await sleep(1000); snapshot('fin');
    },
    'jeton-revoque-serveur': async () => {
        const s = makeSession(A, 600, 'A1'); jar.set(KEY, encode(s)); net.userOk = false; net.refresh = 'refuse';
        await mount(); await sleep(150); releaseIdle(); await sleep(1500); snapshot('fin');
    },
    'cookie-forge': async () => {
        const s = makeSession(C, 3600, 'FORGE'); jar.set(KEY, encode({ ...s, user: { ...s.user, app_metadata: { role: 'SUPERADMIN' }, user_metadata: { role: 'ADMIN' } } }));
        await mount(); await sleep(150); releaseIdle(); await sleep(1500); snapshot('fin');
    },
};

// ── Lecture du cookie : le lot contre @supabase/ssr, en-têtes bruts ─────────────────────────────────────────────────
async function compareParsers(): Promise<void> {
    const { readCookieSession } = await import('../../../lib/auth/cookie-session');
    const { createBrowserClient } = await import('@supabase/ssr');
    const sa = makeSession(A, 600, 'A1');
    const sb = makeSession(B, 600, 'B1');
    const va = encode(sa);
    const vb = encode(sb);
    const std = (s: Session) => `base64-${Buffer.from(JSON.stringify(s)).toString('base64')}`;
    const big = encode({ ...sa, user: { ...sa.user, user_metadata: { bio: 'é'.repeat(3000) } } });
    const half = Math.ceil(big.length / 2);
    const cases: Array<[string, string]> = [
        ['ordinaire', `${KEY}=${va}`],
        ['même nom deux fois (A puis B)', `${KEY}=${va}; ${KEY}=${vb}`],
        ['valeur entre guillemets', `${KEY}="${va}"`],
        ['entier A et morceaux B', `${KEY}=${va}; ${KEY}.0=${vb.slice(0, 50)}; ${KEY}.1=${vb.slice(50)}`],
        ['morceaux .0 .1 puis .3 isolé', `${KEY}.0=${big.slice(0, half)}; ${KEY}.1=${big.slice(half)}; ${KEY}.3=xxx`],
        ['base64 standard (+ et /)', `${KEY}=${std(sa)}`],
        ['JSON brut encodé', `${KEY}=${encodeURIComponent(JSON.stringify(sa))}`],
        ['% invalide', `${KEY}=${va}%ZZ`],
        ['utilisateur sans id', `${KEY}=${encode({ ...sa, user: { aud: 'authenticated' } })}`],
        ['expires_at en texte', `${KEY}=${encode({ ...sa, expires_at: String(sa.expires_at) })}`],
        ['nom en majuscules', `${KEY.toUpperCase()}=${va}`],
        ['espaces autour', `  ${KEY} =  ${va}  `],
        ['clé __proto__', `${KEY}=${encode(JSON.parse(`{"__proto__":{"admin":true},${JSON.stringify(sa).slice(1)}`))}`],
        ['morceau vide au milieu', `${KEY}.0=${big.slice(0, half)}; ${KEY}.1=; ${KEY}.2=${big.slice(half)}`],
    ];
    const rows: Record<string, unknown>[] = [];
    for (const [label, header] of cases) {
        setRawCookieHeader(header);
        const lot = readCookieSession(header);
        let ssr: string;
        try {
            const c = createBrowserClient(URL_PROJET, CLE_ANON, { isSingleton: false, auth: { autoRefreshToken: false, detectSessionInUrl: false } });
            const { data, error } = await c.auth.getSession();
            ssr = error ? `erreur ${error.message}` : who(data.session?.user?.id);
            (c.auth as unknown as { broadcastChannel?: { close(): void } | null }).broadcastChannel?.close();
        } catch (err) {
            ssr = `levée ${err instanceof Error ? err.message : String(err)}`;
        }
        const lotTxt = lot.kind === 'session' ? who(lot.session.user.id) : lot.kind;
        rows.push({ cas: label, lot: lotTxt, ssr, accord: lotTxt === ssr || (lot.kind !== 'session') });
    }
    setRawCookieHeader(null);
    phases.push({ phase: 'lecture du cookie', rows });
}

async function main(): Promise<void> {
    installBrowser();
    ({ sessionEnded: sessionEndedReal } = await import('../../../lib/auth/session-signal'));
    // Modules évalués d'avance (sans créer de client) : le temps de transpilation de tsx ne fausse pas l'ordre des
    // événements ; le morceau « ev-supabase » arrive alors aussi vite qu'un fichier en cache du navigateur.
    await import('../../../lib/supabase/client');
    await import('../../../lib/auth/sign-out-here');
    await import('../../../lib/auth/auth-state');
    if (name === 'lecture-cookie') await compareParsers();
    else {
        const run = scenarios[name];
        if (!run) throw new Error(`scénario inconnu : ${name}`);
        await run();
    }
    const old = (label: string) => sent.filter((r) => r.t >= signOutAt && signOutAt >= 0 && (r.bearer === label || r.body.includes(`"${label}"`)));
    console.log(`RESULTAT ${JSON.stringify({
        scenario: name, mode, phases,
        requetes: sent.map((r) => `${r.t}ms ${r.method} ${r.url}${r.bearer ? ` [${r.bearer}]` : ''}${r.body ? ` ${r.body.slice(0, 80)}` : ''}`),
        apresDeconnexionAncienJeton: signOutAt >= 0 ? old('A1').map((r) => `${r.method} ${r.url}`) : null,
        cookieWrites: cookieWrites.map((c) => c.replace(/=base64-[^;]+/, '=base64-…')),
    })}`);
}

main().then(() => process.exit(0), (err) => {
    console.error(err);
    process.exit(1);
});
