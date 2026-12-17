# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12d.responsive.spec.ts >> livreur, administration, fermeture, pause, signalement, allergènes · sombre (390 et 1 440 px)
- Location: e2e/lot12d.responsive.spec.ts:287:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('lien-commandes')
Expected: visible
Error: strict mode violation: getByTestId('lien-commandes') resolved to 2 elements:
    1) <a href="/admin/orders" data-testid="lien-commandes" class="relative inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full…>…</a> aka getByRole('link', { name: 'Ouvrir les commandes' })
    2) <a href="/admin/orders" data-testid="lien-commandes" class="relative inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full…>…</a> aka getByTestId('lien-commandes').nth(1)

Call log:
  - Expect "toBeVisible" getByTestId('lien-commandes') with timeout 30000ms
  - waiting for getByTestId('lien-commandes')

```

# Page snapshot

```yaml
- generic [active] [ref=f9e1]:
  - generic [ref=f9e2]:
    - complementary [ref=f9e4]:
      - generic [ref=f9e5]:
        - link "Event Village, accueil" [ref=f9e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f9e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f9e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f9e22]:
        - generic [ref=f9e23]: Administration
        - link "Tableau de bord" [ref=f9e28] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f9e35]:
          - paragraph [ref=f9e36]: Gestion
          - generic [ref=f9e37]:
            - link "Événements" [ref=f9e38] [cursor=pointer]:
              - /url: /admin/events
            - link "Catégories" [ref=f9e42] [cursor=pointer]:
              - /url: /admin/categories
            - link "Partenaires" [ref=f9e48] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f9e54] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f9e58] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f9e65] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f9e71] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f9e77] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f9e82] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f9e87] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f9e91] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f9e95]:
          - paragraph [ref=f9e96]: Finances
          - generic [ref=f9e97]:
            - link "Finance" [ref=f9e98] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f9e102] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f9e107] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f9e111] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f9e116]:
          - paragraph [ref=f9e117]: Engagement
          - generic [ref=f9e118]:
            - link "Parrainage" [ref=f9e119] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f9e124] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f9e132] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f9e137] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f9e141]:
          - paragraph [ref=f9e142]: Système
          - generic [ref=f9e143]:
            - link "Réglages" [ref=f9e144] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f9e149] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f9e155] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f9e160] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f9e164] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f9e171] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f9e177] [cursor=pointer]:
          - /url: /
      - generic [ref=f9e182]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f9e183] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f9e185]: ES
          - generic [ref=f9e186]:
            - generic [ref=f9e187]: Elhadji SuperAdmin
            - generic [ref=f9e188]: Super-administrateur
        - generic [ref=f9e189]:
          - button "Se déconnecter" [ref=f9e190] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f9e197] [cursor=pointer]':
            - generic [ref=f9e198]: "Mode d'affichage :"
            - generic [ref=f9e199]: passer en mode clair
    - generic [ref=f9e205]:
      - banner [ref=f9e206]:
        - generic [ref=f9e207]:
          - link "Rechercher un événement…" [ref=f9e209] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f9e214]:
            - button "Notifications, 65 non lues" [ref=f9e216] [cursor=pointer]:
              - generic [aria-hidden] [ref=f9e220]: "65"
            - button "Elhadji SuperAdmin" [ref=f9e222] [cursor=pointer]:
              - generic [aria-hidden] [ref=f9e223]: ES
      - main [ref=f9e225]:
        - generic [ref=f9e227]:
          - generic [ref=f9e228]:
            - link "Tableau de bord" [ref=f9e230] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f9e236]:
              - heading "Catalogues et services" [level=1] [ref=f9e237]
              - paragraph [ref=f9e238]: Vue d’ensemble, en lecture, des salles, tables et produits des partenaires.
          - status [ref=f9e239]:
            - generic [ref=f9e245]:
              - paragraph [ref=f9e246]: Les commandes des établissements ont leur page
              - generic [ref=f9e247]: "Suivi, décisions et remboursements des commandes de repas : tout se fait depuis l’écran Commandes."
            - link "Ouvrir les commandes" [ref=f9e249] [cursor=pointer]:
              - /url: /admin/orders
          - tablist "Catalogues" [ref=f9e256]:
            - tab "Événements" [selected] [ref=f9e257] [cursor=pointer]
            - tab "Salles de fête" [ref=f9e259] [cursor=pointer]
            - tab "Restaurants et tables" [ref=f9e261] [cursor=pointer]
            - tab "Produits et traiteurs" [ref=f9e263] [cursor=pointer]
          - tabpanel "Événements" [ref=f9e265]:
            - status [ref=f9e266]:
              - generic [ref=f9e271]:
                - paragraph [ref=f9e272]: La modération des événements a son propre écran
                - generic [ref=f9e273]: "File de validation, fiche complète, refus et suspension motivés, annulation avec remboursements : tout se fait depuis l’écran Événements."
              - link "Ouvrir les événements" [ref=f9e275] [cursor=pointer]:
                - /url: /admin/events
  - alert [ref=f9e280]
