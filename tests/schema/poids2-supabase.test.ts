/**
 * Lot « poids 2 » — client Supabase hors du premier chargement de chaque page.
 *
 * Vérifie :
 *  a. aucun code chargé par le navigateur (fichiers « use client » et tout ce qu'ils importent STATIQUEMENT) n'atteint
 *     lib/supabase/client.ts ni n'importe une valeur de @supabase/* (les types restent permis) ; un seul import() de
 *     client.ts, dans lib/supabase/browser.ts, nommé « ev-supabase » ;
 *  b. la session lue dans le cookie (lib/auth/cookie-session.ts) est EXACTEMENT celle que @supabase/ssr écrit (vraie
 *     bibliothèque, même encodage, cookie découpé en morceaux, caractères accentués), et rien n'est inventé d'un cookie
 *     abîmé ;
 *  c. la règle de relais des événements du client (lib/auth/auth-state.ts, relayedEvent) ;
 *  d. le relais lui-même : annonces faites d'après le cookie (SIGNED_IN puis INITIAL_SESSION, ou INITIAL_SESSION sans
 *     session), SIGNED_OUT d'un autre onglet reçu sans le client (canal d'auth-js), et l'annonce de la déconnexion d'un
 *     onglet sans client (announceSignedOut) reçue par les autres ;
 *  e. AuthProvider : écouteur inchangé branché sur le relais, déconnexion qui n'attend aucun téléchargement.
 */
import { describe, test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { Session } from '@supabase/supabase-js';

const ROOT = process.cwd();
const URL_PROJET = 'http://127.0.0.1:54321';
process.env.NEXT_PUBLIC_SUPABASE_URL = URL_PROJET;
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'cle-anon-de-test';

const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const rel = (abs: string): string => path.relative(ROOT, abs).split(path.sep).join('/');
const code = (src: string): string => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\'"`])\/\/.*$/gm, '$1');

function sources(): string[] {
    const out: string[] = [];
    const walk = (p: string) => {
        for (const e of fs.readdirSync(p, { withFileTypes: true })) {
            const f = path.join(p, e.name);
            if (e.isDirectory()) { if (e.name !== 'node_modules' && !e.name.startsWith('.')) walk(f); } else if (/\.(tsx?|jsx?|mjs)$/.test(e.name)) out.push(f);
        }
    };
    for (const d of ['app', 'components', 'lib', 'hooks']) if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d));
    return out;
}

