# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · sombre · client >> point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier
- Location: e2e/pouce-client.responsive.spec.ts:276:13

# Error details

```
Error: le champ modifié reste au-dessus du bouton

expect(received).toBeLessThanOrEqual(expected)

Expected: <= 776
Received:    830
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
            - /url: /
            - generic [ref=e18]: Event Village
        - generic [ref=e21]:
          - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e27] [cursor=pointer]':
            - generic [ref=e28]: "Mode d'affichage :"
            - generic [ref=e29]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e36] [cursor=pointer]:
            - generic [aria-hidden] [ref=e40]: "13"
          - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e42]: FM
    - main [ref=e44]:
      - generic [ref=e46]:
        - generic [ref=e49]:
          - heading "Mon profil" [level=1] [ref=e50]
          - paragraph [ref=e51]: Vos coordonnées, vos préférences et la sécurité de votre compte.
        - region [ref=e52]:
          - generic [ref=e53]:
            - generic [aria-hidden] [ref=e54]: FM
            - button "Choisir une photo" [ref=e56] [cursor=pointer]
            - paragraph [ref=e63]: JPEG, PNG ou WebP, 2 Mo au plus.
          - generic [ref=e64]:
            - heading "Fatou Mbaye" [level=2] [ref=e65]
            - generic [ref=e66]:
              - generic [ref=e67]:
                - term [ref=e68]:
                  - generic [ref=e71]: Téléphone
                - definition [ref=e72]: +221 70 000 01 05
              - generic [ref=e73]:
                - term [ref=e74]:
                  - generic [ref=e78]: Email
                - definition [ref=e79]: fatou.mbaye@demo.eventvillage.local
              - generic [ref=e80]:
                - term [ref=e81]:
                  - generic [ref=e85]: "Rôle :"
                - definition [ref=e86]: Client
              - generic [ref=e87]:
                - term [ref=e88]:
                  - generic [ref=e92]: Statut du compte
                - definition [ref=e93]: Compte actif
        - region [ref=e94]:
          - heading "Votre année 2026" [level=2] [ref=e95]
          - generic [ref=e96]:
            - generic [ref=e97]:
              - term [ref=e98]: Ce mois-ci
              - definition [ref=e99]: 40 425 F CFA
              - definition [ref=e100]: dépensés
            - generic [ref=e101]:
              - term [ref=e102]: Cette année
              - definition [ref=e103]: 40 425 F CFA
              - definition [ref=e104]: dépensés
            - generic [ref=e105]:
              - term [ref=e106]: Sorties cette année
              - definition [ref=e107]: 2 sorties
        - region [ref=e108]:
          - heading "Mes informations" [level=2] [ref=e109]
          - generic [ref=e110]:
            - generic [ref=e111]:
              - generic [ref=e112]:
                - generic [ref=e113]: Prénom
                - textbox "Prénom" [active] [ref=e115]: Fatou Essai
              - generic [ref=e116]:
                - generic [ref=e117]: Nom
                - textbox "Nom" [ref=e119]: Mbaye
            - generic [ref=e120]:
              - generic [ref=e121]: Adresse email
              - textbox "Adresse email" [ref=e123]: fatou.mbaye.pro@demo.eventvillage.local
              - paragraph [ref=e124]: "Recommandé : recevez vos billets et confirmations par email"
            - status [ref=e125]:
              - generic [ref=e131]:
                - paragraph [ref=e132]: Adresse email non vérifiée
                - generic [ref=e133]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
              - button "Recevoir le lien de vérification" [ref=e135] [cursor=pointer]
            - generic [ref=e143]:
              - button "Enregistrer le profil" [ref=e144] [cursor=pointer]
              - button "Annuler" [ref=e152] [cursor=pointer]
          - generic [ref=e154]:
            - generic [ref=e155]:
              - paragraph [ref=e156]: Numéro de téléphone
              - paragraph [ref=e157]: Un code envoyé au nouveau numéro confirme le changement.
            - button "Changer de numéro" [ref=e158] [cursor=pointer]
          - generic [ref=e160]:
            - generic [ref=e161]:
              - paragraph [ref=e162]: Mot de passe
              - paragraph [ref=e163]: Les autres appareils seront déconnectés.
            - button "Changer de mot de passe" [ref=e164] [cursor=pointer]
        - region [ref=e166]:
          - heading "Mon activité" [level=2] [ref=e167]
          - list [ref=e168]:
            - listitem [ref=e169]:
              - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=e170] [cursor=pointer]:
                - /url: /tickets
                - generic [ref=e175]:
                  - generic [ref=e176]: Mes billets
                  - generic [ref=e177]: Vos billets, leur QR code et vos transferts
            - listitem [ref=e180]:
              - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=e181] [cursor=pointer]:
                - /url: /profile/favoris
                - generic [ref=e186]:
                  - generic [ref=e187]: Mes favoris
                  - generic [ref=e188]: Les événements que vous avez gardés avec le cœur
            - listitem [ref=e191]:
              - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=e192] [cursor=pointer]:
                - /url: /profile/payments
                - generic [ref=e197]:
                  - generic [ref=e198]: Mes paiements
                  - generic [ref=e199]: L’historique de vos paiements et de vos remboursements
            - listitem [ref=e202]:
              - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=e203] [cursor=pointer]:
                - /url: /wallet
                - generic [ref=e209]:
                  - generic [ref=e210]: Portefeuille de parrainage
                  - generic [ref=e211]: Vos gains de parrainage et vos demandes de retrait
        - region [ref=e214]:
          - heading "Préférences" [level=2] [ref=e215]
          - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=e216] [cursor=pointer]:
            - /url: /profile/notifications
            - generic [ref=e222]:
              - generic [ref=e223]: Préférences de notification
              - generic [ref=e224]: Rappels, changements d’événement, SMS et notifications sur cet appareil
          - generic [ref=e227]:
            - heading "Affichage" [level=3] [ref=e228]
            - group "Affichage" [ref=e229]:
              - button "Clair" [ref=e230] [cursor=pointer]
              - button "Sombre" [pressed] [ref=e238] [cursor=pointer]
              - button "Système" [ref=e242] [cursor=pointer]
        - region [ref=e246]:
          - generic [ref=e252]:
            - heading "Sécurité" [level=2] [ref=e253]
            - paragraph [ref=e254]: « Se déconnecter » ferme seulement cet appareil.
          - button "Se déconnecter" [ref=e255] [cursor=pointer]
          - button "Déconnecter tous mes appareils" [ref=e262] [cursor=pointer]
          - button "Supprimer mon compte" [ref=e269] [cursor=pointer]
  - contentinfo [ref=e277]:
    - heading "Pied de page" [level=2] [ref=e278]
    - navigation "Aide" [ref=e280]:
      - list [ref=e281]:
        - listitem [ref=e282]:
          - link "Aide" [ref=e283] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e285]:
          - link "Conditions" [ref=e286] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e287]:
          - link "Confidentialité" [ref=e288] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e289]:
          - link "Mentions légales" [ref=e290] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e291]:
      - generic [ref=e292]: © Event Village 2026
  - alert [ref=e293]
```

