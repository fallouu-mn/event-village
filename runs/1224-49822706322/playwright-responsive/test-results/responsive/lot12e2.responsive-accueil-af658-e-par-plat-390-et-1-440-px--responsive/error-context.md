# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour » immobile, porte filtrée, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:100:5

# Error details

```
Error: accueil 390 px
390 px : 1 cible(s) < 44 px : a « Aide » 30×44

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - banner [ref=f2e4]:
        - generic [ref=f2e5]:
          - generic [ref=f2e6]:
            - button "Ouvrir le menu" [ref=f2e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
              - generic [ref=f2e16]: Event Village
          - generic [ref=f2e19]:
            - button "Ouvrir la recherche" [ref=f2e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=f2e25] [cursor=pointer]':
              - generic [ref=f2e26]: "Mode d'affichage :"
              - generic [ref=f2e27]: passer en mode sombre
            - button "Notifications" [ref=f2e34] [cursor=pointer]
            - link "Se connecter" [ref=f2e38] [cursor=pointer]:
              - /url: /login
      - main [ref=f2e43]:
        - generic [ref=f2e44]:
          - heading "Accueil" [level=1] [ref=f2e45]
          - generic [ref=f2e46]:
            - region [ref=f2e47]:
              - generic [ref=f2e48]:
                - heading "Trouvez votre prochaine sortie." [level=2] [ref=f2e49]
                - link "Explorer les sorties" [ref=f2e50] [cursor=pointer]:
                  - /url: /explore
                - link "Mettez votre événement à la une" [ref=f2e53] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=f2e54]:
              - heading "Catégories" [level=2] [ref=f2e55]
              - list [ref=f2e56]:
                - listitem [ref=f2e57]:
                  - link "Musique 21 événements" [ref=f2e58] [cursor=pointer]:
                    - /url: /explore?categorie=CONCERT
                    - generic [ref=f2e70]:
                      - generic [ref=f2e71]: Musique
                      - generic [ref=f2e72]: 21 événements
                - listitem [ref=f2e73]:
                  - link "Festivals 3 événements" [ref=f2e74] [cursor=pointer]:
                    - /url: /explore?categorie=FESTIVAL
                    - generic [ref=f2e82]:
                      - generic [ref=f2e83]: Festivals
                      - generic [ref=f2e84]: 3 événements
                - listitem [ref=f2e85]:
                  - link "Gastronomie 1 événement" [ref=f2e86] [cursor=pointer]:
                    - /url: /explore?categorie=FOOD
                    - generic [ref=f2e96]:
                      - generic [ref=f2e97]: Gastronomie
                      - generic [ref=f2e98]: 1 événement
                - listitem [ref=f2e99]:
                  - link "Réceptions 2 événements" [ref=f2e100] [cursor=pointer]:
                    - /url: /explore?categorie=SALLE
                    - generic [ref=f2e116]:
                      - generic [ref=f2e117]: Réceptions
                      - generic [ref=f2e118]: 2 événements
            - generic [ref=f2e119]:
              - link "Explorer sur la carte" [ref=f2e120] [cursor=pointer]:
                - /url: /explore?vue=carte
                - generic [aria-hidden] [ref=f2e126]: 5 000 F
                - generic [aria-hidden] [ref=f2e127]: Gratuit
                - generic [aria-hidden] [ref=f2e128]: 3 000 F
              - link "Tout explorer" [ref=f2e132] [cursor=pointer]:
                - /url: /explore
            - region [ref=f2e136]:
              - generic [ref=f2e137]:
                - heading "Cette semaine" [level=2] [ref=f2e138]
                - link "Voir tout dans Explorer" [ref=f2e139] [cursor=pointer]:
                  - /url: /explore?quand=semaine
              - list [ref=f2e140]:
                - listitem [ref=f2e141]:
                  - article [ref=f2e142]:
                    - link "Aujourd’hui Soirée en cours ea6ef567 mer. 16 déc. · Esplanade de test" [ref=f2e143] [cursor=pointer]:
                      - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                      - generic [ref=f2e144]:
                        - generic [ref=f2e145]: Aujourd’hui
                        - generic [aria-hidden] [ref=f2e147]: Réserver
                      - generic [ref=f2e148]: Soirée en cours ea6ef567
                      - generic [ref=f2e149]: mer. 16 déc. · Esplanade de test
                - listitem [ref=f2e150]:
                  - article [ref=f2e151]:
                    - link "Aujourd’hui Soirée en cours b8751ee6 mer. 16 déc. · Esplanade de test" [ref=f2e152] [cursor=pointer]:
                      - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                      - generic [ref=f2e153]:
                        - generic [ref=f2e154]: Aujourd’hui
                        - generic [aria-hidden] [ref=f2e156]: Réserver
                      - generic [ref=f2e157]: Soirée en cours b8751ee6
                      - generic [ref=f2e158]: mer. 16 déc. · Esplanade de test
                - listitem [ref=f2e159]:
                  - article [ref=f2e160]:
                    - link "Aujourd’hui Soirée en cours 7093cd43 mer. 16 déc. · Esplanade de test" [ref=f2e161] [cursor=pointer]:
                      - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                      - generic [ref=f2e162]:
                        - generic [ref=f2e163]: Aujourd’hui
                        - generic [aria-hidden] [ref=f2e165]: Réserver
                      - generic [ref=f2e166]: Soirée en cours 7093cd43
                      - generic [ref=f2e167]: mer. 16 déc. · Esplanade de test
                - listitem [ref=f2e168]:
                  - article [ref=f2e169]:
                    - link "Aujourd’hui Nuit du Sabar — édition d’automne mer. 16 déc. · Esplanade de la Corniche Ouest" [ref=f2e170] [cursor=pointer]:
                      - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                      - generic [ref=f2e171]:
                        - generic [ref=f2e173]: Aujourd’hui
                        - generic [aria-hidden] [ref=f2e175]: Réserver
                      - generic [ref=f2e176]: Nuit du Sabar — édition d’automne
                      - generic [ref=f2e177]: mer. 16 déc. · Esplanade de la Corniche Ouest
                - listitem [ref=f2e178]:
                  - article [ref=f2e179]:
                    - link "Aujourd’hui Nuit des tables 2bd082 mer. 16 déc. · Terrasse de la Corniche" [ref=f2e180] [cursor=pointer]:
                      - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                      - generic [ref=f2e181]:
                        - generic [ref=f2e182]: Aujourd’hui
                        - generic [aria-hidden] [ref=f2e184]: Réserver
                      - generic [ref=f2e185]: Nuit des tables 2bd082
                      - generic [ref=f2e186]: mer. 16 déc. · Terrasse de la Corniche
                - listitem [ref=f2e187]:
                  - article [ref=f2e188]:
                    - link "Demain Concert des Lumières de Gorée jeu. 17 déc. · Place du Gouvernement" [ref=f2e189] [cursor=pointer]:
                      - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                      - generic [ref=f2e190]:
                        - generic [ref=f2e192]: Demain
                        - generic [aria-hidden] [ref=f2e194]: Réserver
                      - generic [ref=f2e195]: Concert des Lumières de Gorée
                      - generic [ref=f2e196]: jeu. 17 déc. · Place du Gouvernement
            - region [ref=f2e197]:
              - heading "Réserver" [level=2] [ref=f2e198]
              - list [ref=f2e199]:
                - listitem [ref=f2e200]:
                  - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f2e201] [cursor=pointer]:
                    - /url: /halls
                    - generic [ref=f2e202]:
                      - generic [ref=f2e203]: Salles de fête
                      - generic [ref=f2e204]: Mariages, baptêmes, anniversaires
                - listitem [ref=f2e205]:
                  - link "Restaurants et tables, 3 plats du jour aujourd’hui" [ref=f2e206] [cursor=pointer]:
                    - /url: /tables?plats=1
                    - generic [ref=f2e207]:
                      - generic [ref=f2e208]: Restaurants et tables
                      - generic [ref=f2e209]: Réservez votre table ce soir
                    - generic [aria-hidden] [ref=f2e210]: 3 plats du jour
            - generic [ref=f2e211]:
              - region [ref=f2e212]:
                - generic [ref=f2e217]:
                  - heading "Vous organisez ?" [level=2] [ref=f2e218]
                  - generic [ref=f2e219]: Vendez vos billets ici
                - link "Commencer" [ref=f2e220] [cursor=pointer]:
                  - /url: /partner/register
              - region [ref=f2e221]:
                - generic [ref=f2e227]:
                  - heading "Parrainez vos amis" [level=2] [ref=f2e228]
                  - generic [ref=f2e229]: Gagnez sur leurs achats
                - link "Partager" [ref=f2e230] [cursor=pointer]:
                  - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=f2e231]:
        - link "Accueil" [ref=f2e232] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f2e237] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f2e242] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=f2e246] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=f2e250] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f2e256]:
    - heading "Pied de page" [level=2] [ref=f2e257]
    - navigation "Aide" [ref=f2e259]:
      - list [ref=f2e260]:
        - listitem [ref=f2e261]:
          - link "Aide" [ref=f2e262] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=f2e264]:
          - link "Conditions" [ref=f2e265] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=f2e266]:
          - link "Confidentialité" [ref=f2e267] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=f2e268]:
          - link "Mentions légales" [ref=f2e269] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=f2e270]:
      - generic [ref=f2e271]: © Event Village 2026
  - alert [ref=f2e272]
```

