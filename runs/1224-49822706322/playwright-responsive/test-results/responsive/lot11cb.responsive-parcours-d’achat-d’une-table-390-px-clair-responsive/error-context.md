# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot11cb.responsive.spec.ts >> parcours d’achat d’une table, 390 px, clair
- Location: e2e/lot11cb.responsive.spec.ts:234:13

# Error details

```
Error: fiche avec plan : défauts bloquants
390 px : 1 cible(s) < 44 px : a « Aide » 30×44
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AS » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AS » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 11c-b — tables d'un événement : écrans du client, de bout en bout sur le serveur construit (job « responsive » de la
  3   |  * CI : nom en « …responsive.spec.ts »).
  4   |  *
  5   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : deux événements publiés de la partenaire de
  6   |  * démonstration « organisateur2 » (le spec du lot 11c-c utilise « organisateur3 ») :
  7   |  *  - « Soirée des tables » avec plan : « Carré VIP » (4 × 6 places, 150 000 F) et « Table ronde » (6 × 8 places,
  8   |  *    120 000 F) ; une table vendue à Awa (titulaire) par le vrai achat (route du serveur, faux SamirPay, vrai webhook), une
  9   |  *    place envoyée et acceptée par un invité, une autre envoyée et en attente ; une table ronde vendue à une autre cliente
  10  |  *    (prise sur le plan) ;
  11  |  *  - « Brunch des tables » sans plan : « Table famille » (3 × 4 places, 60 000 F).
  12  |  * Service des tables ouvert le temps du spec par le compteur partagé avec le spec du lot 11c-c (e2e/support/tables-service) :
  13  |  * le dernier des deux à finir remet l'état d'origine.
  14  |  *
  15  |  * Pour chaque thème (clair, sombre) et chaque largeur (390 et 1440 px), un nouveau client fait le vrai parcours à l'écran :
  16  |  * fiche avec l'onglet « Tables », plan et feuille de devis, « Réserver la table N », paiement Wave, « Table gardée » (compte à
  17  |  * rebours), paiement confirmé par le faux SamirPay → confirmation ; puis la fiche sans plan (type choisi, devis), « Ma
  18  |  * table » du titulaire et le billet de l'invité. Contrôle responsive (0 défaut bloquant) et capture de chaque écran :
  19  |  * .e2e-captures/captures-responsive/l11cb-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  20  |  */
  21  | import fs from 'node:fs';
  22  | import path from 'node:path';
  23  | import { randomUUID } from 'node:crypto';
  24  | import { request as pwRequest, type Browser, type BrowserContext, type Page, type TestInfo } from '@playwright/test';
  25  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  26  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  27  | import { createClientAccount, createPublishedEvent, partnerPosterOf, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
  28  | import { acceptPaymentTerms, fakeServices, payWithSwipeBar } from './support/parcours';
  29  | import { runResponsiveChecks } from './support/responsive-checks';
  30  | import { openTablesService, releaseTablesService } from './support/tables-service';
  31  | import { TEST_PASSWORD } from './support/accounts';
  32  | import { APP_URL } from './support/env';
  33  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  34  | 
  35  | test.describe.configure({ mode: 'serial' });
  36  | 
  37  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  38  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  39  | const WIDTHS = [{ width: 390, height: 844, phone: true }, { width: 1440, height: 900, phone: false }] as const;
  40  | const STAMP = randomUUID().slice(0, 6);
  41  | 
  42  | interface TableRow { id: string; number: number }
  43  | interface Seeded {
  44  |     planEventId: string;
  45  |     noPlanEventId: string;
  46  |     holder: ControllerAccount;
  47  |     guest: ControllerAccount;
  48  |     bookingId: string;
  49  |     /** Tables libres proposées aux clients des 4 parcours (une par thème et largeur). */
  50  |     free: TableRow[];
  51  | }
  52  | 
  53  | async function settle(page: Page): Promise<void> {
  54  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  55  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  56  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  57  |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
  58  | }
  59  | 
  60  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  61  |     fs.mkdirSync(SHOTS, { recursive: true });
  62  |     await page.screenshot({ path: path.join(SHOTS, `l11cb-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  63  | }
  64  | 
  65  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  66  |     const r = await runResponsiveChecks(page, { width, phone });
