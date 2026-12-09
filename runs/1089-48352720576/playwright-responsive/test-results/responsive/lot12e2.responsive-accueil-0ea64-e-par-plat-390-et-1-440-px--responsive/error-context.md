# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:99:5

# Error details

```
Error: liste filtrée
390 px : textes qui se chevauchent : span.min-w-0 « Rechercher » sur span.min-w-0 « Effacer » (16×18 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : textes qui se chevauchent : span.min-w-0 « Rechercher » sur span.min-w-0 « Effacer » (16×18 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - banner [ref=f2e4]:
        - generic [ref=f2e5]:
          - button "Ouvrir le menu" [ref=f2e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=f2e10] [cursor=pointer]:
            - /url: /
        - generic [ref=f2e13]:
          - button "Notifications" [ref=f2e15] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f2e20] [cursor=pointer]':
            - generic [ref=f2e21]: "Mode d'affichage :"
            - generic [ref=f2e22]: passer en mode sombre
          - link "Se connecter" [ref=f2e28] [cursor=pointer]:
            - /url: /login
      - main [ref=f2e32]:
        - generic [ref=f2e34]:
          - generic [ref=f2e36]:
            - generic [ref=f2e37]:
              - heading "Réserver une table" [level=1] [ref=f2e38]
              - paragraph [ref=f2e39]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
            - link "Mes réservations" [ref=f2e41] [cursor=pointer]:
              - /url: /tables/reservations
          - generic [ref=f2e47]:
            - search "Rechercher une table" [ref=f2e48]:
              - group "Aujourd’hui" [ref=f2e49]:
                - button "Plats du jour 3" [pressed] [ref=f2e50] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f2e51]: ✓
                  - text: Plats du jour
                  - generic [ref=f2e52]: "3"
              - generic [ref=f2e53]:
                - generic [ref=f2e54]:
                  - generic [ref=f2e55]: Jour
                  - textbox "Jour" [ref=f2e57]: 2026-12-09
                - generic [ref=f2e58]:
                  - generic [ref=f2e59]: Heure
                  - combobox "Heure" [ref=f2e62] [cursor=pointer]:
                    - option "Toute la journée" [selected]
                    - option "0 h"
                    - option "0 h 15"
                    - option "0 h 30"
                    - option "0 h 45"
                    - option "1 h"
                    - option "1 h 15"
                    - option "1 h 30"
                    - option "1 h 45"
                    - option "2 h"
                    - option "2 h 15"
                    - option "2 h 30"
                    - option "2 h 45"
                    - option "3 h"
                    - option "3 h 15"
                    - option "3 h 30"
                    - option "3 h 45"
                    - option "4 h"
                    - option "4 h 15"
                    - option "4 h 30"
                    - option "4 h 45"
                    - option "5 h"
                    - option "5 h 15"
                    - option "5 h 30"
                    - option "5 h 45"
                    - option "6 h"
                    - option "6 h 15"
                    - option "6 h 30"
                    - option "6 h 45"
                    - option "7 h"
                    - option "7 h 15"
                    - option "7 h 30"
                    - option "7 h 45"
                    - option "8 h"
                    - option "8 h 15"
                    - option "8 h 30"
                    - option "8 h 45"
                    - option "9 h"
                    - option "9 h 15"
                    - option "9 h 30"
                    - option "9 h 45"
                    - option "10 h"
                    - option "10 h 15"
                    - option "10 h 30"
                    - option "10 h 45"
                    - option "11 h"
                    - option "11 h 15"
                    - option "11 h 30"
                    - option "11 h 45"
                    - option "12 h"
                    - option "12 h 15"
                    - option "12 h 30"
                    - option "12 h 45"
                    - option "13 h"
                    - option "13 h 15"
                    - option "13 h 30"
                    - option "13 h 45"
                    - option "14 h"
                    - option "14 h 15"
                    - option "14 h 30"
                    - option "14 h 45"
                    - option "15 h"
                    - option "15 h 15"
                    - option "15 h 30"
                    - option "15 h 45"
                    - option "16 h"
                    - option "16 h 15"
                    - option "16 h 30"
                    - option "16 h 45"
                    - option "17 h"
                    - option "17 h 15"
                    - option "17 h 30"
                    - option "17 h 45"
                    - option "18 h"
                    - option "18 h 15"
                    - option "18 h 30"
                    - option "18 h 45"
                    - option "19 h"
                    - option "19 h 15"
                    - option "19 h 30"
                    - option "19 h 45"
                    - option "20 h"
                    - option "20 h 15"
                    - option "20 h 30"
                    - option "20 h 45"
                    - option "21 h"
                    - option "21 h 15"
                    - option "21 h 30"
                    - option "21 h 45"
                    - option "22 h"
                    - option "22 h 15"
                    - option "22 h 30"
                    - option "22 h 45"
                    - option "23 h"
                    - option "23 h 15"
                    - option "23 h 30"
                    - option "23 h 45"
                - generic [ref=f2e63]:
                  - generic [ref=f2e64]: Personnes
                  - spinbutton "Personnes" [ref=f2e66]
                - generic [ref=f2e67]:
                  - generic [ref=f2e68]: Ville
                  - combobox "Ville" [ref=f2e71] [cursor=pointer]:
                    - option "Toutes les villes" [selected]
                    - option "Dakar"
                - generic [ref=f2e72]:
                  - button "Rechercher" [ref=f2e73] [cursor=pointer]
                  - button "Effacer" [ref=f2e78] [cursor=pointer]
                  - button "Plus de filtres" [ref=f2e84] [cursor=pointer]
            - generic [ref=f2e88]:
              - status [ref=f2e89]
              - generic [ref=f2e90]:
                - region [ref=f2e91]:
                  - generic [ref=f2e92]:
                    - heading "Plats du jour" [level=2] [ref=f2e93]
                    - paragraph [ref=f2e94]: Cuisinés aujourd’hui, tant qu’il en reste. Touchez un plat pour voir la carte du restaurant.
                  - list [ref=f2e95]:
                    - listitem [ref=f2e96]:
                      - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 81ef70, Dakar 4 500 F CFA" [ref=f2e97] [cursor=pointer]':
                        - /url: /restaurants/bae932e4-029f-4bfa-a545-272377d6c4f2/menu?plat=c52a67c6-bc2e-4ea8-ad5b-125f6181b4fe
                        - generic [aria-hidden] [ref=f2e99]: Aujourd’hui
                        - generic [ref=f2e100]:
                          - generic [ref=f2e101]: "Plat du jour :"
                          - generic [ref=f2e102]: Thiéboudienne du jour
                          - generic [ref=f2e103]: Chez Fatou 81ef70, Dakar
                          - generic [ref=f2e104]: 4 500 F CFA
                    - listitem [ref=f2e106]:
                      - 'link "Plat du jour : Yassa du jour 9AE9EC Le Jardin 9AE9EC, Dakar 3 500 F CFA Plus que 3 portions" [ref=f2e107] [cursor=pointer]':
                        - /url: /restaurants/6fc6fbce-6b19-4257-a7f7-b7a0f90958d0/menu?plat=a6d10abc-bcef-4ecc-833a-66e3153ab914
                        - generic [aria-hidden] [ref=f2e109]: Aujourd’hui
                        - generic [ref=f2e110]:
                          - generic [ref=f2e111]: "Plat du jour :"
                          - generic [ref=f2e112]: Yassa du jour 9AE9EC
                          - generic [ref=f2e113]: Le Jardin 9AE9EC, Dakar
                          - generic [ref=f2e114]:
                            - generic [ref=f2e115]: 3 500 F CFA
                            - generic [ref=f2e116]: Plus que 3 portions
                    - listitem [ref=f2e117]:
                      - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 0a7a88, Dakar 4 500 F CFA" [ref=f2e118] [cursor=pointer]':
                        - /url: /restaurants/123a67b5-13b8-4a11-b919-5a93918ca826/menu?plat=02d424d9-383d-45e0-b44e-a4c744cef3a3
                        - generic [aria-hidden] [ref=f2e121]: Aujourd’hui
                        - generic [ref=f2e122]:
                          - generic [ref=f2e123]: "Plat du jour :"
                          - generic [ref=f2e124]: Thiéboudienne du jour
                          - generic [ref=f2e125]: Chez Fatou 0a7a88, Dakar
                          - generic [ref=f2e126]: 4 500 F CFA
                - region [ref=f2e128]:
                  - heading "Les restaurants qui en servent aujourd’hui" [level=2] [ref=f2e129]
                  - list [ref=f2e130]:
                    - listitem [ref=f2e131]:
                      - link "Chez Fatou 81ef70, Dakar Thiéboudienne du jour" [ref=f2e132] [cursor=pointer]:
                        - /url: /restaurants/bae932e4-029f-4bfa-a545-272377d6c4f2/menu
                        - generic [ref=f2e133]:
                          - generic [ref=f2e134]:
                            - text: Chez Fatou 81ef70
                            - generic [ref=f2e135]: ", Dakar"
                          - generic [ref=f2e136]: Thiéboudienne du jour
                    - listitem [ref=f2e139]:
                      - link "Le Jardin 9AE9EC, Dakar Yassa du jour 9AE9EC" [ref=f2e140] [cursor=pointer]:
                        - /url: /restaurants/6fc6fbce-6b19-4257-a7f7-b7a0f90958d0/menu
                        - generic [ref=f2e141]:
                          - generic [ref=f2e142]:
                            - text: Le Jardin 9AE9EC
                            - generic [ref=f2e143]: ", Dakar"
                          - generic [ref=f2e144]: Yassa du jour 9AE9EC
                    - listitem [ref=f2e147]:
                      - link "Chez Fatou 0a7a88, Dakar Thiéboudienne du jour" [ref=f2e148] [cursor=pointer]:
                        - /url: /restaurants/123a67b5-13b8-4a11-b919-5a93918ca826/menu
                        - generic [ref=f2e149]:
                          - generic [ref=f2e150]:
                            - text: Chez Fatou 0a7a88
                            - generic [ref=f2e151]: ", Dakar"
                          - generic [ref=f2e152]: Thiéboudienne du jour
    - navigation "Navigation rapide":
      - generic [ref=f2e155]:
        - link "Accueil" [ref=f2e157] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f2e163] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f2e169] [cursor=pointer]:
          - /url: /tickets
        - link "Alertes" [ref=f2e174] [cursor=pointer]:
          - /url: /notifications
        - link "Gains" [ref=f2e180] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f2e187]:
    - heading "Pied de page" [level=2] [ref=f2e188]
    - generic [ref=f2e189]:
      - generic [ref=f2e190]:
        - paragraph [ref=f2e191]: Event Village
        - paragraph [ref=f2e192]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e193]:
        - paragraph [ref=f2e194]: Sortir
        - list [ref=f2e195]:
          - listitem [ref=f2e196]:
            - link "Explorer les événements" [ref=f2e197] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e198]:
            - link "Aujourd’hui" [ref=f2e199] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e200]:
            - link "Ce week-end" [ref=f2e201] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e202]:
            - link "Événements gratuits" [ref=f2e203] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e204]:
        - paragraph [ref=f2e205]: Services
        - list [ref=f2e206]:
          - listitem [ref=f2e207]:
            - link "Billetterie" [ref=f2e208] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e209]:
            - link "Salles de fête" [ref=f2e210] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e211]:
            - link "Restaurants et tables" [ref=f2e212] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e213]:
        - paragraph [ref=f2e214]: Mon compte
        - list [ref=f2e215]:
          - listitem [ref=f2e216]:
            - link "Mes billets" [ref=f2e217] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e218]:
            - link "Mes commandes" [ref=f2e219] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e220]:
            - link "Notifications" [ref=f2e221] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e222]:
            - link "Mon profil" [ref=f2e223] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e224]:
        - paragraph [ref=f2e225]: Professionnels
        - list [ref=f2e226]:
          - listitem [ref=f2e227]:
            - link "Vendre mes billets" [ref=f2e228] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e229]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e230] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e231]:
        - paragraph [ref=f2e232]: Event Village
        - list [ref=f2e233]:
          - listitem [ref=f2e234]:
            - link "Aide et contact" [ref=f2e235] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e236]:
            - link "Conditions générales" [ref=f2e237] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e238]:
            - link "Confidentialité" [ref=f2e239] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e240]:
            - link "Mentions légales" [ref=f2e241] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e242]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e243]
```

