# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> mes-billets — Mes billets
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de mes-billets (clair)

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
            - heading "Mes billets" [level=1] [ref=f5e46]
            - paragraph [ref=f5e47]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
          - generic [ref=f5e48]:
            - link "Mes billets sans réseau" [ref=f5e49] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=f5e57] [cursor=pointer]
            - link "Réserver un billet" [ref=f5e63] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=f5e70]:
          - tab "À venir , 3" [selected] [ref=f5e71] [cursor=pointer]:
            - generic [ref=f5e72]: À venir
            - generic [ref=f5e73]:
              - generic [ref=f5e74]: ","
              - text: "3"
          - tab "Tous mes billets" [ref=f5e75] [cursor=pointer]
          - tab "Historique" [ref=f5e77] [cursor=pointer]
          - tab "Billets reçus , 1" [ref=f5e79] [cursor=pointer]:
            - generic [ref=f5e80]: Billets reçus
            - generic [ref=f5e81]:
              - generic [ref=f5e82]: ","
              - text: "1"
        - tabpanel "À venir , 3" [ref=f5e83]:
          - region "Billets à venir" [ref=f5e84]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=f5e85]':
              - listitem [ref=f5e86]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f5e88]:
                  - generic [ref=f5e89]:
                    - generic [ref=f5e90]:
                      - generic [ref=f5e93]:
                        - paragraph [ref=f5e94]:
                          - generic [ref=f5e95]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e96]
                        - paragraph [ref=f5e97]: Baobab Scène
                      - generic [ref=f5e98]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e99]': Valable
                        - generic [ref=f5e102]: Dans 45 min
                    - generic [ref=f5e109]:
                      - generic [ref=f5e110]:
                        - generic [ref=f5e111]:
                          - term [ref=f5e112]: Date
                          - definition [ref=f5e113]: 14 DÉC 2026
                        - generic [ref=f5e114]:
                          - term [ref=f5e115]: Heure d’accès
                          - definition [ref=f5e116]: 02:30
                        - generic [ref=f5e117]:
                          - term [ref=f5e118]: Lieu
                          - definition [ref=f5e119]: Esplanade de la Corniche Ouest
                        - generic [ref=f5e120]:
                          - term [ref=f5e121]: Prix
                          - definition [ref=f5e122]: 5 000 F CFA
                        - generic [ref=f5e123]:
                          - term [ref=f5e124]: Frais de service
                          - definition [ref=f5e125]: 250 F CFA
                      - link "Reçu" [ref=f5e126] [cursor=pointer]:
                        - /url: /recu/972a1405-84de-48f8-9f8a-091f39096b2f
                      - generic [ref=f5e127]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e128] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e129]
                        - paragraph [ref=f5e132]:
                          - generic [ref=f5e133]: "Numéro du billet :"
                          - text: TCK-20261214-62FE0E6AEE
                        - paragraph [ref=f5e134]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e135]:
                          - generic [ref=f5e136]:
                            - generic [ref=f5e137]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e139]:
                              - generic [aria-hidden] [ref=f5e140]: 5 s
                              - generic [ref=f5e141]: Nouveau code dans 5 secondes
                          - paragraph [ref=f5e142]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e143]:
                            - generic [ref=f5e148]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e150]:
                          - generic [ref=f5e153]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e154]:
                          - generic [ref=f5e158]: Billet authentique, émis par Event Village
                  - generic [ref=f5e159]:
                    - button "Transférer" [ref=f5e160] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e166] [cursor=pointer]:
                      - generic [ref=f5e170]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e171] [cursor=pointer]:
                      - generic [ref=f5e179]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e180] [cursor=pointer]':
                      - generic [ref=f5e185]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e186]:
                      - button "Ajouter à mon agenda" [ref=f5e187] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e192] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e194] [cursor=pointer]
              - listitem [ref=f5e200]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=f5e202]:
                  - generic [ref=f5e203]:
                    - generic [ref=f5e204]:
                      - generic [ref=f5e207]:
                        - paragraph [ref=f5e208]:
                          - generic [ref=f5e209]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=f5e210]
                        - paragraph [ref=f5e211]: Baobab Scène
                      - generic [ref=f5e212]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e213]': Valable
                        - generic [ref=f5e216]: Dans 20 h
                    - generic [ref=f5e223]:
                      - generic [ref=f5e224]:
                        - generic [ref=f5e225]:
                          - term [ref=f5e226]: Date
                          - definition [ref=f5e227]: 14 DÉC 2026
                        - generic [ref=f5e228]:
                          - term [ref=f5e229]: Heure d’accès
                          - definition [ref=f5e230]: 21:45
                        - generic [ref=f5e231]:
                          - term [ref=f5e232]: Lieu
                          - definition [ref=f5e233]: Place du Gouvernement
                        - generic [ref=f5e234]:
                          - term [ref=f5e235]: Prix
                          - definition [ref=f5e236]: 6 000 F CFA
                        - generic [ref=f5e237]:
                          - term [ref=f5e238]: Frais de service
                          - definition [ref=f5e239]: 300 F CFA
                      - link "Reçu" [ref=f5e240] [cursor=pointer]:
                        - /url: /recu/9b05a06b-669d-4039-8a54-22aa460f03c2
                      - generic [ref=f5e241]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e242] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e243]
                        - paragraph [ref=f5e246]:
                          - generic [ref=f5e247]: "Numéro du billet :"
                          - text: TCK-20261214-FDF2C2E586
                        - paragraph [ref=f5e248]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e249]:
                          - generic [ref=f5e250]:
                            - generic [ref=f5e251]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e253]:
                              - generic [aria-hidden] [ref=f5e254]: 5 s
                              - generic [ref=f5e255]: Nouveau code dans 5 secondes
                          - paragraph [ref=f5e256]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e257]:
                            - generic [ref=f5e262]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e264]:
                          - generic [ref=f5e267]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e268]:
                          - generic [ref=f5e272]: Billet authentique, émis par Event Village
                  - generic [ref=f5e273]:
                    - button "Transférer" [ref=f5e274] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e280] [cursor=pointer]:
                      - generic [ref=f5e284]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e285] [cursor=pointer]:
                      - generic [ref=f5e293]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e294] [cursor=pointer]':
                      - generic [ref=f5e299]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e300]:
                      - button "Ajouter à mon agenda" [ref=f5e301] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e306] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e308] [cursor=pointer]
              - listitem [ref=f5e314]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=f5e316]:
                  - generic [ref=f5e317]:
                    - generic [ref=f5e318]:
                      - generic [ref=f5e321]:
                        - paragraph [ref=f5e322]:
                          - generic [ref=f5e323]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f5e324]
                        - paragraph [ref=f5e325]: Baobab Scène
                      - generic [ref=f5e326]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e327]': Valable
                        - generic [ref=f5e330]: Dans 12 jours et 16 h
                    - generic [ref=f5e337]:
                      - generic [ref=f5e338]:
                        - generic [ref=f5e339]:
                          - term [ref=f5e340]: Date
                          - definition [ref=f5e341]: 26 DÉC 2026
                        - generic [ref=f5e342]:
                          - term [ref=f5e343]: Heure d’accès
                          - definition [ref=f5e344]: 18:00
                        - generic [ref=f5e345]:
                          - term [ref=f5e346]: Lieu
                          - definition [ref=f5e347]: Quai des Pêcheurs
                        - generic [ref=f5e348]:
                          - term [ref=f5e349]: Prix
                          - definition [ref=f5e350]: 7 500 F CFA
                        - generic [ref=f5e351]:
                          - term [ref=f5e352]: Frais de service
                          - definition [ref=f5e353]: 375 F CFA
                      - link "Reçu" [ref=f5e354] [cursor=pointer]:
                        - /url: /recu/d1dfd150-94f9-42dc-b4a4-27aec9e843fd
                      - generic [ref=f5e355]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e356] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e357]
                        - paragraph [ref=f5e360]:
                          - generic [ref=f5e361]: "Numéro du billet :"
                          - text: TCK-20261214-77CA04B983
                        - paragraph [ref=f5e362]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e363]:
                          - generic [ref=f5e364]:
                            - generic [ref=f5e365]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e367]:
                              - generic [aria-hidden] [ref=f5e368]: 4 s
                              - generic [ref=f5e369]: Nouveau code dans 4 secondes
                          - paragraph [ref=f5e370]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e371]:
                            - generic [ref=f5e376]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e378]:
                          - generic [ref=f5e382]: Disponible sans réseau à partir du ven. 25 déc. 2026 à 18:00
                        - paragraph [ref=f5e383]:
                          - generic [ref=f5e387]: Billet authentique, émis par Event Village
                  - generic [ref=f5e388]:
                    - button "Transférer" [ref=f5e389] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e395] [cursor=pointer]:
                      - generic [ref=f5e399]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e400] [cursor=pointer]:
                      - generic [ref=f5e408]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e409] [cursor=pointer]':
                      - generic [ref=f5e414]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e415]:
                      - button "Ajouter à mon agenda" [ref=f5e416] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e421] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e423] [cursor=pointer]
        - status [ref=f5e429]
  - contentinfo [ref=f5e431]:
    - heading "Pied de page" [level=2] [ref=f5e432]
    - generic [ref=f5e433]:
      - generic [ref=f5e434]:
        - paragraph [ref=f5e435]: Event Village
        - paragraph [ref=f5e436]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e437]:
        - paragraph [ref=f5e438]: Sortir
        - list [ref=f5e439]:
          - listitem [ref=f5e440]:
            - link "Explorer les événements" [ref=f5e441] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e442]:
            - link "Aujourd’hui" [ref=f5e443] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e444]:
            - link "Ce week-end" [ref=f5e445] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e446]:
            - link "Événements gratuits" [ref=f5e447] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e448]:
        - paragraph [ref=f5e449]: Services
        - list [ref=f5e450]:
          - listitem [ref=f5e451]:
            - link "Billetterie" [ref=f5e452] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e453]:
            - link "Salles de fête" [ref=f5e454] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e455]:
            - link "Restaurants et tables" [ref=f5e456] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e457]:
        - paragraph [ref=f5e458]: Mon compte
        - list [ref=f5e459]:
          - listitem [ref=f5e460]:
            - link "Mes billets" [ref=f5e461] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e462]:
            - link "Mes commandes" [ref=f5e463] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e464]:
            - link "Notifications" [ref=f5e465] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e466]:
            - link "Mon profil" [ref=f5e467] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e468]:
        - paragraph [ref=f5e469]: Professionnels
        - list [ref=f5e470]:
          - listitem [ref=f5e471]:
            - link "Vendre mes billets" [ref=f5e472] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e473]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e474] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e475]:
        - paragraph [ref=f5e476]: Event Village
        - list [ref=f5e477]:
          - listitem [ref=f5e478]:
            - link "Aide et contact" [ref=f5e479] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e480]:
            - link "Conditions générales" [ref=f5e481] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e482]:
            - link "Confidentialité" [ref=f5e483] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e484]:
            - link "Mentions légales" [ref=f5e485] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e486]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e487]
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
      |                                                                                        ^ Error: contrôles responsive de mes-billets (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```