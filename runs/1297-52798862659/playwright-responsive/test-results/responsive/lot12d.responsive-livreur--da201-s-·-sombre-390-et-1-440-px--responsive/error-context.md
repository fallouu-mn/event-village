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
- generic [active] [ref=f4e1]:
  - generic [ref=f4e2]:
    - generic [ref=f4e3]:
      - banner [ref=f4e4]:
        - generic [ref=f4e5]:
          - generic [ref=f4e6]:
            - button "Ouvrir le menu" [ref=f4e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=f4e17] [cursor=pointer]:
              - /url: /
          - generic [ref=f4e20]:
            - button "Ouvrir la recherche" [ref=f4e21] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=f4e26] [cursor=pointer]':
              - generic [ref=f4e27]: "Mode d'affichage :"
              - generic [ref=f4e28]: passer en mode clair
            - button "Notifications, 65 non lues" [ref=f4e35] [cursor=pointer]:
              - generic [aria-hidden] [ref=f4e39]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=f4e40] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=f4e41]: ES
      - main [ref=f4e43]:
        - generic [ref=f4e45]:
          - generic [ref=f4e46]:
            - link "Tableau de bord" [ref=f4e48] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f4e54]:
              - heading "Catalogues et services" [level=1] [ref=f4e55]
              - paragraph [ref=f4e56]: Vue d’ensemble, en lecture, des salles, tables et produits des partenaires.
          - status [ref=f4e57]:
            - generic [ref=f4e63]:
              - paragraph [ref=f4e64]: Les commandes des établissements ont leur page
              - generic [ref=f4e65]: "Suivi, décisions et remboursements des commandes de repas : tout se fait depuis l’écran Commandes."
            - link "Ouvrir les commandes" [ref=f4e67] [cursor=pointer]:
              - /url: /admin/orders
          - tablist "Catalogues" [ref=f4e74]:
            - tab "Événements" [selected] [ref=f4e75] [cursor=pointer]
            - tab "Salles de fête" [ref=f4e77] [cursor=pointer]
            - tab "Restaurants et tables" [ref=f4e79] [cursor=pointer]
            - tab "Produits et traiteurs" [ref=f4e81] [cursor=pointer]
          - tabpanel "Événements" [ref=f4e83]:
            - status [ref=f4e84]:
              - generic [ref=f4e89]:
                - paragraph [ref=f4e90]: La modération des événements a son propre écran
                - generic [ref=f4e91]: "File de validation, fiche complète, refus et suspension motivés, annulation avec remboursements : tout se fait depuis l’écran Événements."
              - link "Ouvrir les événements" [ref=f4e93] [cursor=pointer]:
                - /url: /admin/events
    - navigation "Navigation rapide":
      - generic [ref=f4e98]:
        - link "Accueil" [ref=f4e99] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=f4e106] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=f4e110] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=f4e117] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=f4e121] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=f4e125]
```

# Test source

```ts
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
  391 |                 // Qui prend en charge le remboursement : rien de coché d'avance (lot « Droits admin — A », Q4), choix à l'écran
  392 |                 const choice = ap.getByTestId('choix-payeur').first();
  393 |                 await expect(choice).toBeVisible({ timeout: 30_000 });
  394 |                 await expect(choice.getByRole('radio', { checked: true }), 'aucun payeur coché d’avance').toHaveCount(0);
  395 |                 await choice.getByText('Event Village', { exact: true }).click();
  396 |                 await expect(ap.getByRole('button', { name: /^Rembourser .+ à la charge d.Event Village$/ })).toBeVisible();
  397 |                 await decide.scrollIntoViewIfNeeded();
  398 |                 await settle(ap);
  399 |                 await checkLayout(ap, w.width, w.phone, 'décision après une absence');
  400 |                 await shot(ap, 'admin-decision', w.width, theme.key);
  401 | 
  402 |                 await ap.goto(`/admin/orders/${d.orders.annulee.id}`, { waitUntil: 'load' });
  403 |                 await title(ap, `Commande ${d.orders.annulee.number}`);
  404 |                 const payer = ap.getByTestId('payeur-remboursement');
  405 |                 await expect(payer).toBeVisible({ timeout: 30_000 });
  406 |                 await expect(payer).toContainText('Event Village');
  407 |                 await payer.scrollIntoViewIfNeeded();
  408 |                 await settle(ap);
  409 |                 await checkLayout(ap, w.width, w.phone, 'fiche d’une commande annulée');
  410 |                 await shot(ap, 'admin-fiche-payeur', w.width, theme.key);
  411 | 
  412 |                 await ap.goto('/admin/services', { waitUntil: 'load' });