> 67  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                  ^ Error: fiche avec plan : défauts bloquants
  68  | }
  69  | 
  70  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark'): Promise<BrowserContext> {
  71  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme });
  72  |     await context.addInitScript((value: string) => {
  73  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  74  |         document.cookie = `ev-theme=${value}; path=/`;
  75  |     }, scheme);
  76  |     return context;
  77  | }
  78  | 
  79  | async function login(context: BrowserContext, identifier: string): Promise<void> {
  80  |     const res = await context.request.post(`${APP_URL}/api/auth/login`, { data: { identifier, password: TEST_PASSWORD } });
  81  |     expect(res.status(), `connexion de ${identifier} : ${await res.text()}`).toBe(200);
  82  | }
  83  | 
  84  | function dakar(at: Date): { date: string; time: string } {
  85  |     const iso = at.toISOString();
  86  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  87  | }
  88  | 
  89  | async function waitFor<T>(label: string, read: () => Promise<T | null>, timeoutMs = 30_000): Promise<T> {
  90  |     const t0 = Date.now();
  91  |     for (;;) {
  92  |         const v = await read();
  93  |         if (v !== null) return v;
  94  |         if (Date.now() - t0 > timeoutMs) throw new Error(`[l11cb] ${label} : rien après ${timeoutMs} ms`);
  95  |         await new Promise((r) => setTimeout(r, 400));
  96  |     }
  97  | }
  98  | 
  99  | async function completePayment(paymentId: string): Promise<void> {
  100 |     const tx = await waitFor('transaction du paiement', async () => {
  101 |         const { data } = await serviceClient().from('payments').select('external_transaction_id').eq('id', paymentId).maybeSingle();
  102 |         return data?.external_transaction_id ? String(data.external_transaction_id) : null;
  103 |     });
  104 |     const done = await fakeServices('/__test/samirpay/complete', { transactionId: tx });
  105 |     expect(done.json.webhookStatus, `webhook réel : ${JSON.stringify(done.json)}`).toBe(200);
  106 | }
  107 | 
  108 | /** Achat d'une table par la vraie route, paiement confirmé par le faux SamirPay et le vrai webhook ; rend la vente. */
  109 | async function buyTable(eventId: string, buyer: ControllerAccount, typeId: string, tableId: string): Promise<string> {
  110 |     const api = await pwRequest.newContext({ baseURL: APP_URL });
  111 |     try {
  112 |         const log = await api.post('/api/auth/login', { data: { identifier: buyer.email, password: TEST_PASSWORD } });
  113 |         expect(log.status(), `connexion de l’acheteuse : ${await log.text()}`).toBe(200);
  114 |         const res = await api.post(`/api/events/${eventId}/tables/checkout`, {
  115 |             headers: { 'Idempotency-Key': `l11cb-${randomUUID()}` },
  116 |             data: { typeId, tableId, operator: 'WAVE', payerPhone: buyer.local, legal: { conditionsVersion: '1.0', noWithdrawal: true } }, // lot « Légal A »
  117 |         });
  118 |         const body = await res.json() as Record<string, unknown>;
  119 |         expect(res.status(), `achat de la table : ${JSON.stringify(body)}`).toBe(200);
  120 |         const paymentId = String(body.payment_id ?? '');
  121 |         await completePayment(paymentId);
  122 |         return waitFor('vente de la table', async () => {
  123 |             const { data } = await serviceClient().from('event_table_bookings').select('id').eq('payment_id', paymentId).maybeSingle();
  124 |             return data ? String(data.id) : null;
  125 |         });
  126 |     } finally {
  127 |         await api.dispose();
  128 |     }
  129 | }
  130 | 
  131 | async function seed(superadmin: string): Promise<Seeded> {
  132 |     const owner = readDemoIds().accounts.organisateur2;
  133 |     const service = serviceClient();
  134 |     const start = new Date(Date.now() + 26 * 3600_000);
  135 |     const end = new Date(start.getTime() + 5 * 3600_000);
  136 |     const s = dakar(start);
  137 |     const e = dakar(end);
  138 |     const poster = await partnerPosterOf(owner.userId);
  139 |     const planEventId = await createPublishedEvent({
  140 |         partnerUserId: owner.userId, superadminId: superadmin, title: `Soirée des tables ${STAMP}`,
  141 |         description: 'Captures du lot 11c-b (tables d’un événement, écrans du client). Données fictives.',
  142 |         startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  143 |         location: 'Terrasse des Almadies', city: 'Dakar', capacity: 200, imageUrl: poster,
  144 |         categories: [{ name: 'Entrée', price: 5_000, total: 60 }],
  145 |     });
  146 |     const vip = await rpcOk('event_table_type_save', {
  147 |         event_id: planEventId, actor_id: owner.userId, count: 4,
  148 |         type: { name: 'Carré VIP', seats: 6, price: 150_000, included_text: 'Une bouteille et un plateau de fruits', onsite_note: '50 000 F de consommations sur place', payment_mode: 'FULL' },
  149 |     });
  150 |     const ronde = await rpcOk('event_table_type_save', {
  151 |         event_id: planEventId, actor_id: owner.userId, count: 6,
  152 |         type: { name: 'Table ronde', seats: 8, price: 120_000, included_text: 'Softs à volonté', payment_mode: 'FULL' },
  153 |     });
  154 |     const vipId = String((vip.type as Record<string, unknown>).id);
  155 |     const rondeId = String((ronde.type as Record<string, unknown>).id);
  156 |     const { data: rows, error } = await service.from('event_tables').select('id, number, category_id').eq('event_id', planEventId).order('number');
  157 |     if (error || !rows) throw new Error(`[l11cb] tables de l'événement : ${error?.message}`);
  158 |     const vipPos = [[17.5, 22.5], [32.5, 22.5], [17.5, 40], [32.5, 40]];
  159 |     const rondePos = [[57.5, 22.5], [72.5, 22.5], [87.5, 22.5], [57.5, 62.5], [72.5, 62.5], [87.5, 62.5]];
  160 |     let iv = 0;
  161 |     let ir = 0;
  162 |     const tables = rows.map((t) => {
  163 |         const p = t.category_id === vipId ? vipPos[iv++] : rondePos[ir++];
  164 |         return { id: t.id, type_id: t.category_id, number: t.number, zone_id: null, x: p[0], y: p[1], shape: t.category_id === vipId ? 'CARREE' : 'RONDE', rotation: 0 };
  165 |     });
  166 |     await rpcOk('event_tables_save', { event_id: planEventId, actor_id: owner.userId, plan_enabled: true, tables, zones: [] });
  167 |     const vipTables = rows.filter((t) => t.category_id === vipId).map((t) => ({ id: String(t.id), number: Number(t.number) }));
```