# Test source

```ts
  192 |                 await expect(page.getByRole('heading', { level: 3, name: ids.tables.restaurant.name, exact: true })).toBeVisible({ timeout: 30_000 });
  193 |                 await shot(page, 'tables', size.width, theme.key);
  194 |                 // La puce du moment ouvre la même feuille, sur le jour
  195 |                 await page.getByRole('button', { name: /^aujourd’hui · \d+ personnes?$/i }).click();
  196 |                 sheet = page.getByRole('dialog', { name: 'Filtres' });
  197 |                 await expect(sheet).toBeVisible();
  198 |                 await sheet.getByLabel(/^personnes/i).fill('4');
  199 |                 await noBlocking(page, size.width, 'tables, filtres ouverts');
  200 |                 await shot(page, 'tables-filtres', size.width, theme.key);
  201 |                 await sheet.getByRole('button', { name: /^voir les résultats$/i }).click();
  202 |                 await expect(page.getByRole('button', { name: /· 4 personnes$/i })).toBeVisible({ timeout: 30_000 });
  203 |                 await expect(page.getByRole('button', { name: /^filtres\s*1 actif$/i })).toBeVisible();
  204 |             }
  205 |         });
  206 | 
  207 |         test('point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton', async ({ page, servicesLock }) => {
  208 |             test.setTimeout(300_000);
  209 |             await servicesLock.enter('services');
  210 |             await keepHomeOutOfServicesWindow(page);
  211 |             const ids = readDemoIds();
  212 |             const pending = ids.tables.reservations.attentePaiement;
  213 |             for (const size of SIZES) {
  214 |                 await page.setViewportSize(size);
  215 | 
  216 |                 // Table : le bouton mène à l'heure tant qu'elle manque, puis réserve
  217 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&guests=4`);
  218 |                 const tableBar = page.getByRole('region', { name: 'Réservation de la table' });
  219 |                 await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible({ timeout: 30_000 });
  220 |                 if (size === PHONE) {
  221 |                     await expectBar(page, tableBar, 'réserver une table, sans heure');
  222 |                     await tableBar.getByRole('button', { name: /^choisir l’heure$/i }).click();
  223 |                     await expect(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })).toBeInViewport();
  224 |                 }
  225 |                 await page.goto(`/tables/${ids.tables.restaurant.id}?date=${pending.date}&time=20%3A00&guests=4`);
  226 |                 await expect(page.getByText(/^total à payer$/i).first()).toBeVisible({ timeout: 30_000 });
  227 |                 if (size === PHONE) {
  228 |                     await expectBar(page, tableBar, 'réserver une table');
  229 |                     await expect(tableBar.getByRole('button', { name: /^réserver et payer$/i })).toBeEnabled({ timeout: 30_000 });
  230 |                     await expect(tableBar).toContainText(/\d\s?F\sCFA/);
  231 |                 } else {
  232 |                     await expect(tableBar).toBeHidden();
  233 |                     await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer l’acompte$/i })).toBeVisible();
  234 |                 }
  235 |                 await noBlocking(page, size.width, 'réserver une table');
  236 |                 await shot(page, 'reserver-table', size.width, theme.key);
  237 | 
  238 |                 // Salle
  239 |                 await page.goto(`/halls/${ids.halls.validee.id}`);
  240 |                 const hallBar = page.getByRole('region', { name: 'Réservation de la salle' });
  241 |                 await expect(page.getByRole('heading', { level: 1, name: ids.halls.validee.name })).toBeVisible({ timeout: 30_000 });
  242 |                 if (size === PHONE) {
  243 |                     await expectBar(page, hallBar, 'réserver une salle');
  244 |                     await expect(hallBar).toContainText(/F\sCFA par (jour|heure)/);
  245 |                     await hallBar.getByRole('button', { name: /^choisir une date$/i }).click();
  246 |                     await expect(page.locator('#reserver-date')).toBeInViewport();
  247 |                 } else {
  248 |                     await expect(hallBar).toBeHidden();
  249 |                     await expect(page.locator('#reserver').getByRole('button', { name: /^réserver et payer/i })).toBeVisible();
  250 |                 }
  251 |                 await noBlocking(page, size.width, 'réserver une salle');
  252 |                 await shot(page, 'reserver-salle', size.width, theme.key);
  253 | 
  254 |                 // Ce qui reste à payer : réservation de salle, réservation de table
  255 |                 for (const [what, url] of [['salle', `/halls/reservations/${ids.halls.reservation.id}`], ['table', `/tables/reservations/${pending.id}`]] as const) {
  256 |                     await page.goto(url);
  257 |                     const pay = page.getByRole('region', { name: /^paiement de/i });
  258 |                     const button = page.getByRole('button', { name: /^payer/i }).filter({ visible: true });
  259 |                     await expect(button.first()).toBeVisible({ timeout: 30_000 });
  260 |                     if (size === PHONE) {
  261 |                         const main = pay.getByRole('button');
  262 |                         await expect(main, `${what} : un bouton dans la barre`).toHaveCount(1);
  263 |                         const label = (await main.innerText()).trim();
  264 |                         await expect(button.filter({ hasText: label }), `${what} : « ${label} » une seule fois à l'écran`).toHaveCount(1);
  265 |                         await expectBar(page, pay, `payer, réservation de ${what}`);
  266 |                         await expect(pay).toContainText(/\d\s?F\sCFA/);
  267 |                     } else {
  268 |                         await expect(pay).toBeHidden();
  269 |                     }
  270 |                     await noBlocking(page, size.width, `payer, réservation de ${what}`);
  271 |                     await shot(page, `payer-${what}`, size.width, theme.key);
  272 |                 }
  273 |             }
  274 |         });
  275 | 
  276 |         test('point 5 — profil : barre dès qu’il y a quelque chose à enregistrer, au-dessus du clavier', async ({ page, servicesLock }) => {
  277 |             test.setTimeout(120_000);
  278 |             await servicesLock.enter('autres');
  279 |             for (const size of SIZES) {
  280 |                 await page.setViewportSize(size);
  281 |                 await page.goto('/profile');
  282 |                 const save = page.getByRole('button', { name: /^enregistrer le profil$/i });
  283 |                 const nav = page.getByRole('navigation', { name: 'Navigation rapide' });
  284 |                 const first = page.getByLabel(/^prénom/i);
  285 |                 await expect(save).toBeVisible({ timeout: 30_000 });
  286 |                 if (size === PHONE) await expect(nav, 'rien à enregistrer : la barre du bas reste').toBeVisible();
  287 |                 const before = await first.inputValue();
  288 |                 await first.fill(`${before} Essai`);
  289 |                 await expect(save).toBeInViewport({ ratio: 1 });
  290 |                 await settle(page);
  291 |                 const [field, action] = [await first.boundingBox(), await save.boundingBox()];
> 292 |                 expect((field?.y ?? 9_999) + (field?.height ?? 0), 'le champ modifié reste au-dessus du bouton').toBeLessThanOrEqual(action?.y ?? 0);
      |                                                                                                                  ^ Error: le champ modifié reste au-dessus du bouton
  293 |                 expect(field?.y ?? 0, 'le champ modifié reste à l’écran').toBeGreaterThanOrEqual(60);
  294 |                 if (size === PHONE) {
  295 |                     const bar = page.locator('[data-ev-barre]');
  296 |                     await expectBar(page, bar, 'enregistrer le profil');
  297 |                     await first.focus();
  298 |                     await expectAboveKeyboard(page, save, first, 'enregistrer le profil');
  299 |                 }
  300 |                 await noBlocking(page, size.width, 'profil modifié');
  301 |                 await shot(page, 'profil', size.width, theme.key);
  302 |                 await page.getByRole('button', { name: /^annuler$/i }).click();
  303 |                 await expect(first).toHaveValue(before);
  304 |                 if (size === PHONE) await expect(nav).toBeVisible();
  305 |             }
  306 |         });
  307 | 
  308 |         test('point 6 — fiche événement : un seul « Acheter », dans la barre au téléphone, dans le panneau sur ordinateur', async ({ page, servicesLock }) => {
  309 |             test.setTimeout(120_000);
  310 |             await servicesLock.enter('autres');
  311 |             for (const size of SIZES) {
  312 |                 await page.setViewportSize(size);
  313 |                 await page.goto(`/events/${readDemoIds().events.ceSoir.id}`);
  314 |                 await page.getByRole('button', { name: /^ajouter un billet standard/i }).first().click({ timeout: 30_000 });
  315 |                 const buy = page.getByRole('button', { name: /^acheter/i }).filter({ visible: true });
  316 |                 await expect(buy).toHaveCount(1);
  317 |                 const bar = page.getByRole('region', { name: 'Achat des billets' });
  318 |                 if (size === PHONE) {
  319 |                     await expect(bar.getByRole('button', { name: /^acheter \(1\)$/i })).toBeVisible();
  320 |                     await expectBar(page, bar, 'acheter');
  321 |                 } else {
  322 |                     await expect(bar).toBeHidden();
  323 |                     await expect(buy).toHaveAccessibleName(/^acheter 1 billet \(/i);
  324 |                 }
  325 |                 await noBlocking(page, size.width, 'fiche événement, un billet choisi');
  326 |                 await shot(page, 'acheter', size.width, theme.key);
  327 |             }
  328 |         });
  329 | 
  330 |         test('point 8 — parrainage : quatre exemples, un seul geste', async ({ page, servicesLock }) => {
  331 |             test.setTimeout(120_000);
  332 |             await servicesLock.enter('autres');
  333 |             for (const size of SIZES) {
  334 |                 await page.setViewportSize(size);
  335 |                 await page.goto('/wallet');
  336 |                 const simulator = page.locator('[data-simulateur]');
  337 |                 await expect(simulator).toBeVisible({ timeout: 30_000 });
  338 |                 await expect(simulator.getByRole('button')).toHaveCount(4);
  339 |                 const amount = simulator.locator('strong');
  340 |                 const before = await amount.innerText();
  341 |                 await simulator.getByRole('button', { name: /^concert/i }).click();
  342 |                 await expect(simulator).toContainText(/vend 500 billets à 5\s000\sF\sCFA/);
  343 |                 expect(await amount.innerText(), 'le gain change').not.toBe(before);
  344 |                 await simulator.scrollIntoViewIfNeeded();
  345 |                 await noBlocking(page, size.width, 'parrainage');
  346 |                 await shot(page, 'parrainage', size.width, theme.key);
  347 |             }
  348 |         });
  349 | 
  350 |         test('point 9 — notifications : « Filtrer » et « Tout marquer comme lu » discret', async ({ page, servicesLock }) => {
  351 |             test.setTimeout(120_000);
  352 |             await servicesLock.enter('autres');
  353 |             for (const size of SIZES) {
  354 |                 await page.setViewportSize(size);
  355 |                 await page.goto('/notifications');
  356 |                 const filter = page.getByRole('button', { name: /^filtrer : toutes$/i });
  357 |                 await expect(filter).toBeVisible({ timeout: 30_000 });
  358 |                 await expect(page.getByRole('tab')).toHaveCount(0);
  359 |                 await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
  360 |                 await filter.click();
  361 |                 const sheet = page.getByRole('dialog', { name: 'Filtrer mes notifications' });
  362 |                 await expect(sheet.getByRole('button', { name: /^toutes$/i })).toHaveAttribute('aria-current', 'true');
  363 |                 for (const row of [/^non lues/i, /^événements$/i, /^billets$/i, /^paiements et remboursements$/i, /^réservations et commandes$/i, /^compte$/i, /^alertes$/i, /^informations$/i]) {
  364 |                     await expect(sheet.getByRole('button', { name: row })).toHaveCount(1);
  365 |                 }
  366 |                 if (size === DESKTOP) {
  367 |                     await settle(page); // fin de l'ouverture
  368 |                     const [menu, button] = [await sheet.boundingBox(), await filter.boundingBox()];
  369 |                     expect(Math.abs((menu?.x ?? 0) - (button?.x ?? 9_999)), 'le menu s’ouvre sous « Filtrer »').toBeLessThanOrEqual(2);
  370 |                 }
  371 |                 await noBlocking(page, size.width, 'notifications, filtre ouvert');
  372 |                 await shot(page, 'notifications-filtrer', size.width, theme.key);
  373 |                 await sheet.getByRole('button', { name: /^billets$/i }).click();
  374 |                 await expect(sheet).toBeHidden();
  375 |                 await expect(page.getByRole('button', { name: /^filtrer : billets$/i })).toBeVisible();
  376 |                 await expect(page).toHaveURL(/tab=ticket/);
  377 |                 // Adresse d'avant : même filtre
  378 |                 await page.goto('/notifications?tab=non-lues');
  379 |                 await expect(page.getByRole('button', { name: /^filtrer : non lues$/i })).toBeVisible({ timeout: 30_000 });
  380 |             }
  381 |         });
  382 |     });
  383 | 
  384 |     test.describe(`pouce client · ${theme.key} · visiteur`, () => {
  385 |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'anonyme' });
  386 | 
  387 |         test('point 5 — inscription : bouton toujours visible, clavier ouvert compris ; ce qui manque est dit sous le champ', async ({ page, servicesLock }) => {
  388 |             test.setTimeout(120_000);
  389 |             await servicesLock.enter('autres');
  390 |             await page.route(/\/api\/auth\/register\/start$/, (route) => route.fulfill({
  391 |                 status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, phone: '+221771234567', resend_after: 60 }),
  392 |             }));
```