> 413 |                 await expect(ap.getByTestId('lien-commandes')).toBeVisible({ timeout: 30_000 });
      |                                                                ^ Error: expect(locator).toBeVisible() failed
  414 |                 await settle(ap);
  415 |                 await checkLayout(ap, w.width, w.phone, 'catalogues et services');
  416 |                 await shot(ap, 'admin-services', w.width, theme.key, false);
  417 |             }
  418 |             await adm.close();
  419 | 
  420 |             // ── Partenaire : fermeture avec commandes, pause ──────────────────────────────────────────────────
  421 |             const org = await themedContext(browser, testInfo, theme.scheme, requireStorageState('organisateur'));
  422 |             const op = await org.newPage();
  423 |             for (const w of WIDTHS) {
  424 |                 await op.setViewportSize({ width: w.width, height: w.height });
  425 |                 await op.goto(`/partner/tables/edition/${d.venueId}/fermetures?fermeture=${d.closureId}`, { waitUntil: 'load' });
  426 |                 const section = op.getByRole('heading', { name: 'Commandes prévues pendant cette fermeture' }).first();
  427 |                 await expect(section).toBeVisible({ timeout: 30_000 });
  428 |                 await expect(op.getByRole('button', { name: `Garder la commande ${d.orders.fermeture.number}` })).toBeVisible();
  429 |                 await section.scrollIntoViewIfNeeded();
  430 |                 await settle(op);
  431 |                 await checkLayout(op, w.width, w.phone, 'fermeture avec commandes');
  432 |                 await shot(op, 'partenaire-fermeture', w.width, theme.key);
  433 | 
  434 |                 await op.goto('/partner/orders', { waitUntil: 'load' });
  435 |                 await title(op, 'Commandes');
  436 |                 await expect(op.getByRole('heading', { name: 'Pause des commandes' }).first()).toBeVisible({ timeout: 30_000 });
  437 |                 // Idée 13 : proposition (second établissement, une commande attend depuis plus de 10 minutes)
  438 |                 const proposal = op.locator('[data-testid="pause-proposee"] >> visible=true').first();
  439 |                 await expect(proposal).toBeVisible({ timeout: 30_000 });
  440 |                 await expect(proposal.getByRole('button', { name: 'Pause de 15 minutes' })).toBeVisible();
  441 |                 await settle(op);
  442 |                 await checkLayout(op, w.width, w.phone, 'pause des commandes');
  443 |                 await shot(op, 'partenaire-pause', w.width, theme.key, false);
  444 | 
  445 |                 await op.goto('/partner/orders/livreurs', { waitUntil: 'load' });
  446 |                 const cashSection = op.getByTestId('especes-livreurs');
  447 |                 await expect(cashSection).toBeVisible({ timeout: 30_000 });
  448 |                 await expect(cashSection.getByRole('button', { name: /^Remis au restaurant : .+ reçus de / }).first()).toBeVisible();
  449 |                 await cashSection.scrollIntoViewIfNeeded();
  450 |                 await settle(op);
  451 |                 await checkLayout(op, w.width, w.phone, 'espèces à recevoir');
  452 |                 await shot(op, 'partenaire-especes', w.width, theme.key, false);
  453 |             }
  454 |             await org.close();
  455 | 
  456 |             // ── Cliente : signalement, bandeau de pause, allergènes ───────────────────────────────────────────
  457 |             // Même compte que le livreur (session préparée)
  458 |             const cli = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-client'));
  459 |             const pp = await cli.newPage();
  460 |             for (const w of WIDTHS) {
  461 |                 await pp.setViewportSize({ width: w.width, height: w.height });
  462 |                 await pp.goto(`/orders/${d.orders.prep.id}`, { waitUntil: 'load' });
  463 |                 await pp.getByRole('button', { name: 'Signaler un problème' }).first().click({ timeout: 30_000 });
  464 |                 const dialog = pp.getByRole('alertdialog', { name: 'Signaler un problème' });
  465 |                 await expect(dialog).toBeVisible({ timeout: 10_000 });
  466 |                 await expect(dialog.getByRole('radiogroup', { name: 'Motif du signalement' })).toBeVisible();
  467 |                 await settle(pp);
  468 |                 await checkLayout(pp, w.width, w.phone, 'signaler un problème');
  469 |                 await shot(pp, 'client-signalement', w.width, theme.key, false);
  470 |                 await pp.keyboard.press('Escape');
  471 | 
  472 |                 await pp.goto(`/orders/${d.orders.signale.id}`, { waitUntil: 'load' });
  473 |                 await expect(pp.getByText('Signalement envoyé').first()).toBeVisible({ timeout: 30_000 });
  474 |                 await settle(pp);
  475 |                 await checkLayout(pp, w.width, w.phone, 'signalement envoyé');
  476 |                 await shot(pp, 'client-signalement-envoye', w.width, theme.key);
  477 | 
  478 |                 await pp.goto(`/restaurants/${d.venueId}/menu`, { waitUntil: 'load' });
  479 |                 await expect(pp.locator('[data-testid="pause-commandes"] >> visible=true').first()).toBeVisible({ timeout: 30_000 });
  480 |                 await expect(pp.getByText(/^Ce restaurant reprend les commandes à \d{1,2} h( \d{2})?$/).first()).toBeVisible();
  481 |                 await expect(pp.getByRole('button', { name: 'Sans piment' })).toBeVisible();
  482 |                 await settle(pp);
  483 |                 await checkLayout(pp, w.width, w.phone, 'carte en pause');
  484 |                 await shot(pp, 'client-carte-pause', w.width, theme.key);
  485 |                 await pp.getByRole('button', { name: 'Voir Yassa poulet' }).click();
  486 |                 const sheet = pp.getByRole('dialog', { name: 'Yassa poulet' });
  487 |                 await expect(sheet).toBeVisible({ timeout: 10_000 });
  488 |                 const allergens = sheet.getByRole('list', { name: 'Allergènes du plat' });
  489 |                 await expect(allergens).toBeVisible();
  490 |                 await allergens.scrollIntoViewIfNeeded();
  491 |                 await settle(pp);
  492 |                 await shot(pp, 'client-allergenes', w.width, theme.key, false);
  493 |                 // Contrôle avec le bas de la fiche en vue : en haut, l'aide du champ des notes défile sous le pied fixe de la
  494 |                 // fenêtre (quantité, « Ajouter »), ce que le contrôle compterait comme un chevauchement (run 805)
  495 |                 await sheet.getByText('Par exemple : sans piment, bien cuit.').scrollIntoViewIfNeeded();
  496 |                 await settle(pp);
  497 |                 await checkLayout(pp, w.width, w.phone, 'allergènes et piment');
  498 |                 await pp.keyboard.press('Escape');
  499 |             }
  500 |             await cli.close();
  501 |         } finally {
  502 |             await releaseTablesService(who, superadmin);
  503 |             await releaseOrdersService(who, superadmin);
  504 |         }
  505 |     });
  506 | }
  507 | 
```