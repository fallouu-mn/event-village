# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: glisser.responsive.spec.ts >> A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement
- Location: e2e/glisser.responsive.spec.ts:183:5

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByRole('dialog').getByTestId('glisser-payer').getByRole('button', { name: /^payer\b/i })
Expected: "true"
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" getByRole('dialog').getByTestId('glisser-payer').getByRole('button', { name: /^payer\b/i }) with timeout 15000ms
  - waiting for getByRole('dialog').getByTestId('glisser-payer').getByRole('button', { name: /^payer\b/i })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 13 non lues": "13"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - link "Mon profil (Fatou Mbaye)":
    - /url: /profile
- main:
  - region "Validez le paiement":
    - status:
      - text: En attente
      - heading "Validez le paiement" [level=1]
      - paragraph: Confirmez le paiement de 15 750 F CFA dans Wave. Cette page se met à jour automatiquement.
    - list "Étapes du paiement":
      - listitem: "Demande envoyée : terminé"
      - listitem: "Validation Wave : en cours"
      - listitem: "Confirmation : à venir"
    - text: Places gardées encore 09:49
    - paragraph:
      - text: Vos places sont gardées 10 minutes. Validez le paiement sur votre téléphone avant l’échéance. Échéance à
      - time: 19:11
      - text: .
    - img "QR code de paiement Wave"
    - paragraph: Scannez avec Wave
    - paragraph: Ouvrez Wave sur votre téléphone, touchez « Scanner » puis visez ce code.
    - link "Ouvrir Wave":
      - /url: http://127.0.0.1:4010/__pay/b9d1f80a-b48c-466d-bc4e-94273e1e8fb6
    - region "Ce que vous allez recevoir":
      - heading "Ce que vous allez recevoir" [level=2]
      - paragraph: Combat de la barre A ec937a
      - paragraph:
        - time: lun. 14 déc. 2026 à 21:00
      - paragraph: 1 billet, avec son QR code, dans Mes billets
      - list:
        - listitem: 1 × Tribune
      - paragraph: "Dès la confirmation :"
      - list:
        - listitem: Un SMS de confirmation au 77*****54
        - listitem: Une notification dans Event Village
        - listitem: Une notification sur votre téléphone, si vous les avez activées
      - paragraph: "Gardez cette page ouverte pour suivre la confirmation. Si elle se ferme, votre achat est quand même enregistré : vous recevrez un SMS au 77*****54 et vos billets apparaîtront dans Mes billets."
    - term: Prix
    - definition: 15 000 F CFA
    - term: Frais de service
    - definition: 750 F CFA
    - term: Total
    - definition: 15 750 F CFA
    - term: Opérateur
    - definition: Wave
    - term: Référence
    - definition:
      - code: c02c6a84-7413-453e-9a5a-7d69529eee69
      - button "Copier la référence du paiement": Copier
    - button "Annuler ce paiement"
  - paragraph: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Alertes (nouvelles notifications)":
    - /url: /notifications
  - link "Gains":
    - /url: /wallet
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
  141 |     const end = new Date(start.getTime() + 4 * 3600_000);
  142 |     const s = dakar(start);
  143 |     const e = dakar(end);
  144 |     const poster = await partnerPosterOf(owner.userId);
  145 |     for (const key of ['a', 'b', 'c'] as const) {
  146 |         events[key] = await createPublishedEvent({
  147 |             partnerUserId: owner.userId, superadminId: superadmin, title: `Combat de la barre ${key.toUpperCase()} ${STAMP}`,
  148 |             description: 'Spec du lot « Glisser pour payer ». Données fictives.',
  149 |             startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  150 |             location: 'Arène nationale', city: 'Dakar', capacity: 300, imageUrl: poster,
  151 |             categories: [{ name: CATEGORY, price: 15_000, total: 120, maxPerOrder: 6 }],
  152 |         });
  153 |     }
  154 | });
  155 | 
  156 | test('C. 320 px clair et 1 440 px sombre : barre collée en bas de la fenêtre, contrôle responsive', async ({ browser }, testInfo) => {
  157 |     test.setTimeout(180_000);
  158 |     const payer = await freshPayer();
  159 |     for (const v of [{ width: 320, height: 640, theme: 'clair' as const }, { width: 1440, height: 900, theme: 'sombre' as const }]) {
  160 |         const context = await clientContext(browser, testInfo, v.theme, 'reduce');
  161 |         try {
  162 |             const page = await context.newPage();
  163 |             await page.setViewportSize({ width: v.width, height: v.height });
  164 |             const { dialog, bar, handle } = await openPayment(page, events.c, payer);
  165 |             await expect(bar).toBeInViewport();
  166 |             await settle(page);
  167 |             await checkLayout(page, v.width, `barre grisée ${v.width} px`);
  168 |             await shot(page, 'grisee', v.width, v.theme);
  169 |             await chooseWave(dialog);
  170 |             await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  171 |             await expect(bar).toBeInViewport();
  172 |             const box = await handle.boundingBox();
  173 |             expect(box && box.width >= 48 && box.height >= 48, 'poignée de 48 px au moins').toBe(true);
  174 |             await settle(page);
  175 |             await checkLayout(page, v.width, `barre prête ${v.width} px`);
  176 |             await shot(page, 'prete', v.width, v.theme);
  177 |         } finally {
  178 |             await context.close();
  179 |         }
  180 |     }
  181 | });
  182 | 
  183 | test('A. 390 px clair : grisée sans opérateur, demi-geste sans effet, deux gestes rapprochés = un seul paiement', async ({ browser }, testInfo) => {
  184 |     test.setTimeout(180_000);
  185 |     const payer = await freshPayer();
  186 |     const context = await clientContext(browser, testInfo, 'clair', 'no-preference');
  187 |     try {
  188 |         const page = await context.newPage();
  189 |         await page.setViewportSize({ width: 390, height: 844 });
  190 |         const checkouts = countCheckouts(page);
  191 |         const { dialog, bar, handle } = await openPayment(page, events.a, payer);
  192 | 
  193 |         // 1. Opérateur pas encore choisi : barre grisée, raison écrite, glissement complet sans effet
  194 |         await expect(handle).toHaveAttribute('aria-disabled', 'true');
  195 |         await expect(bar).toContainText('Choisissez Wave ou Orange Money pour payer.');
  196 |         await expect(bar).toBeInViewport();
  197 |         await settle(page);
  198 |         await checkLayout(page, 390, 'barre grisée');
  199 |         await shot(page, 'grisee', 390, 'clair');
  200 |         await drag(page, handle, 1);
  201 |         await page.waitForTimeout(600);
  202 |         expect(checkouts(), 'barre grisée : aucune demande de paiement').toBe(0);
  203 | 
  204 |         // 2. Wave choisi, conditions cochées : barre prête, nommée pour les lecteurs d'écran
  205 |         await chooseWave(dialog);
  206 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  207 |         // Montant de la barre = total du récapitulatif, frais de service compris (15 750 F au run 1018)
  208 |         const total = await recapTotal(dialog);
  209 |         await expect(bar).toContainText('Glisser pour payer');
  210 |         expect((await bar.innerText()).replace(/\s+/g, ' ')).toContain(total);
  211 |         const spoken = `Payer ${total.replace(/ F CFA$/, '')} francs avec Wave`;
  212 |         expect((await handle.getAttribute('aria-label'))?.replace(/\s+/g, ' ')).toBe(spoken);
  213 |         await settle(page);
  214 |         await checkLayout(page, 390, 'barre prête');
  215 |         await shot(page, 'prete', 390, 'clair');
  216 | 
  217 |         // 3. Glissement en cours (60 %), capture, puis relâché sous le seuil : retour au début, rien ne part
  218 |         const home = (await handle.boundingBox())!.x;
  219 |         await drag(page, handle, 0.6, true);
  220 |         await page.waitForTimeout(120);
  221 |         await shot(page, 'glissement', 390, 'clair');
  222 |         await page.mouse.up();
  223 |         await page.waitForTimeout(700);
  224 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début').toBeLessThan(2);
  225 |         await drag(page, handle, 0.8);
  226 |         await page.waitForTimeout(700);
  227 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue au début (80 %)').toBeLessThan(2);
  228 |         // Un appui seul ne paie pas (il avance d'un tiers, puis la poignée revient)
  229 |         await handle.click();
  230 |         await page.waitForTimeout(400);
  231 |         expect(checkouts(), 'demi-geste, 80 % et appui seul : aucune demande de paiement').toBe(0);
  232 |         await page.waitForTimeout(2_900);
  233 |         expect(Math.abs((await handle.boundingBox())!.x - home), 'poignée revenue après l’appui').toBeLessThan(2);
  234 | 
  235 |         // 4. Double geste : la réponse du serveur est retardée ; deux glissements complets et Entrée pendant l'attente
  236 |         await page.route('**/api/checkout', async (route) => {
  237 |             await new Promise((r) => setTimeout(r, 2_500));
  238 |             await route.continue();
  239 |         });
  240 |         await drag(page, handle, 1);
> 241 |         await expect(handle).toHaveAttribute('aria-busy', 'true');
      |                              ^ Error: expect(locator).toHaveAttribute(expected) failed
  242 |         await expect(bar).toContainText('Paiement en cours…');
  243 |         await settle(page);
  244 |         await shot(page, 'en-cours', 390, 'clair');
  245 |         await drag(page, handle, 1);
  246 |         await handle.press('Enter');
  247 |         await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
  248 |         expect(checkouts(), 'deux gestes et Entrée rapprochés : une seule demande de paiement').toBe(1);
  249 |         expect(await paymentsOf(payer), 'un seul paiement en base pour ce payeur').toBe(1);
  250 |     } finally {
  251 |         await context.close();
  252 |     }
  253 | });
  254 | 
  255 | test('B. 390 px sombre, animations réduites : clavier, échec puis nouvel essai', async ({ browser }, testInfo) => {
  256 |     test.setTimeout(180_000);
  257 |     const payer = await freshPayer();
  258 |     const context = await clientContext(browser, testInfo, 'sombre', 'reduce');
  259 |     try {
  260 |         const page = await context.newPage();
  261 |         await page.setViewportSize({ width: 390, height: 844 });
  262 |         const checkouts = countCheckouts(page);
  263 |         const { dialog, bar, handle } = await openPayment(page, events.b, payer);
  264 |         await chooseWave(dialog);
  265 |         await expect(handle).not.toHaveAttribute('aria-disabled', 'true');
  266 |         await settle(page);
  267 |         await shot(page, 'prete', 390, 'sombre');
  268 | 
  269 |         // Trois flèches droites : la poignée avance, rien ne part
  270 |         await handle.focus();
  271 |         for (let i = 0; i < 3; i++) await handle.press('ArrowRight');
  272 |         await page.waitForTimeout(300);
  273 |         expect(checkouts(), 'trois flèches droites : aucune demande').toBe(0);
  274 |         await shot(page, 'clavier', 390, 'sombre');
  275 |         await handle.press('ArrowLeft');
  276 | 
  277 |         // Entrée : paiement lancé ; le service répond une erreur (simulée) → retour au début, message, nouvel essai possible
  278 |         await page.route('**/api/checkout', (route) => route.fulfill({
  279 |             status: 503,
  280 |             contentType: 'application/json',
  281 |             body: JSON.stringify({ code: 'PAYMENT_PROVIDER_UNAVAILABLE', error: 'Le service de paiement ne répond pas pour le moment. Réessayez dans un instant.' }),
  282 |         }));
  283 |         await handle.press('Enter');
  284 |         await expect(bar).toContainText('Le paiement n’est pas parti.');
  285 |         await expect(dialog.getByRole('alert')).toContainText('Le service de paiement ne répond pas pour le moment.');
  286 |         await expect(handle).not.toHaveAttribute('aria-busy', 'true');
  287 |         await expect(handle).toHaveAccessibleName(/^Payer .* avec Wave$/);
  288 |         expect(checkouts()).toBe(1);
  289 |         await settle(page);
  290 |         await checkLayout(page, 390, 'après un échec');
  291 |         await shot(page, 'echec', 390, 'sombre');
  292 | 
  293 |         // Nouvel essai par le geste : vraie route, paiement créé
  294 |         await page.unroute('**/api/checkout');
  295 |         await drag(page, handle, 1);
  296 |         await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 30_000 });
  297 |         expect(checkouts()).toBe(2);
  298 |         expect(await paymentsOf(payer), 'paiement créé au nouvel essai').toBe(1);
  299 |     } finally {
  300 |         await context.close();
  301 |     }
  302 | });
  303 | 
```