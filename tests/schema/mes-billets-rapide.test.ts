/**
 * Lot « Mes billets rapide » (16/12) — contrôles sans base ni navigateur (la preuve en navigateur : e2e/terrain.spec.ts,
 * tests 18 et 19 ; la mesure : scripts/e2e/perf-mobile.mjs).
 *  A. Rendu du serveur : l'écran d'attente part tout de suite, puis le billet (carte complète du premier, vignettes des
 *     suivants, onglets comptés) arrive EN HTML dans la même réponse ; liste non lue ou réponse coupée : squelettes, jamais la
 *     page d'erreur.
 *  B. Premier geste : l'aide ou un onglet touché avant l'arrivée du JavaScript est refait une seule fois ; jamais une action
 *     (transfert, remboursement, annulation de transfert, billet reçu, paiement).
 *  C. Îlots : ce qui n'est pas utile au premier affichage attend le repos ou le geste ; le QR du premier billet, non.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { createElement, type ReactNode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { AppRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import { TicketsView, type MyTicket, type TicketList } from '../../app/tickets/TicketsView';
import { revealStreamedHtml } from '../../lib/ui/revele-html';
import { forgetGesture, GESTURE_ATTR, GESTURE_BOOT_SCRIPT, replayGesture } from '../../lib/ui/premier-geste';

const read = (rel: string): string => fs.readFileSync(path.join(process.cwd(), rel), 'utf8').replace(/\r\n/g, '\n');
const code = (rel: string): string => read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/[^\n]*/g, '$1');

const NOW = Date.parse('2026-12-20T18:00:00Z');
const ticket = (n: number, over: Partial<MyTicket> = {}): MyTicket => ({
    id: `00000000-0000-4000-8000-00000000000${n}`, eventId: `10000000-0000-4000-8000-00000000000${n}`, ticketNumber: `EV-TEST-${n}`,
    eventTitle: `Soirée numéro ${n}`, eventImageUrl: null, dateFormatted: '20 décembre 2026', timeFormatted: '20:00', venue: 'Dakar Arena', seat: 'Standard',
    status: 'VALIDE', isUpcoming: true, price: 5000, serviceFee: 0, codeVisible: true, transferAllowed: true,
    startsAt: `2026-12-2${n}T20:00:00Z`, endsAt: `2026-12-2${n}T23:00:00Z`, ...over,
});
const router = { push() {}, replace() {}, refresh() {}, back() {}, forward() {}, prefetch() {} };

/** Réponse du serveur, morceau par morceau : [écran d'attente, reste]. */
async function streamed(list: Promise<TicketList | null>, after: () => void, initialTab?: 'recus'): Promise<{ shell: string; rest: string; errors: unknown[] }> {
    const errors: unknown[] = [];
    const wrap = (children: ReactNode) => createElement(AppRouterContext.Provider, { value: router as never },
        createElement(PathnameContext.Provider, { value: '/tickets' }, children));
    // Dans un document entier, comme le gabarit racine : sinon React retient le flux (la partie en attente pourrait être <html>)
    const tree = createElement('html', null, createElement('body', null, wrap(
        createElement(TicketsView, { ticketsPromise: list, serverNow: NOW, initialTab }))));
    const out = new PassThrough();
    const chunks: string[] = [];
    out.on('data', (c: Buffer) => chunks.push(c.toString('utf8')));
    const ended = new Promise<void>((resolve) => { out.on('end', resolve); });
    const shellReady = new Promise<void>((resolve, reject) => {
        const { pipe } = renderToPipeableStream(tree, { onShellReady: () => { pipe(out); resolve(); }, onShellError: reject, onError: (e) => { errors.push(e); } });
    });
    await shellReady;
    // Le flux est vidé par tranches : attendre l'écran d'attente entier (premier rendu à froid : plus long)
    for (let i = 0; i < 200 && !chunks.join('').includes('aria-busy="true"'); i += 1) await new Promise((r) => setTimeout(r, 10));
    await new Promise((r) => setTimeout(r, 20));
    const shell = chunks.join('');
    after();
    await ended;
    return { shell, rest: chunks.join('').slice(shell.length), errors };
}