# Test source

```ts
  38  |     if (fErr || !fiche) throw new Error(`[l12e2] fiche de organisateur3 : ${fErr?.message ?? 'absente'}`);
  39  |     const partnerId = String(fiche.id);
  40  |     const photo = await partnerPosterOf(owner.userId);
  41  |     const venueName = `Le Jardin ${STAMP}`;
  42  |     const { data: venue, error: vErr } = await service.from('venues').insert({
  43  |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Rue Carnot', photos: [photo],
  44  |         latitude: 14.6680, longitude: -17.4330,
  45  |     }).select('id').single();
  46  |     if (vErr || !venue) throw new Error(`[l12e2] établissement : ${vErr?.message}`);
  47  |     const venueId = String(venue.id);
  48  |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  49  |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  50  |     await rpcOk('order_venue_settings_set', {
  51  |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['RETRAIT', 'SUR_PLACE'],
  52  |         deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20,
  53  |     });
  54  |     const dishName = `Yassa du jour ${STAMP}`;
  55  |     const pizzaName = `Pizza Margherita ${STAMP}`;
  56  |     const { data: dish, error: dErr } = await service.from('products').insert({
  57  |         partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
  58  |     }).select('id').single();
  59  |     if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
  60  |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
  61  |     const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
  62  |     if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
  63  |     return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
  64  | }
  65  | 
  66  | async function settle(page: Page): Promise<void> {
  67  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  68  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  69  |     await page.waitForTimeout(350);
  70  | }
  71  | 
  72  | async function shot(page: Page, name: string, width: number): Promise<void> {
  73  |     fs.mkdirSync(SHOTS, { recursive: true });
  74  |     await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
  75  | }
  76  | 
  77  | /** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
  78  | async function waves(page: Page): Promise<string[]> {
  79  |     return page.locator('[data-ev-dish-pill]').evaluate((el) => el.getAnimations({ subtree: true }).map((a) => (a as CSSAnimation).animationName ?? a.playState));
  80  | }
  81  | 
  82  | /** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs).
  83  |  *  Lot design 2c : le nom du plat semé n'est plus sur l'accueil (rangée retirée) — la présence du plat semé est
  84  |  *  prouvée à l'étape 2 (liste filtrée par la porte, plat nommé et touchable). */
  85  | async function homeWithPill(page: Page): Promise<void> {
  86  |     const t0 = Date.now();
  87  |     for (;;) {
  88  |         await page.goto('/', { waitUntil: 'load' });
  89  |         if (await page.locator('[data-ev-dish-pill]').count() > 0) return;
  90  |         if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille absente de l’accueil après 3 min');
  91  |         await page.waitForTimeout(8_000);
  92  |     }
  93  | }
  94  | 
  95  | let seeded: Seeded | null = null;
  96  | let superadmin = '';
  97  | 
  98  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  99  | 
  100 | test('accueil · pastille « plats du jour » immobile, porte filtrée, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page }) => {
  101 |     test.setTimeout(600_000);
  102 |     superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  103 |     await openOrdersService(WHO, superadmin);
  104 |     await openTablesService(WHO, superadmin);
  105 |     try {
  106 |         seeded ??= await seed(superadmin);
  107 |         const data = seeded;
  108 | 
  109 |         // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, aucune animation
  110 |         await page.setViewportSize({ width: 390, height: 844 });
  111 |         await homeWithPill(page);
  112 |         const pill = page.locator('[data-ev-dish-pill]');
  113 |         const pillText = (await pill.innerText()).trim();
  114 |         expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
  115 |         expect(Number(pillText.split(' ')[0])).toBeGreaterThan(0);
  116 |         // Lot design 2c : la porte s'appelle « Restaurants et tables » (ancienne attente « Restaurants, … », signalée au rapport)
  117 |         const door = page.getByRole('link', { name: `Restaurants et tables, ${pillText} aujourd’hui` });
  118 |         await expect(door).toBeVisible();
  119 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
  120 |         // Accueil v3 (maquette) : pastille immobile, en mouvement réduit comme animations permises (avant : trois ondes)
  121 |         expect(await waves(page), 'aucune animation en mouvement réduit').toEqual([]);
  122 |         await page.emulateMedia({ reducedMotion: 'no-preference' });
  123 |         await page.goto('/', { waitUntil: 'domcontentloaded' });
  124 |         await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  125 |         expect(await waves(page), 'aucune animation à l’apparition').toEqual([]);
  126 |         await page.emulateMedia({ reducedMotion: 'reduce' });
  127 |         await settle(page);
  128 |         await shot(page, 'accueil-pastille', 390);
  129 | 
  130 |         // Lot design 2c (nouvelle direction) : plus de rangée « Plats du jour » sur l'accueil — la mise en page de
  131 |         // l'accueil avec la pastille est contrôlée à 390 et 1 440 px (capture « accueil-pastille » aux deux largeurs).
  132 |         for (const width of [390, 1440]) {
  133 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  134 |             await page.goto('/', { waitUntil: 'load' });
  135 |             await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  136 |             await settle(page);
  137 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
> 138 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                 ^ Error: accueil 390 px
  139 |             if (width !== 390) await shot(page, 'accueil-pastille', width);
  140 |         }
  141 | 
  142 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  143 |         await page.setViewportSize({ width: 390, height: 844 });
  144 |         await page.goto('/', { waitUntil: 'load' });
  145 |         await page.getByRole('link', { name: /^Restaurants et tables, \d+ plats? du jour aujourd’hui$/ }).click();
  146 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  147 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  148 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  149 |         await settle(page);
  150 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
  151 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
  152 |         await shot(page, 'liste-plats', 390);
  153 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  154 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  155 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  156 | 
  157 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  158 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  159 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  160 |         const t0 = Date.now();
  161 |         for (;;) {
  162 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  163 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  164 |             await page.waitForTimeout(8_000);
  165 |         }
  166 |         await expect(match).toBeVisible();
  167 |         await expect(match).toContainText(data.pizzaName);
  168 |         await settle(page);
  169 |         await shot(page, 'explorer-plat', 390);
  170 |     } finally {
  171 |         await releaseTablesService(WHO, superadmin);
  172 |         await releaseOrdersService(WHO, superadmin);
  173 |     }
  174 | });
  175 | 
```