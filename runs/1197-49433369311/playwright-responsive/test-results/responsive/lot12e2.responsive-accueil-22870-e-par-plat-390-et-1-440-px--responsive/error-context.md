# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour », ondes finies, porte filtrée, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:103:5

# Error details

```
Error: accueil 390 px
390 px : défilement horizontal (largeur du document 487 px, fenêtre 390 px)
390 px : texte hors de l’écran : button.inline-flex.min-h-11 « Réserver une table » de 345 à 471 px (fenêtre 390 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "390 px : défilement horizontal (largeur du document 487 px, fenêtre 390 px)",
+   "390 px : texte hors de l’écran : button.inline-flex.min-h-11 « Réserver une table » de 345 à 471 px (fenêtre 390 px)",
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
          - 'button "Ville : Sénégal" [ref=f2e13] [cursor=pointer]':
            - generic [ref=f2e14]:
              - text: "Ville :"
              - generic [ref=f2e15]: Sénégal
            - generic [aria-hidden] [ref=f2e19]: Sénégal
          - 'button "Ville : Sénégal" [ref=f2e23] [cursor=pointer]':
            - generic [ref=f2e24]:
              - text: "Ville :"
              - generic [ref=f2e25]: Sénégal
            - generic [aria-hidden] [ref=f2e29]: Sénégal
        - generic [ref=f2e32]:
          - button "Rechercher" [ref=f2e33] [cursor=pointer]
          - button "Notifications" [ref=f2e38] [cursor=pointer]
          - link "Se connecter" [ref=f2e42] [cursor=pointer]:
            - /url: /login
      - main [ref=f2e46]:
        - generic [ref=f2e48]:
          - heading "Accueil" [level=1] [ref=f2e49]
          - navigation "Portes d’entrée" [ref=f2e50]:
            - list [ref=f2e51]:
              - listitem [ref=f2e52]:
                - link "Événements Concerts, festivals, soirées" [ref=f2e53] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=f2e54]:
                    - generic [ref=f2e55]: Événements
                    - generic [ref=f2e56]: Concerts, festivals, soirées
              - listitem [ref=f2e57]:
                - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f2e58] [cursor=pointer]:
                  - /url: /halls
                  - generic [ref=f2e59]:
                    - generic [ref=f2e60]: Salles de fête
                    - generic [ref=f2e61]: Mariages, baptêmes, anniversaires
              - listitem [ref=f2e62]:
                - link "Restaurants et tables, 3 plats du jour aujourd’hui" [ref=f2e63] [cursor=pointer]:
                  - /url: /tables?plats=1
                  - generic [aria-hidden]: 3 plats du jour
                  - generic [ref=f2e64]:
                    - generic [ref=f2e65]: Restaurants et tables
                    - generic [ref=f2e66]: Réservez votre table
          - region [ref=f2e67]:
            - heading "Catégories" [level=2] [ref=f2e68]
            - list [ref=f2e69]:
              - listitem [ref=f2e70]:
                - link "Concerts & Musique 24 sorties" [ref=f2e71] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - generic [ref=f2e72]:
                    - generic [ref=f2e73]: Concerts & Musique
                    - generic [ref=f2e74]: 24 sorties
              - listitem [ref=f2e75]:
                - link "Festivals 3 sorties" [ref=f2e76] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - generic [ref=f2e77]:
                    - generic [ref=f2e78]: Festivals
                    - generic [ref=f2e79]: 3 sorties
              - listitem [ref=f2e80]:
                - link "Gastronomie & Tables 1 sortie" [ref=f2e81] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - generic [ref=f2e82]:
                    - generic [ref=f2e83]: Gastronomie & Tables
                    - generic [ref=f2e84]: 1 sortie
              - listitem [ref=f2e85]:
                - link "Salles & Réceptions 2 sorties" [ref=f2e86] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - generic [ref=f2e87]:
                    - generic [ref=f2e88]: Salles & Réceptions
                    - generic [ref=f2e89]: 2 sorties
          - link "Tout explorer" [ref=f2e91] [cursor=pointer]:
            - /url: /explore
          - region [ref=f2e96]:
            - heading "Comment ça marche" [level=2] [ref=f2e97]
            - generic [ref=f2e98]:
              - radiogroup "Que voulez-vous faire ?" [ref=f2e99]:
                - radio "Acheter un billet" [checked] [ref=f2e100] [cursor=pointer]
                - radio "Réserver une salle" [ref=f2e101] [cursor=pointer]
                - radio "Réserver une table" [ref=f2e102] [cursor=pointer]
              - list [ref=f2e103]:
                - listitem [ref=f2e104]:
                  - paragraph [ref=f2e109]:
                    - generic [ref=f2e110]: "Étape 1 :"
                    - text: Choisissez votre événement et vos billets
                - listitem [ref=f2e111]:
                  - paragraph [ref=f2e115]:
                    - generic [ref=f2e116]: "Étape 2 :"
                    - text: Payez par Wave ou Orange Money
                - listitem [ref=f2e117]:
                  - paragraph [ref=f2e125]:
                    - generic [ref=f2e126]: "Étape 3 :"
                    - text: Présentez votre QR à l’entrée (dans Mes billets)
          - generic [ref=f2e127]:
            - region [ref=f2e128]:
              - generic [ref=f2e130]:
                - paragraph [ref=f2e131]: Organisateurs
                - heading "Vous organisez un événement ?" [level=2] [ref=f2e132]
                - paragraph [ref=f2e133]: Vendez vos billets avec Event Village.
                - list [ref=f2e134]:
                  - listitem [ref=f2e135]:
                    - generic [ref=f2e139]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=f2e140]:
                    - generic [ref=f2e144]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=f2e145]:
                    - generic [ref=f2e149]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=f2e151] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=f2e156]:
              - generic [ref=f2e163]:
                - heading "Parrainez vos amis" [level=2] [ref=f2e164]
                - paragraph [ref=f2e165]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=f2e166]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=f2e167]: 12 mois
                  - text: ", et"
                  - strong [ref=f2e168]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=f2e170] [cursor=pointer]:
                - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=f2e175]:
        - link "Accueil" [ref=f2e176] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f2e181] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f2e186] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=f2e190] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=f2e194] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f2e200]:
    - heading "Pied de page" [level=2] [ref=f2e201]
    - generic [ref=f2e202]:
      - generic [ref=f2e203]:
        - paragraph [ref=f2e204]: Event Village
        - paragraph [ref=f2e205]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e206]:
        - paragraph [ref=f2e207]: Sortir
        - list [ref=f2e208]:
          - listitem [ref=f2e209]:
            - link "Explorer les événements" [ref=f2e210] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e211]:
            - link "Aujourd’hui" [ref=f2e212] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e213]:
            - link "Ce week-end" [ref=f2e214] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e215]:
            - link "Événements gratuits" [ref=f2e216] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e217]:
        - paragraph [ref=f2e218]: Services
        - list [ref=f2e219]:
          - listitem [ref=f2e220]:
            - link "Billetterie" [ref=f2e221] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e222]:
            - link "Salles de fête" [ref=f2e223] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e224]:
            - link "Restaurants et tables" [ref=f2e225] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e226]:
        - paragraph [ref=f2e227]: Mon compte
        - list [ref=f2e228]:
          - listitem [ref=f2e229]:
            - link "Mes billets" [ref=f2e230] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e231]:
            - link "Mes commandes" [ref=f2e232] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e233]:
            - link "Notifications" [ref=f2e234] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e235]:
            - link "Mon profil" [ref=f2e236] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e237]:
        - paragraph [ref=f2e238]: Professionnels
        - list [ref=f2e239]:
          - listitem [ref=f2e240]:
            - link "Vendre mes billets" [ref=f2e241] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e242]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e243] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e244]:
        - paragraph [ref=f2e245]: Event Village
        - list [ref=f2e246]:
          - listitem [ref=f2e247]:
            - link "Aide et contact" [ref=f2e248] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e249]:
            - link "Conditions générales" [ref=f2e250] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e251]:
            - link "Confidentialité" [ref=f2e252] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e253]:
            - link "Mentions légales" [ref=f2e254] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e255]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e256]
```

