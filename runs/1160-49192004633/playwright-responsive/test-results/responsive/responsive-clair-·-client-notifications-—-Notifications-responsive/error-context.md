# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> notifications — Notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de notifications (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "320 px : texte hors de l’écran : small.max-w-full.whitespace-nowrap « Portefeuille » de 255 à 322 px (fenêtre 320 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e24]:
        - button "Notifications, 13 non lues" [ref=f5e26] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e30]: "13"
        - button "Fatou Mbaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: FM
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - generic [ref=f5e41]:
          - generic [ref=f5e42]:
            - status [ref=f5e44]: En direct
            - heading "Notifications" [level=1] [ref=f5e46]
            - paragraph [ref=f5e47]: "Billets, rappels, paiements et changements d’événement : ce qui concerne votre compte, mis à jour en direct."
          - generic [ref=f5e48]:
            - button "Tout marquer comme lu" [ref=f5e49] [cursor=pointer]
            - link "Préférences" [ref=f5e55] [cursor=pointer]:
              - /url: /profile/notifications
        - tablist "Filtrer mes notifications" [ref=f5e63]:
          - tab "Toutes" [selected] [ref=f5e64] [cursor=pointer]
          - tab "Non lues , 13" [ref=f5e66] [cursor=pointer]:
            - generic [ref=f5e67]: Non lues
            - generic [ref=f5e68]:
              - generic [ref=f5e69]: ","
              - text: "13"
          - tab "Événements" [ref=f5e70] [cursor=pointer]
          - tab "Billets" [ref=f5e72] [cursor=pointer]
          - tab "Paiements et remboursements" [ref=f5e74] [cursor=pointer]
          - tab "Réservations et commandes" [ref=f5e76] [cursor=pointer]
          - tab "Compte" [ref=f5e78] [cursor=pointer]
          - tab "Alertes" [ref=f5e80] [cursor=pointer]
          - tab "Informations" [ref=f5e82] [cursor=pointer]
        - tabpanel "Toutes" [ref=f5e84]:
          - list [ref=f5e85]:
            - listitem [ref=f5e86]:
              - generic [ref=f5e92]:
                - generic [ref=f5e93]:
                  - heading "Table réservée" [level=2] [ref=f5e94]
                  - generic [ref=f5e95]: Non lue
                - generic [ref=f5e97]: Réservation de table
                - paragraph [ref=f5e99]: Votre table chez « Le Petit Jardin » est réservée le lun. 14 déc. 2026 à 07:00 pour 4 personnes. Elle vous est gardée jusqu’à 7 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
                - paragraph [ref=f5e100]:
                  - time [ref=f5e101]: Il y a 14 min
              - generic [ref=f5e102]:
                - button "Marquer comme lue" [ref=f5e103] [cursor=pointer]
                - link "Voir le détail" [ref=f5e109] [cursor=pointer]:
                  - /url: /tables/reservations/b49222ea-e613-4c8a-81e7-2e8f0c7e0aad
            - listitem [ref=f5e114]:
              - generic [ref=f5e120]:
                - generic [ref=f5e121]:
                  - heading "Demande envoyée" [level=2] [ref=f5e122]
                  - generic [ref=f5e123]: Non lue
                - generic [ref=f5e125]: Réservation de table
                - paragraph [ref=f5e127]: "Votre demande de table chez « Le Petit Jardin » le lun. 14 déc. 2026 à 07:00 pour 4 personnes est envoyée. L’établissement répond avant 3 h 32 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=f5e128]:
                  - time [ref=f5e129]: Il y a 14 min
              - generic [ref=f5e130]:
                - button "Marquer comme lue" [ref=f5e131] [cursor=pointer]
                - link "Voir le détail" [ref=f5e137] [cursor=pointer]:
                  - /url: /tables/reservations/b49222ea-e613-4c8a-81e7-2e8f0c7e0aad
            - listitem [ref=f5e142]:
              - generic [ref=f5e148]:
                - generic [ref=f5e149]:
                  - heading "Réservation demandée" [level=2] [ref=f5e150]
                  - generic [ref=f5e151]: Non lue
                - generic [ref=f5e153]: Réservation de salle
                - paragraph [ref=f5e155]: "Votre demande pour « Salle des Fromagers » le jeu. 7 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 01:47 pour garder la date : sans paiement, elle sera libérée."
                - paragraph [ref=f5e156]:
                  - time [ref=f5e157]: Il y a 14 min
              - generic [ref=f5e158]:
                - button "Marquer comme lue" [ref=f5e159] [cursor=pointer]
                - link "Voir le détail" [ref=f5e165] [cursor=pointer]:
                  - /url: /halls/reservations/ac96fb28-f954-4001-94e1-698ef50b800a
            - listitem [ref=f5e170]:
              - generic [ref=f5e176]:
                - generic [ref=f5e177]:
                  - heading "Demande envoyée" [level=2] [ref=f5e178]
                  - generic [ref=f5e179]: Non lue
                - generic [ref=f5e181]: Réservation de table
                - paragraph [ref=f5e183]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 3 h 32 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=f5e184]:
                  - time [ref=f5e185]: Il y a 14 min
              - generic [ref=f5e186]:
                - button "Marquer comme lue" [ref=f5e187] [cursor=pointer]
                - link "Voir le détail" [ref=f5e193] [cursor=pointer]:
                  - /url: /tables/reservations/cdd9b8f2-4771-4989-948f-cf9f107fc0f0
            - listitem [ref=f5e198]:
              - generic [ref=f5e203]:
                - generic [ref=f5e204]:
                  - heading "Un billet vous est transféré" [level=2] [ref=f5e205]
                  - generic [ref=f5e206]: Non lue
                - generic [ref=f5e208]: Transfert de billet
                - paragraph [ref=f5e210]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le mer. 16 déc. 2026 à 01:31.
                - paragraph [ref=f5e211]:
                  - time [ref=f5e212]: Il y a 14 min
              - generic [ref=f5e213]:
                - button "Marquer comme lue" [ref=f5e214] [cursor=pointer]
                - link "Voir le détail" [ref=f5e220] [cursor=pointer]:
                  - /url: /tickets?tab=recus#recu-22234a1b-c141-400a-9944-d7196dd30136
            - listitem [ref=f5e225]:
              - generic [ref=f5e230]:
                - generic [ref=f5e231]:
                  - heading "Achat confirmé" [level=2] [ref=f5e232]
                  - generic [ref=f5e233]: Non lue
                - generic [ref=f5e235]: Billet
                - paragraph [ref=f5e237]: "1 billet pour « Concert des Lumières de Gorée » le lun. 14 déc. 2026 à 21:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e238]:
                  - time [ref=f5e239]: Il y a 14 min
              - generic [ref=f5e240]:
                - button "Marquer comme lue" [ref=f5e241] [cursor=pointer]
                - link "Voir le détail" [ref=f5e247] [cursor=pointer]:
                  - /url: /tickets/2868b5ea-7078-408e-9e46-e20a0296c0e9
            - listitem [ref=f5e252]:
              - generic [ref=f5e258]:
                - generic [ref=f5e259]:
                  - heading "Remboursement versé" [level=2] [ref=f5e260]
                  - generic [ref=f5e261]: Non lue
                - paragraph [ref=f5e263]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
                - paragraph [ref=f5e264]:
                  - time [ref=f5e265]: Il y a 14 min
              - generic [ref=f5e266]:
                - button "Marquer comme lue" [ref=f5e267] [cursor=pointer]
                - link "Voir le détail" [ref=f5e273] [cursor=pointer]:
                  - /url: /tickets/82bd7ba7-e7da-4b64-ab85-5991b394c572
            - listitem [ref=f5e278]:
              - generic [ref=f5e285]:
                - generic [ref=f5e286]:
                  - heading "Événement annulé" [level=2] [ref=f5e287]
                  - generic [ref=f5e288]: Non lue
                - generic [ref=f5e290]: Statut de l’événement
                - paragraph [ref=f5e292]: « Croisière musicale vers Gorée » du lun. 14 déc. 2026 à 05:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
                - paragraph [ref=f5e293]:
                  - time [ref=f5e294]: Il y a 14 min
              - generic [ref=f5e295]:
                - button "Marquer comme lue" [ref=f5e296] [cursor=pointer]
                - link "Voir le détail" [ref=f5e302] [cursor=pointer]:
                  - /url: /tickets/82bd7ba7-e7da-4b64-ab85-5991b394c572
            - listitem [ref=f5e307]:
              - generic [ref=f5e312]:
                - generic [ref=f5e313]:
                  - heading "Bienvenue" [level=2] [ref=f5e314]
                  - generic [ref=f5e315]: Non lue
                - generic [ref=f5e317]: Entrée contrôlée
                - paragraph [ref=f5e319]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=f5e320]:
                  - time [ref=f5e321]: Il y a 14 min
              - generic [ref=f5e322]:
                - button "Marquer comme lue" [ref=f5e323] [cursor=pointer]
                - link "Voir le détail" [ref=f5e329] [cursor=pointer]:
                  - /url: /events/444fb709-de39-4621-a098-0663596b685e
            - listitem [ref=f5e334]:
              - generic [ref=f5e339]:
                - generic [ref=f5e340]:
                  - heading "Bienvenue" [level=2] [ref=f5e341]
                  - generic [ref=f5e342]: Non lue
                - generic [ref=f5e344]: Entrée contrôlée
                - paragraph [ref=f5e346]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=f5e347]:
                  - time [ref=f5e348]: Il y a 14 min
              - generic [ref=f5e349]:
                - button "Marquer comme lue" [ref=f5e350] [cursor=pointer]
                - link "Voir le détail" [ref=f5e356] [cursor=pointer]:
                  - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
            - listitem [ref=f5e361]:
              - generic [ref=f5e368]:
                - generic [ref=f5e369]:
                  - heading "Invitation de Baobab Scène" [level=2] [ref=f5e370]
                  - generic [ref=f5e371]: Non lue
                - generic [ref=f5e373]: Contrôle d’accès
                - paragraph [ref=f5e375]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le jeu. 17 déc. 2026 à 01:31.
                - paragraph [ref=f5e376]:
                  - time [ref=f5e377]: Il y a 14 min
              - generic [ref=f5e378]:
                - button "Marquer comme lue" [ref=f5e379] [cursor=pointer]
                - link "Voir le détail" [ref=f5e385] [cursor=pointer]:
                  - /url: /invitations#invitation-9c065f92-8ff7-40a2-bf48-a365ae566a15
            - listitem [ref=f5e390]:
              - generic [ref=f5e395]:
                - generic [ref=f5e396]:
                  - heading "Achat confirmé" [level=2] [ref=f5e397]
                  - generic [ref=f5e398]: Non lue
                - generic [ref=f5e400]: Billet
                - paragraph [ref=f5e402]: "2 billets pour « Nuit du Sabar — édition d’automne » le lun. 14 déc. 2026 à 02:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e403]:
                  - time [ref=f5e404]: Il y a 14 min
              - generic [ref=f5e405]:
                - button "Marquer comme lue" [ref=f5e406] [cursor=pointer]
                - link "Voir le détail" [ref=f5e412] [cursor=pointer]:
                  - /url: /tickets/85188431-2563-4740-86d7-5c01ac19f3b8
            - listitem [ref=f5e417]:
              - generic [ref=f5e422]:
                - generic [ref=f5e423]:
                  - heading "Achat confirmé" [level=2] [ref=f5e424]
                  - generic [ref=f5e425]: Non lue
                - generic [ref=f5e427]: Billet
                - paragraph [ref=f5e429]: "1 billet pour « Brunch électro des Almadies » le lun. 14 déc. 2026 à 02:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e430]:
                  - time [ref=f5e431]: Il y a 14 min
              - generic [ref=f5e432]:
                - button "Marquer comme lue" [ref=f5e433] [cursor=pointer]
                - link "Voir le détail" [ref=f5e439] [cursor=pointer]:
                  - /url: /tickets/444fb709-de39-4621-a098-0663596b685e
            - listitem [ref=f5e444]:
              - generic [ref=f5e449]:
                - heading "Achat confirmé" [level=2] [ref=f5e451]
                - generic [ref=f5e452]: Billet
                - paragraph [ref=f5e454]: "1 billet pour « Croisière musicale vers Gorée » le lun. 14 déc. 2026 à 05:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e455]:
                  - time [ref=f5e456]: Il y a 14 min
              - link "Voir le détail" [ref=f5e458] [cursor=pointer]:
                - /url: /tickets/82bd7ba7-e7da-4b64-ab85-5991b394c572
            - listitem [ref=f5e463]:
              - generic [ref=f5e468]:
                - heading "Achat confirmé" [level=2] [ref=f5e470]
                - generic [ref=f5e471]: Billet
                - paragraph [ref=f5e473]: "1 billet pour « Festival Jazz sur le Fleuve » le sam. 26 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e474]:
                  - time [ref=f5e475]: Il y a 14 min
              - link "Voir le détail" [ref=f5e477] [cursor=pointer]:
                - /url: /tickets/659bedcb-90ae-4029-b56d-2f8e666cc395
  - contentinfo [ref=f5e483]:
    - heading "Pied de page" [level=2] [ref=f5e484]
    - generic [ref=f5e485]:
      - generic [ref=f5e486]:
        - paragraph [ref=f5e487]: Event Village
        - paragraph [ref=f5e488]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e489]:
        - paragraph [ref=f5e490]: Sortir
        - list [ref=f5e491]:
          - listitem [ref=f5e492]:
            - link "Explorer les événements" [ref=f5e493] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e494]:
            - link "Aujourd’hui" [ref=f5e495] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e496]:
            - link "Ce week-end" [ref=f5e497] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e498]:
            - link "Événements gratuits" [ref=f5e499] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e500]:
        - paragraph [ref=f5e501]: Services
        - list [ref=f5e502]:
          - listitem [ref=f5e503]:
            - link "Billetterie" [ref=f5e504] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e505]:
            - link "Salles de fête" [ref=f5e506] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e507]:
            - link "Restaurants et tables" [ref=f5e508] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e509]:
        - paragraph [ref=f5e510]: Mon compte
        - list [ref=f5e511]:
          - listitem [ref=f5e512]:
            - link "Mes billets" [ref=f5e513] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e514]:
            - link "Mes commandes" [ref=f5e515] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e516]:
            - link "Notifications" [ref=f5e517] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e518]:
            - link "Mon profil" [ref=f5e519] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e520]:
        - paragraph [ref=f5e521]: Professionnels
        - list [ref=f5e522]:
          - listitem [ref=f5e523]:
            - link "Vendre mes billets" [ref=f5e524] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e525]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e526] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e527]:
        - paragraph [ref=f5e528]: Event Village
        - list [ref=f5e529]:
          - listitem [ref=f5e530]:
            - link "Aide et contact" [ref=f5e531] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e532]:
            - link "Conditions générales" [ref=f5e533] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e534]:
            - link "Confidentialité" [ref=f5e535] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e536]:
            - link "Mentions légales" [ref=f5e537] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e538]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e539]