function resolveImport(from: string, spec: string): string | null {
    let base: string;
    if (spec.startsWith('@/')) base = path.join(ROOT, spec.slice(2));
    else if (spec.startsWith('.')) base = path.resolve(path.dirname(from), spec);
    else return null;
    for (const c of [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.mjs`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')]) {
        if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
    }
    return null;
}

/** Imports STATIQUES d'un fichier (les import() ne sont pas suivis) : [spécificateur, type seul]. */
function staticImports(src: string): Array<[string, boolean]> {
    const out: Array<[string, boolean]> = [];
    for (const m of code(src).matchAll(/(?:^|[\n;])\s*(import|export)\s+(type\s+)?([^'"]*?)\s*from\s+['"]([^'"]+)['"]/g)) {
        const typeOnly = !!m[2] || /^\{[^}]*\}$/.test(m[3].trim()) && m[3].trim().slice(1, -1).split(',').every((x) => x.trim() === '' || /^type\s/.test(x.trim()));
        out.push([m[4], typeOnly]);
    }
    for (const m of code(src).matchAll(/(?:^|[\n;])\s*import\s+['"]([^'"]+)['"]/g)) out.push([m[1], false]);
    return out;
}

/** Graphe statique du navigateur : chaque fichier atteint et le chemin depuis un fichier « use client ». */
function browserGraph(): Map<string, string[]> {
    // client.ts porte « use client » mais n'est atteint que par l'import() de browser.ts : il n'est pas un point de départ
    const clients = sources().filter((f) => rel(f) !== 'lib/supabase/client.ts' && /^\s*['"]use client['"]/m.test(fs.readFileSync(f, 'utf8').slice(0, 400)));
    assert.ok(clients.length > 100, `${clients.length} fichiers « use client »`);
    const via = new Map<string, string[]>();
    const pile: Array<[string, string[]]> = clients.map((c) => [c, [rel(c)]]);
    while (pile.length > 0) {
        const [f, chain] = pile.pop() as [string, string[]];
        if (via.has(f)) continue;
        via.set(f, chain);
        for (const [spec, typeOnly] of staticImports(fs.readFileSync(f, 'utf8'))) {
            if (typeOnly) continue;
            const r = resolveImport(f, spec);
            if (r && !via.has(r)) pile.push([r, [...chain, rel(r)]]);
        }
    }
    return via;
}

describe('a. client Supabase hors du premier chargement', () => {
    test('aucun import statique de lib/supabase/client.ts depuis le code du navigateur', () => {
        const graph = browserGraph();
        const hit = graph.get(path.join(ROOT, 'lib', 'supabase', 'client.ts'));
        assert.equal(hit, undefined, `lib/supabase/client.ts atteint statiquement : ${hit?.join(' → ')}`);
    });

    test('aucune valeur importée de @supabase/* par le code du navigateur (types permis)', () => {
        const fautifs: string[] = [];
        for (const [f, chain] of browserGraph()) {
            for (const [spec, typeOnly] of staticImports(fs.readFileSync(f, 'utf8'))) {
                if (!typeOnly && spec.startsWith('@supabase/')) fautifs.push(`${chain.join(' → ')} : ${spec}`);
            }
        }
        assert.deepEqual(fautifs, []);
    });

    test('un seul import() de client.ts, dans lib/supabase/browser.ts, morceau « ev-supabase »', () => {
        const dyn: string[] = [];
        for (const f of sources()) {
            const src = fs.readFileSync(f, 'utf8');
            for (const m of src.matchAll(/(?<!typeof )import\(\s*(\/\*[^*]*\*\/\s*)?['"]([^'"]+)['"]\s*\)/g)) {
                const r = resolveImport(f, m[2]);
                if (r && rel(r) === 'lib/supabase/client.ts') dyn.push(`${rel(f)} ${m[1] ?? ''}`.trim());
            }
        }
        assert.deepEqual(dyn, ['lib/supabase/browser.ts /* webpackChunkName: "ev-supabase" */']);
        assert.doesNotMatch(read('lib/auth/sign-out-here.ts'), /lib\/supabase\/client/, 'révocation : adresse lue dans env.ts');
    });
});

// ── b. Lecture du cookie, contre la vraie bibliothèque ──────────────────────────────────────────────────────────────

function fakeSession(userId: string, extra: Record<string, unknown> = {}): Session {
    const now = Math.floor(Date.now() / 1000);
    return {
        access_token: `eyJhbGciOiJIUzI1NiJ9.${Buffer.from(JSON.stringify({ sub: userId, exp: now + 600 })).toString('base64url')}.signature`,
        refresh_token: 'jeton-de-renouvellement',
        expires_in: 600,
        expires_at: now + 600,
        token_type: 'bearer',
        user: {
            id: userId, aud: 'authenticated', app_metadata: {}, created_at: new Date().toISOString(),
            user_metadata: { first_name: 'Ndèye Fatou', last_name: 'Diop — Sène', ...extra },
        },
    } as Session;
}

/** Cookies écrits par @supabase/ssr (createServerClient, même stockage que createBrowserClient) pour cette session. */
async function cookiesWrittenBySsr(session: Session): Promise<string> {
    // Hors du faux navigateur (sinon auth-js ouvrirait son canal entre onglets, laissé ouvert)
    const gl = globalThis as unknown as Record<string, unknown>;
    const fake = { window: gl.window, document: gl.document };
    delete gl.window;
    delete gl.document;
    try {
        return await writeWithSsr(session);
    } finally {
        if (fake.window !== undefined) gl.window = fake.window;
        if (fake.document !== undefined) gl.document = fake.document;
    }
}

async function writeWithSsr(session: Session): Promise<string> {
    const { createServerClient } = await import('@supabase/ssr');
    const jar = new Map<string, string>();
    const client = createServerClient(URL_PROJET, 'cle-anon-de-test', {
        cookies: {
            getAll: () => Array.from(jar, ([name, value]) => ({ name, value })),
            setAll: (list) => { for (const { name, value } of list) { if (value) jar.set(name, value); else jar.delete(name); } },
        },
    });
    // Le client du serveur n'écrit ses cookies qu'à l'annonce de la session (applyServerStorage de @supabase/ssr)
    const auth = client.auth as unknown as { _saveSession(s: Session): Promise<void>; _notifyAllSubscribers(e: string, s: Session): Promise<void> };
    await auth._saveSession(session);
    await auth._notifyAllSubscribers('SIGNED_IN', session);
    assert.ok(jar.size > 0, 'aucun cookie écrit par @supabase/ssr');
    // document.cookie : valeurs encodées comme le navigateur les rend (encodeURIComponent de @supabase/ssr côté navigateur)
    return Array.from(jar, ([n, v]) => `${n}=${encodeURIComponent(v)}`).join('; ');
}

describe('b. session lue dans le cookie de @supabase/ssr', () => {
    test('session ordinaire : nom, encodage base64- et contenu identiques', async () => {
        const { readCookieSession, sessionStorageKey } = await import('../../lib/auth/cookie-session');
        assert.equal(sessionStorageKey(), 'sb-127-auth-token');
        const s = fakeSession('7b0c1d2e-3f40-4a5b-8c6d-7e8f9a0b1c2d');
        const header = await cookiesWrittenBySsr(s);
        assert.match(header, /^sb-127-auth-token=base64-/, header.slice(0, 60));
        const got = readCookieSession(`autre=1; ${header}; ev-theme=sombre`);
        assert.equal(got.kind, 'session');
        assert.deepEqual(got.kind === 'session' ? got.session : null, JSON.parse(JSON.stringify(s)));
    });

    test('session volumineuse découpée en morceaux .0, .1… et accents : recollée à l’identique', async () => {
        const { readCookieSession } = await import('../../lib/auth/cookie-session');
        const s = fakeSession('11111111-2222-4333-8444-555555555555', { bio: 'é'.repeat(4000), ville: 'Thiès' });
        const header = await cookiesWrittenBySsr(s);
        assert.match(header, /sb-127-auth-token\.0=/, 'cookie découpé attendu');
        assert.match(header, /sb-127-auth-token\.1=/, 'au moins deux morceaux');
        const got = readCookieSession(header);
        assert.equal(got.kind, 'session');
        assert.deepEqual(got.kind === 'session' ? got.session : null, JSON.parse(JSON.stringify(s)));
    });

    test('rien d’inventé : aucun cookie, morceau manquant, JSON abîmé, session incomplète, autre projet', async () => {
        const { readCookieSession } = await import('../../lib/auth/cookie-session');
        assert.deepEqual(readCookieSession(''), { kind: 'none' });
        assert.deepEqual(readCookieSession('ev-theme=clair; sb-127-auth-token='), { kind: 'none' }, 'cookie vidé = aucune session');
        const big = await cookiesWrittenBySsr(fakeSession('11111111-2222-4333-8444-555555555555', { bio: 'x'.repeat(5000) }));
        const sans0 = big.split('; ').filter((c) => !c.startsWith('sb-127-auth-token.0=')).join('; ');
        assert.deepEqual(readCookieSession(sans0), { kind: 'unreadable' }, 'morceau .0 absent');
        const tronque = big.split('; ').filter((c) => !c.startsWith('sb-127-auth-token.1=')).join('; ');
        assert.deepEqual(readCookieSession(tronque), { kind: 'unreadable' }, 'morceau .1 absent');
        assert.deepEqual(readCookieSession('sb-127-auth-token=base64-eyJhYmMi'), { kind: 'unreadable' });
        const partielle = Buffer.from(JSON.stringify({ access_token: 'a', user: { id: 'u' } })).toString('base64url');
        assert.deepEqual(readCookieSession(`sb-127-auth-token=base64-${partielle}`), { kind: 'unreadable' }, 'sans refresh_token ni expires_at');
        assert.deepEqual(readCookieSession('sb-autreprojet-auth-token=base64-e30'), { kind: 'unreadable' }, 'cookie d’un autre projet : le client tranche');
        const brut = JSON.stringify(fakeSession('22222222-3333-4444-8555-666666666666'));
        assert.equal(readCookieSession(`sb-127-auth-token=${encodeURIComponent(brut)}`).kind, 'session', 'JSON brut (cookieEncoding « raw »)');
    });
});

// ── c. Règle de relais ──────────────────────────────────────────────────────────────────────────────────────────────

describe('c. règle de relais des événements du client', () => {
    test('relayedEvent', async () => {
        const { relayedEvent } = await import('../../lib/auth/auth-state');
        const A = 'aaaaaaaa-0000-4000-8000-000000000000';
        const B = 'bbbbbbbb-0000-4000-8000-000000000000';
        const cases: Array<[Parameters<typeof relayedEvent>, string, string]> = [
            [['INITIAL_SESSION', A, A, 'session'], 'INITIAL_SESSION', 'même compte que celui annoncé (doublon ignoré par AuthProvider)'],
            [['INITIAL_SESSION', B, A, 'session'], 'SIGNED_IN', 'autre compte : connexion'],
            [['INITIAL_SESSION', A, null, 'session'], 'SIGNED_IN', 'visiteur annoncé, session apparue (autre onglet, formulaire)'],
            // CV poids 2 (T3, décision du 29/11) : SIGNED_OUT seulement si le serveur a clos la session (signal du middleware)
            [['INITIAL_SESSION', null, A, 'none', true], 'SIGNED_OUT', 'session close par le serveur entre-temps (cookie effacé, signal)'],
            [['INITIAL_SESSION', null, A, 'none', false], 'INITIAL_SESSION', 'cookie disparu sans signal (échu, effacé par le navigateur) : pas une déconnexion'],
            [['INITIAL_SESSION', null, A, 'session'], 'INITIAL_SESSION', 'jeton non renouvelable sans réseau : pas de purge'],
            [['INITIAL_SESSION', null, A, 'unreadable'], 'INITIAL_SESSION', 'cookie illisible : pas de purge'],
            [['INITIAL_SESSION', null, null, 'none'], 'INITIAL_SESSION', 'visiteur'],
            [['INITIAL_SESSION', A, undefined, 'session'], 'INITIAL_SESSION', 'rien annoncé (cookie illisible au chargement)'],
            [['SIGNED_OUT', null, A, 'none'], 'SIGNED_OUT', 'autres événements inchangés'],
            [['TOKEN_REFRESHED', A, A, 'session'], 'TOKEN_REFRESHED', 'autres événements inchangés'],
        ];
        for (const [args, want, why] of cases) assert.equal(relayedEvent(...args), want, why);
    });

    test('CV poids 2 (T4) : messages du canal entre onglets repris comme auth-js ; attente qui double', async () => {
        const { channelMessage, retryDelayMs } = await import('../../lib/auth/auth-state');
        const B = 'bbbbbbbb-0000-4000-8000-000000000000';
        const s = { access_token: 'jeton-b', refresh_token: 'r', expires_at: 1, user: { id: B } };
        assert.deepEqual(channelMessage({ event: 'SIGNED_IN', session: s }), { event: 'SIGNED_IN', session: s });
        assert.deepEqual(channelMessage({ event: 'SIGNED_OUT', session: null }), { event: 'SIGNED_OUT', session: null });
        assert.deepEqual(channelMessage({ event: 'TOKEN_REFRESHED', session: s }), { event: 'TOKEN_REFRESHED', session: s });
        for (const bad of [null, 'SIGNED_IN', { event: 'AUTRE' }, { event: 'SIGNED_IN', session: { user: { id: B } } }, { event: 'SIGNED_IN', session: { access_token: 'x', user: {} } }]) {
            assert.equal(channelMessage(bad), null, `forme refusée : ${JSON.stringify(bad)}`);
        }
        assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(retryDelayMs), [1_000, 2_000, 4_000, 8_000, 16_000, 30_000, 30_000]);
    });
});

// ── d. Le relais, dans un faux navigateur ───────────────────────────────────────────────────────────────────────────

const g = globalThis as unknown as Record<string, unknown>;
const saved = { window: g.window, document: g.document };
after(() => {
    g.window = saved.window;
    g.document = saved.document;
});

function fakeBrowser(cookie: string): void {
    const w = new EventTarget() as EventTarget & Record<string, unknown>;
    g.window = w;
    g.document = Object.assign(new EventTarget(), { cookie, visibilityState: 'visible', querySelector: () => null, body: {} });
    for (const k of ['addEventListener', 'removeEventListener']) g[k] = (w[k] as (...a: unknown[]) => unknown).bind(w);
}

function collect(onAuthStateChange: (cb: (e: string, s: Session | null) => void) => { data: { subscription: { unsubscribe(): void } } }) {
    const events: Array<[string, string | null]> = [];
    const { data: { subscription } } = onAuthStateChange((e, s) => { events.push([e, s?.user?.id ?? null]); });
    return { events, stop: () => subscription.unsubscribe() };
}

// Décision du 29/11 : annonces d'après le cookie après l'hydratation (sans requestIdleCallback : 50 ms)
const settle = () => new Promise((r) => setTimeout(r, 300));

describe('d. relais de la session (lib/auth/auth-state.ts)', () => {
    test('après l’hydratation : page en cours de chargement → rien ; chargée (load) → premier moment libre ; annulable', async () => {
        fakeBrowser('ev-theme=clair');
        const doc = g.document as EventTarget & { readyState?: string };
        doc.readyState = 'loading';
        let idle: (() => void) | null = null;
        (g.window as Record<string, unknown>).requestIdleCallback = (cb: () => void, o?: { timeout: number }) => {
            assert.equal(o?.timeout, 2_000, 'moment libre attendu 2 s au plus');
            idle = cb;
            return 1;
        };
        const { afterHydration } = await import('../../lib/auth/auth-state');
        const order: string[] = [];
        afterHydration(() => order.push('annonce'));
        const cancel = afterHydration(() => order.push('annulée'));
        cancel();
        await settle();
        assert.deepEqual(order, [], 'rien pendant la lecture du document');
        doc.readyState = 'interactive';
        doc.dispatchEvent(new Event('DOMContentLoaded'));
        assert.equal(idle, null, 'document lu, scripts de la page pas encore tous exécutés : rien');
        doc.readyState = 'complete';
        (g.window as EventTarget).dispatchEvent(new Event('load'));
        assert.deepEqual(order, [], 'page chargée : attente du moment libre');
        assert.ok(idle, 'moment libre demandé après « load »');
        (idle as unknown as () => void)();
        assert.deepEqual(order, ['annonce']);
        delete (g.window as Record<string, unknown>).requestIdleCallback;
        delete doc.readyState;
    });

    test('session du cookie : SIGNED_IN puis INITIAL_SESSION, sans le client', async () => {
        const id = '33333333-4444-4555-8666-777777777777';
        fakeBrowser(await cookiesWrittenBySsr(fakeSession(id)));
        const { authState } = await import('../../lib/auth/auth-state');
        const { peekBrowserClient } = await import('../../lib/supabase/browser');
        const r = collect(authState.onAuthStateChange);
        await settle();
        r.stop();
        assert.deepEqual(r.events, [['SIGNED_IN', id], ['INITIAL_SESSION', id]]);
        assert.equal(peekBrowserClient(), null, 'client non chargé (après l’affichage seulement)');
    });

    test('visiteur : INITIAL_SESSION sans session ; SIGNED_OUT d’un autre onglet relayé sans le client', async () => {
        fakeBrowser('ev-theme=clair');
        const { authState } = await import('../../lib/auth/auth-state');
        const r = collect(authState.onAuthStateChange);
        await settle();
        const other = new BroadcastChannel('sb-127-auth-token');
        other.postMessage({ event: 'SIGNED_OUT', session: null });
        await settle();
        other.close();
        r.stop();
        assert.deepEqual(r.events, [['INITIAL_SESSION', null], ['SIGNED_OUT', null]]);
    });

    test('déconnexion d’un onglet sans client (announceSignedOut) : reçue par les autres onglets', async () => {
        const id = '44444444-5555-4666-8777-888888888888';
        fakeBrowser(await cookiesWrittenBySsr(fakeSession(id)));
        const { authState } = await import('../../lib/auth/auth-state');
        const { announceSignedOut } = await import('../../lib/auth/sign-out-here');
        const tab2 = collect(authState.onAuthStateChange);
        const autre = new BroadcastChannel('sb-127-auth-token');
        const vus: unknown[] = [];
        autre.onmessage = (m) => { vus.push(m.data); };
        await settle();
        announceSignedOut();
        await settle();
        autre.close();
        tab2.stop();
        assert.deepEqual(vus, [{ event: 'SIGNED_OUT', session: null }], 'même message que GoTrueClient._notifyAllSubscribers');
        assert.deepEqual(tab2.events, [['SIGNED_IN', id], ['INITIAL_SESSION', id], ['SIGNED_OUT', null]]);
    });
});

// ── e. AuthProvider ─────────────────────────────────────────────────────────────────────────────────────────────────

describe('e. AuthProvider', () => {
    test('écouteur branché sur le relais ; déconnexion sans téléchargement ni attente du réseau', () => {
        const src = code(read('components/providers/AuthProvider.tsx'));
        assert.match(src, /import \{ authState \} from '@\/lib\/auth\/auth-state';/);
        assert.match(src, /const \{ data: \{ subscription \} \} = authState\.onAuthStateChange\(\s*async \(event: string, newSession: any\) => \{/);
        assert.doesNotMatch(src, /getBrowserClient|loadBrowserClient/, 'AuthProvider ne charge jamais le client lui-même');
        const at = src.search(/const signOut = async \(scope\?: 'partout'\) => \{/);
        const body = src.slice(at, src.indexOf('\n    };\n', at));
        assert.match(body, /await dropLocalSession\(loaded\?\.auth \?\? null\);\n\s*if \(!loaded\) announceSignedOut\(\);/);
        assert.equal((body.match(/\bawait\b/g) ?? []).length, 1, 'une seule attente : l’effacement local');
    });
});