# Test source

```ts
  44  |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Rue Carnot', photos: [photo],
  45  |         latitude: 14.6680, longitude: -17.4330,
  46  |     }).select('id').single();
  47  |     if (vErr || !venue) throw new Error(`[l12e2] établissement : ${vErr?.message}`);
  48  |     const venueId = String(venue.id);
  49  |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  50  |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  51  |     await rpcOk('order_venue_settings_set', {
  52  |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['RETRAIT', 'SUR_PLACE'],
  53  |         deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20,
  54  |     });
  55  |     const dishName = `Yassa du jour ${STAMP}`;
  56  |     const pizzaName = `Pizza Margherita ${STAMP}`;
  57  |     const { data: dish, error: dErr } = await service.from('products').insert({
  58  |         partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
  59  |     }).select('id').single();
  60  |     if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
  61  |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
  62  |     const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
  63  |     if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
  64  |     return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
  65  | }
  66  | 
  67  | async function settle(page: Page): Promise<void> {
  68  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  69  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  70  |     await page.waitForTimeout(350);
  71  | }
  72  | 
  73  | async function shot(page: Page, name: string, width: number): Promise<void> {
  74  |     fs.mkdirSync(SHOTS, { recursive: true });
  75  |     await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
  76  | }
  77  | 
  78  | /** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
  79  | async function waves(page: Page): Promise<string[]> {
  80  |     return page.evaluate(() => document.getAnimations()
  81  |         .filter((a) => (a as CSSAnimation).animationName === 'evDishWave')
  82  |         .map((a) => a.playState));
  83  | }
  84  | 
  85  | /** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs).
  86  |  *  Lot design 2c : le nom du plat semé n'est plus sur l'accueil (rangée retirée) — la présence du plat semé est
  87  |  *  prouvée à l'étape 2 (liste filtrée par la porte, plat nommé et touchable). */
  88  | async function homeWithPill(page: Page): Promise<void> {
  89  |     const t0 = Date.now();
  90  |     for (;;) {
  91  |         await page.goto('/', { waitUntil: 'load' });
  92  |         if (await page.locator('[data-ev-dish-pill]').count() > 0) return;
  93  |         if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille absente de l’accueil après 3 min');
  94  |         await page.waitForTimeout(8_000);
  95  |     }
  96  | }
  97  | 
  98  | let seeded: Seeded | null = null;
  99  | let superadmin = '';
  100 | 
  101 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  102 | 
  103 | test('accueil · pastille « plats du jour », ondes finies, porte filtrée, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page }) => {
  104 |     test.setTimeout(600_000);
  105 |     superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  106 |     await openOrdersService(WHO, superadmin);
  107 |     await openTablesService(WHO, superadmin);
  108 |     try {
  109 |         seeded ??= await seed(superadmin);
  110 |         const data = seeded;
  111 | 
  112 |         // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, ondes en cours puis arrêtées
  113 |         await page.setViewportSize({ width: 390, height: 844 });
  114 |         await homeWithPill(page);
  115 |         const pill = page.locator('[data-ev-dish-pill]');
  116 |         const pillText = (await pill.innerText()).trim();
  117 |         expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
  118 |         expect(Number(pillText.split(' ')[0])).toBeGreaterThan(0);
  119 |         // Lot design 2c : la porte s'appelle « Restaurants et tables » (ancienne attente « Restaurants, … », signalée au rapport)
  120 |         const door = page.getByRole('link', { name: `Restaurants et tables, ${pillText} aujourd’hui` });
  121 |         await expect(door).toBeVisible();
  122 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
  123 |         // Projet e2e en « réduire les animations » (playwright.config.ts) : aucune onde
  124 |         expect(await waves(page), 'aucune onde en mouvement réduit').toEqual([]);
  125 |         // Animations permises : ondes à l'apparition, puis toutes arrêtées
  126 |         await page.emulateMedia({ reducedMotion: 'no-preference' });
  127 |         await page.goto('/', { waitUntil: 'domcontentloaded' });
  128 |         await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  129 |         expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
  130 |         await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
  131 |         expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
  132 |         await page.emulateMedia({ reducedMotion: 'reduce' });
  133 |         await settle(page);
  134 |         await shot(page, 'accueil-pastille', 390);
  135 | 
  136 |         // Lot design 2c (nouvelle direction) : plus de rangée « Plats du jour » sur l'accueil — la mise en page de
  137 |         // l'accueil avec la pastille est contrôlée à 390 et 1 440 px (capture « accueil-pastille » aux deux largeurs).
  138 |         for (const width of [390, 1440]) {
  139 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  140 |             await page.goto('/', { waitUntil: 'load' });
  141 |             await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  142 |             await settle(page);
  143 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
> 144 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                 ^ Error: accueil 390 px
  145 |             if (width !== 390) await shot(page, 'accueil-pastille', width);
  146 |         }
  147 | 
  148 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  149 |         await page.setViewportSize({ width: 390, height: 844 });
  150 |         await page.goto('/', { waitUntil: 'load' });
  151 |         await page.getByRole('link', { name: /^Restaurants et tables, \d+ plats? du jour aujourd’hui$/ }).click();
  152 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  153 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  154 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  155 |         await settle(page);
  156 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
  157 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
  158 |         await shot(page, 'liste-plats', 390);
  159 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  160 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  161 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  162 | 
  163 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  164 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  165 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  166 |         const t0 = Date.now();
  167 |         for (;;) {
  168 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  169 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  170 |             await page.waitForTimeout(8_000);
  171 |         }
  172 |         await expect(match).toBeVisible();
  173 |         await expect(match).toContainText(data.pizzaName);
  174 |         await settle(page);
  175 |         await shot(page, 'explorer-plat', 390);
  176 |     } finally {
  177 |         await releaseTablesService(WHO, superadmin);
  178 |         await releaseOrdersService(WHO, superadmin);
  179 |     }
  180 | });
  181 | 
```