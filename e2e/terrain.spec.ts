/**
 * Lot 7 (contrat, section 11.5 ; tâches 7.1 et 7.2) — projet Playwright « terrain » : billet hors ligne avec le
 * service worker et scanner du contrôleur, sur l'application démarrée (next start) et la base locale seedée.
 *
 * Données : chaque test prépare son propre événement par scripts/e2e/terrain-setup.ts (partenaire A du seed de
 * test, début à ≈ 20 h de l'heure réelle, billets gratuits émis par free_tickets_claim, contrôleur A affecté) et
 * pose `access.scan_window_before_hours = 24` (D6), remis dans un finally. Aucune route n'accepte d'heure.
 * Comptes : fumee-client (porteur des billets présentés hors ligne), fumee-client-bis (porteur des billets
 * scannés en série, lus par sa route live-code tant qu'ils sont valables ; un billet déjà composté, que cette
 * route refuse par un 409, est relu avec un code calculé par terrain-setup.ts `payload`), fumee-controleur (scanner).
 * Le QR présenté au scanner est tenu devant la caméra simulée jusqu'à l'envoi de la lecture (sonde, support/terrain.ts).
 *
 * Contextes : service worker autorisé seulement pour le client (`serviceWorkers: 'allow'`, D7) ; horloge
 * installée seulement dans le contexte du client du test 1 (jamais chez le contrôleur ni pendant une mesure :
 * marques factices sinon). Le réseau 3G est posé par CDP après le chargement et retiré avant tout setOffline.
 *
 * Les tests s'exécutent dans l'ordre du fichier (projet terrain, fullyParallel: false, --workers=1), sans mode
 * « serial » : un test rouge n'empêche pas les suivants, ni la mesure du scan (écrite avant ses assertions).
 * Les erreurs du navigateur sont imprimées et jointes au rapport, sans bloquer (aucun contrôle de ce type
 * n'est demandé par le contrat pour ce projet).
 *
 * Vague F (fix(7.7)) : marques et sélecteurs des écrans committés. Scanner (E3, fix(7.2e)) : écran « Commencer le
 * contrôle » seul (openScanner, support/terrain.ts : bouton radio de l'événement, plus de repli du lot 6),
 * `data-scan-state` = pending | slow (calque d'envoi), result (plein écran), offline (bandeau) ;
 * `data-scan-result` porté par le seul plein écran ; marques ev-scan:read, ev-scan:pending, ev-scan:result.
 * Billet hors ligne (E2, fix(7.1e)) : `data-ev-offline-state` de OfflineStatusBadge sur la carte (available,
 * missing, not_yet, offline_missing, expired), `data-ev-qr-payload` et `data-ev-qr-counter` de la page hors ligne.
 * Les assertions et les seuils sont inchangés.
 *
 * Lot 8 (contrat 15.4, T26) : tests 8 à 12, un par sujet, pour qu'un rouge attendu n'empêche pas de lire les tests 1 à 7 :
 *  8. barre d'achat fixe (8.2 s) ; 9. plein écran du scanner après défilement forcé (8.2 s) ; 10. taille réelle du lot
 *  hors ligne, [HORS-LIGNE-TRANSFERE] (8.2 x) ; 11. scan repris sans ligne en base (8.2 e) ; 12. écart de caisse sans stub
 *  (8.2 f). Vague F (T26) : expectResumed est dans support/parcours.ts, partagé avec la recette, sans changement.
 */
import type { Browser, BrowserContext, Locator, Page, Request as PwRequest, Response as PwResponse, Route, TestInfo } from '@playwright/test';
import { test, expect, openRoleContext } from './support/fixtures';
import type { RoleKey } from './support/accounts';
import { CDP_NO_THROTTLING, cdpNetworkConditions, NET_3G } from './support/devices';
import { PageGuard } from './support/network';
import { expectResumed, openTicketThumb } from './support/parcours';
import { expectScanMode, openMore, openScannerArea } from './support/pouce';
import { serviceClient } from './support/service';
import {
    codeOf, computedPayload, describeProbe, expectBuyBarAnchored, fmtMs, forgedPayload, installScanProbe, livePayload, median, openScanner, percentile,
    prepareTerrainEvent, presentPayload, presentPayloadNoResult, probeTracks, probeVibrations, restoreTerrainSetting, scanMarks,
    ticketScans, appendPerfFile, writePerfFile, type ProbeRecord, type TerrainEvent,
} from './support/terrain';

const OFFLINE_PATH = '/billet/hors-ligne';
const OFFLINE_CACHE = 'ev-hors-ligne-lot7-1';
/** Contrat 5.3 : ressources publiques que le service worker peut mettre en cache. */
const PUBLIC_ASSETS = [
    '/manifest.json', '/favicon.ico', '/branding/event-village-mark.svg', '/branding/bras-leves-symbole.svg', '/icon-192x192.png', '/icon-512x512.png',
    '/icons/icon-maskable-512.png', '/icons/apple-touch-icon.png',
];
/** D50 : motifs de vibration. */
const VIBRATION_ACCEPTE = [60];
const VIBRATION_REFUS = [120, 60, 120, 60, 120];
const REFUS = new Set(['invalid', 'qr_expired', 'cancelled', 'refunded', 'wrong_event', 'dynamic_qr_required', 'manual_entry_refused', 'payment_required', 'already_used']);

interface Opened { role: string; context: BrowserContext; page: Page; guard: PageGuard }

/** Contextes ouverts par un test, fermés et diagnostiqués dans son finally. */
class Session {
    readonly opened: Opened[] = [];

    constructor(private readonly browser: Browser, private readonly testInfo: TestInfo) {}

    async open(role: RoleKey, opts: { serviceWorkers?: 'allow'; clockOffsetMs?: number; probe?: boolean } = {}): Promise<Opened> {
        const context = await openRoleContext(this.browser, this.testInfo, role, role === 'fumee-controleur' ? 'sombre' : 'clair',
            opts.serviceWorkers ? { serviceWorkers: opts.serviceWorkers } : {});
        if (opts.probe) await context.addInitScript(installScanProbe);
        if (opts.clockOffsetMs !== undefined) await context.clock.install({ time: Date.now() + opts.clockOffsetMs });
        const page = await context.newPage();
        const o = { role, context, page, guard: new PageGuard(page) };
        this.opened.push(o);
        return o;
    }

    /** Page du porteur sur une ressource statique (aucun script de l'application) : origine des appels fetch. */
    async holder(role: RoleKey): Promise<Page> {
        const o = await this.open(role);
        await o.page.goto('/manifest.json');
        return o.page;
    }

    async close(): Promise<void> {
        const issues = this.opened.flatMap(({ role, guard }) => [...guard.blockingIssues(), ...guard.nonBlockingIssues()].map((i) => `${role} : ${i}`));
        if (issues.length > 0) {
            console.log(`[e2e][terrain] ${this.testInfo.title} — observations du navigateur (non bloquantes) :\n${issues.join('\n')}`);
            await this.testInfo.attach('navigateur.txt', { body: issues.join('\n'), contentType: 'text/plain' });
        }
        for (const o of this.opened) await o.context.close();
    }
}

/** Carte du billet dans Mes billets (repérée par son numéro). */
function ticketCard(page: Page, ticketNumber: string): Locator {
    return page.locator('li, article').filter({ hasText: ticketNumber }).last();
}

async function expectOfflineAvailable(page: Page, ticketNumber: string): Promise<void> {
    // Décision du 19/11 : billet en vignette (pas le premier) ouvert d'abord ; attente de l'état inchangée
    await expect(page.locator('article[aria-label^="Billet pour"]').first()).toBeVisible({ timeout: 45_000 });
    await openTicketThumb(page, ticketNumber);
    const card = ticketCard(page, ticketNumber);
    await expect(card, `carte du billet ${ticketNumber} dans Mes billets`).toBeVisible({ timeout: 45_000 });
    await expect(card.locator('[data-ev-offline-state]'),
        `indicateur hors ligne de la carte ${ticketNumber} (contrat 5.2) : « available » attendu après le téléchargement automatique`)
        .toHaveAttribute('data-ev-offline-state', 'available', { timeout: 45_000 });
}

/** Scanne un payload et exige `[data-scan-result=<attendu>]` affiché. */
async function scanAndExpect(ctl: Page, payload: string, what: string, expected: string): Promise<ProbeRecord> {
    const { record } = await presentPayload(ctl, payload, what);
    await expect(ctl.locator(`[data-scan-result="${expected}"]`).first(), `${what} : résultat « ${expected} » attendu (sonde : « ${record.result ?? '—'} »)`).toBeVisible();
    return record;
}

// ── 1. Écart d'horloge ±5 min ─────────────────────────────────────────────

for (const [label, offsetMin] of [['en avance de 5 min', 5], ['en retard de 5 min', -5]] as const) {
    test(`1. téléphone ${label} : codes téléchargés, hors ligne, QR accepté par le contrôleur`, async ({ browser }, testInfo) => {
        test.setTimeout(5 * 60_000);
        const s = new Session(browser, testInfo);
        let ev: TerrainEvent | null = null;
        try {
            ev = prepareTerrainEvent(`écart ${offsetMin > 0 ? '+' : ''}${offsetMin} min`, 'client', 1);
            const ticket = ev.tickets[0];
            const client = await s.open('fumee-client', { serviceWorkers: 'allow', clockOffsetMs: offsetMin * 60_000 });
            await client.page.goto('/tickets');
            await expectOfflineAvailable(client.page, ticket.number);

            await client.context.setOffline(true);
            client.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
            const res = await client.page.goto(`${OFFLINE_PATH}?id=${ticket.id}`);
            expect(res?.fromServiceWorker(), `${OFFLINE_PATH} hors ligne : réponse servie par le service worker`).toBe(true);
            const qr = client.page.locator('[data-ev-qr-payload]');
            await expect(qr, 'QR du billet affiché hors ligne (data-ev-qr-payload)').toBeVisible({ timeout: 20_000 });
            const payload = String(await qr.getAttribute('data-ev-qr-payload'));
            expect(payload, 'payload du QR hors ligne : <préfixe>:<billet>:<6 chiffres>').toMatch(new RegExp(`:${ticket.id}:\\d{6}$`));

            const ctl = await s.open('fumee-controleur', { probe: true });
            await openScanner(ctl.page, ev.title);
            await scanAndExpect(ctl.page, payload, `code affiché par un téléphone ${label}`, 'valid');
            const db = ticketScans(ticket.id);
            expect(db.ticket.status, `billet ${ticket.number} composté`).toBe('UTILISE');
            expect(db.scans.filter((r) => r.accepted).length, `une seule entrée acceptée : ${JSON.stringify(db.scans)}`).toBe(1);
        } finally {
            await s.close();
            restoreTerrainSetting(ev);
        }
    });
}

