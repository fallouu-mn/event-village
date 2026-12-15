# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hydratation.responsive.spec.ts >> hydratation · sombre · 1440 px · accueil : fuseau Asia/Tokyo, minute, minuit, début, en cours, heure figée, morceaux lents, réseau 4G, processeur lent
- Location: e2e/hydratation.responsive.spec.ts:428:17

# Error details

```
TimeoutError: page.waitForFunction: Timeout 60000ms exceeded.
```

# Test source

```ts
  24  |  * Explorer : un seul champ « Rechercher un événement » ; fiches : un seul titre.
  25  |  */
  26  | import { createHash, randomUUID } from 'node:crypto';
  27  | import type { Browser, BrowserContextOptions, Page, TestInfo } from '@playwright/test';
  28  | import { test, expect, openAnonymousContext, openRoleContext, type ThemeKey } from './support/fixtures';
  29  | import { readDemoIds } from './support/demo-ids';
  30  | import { cdpNetworkConditions, MOBILE, NET_4G } from './support/devices';
  31  | import { formatProbe, installHydrationProbe, readProbe, watchHydration } from './support/hydration';
  32  | import { createPublishedEvent, partnerPosterOf, serviceClient, userIdByEmail } from './support/service';
  33  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  34  | import { keepHomeOutOfServicesWindow } from './support/services-switch';
  35  | 
  36  | /** Fuseau du navigateur : celui du serveur (UTC) décalé de 9 h ; la date change pour un événement du soir. */
  37  | const BROWSER_TZ = 'Asia/Tokyo';
  38  | const STAMP = randomUUID().slice(0, 8);
  39  | 
  40  | interface ClockInput { now: number; startsAt: number }
  41  | interface Scenario {
  42  |     id: string;
  43  |     /** Heure du navigateur (horloge qui avance), null : heure réelle. */
  44  |     at?: (c: ClockInput) => number;
  45  |     /** Heure du navigateur figée (page.clock.setFixedTime), comme la capture fiche-en-cours. */
  46  |     fixed?: (c: ClockInput) => number;
  47  |     passages?: number;
  48  |     slowChunks?: boolean;
  49  |     network?: boolean;
  50  |     cpu?: number;
  51  | }
  52  | 
  53  | const SCENARIOS: Scenario[] = [
  54  |     { id: 'heure-reelle' },
  55  |     { id: 'minute', at: ({ now }) => Math.floor(now / 60_000) * 60_000 + 60_000 + 500 },
  56  |     // Minuit à Dakar (UTC+0 toute l'année) : le jour suivant, 00:00:00,5
  57  |     { id: 'minuit', at: ({ now }) => { const d = new Date(now); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) + 500; } },
  58  |     { id: 'debut', at: ({ startsAt }) => startsAt + 1_000 },
  59  |     { id: 'en-cours', at: ({ startsAt }) => startsAt + 2 * 3_600_000 },
  60  |     { id: 'heure-figee', fixed: ({ now }) => now + 2 * 3_600_000, passages: 3 },
  61  |     { id: 'morceaux-lents', slowChunks: true },
  62  |     { id: 'reseau-4g', network: true, cpu: 4 },
  63  |     { id: 'processeur-lent', cpu: 6 },
  64  | ];
  65  | 
  66  | interface PageCase { id: string; path: (live: string) => string; ready: string }
  67  | 
  68  | const PAGES: PageCase[] = [
  69  |     { id: 'accueil', path: () => '/', ready: '#accueil-titre' },
  70  |     { id: 'explorer', path: () => '/explore', ready: '#resultats-titre' },
  71  |     { id: 'fiche-ce-soir', path: () => `/events/${readDemoIds().events.ceSoir.id}`, ready: '#billetterie' },
  72  |     { id: 'fiche-en-cours-serveur', path: (live) => `/events/${live}`, ready: '#billetterie' },
  73  | ];
  74  | 
  75  | const VIEWPORTS: ReadonlyArray<{ id: string; options: BrowserContextOptions }> = [
  76  |     { id: '390', options: { viewport: MOBILE.viewport, deviceScaleFactor: MOBILE.deviceScaleFactor, isMobile: true, hasTouch: true, userAgent: MOBILE.userAgent } },
  77  |     { id: '1440', options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false } },
  78  | ];
  79  | 
  80  | const THEMES: ThemeKey[] = ['clair', 'sombre'];
  81  | 
  82  | /** Retard fixé par l'adresse du morceau (0 à 1 500 ms) : même ordre d'arrivée d'un passage à l'autre. */
  83  | function chunkDelay(url: string): number {
  84  |     return createHash('sha1').update(new URL(url).pathname).digest().readUInt16BE(0) % 1_500;
  85  | }
  86  | 
  87  | function dakarParts(t: number): { date: string; time: string } {
  88  |     const iso = new Date(t).toISOString(); // heure de Dakar = UTC
  89  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  90  | }
  91  | 
  92  | /**
  93  |  * Événement en cours pour le serveur, un par worker (créé au premier besoin) : publié avec un début futur (event_create
  94  |  * refuse un début passé), puis début avancé de 20 min et fin dans 4 h par le compte de service (même geste que le seed).
  95  |  */
  96  | let liveEvent: Promise<string> | null = null;
  97  | function liveEventId(): Promise<string> {
  98  |     liveEvent ??= (async () => {
  99  |         const ids = readDemoIds();
  100 |         const later = dakarParts(Date.now() + 3 * 3_600_000);
  101 |         const end = dakarParts(Date.now() + 5 * 3_600_000);
  102 |         const id = await createPublishedEvent({
  103 |             partnerUserId: ids.accounts.organisateur.userId,
  104 |             superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  105 |             title: `Soirée en cours ${STAMP}`,
  106 |             description: 'Événement du lot stabilité (hydratation), en cours pour le serveur. Données fictives.',
  107 |             startDate: later.date, startTime: later.time, endDate: end.date, endTime: end.time,
  108 |             location: 'Esplanade de test', city: 'Dakar', capacity: 100,
  109 |             imageUrl: await partnerPosterOf(ids.accounts.organisateur.userId),
  110 |             category: { name: 'Standard', price: 5000, total: 50 },
  111 |         });
  112 |         const s = dakarParts(Date.now() - 20 * 60_000);
  113 |         const e = dakarParts(Date.now() + 4 * 3_600_000);
  114 |         const { error } = await serviceClient().from('events').update({ start_date: s.date, start_time: s.time, end_date: e.date, end_time: e.time }).eq('id', id);
  115 |         if (error) throw new Error(`[hydratation] début avancé de ${id} : ${error.message}`);
  116 |         console.log(`[hydratation] événement en cours pour le serveur : ${id} (début ${s.date} ${s.time}, fin ${e.date} ${e.time})`);
  117 |         return id;
  118 |     })();
  119 |     return liveEvent;
  120 | }
  121 | 
  122 | /** Page hydratée : l'élément repère est rattaché à React, le réseau est calme, deux images et un temps libre ensuite. */
  123 | async function waitHydrated(page: Page, selector: string): Promise<void> {
> 124 |     await page.waitForFunction((sel) => {
      |                ^ TimeoutError: page.waitForFunction: Timeout 60000ms exceeded.
  125 |         const el = document.querySelector(sel);
  126 |         return !!el && Object.keys(el).some((k) => k.startsWith('__reactFiber$'));
  127 |     }, selector, { timeout: 60_000 });
  128 |     await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch((err: unknown) => {
  129 |         console.log(`[hydratation] réseau jamais calme sur ${page.url()} (${err instanceof Error ? err.message.split('\n')[0] : String(err)}) : relevé fait quand même`);
  130 |     });
  131 |     await page.evaluate(() => new Promise<void>((resolve) => {
  132 |         requestAnimationFrame(() => requestAnimationFrame(() => {
  133 |             if (typeof requestIdleCallback === 'function') requestIdleCallback(() => resolve(), { timeout: 2_000 });
  134 |             else resolve();
  135 |         }));
  136 |     }));
  137 | }
  138 | 
  139 | async function ceSoirStart(page: Page): Promise<number> {
  140 |     const res = await page.request.get(`/api/events/${readDemoIds().events.ceSoir.id}`);
  141 |     expect(res.status(), 'fiche publique de « ce soir »').toBe(200);
  142 |     const body = (await res.json()) as { event?: { startsAt?: string } };
  143 |     const t = Date.parse(String(body.event?.startsAt ?? ''));
  144 |     if (!Number.isFinite(t)) throw new Error(`[hydratation] début de « ce soir » illisible : ${JSON.stringify(body).slice(0, 200)}`);
  145 |     return t;
  146 | }
  147 | 
  148 | /** Un scénario sur une page : contexte neuf (horloge, réseau), chargement puis rechargement(s) ; rend les échecs. */
  149 | async function runScenario(browser: Browser, testInfo: TestInfo, theme: ThemeKey, vp: typeof VIEWPORTS[number], pc: PageCase, scenario: Scenario, input: ClockInput, live: string): Promise<string[]> {
  150 |     const failures: string[] = [];
  151 |     const context = await openAnonymousContext(browser, testInfo, theme, { ...vp.options, timezoneId: BROWSER_TZ });
  152 |     try {
  153 |         await installHydrationProbe(context);
  154 |         if (scenario.slowChunks) {
  155 |             await context.route(/\/_next\/static\/chunks\/.+\.js(\?|$)/, async (route) => {
  156 |                 await new Promise((r) => setTimeout(r, chunkDelay(route.request().url())));
  157 |                 await route.fallback();
  158 |             });
  159 |         }
  160 |         const p = await context.newPage();
  161 |         const watch = watchHydration(p);
  162 |         if (scenario.network || scenario.cpu) {
  163 |             const cdp = await context.newCDPSession(p);
  164 |             if (scenario.network) await cdp.send('Network.emulateNetworkConditions', cdpNetworkConditions(NET_4G));
  165 |             if (scenario.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: scenario.cpu });
  166 |         }
  167 |         let clockNote = BROWSER_TZ;
  168 |         if (scenario.at) {
  169 |             const at = scenario.at(input);
  170 |             await p.clock.install({ time: at });
  171 |             clockNote = `navigateur à ${new Date(at).toISOString()}, ${BROWSER_TZ}`;
  172 |         }
  173 |         if (scenario.fixed) {
  174 |             const at = scenario.fixed(input);
  175 |             clockNote = `navigateur figé à ${new Date(at).toISOString()}, ${BROWSER_TZ}`;
  176 |         }
  177 |         const label = `${pc.id} · ${scenario.id} (${clockNote})`;
  178 |         const passages = scenario.passages ?? 2;
  179 |         for (let passage = 1; passage <= passages; passage += 1) {
  180 |             const mark = watch.mark();
  181 |             if (passage === 1) await p.goto(pc.path(live), { waitUntil: 'load' });
  182 |             else await p.reload({ waitUntil: 'load' });
  183 |             await waitHydrated(p, pc.ready);
  184 |             // Capture fiche-en-cours : premier chargement à l'heure réelle, puis heure figée et rechargements
  185 |             if (passage === 1 && scenario.fixed) await p.clock.setFixedTime(new Date(scenario.fixed(input)));
  186 |             const errors = watch.since(mark);
  187 |             const extra: string[] = [];
  188 |             if (pc.id === 'explorer') {
  189 |                 const n = await p.getByLabel(/^Rechercher un événement$/).count();
  190 |                 if (n !== 1) extra.push(`${n} champs « Rechercher un événement » (1 attendu)`);
  191 |             }
  192 |             if (pc.id.startsWith('fiche')) {
  193 |                 const n = await p.locator('h1').count();
  194 |                 if (n !== 1) extra.push(`${n} titres h1 (1 attendu)`);
  195 |             }
  196 |             if (errors.length > 0 || extra.length > 0) {
  197 |                 const report = formatProbe(await readProbe(p));
  198 |                 failures.push(`${theme} · ${vp.id} px · ${label} · chargement ${passage}/${passages} :\n  ${[...errors, ...extra].join('\n  ')}${report ? `\n${report}` : ''}`);
  199 |             }
  200 |         }
  201 |     } finally {
  202 |         await context.close();
  203 |     }
  204 |     return failures;
  205 | }
  206 | 
  207 | /**
  208 |  * Page tardive, services ouverts (run 787 : n° 418 sur /partner/calendar à 768 px, page dont le contenu n'est PAS rendu par
  209 |  * le serveur : l'écart est dans le gabarit, ou dans une partie hydratée après la racine). Seuls les morceaux des pages et
  210 |  * des gabarits de segment (/_next/static/chunks/app/…, sauf le gabarit racine) sont retardés : la racine s'hydrate, ses
  211 |  * effets tournent (session lue, `mounted`, interrupteurs lus par GET /api/features), PUIS la page s'hydrate. Interrupteurs
  212 |  * salles et tables ouverts (verrou des services) : une entrée de service n'est rendue que si l'interrupteur est lu.
  213 |  */
  214 | /**
  215 |  * Groupes de stress (page tardive, rechargements répétés, flux retardé) : ils provoquent le défaut de React n° 418 de la canary
  216 |  * embarquée par Next 15.5 (rejeu d'un élément suspendu pendant l'hydratation ; corrigé en amont, react #35494, Next 16.4.6) ;
  217 |  * lancés seulement avec EV_HYDRATATION_STRESS=1 (ligne « ci-hydratation: stress » du commit), pour la preuve et pour le lot
  218 |  * Next 16 (décision du 28/11). Les scénarios des hypothèses de la consigne, plus haut, tournent toujours.
  219 |  */
  220 | const STRESS = process.env.EV_HYDRATATION_STRESS === '1';
  221 | const LATE_PAGE_CHUNK = /\/_next\/static\/chunks\/app\/(?!layout-)[^?]+\.js(\?|$)/;
  222 | 
  223 | interface LateCase { id: string; role: 'anonyme' | 'organisateur' | 'client'; path: () => string; ready: string; reload?: false }
  224 | const LATE_PAGES: LateCase[] = [
```