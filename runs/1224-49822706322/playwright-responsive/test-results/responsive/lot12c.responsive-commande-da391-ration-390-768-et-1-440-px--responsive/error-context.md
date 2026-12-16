# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12c.responsive.spec.ts >> commandes · clair : catalogue, réglages, zones, commandes, code, livreurs, administration (390, 768 et 1 440 px)
- Location: e2e/lot12c.responsive.spec.ts:205:9

# Error details

```
Error: commandes (390 px) : défauts bloquants
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « OF » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « OF » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode sombre
            - button "Notifications, 28 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "28"
            - link "Mon profil (Ousmane Faye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: OF
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Commandes" [level=1] [ref=e47]
              - paragraph [ref=e48]: "Gardez cette page ouverte : chaque nouvelle commande sonne et s’affiche ici, mise à jour toutes les 5 secondes."
            - generic [ref=e49]:
              - button "Activer le son" [ref=e50] [cursor=pointer]
              - button "Couper le son des nouvelles commandes" [ref=e58] [cursor=pointer]
              - button "Mode comptoir" [ref=e64] [cursor=pointer]
              - link "Livreurs" [ref=e70] [cursor=pointer]:
                - /url: /partner/orders/livreurs
              - link "Statistiques" [ref=e78] [cursor=pointer]:
                - /url: /partner/orders/stats
          - status [ref=e83]:
            - generic [ref=e84]: Mis à jour à 14:52 · touchez l’écran pour activer le son
          - region [ref=e86]:
            - generic [ref=e92]:
              - heading "Pause des commandes" [level=2] [ref=e93]
              - status [ref=e94]: Débordé ? Arrêtez les nouvelles commandes quelques minutes, elles reprennent seules.
            - generic [ref=e95]:
              - button "Plus de commandes pendant 15 minutes" [ref=e96] [cursor=pointer]:
                - generic [ref=e97]: 15 min
              - button "Plus de commandes pendant 30 minutes" [ref=e98] [cursor=pointer]:
                - generic [ref=e99]: 30 min
              - button "Plus de commandes pendant 60 minutes" [ref=e100] [cursor=pointer]:
                - generic [ref=e101]: 60 min
          - region [ref=e102]:
            - heading "Ma journée" [level=2] [ref=e103]
            - generic [ref=e104]:
              - generic [ref=e105]:
                - paragraph [ref=e107]: Commandes reçues aujourd’hui
                - paragraph [ref=e111]: "8"
                - paragraph [ref=e112]: 6 en cours
              - generic [ref=e113]:
                - paragraph [ref=e115]: À accepter
                - paragraph [ref=e124]: "2"
                - paragraph [ref=e125]: Répondez avant la fin du délai
              - generic [ref=e126]:
                - paragraph [ref=e128]: Recette du jour
                - paragraph [ref=e133]: 5 000 F CFA
                - paragraph [ref=e134]: 2 remises · en ligne 0 F CFA · sur place 5 000 F CFA
              - generic [ref=e135]:
                - paragraph [ref=e136]: Bientôt épuisés
                - list [ref=e139]:
                  - listitem [ref=e140]:
                    - generic [ref=e141]: Thiakry
                    - generic [ref=e142]: 3 unités
            - generic [ref=e143]:
              - paragraph [ref=e144]: Plats du jour en vente
              - list [ref=e150]:
                - listitem [ref=e151]:
                  - generic [ref=e152]:
                    - generic [ref=e153]: Thiéboudienne du jour
                    - generic [ref=e154]: 50 restantes
                  - button "Plus de Thiéboudienne du jour" [ref=e155] [cursor=pointer]
          - tablist "Commandes en cours ou terminées" [ref=e162]:
            - tab "En cours , 6" [selected] [ref=e163] [cursor=pointer]:
              - generic [ref=e164]: En cours
              - generic [ref=e165]:
                - generic [ref=e166]: ","
                - text: "6"
            - tab "Terminées" [ref=e167] [cursor=pointer]
          - tabpanel "En cours , 6" [ref=e169]:
            - generic [ref=e170]:
              - tablist "Étapes des commandes" [ref=e172]:
                - tab "Reçues , 3" [selected] [ref=e173] [cursor=pointer]:
                  - generic [ref=e174]: Reçues
                  - generic [ref=e175]:
                    - generic [ref=e176]: ","
                    - text: "3"
                - tab "En préparation , 1" [ref=e177] [cursor=pointer]:
                  - generic [ref=e178]: En préparation
                  - generic [ref=e179]:
                    - generic [ref=e180]: ","
                    - text: "1"
                - tab "Prêtes , 1" [ref=e181] [cursor=pointer]:
                  - generic [ref=e182]: Prêtes
                  - generic [ref=e183]:
                    - generic [ref=e184]: ","
                    - text: "1"
                - tab "En route , 1" [ref=e185] [cursor=pointer]:
                  - generic [ref=e186]: En route
                  - generic [ref=e187]:
                    - generic [ref=e188]: ","
                    - text: "1"
              - tabpanel "Reçues , 3" [ref=e189]:
                - generic [ref=e190]:
                  - article [ref=e191]:
                    - generic [ref=e192]:
                      - generic [ref=e193]:
                        - heading "Commande 7F393D" [level=3] [ref=e194]:
                          - generic [ref=e195]: Commande
                          - text: 7F393D
                        - paragraph [aria-hidden] [ref=e196]: CMD-261216-7F393D
                        - paragraph [ref=e197]:
                          - generic [ref=e198]: Retrait sur place
                      - generic [ref=e202]: Reçue
                    - generic [ref=e206]:
                      - generic [ref=e211]:
                        - text: "15"
                        - generic [ref=e212]: minutes
                      - generic [ref=e213]:
                        - paragraph [ref=e214]:
                          - status [ref=e215]: Délai pour accepter
                        - paragraph [aria-hidden] [ref=e216]: Encore 14 min 58 s
                    - list [ref=e217]:
                      - listitem [ref=e218]:
                        - generic [ref=e219]: 2 ×
                        - text: Yassa poulet
                      - listitem [ref=e220]:
                        - generic [ref=e221]: 2 ×
                        - text: Bissap maison
                    - generic [ref=e222]:
                      - paragraph [ref=e223]: 9 000 F CFA
                      - paragraph [ref=e224]: "À encaisser : 9 000 F CFA"
                    - generic [ref=e225]:
                      - button "Accepter" [ref=e226] [cursor=pointer]
                      - link "Ouvrir la commande CMD-261216-7F393D" [ref=e228] [cursor=pointer]:
                        - /url: /partner/orders/11a59787-bf3e-45ed-87c6-b4ff778881cc
                        - generic [ref=e229]: Voir ou refuser
                  - article [ref=e233]:
                    - generic [ref=e234]:
                      - generic [ref=e235]:
                        - heading "Commande 081EF6" [level=3] [ref=e236]:
                          - generic [ref=e237]: Commande
                          - text: 081EF6
                        - paragraph [aria-hidden] [ref=e238]: CMD-261216-081EF6
                        - paragraph [ref=e239]:
                          - generic [ref=e240]: Sur place
                          - generic [ref=e244]: · Terrasse 4
                      - generic [ref=e245]: Reçue
                    - paragraph [ref=e248]:
                      - generic [ref=e253]: Pour 18:00
                    - generic [ref=e255]:
                      - generic [ref=e260]:
                        - text: "15"
                        - generic [ref=e261]: minutes
                      - generic [ref=e262]:
                        - paragraph [ref=e263]:
                          - status [ref=e264]: Délai pour accepter
                        - paragraph [aria-hidden] [ref=e265]: Encore 14 min 58 s
                    - list [ref=e266]:
                      - listitem [ref=e267]:
                        - generic [ref=e268]: 1 ×
                        - text: Thiakry
                      - listitem [ref=e269]:
                        - generic [ref=e270]: 3 ×
                        - text: Yassa poulet
                    - generic [ref=e271]:
                      - paragraph [ref=e272]: 12 000 F CFA
                      - paragraph [ref=e273]: "À encaisser : 12 000 F CFA"
                    - generic [ref=e274]:
                      - button "Accepter" [ref=e275] [cursor=pointer]
                      - link "Ouvrir la commande CMD-261216-081EF6" [ref=e277] [cursor=pointer]:
                        - /url: /partner/orders/147344cb-ecea-4fa6-a0c7-b9989411d48e
                        - generic [ref=e278]: Voir ou refuser
                  - article [ref=e282]:
                    - generic [ref=e283]:
                      - generic [ref=e284]:
                        - heading "Commande B15425" [level=3] [ref=e285]:
                          - generic [ref=e286]: Commande
                          - text: B15425
                        - paragraph [aria-hidden] [ref=e287]: CMD-261216-B15425
                        - paragraph [ref=e288]:
                          - generic [ref=e289]: Sur place
                          - generic [ref=e293]: · Table 7
                      - generic [ref=e294]: Acceptée
                    - list [ref=e297]:
                      - listitem [ref=e298]:
                        - generic [ref=e299]: 1 ×
                        - text: Yassa poulet
                      - listitem [ref=e300]:
                        - generic [ref=e301]: 1 ×
                        - text: Bissap maison
                    - generic [ref=e302]:
                      - paragraph [ref=e303]: 4 500 F CFA
                      - paragraph [ref=e304]: "À encaisser : 4 500 F CFA"
                    - generic [ref=e305]:
                      - button "Commencer la préparation" [ref=e306] [cursor=pointer]
                      - link "Ouvrir la commande CMD-261216-B15425" [ref=e308] [cursor=pointer]:
                        - /url: /partner/orders/6dcfac85-ee4d-4016-ab22-998de2b7b654
                        - generic [ref=e309]: Ouvrir
    - navigation "Navigation rapide":
      - generic [ref=e313]:
        - link "Accueil" [ref=e314] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e321] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e325] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e333] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e337] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e342]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 12c — commandes : écrans de la partenaire (catalogue, produit, produit en vérification, nouveau produit, réglages de
  3   |  * vente, zones de livraison, commandes en téléphone, tablette et ordinateur, fiche d'une commande reçue, saisie du code de
  4   |  * remise, livreurs, tableau de bord) et page « Produits à vérifier » de l'administration, de bout en bout sur le serveur
  5   |  * construit (job « responsive » de la CI : nom en « …responsive.spec.ts »).
  6   |  *
  7   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : un établissement neuf de la partenaire de
  8   |  * démonstration « organisateur2 » (lue par aucun autre spec e2e), validé, ouvert 24 h sur 24, qui prend des commandes
  9   |  * (livraison, retrait, sur place, acompte, paiement à la remise) ; trois zones de livraison (une désactivée) ; des produits
  10  |  * enregistrés par la fonction en base (plat du jour avec portions, plat avec suppléments, boisson, dessert presque épuisé,
  11  |  * produit réglementé, « Bière Gazelle » mise « à vérifier » par la base) ; deux livreurs (un actif, une invitation en
  12  |  * attente) ; des commandes dans chaque étape (reçue au plus tôt, reçue pour plus tard, acceptée, en préparation, prête à
  13  |  * retirer avec un reste à payer, en route en livraison, remise), toutes payables à la remise (aucun paiement réel).
  14  |  *
  15  |  * Interrupteur features.orders_enabled : ouvert au début de chaque test et remis à sa valeur d'origine à la fin, sous le
  16  |  * verrou des services (groupe « services » : aucun test du groupe « autres » ne tourne pendant ce temps,
  17  |  * e2e/support/services-switch.ts). Fusion avec le lot 12b : par le compteur partagé e2e/support/orders-service.ts
  18  |  * (openOrdersService / releaseOrdersService), comme e2e/lot12b.responsive.spec.ts qui tourne dans le même groupe : le
  19  |  * dernier spec qui se retire remet l'état d'origine, jamais un spec qui referme le service sous les pas de l'autre.
  20  |  *
  21  |  * Pour chaque thème (clair, sombre) et chaque largeur (390, 768 et 1 440 px) : contrôle responsive (0 défaut bloquant) et
  22  |  * capture. Captures : .e2e-captures/captures-responsive/l12c-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  23  |  */
  24  | import fs from 'node:fs';
  25  | import path from 'node:path';
  26  | import { randomUUID } from 'node:crypto';
  27  | import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
  28  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  29  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  30  | import { createClientAccount, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
  31  | import { runResponsiveChecks } from './support/responsive-checks';
  32  | import { requireStorageState, TEST_PASSWORD } from './support/accounts';
  33  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  34  | import { APP_URL } from './support/env';
  35  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  36  | 
  37  | test.describe.configure({ mode: 'serial' });
  38  | 
  39  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  40  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  41  | const WIDTHS = [
  42  |     { width: 390, height: 844, phone: true },
  43  |     { width: 768, height: 1024, phone: false },
  44  |     { width: 1440, height: 900, phone: false },
  45  | ] as const;
  46  | const STAMP = randomUUID().slice(0, 6);
  47  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  48  | 
  49  | interface Seeded {
  50  |     venueId: string;
  51  |     venueName: string;
  52  |     products: { yassa: string; biere: string };
  53  |     orders: { recue: { id: string; number: string }; prete: { id: string; number: string } };
  54  | }
  55  | 
  56  | async function settle(page: Page): Promise<void> {
  57  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  58  |     // La page des commandes se relit toutes les 5 s : jamais « réseau au repos » ; attente bornée
  59  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  60  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  61  |     await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
  62  | }
  63  | 
  64  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  65  |     fs.mkdirSync(SHOTS, { recursive: true });
  66  |     await page.screenshot({ path: path.join(SHOTS, `l12c-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  67  | }
  68  | 
  69  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  70  |     const r = await runResponsiveChecks(page, { width, phone });