```

# Test source

```ts
  39  | ];
  40  | 
  41  | interface Size { width: number; height: number; paysage?: boolean }
  42  | 
  43  | function sizesFor(p: ResponsivePage, theme: ThemeKey): Size[] {
  44  |     const base: Size[] = RESPONSIVE_WIDTHS
  45  |         .filter((w) => theme === 'clair' || RESPONSIVE_CAPTURE_WIDTHS.includes(w.width))
  46  |         .map((w) => ({ width: w.width, height: w.height }));
  47  |     const land: Size[] = p.paysage ? RESPONSIVE_LANDSCAPE.map((w) => ({ width: w.width, height: w.height, paysage: true })) : [];
  48  |     return [...base, ...land];
  49  | }
  50  | 
  51  | /** Page stable : polices chargées, réseau au repos (plafond 3 s, noté sinon), deux images d'affichage. */
  52  | async function settle(page: Page, notes: string[], at: string): Promise<void> {
  53  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  54  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => { notes.push(`${at} : réseau jamais au repos en 3 s (attente plafonnée)`); });
  55  |     await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, { timeout: 5_000 })
  56  |         .catch(() => { notes.push(`${at} : images encore en chargement après 5 s`); });
  57  |     await page.evaluate(() => new Promise<void>((resolve) => { requestAnimationFrame(() => requestAnimationFrame(() => resolve())); }));
  58  | }
  59  | 
  60  | interface ResponsiveRecord {
  61  |     page: string;
  62  |     titre: string;
  63  |     groupe: string;
  64  |     role: CaptureRole;
  65  |     theme: ThemeKey;
  66  |     url: string | null;
  67  |     sizes: Array<{ size: string; blocking: string[]; warnings: string[]; capture: string | null }>;
  68  |     notes: string[];
  69  |     error: string | null;
  70  | }
  71  | 
  72  | for (const theme of THEMES) {
  73  |     const roles = Array.from(new Set(RESPONSIVE_PAGES.map((p) => p.role)));
  74  |     for (const role of roles) {
  75  |         test.describe(`${theme.key} · ${role}`, () => {
  76  |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  77  |             for (const p of RESPONSIVE_PAGES.filter((x) => x.role === role)) {
  78  |                 test(`${p.id} — ${p.titre}`, async ({ page, context, guard, servicesLock }) => {
  79  |                     test.setTimeout(240_000);
  80  |                     const record: ResponsiveRecord = { page: p.id, titre: p.titre, groupe: p.groupe, role, theme: theme.key, url: null, sizes: [], notes: [], error: null };
  81  |                     try {
  82  |                         // Lot 10b (lot 11b : salles et tables) : verrou des services avant tout chargement (attente ajoutée au délai du test)
  83  |                         await servicesLock.enter(p.services ? 'services' : 'autres');
  84  |                         if (servicesLock.waitedMs >= 1_000) record.notes.push(`attente du verrou des services : ${Math.round(servicesLock.waitedMs / 1000)} s`);
  85  |                         if (p.services) {
  86  |                             record.notes.push('page des services : interrupteurs features.halls_enabled et features.tables_enabled ouverts le temps du test (e2e/support/services-switch.ts)');
  87  |                             await keepHomeOutOfServicesWindow(page);
  88  |                         }
  89  |                         const demo: DemoIds | null = p.needsIds ? readDemoIds() : null;
  90  |                         record.url = p.path(demo);
  91  |                         guard.configure({ allowFailures: p.allowFailures ?? [], ignoreConsoleErrors: false });
  92  |                         if (p.fakeCamera) await context.addInitScript(installFakeCamera, { mode: fakeScanMode() });
  93  |                         // Lot stabilité (contrôle durable) : erreur d'hydratation de React (n° 418, 423, 425, « did not match ») =
  94  |                         // page en échec, avec son nom et la largeur (les autres erreurs de la page restent notées)
  95  |                         const hydration = watchHydration(page);
  96  |                         let hydrationSeen = 0;
  97  |                         // Sonde de diagnostic (e2e/support/hydration.ts) : endroit de l'écart, imprimé au journal en cas d'erreur
  98  |                         await installHydrationProbe(context);
  99  |                         for (const size of sizesFor(p, theme.key)) {
  100 |                             const at = size.paysage ? `${size.width}×${size.height} px (paysage)` : `${size.width} px`;
  101 |                             await page.setViewportSize({ width: size.width, height: size.height });
  102 |                             const response = await page.goto(record.url, { waitUntil: 'load' });
  103 |                             if (p.expectStatus !== undefined) expect(response?.status(), `statut HTTP de ${record.url}`).toBe(p.expectStatus);
  104 |                             if (p.ready) await p.ready(page);
  105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  106 |                             if (p.actions) await p.actions(page);
  107 |                             await settle(page, record.notes, at);
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH, references: p.references });
  109 |                             const blocking = checks.blocking.map((b) => (size.paysage ? b.replace(`${size.width} px`, at) : b));
  110 |                             // Finition 5 (point 1) : thème demandé vraiment affiché (classe dark et fond lus sur la page), bloquant
  111 |                             const themeIssue = themeProblem(await readTheme(page), theme.key, at);
  112 |                             if (themeIssue) blocking.push(themeIssue);
  113 |                             for (const h of hydration.since(hydrationSeen)) blocking.push(`erreur d'hydratation sur ${p.id} à ${at} : ${h}`);
  114 |                             if (hydration.since(hydrationSeen).length > 0) console.log(`[hydratation] sonde · ${p.id} · ${theme.key} · ${at}
  115 | ${formatProbe(await readProbe(page))}`);
  116 |                             hydrationSeen = hydration.mark();
  117 |                             let capture: string | null = null;
  118 |                             if (size.paysage || RESPONSIVE_CAPTURE_WIDTHS.includes(size.width)) {
  119 |                                 fs.mkdirSync(SHOTS, { recursive: true });
  120 |                                 capture = `${p.id}__${size.paysage ? `${size.width}x${size.height}` : size.width}__${theme.key}.jpg`;
  121 |                                 await page.screenshot({ path: path.join(SHOTS, capture), type: 'jpeg', quality: 80, animations: 'disabled', caret: 'hide', scale: 'css' });
  122 |                             }
  123 |                             record.sizes.push({ size: at, blocking, warnings: checks.warnings, capture });
  124 |                         }
  125 |                         // Erreur d'hydratation arrivée après le relevé de la dernière largeur : rattachée à celle-ci
  126 |                         const late = hydration.since(hydrationSeen);
  127 |                         const last = record.sizes[record.sizes.length - 1];
  128 |                         if (last) for (const h of late) last.blocking.push(`erreur d'hydratation sur ${p.id} (après le relevé de ${last.size}) : ${h}`);
  129 |                     } catch (err) {
  130 |                         record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  131 |                         throw err;
  132 |                     } finally {
  133 |                         // Erreurs de la page (console, requêtes) : notées, déjà bloquantes dans les captures
  134 |                         record.notes.push(...guard.blockingIssues().map((i) => `erreur de la page : ${i}`));
  135 |                         fs.mkdirSync(RESULTS, { recursive: true });
  136 |                         fs.writeFileSync(path.join(RESULTS, `${p.id}__${theme.key}.json`), `${JSON.stringify(record, null, 1)}\n`, 'utf8');
  137 |                     }
  138 |                     const blocking = record.sizes.flatMap((s) => s.blocking);
> 139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
      |                                                                                        ^ Error: contrôles responsive de notifications (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```