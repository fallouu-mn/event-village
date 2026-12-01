# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: carte-b.responsive.spec.ts >> carte B · invalidation >> arrêt de vente d’une catégorie : l’Explorer suit en moins de 5 s
- Location: e2e/carte-b.responsive.spec.ts:85:9

# Error details

```
Error: [e2e] prix retiré de l’Explorer : toujours faux après 65000 ms
```

# Test source

```ts
  1   | /**
  2   |  * Lot Carte B — preuves de bout en bout dans le job « responsive » de la CI (projet responsive : nom en
  3   |  * « …responsive.spec.ts ») :
  4   |  *  - invalidation (B0) : l'arrêt de vente d'une catégorie (PATCH /api/partner/events/[id]/categories/[categoryId],
  5   |  *    is_active false) se voit sur l'Explorer en moins de 5 s (avant le lot : jusqu'à 60 s, cache du catalogue), et sur la
  6   |  *    carte ; une suspension par l'administration retire l'événement de la carte en moins de 5 s ;
  7   |  *  - fond de carte (B1) : aucune tuile demandée avant l'ouverture de la vue Carte ; mention des fonds visible ; tuiles en
  8   |  *    échec → retour à la Liste avec un message simple (la Liste marche toujours) ;
  9   |  *  - captures du rapport (Explorer Liste, Carte au Sénégal et zoomée, feuille du téléphone, liste synchronisée de
  10  |  *    l'ordinateur, Calendrier et feuille d'un jour, aperçu de l'accueil), clair et sombre :
  11  |  *    .e2e-captures/captures-responsive/cb-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  12  |  * En CI, aucune tuile ne vient d'Internet : le verrou réseau de l'e2e sert une tuile neutre locale (e2e/support/network.ts).
  13  |  * Données : des événements neufs publiés par la partenaire de démonstration (titres uniques), jamais un événement du seed.
  14  |  */
  15  | import fs from 'node:fs';
  16  | import path from 'node:path';
  17  | import { randomUUID } from 'node:crypto';
  18  | import type { APIRequestContext, Page } from '@playwright/test';
  19  | import { test, expect, type ThemeKey } from './support/fixtures';
  20  | import { readDemoIds, E2E_OUTPUT_DIR } from './support/demo-ids';
  21  | import { dakarDayFrom } from './support/parcours';
  22  | import { createPublishedEvent, partnerPosterOf, serviceClient, userIdByEmail } from './support/service';
  23  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  24  | 
  25  | const STAMP = randomUUID().slice(0, 8);
  26  | /** Délai maximal entre l'écriture réussie et la page publique à jour (consigne du lot). */
  27  | const MAX_STALE_MS = 5_000;
  28  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  29  | const TILE_HOST = /(^|\.)tiles\.stadiamaps\.com$/;
  30  | 
  31  | /** Événement publié de la partenaire de démonstration « organisateur », sur une position donnée. */
  32  | async function publishDemoEvent(title: string, price: number, lat = 14.6928, lng = -17.4467): Promise<{ id: string; categoryId: string }> {
  33  |     const ids = readDemoIds();
  34  |     const day = dakarDayFrom(new Date(), 6);
  35  |     const id = await createPublishedEvent({
  36  |         partnerUserId: ids.accounts.organisateur.userId,
  37  |         superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  38  |         title,
  39  |         description: 'Événement du lot Carte B (invalidation des pages publiques). Données fictives.',
  40  |         startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
  41  |         location: 'Esplanade de test', city: 'Dakar', capacity: 100,
  42  |         // Affiche déposée comme par la route de dépôt (event_poster_path_ok n'accepte que ses noms de fichier)
  43  |         imageUrl: await partnerPosterOf(ids.accounts.organisateur.userId),
  44  |         latitude: lat, longitude: lng,
  45  |         category: { name: 'Standard', price, total: 50 },
  46  |     });
  47  |     const { data, error } = await serviceClient().from('ticket_categories').select('id').eq('event_id', id).single();
  48  |     if (error || !data) throw new Error(`[e2e] catégorie de ${id} : ${error?.message ?? 'introuvable'}`);
  49  |     return { id, categoryId: String(data.id) };
  50  | }
  51  | 
  52  | /** Attend que `check` soit vrai ; rend le temps écoulé (ms), ou lève après `timeoutMs`. */
  53  | async function waitUntil(label: string, check: () => Promise<boolean>, timeoutMs: number, stepMs = 250): Promise<number> {
  54  |     const t0 = Date.now();
  55  |     for (;;) {
  56  |         if (await check()) return Date.now() - t0;
> 57  |         if (Date.now() - t0 > timeoutMs) throw new Error(`[e2e] ${label} : toujours faux après ${timeoutMs} ms`);
      |                                                ^ Error: [e2e] prix retiré de l’Explorer : toujours faux après 65000 ms
  58  |         await new Promise((r) => setTimeout(r, stepMs));
  59  |     }
  60  | }
  61  | 
  62  | /** HTML de l'Explorer filtré sur le titre (page serveur, catalogue en cache). */
  63  | async function exploreHtml(request: APIRequestContext, title: string): Promise<string> {
  64  |     const res = await request.get(`/explore?q=${encodeURIComponent(title)}`, { headers: { 'cache-control': 'no-cache' } });
  65  |     expect(res.status(), 'Explorer').toBe(200);
  66  |     return res.text();
  67  | }
  68  | 
  69  | /** Événements de la carte filtrés sur le titre (lecture publique, sous cache). */
  70  | async function mapEvents(request: APIRequestContext, title: string): Promise<Array<Record<string, unknown>>> {
  71  |     const res = await request.get(`/api/events/carte?q=${encodeURIComponent(title)}`);
  72  |     expect(res.status(), 'lecture de la carte').toBe(200);
  73  |     const body = await res.json() as { events: Array<Record<string, unknown>> };
  74  |     return body.events;
  75  | }
  76  | 
  77  | // Lot Carte B3 : la carte d'Explorer montre aussi les salles et les restaurants quand leurs services sont ouverts ; ces
  78  | // tests tournent interrupteurs à leur valeur d'origine (groupe « autres » du verrou des services, comme les pages qui ne
  79  | // sont pas des services), jamais pendant les tests des services
  80  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('autres'); });
  81  | 
  82  | test.describe('carte B · invalidation', () => {
  83  |     test.use({ evRole: 'organisateur' });
  84  | 
  85  |     test('arrêt de vente d’une catégorie : l’Explorer suit en moins de 5 s', async ({ page }) => {
  86  |         test.setTimeout(150_000);
  87  |         const title = `Carte B arrêt de vente ${STAMP}`;
  88  |         const ev = await publishDemoEvent(title, 4500);
  89  |         const priced = /4\s?500/;
  90  |         // L'événement entre dans le cache du catalogue (créé par la base, sans invalidation : jusqu'à 60 s)
  91  |         await waitUntil('événement visible avec son prix sur l’Explorer', async () => priced.test(await exploreHtml(page.request, title)), 75_000, 1_000);
  92  |         await waitUntil('événement sur la carte avec son prix', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id && e.price === 4500), 75_000, 1_000);
  93  | 
  94  |         const res = await page.request.patch(`/api/partner/events/${ev.id}/categories/${ev.categoryId}`, { data: { is_active: false } });
  95  |         expect(res.status(), `arrêt de vente : ${await res.text()}`).toBe(200);
  96  |         const t0 = Date.now();
  97  |         const elapsed = await waitUntil('prix retiré de l’Explorer', async () => !priced.test(await exploreHtml(page.request, title)), 65_000);
  98  |         console.log(`[carte-b] arrêt de vente visible sur l'Explorer après ${elapsed} ms`);
  99  |         expect(elapsed, 'l’Explorer montre l’arrêt de vente en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  100 |         await waitUntil('prix retiré de la carte', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id && e.price === null), 65_000);
  101 |         const onMap = Date.now() - t0;
  102 |         console.log(`[carte-b] arrêt de vente visible sur la carte après ${onMap} ms`);
  103 |         expect(onMap, 'la carte montre l’arrêt de vente en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  104 |     });
  105 | });
  106 | 
  107 | test.describe('carte B · suspension', () => {
  108 |     test.use({ evRole: 'admin' });
  109 | 
  110 |     test('suspension par l’administration : l’événement quitte la carte en moins de 5 s ; aucun champ en trop', async ({ page }) => {
  111 |         test.setTimeout(150_000);
  112 |         const title = `Carte B suspension ${STAMP}`;
  113 |         const ev = await publishDemoEvent(title, 3000, 14.8606, -15.8758);
  114 |         await waitUntil('événement sur la carte', async () => (await mapEvents(page.request, title)).some((e) => e.id === ev.id), 75_000, 1_000);
  115 |         const shown = (await mapEvents(page.request, title)).find((e) => e.id === ev.id);
  116 |         expect(Object.keys(shown ?? {}).sort(), 'champs publics seulement').toEqual(['blur', 'color', 'endsAt', 'highlight', 'id', 'lat', 'lng', 'price', 'startsAt', 'title']);
  117 | 
  118 |         const res = await page.request.post(`/api/admin/events/${ev.id}/transition`, { data: { to: 'SUSPENDU', reason: `Contrôle du lot Carte B ${STAMP}` } });
  119 |         expect(res.status(), `suspension : ${await res.text()}`).toBe(200);
  120 |         const elapsed = await waitUntil('événement retiré de la carte', async () => !(await mapEvents(page.request, title)).some((e) => e.id === ev.id), 65_000);
  121 |         console.log(`[carte-b] suspension visible sur la carte après ${elapsed} ms`);
  122 |         expect(elapsed, 'retiré de la carte en moins de 5 s').toBeLessThan(MAX_STALE_MS);
  123 |     });
  124 | });
  125 | 
  126 | /** Requêtes de tuiles Stadia vues par la page (servies par le verrou réseau : jamais Internet). */
  127 | function watchTiles(page: Page): string[] {
  128 |     const seen: string[] = [];
  129 |     page.on('request', (r) => {
  130 |         try {
  131 |             if (TILE_HOST.test(new URL(r.url()).hostname)) seen.push(r.url());
  132 |         } catch (err) {
  133 |             console.warn(`[carte-b] adresse illisible : ${err instanceof Error ? err.message : String(err)}`);
  134 |         }
  135 |     });
  136 |     return seen;
  137 | }
  138 | 
  139 | async function settle(page: Page): Promise<void> {
  140 |     await page.evaluate(() => document.fonts.ready.then(() => true));
  141 |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  142 |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  143 | }
  144 | 
  145 | /** Fait défiler jusqu'à un élément, placé en haut de l'écran sous l'en-tête (captures parlantes : la vue, pas les filtres). */
  146 | async function scrollToTop(page: Page, selector: string): Promise<void> {
  147 |     await page.locator(selector).first().evaluate((el) => {
  148 |         window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' as ScrollBehavior });
  149 |     });
  150 |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  151 | }
  152 | 
  153 | const VIEWS = '[role="tablist"][aria-label="Affichage des événements"]';
  154 | 
  155 | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  156 |     fs.mkdirSync(SHOTS, { recursive: true });
  157 |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
```