describe('A. Mes billets dessiné par le serveur', () => {
    test('en-tête, onglets et squelettes d’abord ; le billet ensuite, en HTML, sans JavaScript', async () => {
        let send: (l: TicketList) => void = () => {};
        const list = new Promise<TicketList | null>((r) => { send = r; });
        const { shell, rest, errors } = await streamed(list, () => send({ tickets: [ticket(2), ticket(1), ticket(3)], complete: false, tables: null }));
        assert.deepEqual(errors, [], 'aucune erreur de rendu');
        assert.match(shell, /<h1[^>]*>Mes billets<\/h1>/);
        assert.match(shell, /href="\/billet\/hors-ligne"/, 'billets sans réseau joignables tout de suite');
        assert.match(shell, /id="mes-billets-onglet-a-venir"/);
        assert.match(shell, /aria-busy="true"/);
        assert.doesNotMatch(shell, /EV-TEST/, 'liste pas encore lue');
        // Le plus proche d'abord, complet ; les suivants en vignettes
        assert.match(rest, /<article[^>]*aria-label="Billet pour Soirée numéro 1"[^>]*data-ev-ticket-color/);
        assert.equal((rest.match(/data-ev-ticket-thumb/g) ?? []).length, 2, 'billets 2 et 3 en vignettes');
        assert.match(rest, /data-ev-qr-wait/, 'place du QR réservée (le code ne vient jamais du serveur)');
        assert.doesNotMatch(rest, /EVT1:/, 'aucun code d’entrée dans le HTML');
        // Lot « Pouce », côté client (modification signalée au rapport) : WhatsApp, PDF et agenda sont sous « Plus »
        for (const t of ['Transférer', 'Plus<span class="sr-only"> : billet EV-TEST', 'Dans 1 jour']) assert.ok(rest.includes(t), `carte complète : ${t}`);
        assert.match(rest, /Billet 1 sur 3/);
        // Seule la liste attend : l'en-tête et les onglets ne sont ni renvoyés ni remplacés (aucune nouvelle mise en page)
        assert.doesNotMatch(rest, /<h1|role="tablist"/);
    });

    test('liste non lue par le serveur, ou réponse coupée en route : squelettes (le navigateur la demande), jamais d’erreur', async () => {
        const none = await streamed(Promise.resolve(null), () => {});
        assert.deepEqual(none.errors, []);
        assert.match(none.shell + none.rest, /aria-busy="true"/);
        let cut: (e: Error) => void = () => {};
        const broken = new Promise<TicketList | null>((_, reject) => { cut = reject; });
        const { rest, errors } = await streamed(broken, () => cut(new Error('Connection closed.')));
        assert.deepEqual(errors, [], 'une réponse coupée ne remplace pas l’écran par la page d’erreur');
        assert.match(rest, /aria-busy="true"/);
    });

    test('promesse livrée par React dans le navigateur (`then` qui ne rend rien) : lue sans planter (run 1216)', async () => {
        // Liste arrivée plus tard, puis liste déjà là (`then` rappelle alors tout de suite)
        for (const call of [(f: () => void) => { setTimeout(f, 5); }, (f: () => void) => f()]) {
            const chunk = Object.create(Promise.prototype) as Promise<TicketList | null>;
            (chunk as unknown as { then: (ok: (l: TicketList) => void) => void }).then = (ok) => call(() => ok({ tickets: [ticket(1)], complete: false, tables: null }));
            const { shell, rest, errors } = await streamed(chunk, () => {});
            assert.deepEqual(errors, []);
            assert.match(shell + rest, /aria-label="Billet pour Soirée numéro 1"/);
        }
    });

    test('« Billets reçus » demandé dans l’adresse : la liste n’est pas attendue', async () => {
        let send: (l: TicketList | null) => void = () => {};
        const list = new Promise<TicketList | null>((r) => { send = r; });
        const { shell } = await streamed(list, () => send(null), 'recus');
        assert.match(shell, /id="mes-billets-onglet-recus"[^>]*aria-selected="true"|aria-selected="true"[^>]*id="mes-billets-onglet-recus"/);
    });
});

