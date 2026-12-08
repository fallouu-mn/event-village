# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 2 [partenaire] [admin] : inscription avec pièces, validation, E1 et ses canaux, soumission, publication, E2
- Location: e2e/recette.spec.ts:369:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tr').filter({ hasText: 'Recette Productions 00.37.44' }).getByRole('button', { name: /^dossier$/i })

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e2]:
    - complementary [ref=f1e4]:
      - generic [ref=f1e5]:
        - link "Event Village, accueil" [ref=f1e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f1e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f1e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f1e16]:
        - generic [ref=f1e17]: Administration
        - link "Tableau de bord" [ref=f1e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f1e29]:
          - paragraph [ref=f1e30]: Gestion
          - generic [ref=f1e31]:
            - link "Événements" [ref=f1e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f1e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f1e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f1e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f1e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f1e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f1e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f1e69]:
          - paragraph [ref=f1e70]: Finances
          - generic [ref=f1e71]:
            - link "Finance" [ref=f1e72] [cursor=pointer]:
              - /url: /admin/finance
            - link "Abonnements" [ref=f1e76] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f1e80] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f1e85]:
          - paragraph [ref=f1e86]: Engagement
          - generic [ref=f1e87]:
            - link "Parrainage" [ref=f1e88] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f1e93] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f1e98] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f1e102]:
          - paragraph [ref=f1e103]: Système
          - generic [ref=f1e104]:
            - link "Réglages" [ref=f1e105] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f1e110] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f1e116] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f1e121] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f1e128] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f1e136] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f1e142] [cursor=pointer]:
          - /url: /
      - generic [ref=f1e147]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f1e148] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f1e150]: ES
          - generic [ref=f1e151]:
            - generic [ref=f1e152]: Elhadji SuperAdmin
            - generic [ref=f1e153]: Super-administrateur
        - generic [ref=f1e154]:
          - button "Se déconnecter" [ref=f1e155] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f1e160] [cursor=pointer]':
            - generic [ref=f1e161]: "Mode d'affichage :"
            - generic [ref=f1e162]: passer en mode sombre
    - generic [ref=f1e168]:
      - banner [ref=f1e169]:
        - link "Rechercher un événement…" [ref=f1e171] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f1e176]:
          - button "Notifications, 70 non lues" [ref=f1e178] [cursor=pointer]:
            - generic [ref=f1e182]: "70"
          - button "Elhadji SuperAdmin" [ref=f1e184] [cursor=pointer]:
            - generic [aria-hidden] [ref=f1e185]: ES
      - main [ref=f1e187]:
        - generic [ref=f1e189]:
          - generic [ref=f1e191]:
            - generic [ref=f1e192]:
              - heading "Tableau de bord" [level=1] [ref=f1e193]
              - paragraph [ref=f1e194]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f1e195]:
              - status [ref=f1e196]: Mis à jour à 00:37
              - button "Actualiser" [ref=f1e198] [cursor=pointer]
          - region [ref=f1e206]:
            - heading "À faire aujourd’hui" [level=2] [ref=f1e207]
            - list [ref=f1e208]:
              - listitem [ref=f1e209]:
                - paragraph [ref=f1e215]: "Argent qui attend : 4 versements à reprendre, aucune créance"
                - paragraph [ref=f1e216]: 75 600 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir l’argent qui attend" [ref=f1e217] [cursor=pointer]:
                  - /url: "#argent-qui-attend"
              - listitem [ref=f1e222]:
                - paragraph [ref=f1e229]: 4 événements à valider
                - paragraph [ref=f1e230]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f1e231] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f1e236]:
                - paragraph [ref=f1e243]: 1 candidature de partenaire
                - paragraph [ref=f1e244]: Inscriptions avec leurs pièces justificatives.
                - link "Examiner les candidatures" [ref=f1e245] [cursor=pointer]:
                  - /url: /admin/dashboard?partenaires=EN_ATTENTE#partenaires
              - listitem [ref=f1e250]:
                - paragraph [ref=f1e257]: 1 événement suspendu à décider
                - paragraph [ref=f1e258]: "1 à venir : réactivez-le ou annulez-le."
                - link "Voir les événements suspendus" [ref=f1e259] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f1e264]:
                - paragraph [ref=f1e270]: 1 écart de caisse à valider
                - paragraph [ref=f1e271]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f1e272] [cursor=pointer]:
                  - /url: /partner/events/c79021a2-efa5-4689-9476-eabbb32bde42?tab=caisse
              - listitem [ref=f1e277]:
                - paragraph [ref=f1e282]: 1 envoi en échec aujourd’hui
                - paragraph [ref=f1e283]: SMS, emails ou notifications qui ne sont pas partis.
                - link "Voir les envois en échec" [ref=f1e284] [cursor=pointer]:
                  - /url: /admin/notifications?status=FAILED
            - list "À jour" [ref=f1e289]:
              - listitem [ref=f1e290]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=f1e295]:
            - heading "Argent qui attend" [level=2] [ref=f1e296]
            - list [ref=f1e297]:
              - listitem [ref=f1e298]:
                - paragraph [ref=f1e304]: 4 versements à reprendre
                - paragraph [ref=f1e305]: 75 600 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=f1e306] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f1e311]:
                - paragraph [ref=f1e320]: 4 remboursements à verser
                - paragraph [ref=f1e321]: 75 600 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=f1e322] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
            - list "À jour" [ref=f1e327]:
              - listitem [ref=f1e328]: "Créances : aucune"
          - region [ref=f1e332]:
            - heading "Indicateurs" [level=2] [ref=f1e333]
            - generic [ref=f1e334]:
              - generic [ref=f1e335]:
                - paragraph [ref=f1e337]: Gagné par Event Village
                - paragraph [ref=f1e341]: 59 636,84 F CFA
                - paragraph [ref=f1e342]: Ce mois-ci, du 1er au 8 décembre 2026. Détail sur la page Finance.
              - generic [ref=f1e343]:
                - paragraph [ref=f1e345]: Encaissé ce mois-ci
                - paragraph [ref=f1e350]: 2 074 875 F CFA
                - paragraph [ref=f1e351]: Paiements en ligne, frais de service compris.
              - generic [ref=f1e352]:
                - paragraph [ref=f1e354]: Partenaires validés
                - paragraph [ref=f1e360]: "6"
                - paragraph [ref=f1e361]: sur 7 inscrits
              - generic [ref=f1e362]:
                - paragraph [ref=f1e364]: Utilisateurs inscrits
                - paragraph [ref=f1e371]: "45"
                - paragraph [ref=f1e372]: 0 ambassadeur(s) actif(s)
          - region [ref=f1e373]:
            - generic [ref=f1e374]:
              - heading "Candidatures des partenaires" [level=2] [ref=f1e375]
              - paragraph [ref=f1e376]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=f1e378]:
              - tab "En attente" [active] [selected] [ref=f1e379] [cursor=pointer]
              - tab "Validés" [ref=f1e381] [cursor=pointer]
              - tab "Refusés" [ref=f1e383] [cursor=pointer]
              - tab "Tous" [ref=f1e385] [cursor=pointer]
            - tabpanel "En attente" [ref=f1e387]:
              - status "Chargement des partenaires" [ref=f1e388]
          - region [ref=f1e392]:
            - heading "Raccourcis" [level=2] [ref=f1e393]
            - generic [ref=f1e394]:
              - link "Parrainage et ambassadeurs" [ref=f1e395] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f1e401] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f1e406] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f1e413]:
    - generic [ref=f1e419]:
      - paragraph [ref=f1e420]: Erreur
      - paragraph [ref=f1e421]: Impossible d'actualiser les données du tableau de bord d'administration.
    - button "Réessayer" [ref=f1e422] [cursor=pointer]
    - button "Fermer le message" [ref=f1e423] [cursor=pointer]
  - alert [ref=f1e428]
