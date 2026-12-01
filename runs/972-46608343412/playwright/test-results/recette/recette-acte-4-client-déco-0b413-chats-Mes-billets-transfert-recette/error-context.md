# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 4 [client] : découverte, fiche, refus direct, inscription depuis l’achat, achats, Mes billets, transfert
- Location: e2e/recette.spec.ts:563:5

# Error details

```
Error: billet TCK-20261201-6A9CB39192 : « Disponible hors ligne »

expect(locator).toHaveAttribute(expected) failed

Locator:  locator('li, article').filter({ hasText: 'TCK-20261201-6A9CB39192' }).last().locator('[data-ev-offline-state]')
Expected: "available"
Received: "missing"
Timeout:  60000ms

Call log:
  - billet TCK-20261201-6A9CB39192 : « Disponible hors ligne » locator('li, article').filter({ hasText: 'TCK-20261201-6A9CB39192' }).last().locator('[data-ev-offline-state]') with timeout 60000ms
  - waiting for locator('li, article').filter({ hasText: 'TCK-20261201-6A9CB39192' }).last().locator('[data-ev-offline-state]')
    123 × locator resolved to <p role="status" aria-atomic="true" data-ev-offline-state="missing" class="flex items-start gap-2 rounded-xl border px-3 py-2 text-sm font-medium leading-snug bg-warning-soft text-warning-text border-warning-border">…</p>
        - unexpected value "missing"

```

```yaml
- status: Ouvrez ce billet avec du réseau avant d’arriver
```

# Test source