# Test source

```ts
  55  |     const { data: dish, error: dErr } = await service.from('products').insert({
  56  |         partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
  57  |     }).select('id').single();
  58  |     if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
  59  |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
  60  |     const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
  61  |     if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
  62  |     return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
  63  | }
  64  | 
  65  | async function settle(page: Page): Promise<void> {
  66  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  67  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  68  |     await page.waitForTimeout(350);
  69  | }
  70  | 
  71  | async function shot(page: Page, name: string, width: number): Promise<void> {
  72  |     fs.mkdirSync(SHOTS, { recursive: true });
  73  |     await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
  74  | }
  75  | 
  76  | /** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
  77  | async function waves(page: Page): Promise<string[]> {
  78  |     return page.evaluate(() => document.getAnimations()
  79  |         .filter((a) => (a as CSSAnimation).animationName === 'evDishWave')
  80  |         .map((a) => a.playState));
  81  | }
  82  | 
  83  | /** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs). */
  84  | async function homeWithPill(page: Page): Promise<void> {
  85  |     const t0 = Date.now();
  86  |     for (;;) {
  87  |         await page.goto('/', { waitUntil: 'load' });
  88  |         if (await page.locator('[data-ev-dish-pill]').count() > 0 && await page.getByText(new RegExp(STAMP)).count() > 0) return;
  89  |         if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille et plat absents de l’accueil après 3 min');
  90  |         await page.waitForTimeout(8_000);
  91  |     }
  92  | }
  93  | 
  94  | let seeded: Seeded | null = null;
  95  | let superadmin = '';
  96  | 
  97  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  98  | 
  99  | test('accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page }) => {
  100 |     test.setTimeout(600_000);
  101 |     superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  102 |     await openOrdersService(WHO, superadmin);
  103 |     await openTablesService(WHO, superadmin);
  104 |     try {
  105 |         seeded ??= await seed(superadmin);
  106 |         const data = seeded;
  107 | 
  108 |         // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, ondes en cours puis arrêtées
  109 |         await page.setViewportSize({ width: 390, height: 844 });
  110 |         await homeWithPill(page);
  111 |         const pill = page.locator('[data-ev-dish-pill]');
  112 |         const pillText = (await pill.innerText()).trim();
  113 |         expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
  114 |         const count = Number(pillText.split(' ')[0]);
  115 |         const cards = await page.locator('#accueil-plats > li').count();
  116 |         expect(cards).toBe(Math.min(count, 12));
  117 |         const door = page.getByRole('link', { name: `Restaurants, ${pillText} aujourd’hui` });
  118 |         await expect(door).toBeVisible();
  119 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
  120 |         // Projet e2e en « réduire les animations » (playwright.config.ts) : aucune onde
  121 |         expect(await waves(page), 'aucune onde en mouvement réduit').toEqual([]);
  122 |         // Animations permises : ondes à l'apparition, puis toutes arrêtées
  123 |         await page.emulateMedia({ reducedMotion: 'no-preference' });
  124 |         await page.goto('/', { waitUntil: 'domcontentloaded' });
  125 |         await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  126 |         expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
  127 |         await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
  128 |         expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
  129 |         await page.emulateMedia({ reducedMotion: 'reduce' });
  130 |         await settle(page);
  131 |         await shot(page, 'accueil-pastille', 390);
  132 | 
  133 |         // Rangée : carte du plat (photo, nom, restaurant, prix, « Plus que 3 portions »), mise en page à 390 et 1 440 px
  134 |         const card = page.getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) });
  135 |         for (const width of [390, 1440]) {
  136 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  137 |             await card.scrollIntoViewIfNeeded();
  138 |             await expect(card).toContainText(data.venueName);
  139 |             await expect(card).toContainText('Plus que 3 portions');
  140 |             await settle(page);
  141 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
  142 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
  143 |             await shot(page, 'accueil-plats', width);
  144 |         }
  145 | 
  146 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  147 |         await page.setViewportSize({ width: 390, height: 844 });
  148 |         await page.goto('/', { waitUntil: 'load' });
  149 |         await page.getByRole('link', { name: /^Restaurants, \d+ plats? du jour aujourd’hui$/ }).click();
  150 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  151 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  152 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  153 |         await settle(page);
  154 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
> 155 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
      |                                                                                       ^ Error: liste filtrée
  156 |         await shot(page, 'liste-plats', 390);
  157 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  158 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  159 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  160 | 
  161 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  162 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  163 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  164 |         const t0 = Date.now();
  165 |         for (;;) {
  166 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  167 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  168 |             await page.waitForTimeout(8_000);
  169 |         }
  170 |         await expect(match).toBeVisible();
  171 |         await expect(match).toContainText(data.pizzaName);
  172 |         await settle(page);
  173 |         await shot(page, 'explorer-plat', 390);
  174 |     } finally {
  175 |         await releaseTablesService(WHO, superadmin);
  176 |         await releaseOrdersService(WHO, superadmin);
  177 |     }
  178 | });
  179 | 
```