describe('A bis. premier affichage léger, HTML du serveur gardé', () => {
    test('12 billets : les 3 premiers dans le HTML, nombres et points de la page inchangés (12 billets, 10 points)', async () => {
        const list = Promise.resolve({ tickets: Array.from({ length: 12 }, (_, i) => ticket(i, { id: `00000000-0000-4000-8000-0000000000${String(i).padStart(2, '0')}`, startsAt: `2026-12-21T${String(8 + i).padStart(2, '0')}:00:00Z`, endsAt: '2026-12-21T23:00:00Z' })), complete: false, tables: null });
        const { shell, rest } = await streamed(list, () => {});
        const html = shell + rest;
        assert.equal((html.match(/data-wallet-key=/g) ?? []).length, 3);
        assert.match(html, /Billet 1 sur 12/);
        assert.equal((html.match(/h-2 w-2 rounded-full transition-/g) ?? []).length, 10, 'un point par billet de la page de 10, comme avant');
        assert.match(html, /Afficher les billets suivants \(2 restants\)/);
    });
    test('le reste des dix arrive au repos, au glissement ou à l’approche de la fin ; puis par 10', () => {
        const view = code('app/tickets/TicketsView.tsx');
        assert.match(view, /if \(settled\) startTransition\(\(\) => setLimit\(\(l\) => Math\.max\(l, WALLET_PAGE\)\)\);/);
        assert.match(view, /setLimit\(\(l\) => \(l < WALLET_PAGE \? WALLET_PAGE : l \+ WALLET_PAGE\)\)/);
    });
    test('fenêtres préchargées au repos : aucune n’embarque zod (run 1217 : 100 ms de blocage pour deux fonctions de numéro)', () => {
        // Imports statiques de valeurs, suivis de fichier en fichier (un import() ou un « import type » ne part pas avec le morceau)
        const resolve = (from: string, spec: string): string | null => {
            const base = spec.startsWith('@/') ? spec.slice(2) : spec.startsWith('.') ? path.posix.join(path.posix.dirname(from), spec) : null;
            return base === null ? null : ['.ts', '.tsx', '/index.ts', ''].map((e) => base + e).find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) ?? null;
        };
        const packages = (entry: string): Map<string, string> => {
            const found = new Map<string, string>(); const seen = new Set<string>(); const todo = [entry];
            while (todo.length > 0) {
                const f = todo.pop() as string;
                if (seen.has(f)) continue;
                seen.add(f);
                for (const m of code(f).matchAll(/^(?:import|export)\s+(?!type\b)(?:[^;'"]*?\sfrom\s+)?['"]([^'"]+)['"]/gm)) {
                    const next = resolve(f, m[1]);
                    if (next) todo.push(next); else found.set(m[1], f);
                }
            }
            return found;
        };
        assert.equal(packages('lib/validations/auth.ts').has('zod'), true, 'témoin : le suivi voit bien zod');
        const warmed = [...code('app/tickets/TicketsView.tsx').split('function warmScreenIslands')[1].split(']).catch')[0].matchAll(/import\('@\/([^']+)'\)/g)].map((m) => resolve('', `@/${m[1]}`) as string);
        assert.equal(warmed.length, 4);
        for (const f of [...warmed, 'components/tickets/QrFullscreen.tsx', 'components/ui/ConfirmDialog.tsx', 'app/tickets/TicketsView.tsx']) {
            assert.equal(packages(f).get('zod'), undefined, `${f} embarque zod`);
        }
    });
    test('révélation du HTML reçu : fonction et file de React appelées une fois, rien si elles manquent', () => {
        const g = globalThis as unknown as Record<string, unknown>;
        const before = g.window;
        const calls: unknown[][] = [];
        const w: Record<string, unknown> = {};
        g.window = w;
        revealStreamedHtml();
        w.$RB = []; w.$RV = (q: unknown[]) => { calls.push([...q]); q.length = 0; };
        revealStreamedHtml();
        assert.equal(calls.length, 0, 'file vide : rien');
        (w.$RB as unknown[]).push('B:0', 'S:0');
        revealStreamedHtml(); revealStreamedHtml();
        assert.deepEqual(calls, [['B:0', 'S:0']]);
        g.window = before;
        // Montée de version de React ou de Next : ces noms internes doivent rester ceux du serveur qui écrit la page
        for (const f of ['react-dom-server.node.production.js', 'react-dom-server.edge.production.js']) {
            const src = read(`node_modules/next/dist/compiled/react-dom/cjs/${f}`);
            assert.match(src, /\$RB=\[\];\$RV=function\(a\)/, `${f} : file et fonction de révélation`);
            assert.match(src, /a\.length=0\}/, `${f} : la file est vidée par $RV`);
        }
        assert.match(code('app/tickets/TicketsView.tsx'), /useLayoutEffect\(revealStreamedHtml, \[\]\);/);
    });
});

describe('B. premier geste : aide et onglets seulement, jamais une action', () => {
    interface FakeButton { key: string | null; textContent: string; disabled: boolean; ready: boolean; clicks: number; getAttribute: (n: string) => string | null; hasAttribute: (n: string) => boolean; closest: (s: string) => FakeButton | null; click: () => void }
    const listeners: Array<(e: unknown) => void> = [];
    const button = (name: string, key: string | null = null): FakeButton => {
        const b: FakeButton = {
            key, textContent: name, disabled: false, ready: true, clicks: 0,
            getAttribute: (n) => (n === GESTURE_ATTR ? key : null), hasAttribute: (n) => n === GESTURE_ATTR && key !== null,
            closest: (s) => (s === 'button,a' ? b : null),
            // `ready` : partie de la page reprise par React, qui traite le toucher et l'efface (forgetGesture)
            click: () => { b.clicks += 1; for (const l of listeners) l({ target: b }); if (b.ready) forgetGesture(); },
        };
        return b;
    };
    const rootOf = (...buttons: FakeButton[]) => ({
        contains: (x: unknown) => buttons.includes(x as FakeButton),
        querySelectorAll: (s: string) => { assert.equal(s, `button[${GESTURE_ATTR}]`, 'cherché parmi les seuls boutons marqués'); return buttons.filter((b) => b.key !== null); },
    }) as unknown as HTMLElement;
    const win: { __evGeste?: { b: FakeButton; t: number } | null } = {};
    const run = (): void => {
        listeners.length = 0;
        win.__evGeste = undefined;
        const g = globalThis as unknown as Record<string, unknown>;
        g.window = win;
        const doc = { addEventListener: (_: string, l: (e: unknown) => void, capture: boolean) => { assert.equal(capture, true); listeners.push(l); } };
        new Function('document', 'window', GESTURE_BOOT_SCRIPT)(doc, win);
    };
    const tap = (b: FakeButton): void => { for (const l of listeners) l({ target: b }); };
    /** Boutons d'un HTML rendu par le serveur : nom affiché (ou aria-label) et marque éventuelle. */
    const buttonsOf = (html: string): Array<{ name: string; key: string | null }> => [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, attrs, inner]) => ({
        name: (/aria-label="([^"]*)"/.exec(attrs)?.[1] ?? inner.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '')).trim(),
        key: new RegExp(`${GESTURE_ATTR}="([^"]*)"`).exec(attrs)?.[1] ?? null,
    }));

    test('aide ou onglet touché trop tôt : refait une seule fois', () => {
        run();
        const b = button('Comment marche le transfert ?', 'aide');
        tap(b);
        assert.equal(replayGesture(rootOf(b)), true);
        assert.equal(b.clicks, 1);
        assert.equal(replayGesture(rootOf(b)), true, 'plus rien à refaire');
        assert.equal(b.clicks, 1);
    });
    test('transfert, remboursement, annulation, billet reçu, paiement : jamais notés, jamais refaits', () => {
        for (const name of ['Transférer', 'Me faire rembourser', 'Annuler le transfert', 'Accepter le billet', 'Refuser', 'Payer', 'Voir ma table']) {
            run();
            const help = button('Plus', 'plus-1');
            const b = button(name);
            tap(b);
            assert.equal(win.__evGeste, null, `${name} : non noté`);
            assert.equal(replayGesture(rootOf(help, b)), true);
            // Aide touchée, puis l'action : le dernier toucher compte, l'aide n'est pas rouverte par-dessus
            tap(help); tap(b);
            assert.equal(replayGesture(rootOf(help, b)), true);
            // Même noté de force, un bouton sans marque n'est pas refait
            win.__evGeste = { b, t: Date.now() };
            assert.equal(replayGesture(rootOf(help, b)), true);
            assert.deepEqual([b.clicks, help.clicks], [0, 0], name);
        }
    });
    test('écran rendu par le serveur, tous les états : seuls l’aide, « Plus » et les onglets portent la marque', async () => {
        const list: MyTicket[] = [
            ticket(1, { table: { label: 'Table 12', bookingId: 'b0000000-0000-4000-8000-000000000001', invitedBy: null }, postponementRefund: { amount: 5000, until: '2026-12-30T00:00:00Z', toOriginalBuyer: false } as MyTicket['postponementRefund'] }),
        ];
        const locked = [ticket(1, { isTransferLocked: true, activeTransfer: { id: 't1', recipient: 'Awa' } as MyTicket['activeTransfer'] })];
        const seen: Array<{ name: string; key: string | null }> = [];
        for (const tickets of [list, locked]) {
            const { shell, rest, errors } = await streamed(Promise.resolve({ tickets, complete: false, tables: null }), () => {});
            assert.deepEqual(errors, []);
            seen.push(...buttonsOf(shell + rest));
        }
        for (const action of ['Transférer', 'Me faire rembourser', 'Annuler le transfert']) {
            const found = seen.filter((b) => b.name === action);
            assert.ok(found.length > 0, `${action} : bien présent à l’écran (témoin)`);
            assert.ok(found.every((b) => b.key === null), `${action} : sans marque`);
        }
        const marked = seen.filter((b) => b.key !== null);
        assert.ok(marked.some((b) => b.key === 'aide') && marked.some((b) => b.key?.startsWith('plus-')) && marked.some((b) => b.key === 'mes-billets-onglet-historique'));
        for (const b of marked) assert.match(b.key as string, /^(aide|plus-[0-9a-f-]{36}|mes-billets-onglet-(a-venir|historique|recus|tables))$/, `${b.name} (${b.key})`);
    });
    test('liste fermée dans tout le code : trois endroits posent la marque, aucun dans le paiement', () => {
        const uses: string[] = [];
        const walk = (dir: string): void => {
            for (const e of fs.readdirSync(path.join(process.cwd(), dir), { withFileTypes: true })) {
                const f = `${dir}/${e.name}`;
                if (e.isDirectory()) walk(f);
                else if (/\.tsx?$/.test(e.name)) for (const m of code(f).matchAll(/\[GESTURE_ATTR\]: [^}]+\}|data-ev-rejouable|\breplayable(?=\s*(?:\/>|\n|=\{))/g)) uses.push(`${f} ${m[0].trim()}`);
            }
        };
        for (const d of ['app', 'components', 'hooks', 'lib']) walk(d);
        assert.deepEqual(uses.sort(), [
            "app/tickets/TicketsView.tsx [GESTURE_ATTR]: 'aide' }",
            'app/tickets/TicketsView.tsx replayable',
            // `plus-${id}` : coupé à la première accolade fermante par le motif ci-dessus. Lot « Pouce », côté client (modification signalée au rapport) : « Aide au
            // transfert » est passée sous « Plus », bouton d'affichage lui aussi (il ouvre une liste, rien d'autre)
            'components/tickets/TicketCard.tsx [GESTURE_ATTR]: `plus-${id}',
            'components/ui/Tabs.tsx [GESTURE_ATTR]: tabId(prefix, tab.id) }',
            'lib/ui/premier-geste.ts data-ev-rejouable',
        ].sort());
    });
    test('bouton redessiné : retrouvé par sa clé (jamais par son texte)', () => {
        run();
        tap(button('Passés', 'mes-billets-onglet-historique'));
        const tab = button('Passés 12', 'mes-billets-onglet-historique');
        const other = button('Passés', 'plus-2');
        assert.equal(replayGesture(rootOf(other, tab)), true);
        assert.deepEqual([tab.clicks, other.clicks], [1, 0]);
    });
    test('partie pas encore reprise par React : le toucher est gardé, refait plus tard, puis oublié', () => {
        run();
        const b = button('Plus', 'plus-1');
        b.ready = false;
        tap(b);
        assert.equal(replayGesture(rootOf(b)), false, 'non traité : à refaire');
        b.ready = true;
        assert.equal(replayGesture(rootOf(b)), true);
        assert.equal(replayGesture(rootOf(b)), true);
        assert.equal(b.clicks, 2, 'un essai sans effet, puis un seul toucher traité');
        b.ready = false;
        tap(b);
        win.__evGeste!.t -= 9_950;
        assert.equal(replayGesture(rootOf(b)), false);
        assert.ok(Date.now() - win.__evGeste!.t >= 9_950, 'l’âge reste celui du toucher de la personne');
    });
    test('toucher déjà traité par la page, ancien, ou bouton grisé : rien', () => {
        run();
        const b = button('Plus', 'plus-1');
        tap(b); forgetGesture();
        assert.equal(replayGesture(rootOf(b)), true);
        tap(b); win.__evGeste!.t -= 11_000;
        assert.equal(replayGesture(rootOf(b)), true);
        tap(b); b.disabled = true;
        assert.equal(replayGesture(rootOf(b)), true);
        assert.equal(b.clicks, 0);
    });
    test('script de tête : posé sur toutes les pages, court', () => {
        assert.match(read('app/layout.tsx'), /<script dangerouslySetInnerHTML=\{\{ __html: GESTURE_BOOT_SCRIPT \}\} \/>/);
        assert.ok(GESTURE_BOOT_SCRIPT.length < 340, `${GESTURE_BOOT_SCRIPT.length} octets`);
    });
});