```

# Test source

```ts
  312 |         .catch((err: unknown) => ({ status: 0, json: { error: err instanceof Error ? err.message : String(err) } }));
  313 |     if (balance.status !== 200) problems.push(`solde du faux SamirPay non rétabli : ${JSON.stringify(balance)}`);
  314 |     for (const { who, guard } of opened) {
  315 |         const seen = [...guard.blockingIssues(), ...guard.nonBlockingIssues()];
  316 |         if (seen.length > 0) console.log(`[e2e][recette] ${who} — observations du navigateur (non bloquantes) :\n${seen.join('\n')}`);
  317 |     }
  318 |     for (const c of Array.from(new Set(opened.map((o) => o.context)))) await c.close();
  319 |     if (problems.length > 0) throw new Error(`[e2e][recette] remise en état incomplète :\n${problems.join('\n')}`);
  320 | });
  321 | 
  322 | test('acte 1 [admin] : délai de garde coupé à l’écran, motif exigé, historique ; un ADMIN est refusé', async ({ browser }, testInfo) => {
  323 |     for (const key of [HOLD_KEY, SCAN_WINDOW_KEY]) previousSettings.set(key, await settingValue(key));
  324 |     const page = await asRole(browser, testInfo, 'fumee-superadmin');
  325 |     const hold = 'Délai de garde des ventes';
  326 |     const holdReason = `Recette ${STAMP} : fonds disponibles dès le paiement`;
  327 | 
  328 |     await test.step('motif exigé, puis réglage enregistré et historisé', async () => {
  329 |         await page.goto('/admin/finance-settings');
  330 |         const row = settingRow(page, hold);
  331 |         await row.getByRole('button', { name: `Modifier ${hold}` }).click();
  332 |         await row.getByLabel(/^nouvelle valeur/i).selectOption('false');
  333 |         await row.getByRole('button', { name: /^vérifier et enregistrer$/i }).click();
  334 |         await expect(row.getByText(/indiquez le motif/i), 'sans motif, rien n’est envoyé').toBeVisible();
  335 |         await row.getByRole('button', { name: /^annuler$/i }).click();
  336 | 
  337 |         const edited = await editSetting(page, hold, (l) => l.getByLabel(/^nouvelle valeur/i).selectOption('false'), holdReason);
  338 |         await saveSetting(page, hold, edited, 'Désactivé');
  339 |         await expect(page.getByRole('listitem').filter({ hasText: holdReason }), 'motif dans l’historique des modifications').toBeVisible();
  340 |         expect(await settingValue(HOLD_KEY), `${HOLD_KEY} en base`).toBe(false);
  341 |     });
  342 | 
  343 |     await test.step('fenêtre de scan portée à 24 h (billet et contrôle de la veille)', async () => {
  344 |         const label = 'Ouverture du contrôle avant le début';
  345 |         const row = await editSetting(page, label, (l) => l.getByLabel(/^nouvelle valeur/i).fill('24'), `Recette ${STAMP} : contrôle ouvert la veille`);
  346 |         await saveSetting(page, label, row, '24 h');
  347 |         expect(await settingValue(SCAN_WINDOW_KEY), `${SCAN_WINDOW_KEY} en base`).toBe(24);
  348 |     });
  349 | 
  350 |     await test.step('un ADMIN lit les réglages sans « Modifier » (R51), sa modification envoyée directement est refusée', async () => {
  351 |         const admin = await asRole(browser, testInfo, 'admin');
  352 |         await admin.goto('/admin/finance-settings');
  353 |         await expect(admin.getByText(/^lecture seule : seul un super-administrateur peut modifier ces réglages\./i), 'lecture seule annoncée (finition 3b, E-37 ; design 1c : rôle nommé « super-administrateur »)').toBeVisible();
  354 |         await expect(settingRow(admin, hold).getByText('Désactivé', { exact: true }), 'réglage lu par un ADMIN').toBeVisible();
  355 |         await expect(admin.getByRole('button', { name: /^modifier /i }), 'aucun bouton « Modifier » sans le droit (R51, B34)').toHaveCount(0);
  356 |         // Le serveur reste juge : la même modification envoyée sans l'écran est refusée
  357 |         const status = await admin.evaluate(async (key) => {
  358 |             const res = await fetch('/api/admin/finance-settings', {
  359 |                 method: 'PUT', headers: { 'Content-Type': 'application/json' },
  360 |                 body: JSON.stringify({ key, value: true, reason: 'Tentative d’un ADMIN sans le droit' }),
  361 |             });
  362 |             return res.status;
  363 |         }, HOLD_KEY);
  364 |         expect(status, 'modification par un ADMIN').toBe(403);
  365 |         expect(await settingValue(HOLD_KEY), `${HOLD_KEY} inchangé après le refus`).toBe(false);
  366 |     });
  367 | });
  368 | 
  369 | test('acte 2 [partenaire] [admin] : inscription avec pièces, validation, E1 et ses canaux, soumission, publication, E2', async ({ browser }, testInfo) => {
  370 |     const partner = await asNew(browser, testInfo, 'P1');
  371 |     const admin = await asRole(browser, testInfo, 'fumee-superadmin');
  372 | 
  373 |     await test.step('inscription du partenaire : formulaire, 2 pièces, code SMS', async () => {
  374 |         await partner.goto('/partner/register');
  375 |         await partner.locator('#partenaire-raison-sociale').fill(r.p1.company); await partner.locator('#partenaire-enseigne').fill(`${r.p1.company} (enseigne)`); // carte B3 : nom commercial obligatoire
  376 |         await partner.locator('#partenaire-description').fill('Organisateur de la recette de la billetterie. Données fictives.');
  377 |         await partner.locator('#partenaire-adresse').fill('12, route de la Corniche, Ngor');
  378 |         await partner.locator('#partenaire-ville').fill('Dakar');
  379 |         await partner.locator('#partenaire-prenom').fill(r.p1.firstName);
  380 |         await partner.locator('#partenaire-nom').fill('Recette');
  381 |         await partner.locator('#partenaire-telephone').fill(r.p1.local);
  382 |         await partner.locator('#partenaire-email').fill(r.p1.email);
  383 |         await partner.locator('#partenaire-mot-de-passe').fill(TEST_PASSWORD);
  384 |         await partner.locator('#partenaire-confirmation').fill(TEST_PASSWORD);
  385 |         await partner.locator('#partenaire-piece-identite').setInputFiles(pdfDocument('piece-identite.pdf'));
  386 |         await partner.locator('#partenaire-document-entreprise').setInputFiles(pdfDocument('rccm.pdf'));
  387 |         await acceptSignupTerms(partner, 'partenaire'); // lot « Légal A »
  388 |         const seen = await smsSeen(r.p1.phone);
  389 |         // Lot 9 bis (R53, B40) : appel 1, code envoyé, rien n'est créé tant que le code n'est pas saisi
  390 |         await expectRoute(partner, 'POST', '/api/partner/register', () => partner.getByRole('button', { name: /^envoyer mon dossier$/i }).click(), 200, 'dossier, appel 1 : envoi du code');
  391 |         await expect(partner.getByRole('heading', { name: /^vérifiez votre numéro$/i })).toBeVisible();
  392 |         const { data: early, error: earlyErr } = await serviceClient().from('users').select('id').in('phone', [r.p1.phone, r.p1.phone.slice(1)]);
  393 |         if (earlyErr) throw new Error(`[e2e] compte de P1 avant le code : ${earlyErr.message}`);
  394 |         expect(early ?? [], 'aucun compte créé avant le code (R53)').toEqual([]);
  395 |         await fillOtp(partner, await smsCode(r.p1.phone, seen, 'inscription du partenaire'));
  396 |         await expectRoute(partner, 'POST', '/api/partner/register', () => partner.getByRole('button', { name: /^vérifier le code$/i }).click(), 201, 'dossier, appel 2 : compte et fiche créés');
  397 |         await expect(partner.getByRole('heading', { name: /^dossier reçu$/i })).toBeVisible();
  398 |     });
  399 | 
  400 |     await test.step('R7 : espace partenaire en attente, « Compte en cours de vérification » avant la validation', async () => {
  401 |         await partner.getByRole('button', { name: /^ouvrir mon espace partenaire$/i }).click();
  402 |         await partner.waitForURL(/\/partner\/dashboard/, { timeout: 30_000 });
  403 |         await expect(partner.getByText('Compte en cours de vérification', { exact: true }).first(), 'bandeau du compte en attente (R7)').toBeVisible();
  404 |         // Session de l'inscription refermée : la connexion de P1 par son numéro est prouvée après la validation
  405 |         await partner.context().clearCookies();
  406 |     });
  407 | 
  408 |     await test.step('validation par le SUPERADMIN, après consultation d’une pièce', async () => {
  409 |         await admin.goto('/admin/dashboard');
  410 |         await openTab(admin, /^en attente/i);
  411 |         const row = admin.locator('tr').filter({ hasText: r.p1.company });
> 412 |         await row.getByRole('button', { name: /^dossier$/i }).click();
      |                                                               ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  413 |         const details = admin.getByRole('dialog', { name: /^dossier du partenaire/i });
  414 |         await expect(details).toBeVisible();
  415 |         const signed = await expectRoute(admin, 'GET', '/api/partner/documents/signed-url',
  416 |             () => details.getByRole('button', { name: /^ouvrir la pièce d’identité/i }).click(), 200, 'lien de consultation de la pièce d’identité');
  417 |         expect(typeof signed.signedUrl, 'URL signée de la pièce').toBe('string');
  418 |         const file = await fetch(String(signed.signedUrl));
  419 |         expect(file.status, 'pièce lue par son URL signée').toBe(200);
  420 |         expect((await file.text()).startsWith('%PDF-'), 'pièce d’identité : le fichier déposé').toBe(true);
  421 |         await details.getByRole('button', { name: /^valider la candidature$/i }).click();
  422 |         const validation = admin.getByRole('alertdialog', { name: /^valider la candidature/i });
  423 |         await expectRoute(admin, 'PATCH', /^\/api\/admin\/partners\/[^/]+\/status$/, () => validation.getByRole('button', { name: /^valider la candidature$/i }).click(), 200, 'validation de la candidature');
  424 |         await expect(row, 'candidature sortie de la file').toHaveCount(0);
  425 |     });
  426 | 
  427 |     await test.step('P1 se connecte, crée E1 : affiche, programme, infos pratiques, 4 catégories et leurs canaux', async () => {
  428 |         // Lot 9 bis (R87) : l'adresse saisie attend sa vérification, P1 se connecte par son numéro
  429 |         await signIn(partner, r.p1.local, /^\/partner(\/|$)/);
  430 |         r.p1.userId = await userIdByPhone(r.p1.phone);
  431 | 
  432 |         const start = new Date(Date.now() + 20 * 3600_000);
  433 |         start.setUTCSeconds(0, 0);
  434 |         start.setUTCMinutes(Math.ceil(start.getUTCMinutes() / 5) * 5);
  435 |         const s = dakarParts(start);
  436 |         const e = dakarParts(new Date(start.getTime() + 4 * 3600_000));
  437 |         await partner.goto('/partner/events/new');
  438 |         await partner.getByLabel(/^titre/i).fill(r.e1.title);
  439 |         await partner.getByRole('radio', { name: /concerts/i }).or(partner.getByRole('button', { name: /^concerts/i })).first().click();
  440 |         await partner.getByLabel(/^description/i).fill('Soirée de la recette : vente en ligne et au guichet, scan, annulation et finance. Données fictives.');
  441 |         await partner.getByLabel(/date de début/i).fill(s.date);
  442 |         await partner.getByLabel(/heure de début/i).fill(s.time);
  443 |         await partner.getByLabel(/date de fin/i).fill(e.date);
  444 |         await partner.getByLabel(/heure de fin/i).fill(e.time);
  445 |         await partner.getByLabel(/^lieu/i).fill('Corniche de Ngor');
  446 |         await partner.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
  447 |         await partner.getByLabel(/capacité/i).fill('100');
  448 |         const upload = partner.waitForResponse((res) => res.url().includes('/api/partner/upload') && res.request().method() === 'POST');
  449 |         await partner.getByLabel(/affiche/i).setInputFiles({ name: 'affiche-recette.png', mimeType: 'image/png', buffer: await posterPng(partner, 'Nuit de Ngor', `${s.date} · ${s.time}`) });
  450 |         expect((await upload).ok(), 'téléversement de l’affiche').toBe(true);
  451 | 
  452 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  453 |         await expect(partner.getByRole('heading', { level: 2, name: /^programme$/i })).toBeVisible();
  454 |         await partner.getByRole('button', { name: /^ajouter une ligne$/i }).click();
  455 |         await partner.getByLabel(/^heure/i).fill(PROGRAM.time);
  456 |         await partner.getByLabel(/^intitulé/i).fill(PROGRAM.title);
  457 |         await partner.getByLabel(/^artiste ou intervenant/i).fill(PROGRAM.participant);
  458 | 
  459 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  460 |         await expect(partner.getByRole('heading', { level: 2, name: /^accès et informations pratiques$/i })).toBeVisible();
  461 |         // Finition 2a (3) : la soumission exige la position du lieu ; repère placé en touchant la carte
  462 |         await partner.getByRole('region', { name: 'Carte du lieu' }).click();
  463 |         await expect(partner.getByText(/^Position choisie/), 'repère placé sur la carte').toBeVisible();
  464 |         await partner.getByLabel(/^adresse précise/i).fill(PRACTICAL.address);
  465 |         await partner.getByLabel(/^stationnement/i).fill(PRACTICAL.parking);
  466 |         await partner.getByLabel(/^indications d.accès/i).fill(PRACTICAL.access);
  467 |         await partner.getByLabel(/^règles à respecter/i).fill(PRACTICAL.rules);
  468 | 
  469 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  470 |         await expect(partner.getByRole('heading', { level: 2, name: /^billetterie$/i })).toBeVisible();
  471 |         for (let i = 0; i < CATEGORIES.length; i++) await addCategory(partner, i, CATEGORIES[i]);
  472 |         // Finition 2b (B, C) : étapes « Contrôle à l'entrée » (une seule entrée) puis « Vérifier avant d'envoyer », où se trouve
  473 |         // « Enregistrer le brouillon » (parcours recalé, signalé au rapport) ; la soumission reste celle de la liste
  474 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  475 |         await expect(partner.getByRole('heading', { level: 2, name: /^contrôle à l.entrée \(facultatif\)$/i })).toBeVisible();
  476 |         await partner.getByRole('button', { name: /^suivant/i }).click();
  477 |         await expect(partner.getByRole('heading', { level: 2, name: /^vérifier avant d.envoyer$/i })).toBeVisible();
  478 |         await partner.getByRole('button', { name: /^enregistrer le brouillon$/i }).click();
  479 |         await partner.waitForURL(/\/partner\/events(\?|$)/);
  480 |         await expect(partner.getByText(r.e1.title, { exact: true })).toBeVisible();
  481 | 
  482 |         const { data: ev, error } = await serviceClient().from('events').select('id').eq('title', r.e1.title).single();
  483 |         if (error || !ev) throw new Error(`[e2e] événement E1 : ${error?.message ?? 'introuvable'}`);
  484 |         r.e1.id = String(ev.id);
  485 |         const { data: cats, error: catErr } = await serviceClient().from('ticket_categories').select('id, name, sale_online, sale_counter, is_visible').eq('event_id', r.e1.id);
  486 |         if (catErr) throw new Error(`[e2e] catégories de E1 : ${catErr.message}`);
  487 |         for (const c of cats ?? []) r.e1.categories[String(c.name)] = String(c.id);
  488 |         expect((cats ?? []).map((c) => `${String(c.name)} ${String(c.sale_online)} ${String(c.sale_counter)} ${String(c.is_visible)}`).sort(), 'canaux enregistrés, is_visible en miroir')
  489 |             .toEqual(CATEGORIES.map((c) => `${c.name} ${c.online} ${c.counter} ${c.online}`).sort());
  490 |     });
  491 | 
  492 |     await test.step('soumission par P1, validation par le SUPERADMIN, publication par P1', async () => {
  493 |         await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^soumettre/i), /^soumettre/i);
  494 |         await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/en attente de validation/i);
  495 | 
  496 |         await admin.goto('/admin/events?status=EN_ATTENTE');
  497 |         await admin.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).click();
  498 |         await admin.waitForURL(/\/admin\/events\/[0-9a-f-]{36}/);
  499 |         await actionWithConfirm(admin, admin.locator('main'), /^valider/i);
  500 |         await expect(admin.getByText(/^validé$/i).first()).toBeVisible();
  501 | 
  502 |         await partner.goto('/partner/events');
  503 |         await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^publier/i), /^publier/i);
  504 |         await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/publié/i);
  505 |     });
  506 | 
  507 |     await test.step('E2 de P1 à J+2 (RPC du lot 5), Standard 3 000 F : l’annulation de l’acte 7 ne touche pas E1', async () => {
  508 |         const day = dakarDayFrom(new Date(), 2);
  509 |         r.e2.id = await createPublishedEvent({
  510 |             partnerUserId: r.p1.userId,
  511 |             superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
  512 |             title: r.e2.title,
```