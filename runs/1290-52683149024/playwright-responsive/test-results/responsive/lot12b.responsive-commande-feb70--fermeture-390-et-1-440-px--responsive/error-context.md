# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12b.responsive.spec.ts >> commandes du client · clair : carte, panier, heure, sur place, prix changé, paiement, suivi, code et mode comptoir, annulation, solde, Mes commandes, fermeture (390 et 1 440 px)
- Location: e2e/lot12b.responsive.spec.ts:195:9

# Error details

```
Error: le code ne passe jamais par l’adresse

expect(received).not.toContain(expected) // indexOf

Expected substring: not "4650"
Received string:        "http://localhost:3000/orders/c974650e-95bd-48d2-9db8-7035bb643faf?comptoir=1"
```

# Test source

```ts
  267 |                         await word.scrollIntoViewIfNeeded();
  268 |                         await word.focus();
  269 |                         await expectAboveKeyboard(page, send, word, 'commander');
  270 |                     }
  271 |                     await scope.getByRole('radio', { name: 'Sur place' }).click();
  272 |                     await scope.getByLabel('Votre table').selectOption({ label: 'Table 7' });
  273 |                     await settle(page);
  274 |                     await checkLayout(page, w.width, w.phone, 'sur place');
  275 |                     await shot(page, 'sur-place', w.width, theme.key, !w.phone);
  276 |                     await scope.getByRole('radio', { name: 'Autre heure' }).click();
  277 |                     await expect(scope.getByLabel('Heure', { exact: true })).toBeVisible();
  278 |                     await settle(page);
  279 |                     await checkLayout(page, w.width, w.phone, 'choix de l’heure');
  280 |                     await shot(page, 'choix-heure', w.width, theme.key, !w.phone);
  281 | 
  282 |                     // 7. À emporter, tout de suite, tout payer : commande puis page de suivi (compte à rebours, paiement)
  283 |                     await scope.getByRole('radio', { name: 'À emporter' }).click();
  284 |                     await scope.getByRole('radio', { name: 'Tout de suite' }).click();
  285 |                     await scope.getByRole('radio', { name: 'Tout payer' }).click();
  286 |                     await acceptPaymentTerms(scope); // lot « Légal A »
  287 |                     const order = scope.getByRole('button', { name: 'Commander', exact: true });
  288 |                     await expect(order).toBeEnabled({ timeout: 20_000 });
  289 |                     // Prix changé par la partenaire entre l'affichage et la commande (idée 8) : rien de créé, ancien et nouveau
  290 |                     // prix ligne par ligne, un seul bouton « Commander à <nouveau total> » (3 700 + 200 + frais 195 = 4 095)
  291 |                     await setPrice(data.products.yassa, 3_700);
  292 |                     try {
  293 |                         await order.click();
  294 |                         const changed = scope.getByTestId('prix-change');
  295 |                         await expect(changed).toBeVisible({ timeout: 20_000 });
  296 |                         await expect(changed).toContainText(/Yassa poulet.*3\s700/);
  297 |                         await expect(changed).toContainText(/Total.*4\s095/);
  298 |                         // Contrôle la feuille revenue en haut (run 774 : l'annonce fait défiler la feuille, et le contrôle lisait
  299 |                         // les puces de l'heure passées sous le titre opaque de la feuille) ; capture l'annonce à l'écran
  300 |                         await scope.evaluate((root) => {
  301 |                             for (const el of [root, ...Array.from(root.querySelectorAll('*'))]) {
  302 |                                 if (el.scrollHeight > el.clientHeight + 1 && ['auto', 'scroll'].includes(getComputedStyle(el).overflowY)) el.scrollTop = 0;
  303 |                             }
  304 |                         });
  305 |                         await settle(page);
  306 |                         await checkLayout(page, w.width, w.phone, 'prix changé');
  307 |                         await changed.scrollIntoViewIfNeeded();
  308 |                         await settle(page);
  309 |                         await shot(page, 'prix-change', w.width, theme.key, !w.phone);
  310 |                         await scope.getByRole('button', { name: /^Commander à 4\s095\sF\sCFA$/ }).click();
  311 |                         await page.waitForURL(/\/orders\/[0-9a-f-]{36}$/, { timeout: 30_000 });
  312 |                     } finally {
  313 |                         await setPrice(data.products.yassa, 3_500);
  314 |                     }
  315 |                     const orderId = page.url().split('/orders/')[1];
  316 |                     await expect(page.getByTestId('compte-a-rebours')).toContainText(/À payer dans \d+:\d{2}/, { timeout: 20_000 });
  317 |                     await expect(page.getByTestId('paiement-commande')).toBeVisible();
  318 |                     await settle(page);
  319 |                     await checkLayout(page, w.width, w.phone, 'paiement et compte à rebours');
  320 |                     await shot(page, 'paiement', w.width, theme.key);
  321 | 
  322 |                     // 8. Paiement Wave : faux SamirPay et vrai webhook
  323 |                     // Opérateur mémorisé dès le 2ᵉ parcours (« Numéro Wave du payeur ») : la carte de l'opérateur est visée exactement
  324 |                     await page.getByTestId('paiement-commande').locator('label', { hasText: /^Wave$/ }).click();
  325 |                     await acceptPaymentTerms(page.getByTestId('paiement-commande')); // lot « Légal A »
  326 |                     const [payRes] = await Promise.all([
  327 |                         page.waitForResponse((r) => r.url().endsWith('/api/payments/create') && r.request().method() === 'POST', { timeout: 30_000 }),
  328 |                         payWithSwipeBar(page.getByTestId('paiement-commande'), /^Payer .* avec Wave$/), // lot « Glisser pour payer »
  329 |                     ]);
  330 |                     const payBody = await payRes.json().catch(() => null) as Record<string, unknown> | null;
  331 |                     expect([200, 201], `paiement de la commande : HTTP ${payRes.status()} ${JSON.stringify(payBody)}`).toContain(payRes.status());
  332 |                     await completePayment(orderId, String(payBody?.payment_id ?? ''));
  333 |                     await stepReached(page, orderId, 'RECUE');
  334 |                     await settle(page);
  335 |                     await checkLayout(page, w.width, w.phone, 'suivi : envoyée');
  336 |                     await shot(page, 'suivi-recue', w.width, theme.key);
  337 | 
  338 |                     // 9. Chaque étape, avancée par la partenaire
  339 |                     await partnerStep(data, orderId, 'ACCEPTER');
  340 |                     await stepReached(page, orderId, 'ACCEPTEE');
  341 |                     // Lot stabilité (run 784, test lancé vers 23 h 55) : heure estimée après minuit = « Prévue le <date> vers … »
  342 |                     // (OrderTracking, whenText) ; le test acceptait seulement la forme du jour même
  343 |                     await expect(page.getByTestId('heure-estimee')).toContainText(/Prévue (le .+ )?vers \d{2} h \d{2}/);
  344 |                     await settle(page);
  345 |                     await shot(page, 'suivi-acceptee', w.width, theme.key);
  346 |                     await partnerStep(data, orderId, 'PREPARER');
  347 |                     await stepReached(page, orderId, 'EN_PREPARATION');
  348 |                     await settle(page);
  349 |                     await checkLayout(page, w.width, w.phone, 'suivi : en préparation');
  350 |                     await shot(page, 'suivi-preparation', w.width, theme.key);
  351 |                     await partnerStep(data, orderId, 'PRETE');
  352 |                     await stepReached(page, orderId, 'PRETE');
  353 |                     const cases = page.getByTestId('case-code');
  354 |                     await expect(cases).toHaveCount(4, { timeout: 30_000 });
  355 |                     await expect(page.getByTestId('code-remise')).toContainText('Montrez ce code à la remise');
  356 |                     const code = (await cases.allInnerTexts()).map((t) => t.trim()).join('');
  357 |                     expect(code, 'code de quatre chiffres').toMatch(/^\d{4}$/);
  358 |                     await settle(page);
  359 |                     await checkLayout(page, w.width, w.phone, 'code de remise');
  360 |                     await shot(page, 'code', w.width, theme.key);
  361 |                     // Lien de l'avis « commande prête » (?comptoir=1) : le code s'ouvre en très grand (idée 11), sans copie
  362 |                     await page.goto(`/orders/${orderId}?comptoir=1`, { waitUntil: 'load' });
  363 |                     const counter = page.getByTestId('mode-comptoir');
  364 |                     await expect(counter).toBeVisible({ timeout: 30_000 });
  365 |                     await expect(counter).toContainText(code.split('').join(''));
  366 |                     await expect(counter).toHaveCSS('user-select', 'none');
> 367 |                     expect(page.url(), 'le code ne passe jamais par l’adresse').not.toContain(code);
      |                                                                                     ^ Error: le code ne passe jamais par l’adresse
  368 |                     await settle(page);
  369 |                     await checkLayout(page, w.width, w.phone, 'mode comptoir');
  370 |                     await shot(page, 'mode-comptoir', w.width, theme.key, false);
  371 |                     await counter.getByRole('button', { name: 'Fermer' }).click();
  372 |                     await expect(counter).toHaveCount(0);
  373 |                     await partnerStep(data, orderId, 'REMETTRE', { code });
  374 |                     await stepReached(page, orderId, 'REMISE');
  375 |                     await expect(page.getByTestId('code-remise')).toHaveCount(0);
  376 |                     await settle(page);
  377 |                     await checkLayout(page, w.width, w.phone, 'suivi : retirée');
  378 |                     await shot(page, 'suivi-retiree', w.width, theme.key);
  379 | 
  380 |                     // 10. Annulation d'une commande payable à la remise (aucun paiement)
  381 |                     const made = await context.request.post(`${APP_URL}/api/orders/create`, {
  382 |                         headers: { 'Idempotency-Key': `l12b-${randomUUID()}` },
  383 |                         data: { venueId: data.venueId, mode: 'RETRAIT', payment: 'DIFFERE', items: [{ productId: data.products.mafe, quantity: 1 }] },
  384 |                     });
  385 |                     const madeBody = await made.json() as { order?: { id?: string } };
  386 |                     expect(made.status(), `commande à annuler : ${JSON.stringify(madeBody)}`).toBe(201);
  387 |                     const second = String(madeBody.order?.id);
  388 |                     await page.goto(`/orders/${second}`, { waitUntil: 'load' });
  389 |                     await page.getByRole('button', { name: 'Annuler la commande' }).click();
  390 |                     await expect(page.getByRole('alertdialog', { name: 'Annuler la commande ?' })).toBeVisible();
  391 |                     await settle(page);
  392 |                     await checkLayout(page, w.width, w.phone, 'annulation');
  393 |                     await shot(page, 'annulation', w.width, theme.key, false);
  394 |                     await page.getByRole('button', { name: 'Oui, annuler' }).click();
  395 |                     await expect(page.getByRole('button', { name: 'Annuler la commande' })).toHaveCount(0, { timeout: 20_000 });
  396 |                     await settle(page);
  397 |                     await checkLayout(page, w.width, w.phone, 'commande annulée');
  398 |                     await shot(page, 'annulee', w.width, theme.key);
  399 | 
  400 |                     // 10 bis. Commande payable à la remise, acceptée : lien de l'avis « commande acceptée » (?payer=solde), le
  401 |                     // panneau du solde s'ouvre au montant relu en base (idée 12)
  402 |                     const third = await context.request.post(`${APP_URL}/api/orders/create`, {
  403 |                         headers: { 'Idempotency-Key': `l12b-${randomUUID()}` },
  404 |                         data: { venueId: data.venueId, mode: 'RETRAIT', payment: 'DIFFERE', items: [{ productId: data.products.mafe, quantity: 1 }] },
  405 |                     });
  406 |                     const thirdBody = await third.json() as { order?: { id?: string } };
  407 |                     expect(third.status(), `commande payable à la remise : ${JSON.stringify(thirdBody)}`).toBe(201);
  408 |                     const accepted = String(thirdBody.order?.id);
  409 |                     await partnerStep(data, accepted, 'ACCEPTER');
  410 |                     await page.goto(`/orders/${accepted}?payer=solde`, { waitUntil: 'load' });
  411 |                     const balance = page.getByTestId('solde');
  412 |                     await expect(balance.getByTestId('paiement-solde')).toBeVisible({ timeout: 30_000 });
  413 |                     await settle(page);
  414 |                     await checkLayout(page, w.width, w.phone, 'solde depuis l’avis');
  415 |                     await shot(page, 'solde-depuis-avis', w.width, theme.key, false); // écran visible : le panneau amené à l'écran (en-tête fixe)
  416 | 
  417 |                     // 11. Mes commandes (heure estimée rappelée pour la commande en cours : idée 10)
  418 |                     await page.goto('/orders', { waitUntil: 'load' });
  419 |                     await expect(page.locator(`[data-commande="${orderId}"]`).first()).toBeVisible({ timeout: 30_000 });
  420 |                     await expect(page.locator(`[data-commande="${accepted}"]`).getByTestId('heure-estimee-liste')).toContainText(/Prête (demain )?vers \d{1,2} h/);
  421 |                     await expect(page.getByRole('link', { name: /Commander à nouveau/ }).or(page.getByRole('button', { name: /Commander à nouveau/ })).first()).toBeVisible();
  422 |                     await settle(page);
  423 |                     await checkLayout(page, w.width, w.phone, 'Mes commandes');
  424 |                     await shot(page, 'mes-commandes', w.width, theme.key);
  425 |                     const undo = await context.request.post(`${APP_URL}/api/orders/${accepted}/cancel`, { data: {} });
  426 |                     expect(undo.status(), `annulation de la commande acceptée : ${await undo.text()}`).toBe(200);
  427 | 
  428 |                     // 12. Fermeture exceptionnelle annoncée sur la carte (idée 9), premier créneau proposé ; levée ensuite
  429 |                     const { data: closure, error: cErr } = await serviceClient().from('venue_closures')
  430 |                         .insert({ venue_id: data.venueId, starts_at: dakarQuarter(-60), ends_at: `${dakarQuarter(24 * 60).slice(0, 10)} 18:00`, reason: 'Fermeture des captures (lot 12b)' })
  431 |                         .select('id').single();
  432 |                     if (cErr || !closure) throw new Error(`[l12b] fermeture : ${cErr?.message}`);
  433 |                     try {
  434 |                         await page.goto(`/restaurants/${data.venueId}/menu`, { waitUntil: 'load' });
  435 |                         await expect(page.getByText(/^Fermé exceptionnellement jusqu’au \d{2}\/\d{2} à 18 h — commandez pour plus tard$/).first()).toBeVisible({ timeout: 30_000 });
  436 |                         // Carte alignée sur le devis du 12c : premier créneau = fin de la fermeture + préparation (25 min) → 18 h 25 ;
  437 |                         // au quart d'heure : 18 h 30
  438 |                         await expect(page.getByTestId('fermeture-exceptionnelle').first()).toContainText('Première heure possible : Demain à 18 h 30');
  439 |                         await expect(page.getByText('Ouvert maintenant', { exact: true })).toHaveCount(0);
  440 |                         await settle(page);
  441 |                         await checkLayout(page, w.width, w.phone, 'fermeture exceptionnelle');
  442 |                         await shot(page, 'fermeture', w.width, theme.key, false);
  443 |                     } finally {
  444 |                         await serviceClient().from('venue_closures').update({ cancelled_at: new Date().toISOString() }).eq('id', String(closure.id));
  445 |                     }
  446 |                 }
  447 |             } finally {
  448 |                 await context.close();
  449 |             }
  450 |         } finally {
  451 |             await releaseOrdersService(`${WHO} (${theme.key})`, superadmin);
  452 |         }
  453 |     });
  454 | }
  455 | 
```