> 71  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                                ^ Error: commandes (390 px) : défauts bloquants
  72  | }
  73  | 
  74  | type SessionState = Awaited<ReturnType<BrowserContext['storageState']>>;
  75  | 
  76  | /**
  77  |  * Session de la partenaire, ouverte UNE fois pour tout le spec (run 726 : la seconde connexion, au thème sombre, tombait
  78  |  * sur la limite des connexions par adresse de la phase responsive, 429 LOGIN_RATE_LIMITED) ; reprise par le thème suivant.
  79  |  */
  80  | let partnerSession: SessionState | null = null;
  81  | 
  82  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string | SessionState): Promise<BrowserContext> {
  83  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  84  |     await context.addInitScript((value: string) => {
  85  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  86  |         document.cookie = `ev-theme=${value}; path=/`;
  87  |     }, scheme);
  88  |     return context;
  89  | }
  90  | 
  91  | async function login(context: BrowserContext, identifier: string): Promise<void> {
  92  |     const res = await context.request.post(`${APP_URL}/api/auth/login`, { data: { identifier, password: TEST_PASSWORD } });
  93  |     expect(res.status(), `connexion de ${identifier} : ${await res.text()}`).toBe(200);
  94  | }
  95  | 
  96  | async function title(page: Page, name: string | RegExp): Promise<void> {
  97  |     const heading = typeof name === 'string' ? page.getByRole('heading', { level: 1, name, exact: true }) : page.getByRole('heading', { level: 1, name });
  98  |     await expect(heading.first()).toBeVisible({ timeout: 30_000 });
  99  | }
  100 | 
  101 | /** Inscription au compteur partagé du service des commandes (lot 12b : e2e/support/orders-service.ts). */
  102 | const WHO = 'lot12c';
  103 | 
  104 | /** Heure de Dakar (UTC) au quart d'heure, `hours` heures plus tard, au format attendu par la base. */
  105 | function laterSlot(hours: number): string {
  106 |     const at = new Date(Date.now() + hours * 3600_000);
  107 |     at.setUTCMinutes(Math.ceil(at.getUTCMinutes() / 15) * 15, 0, 0);
  108 |     return at.toISOString().slice(0, 16);
  109 | }
  110 | 
  111 | async function seed(superadmin: string): Promise<Seeded> {
  112 |     const owner = readDemoIds().accounts.organisateur2;
  113 |     const service = serviceClient();
  114 |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).order('created_at').limit(1).maybeSingle();
  115 |     if (fErr || !fiche) throw new Error(`[l12c] fiche de organisateur2 : ${fErr?.message ?? 'absente'}`);
  116 |     if (fiche.status !== 'VALIDE') throw new Error(`[l12c] fiche de organisateur2 au statut ${String(fiche.status)} : VALIDE attendu`);
  117 |     const partnerId = String(fiche.id);
  118 | 
  119 |     // Établissement validé, ouvert 24 h sur 24, qui prend des commandes
  120 |     const venueName = `Chez Fatou ${STAMP}`;
  121 |     const { data: venue, error: vErr } = await service.from('venues').insert({
  122 |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, address: 'Route de la Corniche Ouest', city: 'Dakar',
  123 |         latitude: 14.6937, longitude: -17.4441, confirmation_mode: 'AUTO',
  124 |     }).select('id').single();
  125 |     if (vErr || !venue) throw new Error(`[l12c] établissement : ${vErr?.message}`);
  126 |     const venueId = String(venue.id);
  127 |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  128 |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  129 |     await rpcOk('order_venue_settings_set', {
  130 |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['LIVRAISON', 'RETRAIT', 'SUR_PLACE'],
  131 |         deposit_allowed: true, deposit_percent: 30, pay_on_handover: true, prep_minutes: 20,
  132 |     });
  133 |     const almadies = await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Almadies', fee: 1_500, min_order: 5_000 });
  134 |     await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Mermoz – Sacré-Cœur', fee: 1_000, min_order: 0 });
  135 |     await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Yoff', fee: 2_000, min_order: 10_000, is_active: false });
  136 |     const zoneId = String((almadies.zone as Record<string, unknown>).id);
  137 | 
  138 |     const { data: cats, error: cErr } = await service.from('product_categories').insert([
  139 |         { partner_id: partnerId, name: `Plats ${STAMP}`, sort_order: 0 },
  140 |         { partner_id: partnerId, name: `Boissons ${STAMP}`, sort_order: 1 },
  141 |         { partner_id: partnerId, name: `Desserts ${STAMP}`, sort_order: 2 },
  142 |     ]).select('id, name');
  143 |     if (cErr || !cats) throw new Error(`[l12c] catégories : ${cErr?.message}`);
  144 |     const cat = (prefix: string) => String(cats.find((c) => String(c.name).startsWith(prefix))!.id);
  145 |     const save = async (fields: Record<string, unknown>): Promise<string> => {
  146 |         const r = await rpcOk('order_product_save', { actor_id: owner.userId, product_id: null, fields: { venue_id: venueId, ...fields } });
  147 |         return String((r.product as Record<string, unknown>).id);
  148 |     };
  149 |     const thieb = await save({ name: 'Thiéboudienne du jour', description: 'Riz au poisson, légumes du marché, sauce tomate.', price: 4_500, category_id: cat('Plats'), is_daily_special: true });
  150 |     const yassa = await save({ name: 'Yassa poulet', description: 'Poulet mariné au citron et aux oignons, riz blanc.', price: 3_500, category_id: cat('Plats') });
  151 |     const bissap = await save({ name: 'Bissap maison', description: 'Fleurs d’hibiscus, menthe fraîche.', price: 1_000, category_id: cat('Boissons') });
  152 |     const thiakry = await save({ name: 'Thiakry', description: 'Couscous de mil au lait caillé.', price: 1_500, category_id: cat('Desserts'), is_stock_managed: true, stock_quantity: 4 });
  153 |     await save({ name: 'Whisky 12 ans', price: 15_000, category_id: cat('Boissons'), is_regulated: true, regulated_kind: 'ALCOOL' });
  154 |     const biere = await save({ name: 'Bière Gazelle 65 cl', description: 'Bière blonde locale, servie fraîche.', price: 1_500, category_id: cat('Boissons') });
  155 |     // Contre-vérification du lot 12c (point 8) : un produit vendu puis archivé, pour « Remettre en vente »
  156 |     const pastels = await save({ name: 'Pastels au thon', description: 'Six chaussons frits, sauce tomate pimentée.', price: 2_000, category_id: cat('Plats') });
  157 |     await rpcOk('product_option_set', { actor_id: owner.userId, product_id: yassa, name: 'Frites', price: 500 });
  158 |     await rpcOk('product_option_set', { actor_id: owner.userId, product_id: yassa, name: 'Sauce piment', price: 0 });
  159 |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: thieb, portions: 50 });
  160 | 
  161 |     // Livreurs : un actif, une invitation en attente
  162 |     const courier = await createClientAccount(`l12c-livreur-${STAMP}`);
  163 |     const pending = await createClientAccount(`l12c-invite-${STAMP}`);
  164 |     const inv = await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: courier.phone });
  165 |     await rpcOk('order_courier_respond', { actor_id: courier.userId, invitation_id: inv.invitation_id, accept: true });
  166 |     await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: pending.phone });
  167 | 
  168 |     // Commandes payables à la remise (au plus 3 non payées par client : trois clientes)
  169 |     const clients: ControllerAccount[] = [];
  170 |     for (const k of ['a', 'b', 'c', 'd']) clients.push(await createClientAccount(`l12c-${k}-${STAMP}`));
  171 |     const place = async (client: ControllerAccount, body: Record<string, unknown>): Promise<{ id: string; number: string }> => {
```