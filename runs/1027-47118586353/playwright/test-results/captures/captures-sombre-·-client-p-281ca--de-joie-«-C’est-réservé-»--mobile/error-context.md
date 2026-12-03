# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-succes-joie — Paiement — confirmé sous les yeux : explosion de joie (« C’est réservé ! »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeAttached() failed

Locator: locator('canvas[data-ev-joie]')
Expected: attached
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeAttached" locator('canvas[data-ev-joie]') with timeout 30000ms
  - waiting for locator('canvas[data-ev-joie]')

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 13 non lues": "13"
  - 'button "Mode d''affichage : passer en mode clair"'
  - link "Mon profil (Fatou Mbaye)":
    - /url: /profile
- main:
  - region "Paiement confirmé":
    - status:
      - text: Confirmé
      - heading "Paiement confirmé" [level=1]
      - paragraph: Vos 2 billets sont disponibles dans Mes billets.
    - list "Étapes du paiement":
      - listitem: "Demande envoyée : terminé"
      - listitem: "Validation Orange Money : terminé"
      - listitem: "Confirmation : terminé"
    - term: Prix
    - definition: 10 000 F CFA
    - term: Frais de service
    - definition: 500 F CFA
    - term: Total payé
    - definition: 10 500 F CFA
    - term: Opérateur
    - definition: Orange Money
    - term: Billets émis
    - definition: "2"
    - term: Référence
    - definition: C785BDD9
    - link "Voir mes billets":
      - /url: /tickets?tab=a-venir
    - paragraph:
      - text: Redirection automatique dans 6 s.
      - button "Rester sur cette page"
  - paragraph: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
  - status: C’est réservé !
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
  2197 |     {
  2198 |         id: 'caisse-ticket-z', titre: 'Caisse — récapitulatif de caisse après la clôture', role: 'controleur', needsIds: true,
  2199 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2200 |         stubResponses: [{
  2201 |             url: /\/api\/controller\/shifts\/close$/, method: 'POST', status: 200,
  2202 |             body: {
  2203 |                 success: true,
  2204 |                 summary: {
  2205 |                     shift_id: 'b3d8d076-e4ab-4fc7-9a9d-7c8b9eafc0c6', controller_id: 'c4e9e187-f5bc-40d8-8bae-8d9caf0b1d17',
  2206 |                     controller_name: 'Ibrahima Gueye', controller_phone: '+221700000106', event_id: 'd5fae298-06cd-41e9-9cbf-9eadb01c2e28',
  2207 |                     event_title: 'Nuit du Sabar — édition d’automne', opened_at: '2026-11-04T18:30:00.000Z', closed_at: '2026-11-04T23:45:00.000Z',
  2208 |                     opening_float_amount: 10000, expected_cash_total: 23000, declared_cash_total: 21000, discrepancy_amount: -2000,
  2209 |                     discrepancy_justification: 'Monnaie rendue en trop à un spectateur, signalée au régisseur.', status: 'CLOTURE', closing_confirmed_by_pin: true,
  2210 |                 },
  2211 |             },
  2212 |         }],
  2213 |         ready: async ({ page }) => startScanner(page),
  2214 |         actions: async ({ page }) => {
  2215 |             await openTab(page, /^caisse$/i);
  2216 |             await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
  2217 |             const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
  2218 |             await dialog.getByLabel(/^espèces encaissées comptées/i).fill('21000');
  2219 |             await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
  2220 |             await expect(page.getByRole('dialog', { name: /^caisse clôturée$/i })).toBeVisible();
  2221 |         },
  2222 |     },
  2223 |     // ── Lot 7 : paiement et inscription (7.3, E4) ───────────────────────────
  2224 |     {
  2225 |         id: 'paiement-modale', titre: 'Paiement — modale d’achat ouverte (opérateur, numéro)', role: 'client', needsIds: true,
  2226 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`,
  2227 |         actions: async ({ page }) => {
  2228 |             await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
  2229 |             // Bouton du panneau de billetterie (« Acheter 1 billet (…) ») : à 390 px la barre d'achat fixe du bas
  2230 |             // (lg:hidden) porte aussi « Acheter (…) », même action ; /^acheter/ visait les deux (run 77, mode strict).
  2231 |             await page.getByRole('button', { name: /^acheter \d+ billets? \(/i }).click();
  2232 |             await expect(page.getByRole('dialog').or(page.getByRole('alertdialog'))).toBeVisible();
  2233 |             // Design 1b (point 7) : opérateur choisi (grand bouton Wave sélectionné)
  2234 |             // Bouton radio visuellement masqué : on touche son étiquette, comme une personne
  2235 |             await page.locator('label').filter({ has: page.locator('input[type="radio"][value="WAVE"]') }).first().click();
  2236 |             await expect(page.getByRole('radio', { name: /^wave/i }).first()).toBeChecked();
  2237 |         },
  2238 |     },
  2239 |     // Design 1d (point 6) : achat rapide, dernier opérateur et numéro de CET appareil proposés d'avance ; fenêtre qui monte
  2240 |     {
  2241 |         id: 'paiement-rapide', titre: 'Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)', role: 'client', needsIds: true,
  2242 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`,
  2243 |         initStorage: { 'event-village:appareil:paiement': JSON.stringify({ operator: 'ORANGE_MONEY', phone: '781234567' }) },
  2244 |         actions: async ({ page }) => {
  2245 |             await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
  2246 |             await page.getByRole('button', { name: /^acheter \d+ billets? \(/i }).click();
  2247 |             await expect(page.getByRole('dialog').or(page.getByRole('alertdialog'))).toBeVisible();
  2248 |             await expect(page.getByRole('radio', { name: /^orange money/i }).first()).toBeChecked();
  2249 |             await expect(page.getByText(/dernier paiement sur ce téléphone/i)).toBeVisible();
  2250 |         },
  2251 |     },
  2252 |     // Design 1d (point 8) : Mes favoris (favori posé par la route, compte de la session)
  2253 |     {
  2254 |         id: 'mes-favoris', titre: 'Mes favoris — événements gardés avec le cœur', role: 'client', needsIds: true,
  2255 |         path: () => '/profile/favoris',
  2256 |         ready: async ({ page }) => { await expectHeading(page, /^mes favoris$/i); },
  2257 |         actions: async (c) => {
  2258 |             const { page } = c;
  2259 |             const res = await page.request.put(`/api/favorites/${ids(c.ids).events.publie.id}`);
  2260 |             expect(res.status(), await res.text()).toBe(200);
  2261 |             await page.reload();
  2262 |             await expectHeading(page, /^mes favoris$/i);
  2263 |             await expect(page.getByRole('list', { name: /^vos événements favoris$/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 });
  2264 |             await expect(page.locator('[data-ev-fav][aria-pressed="true"]').first()).toBeVisible({ timeout: 30_000 });
  2265 |         },
  2266 |     },
  2267 |     {
  2268 |         id: 'paiement-attente', titre: 'Paiement — en attente de validation chez l’opérateur', role: 'client', needsIds: true,
  2269 |         path: (i) => `/paiement/${ids(i).payments.pending}`,
  2270 |         ready: async ({ page }) => {
  2271 |             await expect(page.locator('#payment-status-title')).toBeVisible({ timeout: 30_000 });
  2272 |         },
  2273 |     },
  2274 |     {
  2275 |         id: 'paiement-succes', titre: 'Paiement — confirmé (billets émis, redirection annulable)', role: 'client', needsIds: true,
  2276 |         path: (i) => `/paiement/${ids(i).payments.success}`, slowTimers: { minDelayMs: 1000, factor: 100 },
  2277 |         ready: async ({ page }) => {
  2278 |             await expect(page.locator('#payment-status-title')).toHaveText(/paiement confirmé/i, { timeout: 30_000 });
  2279 |         },
  2280 |     },
  2281 |     // Lot « joie/confettis » : succès vu sur la page de suivi d'un paiement lancé depuis cet onglet (relais de l'opérateur
  2282 |     // posé avant le chargement, comme le fait la fenêtre de paiement) : confettis et « C’est réservé ! ». Une capture de la
  2283 |     // gerbe en vol est prise dès son départ (paiement-succes-joie-gerbe__<vue>__<thème>.png), puis la gerbe doit s'éteindre
  2284 |     // seule (canvas ramené à 0 × 0). Minuteries d'une seconde et plus étirées (redirection et message tenus pendant les
  2285 |     // contrôles). La capture « paiement-succes » (même paiement, sans relais : comme un rechargement) prouve l'absence de fête.
  2286 |     {
  2287 |         id: 'paiement-succes-joie', titre: 'Paiement — confirmé sous les yeux : explosion de joie (« C’est réservé ! »)', role: 'client', needsIds: true,
  2288 |         path: (i) => `/paiement/${ids(i).payments.success}`, slowTimers: { minDelayMs: 1000, factor: 100 },
  2289 |         beforeLoad: async ({ context }) => {
  2290 |             await context.addInitScript(() => {
  2291 |                 const m = /^\/paiement\/([0-9a-f-]{36})$/.exec(window.location.pathname);
  2292 |                 if (m) window.sessionStorage.setItem(`event-village:paiement:${m[1]}`, JSON.stringify({ operator: 'WAVE', opened: true }));
  2293 |             });
  2294 |         },
  2295 |         ready: async ({ page }) => {
  2296 |             const burst = page.locator('canvas[data-ev-joie]');
> 2297 |             await expect(burst).toBeAttached({ timeout: 30_000 });
       |                                 ^ Error: expect(locator).toBeAttached() failed
  2298 |             await expect(burst).toHaveAttribute('aria-hidden', 'true');
  2299 |             await page.waitForTimeout(180);
  2300 |             const vue = (page.viewportSize()?.width ?? 0) < 800 ? 'mobile' : 'ordinateur';
  2301 |             const theme = await page.evaluate(() => (document.documentElement.classList.contains('dark') ? 'sombre' : 'clair'));
  2302 |             fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  2303 |             await page.screenshot({ path: path.join(CAPTURES_DIR, `paiement-succes-joie-gerbe__${vue}__${theme}.png`), caret: 'hide', scale: 'device' });
  2304 |             await expect(page.locator('#payment-status-title')).toHaveText(/paiement confirmé/i);
  2305 |             await expect(page.locator('[data-ev-joie-message]')).toHaveText('C’est réservé !');
  2306 |             // gerbe finie : canvas vidé et ramené à 0 × 0 (mémoire rendue), la page de succès reste
  2307 |             await expect.poll(() => burst.evaluate((c) => (c as HTMLCanvasElement).width), { timeout: 10_000 }).toBe(0);
  2308 |         },
  2309 |     },
  2310 |     {
  2311 |         id: 'paiement-echec', titre: 'Paiement — refusé (Réessayer le paiement)', role: 'client', needsIds: true,
  2312 |         path: (i) => `/paiement/${ids(i).payments.failed}`,
  2313 |         ready: async ({ page }) => {
  2314 |             await expect(page.locator('#payment-status-title')).toHaveText(/n.a pas abouti/i, { timeout: 30_000 });
  2315 |         },
  2316 |     },
  2317 |     {
  2318 |         id: 'inscription-code', titre: 'Inscription — étape 2 : code reçu et profil (envoi du code simulé)', role: 'anonyme', needsIds: false, path: () => '/register',
  2319 |         stubResponses: [{ url: /\/api\/auth\/register\/start$/, method: 'POST', status: 200, body: { ok: true, phone: '+221771234567', resend_after: 60 } }],
  2320 |         ready: async ({ page }) => { await expectHeading(page, /^créer un compte$/i); },
  2321 |         actions: async ({ page }) => {
  2322 |             await page.getByLabel(/^numéro de téléphone/i).fill('77 123 45 67');
  2323 |             await page.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
  2324 |             await expect(page.getByText(/^code reçu par sms$/i)).toBeVisible();
  2325 |         },
  2326 |     },
  2327 |     // ── Lot 7 : pages partenaire migrées (7.4, E5 ; 7.0 f, E1) ──────────────
  2328 |     {
  2329 |         id: 'partenaire-inscription', titre: 'Inscription d’un partenaire (système de design)', role: 'anonyme', needsIds: false, path: () => '/partner/register',
  2330 |         ready: async ({ page }) => expectPageTitle(page),
  2331 |     },
  2332 |     { id: 'partenaire-tableau-de-bord', titre: 'Partenaire — tableau de bord (chiffres servis par le serveur)', role: 'organisateur', needsIds: true, path: () => '/partner/dashboard', ready: async ({ page }) => expectPageTitle(page) },
  2333 |     { id: 'partenaire-finances', titre: 'Partenaire — finances (écritures, retraits)', role: 'organisateur', needsIds: true, path: () => '/partner/finance', ready: async ({ page }) => expectPageTitle(page) },
  2334 |     { id: 'partenaire-equipe', titre: 'Partenaire — équipe (contrôleurs et affectations)', role: 'organisateur', needsIds: true, path: () => '/partner/team', ready: async ({ page }) => expectPageTitle(page) },
  2335 |     { id: 'partenaire-profil', titre: 'Partenaire — profil de l’organisateur', role: 'organisateur', needsIds: true, path: () => '/partner/profile', ready: async ({ page }) => expectPageTitle(page) },
  2336 |     { id: 'partenaire-abonnement', titre: 'Partenaire — abonnement et période d’essai', role: 'organisateur', needsIds: true, path: () => '/partner/subscription', ready: async ({ page }) => expectPageTitle(page) },
  2337 |     {
  2338 |         id: 'partenaire-premiers-pas', titre: 'Partenaire validé sans événement — première utilisation (étapes cochées par le serveur)', role: 'partenaire-premiers-pas', needsIds: true,
  2339 |         path: () => '/partner/dashboard',
  2340 |         ready: async ({ page }) => {
  2341 |             await expect(page.getByRole('heading', { name: /^publiez votre premier événement$/i })).toBeVisible({ timeout: 30_000 });
  2342 |         },
  2343 |     },
  2344 |     // ── Lot 7 : pages masquées par les interrupteurs (7.3, D55) ─────────────
  2345 |     {
  2346 |         id: 'page-masquee-salles', titre: 'Salles de fête masquées (interrupteur fermé) : page introuvable propre', role: 'anonyme', needsIds: false, path: () => '/halls',
  2347 |         expectStatus: 404, allowFailures: [/\/halls(\?.*)?$/],
  2348 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  2349 |     },
  2350 |     {
  2351 |         id: 'page-masquee-commandes', titre: 'Commandes masquées (trois interrupteurs fermés) : page introuvable propre', role: 'client', needsIds: true, path: () => '/orders',
  2352 |         expectStatus: 404, allowFailures: [/\/orders(\?.*)?$/],
  2353 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  2354 |     },
  2355 |     // ── Lot 7 : restes d'interface du lot 6 (7.0 f, E1) ─────────────────────
  2356 |     {
  2357 |         id: 'controleur-activation', titre: 'Activation d’un compte contrôleur (lien de l’invitation)', role: 'anonyme', needsIds: false,
  2358 |         path: () => '/controller/setup?phone=%2B221700000199', views: DARK_VIEWS,
  2359 |         ready: async ({ page }) => { await expectHeading(page, /^activer votre compte contrôleur$/i); },
  2360 |     },
  2361 |     {
  2362 |         id: 'controleur-profil', titre: 'Profil du contrôleur (événements assignés, mot de passe)', role: 'controleur', needsIds: true, path: () => '/controller/profile', views: DARK_VIEWS,
  2363 |         ready: async ({ page }) => { await expectHeading(page, /^mon profil$/i); },
  2364 |     },
  2365 |     {
  2366 |         // Finition 1 (complément 13) : historique des soirées du contrôleur, depuis son profil (réponse imposée : trois
  2367 |         // soirées types, caisse clôturée, écart en attente, événement annulé sans caisse)
  2368 |         id: 'controleur-soirees', titre: 'Mes soirées du contrôleur (entrées et caisse, lecture seule)', role: 'controleur', needsIds: true,
  2369 |         path: () => '/profile/soirees',
  2370 |         stubResponses: [{
  2371 |             url: /\/api\/account\/evenings(\?|$)/, method: 'GET', status: 200, body: { items: [
  2372 |                 { event_id: '00000000-0000-4000-8000-0000000000a1', title: 'Nuit du Sabar — édition d’automne', status: 'TERMINE', start_at: '2026-11-07T20:00:00.000Z',
  2373 |                   organizer: 'Teranga Events', gate: 'Porte VIP', zone: 'Carré VIP', entry_point: null, entries: 214,
  2374 |                   cash: { collected: 36000, gap: 0, state: 'CLOSED' } },
  2375 |                 { event_id: '00000000-0000-4000-8000-0000000000a2', title: 'Gala de la Teranga', status: 'TERMINE', start_at: '2026-10-24T19:30:00.000Z',
  2376 |                   organizer: 'Teranga Events', gate: null, zone: null, entry_point: 'Entrée principale', entries: 87,
  2377 |                   cash: { collected: 12000, gap: -2000, state: 'GAP_PENDING' } },
  2378 |                 { event_id: '00000000-0000-4000-8000-0000000000a3', title: 'Festival du Fleuve', status: 'ANNULE', start_at: '2026-10-10T18:00:00.000Z',
  2379 |                   organizer: 'Saint-Louis Live', gate: null, zone: null, entry_point: null, entries: 0, cash: null },
  2380 |             ] },
  2381 |         }],
  2382 |         ready: async ({ page }) => { await expectHeading(page, /^mes soirées$/i); },
  2383 |     },
  2384 |     {
  2385 |         id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
  2386 |         ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
  2387 |     },
  2388 |     {
  2389 |         id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
  2390 |         actions: async ({ page }) => {
  2391 |             await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
  2392 |             await expect(page.getByRole('dialog')).toBeVisible();
  2393 |         },
  2394 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2395 |     },
  2396 |     { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
  2397 |     // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
```