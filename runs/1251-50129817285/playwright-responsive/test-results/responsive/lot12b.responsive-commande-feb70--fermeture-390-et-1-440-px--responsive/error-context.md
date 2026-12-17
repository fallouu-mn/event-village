# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12b.responsive.spec.ts >> commandes du client · clair : carte, panier, heure, sur place, prix changé, paiement, suivi, code et mode comptoir, annulation, solde, Mes commandes, fermeture (390 et 1 440 px)
- Location: e2e/lot12b.responsive.spec.ts:195:9

# Error details

```
Error: choix de l’heure : défauts bloquants
390 px : textes qui se chevauchent : span.block.text-lg « 3 885 F CFA » sur label.text-sm.font-semibold « Heure » (41×3 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : textes qui se chevauchent : span.block.text-lg « 3 885 F CFA » sur label.text-sm.font-semibold « Heure » (41×3 px)",
+ ]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 12b — commandes : écrans du client, de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
  3   |  * « …responsive.spec.ts »).
  4   |  *
  5   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : un établissement neuf de la partenaire de
  6   |  * démonstration « organisateur3 » (ses événements servent aux specs cvcb et 11c-c, aucun établissement), validé, ouvert
  7   |  * 24 h sur 24, qui prend des commandes (livraison, retrait, sur place, acompte de 30 %, paiement à la remise) ; une zone
  8   |  * de livraison ; deux tables ; une carte : plat du jour avec 20 portions, plats avec photo et suppléments, boisson,
  9   |  * produit réglementé (affiché avec son prix, non commandable), dessert épuisé. Client : le second client du seed de
  10  |  * test, état de connexion rejoué (aucune connexion par la route : 30 essais par adresse IP et par heure, partagés dans
  11  |  * le job ; run 776).
  12  |  *
  13  |  * Pour chaque thème (clair, sombre) et chaque largeur (390 et 1 440 px), le client fait le vrai parcours à l'écran : carte
  14  |  * des plats, plat du jour, produit non commandable, fiche d'un plat, panier et devis de la base, commande sur place (choix
  15  |  * de la table), choix de l'heure, puis commande à emporter « tout de suite » payée en entier : page de suivi avec compte à
  16  |  * rebours et paiement Wave, paiement confirmé par le faux SamirPay et le vrai webhook ; puis chaque étape (reçue,
  17  |  * acceptée, en préparation, prête avec le code de remise affiché, retirée) avancée par la fonction de la partenaire en
  18  |  * base ; une seconde commande payable à la remise, annulée à l'écran ; enfin Mes commandes.
  19  |  *
  20  |  * Interrupteur features.orders_enabled : ouvert au début de chaque test par le compteur partagé
  21  |  * (e2e/support/orders-service.ts), sous le verrou des services (groupe « services »), remis par le dernier inscrit.
  22  |  * Contrôle responsive (0 défaut bloquant) et capture de chaque écran :
  23  |  * .e2e-captures/captures-responsive/l12b-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  24  |  */
  25  | import fs from 'node:fs';
  26  | import path from 'node:path';
  27  | import { randomUUID } from 'node:crypto';
  28  | import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
  29  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  30  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  31  | import { partnerPosterOf, rpcOk, serviceClient, userIdByEmail } from './support/service';
  32  | import { acceptPaymentTerms, fakeServices, payWithSwipeBar } from './support/parcours';
  33  | import { expectAboveKeyboard } from './support/pouce';
  34  | import { runResponsiveChecks } from './support/responsive-checks';
  35  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  36  | import { requireStorageState } from './support/accounts';
  37  | import { APP_URL } from './support/env';
  38  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  39  | 
  40  | test.describe.configure({ mode: 'serial' });
  41  | 
  42  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  43  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  44  | const WIDTHS = [{ width: 390, height: 844, phone: true }, { width: 1440, height: 900, phone: false }] as const;
  45  | const STAMP = randomUUID().slice(0, 6);
  46  | const WHO = 'du lot 12b';
  47  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  48  | 
  49  | interface Seeded {
  50  |     venueId: string;
  51  |     venueName: string;
  52  |     ownerId: string;
  53  |     products: { daily: string; yassa: string; mafe: string; beer: string; dessert: string };
  54  | }
  55  | 
  56  | async function settle(page: Page): Promise<void> {
  57  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  58  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  59  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  60  |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
  61  | }
  62  | 
  63  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  64  |     fs.mkdirSync(SHOTS, { recursive: true });
  65  |     await page.screenshot({ path: path.join(SHOTS, `l12b-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  66  | }
  67  | 
  68  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  69  |     const r = await runResponsiveChecks(page, { width, phone });