```

# Test source

```ts
  310 |                 await expect(cash).toBeVisible({ timeout: 30_000 });
  311 |                 await expect(cash.getByTestId('especes-total')).toBeVisible();
  312 |                 await cash.scrollIntoViewIfNeeded();
  313 |                 await settle(cp);
  314 |                 await shot(cp, 'livreur-especes', w.width, theme.key, false);
  315 | 
  316 |                 await cp.goto(`/courier/orders/${d.orders.prete.id}`, { waitUntil: 'load' });
  317 |                 await title(cp, `Livraison ${d.orders.prete.number}`);
  318 |                 await expect(cp.getByRole('button', { name: 'Je pars' })).toBeVisible({ timeout: 30_000 });
  319 |                 // Correctif T5 : avant le départ, le quartier seulement (ni adresse ni numéro du client)
  320 |                 await expect(cp.getByTestId('quartier-livraison')).toBeVisible();
  321 |                 await expect(cp.getByText('Villa 7, rue 10 Médina, face à la mosquée')).toHaveCount(0);
  322 |                 await settle(cp);
  323 |                 await checkLayout(cp, w.width, w.phone, 'livraison prête');
  324 |                 await shot(cp, 'livreur-livraison', w.width, theme.key);
  325 | 
  326 |                 await cp.goto(`/courier/orders/${d.orders.route.id}`, { waitUntil: 'load' });
  327 |                 await title(cp, `Livraison ${d.orders.route.number}`);
  328 |                 const code = cp.getByRole('group', { name: 'Code de remise à 4 chiffres' });
  329 |                 await expect(code).toBeVisible({ timeout: 30_000 });
  330 |                 await expect(cp.getByText(/^Reste reçu en espèces/).first()).toBeVisible();
  331 |                 await expect(cp.getByRole('button', { name: 'Appeler le client' })).toBeVisible();
  332 |                 await expect(cp.getByTestId('devant-chez-vous')).toBeVisible();
  333 |                 await code.scrollIntoViewIfNeeded();
  334 |                 await settle(cp);
  335 |                 await checkLayout(cp, w.width, w.phone, 'saisie du code');
  336 |                 await shot(cp, 'livreur-code', w.width, theme.key);
  337 | 
  338 |                 await cp.goto(`/courier/orders/${d.orders.absent.id}`, { waitUntil: 'load' });
  339 |                 await title(cp, `Livraison ${d.orders.absent.number}`);
  340 |                 await expect(cp.getByText(/^Client absent : attente/).first()).toBeVisible({ timeout: 30_000 });
  341 |                 await settle(cp);
  342 |                 await checkLayout(cp, w.width, w.phone, 'client absent');
  343 |                 await shot(cp, 'livreur-client-absent', w.width, theme.key);
  344 | 
  345 |                 await cp.goto(`/courier/orders/${d.orders.devant.id}`, { waitUntil: 'load' });
  346 |                 await title(cp, `Livraison ${d.orders.devant.number}`);
  347 |                 await expect(cp.getByTestId('devant-envoye')).toBeVisible({ timeout: 30_000 });
  348 |                 await settle(cp);
  349 |                 await checkLayout(cp, w.width, w.phone, 'client prévenu');
  350 |                 await shot(cp, 'livreur-devant', w.width, theme.key);
  351 | 
  352 |                 // Lien du SMS d'invitation (lot avis) : une seule invitation en attente → redirection vers elle
  353 |                 await cp.goto('/courier/invitations', { waitUntil: 'load' });
  354 |                 await cp.waitForURL(new RegExp(`/courier/invitations/${d.invitationId}$`), { timeout: 30_000 });
  355 | 
  356 |                 await cp.goto(`/courier/invitations/${d.invitationId}`, { waitUntil: 'load' });
  357 |                 await title(cp, /vous invite à livrer$/);
  358 |                 await expect(cp.getByRole('button', { name: 'Accepter' })).toBeVisible({ timeout: 30_000 });
  359 |                 await settle(cp);
  360 |                 await checkLayout(cp, w.width, w.phone, 'invitation');
  361 |                 await shot(cp, 'livreur-invitation', w.width, theme.key);
  362 |             }
  363 |             await cour.close();
  364 | 
  365 |             // ── Administration ────────────────────────────────────────────────────────────────────────────────
  366 |             const adm = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-superadmin'));
  367 |             const ap = await adm.newPage();
  368 |             for (const w of WIDTHS) {
  369 |                 await ap.setViewportSize({ width: w.width, height: w.height });
  370 |                 await ap.goto('/admin/orders?groupe=A_DECIDER', { waitUntil: 'load' });
  371 |                 await title(ap, 'Commandes');
  372 |                 await expect(ap.getByRole('link', { name: d.orders.equipe.number }).first()).toBeVisible({ timeout: 30_000 });
  373 |                 await settle(ap);
  374 |                 await checkLayout(ap, w.width, w.phone, 'commandes à décider');
  375 |                 await shot(ap, 'admin-liste', w.width, theme.key);
  376 | 
  377 |                 await ap.goto(`/admin/orders/${d.orders.route.id}`, { waitUntil: 'load' });
  378 |                 await title(ap, `Commande ${d.orders.route.number}`);
  379 |                 await expect(ap.getByRole('heading', { name: 'Étapes' })).toBeVisible({ timeout: 30_000 });
  380 |                 await settle(ap);
  381 |                 await checkLayout(ap, w.width, w.phone, 'fiche d’une commande');
  382 |                 await shot(ap, 'admin-fiche', w.width, theme.key);
  383 | 
  384 |                 await ap.goto(`/admin/orders/${d.orders.equipe.id}`, { waitUntil: 'load' });
  385 |                 await title(ap, `Commande ${d.orders.equipe.number}`);
  386 |                 const decide = ap.getByRole('heading', { name: 'Décider après l’absence du client' });
  387 |                 await expect(decide).toBeVisible({ timeout: 30_000 });
  388 |                 await ap.getByText('Rembourser tout', { exact: true }).first().click();
  389 |                 await ap.getByLabel('Motif').last().fill('Deux appels et trente minutes d’attente sans réponse.');
  390 |                 await ap.getByRole('button', { name: 'Voir le montant rendu' }).click();
  391 |                 // P1 : qui prend en charge le remboursement (par défaut Event Village pour une absence du client)
  392 |                 await expect(ap.getByTestId('choix-payeur').first()).toBeVisible({ timeout: 30_000 });
  393 |                 await expect(ap.getByRole('button', { name: /^Rembourser .+ à la charge d.Event Village$/ })).toBeVisible();
  394 |                 await decide.scrollIntoViewIfNeeded();
  395 |                 await settle(ap);
  396 |                 await checkLayout(ap, w.width, w.phone, 'décision après une absence');
  397 |                 await shot(ap, 'admin-decision', w.width, theme.key);
  398 | 
  399 |                 await ap.goto(`/admin/orders/${d.orders.annulee.id}`, { waitUntil: 'load' });
  400 |                 await title(ap, `Commande ${d.orders.annulee.number}`);
  401 |                 const payer = ap.getByTestId('payeur-remboursement');
  402 |                 await expect(payer).toBeVisible({ timeout: 30_000 });
  403 |                 await expect(payer).toContainText('Event Village');
  404 |                 await payer.scrollIntoViewIfNeeded();
  405 |                 await settle(ap);
  406 |                 await checkLayout(ap, w.width, w.phone, 'fiche d’une commande annulée');
  407 |                 await shot(ap, 'admin-fiche-payeur', w.width, theme.key);
  408 | 
  409 |                 await ap.goto('/admin/services', { waitUntil: 'load' });
> 410 |                 await expect(ap.getByTestId('lien-commandes')).toBeVisible({ timeout: 30_000 });
      |                                                                ^ Error: expect(locator).toBeVisible() failed
  411 |                 await settle(ap);
  412 |                 await checkLayout(ap, w.width, w.phone, 'catalogues et services');
  413 |                 await shot(ap, 'admin-services', w.width, theme.key, false);
  414 |             }
  415 |             await adm.close();
  416 | 
  417 |             // ── Partenaire : fermeture avec commandes, pause ──────────────────────────────────────────────────
  418 |             const org = await themedContext(browser, testInfo, theme.scheme, requireStorageState('organisateur'));
  419 |             const op = await org.newPage();
  420 |             for (const w of WIDTHS) {
  421 |                 await op.setViewportSize({ width: w.width, height: w.height });
  422 |                 await op.goto(`/partner/tables/edition/${d.venueId}/fermetures?fermeture=${d.closureId}`, { waitUntil: 'load' });
  423 |                 const section = op.getByRole('heading', { name: 'Commandes prévues pendant cette fermeture' }).first();
  424 |                 await expect(section).toBeVisible({ timeout: 30_000 });
  425 |                 await expect(op.getByRole('button', { name: `Garder la commande ${d.orders.fermeture.number}` })).toBeVisible();
  426 |                 await section.scrollIntoViewIfNeeded();
  427 |                 await settle(op);
  428 |                 await checkLayout(op, w.width, w.phone, 'fermeture avec commandes');
  429 |                 await shot(op, 'partenaire-fermeture', w.width, theme.key);
  430 | 
  431 |                 await op.goto('/partner/orders', { waitUntil: 'load' });
  432 |                 await title(op, 'Commandes');
  433 |                 await expect(op.getByRole('heading', { name: 'Pause des commandes' }).first()).toBeVisible({ timeout: 30_000 });
  434 |                 // Idée 13 : proposition (second établissement, une commande attend depuis plus de 10 minutes)
  435 |                 const proposal = op.locator('[data-testid="pause-proposee"] >> visible=true').first();
  436 |                 await expect(proposal).toBeVisible({ timeout: 30_000 });
  437 |                 await expect(proposal.getByRole('button', { name: 'Pause de 15 minutes' })).toBeVisible();
  438 |                 await settle(op);
  439 |                 await checkLayout(op, w.width, w.phone, 'pause des commandes');
  440 |                 await shot(op, 'partenaire-pause', w.width, theme.key, false);
  441 | 
  442 |                 await op.goto('/partner/orders/livreurs', { waitUntil: 'load' });
  443 |                 const cashSection = op.getByTestId('especes-livreurs');
  444 |                 await expect(cashSection).toBeVisible({ timeout: 30_000 });
  445 |                 await expect(cashSection.getByRole('button', { name: /^Remis au restaurant : .+ reçus de / }).first()).toBeVisible();
  446 |                 await cashSection.scrollIntoViewIfNeeded();
  447 |                 await settle(op);
  448 |                 await checkLayout(op, w.width, w.phone, 'espèces à recevoir');
  449 |                 await shot(op, 'partenaire-especes', w.width, theme.key, false);
  450 |             }
  451 |             await org.close();
  452 | 
  453 |             // ── Cliente : signalement, bandeau de pause, allergènes ───────────────────────────────────────────
  454 |             // Même compte que le livreur (session préparée)
  455 |             const cli = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-client'));
  456 |             const pp = await cli.newPage();
  457 |             for (const w of WIDTHS) {
  458 |                 await pp.setViewportSize({ width: w.width, height: w.height });
  459 |                 await pp.goto(`/orders/${d.orders.prep.id}`, { waitUntil: 'load' });
  460 |                 await pp.getByRole('button', { name: 'Signaler un problème' }).first().click({ timeout: 30_000 });
  461 |                 const dialog = pp.getByRole('alertdialog', { name: 'Signaler un problème' });
  462 |                 await expect(dialog).toBeVisible({ timeout: 10_000 });
  463 |                 await expect(dialog.getByRole('radiogroup', { name: 'Motif du signalement' })).toBeVisible();
  464 |                 await settle(pp);
  465 |                 await checkLayout(pp, w.width, w.phone, 'signaler un problème');
  466 |                 await shot(pp, 'client-signalement', w.width, theme.key, false);
  467 |                 await pp.keyboard.press('Escape');
  468 | 
  469 |                 await pp.goto(`/orders/${d.orders.signale.id}`, { waitUntil: 'load' });
  470 |                 await expect(pp.getByText('Signalement envoyé').first()).toBeVisible({ timeout: 30_000 });
  471 |                 await settle(pp);
  472 |                 await checkLayout(pp, w.width, w.phone, 'signalement envoyé');
  473 |                 await shot(pp, 'client-signalement-envoye', w.width, theme.key);
  474 | 
  475 |                 await pp.goto(`/restaurants/${d.venueId}/menu`, { waitUntil: 'load' });
  476 |                 await expect(pp.locator('[data-testid="pause-commandes"] >> visible=true').first()).toBeVisible({ timeout: 30_000 });
  477 |                 await expect(pp.getByText(/^Ce restaurant reprend les commandes à \d{1,2} h( \d{2})?$/).first()).toBeVisible();
  478 |                 await expect(pp.getByRole('button', { name: 'Sans piment' })).toBeVisible();
  479 |                 await settle(pp);
  480 |                 await checkLayout(pp, w.width, w.phone, 'carte en pause');
  481 |                 await shot(pp, 'client-carte-pause', w.width, theme.key);
  482 |                 await pp.getByRole('button', { name: 'Voir Yassa poulet' }).click();
  483 |                 const sheet = pp.getByRole('dialog', { name: 'Yassa poulet' });
  484 |                 await expect(sheet).toBeVisible({ timeout: 10_000 });
  485 |                 const allergens = sheet.getByRole('list', { name: 'Allergènes du plat' });
  486 |                 await expect(allergens).toBeVisible();
  487 |                 await allergens.scrollIntoViewIfNeeded();
  488 |                 await settle(pp);
  489 |                 await shot(pp, 'client-allergenes', w.width, theme.key, false);
  490 |                 // Contrôle avec le bas de la fiche en vue : en haut, l'aide du champ des notes défile sous le pied fixe de la
  491 |                 // fenêtre (quantité, « Ajouter »), ce que le contrôle compterait comme un chevauchement (run 805)
  492 |                 await sheet.getByText('Par exemple : sans piment, bien cuit.').scrollIntoViewIfNeeded();
  493 |                 await settle(pp);
  494 |                 await checkLayout(pp, w.width, w.phone, 'allergènes et piment');
  495 |                 await pp.keyboard.press('Escape');
  496 |             }
  497 |             await cli.close();
  498 |         } finally {
  499 |             await releaseTablesService(who, superadmin);
  500 |             await releaseOrdersService(who, superadmin);
  501 |         }
  502 |     });
  503 | }
  504 | 
```