```ts
  557 |         expect(r.pin, 'PIN affiché à sa génération').toMatch(/^\d{4,8}$/);
  558 |         await dialog.getByRole('button', { name: /^j’ai noté le code$/i }).click();
  559 |         await expect(partner.getByText(/un code est en place/i)).toBeVisible();
  560 |     });
  561 | });
  562 | 
  563 | test('acte 4 [client] : découverte, fiche, refus direct, inscription depuis l’achat, achats, Mes billets, transfert', async ({ browser }, testInfo) => {
  564 |     const client = await asNew(browser, testInfo, 'C1');
  565 |     const standard = (): RegExp => /ajouter un billet standard/i;
  566 | 
  567 |     await test.step('visiteur : recherche, ville, fiche avec programme et infos pratiques (A15), catégories hors ligne absentes', async () => {
  568 |         await client.goto('/explore');
  569 |         await client.getByLabel(/^rechercher un événement/i).fill(r.e1.title);
  570 |         await client.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
  571 |         await expect(client.getByRole('link', { name: /Nuit du Sabar/ }), 'recherche : un autre événement de Dakar disparaît').toHaveCount(0);
  572 |         // Design 1b : catalogue d'Explorer en cache 60 s (servi périmé une fois puis renouvelé) : l'événement publié à l'acte
  573 |         // précédent peut manquer au plus une minute ; la page est rechargée (filtres gardés dans l'adresse) jusqu'à 90 s.
  574 |         const e1Link = client.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).first();
  575 |         await expect(async () => {
  576 |             if (await e1Link.count() === 0) await client.reload();
  577 |             await expect(e1Link).toBeVisible({ timeout: 5_000 });
  578 |         }, 'recherche : l’événement publié apparaît (cache de 60 s)').toPass({ timeout: 90_000, intervals: [5_000, 10_000, 15_000] });
  579 |         await e1Link.click();
  580 |         await client.waitForURL(new RegExp(`/events/${r.e1.id}`));
  581 |         await expect(client.getByRole('heading', { level: 1, name: r.e1.title })).toBeVisible();
  582 | 
  583 |         await expect(client.getByRole('heading', { name: /^programme$/i }), 'A15 : section Programme').toBeVisible();
  584 |         await expect(client.getByText(PROGRAM.title, { exact: true }), 'A15 : ligne du programme').toBeVisible();
  585 |         await expect(client.getByText(PROGRAM.participant), 'A15 : artiste du programme').toBeVisible();
  586 |         await expect(client.getByRole('heading', { name: /^lieu et accès$/i }), 'A15 : section des infos pratiques').toBeVisible();
  587 |         // Design 1b : l'adresse est affichée avec la ville (« 12, route de la Corniche, Ngor · Dakar ») : texte contenu
  588 |         await expect(client.getByText(PRACTICAL.address).first(), `A15 : info pratique « ${PRACTICAL.address} »`).toBeVisible();
  589 |         for (const text of [PRACTICAL.access, PRACTICAL.parking, PRACTICAL.rules]) {
  590 |             await expect(client.getByText(text, { exact: true }), `A15 : info pratique « ${text} »`).toBeVisible();
  591 |         }
  592 | 
  593 |         await expect(client.getByRole('button', { name: standard() }), 'Standard en vente en ligne').toBeVisible();
  594 |         await expect(client.getByRole('button', { name: /ajouter un billet découverte/i }), 'Découverte en vente en ligne').toBeVisible();
  595 |         await expect(client.getByRole('button', { name: /ajouter un billet sur place/i }), 'Sur place absente de la vente en ligne').toHaveCount(0);
  596 |         await expect(client.getByRole('button', { name: /ajouter un billet invitations/i }), 'Invitations absente de la vente en ligne').toHaveCount(0);
  597 |         await expect(client.getByRole('heading', { name: 'Sur place', exact: true }), 'Sur place absente de la fiche').toHaveCount(0);
  598 |     });
  599 | 
  600 |     await test.step('inscription depuis l’achat : numéro, code, profil, retour sur la fiche', async () => {
  601 |         await client.getByRole('button', { name: standard() }).click();
  602 |         await client.getByRole('button', { name: /^acheter 1 billet \(/i }).click();
  603 |         await client.waitForURL(/\/login\?redirect=/);
  604 |         await client.getByRole('link', { name: /^créer un compte client$/i }).click();
  605 |         await client.waitForURL(/\/register\?redirect=/);
  606 |         const seen = await smsSeen(r.c1.phone);
  607 |         await client.locator('#inscription-telephone').fill(r.c1.local);
  608 |         await client.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
  609 |         await expect(client.getByText(/^code reçu par sms$/i)).toBeVisible();
  610 |         await fillOtp(client, await smsCode(r.c1.phone, seen, 'inscription du client'));
  611 |         await client.getByLabel(/^prénom/i).fill(r.c1.firstName);
  612 |         await client.getByLabel(/^nom/i).fill('Recette');
  613 |         await client.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
  614 |         await client.getByRole('button', { name: /^créer mon compte$/i }).click();
  615 |         await client.waitForURL(new RegExp(`/events/${r.e1.id}`), { timeout: 30_000 });
  616 |     });
  617 | 
  618 |     await test.step('appel direct de l’API sur une catégorie non vendue en ligne : refus 400', async () => {
  619 |         const { data, error } = await serviceClient().from('users').select('id').in('phone', [r.c1.phone, r.c1.phone.slice(1)]).single();
  620 |         if (error || !data) throw new Error(`[e2e] compte de C1 : ${error?.message ?? 'introuvable'}`);
  621 |         r.c1.userId = String(data.id);
  622 |         const refused = await client.evaluate(async ({ eventId, categoryId, phone, key }) => {
  623 |             const res = await fetch('/api/checkout', {
  624 |                 method: 'POST',
  625 |                 headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
  626 |                 body: JSON.stringify({ eventId, items: [{ categoryId, quantity: 1 }], operator: 'WAVE', payerPhone: phone }),
  627 |             });
  628 |             return { status: res.status, body: (await res.json()) as { code?: string; problems?: Array<{ code?: string }> } };
  629 |         }, { eventId: r.e1.id, categoryId: r.e1.categories['Sur place'], phone: r.c1.local, key: `recette-${randomUUID()}` });
  630 |         expect(refused.status, `achat direct refusé : ${JSON.stringify(refused.body)}`).toBe(400);
  631 |         expect(refused.body.problems?.map((p) => p.code), `motif du refus : ${JSON.stringify(refused.body)}`).toEqual(['CATEGORY_NOT_SOLD_ONLINE']);
  632 |     });
  633 | 
  634 |     await test.step('achat de 2 Standard, puis achat gratuit', async () => {
  635 |         const [std1, std2] = await buyThroughUi(client, r.e1.id, 'Standard', 2, r.c1.local);
  636 |         r.tickets.std1 = std1;
  637 |         r.tickets.std2 = std2;
  638 | 
  639 |         await Promise.all([client.waitForResponse((res) => pathOf(res.url()) === '/api/auth/me'), client.goto(`/events/${r.e1.id}`)]); // session lue : sinon « Réserver » renvoie à la connexion (app/events/[id]/page.tsx:619)
  640 |         await client.getByRole('button', { name: /ajouter un billet découverte/i }).click();
  641 |         await client.getByRole('button', { name: /^réserver 1 billet gratuit$/i }).click();
  642 |         await client.waitForURL(/\/tickets(\?|$)/);
  643 |         const free = await ticketsOf(r.e1.id, r.c1.userId, r.e1.categories['Découverte']);
  644 |         expect(free.length, 'un billet gratuit émis').toBe(1);
  645 |         r.tickets.free = free[0];
  646 |     });
  647 | 
  648 |     await test.step('Mes billets, service worker autorisé : codes de la veille enregistrés, lot relevé avant le transfert', async () => {
  649 |         const context = await openAnonymousContext(browser, testInfo, 'clair', { storageState: await client.context().storageState(), serviceWorkers: 'allow' });
  650 |         const sw = adopt('C1-hors-ligne', context, await context.newPage());
  651 |         const [n1, n2, nFree] = await ticketNumbers([r.tickets.std1, r.tickets.std2, r.tickets.free]);
  652 |         Object.assign(r.numbers, { std1: n1, std2: n2, free: nFree });
  653 |         await sw.goto('/tickets');
  654 |         for (const number of [n1, n2, nFree]) {
  655 |             const card = sw.locator('li, article').filter({ hasText: number }).last();
  656 |             await expect(card, `carte du billet ${number} dans Mes billets`).toBeVisible({ timeout: 45_000 });
> 657 |             await expect(card.locator('[data-ev-offline-state]'), `billet ${number} : « Disponible hors ligne »`).toHaveAttribute('data-ev-offline-state', 'available', { timeout: 60_000 });
      |                                                                                                                   ^ Error: billet TCK-20261201-6A9CB39192 : « Disponible hors ligne »
  658 |         }
  659 |         const lots = await readStoredLots(sw, r.tickets.std2);
  660 |         expect(lots.length, 'lot du billet à transférer dans IndexedDB').toBe(1);
  661 |         r.oldLot = lots[0];
  662 |     });
  663 | 
  664 |     await test.step('transfert du 2e billet au second client, acceptation', async () => {
  665 |         const recipient = verifyHolderPhone('client-bis');
  666 |         console.log(`[e2e][recette] numéro du second client ${recipient.changed ? 'marqué vérifié' : 'déjà vérifié'}`);
  667 |         await client.goto('/tickets');
  668 |         const card = client.locator('li, article').filter({ hasText: r.numbers.std2 }).last();
  669 |         // Lot 9 bis (R66, §20) : prix et frais de service lus tels que le serveur les sert à la carte
  670 |         const served = await client.evaluate(async (id) => {
  671 |             const res = await fetch('/api/tickets', { cache: 'no-store' });
  672 |             const body = (await res.json()) as { tickets?: Array<{ id: string; price?: number; serviceFee?: number }> };
  673 |             return (body.tickets ?? []).find((t) => t.id === id) ?? null;
  674 |         }, r.tickets.std2);
  675 |         expect(served?.price, 'prix du billet servi à la carte').toBe(6000);
  676 |         await expect(definition(card, 'Prix'), 'prix sur la carte (R66)').toHaveText(fcfa(6000));
  677 |         const fee = Number(served?.serviceFee ?? 0);
  678 |         if (fee > 0) await expect(definition(card, 'Frais de service'), 'frais de service sur la carte (R66)').toHaveText(fcfa(fee));
  679 |         else await expect(card.locator('dt', { hasText: /^Frais de service$/ }), 'aucun frais servi, aucune ligne de frais').toHaveCount(0);
  680 | 
  681 |         await card.getByRole('button', { name: /^transférer$/i }).click();
  682 |         const dialog = client.getByRole('dialog', { name: /^transférer ce billet$/i });
  683 |         await expect(dialog).toBeVisible();
  684 |         await dialog.getByLabel(/^numéro de téléphone du destinataire/i).fill(r.bisPhone);
  685 |         // Lot 9 bis (R57, B35) : sans mot de passe saisi depuis moins de 10 min, refus, boîte « mot de passe », puis le
  686 |         // même transfert repart ; les saisies de C1 sont effacées d'abord pour que l'étape ne dépende pas de l'heure
  687 |         await clearPasswordConfirmations(r.c1.userId);
  688 |         const refused = await expectRoute(client, 'POST', `/api/tickets/${r.tickets.std2}/transfer`, () => dialog.getByRole('button', { name: /^envoyer le billet$/i }).click(), 403, 'transfert sans mot de passe récent');
  689 |         expect(refused.code, 'refus du transfert (R57)').toBe('PASSWORD_CONFIRMATION_REQUIRED');
  690 |         const confirmBox = client.getByRole('dialog', { name: /^confirmez votre mot de passe$/i });
  691 |         await expect(confirmBox, 'boîte « mot de passe » ouverte par le refus').toBeVisible();
  692 |         await confirmBox.getByLabel(/^mot de passe/i).fill(TEST_PASSWORD);
  693 |         const resent = client.waitForResponse((res) => res.request().method() === 'POST' && pathOf(res.url()) === `/api/tickets/${r.tickets.std2}/transfer`);
  694 |         await expectRoute(client, 'POST', '/api/account/password-confirm', () => confirmBox.getByRole('button', { name: /^confirmer$/i }).click(), 200, 'mot de passe confirmé');
  695 |         const resentRes = await resent;
  696 |         expect(resentRes.status(), `transfert relancé après la confirmation : ${(await resentRes.text()).slice(0, 300)}`).toBe(200);
  697 |         await dialog.getByRole('button', { name: /^terminer$/i }).click();
  698 | 
  699 |         const bis = await asRole(browser, testInfo, 'fumee-client-bis');
  700 |         await bis.goto('/tickets?tab=recus');
  701 |         const offer = bis.locator('li, article, section').filter({ hasText: r.e1.title }).filter({ has: bis.getByRole('button', { name: /^accepter le billet$/i }) }).last();
  702 |         await offer.getByRole('button', { name: /^accepter le billet$/i }).click();
  703 |         const confirm = bis.getByRole('dialog').or(bis.getByRole('alertdialog'));
  704 |         await expect(confirm).toBeVisible();
  705 |         await expectRoute(bis, 'POST', /^\/api\/tickets\/transfers\/[^/]+\/claim$/, () => confirm.getByRole('button', { name: /^accepter le billet$/i }).click(), 200, 'acceptation du transfert');
  706 |     });
  707 | 
  708 |     await test.step('le second client achète 2 Standard ; C1 achète un billet de E2', async () => {
  709 |         const bis = known('fumee-client-bis');
  710 |         const [shown, blocked] = await buyThroughUi(bis, r.e1.id, 'Standard', 2, r.bisPhone);
  711 |         r.tickets.refundShown = shown;
  712 |         r.tickets.refundBlocked = blocked;
  713 |         const [nShown, nBlocked] = await ticketNumbers([shown, blocked]);
  714 |         Object.assign(r.numbers, { refundShown: nShown, refundBlocked: nBlocked });
  715 |         const [e2Ticket] = await buyThroughUi(client, r.e2.id, 'Standard', 1, r.c1.local);
  716 |         r.tickets.e2 = e2Ticket;
  717 |     });
  718 | 
  719 |     await test.step('invariants (a) à (t)', async () => {
  720 |         await assertInvariants('recette-client');
  721 |     });
  722 | });
  723 | 
  724 | test('acte 5 [contrôleur] : activation, caisse, scan en ligne et hors ligne, ancien code, saisie manuelle, guichet, reprise, clôture', async ({ browser }, testInfo) => {
  725 |     const page = await asNew(browser, testInfo, 'K1', { probe: true });
  726 |     const client = known('C1');
  727 |     const sw = known('C1-hors-ligne');
  728 |     const receiptTo = local('75');
  729 | 
  730 |     await test.step('activation du compte par le code du SMS d’invitation', async () => {
  731 |         await page.goto(`/controller/setup?phone=${encodeURIComponent(r.k1.phone)}`);
  732 |         await expect(page.getByRole('heading', { level: 1, name: /^activer votre compte contrôleur$/i })).toBeVisible();
  733 |         await fillOtp(page, await smsCode(r.k1.phone, new Set(), 'invitation du contrôleur'));
  734 |         await page.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
  735 |         await page.getByLabel(/^confirmer le mot de passe/i).fill(TEST_PASSWORD);
  736 |         await page.getByRole('button', { name: /^activer mon compte$/i }).click();
  737 |         await page.waitForURL(/\/controller\/scanner/, { timeout: 30_000 });
  738 |     });
  739 | 
  740 |     await test.step('ouverture du contrôle à sa porte et de la caisse', async () => {
  741 |         await openScanner(page, r.e1.title);
  742 |         await openTab(page, /^caisse$/i);
  743 |         await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
  744 |         const dialog = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
  745 |         await expect(dialog).toBeVisible();
  746 |         await dialog.getByLabel(/^fonds de caisse/i).fill('5000');
  747 |         // Lot 9 bis (R42, A11) : PIN du régisseur obligatoire, celui généré par P1 à l'acte 3
  748 |         await dialog.getByLabel(/^code pin du régisseur/i).fill(r.pin);
  749 |         await expectRoute(page, 'POST', '/api/controller/shifts/open', () => dialog.getByRole('button', { name: /^ouvrir la caisse$/i }).click(), 200, 'ouverture de la caisse');
  750 |         await openTab(page, /^contrôle$/i);
  751 |         await videoPlaying(page, 'retour au contrôle après l’ouverture de la caisse');
  752 |     });
  753 | 
  754 |     await test.step('scan en ligne du billet gratuit, code du porteur', async () => {
  755 |         await expectScan(page, await livePayload(client, r.tickets.free), 'billet gratuit en ligne', 'valid');
  756 |         expect(await ticketStatus(r.tickets.free), 'billet gratuit composté').toBe('UTILISE');
  757 |     });
```