describe('C. îlots : au repos ou au premier geste', () => {
    const view = code('app/tickets/TicketsView.tsx');
    const card = code('components/tickets/TicketCard.tsx');

    test('page : la liste n’est jamais attendue avant l’en-tête, et vient du serveur', () => {
        assert.match(code('app/tickets/page.tsx'), /const ticketsPromise = readTicketsOnServer\([^;]+\);\s*return <TicketsView ticketsPromise=\{ticketsPromise\}/);
        assert.match(view, /<Suspense fallback=\{<ListSkeleton \/>\}><WalletContent \{\.\.\.props\} \/><\/Suspense>/);
        assert.match(view, /own\.phase === 'loading' && firstList \? use\(firstList\) : null/);
    });
    test('fenêtres, billets reçus, tables et installation chargés à la demande ; tirer pour actualiser au repos', () => {
        for (const m of ['TransferModal', 'TransferExplainerModal', 'PurchaseCelebration', 'IncomingTransfers', 'InstallOffer']) assert.match(view, new RegExp(`const ${m} = dynamic\\(`), m);
        // Préchargés au repos : touchés sans réseau, ils ne remplacent plus l'écran (et le billet) par la page d'erreur
        assert.match(view, /useEffect\(\(\) => \(pageSettled \? warmWhenIdle\(warmScreenIslands\) : undefined\), \[pageSettled\]\);/);
        assert.match(view, /\{pageSettled && <PullToRefresh onRefresh=\{refreshAll\} \/>\}/);
    });
    test('carte : confirmations montées à leur ouverture ; QR en grand et confirmations préchargés au repos (prêts sans réseau)', () => {
        assert.match(card, /\{cancelSeen\.current && \(\s*<ConfirmDialog/);
        assert.match(card, /postponementRefund && refundSeen\.current && \(\s*<ConfirmDialog/);
        assert.match(card, /useEffect\(\(\) => warmWhenIdle\(warmCardIslands\), \[\]\);/);
        assert.match(card, /Promise\.all\(\[import\('@\/components\/tickets\/QrFullscreen'\), import\('@\/components\/ui\/ConfirmDialog'\), import\('@\/components\/ui\/MoreSheet'\)\]\)\.catch\(failed\)/);
    });
    test('première annonce de la session en transition (la reprise du HTML reste par tranches) ; les suivantes tout de suite', () => {
        const auth = code('components/providers/AuthProvider.tsx');
        assert.match(auth, /const apply = firstAnnounceRef\.current && event !== 'SIGNED_OUT' \? startTransition : applyNow;\s*firstAnnounceRef\.current = false;/);
        assert.match(auth, /const applyNow = \(change: \(\) => void\): void => change\(\);/);
        // Déconnexion (bouton) : hors de ce chemin, immédiate
        assert.doesNotMatch(auth.slice(auth.indexOf('const signOut = async')), /startTransition|apply\(/);
    });
    test('compte lu après la reprise du HTML : même premier rendu que le serveur', () => {
        assert.match(card, /const userId = useAfterHydration\(user\?\.id \?\? null, null\);/);
        assert.match(view, /useAfterHydration\(!isAuthLoading && !isAuthenticated, false\)/);
    });
    test('rangée redessinée seulement si les billets, l’onglet ou la minute changent', () => {
        assert.match(view, /const walletItems = useMemo\(\(\) => shown\.slice\(0, limit\)\.map\(/);
        assert.match(view, /\), \[shown, limit, now, onOpenTable, onRefresh, onTransfer, onExplain\]\);/);
        assert.match(view, /const WalletPanel = React\.memo\(function WalletPanel/);
        assert.match(code('components/tickets/TicketWallet.tsx'), /export const TicketWallet = React\.memo\(TicketWalletView\);/);
    });
});