> 70  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                  ^ Error: choix de l’heure : défauts bloquants
  71  | }
  72  | 
  73  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
  74  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  75  |     await context.addInitScript((value: string) => {
  76  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  77  |         document.cookie = `ev-theme=${value}; path=/`;
  78  |     }, scheme);
  79  |     return context;
  80  | }
  81  | 
  82  | /**
  83  |  * Client des commandes : le second client du seed de test (« fumee-client-bis »), dont l'état de connexion est produit
  84  |  * par la phase de connexion du job (e2e/auth.setup.ts) et rejoué ici. Aucune connexion par la route (quota de 30 par
  85  |  * adresse IP et par heure : run 776, le job responsive des lots 12b et 12c réunis le dépassait). Aucun autre spec du job
  86  |  * responsive n'utilise ce compte.
  87  |  */
  88  | const CLIENT_ROLE = 'fumee-client-bis' as const;
  89  | 
  90  | async function waitFor<T>(label: string, read: () => Promise<T | null>, timeoutMs = 30_000): Promise<T> {
  91  |     const t0 = Date.now();
  92  |     for (;;) {
  93  |         const v = await read();
  94  |         if (v !== null) return v;
  95  |         if (Date.now() - t0 > timeoutMs) throw new Error(`[l12b] ${label} : rien après ${timeoutMs} ms`);
  96  |         await new Promise((r) => setTimeout(r, 400));
  97  |     }
  98  | }
  99  | 
  100 | async function insertProduct(partnerId: string, venueId: string, row: Record<string, unknown>): Promise<string> {
  101 |     const { data, error } = await serviceClient().from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', ...row }).select('id').single();
  102 |     if (error || !data) throw new Error(`[l12b] produit ${String(row.name)} : ${error?.message}`);
  103 |     return String(data.id);
  104 | }
  105 | 
  106 | async function seed(superadmin: string): Promise<Seeded> {
  107 |     const owner = readDemoIds().accounts.organisateur3;
  108 |     const service = serviceClient();
  109 |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).maybeSingle();
  110 |     if (fErr || !fiche) throw new Error(`[l12b] fiche de organisateur3 : ${fErr?.message ?? 'absente'}`);
  111 |     if (fiche.status !== 'VALIDE') throw new Error(`[l12b] fiche de organisateur3 au statut ${String(fiche.status)} : VALIDE attendu`);
  112 |     const partnerId = String(fiche.id);
  113 |     const photo = await partnerPosterOf(owner.userId);
  114 |     const venueName = `Chez Fatou ${STAMP}`;
  115 |     const { data: venue, error: vErr } = await service.from('venues').insert({
  116 |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Route de la Corniche Ouest',
  117 |         description: 'Cuisine sénégalaise faite maison, plats du jour mijotés chaque matin.', photos: [photo],
  118 |         latitude: 14.6937, longitude: -17.4720,
  119 |     }).select('id').single();
  120 |     if (vErr || !venue) throw new Error(`[l12b] établissement : ${vErr?.message}`);
  121 |     const venueId = String(venue.id);
  122 |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  123 |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  124 |     await rpcOk('order_venue_settings_set', {
  125 |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['LIVRAISON', 'RETRAIT', 'SUR_PLACE'],
  126 |         deposit_allowed: true, deposit_percent: 30, pay_on_handover: true, prep_minutes: 25,
  127 |     });
  128 |     const { error: zErr } = await service.from('order_delivery_zones').insert({ venue_id: venueId, name: 'Plateau', fee: 1_000, min_order: 3_000 });
  129 |     if (zErr) throw new Error(`[l12b] zone : ${zErr.message}`);
  130 |     for (const number of ['4', '7']) {
  131 |         const { error } = await service.from('restaurant_tables').insert({ partner_id: partnerId, venue_id: venueId, table_number: `${number}`, capacity: 4, is_active: true });
  132 |         if (error) throw new Error(`[l12b] table ${number} : ${error.message}`);
  133 |     }
  134 |     const categories: Record<string, string> = {};
  135 |     for (const [i, name] of ['Plats', 'Boissons', 'Desserts'].entries()) {
  136 |         const { data, error } = await service.from('product_categories').insert({ partner_id: partnerId, name, sort_order: i + 1 }).select('id').single();
  137 |         if (error || !data) throw new Error(`[l12b] catégorie ${name} : ${error?.message}`);
  138 |         categories[name] = String(data.id);
  139 |     }
  140 |     const daily = await insertProduct(partnerId, venueId, {
  141 |         name: 'Thiéboudienne du jour', price: 4_500, is_daily_special: true, category_id: categories.Plats, images: [photo],
  142 |         description: 'Riz au poisson, légumes du marché, sauce tomate.',
  143 |     });
  144 |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: daily, portions: 20 });
  145 |     const yassa = await insertProduct(partnerId, venueId, { name: 'Yassa poulet', price: 3_500, category_id: categories.Plats, images: [photo], description: 'Oignons confits, citron vert.' });
  146 |     for (const [name, price] of [['Piment', 200], ['Frites', 500]] as const) {
  147 |         const { error } = await service.from('product_options').insert({ product_id: yassa, name, price_delta: price });
  148 |         if (error) throw new Error(`[l12b] supplément ${name} : ${error.message}`);
  149 |     }
  150 |     const mafe = await insertProduct(partnerId, venueId, { name: 'Mafé', price: 3_000, category_id: categories.Plats });
  151 |     await insertProduct(partnerId, venueId, { name: 'Bissap', price: 1_000, category_id: categories.Boissons });
  152 |     const beer = await insertProduct(partnerId, venueId, { name: 'Gazelle', price: 1_200, category_id: categories.Boissons, is_regulated: true, regulated_kind: 'ALCOOL' });
  153 |     const dessert = await insertProduct(partnerId, venueId, { name: 'Thiakry', price: 1_500, category_id: categories.Desserts, is_stock_managed: true, stock_quantity: 0 });
  154 |     return { venueId, venueName, ownerId: owner.userId, products: { daily, yassa, mafe, beer, dessert } };
  155 | }
  156 | 
  157 | let seeded: Seeded | null = null;
  158 | let superadmin = '';
  159 | 
  160 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  161 | 
  162 | /** Prix d'un produit changé par la partenaire pendant que le client regarde son panier (garde « prix changé »). */
  163 | async function setPrice(productId: string, price: number): Promise<void> {
  164 |     const { error } = await serviceClient().from('products').update({ price }).eq('id', productId);
  165 |     if (error) throw new Error(`[l12b] prix du produit ${productId} : ${error.message}`);
  166 | }
  167 | 
  168 | /** Heure de Dakar (UTC) au quart d'heure inférieur, décalée de `minutes`, au format des fermetures (« AAAA-MM-JJ HH:MM »). */
  169 | function dakarQuarter(minutes: number): string {
  170 |     const q = 15 * 60_000;
```