// ── 2. Cache du service worker sans /api/ ──────────────────────────────────

test('2. cache du service worker : coquille hors ligne et ressources statiques seulement, anciens caches supprimés', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('cache sans api', 'client', 1);
        const ticket = ev.tickets[0];
        const client = await s.open('fumee-client', { serviceWorkers: 'allow' });
        const servedApi: string[] = [];
        client.page.on('response', (r) => {
            if (r.fromServiceWorker() && new URL(r.url()).pathname.startsWith('/api/')) servedApi.push(`${r.status()} ${r.url()}`);
        });

        // Anciens caches créés avant tout enregistrement (page statique : aucun script de l'application)
        await client.page.goto('/manifest.json');
        const before = await client.page.evaluate(async () => {
            const registrations = (await navigator.serviceWorker.getRegistrations()).length;
            for (const name of ['event-village-v1', 'ev-hors-ligne-ancien']) {
                const cache = await caches.open(name);
                await cache.put('/__e2e-ancien', new Response('ancien cache du projet terrain'));
            }
            return { registrations, keys: (await caches.keys()).sort() };
        });
        expect(before, 'anciens caches posés avant l’enregistrement du service worker').toEqual({ registrations: 0, keys: ['ev-hors-ligne-ancien', 'event-village-v1'] });

        await client.page.goto('/tickets');
        await client.page.waitForFunction(async () => {
            const reg = await navigator.serviceWorker.getRegistration('/');
            return reg?.active?.state === 'activated';
        }, null, { timeout: 30_000 });
        await expect.poll(() => client.page.evaluate(async () => (await caches.keys()).sort()), {
            message: `caches après l’activation : seul ${OFFLINE_CACHE} attendu (event-village-v1 et ev-hors-ligne-ancien supprimés)`, timeout: 30_000,
        }).toEqual([OFFLINE_CACHE]);
        await expectOfflineAvailable(client.page, ticket.number);

        const urls = await client.page.evaluate(async (name) => (await (await caches.open(name)).keys()).map((r) => r.url), OFFLINE_CACHE);
        const paths = urls.map((u) => new URL(u));
        const outside = paths.filter((u) => !(u.pathname === OFFLINE_PATH || u.pathname.startsWith('/_next/static/') || PUBLIC_ASSETS.includes(u.pathname)));
        const forbidden = paths.filter((u) => u.pathname.startsWith('/api/') || u.searchParams.has('_rsc'));
        console.log(`[e2e][terrain] cache ${OFFLINE_CACHE} : ${urls.length} entrée(s)\n${urls.join('\n')}`);
        expect(forbidden.map(String), 'aucune réponse /api/ ni charge _rsc en cache').toEqual([]);
        expect(outside.map(String), `cache limité à ${OFFLINE_PATH}, /_next/static/ et aux ressources publiques du contrat 5.3`).toEqual([]);
        expect(paths.some((u) => u.pathname === OFFLINE_PATH), `coquille ${OFFLINE_PATH} en cache`).toBe(true);
        expect(paths.some((u) => u.pathname.startsWith('/_next/static/')), 'ressources /_next/static/ de la coquille en cache').toBe(true);
        expect(servedApi, 'aucune réponse /api/ servie par le service worker').toEqual([]);

        await client.context.setOffline(true);
        client.guard.freeze();
        const outcome = await client.page.evaluate(async (id) => {
            try {
                const r = await fetch(`/api/tickets/${id}/offline-codes`, { cache: 'no-store' });
                return `servi (HTTP ${r.status})`;
            } catch (err) {
                return `rejeté (${err instanceof Error ? err.message : String(err)})`;
            }
        }, ticket.id);
        expect(outcome, 'hors ligne, la route des codes n’est jamais servie depuis un cache').toMatch(/^rejeté/);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 3. Idempotence : réponse perdue puis relance ───────────────────────────

test('3. réponse du scan perdue : relance automatique avec la même clé, une seule entrée', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('idempotence', 'client-bis', 1);
        const ticket = ev.tickets[0];
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        await openScanner(ctl.page, ev.title);

        const posts: Array<string | null> = [];
        ctl.page.on('request', (req) => {
            if (req.method() === 'POST' && new URL(req.url()).pathname === '/api/controller/scan') posts.push(req.headers()['idempotency-key'] ?? null);
        });
        let lost = 0;
        let lostStatus = 0;
        await ctl.page.route('**/api/controller/scan', async (route) => {
            if (route.request().method() !== 'POST' || lost > 0) {
                await route.fallback();
                return;
            }
            lost += 1;
            const served = await route.fetch(); // le serveur traite la lecture…
            lostStatus = served.status();
            await route.abort('timedout'); // … mais l'écran ne voit jamais la réponse
        });

        await presentPayload(ctl.page, await livePayload(holder, ticket.id), 'scan dont la première réponse est perdue', 60_000);
        expect(lost, 'une réponse perdue simulée').toBe(1);
        expect(lostStatus, 'la lecture perdue a bien été traitée par le serveur').toBe(200);
        await expect(ctl.page.locator('[data-scan-result="valid"]').first(),
            `relance automatique après la réponse perdue : « valid » attendu (envois : ${posts.length})`).toBeVisible({ timeout: 30_000 });
        await expect(ctl.page.locator('[data-scan-result="already_used"]'), 'jamais « déjà utilisé » pour la relance de sa propre lecture').toHaveCount(0);
        expect(posts.length, 'au moins deux envois (lecture perdue, puis relance)').toBeGreaterThanOrEqual(2);
        expect(posts[0], 'en-tête Idempotency-Key sur chaque envoi (D39)').toMatch(/^[0-9a-f-]{36}$/i);
        expect(new Set(posts).size, `même clé pour la lecture et sa relance : ${JSON.stringify(posts)}`).toBe(1);

        const db = ticketScans(ticket.id);
        expect(db.scans.filter((r) => r.accepted).length, `une seule ligne acceptée : ${JSON.stringify(db.scans)}`).toBe(1);
        expect(db.scans.filter((r) => r.result === 'already_used').length, `aucune ligne already_used : ${JSON.stringify(db.scans)}`).toBe(0);
        expect(db.ticket.status).toBe('UTILISE');
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 4. Mesure du scan : réseau normal, 3G, puis hors ligne ─────────────────

type Reseau = 'normal' | '3G';
interface ScanRow { reseau: Reseau; attendu: 'valid' | 'already_used'; ticket: string; record: ProbeRecord }
interface MeasuredRow extends ScanRow {
    sondeAttente: number | null;
    sondeResultat: number | null;
    /** Depuis la lecture envoyée par l'écran (dernière lecture avant le POST) : diffère si l'écran a ignoré une lecture. */
    sondeResultatEnvoyee: number | null;
    marqueAttente: number | null;
    marqueResultat: number | null;
}

/** Billets neufs par réseau (série 1), puis relectures « déjà utilisé » par réseau (série 2, D41 : autre pas). */
const SCAN_NEW_PER_NETWORK = 10;
const SCAN_USED_PER_NETWORK = 5;
const SCAN_SOURCES = [
    ['marques', 'attente', (m: MeasuredRow) => m.marqueAttente],
    ['marques', 'resultat', (m: MeasuredRow) => m.marqueResultat],
    ['sonde', 'attente', (m: MeasuredRow) => m.sondeAttente],
    ['sonde', 'resultat', (m: MeasuredRow) => m.sondeResultat],
    ['sonde-lecture-envoyee', 'resultat', (m: MeasuredRow) => m.sondeResultatEnvoyee],
] as const;
const SCAN_DETAIL_HEADER = 'reseau\tattendu\tobtenu_sonde\tbillet\tlectures\tpost\tsonde_attente_ms\tsonde_resultat_ms\tsonde_resultat_lecture_envoyee_ms\tmarque_attente_ms\tmarque_resultat_ms';

interface ScanStat { n: number; med: number | null; p95: number | null; min: number | null; max: number | null }

function scanStats(measured: MeasuredRow[]): Record<string, ScanStat> {
    const out: Record<string, ScanStat> = {};
    for (const reseau of ['normal', '3G'] as const) {
        for (const [source, mesure, pick] of SCAN_SOURCES) {
            const values = measured.filter((m) => m.reseau === reseau).map(pick).filter((v): v is number => v !== null);
            out[`${reseau}:${source}:${mesure}`] = {
                n: values.length, med: median(values), p95: percentile(values, 95),
                min: values.length ? Math.min(...values) : null, max: values.length ? Math.max(...values) : null,
            };
        }
    }
    return out;
}

/** scan.tsv réécrit après chaque lecture : un échec plus loin garde les mesures déjà prises. */
function writeScanSummary(measured: MeasuredRow[]): string {
    const st = scanStats(measured);
    const lines = ['reseau\tsource\tmesure\tn\tmediane_ms\tp95_ms\tmin_ms\tmax_ms'];
    for (const reseau of ['normal', '3G'] as const) {
        for (const [source, mesure] of SCAN_SOURCES) {
            const v = st[`${reseau}:${source}:${mesure}`];
            lines.push([reseau, source, mesure, v.n, fmtMs(v.med), fmtMs(v.p95), fmtMs(v.min), fmtMs(v.max)].join('\t'));
        }
    }
    return writePerfFile('scan.tsv', lines.join('\n'));
}

/**
 * Mesure d'une lecture, prise juste après son résultat : marques de l'application posées depuis la présentation
 * (aucune lecture suivante n'est encore présentée) et sonde ; ligne ajoutée à scan-lectures.tsv, scan.tsv réécrit.
 */
async function measureRow(page: Page, row: ScanRow, measured: MeasuredRow[]): Promise<MeasuredRow> {
    const lo = row.record.armedAt;
    const since = async () => (await scanMarks(page)).filter((m) => m.startTime >= lo).sort((a, b) => a.startTime - b.startTime);
    let marks = await since();
    // Marque de résultat posée après l'affichage relevé par la sonde : relue pendant 1 s au plus (aucune attente sans marque de lecture)
    for (let i = 0; i < 5; i++) {
        const r = marks.find((m) => m.name === 'ev-scan:read');
        if (!r || marks.some((m) => m.name === 'ev-scan:result' && m.startTime >= r.startTime)) break;
        await page.waitForTimeout(200);
        marks = await since();
    }
    const read = marks.find((m) => m.name === 'ev-scan:read') ?? null;
    const pending = read ? marks.find((m) => m.name === 'ev-scan:pending' && m.startTime >= read.startTime) ?? null : null;
    const result = read ? marks.find((m) => m.name === 'ev-scan:result' && m.startTime >= read.startTime) ?? null : null;
    const p = row.record;
    const m: MeasuredRow = {
        ...row,
        sondeAttente: p.readAt !== null && p.pendingAt !== null ? p.pendingAt - p.readAt : null,
        sondeResultat: p.readAt !== null && p.resultAt !== null ? p.resultAt - p.readAt : null,
        sondeResultatEnvoyee: p.lastReadAt !== null && p.resultAt !== null ? p.resultAt - p.lastReadAt : null,
        marqueAttente: read && pending ? pending.startTime - read.startTime : null,
        marqueResultat: read && result ? result.startTime - read.startTime : null,
    };
    measured.push(m);
    appendPerfFile('scan-lectures.tsv', SCAN_DETAIL_HEADER, [[m.reseau, m.attendu, m.record.result ?? '', m.ticket, m.record.reads, m.record.postAt !== null ? 'oui' : 'non',
        fmtMs(m.sondeAttente), fmtMs(m.sondeResultat), fmtMs(m.sondeResultatEnvoyee), fmtMs(m.marqueAttente), fmtMs(m.marqueResultat)].join('\t')]);
    writeScanSummary(measured);
    console.log(`[SCAN-MESURE] ${m.reseau} ${m.attendu} ${m.ticket} : obtenu « ${m.record.result ?? '—'} », lectures ${m.record.reads}, `
        + `sonde résultat − lecture ${fmtMs(m.sondeResultat)} ms, marques attente ${fmtMs(m.marqueAttente)} ms / résultat ${fmtMs(m.marqueResultat)} ms`);
    return m;
}

/**
 * QR du pas courant d'un billet DÉJÀ COMPOSTÉ, d'un autre pas que `used` (anti-doublon D41). La route live-code
 * du porteur refuse un billet UTILISE (409, run 72) : le code est calculé par terrain-setup.ts `payload`
 * (lib/security/totp.ts, secret de la base locale), qui attend réellement le pas suivant si besoin (20 s au plus).
 */
function freshPayload(ticketId: string, used: string): string {
    const out = computedPayload(ticketId, codeOf(used));
    if (out.payload === used) throw new Error(`payload calculé du billet ${ticketId} identique à la lecture précédente`);
    if (out.status !== 'UTILISE') console.log(`[e2e][terrain] billet ${ticketId} au statut ${out.status} avant sa relecture (UTILISE attendu)`);
    return out.payload;
}

test('4. mesure du scan : billets neufs en réseau normal puis en 3G, relectures « déjà utilisé », puis une lecture hors ligne', async ({ browser }, testInfo) => {
    test.setTimeout(15 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('mesure du scan', 'client-bis', 2 * SCAN_NEW_PER_NETWORK);
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        await openScanner(ctl.page, ev.title);
        writePerfFile('scan-lectures.tsv', SCAN_DETAIL_HEADER); // en-tête seul : les lignes sont ajoutées au fil des lectures
        const fileSummary = writeScanSummary([]);
        console.log(`[SCAN-MESURE] réseau 3G (D83) : latence ${NET_3G.latency} ms, ${NET_3G.downloadThroughput * 8 / 1000} kbit/s descendant, `
            + `${NET_3G.uploadThroughput * 8 / 1000} kbit/s montant ; tableaux tenus à jour lecture par lecture dans ${fileSummary} et scan-lectures.tsv`);

        // Bridage par CDP après le chargement (D83) ; jamais combiné à setOffline
        const cdp = await ctl.context.newCDPSession(ctl.page);
        await cdp.send('Network.enable');
        const setNetwork = async (reseau: Reseau): Promise<void> => {
            await cdp.send('Network.emulateNetworkConditions', reseau === '3G' ? cdpNetworkConditions(NET_3G) : CDP_NO_THROTTLING);
        };
        const measured: MeasuredRow[] = [];
        const series: Record<Reseau, typeof ev.tickets> = {
            normal: ev.tickets.slice(0, SCAN_NEW_PER_NETWORK),
            '3G': ev.tickets.slice(SCAN_NEW_PER_NETWORK, 2 * SCAN_NEW_PER_NETWORK),
        };
        const used = new Map<string, string>();

        // Série 1 : billets neufs, réseau normal puis 3G (mesures écrites avant toute relecture)
        for (const reseau of ['normal', '3G'] as const) {
            await setNetwork(reseau);
            for (const t of series[reseau]) {
                const payload = await livePayload(holder, t.id);
                used.set(t.id, payload);
                const { record } = await presentPayload(ctl.page, payload, `${reseau} : billet neuf ${t.number}`);
                await measureRow(ctl.page, { reseau, attendu: 'valid', ticket: t.number, record }, measured);
            }
        }
        // Série 2 : relectures « déjà utilisé », exigées (un POST et l'affichage already_used), réseau normal puis 3G
        for (const reseau of ['normal', '3G'] as const) {
            await setNetwork(reseau);
            for (const t of series[reseau].slice(0, SCAN_USED_PER_NETWORK)) {
                const payload = freshPayload(t.id, used.get(t.id) as string);
                const { index, record } = await presentPayload(ctl.page, payload, `${reseau} : billet déjà utilisé ${t.number}`);
                const m = await measureRow(ctl.page, { reseau, attendu: 'already_used', ticket: t.number, record }, measured);
                expect.soft(m.record.postAt, `${reseau} : relecture du billet déjà utilisé ${t.number} envoyée au serveur (POST) — ${await describeProbe(ctl.page, index)}`).not.toBeNull();
            }
        }
        await setNetwork('normal');
        await cdp.detach();

        const results = scanStats(measured);
        const ignored = measured.filter((m) => m.record.reads > 1);
        console.log(`[SCAN-MESURE] lectures ignorées par l'écran (QR relu au moins une fois avant l'envoi) : ${ignored.length} sur ${measured.length}`
            + `${ignored.length ? ` (${ignored.map((m) => `${m.reseau} ${m.ticket} : ${m.record.reads} lectures`).join(', ')})` : ''}`);
        for (const [key, st] of Object.entries(results)) {
            console.log(`[SCAN-MESURE] ${key} : n=${st.n} médiane=${fmtMs(st.med)} ms p95=${fmtMs(st.p95)} ms (min ${fmtMs(st.min)}, max ${fmtMs(st.max)})`);
        }
        await testInfo.attach('scan.tsv', { path: fileSummary, contentType: 'text/tab-separated-values' });
        const probe3g = results['3G:sonde:resultat'];
        if (probe3g.med !== null && probe3g.med < NET_3G.latency) {
            console.log(`[SCAN-MESURE] AVERTISSEMENT : médiane 3G résultat − lecture (sonde) ${fmtMs(probe3g.med)} ms < latence simulée ${NET_3G.latency} ms : bridage CDP peut-être non appliqué`);
        }
        for (const key of ['normal:marques:attente', 'normal:marques:resultat', '3G:marques:attente', '3G:marques:resultat']) {
            console.log(`[SCAN-MESURE] AVERTISSEMENT (non bloquant) ${key} p95=${fmtMs(results[key].p95)} ms`);
        }

        // Hors ligne : une lecture → état « Hors ligne », aucune vibration (D47)
        await ctl.context.setOffline(true);
        ctl.guard.freeze();
        // Billet 1 composté : code calculé (la route live-code le refuse) ; aucun envoi attendu hors ligne
        const offline = await presentPayloadNoResult(ctl.page, computedPayload(ev.tickets[0].id).payload, 'lecture hors ligne');
        await expect.soft(ctl.page.locator('[data-scan-state="offline"]').first(), 'lecture hors ligne : état data-scan-state="offline"').toBeAttached({ timeout: 10_000 });
        const offlineVibrations = (await probeVibrations(ctl.page)).filter((v) => offline.record.readAt !== null && v.at >= offline.record.readAt);
        expect.soft(offlineVibrations.map((v) => v.pattern), 'aucune vibration pour un incident technique (hors ligne)').toEqual([]);
        await ctl.context.setOffline(false);

        // Assertions (après l'écriture des mesures, pour que le run « avant » les produise)
        for (const m of measured) {
            expect.soft(m.record.result, `${m.reseau} billet ${m.ticket} : résultat affiché`).toBe(m.attendu);
        }
        for (const reseau of ['normal', '3G'] as const) {
            const expected = measured.filter((m) => m.reseau === reseau).length;
            for (const mesure of ['attente', 'resultat'] as const) {
                expect.soft(results[`${reseau}:marques:${mesure}`].n,
                    `${reseau} : marques performance.mark('ev-scan:read' et 'ev-scan:${mesure === 'attente' ? 'pending' : 'result'}') pour chacune des ${expected} lectures (contrat 6.1, cas 5)`).toBe(expected);
            }
            const att = results[`${reseau}:marques:attente`].med;
            expect.soft(att !== null && att <= 300, `${reseau} : médiane attente − lecture ≤ 300 ms (mesurée : ${fmtMs(att)} ms)`).toBe(true);
        }
        const res = results['normal:marques:resultat'].med;
        expect.soft(res !== null && res <= 1_000, `réseau normal : médiane résultat − lecture ≤ 1 000 ms (mesurée : ${fmtMs(res)} ms)`).toBe(true);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 5. Vibrations distinctes ───────────────────────────────────────────────

test('5. vibrations : accepté [60], refusé [120,60,120,60,120], motifs distincts, aucune vibration à la lecture', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('vibrations', 'client-bis', 2);
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        await openScanner(ctl.page, ev.title);

        const accepted = await scanAndExpect(ctl.page, await livePayload(holder, ev.tickets[0].id), 'billet valide', 'valid');
        await expect.poll(async () => (await probeVibrations(ctl.page)).filter((v) => v.at >= (accepted.readAt as number)).length,
            { message: 'au moins une vibration pour l’entrée acceptée', timeout: 5_000 }).toBeGreaterThan(0);
        await ctl.page.waitForTimeout(300); // une vibration posée par un effet après l'affichage est aussi relevée
        // Fenêtre de l'accepté relevée AVANT de présenter le code falsifié (de sa première lecture à maintenant) :
        // l'assertion D50 de l'accepté est jugée même si la lecture suivante échoue
        const acceptWindow = (await probeVibrations(ctl.page)).filter((v) => v.at >= (accepted.readAt as number)).map((v) => v.pattern);
        console.log(`[e2e][terrain] vibrations reçues pour l'accepté (lectures : ${accepted.reads}) : ${JSON.stringify(acceptWindow)}`);
        expect.soft(acceptWindow, 'accepté : exactement une vibration [60] (D50 ; plus de vibration de 80 ms à la lecture)').toEqual([VIBRATION_ACCEPTE]);

        const refusedPayload = forgedPayload(await livePayload(holder, ev.tickets[1].id));
        const { index: refusedIndex, record: refused } = await presentPayload(ctl.page, refusedPayload, 'code qui ne se vérifie pas');
        expect(REFUS.has(String(refused.result)), `code falsifié : résultat de refus attendu, obtenu « ${refused.result ?? '—'} » — ${await describeProbe(ctl.page, refusedIndex)}`).toBe(true);
        await expect.poll(async () => (await probeVibrations(ctl.page)).filter((v) => v.at >= (refused.readAt as number)).length,
            { message: 'une vibration pour le refus', timeout: 5_000 }).toBeGreaterThan(0);

        const refuseWindow = (await probeVibrations(ctl.page)).filter((v) => v.at >= (refused.readAt as number)).map((v) => v.pattern);
        console.log(`[e2e][terrain] vibrations reçues pour le refus (lectures : ${refused.reads}) : ${JSON.stringify(refuseWindow)}`);
        expect(refuseWindow, 'refusé : exactement une vibration [120,60,120,60,120] (D50)').toEqual([VIBRATION_REFUS]);
        expect(JSON.stringify(acceptWindow)).not.toBe(JSON.stringify(refuseWindow));
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 6. Caméra libérée en arrière-plan ──────────────────────────────────────

test('6. onglet en arrière-plan : pistes de la caméra arrêtées', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('camera en arriere-plan', 'client-bis', 1);
        const ctl = await s.open('fumee-controleur', { probe: true });
        await openScanner(ctl.page, ev.title);
        const live = (await probeTracks(ctl.page)).filter((t) => t.kind === 'video' && t.readyState === 'live');
        expect(live.length, 'caméra simulée en marche avant le passage en arrière-plan').toBeGreaterThan(0);

        await ctl.page.evaluate(() => {
            Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
            Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
            document.dispatchEvent(new Event('visibilitychange'));
        });
        await expect.poll(async () => (await probeTracks(ctl.page)).filter((t) => t.kind === 'video' && t.readyState !== 'ended').length, {
            message: 'pistes vidéo encore actives après visibilitychange (hidden) : la caméra doit être libérée (D48)', timeout: 10_000,
        }).toBe(0);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 7. Reprise de session du contrôleur (amendement A10) ───────────────────
//
// Demande de l'utilisateur du 04/11 : « quand je scanne quelqu'un et que je quitte l'application et je reviens, les
// données sont parties ». Le contrôleur scanne, quitte (autre page puis retour, rechargement, arrière-plan simulé par
// visibilitychange) et revient : même événement, même mode, compteur et historique relus sur le serveur, caméra
// relancée par « Reprendre le contrôle », puis un autre billet. Enfin, deux scans en cours au moment de la sortie
// (réponse perdue pendant un passage en arrière-plan ; application rechargée pendant l'envoi) : au retour, chacun est
// renvoyé avec la MÊME clé, le verdict d'origine est affiché (« Résultat retrouvé ») et la base n'a qu'une entrée.

const PENDING_PREFIX = 'ev-scan-pending:';

/** Compteur de la barre d'état (« Vos entrées : N entrée(s) » ou « Porte X : N entrée(s) »), servi par le serveur. */
async function expectDoorCount(page: Page, n: number, what: string): Promise<void> {
    const re = new RegExp(`^(?:Vos entrées|Porte .+) : ${n} entrées?$`);
    await expect(page.getByRole('status').filter({ hasText: re }).first(),
        `${what} : compteur de porte relu sur le serveur, ${n} entrée(s) attendue(s)`).toBeVisible({ timeout: 20_000 });
}

/** Historique « Derniers scans » (servi par /api/controller/scans) : ouvert au besoin, chaque billet présent. */
async function expectHistory(page: Page, ticketNumbers: string[], what: string): Promise<void> {
    // Lot « Pouce » (recalé, signalé au rapport) : l'historique est sous « Plus » ; la feuille est refermée après la lecture
    const sheet = await openMore(page);
    const toggle = sheet.getByRole('button', { name: /derniers scans/i });
    await expect(toggle, `${what} : historique « Derniers scans » affiché`).toBeVisible({ timeout: 20_000 });
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') await toggle.click();
    for (const number of ticketNumbers) {
        await expect(sheet.getByText(number).filter({ visible: true }).first(), `${what} : billet ${number} dans l'historique relu sur le serveur`).toBeVisible({ timeout: 20_000 });
    }
    await page.keyboard.press('Escape');
    await expect(sheet, `${what} : « Plus » refermé`).toBeHidden();
}

async function setVisibility(page: Page, state: 'hidden' | 'visible'): Promise<void> {
    await page.evaluate((v) => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v });
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => v === 'hidden' });
        document.dispatchEvent(new Event('visibilitychange'));
    }, state);
}

async function waitVideoPlaying(page: Page, what: string): Promise<void> {
    await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 })
        .catch((err: unknown) => {
            throw new Error(`${what} : aucun flux vidéo en lecture (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
        });
    await expect.poll(async () => (await probeTracks(page)).filter((t) => t.kind === 'video' && t.readyState === 'live').length,
        { message: `${what} : piste vidéo en marche`, timeout: 10_000 }).toBeGreaterThan(0);
}

/** Résultat d'origine affiché après un renvoi avec la même clé : « valid », « Résultat retrouvé », jamais « déjà utilisé ». */
async function expectRecovered(page: Page, what: string): Promise<void> {
    await expect(page.locator('[data-scan-result="valid"][data-scan-recovered="true"]').first(),
        `${what} : scan renvoyé avec sa clé, verdict d'origine affiché`).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(/résultat retrouvé/i).first(), `${what} : ligne « Résultat retrouvé »`).toBeVisible();
    await expect(page.locator('[data-scan-result="already_used"]'), `${what} : jamais « déjà utilisé » pour le renvoi de sa propre lecture`).toHaveCount(0);
}

/** POST du scan terminés en erreur réseau (sonde du scanner, depuis le chargement de la page). */
async function probePostErrors(page: Page): Promise<number> {
    return page.evaluate(() => {
        const probe = (window as unknown as { __evScanProbe?: { posts: Array<{ error: string | null }> } }).__evScanProbe;
        if (!probe) throw new Error('sonde du scanner absente de la page');
        return probe.posts.filter((p) => p.error !== null).length;
    });
}

/** Clés d'idempotence des scans en attente gardés sur l'appareil (localStorage). */
async function pendingScanKeys(page: Page): Promise<string[]> {
    return page.evaluate((prefix) => Object.keys(window.localStorage).filter((k) => k.startsWith(prefix)).map((k) => {
        try {
            return String((JSON.parse(window.localStorage.getItem(k) ?? '{}') as { key?: unknown }).key ?? '');
        } catch (err) {
            return `illisible : ${err instanceof Error ? err.message : String(err)}`;
        }
    }), PENDING_PREFIX);
}

test('7. reprise de session : même événement et même mode après une sortie, chiffres et historique relus, « Reprendre le contrôle », scan sans réponse renvoyé avec sa clé', async ({ browser }, testInfo) => {
    test.setTimeout(6 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('reprise de session', 'client-bis', 4);
        const [t1, t2, t3, t4] = ev.tickets;
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        const page = ctl.page;
        await openScanner(page, ev.title);

        // 1. Un billet valide
        await scanAndExpect(page, await livePayload(holder, t1.id), 'reprise : billet 1', 'valid');
        await expectDoorCount(page, 1, 'après le billet 1');

        // 2a. Autre page, puis retour arrière
        await page.goto('/controller/profile');
        await expect(page.getByRole('heading', { level: 1 }).first(), 'page du profil du contrôleur ouverte').toBeVisible({ timeout: 30_000 });
        await page.goBack();
        await expectResumed(page, ev.title, 'camera', 'retour arrière depuis le profil');
        await expectDoorCount(page, 1, 'retour arrière');
        await expectHistory(page, [t1.number], 'retour arrière');

        // 2b. Mode « Saisie manuelle » retenu au rechargement ; retour à la caméra (démarrage immédiat : toucher)
        await page.getByRole('button', { name: /^saisie manuelle$/i }).click();
        await expectScanMode(page, 'manual');
        await page.reload();
        await expectResumed(page, ev.title, 'manual', 'rechargement en saisie manuelle');
        await expectDoorCount(page, 1, 'rechargement');
        await expectHistory(page, [t1.number], 'rechargement');
        await page.getByRole('button', { name: /^caméra$/i }).click();
        await waitVideoPlaying(page, 'retour à la caméra après le rechargement');

        // 2c. Arrière-plan (appel, autre application) : caméra coupée ; au retour, chiffres relus et « Reprendre le contrôle »
        await setVisibility(page, 'hidden');
        await expect.poll(async () => (await probeTracks(page)).filter((t) => t.kind === 'video' && t.readyState !== 'ended').length, {
            message: 'arrière-plan : pistes vidéo arrêtées (D48)', timeout: 10_000,
        }).toBe(0);
        const reread = page.waitForRequest((r) => r.method() === 'GET' && new URL(r.url()).pathname === '/api/controller/scans', { timeout: 15_000 });
        await setVisibility(page, 'visible');
        await reread.catch((err: unknown) => {
            throw new Error(`retour au premier plan : GET /api/controller/scans non relu (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
        });
        const resume = page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i });
        await expect(resume, 'retour au premier plan : écran « Reprendre le contrôle » (aucun redémarrage sans geste)').toBeVisible();
        expect((await probeTracks(page)).filter((t) => t.kind === 'video' && t.readyState === 'live').length,
            'retour au premier plan : caméra encore coupée avant le geste').toBe(0);
        await expect(page.getByRole('heading', { level: 1, name: ev.title }), 'arrière-plan : même événement').toBeVisible();

        // 3. Un geste relance la caméra, puis un autre billet
        await resume.click();
        await waitVideoPlaying(page, '« Reprendre le contrôle »');
        await scanAndExpect(page, await livePayload(holder, t2.id), 'reprise : billet 2 après « Reprendre le contrôle »', 'valid');
        await expectDoorCount(page, 2, 'après le billet 2');

        // 4. Scan en cours au moment de la sortie : le serveur traite la lecture, l'écran n'en voit jamais la réponse
        const keys: Array<string | null> = [];
        page.on('request', (req) => {
            if (req.method() === 'POST' && new URL(req.url()).pathname === '/api/controller/scan') keys.push(req.headers()['idempotency-key'] ?? null);
        });

        // 4a. Réponse perdue (route.abort) pendant que l'application est en arrière-plan (appel entrant), puis retour
        let served = 0;
        let servedStatus = 0;
        let releaseAbort: () => void = () => undefined;
        const abortGate = new Promise<void>((resolve) => { releaseAbort = resolve; });
        const loseWhileAway = async (route: Route): Promise<void> => {
            if (route.request().method() !== 'POST') {
                await route.fallback();
                return;
            }
            if (served === 0) {
                served += 1;
                servedStatus = (await route.fetch()).status(); // le serveur traite la lecture…
                await abortGate;
            }
            await route.abort('timedout'); // … mais aucune réponse n'arrive, ni aux relances
        };
        await page.route('**/api/controller/scan', loseWhileAway);
        const keysBefore3 = keys.length;
        const errorsBefore3 = await probePostErrors(page);
        await presentPayloadNoResult(page, await livePayload(holder, t3.id), 'reprise : billet 3, réponse perdue pendant la sortie');
        await expect.poll(() => served, { message: 'billet 3 : lecture reçue par le serveur', timeout: 20_000 }).toBe(1);
        // served passe à 1 avant la fin de route.fetch() : attendre la réponse du serveur avant d'en lire le statut
        // (run 85 : statut lu à 0, la réponse n'était pas encore arrivée).
        await expect.poll(() => servedStatus, { message: 'billet 3 : réponse du serveur reçue par l’interception', timeout: 20_000 }).not.toBe(0);
        expect(servedStatus, 'billet 3 : la lecture a bien été traitée par le serveur').toBe(200);
        await setVisibility(page, 'hidden'); // l'application passe en arrière-plan pendant l'envoi
        releaseAbort();
        await expect.poll(async () => (await probePostErrors(page)) - errorsBefore3, {
            message: 'billet 3 : trois essais sans réponse (même clé)', timeout: 30_000,
        }).toBeGreaterThanOrEqual(3);
        await expect.poll(() => pendingScanKeys(page), { message: 'billet 3 : scan gardé sur l’appareil avec sa clé', timeout: 10_000 })
            .toEqual([keys[keysBefore3]]);
        await expect(page.locator('[data-scan-result]'), 'billet 3 : aucun écran d’incident pendant la sortie (renvoi au retour)').toHaveCount(0);
        await page.unroute('**/api/controller/scan', loseWhileAway);
        await setVisibility(page, 'visible'); // retour au premier plan
        await expectRecovered(page, 'billet 3, retour au premier plan');
        const keys3 = keys.slice(keysBefore3);
        expect(keys3.length, `billet 3 : trois essais puis le renvoi au retour : ${JSON.stringify(keys3)}`).toBeGreaterThanOrEqual(4);
        expect(keys3[0], 'en-tête Idempotency-Key (D39)').toMatch(/^[0-9a-f-]{36}$/i);
        expect(new Set(keys3).size, `billet 3 : même clé pour la lecture, ses relances et le renvoi : ${JSON.stringify(keys3)}`).toBe(1);
        await expect.poll(() => pendingScanKeys(page), { message: 'billet 3 : scan en attente effacé au verdict', timeout: 10_000 }).toEqual([]);
        const db3 = ticketScans(t3.id);
        expect(db3.scans.filter((r) => r.accepted).length, `billet 3 : une seule entrée acceptée : ${JSON.stringify(db3.scans)}`).toBe(1);
        expect(db3.scans.filter((r) => r.result === 'already_used').length, `billet 3 : aucune ligne already_used : ${JSON.stringify(db3.scans)}`).toBe(0);
        expect(db3.ticket.status).toBe('UTILISE');
        await expectDoorCount(page, 3, 'après le renvoi du billet 3');

        // Le résultat retrouvé attend un toucher ; la caméra, coupée pendant la sortie, repart d'un geste
        await page.locator('[data-scan-recovered="true"]').first().click();
        await expect(page.locator('[data-scan-result]'), 'résultat retrouvé fermé d’un toucher').toHaveCount(0);
        await page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }).click();
        await waitVideoPlaying(page, 'avant le billet 4');

        // 4b. Application fermée puis rouverte pendant l'envoi (réponse jamais reçue)
        let held = 0;
        let heldStatus = 0;
        let released = false;
        const holdResponse = async (route: Route): Promise<void> => {
            if (released || route.request().method() !== 'POST') {
                await route.fallback();
                return;
            }
            if (held === 0) {
                held += 1;
                heldStatus = (await route.fetch()).status(); // le serveur traite la lecture…
            }
            // … et la réponse n'est jamais rendue : la page est rechargée pendant l'attente
            await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
        };
        await page.route('**/api/controller/scan', holdResponse);
        const keysBefore4 = keys.length;
        await presentPayloadNoResult(page, await livePayload(holder, t4.id), 'reprise : billet 4, application fermée pendant l’envoi');
        await expect.poll(() => held, { message: 'billet 4 : lecture reçue par le serveur', timeout: 20_000 }).toBe(1);
        // held passe à 1 avant la fin de route.fetch() : le statut est attendu, pas lu dans la foulée (run 162 : 0).
        await expect.poll(() => heldStatus, { message: 'billet 4 : la lecture a bien été traitée par le serveur', timeout: 20_000 }).toBe(200);
        await expect(page.locator('[data-scan-state="pending"], [data-scan-state="slow"]').first(), 'billet 4 : envoi en cours, réponse attendue').toBeAttached();
        expect(await pendingScanKeys(page), 'billet 4 : clé gardée sur l’appareil pendant l’envoi').toEqual([keys[keysBefore4]]);
        released = true;
        await page.reload(); // fermeture puis réouverture de l'application pendant l'envoi
        await expectRecovered(page, 'billet 4, réouverture');
        await page.unroute('**/api/controller/scan', holdResponse);
        const keys4 = keys.slice(keysBefore4);
        expect(keys4.length, `billet 4 : lecture puis renvoi à la réouverture : ${JSON.stringify(keys4)}`).toBeGreaterThanOrEqual(2);
        expect(new Set(keys4).size, `billet 4 : même clé pour la lecture et le renvoi : ${JSON.stringify(keys4)}`).toBe(1);
        await expect.poll(() => pendingScanKeys(page), { message: 'billet 4 : scan en attente effacé au verdict', timeout: 10_000 }).toEqual([]);
        const db4 = ticketScans(t4.id);
        expect(db4.scans.filter((r) => r.accepted).length, `billet 4 : une seule entrée acceptée : ${JSON.stringify(db4.scans)}`).toBe(1);
        expect(db4.scans.filter((r) => r.result === 'already_used').length, `billet 4 : aucune ligne already_used : ${JSON.stringify(db4.scans)}`).toBe(0);
        expect(db4.ticket.status).toBe('UTILISE');
        await expectDoorCount(page, 4, 'après le renvoi du billet 4');
        await expectResumed(page, ev.title, 'camera', 'réouverture pendant l’envoi');
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 8 et 9. Éléments fixes de l'interface (lot 8, 8.2 s) ───────────────────

test('8. barre d’achat de la fiche : collée au bas de l’écran en haut de page et à mi-page, pleine largeur', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('barre achat', 'client', 0, { priceFcfa: 5000 });
        const client = await s.open('fumee-client');
        await client.page.goto(`/events/${ev.eventId}`);
        await client.page.getByRole('button', { name: /^ajouter un billet entrée générale/i }).click();
        await expectBuyBarAnchored(client.page, 'fiche de l’événement');
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

test('9. résultat du scanner : plein écran égal à la fenêtre, page défilée de force', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('plein ecran', 'client-bis', 1);
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        await openScanner(ctl.page, ev.title);
        // Code refusé : l'écran reste 3 s, le temps de la mesure, et le billet ne change pas d'état
        await presentPayload(ctl.page, forgedPayload(await livePayload(holder, ev.tickets[0].id)), 'code qui ne se vérifie pas');
        const box = await ctl.page.evaluate(() => {
            const overlay = document.querySelector('[data-scan-state="result"]');
            if (!overlay) return null;
            document.body.style.minHeight = '3000px';
            window.scrollTo({ top: 1000, behavior: 'instant' });
            const r = overlay.getBoundingClientRect();
            // Diagnostic (runs 342, 367, 371 : scrollY 0) : élément qui défile, débordements et hauteurs de <html> et <body>
            const cs = (el: Element) => { const c = getComputedStyle(el); return `${c.overflowX}/${c.overflowY} h=${c.height} min=${c.minHeight} max=${c.maxHeight} d=${c.display} pos=${c.position} contain=${c.contain} cls=${el.getAttribute("class")}`; };
            const diag = {
                scrolling: document.scrollingElement?.tagName ?? null,
                scrollTop: document.scrollingElement?.scrollTop ?? null,
                htmlScrollHeight: document.documentElement.scrollHeight,
                html: cs(document.documentElement), body: cs(document.body),
                bodyInline: document.body.getAttribute('style'), htmlInline: document.documentElement.getAttribute('style'),
            };
            return { scrollY: window.scrollY, top: r.top, bottom: r.bottom, left: r.left, right: r.right, innerWidth: window.innerWidth, innerHeight: window.innerHeight, diag };
        });
        if (!box) throw new Error('plein écran du scanner fermé avant la mesure');
        const seen = JSON.stringify(box);
        expect(box.scrollY, `page défilée de force : ${seen}`).toBeGreaterThan(0);
        expect({ top: Math.round(box.top), left: Math.round(box.left), right: Math.round(box.right), bottom: Math.round(box.bottom) }, `rectangle du plein écran : ${seen}`)
            .toEqual({ top: 0, left: 0, right: box.innerWidth, bottom: box.innerHeight });
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 10. Taille réelle du lot hors ligne (lot 8, 8.2 x) ─────────────────────

const OFFLINE_LOT_MAX_ENCODED = 40_000;

test('10. lot hors ligne : réponse compressée en gzip, moins de 40 000 octets transférés', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('taille du lot', 'client', 1);
        const ticket = ev.tickets[0];
        const client = await s.open('fumee-client');
        const lotPath = `/api/tickets/${ticket.id}/offline-codes`;
        const responded = client.page.waitForResponse((r) => new URL(r.url()).pathname === lotPath && r.request().method() === 'GET', { timeout: 45_000 });
        await client.page.goto('/tickets');
        const res = await responded;
        await res.finished();
        expect(res.status(), `téléchargement automatique du lot ${lotPath}`).toBe(200);
        const encoding = (await res.allHeaders())['content-encoding'] ?? null;
        const sizes = await res.request().sizes();
        // Ni content-length (absent en chunked), ni APIRequestContext : seule la mesure du navigateur dit ce qui a transité
        await expect.poll(() => client.page.evaluate((p) => performance.getEntriesByType('resource').filter((e) => new URL(e.name).pathname === p).length, lotPath), {
            message: 'mesure du navigateur (Resource Timing) du téléchargement du lot', timeout: 10_000,
        }).toBeGreaterThan(0);
        const timing = await client.page.evaluate((p) => {
            const entry = performance.getEntriesByType('resource').find((e) => new URL(e.name).pathname === p) as PerformanceResourceTiming;
            return { encodedBodySize: entry.encodedBodySize, decodedBodySize: entry.decodedBodySize, transferSize: entry.transferSize };
        }, lotPath);
        console.log(`[HORS-LIGNE-TRANSFERE] content-encoding=${encoding ?? 'aucun'} encodedBodySize=${timing.encodedBodySize} decodedBodySize=${timing.decodedBodySize} `
            + `transferSize=${timing.transferSize} responseBodySize=${sizes.responseBodySize} responseHeadersSize=${sizes.responseHeadersSize}`);
        expect(timing.decodedBodySize, 'taille décompressée du lot lue par le navigateur').toBeGreaterThan(0);
        expect.soft(encoding, 'en-tête content-encoding de la réponse du lot').toBe('gzip');
        expect.soft(timing.encodedBodySize, 'corps transféré plus petit que le corps décompressé').toBeLessThan(timing.decodedBodySize);
        expect.soft(timing.encodedBodySize, `corps transféré sous ${OFFLINE_LOT_MAX_ENCODED} octets`).toBeLessThan(OFFLINE_LOT_MAX_ENCODED);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 11. Scan repris sans ligne en base (lot 8, 8.2 e) ──────────────────────

test('11. lecture jamais arrivée au serveur : au retour, « non traité », pas de « Résultat retrouvé », billet intact', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('renvoi seulement', 'client-bis', 1);
        const ticket = ev.tickets[0];
        const holder = await s.holder('fumee-client-bis');
        const ctl = await s.open('fumee-controleur', { probe: true });
        const page = ctl.page;
        await openScanner(page, ev.title);

        const keys: Array<string | null> = [];
        page.on('request', (req) => {
            if (req.method() === 'POST' && new URL(req.url()).pathname === '/api/controller/scan') keys.push(req.headers()['idempotency-key'] ?? null);
        });

        // Toute lecture est coupée AVANT le serveur (aucun route.fetch) ; la première attend que l'application soit sortie
        let blocked = 0;
        let releaseAbort: () => void = () => undefined;
        const abortGate = new Promise<void>((resolve) => { releaseAbort = resolve; });
        const blockBeforeServer = async (route: Route): Promise<void> => {
            if (route.request().method() !== 'POST') {
                await route.fallback();
                return;
            }
            blocked += 1;
            if (blocked === 1) await abortGate;
            await route.abort('timedout');
        };
        await page.route('**/api/controller/scan', blockBeforeServer);
        const errorsBefore = await probePostErrors(page);
        await presentPayloadNoResult(page, await livePayload(holder, ticket.id), 'renvoi seulement : lecture coupée avant le serveur');
        await expect.poll(() => blocked, { message: 'lecture interceptée avant le serveur', timeout: 20_000 }).toBe(1);
        await setVisibility(page, 'hidden'); // l'application passe en arrière-plan pendant l'envoi
        releaseAbort();
        await expect.poll(async () => (await probePostErrors(page)) - errorsBefore, {
            message: 'trois essais sans réponse (même clé)', timeout: 30_000,
        }).toBeGreaterThanOrEqual(3);
        await expect.poll(() => pendingScanKeys(page), { message: 'scan gardé sur l’appareil avec sa clé', timeout: 10_000 }).toEqual([keys[0]]);
        const blockedTotal = blocked;
        await page.unroute('**/api/controller/scan', blockBeforeServer);

        const resumed = page.waitForRequest((r) => r.method() === 'POST' && new URL(r.url()).pathname === '/api/controller/scan', { timeout: 20_000 });
        await setVisibility(page, 'visible'); // retour au premier plan : le scan est renvoyé
        const body = (await resumed).postDataJSON() as Record<string, unknown>;

        expect.soft(body.replayOnly, `renvoi au retour : indicateur replayOnly dans le corps (${blockedTotal} envois coupés avant)`).toBe(true);
        await expect.soft(page.locator('[data-scan-result="not_processed"]').first(), 'renvoi d’une lecture que le serveur n’a jamais reçue : « non traité »').toBeVisible({ timeout: 30_000 });
        await expect.soft(page.getByText(/résultat retrouvé/i), 'jamais « Résultat retrouvé » : aucune lecture d’origine').toHaveCount(0);
        expect.soft(new Set(keys).size, `même clé pour la lecture et son renvoi : ${JSON.stringify(keys)}`).toBe(1);
        const db = ticketScans(ticket.id);
        expect(db.ticket.status, `billet ${ticket.number} intact : rien n’a été composté par le renvoi`).toBe('VALIDE');
        expect(db.scans, 'aucune ligne ticket_scans pour ce billet').toEqual([]);
        await expect.poll(() => pendingScanKeys(page), { message: 'scan en attente effacé au verdict', timeout: 10_000 }).toEqual([]);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 12. Écart de caisse (lot 8, 8.2 f) ─────────────────────────────────────

/** Permission espèces du contrôleur A sur cet événement : prepareTerrainEvent l'affecte sans elle. */
async function allowControllerCash(ev: TerrainEvent): Promise<void> {
    const { data, error } = await serviceClient().from('event_controllers').update({ can_accept_cash: true })
        .eq('event_id', ev.eventId).eq('user_id', ev.controllerUserId).select('user_id');
    if (error) throw new Error(`permission espèces du contrôleur A sur ${ev.eventId} : ${error.message}`);
    if ((data ?? []).length !== 1) throw new Error(`affectation du contrôleur A sur ${ev.eventId} introuvable`);
}

/**
 * Lot 9 bis (R42, A11) : PIN régisseur de l'événement, généré par l'organisateur A comme à l'écran du pilotage
 * (POST /api/partner/events/[id]/regisseur-pin, { confirm: true }), lu une fois dans la réponse.
 */
async function regisseurPinOf(s: Session, eventId: string): Promise<string> {
    const organizer = await s.holder('fumee-organisateur');
    const out = await organizer.evaluate(async (id) => {
        const res = await fetch(`/api/partner/events/${id}/regisseur-pin`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ confirm: true }), cache: 'no-store',
        });
        return { status: res.status, text: await res.text() };
    }, eventId);
    if (out.status !== 200) throw new Error(`PIN régisseur de ${eventId} : HTTP ${out.status} ${out.text.slice(0, 200)}`);
    const pin = String((JSON.parse(out.text) as { pin?: unknown }).pin ?? '');
    if (!/^\d{4,8}$/.test(pin)) throw new Error(`PIN régisseur de ${eventId} : réponse sans PIN lisible`);
    return pin;
}

test('12. clôture de caisse avec écart, sans réponse imposée : refus 400, écart du serveur affiché, puis clôture juste', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('ecart de caisse', 'client-bis', 1);
        await allowControllerCash(ev);
        // Lot 9 bis (R42, A11, T8) : PIN régisseur obligatoire à l'ouverture, généré par l'organisateur A (route du pilotage)
        const pin = await regisseurPinOf(s, ev.eventId);
        const ctl = await s.open('fumee-controleur', { probe: true });
        const page = ctl.page;
        await openScanner(page, ev.title);

        await openScannerArea(page, 'caisse');
        await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
        const opening = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
        await expect(opening).toBeVisible();
        await opening.getByLabel(/^code pin du régisseur/i).fill(pin);
        const opened = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/controller/shifts/open' && r.request().method() === 'POST');
        await opening.getByRole('button', { name: /^ouvrir la caisse$/i }).click();
        const openedRes = await opened;
        expect(openedRes.status(), `ouverture de la caisse : ${(await openedRes.text()).slice(0, 300)}`).toBe(200);

        await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
        const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
        await expect(dialog).toBeVisible();
        const closeResponse = () => page.waitForResponse((r) => new URL(r.url()).pathname === '/api/controller/shifts/close' && r.request().method() === 'POST');

        // Rien d'encaissé : 1 000 F comptés font 1 000 F de trop
        const counted = dialog.getByLabel(/^espèces encaissées comptées/i);
        await counted.fill('1000');
        const refusal = closeResponse();
        await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
        const refused = await refusal;
        const refusedBody = (await refused.json()) as Record<string, unknown>;
        expect(refused.status(), `clôture avec écart : ${JSON.stringify(refusedBody)}`).toBe(400);
        expect(refusedBody.code, `clôture avec écart : ${JSON.stringify(refusedBody)}`).toBe('JUSTIFICATION_REQUIRED');
        await expect(dialog.getByText(/^écart constaté$/i)).toBeVisible();
        // Soft : la caisse est fermée ensuite, même quand l'écart n'est pas affiché
        expect.soft(refusedBody.discrepancy, 'écart renvoyé par le serveur (contrat 3.6)').toBe(1000);
        // Design 1c (E-63) : écart dit en mots, sans signe : « 1 000 F CFA de trop par rapport aux encaissements enregistrés. »
        await expect.soft(dialog.getByText(/1\s000\sF\sCFA de trop/i), 'texte « 1 000 F CFA de trop » à l’écran').toBeVisible();

        await counted.fill('0');
        const closed = closeResponse();
        await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
        const closedRes = await closed;
        expect(closedRes.status(), `clôture sans écart : ${(await closedRes.text()).slice(0, 300)}`).toBe(200);
        await expect(page.getByRole('dialog', { name: /^caisse clôturée$/i })).toBeVisible();
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

/**
 * Lot « poids 2 » (run 874) : billet ouvert dans le carrousel de Mes billets sans course avec l'accrochage du défilement.
 * Le carrousel déplie lui-même le billet qui devient la position courante : faire défiler la vignette jusqu'à l'écran
 * (ce que fait le clic) peut la remplacer par la carte pendant le clic. Ici : place du billet ramenée à l'écran, puis
 * vignette touchée seulement si elle est encore là ; on attend ensuite la carte et son état « available ».
 */
async function openWalletTicketOffline(page: Page, ticketId: string, ticketNumber: string): Promise<void> {
    // Lot « Mes billets rapide » : dans `main` (le HTML reçu et pas encore révélé attend, caché, en fin de document)
    const slot = page.locator(`main [data-wallet-key="${ticketId}"]`);
    await expect(slot, `place du billet ${ticketNumber} dans le carrousel`).toHaveCount(1, { timeout: 45_000 });
    await slot.scrollIntoViewIfNeeded();
    const thumb = slot.locator('[data-ev-ticket-thumb]').getByRole('button');
    await expect.poll(async () => (await thumb.count()) === 0 || (await thumb.isVisible()), { timeout: 5_000 }).toBe(true);
    if (await thumb.count() > 0) await thumb.click();
    const card = ticketCard(page, ticketNumber);
    await expect(card, `carte du billet ${ticketNumber} dans Mes billets`).toBeVisible({ timeout: 45_000 });
    await expect(card.locator('[data-ev-offline-state]'), `indicateur hors ligne de la carte ${ticketNumber} : « available » attendu`)
        .toHaveAttribute('data-ev-offline-state', 'available', { timeout: 45_000 });
}

// ── 13. Lot « poids 2 » : page hors ligne sans réseau, client Supabase chargé plus tard ─────────────────────────────

test('13. réseau coupé : billet affiché, aucun script en échec, client Supabase jamais demandé hors ligne, chargé au retour du réseau', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('poids 2 hors ligne', 'client', 1);
        const ticket = ev.tickets[0];
        const client = await s.open('fumee-client', { serviceWorkers: 'allow' });
        await client.page.goto('/tickets');
        await openWalletTicketOffline(client.page, ticket.id, ticket.number);

        // Le client Supabase (morceau « ev-supabase ») n'est pas dans le premier chargement : la page servie ne le cite pas
        // (les morceaux chargés plus tard sont ajoutés par webpack après coup, d'où la lecture du HTML servi)
        const html = await client.page.evaluate(async () => (await fetch('/tickets', { cache: 'no-store' })).text());
        expect(html.includes('/_next/static/chunks/'), 'HTML de Mes billets lu').toBe(true);
        expect(/ev-supabase/.test(html), 'client Supabase absent du premier chargement de Mes billets').toBe(false);

        const scripts: string[] = [];
        const failed: string[] = [];
        client.page.on('request', (r) => { if (r.resourceType() === 'script') scripts.push(r.url()); });
        client.page.on('requestfailed', (r) => { if (r.resourceType() === 'script') failed.push(`${r.url()} : ${r.failure()?.errorText ?? '?'}`); });

        await client.context.setOffline(true);
        client.guard.freeze(); // passage hors ligne volontaire
        const res = await client.page.goto(`${OFFLINE_PATH}?id=${ticket.id}`);
        expect(res?.fromServiceWorker(), `${OFFLINE_PATH} hors ligne : réponse servie par le service worker`).toBe(true);
        const qr = client.page.locator('[data-ev-qr-payload]');
        await expect(qr, 'QR du billet affiché sans réseau').toBeVisible({ timeout: 20_000 });
        // Temps laissé aux chargements différés (moment libre, repli de 3 s de warmWhenIdle) : rien ne doit être demandé
        await client.page.waitForTimeout(8_000);
        await expect(qr, 'QR toujours affiché après les chargements différés').toBeVisible();
        console.log(`[e2e][terrain] 13. hors ligne : ${scripts.length} script(s) demandé(s), ${failed.length} en échec\n${scripts.join('\n')}`);
        expect(failed, 'aucun script en échec sans réseau (tout ce que la page demande est dans le cache)').toEqual([]);
        expect(scripts.filter((u) => /\/ev-supabase\./.test(u)), 'client Supabase jamais demandé sans réseau').toEqual([]);

        // Retour du réseau : le client de la session est chargé (renouvellement du jeton, autres onglets)
        const loaded = client.page.waitForRequest((r) => /\/ev-supabase\.[0-9a-f]{8}\.js$/.test(r.url()), { timeout: 30_000 });
        await client.context.setOffline(false);
        const req = await loaded;
        console.log(`[e2e][terrain] 13. retour du réseau : ${req.url()}`);
        await expect(qr, 'QR toujours affiché au retour du réseau').toBeVisible();
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 14. Lot « poids 2 », correctifs après contre-vérification (T1, T3) : billets hors ligne sans session ni réseau ─────

/** Cookie de session du client (entier ou morceaux .0, .1…), recollé et décodé (base64url de @supabase/ssr). */
async function sessionCookie(context: BrowserContext): Promise<{ name: string; parts: string[]; session: Record<string, unknown> }> {
    const all = (await context.cookies()).filter((c) => /^sb-.+-auth-token(?:\.\d+)?$/.test(c.name) && c.value);
    expect(all.length, 'cookie de session du client présent').toBeGreaterThan(0);
    const base = all[0].name.replace(/\.\d+$/, '');
    const whole = all.find((c) => c.name === base);
    const chunks = all.filter((c) => c.name !== base).sort((x, y) => Number(x.name.split('.').pop()) - Number(y.name.split('.').pop()));
    const raw = decodeURIComponent(whole ? whole.value : chunks.map((c) => c.value).join(''));
    expect(raw.startsWith('base64-'), 'cookie encodé par @supabase/ssr (base64-)').toBe(true);
    const session = JSON.parse(Buffer.from(raw.slice('base64-'.length), 'base64url').toString('utf8')) as Record<string, unknown>;
    return { name: base, parts: all.map((c) => c.name), session };
}

test('14. réseau coupé : jeton échu puis cookie supprimé → billet gardé ; session close par le serveur → billet effacé', async ({ browser }, testInfo) => {
    test.setTimeout(4 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('poids 2 billets gardés', 'client', 1);
        const ticket = ev.tickets[0];
        const client = await s.open('fumee-client', { serviceWorkers: 'allow' });
        await client.page.goto('/tickets');
        await openWalletTicketOffline(client.page, ticket.id, ticket.number);
        const origin = new URL(client.page.url()).origin;
        const failed: string[] = [];
        client.page.on('requestfailed', (r) => { if (r.resourceType() === 'script') failed.push(`${r.url()} : ${r.failure()?.errorText ?? '?'}`); });
        const qr = client.page.locator('[data-ev-qr-payload]');
        const missing = client.page.getByText(/n’est pas enregistré sur ce téléphone/);
        const offlineUrl = `${OFFLINE_PATH}?id=${ticket.id}`;

        // 1. Jeton échu (cookie encore là, expires_at dépassé), sans réseau : T1 « aucune session » sans purge
        const { name, parts, session } = await sessionCookie(client.context);
        const expired = { ...session, expires_at: Math.floor(Date.now() / 1000) - 3_600 };
        await client.context.clearCookies({ name: new RegExp(`^${name.replace(/[-.]/g, '\\$&')}(?:\\.\\d+)?$`) });
        await client.context.addCookies([{ name, value: `base64-${Buffer.from(JSON.stringify(expired), 'utf8').toString('base64url')}`, url: origin }]);
        await client.context.setOffline(true);
        client.guard.freeze(); // passage hors ligne volontaire
        const res = await client.page.goto(offlineUrl);
        expect(res?.fromServiceWorker(), 'page hors ligne servie par le service worker').toBe(true);
        await expect(qr, '1. jeton échu, sans réseau : billet affiché').toBeVisible({ timeout: 20_000 });
        await client.page.waitForTimeout(6_000); // AuthProvider : « aucune session » annoncé, aucune purge
        await client.page.reload();
        await expect(qr, '1. jeton échu, sans réseau : billet toujours là après un nouveau chargement').toBeVisible({ timeout: 20_000 });
        console.log(`[e2e][terrain] 14.1 jeton échu (cookie ${parts.join(', ')} → ${name}, expires_at dépassé), sans réseau : billet gardé`);

        // 2. Cookie supprimé (navigateur : cookie expiré ou effacé), sans réseau, sans signal du serveur : billet gardé
        await client.context.clearCookies({ name: /^sb-.+-auth-token(?:\.\d+)?$/ });
        await client.page.reload();
        await expect(qr, '2. cookie supprimé : billet affiché').toBeVisible({ timeout: 20_000 });
        await client.page.waitForTimeout(6_000); // AuthProvider : INITIAL_SESSION sans session, sessionEnded() vrai
        await client.page.reload();
        await expect(qr, '2. cookie supprimé, sans réseau : billet toujours là (décision T3)').toBeVisible({ timeout: 20_000 });
        console.log('[e2e][terrain] 14.2 cookie de session supprimé, sans réseau, sans signal : billet gardé');

        // 3. (b) Session close par le serveur : signal du middleware (ev-session-close=1) : billet effacé
        await client.context.addCookies([{ name: 'ev-session-close', value: '1', url: origin }]);
        await client.page.reload();
        await expect.poll(async () => {
            await client.page.waitForTimeout(1_500);
            await client.page.reload();
            return (await missing.count()) > 0 && (await qr.count()) === 0;
        }, { message: '3. session close par le serveur : le billet n’est plus sur le téléphone', timeout: 30_000 }).toBe(true);
        const signal = (await client.context.cookies()).some((c) => c.name === 'ev-session-close' && c.value);
        console.log(`[e2e][terrain] 14.3 signal du serveur : billet effacé ; signal consommé : ${!signal}`);
        expect(signal, 'signal du middleware consommé par la page').toBe(false);
        expect(failed, 'aucun script en échec sans réseau').toEqual([]);
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 17. Lot « poids 2 », cause du rouge de la fumée (étape 5, runs 930, 940, 946, 947) : code dynamique jamais abandonné ──

/**
 * La liste de Mes billets arrive avec la page, avant l'annonce de la session : la première carte demande son code
 * dynamique tout de suite, avec le seul cookie. Avant la correction, l'annonce relançait le cycle de la carte (dépendances
 * jeton et compte) : la demande déjà partie était abandonnée, sa réponse jamais lue — Playwright attendait ce corps sans
 * fin (fumée, étape 5 : 20 min) — et une seconde demande partait (run 952, sans la correction : deux demandes, sans puis
 * avec jeton). La première réponse est retenue 3,5 s. Avec l'annonce dès l'effet, la session est souvent connue avant que
 * la carte ne demande son code (run 955) : le test ne dépend donc pas de cet ordre (relevé dans le journal) ; il garde
 * l'invariant — jamais deux demandes du même code en même temps, chaque réponse lue jusqu'au bout —, rouge sur l'ancien
 * code dès que la session arrive pendant la demande (annonce après l'affichage, run 952).
 */
test('17. Mes billets, première demande du code dynamique retenue : une seule demande à la fois, réponse lue jusqu’au bout', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('poids 2 code dynamique', 'client', 1);
        const client = await s.open('fumee-client');
        const LIVE = /\/api\/tickets\/[^/?]+\/live-code/;
        let held = false;
        await client.context.route(LIVE, async (route) => {
            if (!held) {
                held = true;
                await new Promise((r) => setTimeout(r, 3_500));
            }
            await route.continue();
        });
        const sent: Array<{ at: number; bearer: boolean; path: string; request: PwRequest }> = [];
        const responses: Array<{ at: number; r: PwResponse }> = [];
        const marks: { sessionKnownAt: number | null } = { sessionKnownAt: null };
        client.page.on('request', (r) => {
            if (marks.sessionKnownAt === null && new URL(r.url()).pathname === '/api/auth/me' && r.headers().authorization) marks.sessionKnownAt = Date.now();
            if (LIVE.test(r.url())) sent.push({ at: Date.now(), bearer: Boolean(r.headers().authorization), path: new URL(r.url()).pathname, request: r });
        });
        client.page.on('response', (r) => { if (LIVE.test(r.url())) responses.push({ at: Date.now(), r }); });

        await client.page.goto('/tickets');
        await expect(client.page.getByRole('img', { name: /QR d.entrée dynamique/i }).first(), 'QR du premier billet').toBeVisible({ timeout: 20_000 });
        // Première carte : celle de la demande retenue (les autres cartes démarrent plus tard, chacune son billet)
        const first = sent[0];
        await expect.poll(() => responses.some((x) => x.r.request() === first.request), { message: 'réponse de la demande retenue reçue', timeout: 10_000 }).toBe(true);
        const { sessionKnownAt } = marks;
        const firstResponseAt = responses.find((x) => x.r.request() === first.request)?.at ?? Date.now();
        const sameTicket = sent.filter((x) => x.path === first.path);
        console.log(`[e2e][terrain] 17 : ${first.path} : ${sameTicket.length} demande(s) ; jeton : ${sameTicket.map((x) => (x.bearer ? 'oui' : 'non')).join(', ')} ; session connue ${sessionKnownAt === null ? 'jamais' : `${sessionKnownAt - first.at} ms`} après la première demande, réponse retenue ${firstResponseAt - first.at} ms après`);

        expect(sameTicket.filter((x) => x.at <= firstResponseAt).length, 'aucune seconde demande pendant la première : l’arrivée de la session ne relance pas le cycle').toBe(1);
        for (const { r } of responses) {
            const read = await Promise.race([
                r.body().then(() => 'lue'),
                new Promise<string>((res) => setTimeout(() => res('jamais finie'), 5_000)),
            ]);
            expect(read, `réponse ${new URL(r.url()).pathname} lue jusqu’au bout (aucune demande abandonnée)`).toBe('lue');
        }
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

// ── 18 et 19. Lot « Mes billets rapide » (16/12) : billet dessiné par le serveur, îlots chargés au repos ───────────────

/**
 * Le jour de l'événement, à l'entrée : Mes billets est ouvert, le réseau tombe. Le billet reste affiché, son code est
 * calculé sur le téléphone et se renouvelle, le QR s'ouvre en grand, « Transférer » n'emporte pas l'écran ; page rechargée sans
 * réseau : le billet enregistré est là. Avec l'ajout à l'agenda (fichier fabriqué sur le téléphone), jamais joué jusqu'ici.
 */
test('18. Mes billets ouvert, réseau coupé : QR calculé sur le téléphone et renouvelé, QR en grand, transfert sans perdre le billet, page rechargée', async ({ browser }, testInfo) => {
    test.setTimeout(5 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('mes billets rapide', 'client', 1);
        const ticket = ev.tickets[0];
        const { page, context, guard } = await s.open('fumee-client', { serviceWorkers: 'allow' });
        await page.goto('/tickets');
        await openWalletTicketOffline(page, ticket.id, ticket.number);
        const card = ticketCard(page, ticket.number);
        await expect(card.getByRole('img', { name: 'QR d’entrée dynamique' }), 'code servi par le serveur, avec réseau').toBeVisible({ timeout: 30_000 });

        // Agenda : fichier .ics du bon événement
        const [download] = await Promise.all([
            page.waitForEvent('download', { timeout: 20_000 }),
            card.getByRole('button', { name: 'Ajouter à mon agenda' }).click(),
        ]);
        expect(download.suggestedFilename(), 'fichier de l’agenda').toMatch(/\.ics$/);
        const chunks: Buffer[] = [];
        for await (const c of await download.createReadStream()) chunks.push(c as Buffer);
        const ics = Buffer.concat(chunks).toString('utf8');
        expect(ics).toContain('BEGIN:VCALENDAR');
        expect(ics, 'lien de l’événement dans le fichier').toContain(ev.eventId);

        await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => undefined); // îlots préchargés au repos
        await page.waitForTimeout(2_000);
        await context.setOffline(true);
        guard.freeze(); // passage hors ligne volontaire

        // Page restée ouverte : le code local prend le relais et se renouvelle
        const local = card.locator('[data-ev-qr-payload]');
        await expect(local, 'QR calculé sur le téléphone, page restée ouverte').toBeVisible({ timeout: 60_000 });
        expect(String(await local.getAttribute('data-ev-qr-payload')), 'payload du QR hors ligne : <préfixe>:<billet>:<6 chiffres>').toMatch(new RegExp(`:${ticket.id}:\\d{6}$`));
        const counter = await local.getAttribute('data-ev-qr-counter');
        await expect.poll(() => local.getAttribute('data-ev-qr-counter'), { message: 'code renouvelé sans réseau', timeout: 60_000 }).not.toBe(counter);

        // QR en grand, touché pour la première fois sans réseau : date et lieu présents
        await card.getByRole('button', { name: 'Agrandir le QR code en plein écran' }).click();
        const big = page.locator('dialog[open]').filter({ has: page.getByRole('img', { name: 'QR d’entrée en grand' }) });
        await expect(big, 'QR en grand ouvert sans réseau').toBeVisible({ timeout: 10_000 });
        await expect(big).toContainText(ticket.number);
        await expect(big).toContainText(ev.title);
        await big.getByRole('button', { name: 'Fermer le QR en grand' }).click();
        await expect(big).toHaveCount(0);

        // « Transférer » touché pour la première fois sans réseau : la fenêtre s'ouvre, l'écran et le billet restent
        await card.getByRole('button', { name: 'Transférer', exact: true }).click();
        const transfer = page.getByRole('dialog', { name: 'Transférer ce billet' });
        await expect(transfer, 'fenêtre de transfert ouverte sans réseau').toBeVisible({ timeout: 10_000 });
        await page.keyboard.press('Escape');
        await expect(transfer).toBeHidden();
        await expect(local, 'billet toujours affiché').toBeVisible();

        // Page rouverte sans réseau : service worker, billet enregistré
        await page.goto('/tickets');
        await expect(page, '/tickets sans réseau : page des billets enregistrés').toHaveURL(new RegExp(OFFLINE_PATH));
        const saved = page.getByRole('link').filter({ hasText: ticket.number });
        const shown = page.locator('[data-ev-qr-payload]');
        await expect(saved.or(shown).first(), 'billet enregistré proposé sans réseau').toBeVisible({ timeout: 20_000 });
        if (await saved.count() > 0) await saved.first().click();
        await expect(page.locator(`[data-ev-qr-payload*="${ticket.id}"]`), 'QR du billet affiché après réouverture sans réseau').toBeVisible({ timeout: 20_000 });
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});

test('19. Mes billets avant l’arrivée du JavaScript : billet déjà affiché ; aide et onglet touchés trop tôt refaits une fois, « Transférer » jamais', async ({ browser }, testInfo) => {
    test.setTimeout(3 * 60_000);
    const s = new Session(browser, testInfo);
    let ev: TerrainEvent | null = null;
    try {
        ev = prepareTerrainEvent('mes billets avant js', 'client', 1);
        const { page, context } = await s.open('fumee-client');
        let release: () => void = () => undefined;
        let gate = new Promise<void>((r) => { release = r; });
        await context.route(/\/_next\/static\/.+\.js/, async (route) => { await gate; await route.continue(); });
        const cards = page.locator('article[aria-label^="Billet pour"]');

        await page.goto('/tickets?tab=a-venir', { waitUntil: 'commit' });
        await expect(cards.first(), 'billet dans le HTML du serveur, aucun script chargé').toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('heading', { level: 1, name: 'Mes billets' })).toBeVisible();
        await expect(page.locator('[data-ev-qr-wait]').first(), 'le code d’entrée ne vient jamais dans le HTML').toBeVisible();

        // Question de Fallou (16/12) : une ACTION touchée trop tôt n'est jamais refaite ; touchée de nouveau, elle marche
        await cards.first().getByRole('button', { name: 'Transférer', exact: true }).click();
        release();
        await expect(cards.first().getByRole('img', { name: 'QR d’entrée dynamique' }), 'QR du premier billet').toBeVisible({ timeout: 30_000 });
        await page.waitForTimeout(3_000);
        await expect(page.getByRole('dialog'), 'transfert touché avant le JavaScript : aucune fenêtre').toHaveCount(0);
        await cards.first().getByRole('button', { name: 'Transférer', exact: true }).click();
        await expect(page.getByRole('dialog'), 'touché de nouveau : fenêtre de transfert').toHaveCount(1);

        // Dans l'en-tête et les onglets : aide ouverte une fois, onglet changé
        gate = new Promise<void>((r) => { release = r; });
        await page.goto('/tickets?tab=a-venir', { waitUntil: 'commit' });
        await expect(cards.first()).toBeVisible({ timeout: 30_000 });
        await page.getByRole('button', { name: 'Comment marche le transfert ?' }).click();
        release();
        await expect(page.getByRole('dialog'), 'aide ouverte une fois la page prête').toHaveCount(1, { timeout: 30_000 });

        gate = new Promise<void>((r) => { release = r; });
        await page.goto('/tickets?tab=a-venir', { waitUntil: 'commit' });
        await page.getByRole('tab', { name: /Tous mes billets/ }).click();
        release();
        await expect(page.getByRole('tab', { name: /Tous mes billets/ }), 'onglet touché trop tôt : ouvert').toHaveAttribute('aria-selected', 'true', { timeout: 30_000 });
    } finally {
        await s.close();
        restoreTerrainSetting(ev);
    }
});
