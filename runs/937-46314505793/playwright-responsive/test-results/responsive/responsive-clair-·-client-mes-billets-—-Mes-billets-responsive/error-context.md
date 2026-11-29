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

- Expected  -  1
+ Received  + 10

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Reçu » 34×44",
+   "360 px : 1 cible(s) < 44 px : a « Reçu » 34×44",
+   "390 px : 1 cible(s) < 44 px : a « Reçu » 34×44",
+   "768 px : 3 cible(s) < 44 px : a « Reçu » 34×44 (×3)",
+   "erreur d'hydratation sur mes-billets à 768 px : exception sur /tickets?tab=a-venir : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "1024 px : 3 cible(s) < 44 px : a « Reçu » 34×44 (×3)",
+   "erreur d'hydratation sur mes-billets à 1024 px : exception sur /tickets?tab=a-venir : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "1440 px : 3 cible(s) < 44 px : a « Reçu » 34×44 (×3)",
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
          - generic [ref=f5e30]: "13"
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
          - tab "À venir" [selected] [ref=f5e71] [cursor=pointer]
          - tab "Tous mes billets" [ref=f5e73] [cursor=pointer]
          - tab "Historique" [ref=f5e75] [cursor=pointer]
          - tab "Reçus , 1" [ref=f5e77] [cursor=pointer]:
            - generic [ref=f5e78]: Reçus
            - generic [ref=f5e79]:
              - generic [ref=f5e80]: ","
              - text: "1"
        - tabpanel "À venir" [ref=f5e81]:
          - region "Billets à venir" [ref=f5e82]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=f5e83]':
              - listitem [ref=f5e84]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f5e86]:
                  - generic [ref=f5e87]:
                    - generic [ref=f5e88]:
                      - generic [ref=f5e91]:
                        - paragraph [ref=f5e92]:
                          - generic [ref=f5e93]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e94]
                        - paragraph [ref=f5e95]: Baobab Scène
                      - generic [ref=f5e96]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e97]': Valable
                        - generic [ref=f5e100]: Dans 40 min
                    - generic [ref=f5e107]:
                      - generic [ref=f5e108]:
                        - generic [ref=f5e109]:
                          - term [ref=f5e110]: Date
                          - definition [ref=f5e111]: 29 NOV 2026
                        - generic [ref=f5e112]:
                          - term [ref=f5e113]: Heure d’accès
                          - definition [ref=f5e114]: 22:45
                        - generic [ref=f5e115]:
                          - term [ref=f5e116]: Lieu
                          - definition [ref=f5e117]: Esplanade de la Corniche Ouest
                        - generic [ref=f5e118]:
                          - term [ref=f5e119]: Prix
                          - definition [ref=f5e120]: 5 000 F CFA
                        - generic [ref=f5e121]:
                          - term [ref=f5e122]: Frais de service
                          - definition [ref=f5e123]: 250 F CFA
                      - link "Reçu" [ref=f5e124] [cursor=pointer]:
                        - /url: /recu/b9c9c509-a940-4e01-92fe-60d5e2253558
                      - generic [ref=f5e125]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e126] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e127]
                        - paragraph [ref=f5e130]:
                          - generic [ref=f5e131]: "Numéro du billet :"
                          - text: TCK-20261129-FD0B987A73
                        - paragraph [ref=f5e132]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e133]:
                          - generic [ref=f5e134]:
                            - generic [ref=f5e135]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e137]:
                              - generic [aria-hidden] [ref=f5e138]: 15 s
                              - generic [ref=f5e139]: Nouveau code dans 15 secondes
                          - paragraph [ref=f5e140]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e141]:
                            - generic [ref=f5e146]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e148]:
                          - generic [ref=f5e151]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e152]:
                          - generic [ref=f5e156]: Billet authentique, émis par Event Village
                  - generic [ref=f5e157]:
                    - button "Transférer" [ref=f5e158] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e164] [cursor=pointer]:
                      - generic [ref=f5e168]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e169] [cursor=pointer]:
                      - generic [ref=f5e177]: Lien
                    - button "Télécharger le billet en PDF" [ref=f5e178] [cursor=pointer]:
                      - generic [ref=f5e183]: PDF
                    - group "Ajouter à mon agenda" [ref=f5e184]:
                      - button "Ajouter à mon agenda" [ref=f5e185] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e190] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e192] [cursor=pointer]
              - listitem [ref=f5e198]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=f5e200]:
                  - generic [ref=f5e201]:
                    - generic [ref=f5e202]:
                      - generic [ref=f5e205]:
                        - paragraph [ref=f5e206]:
                          - generic [ref=f5e207]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=f5e208]
                        - paragraph [ref=f5e209]: Baobab Scène
                      - generic [ref=f5e210]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e211]': Valable
                        - generic [ref=f5e214]: Dans 19 h 55 min
                    - generic [ref=f5e221]:
                      - generic [ref=f5e222]:
                        - generic [ref=f5e223]:
                          - term [ref=f5e224]: Date
                          - definition [ref=f5e225]: 30 NOV 2026
                        - generic [ref=f5e226]:
                          - term [ref=f5e227]: Heure d’accès
                          - definition [ref=f5e228]: 18:00
                        - generic [ref=f5e229]:
                          - term [ref=f5e230]: Lieu
                          - definition [ref=f5e231]: Place du Gouvernement
                        - generic [ref=f5e232]:
                          - term [ref=f5e233]: Prix
                          - definition [ref=f5e234]: 6 000 F CFA
                        - generic [ref=f5e235]:
                          - term [ref=f5e236]: Frais de service
                          - definition [ref=f5e237]: 300 F CFA
                      - link "Reçu" [ref=f5e238] [cursor=pointer]:
                        - /url: /recu/665983eb-eac0-4de1-a065-c6ffeea5773d
                      - generic [ref=f5e239]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e240] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e241]
                        - paragraph [ref=f5e244]:
                          - generic [ref=f5e245]: "Numéro du billet :"
                          - text: TCK-20261129-949DE5857D
                        - paragraph [ref=f5e246]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e247]:
                          - generic [ref=f5e248]:
                            - generic [ref=f5e249]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e251]:
                              - generic [aria-hidden] [ref=f5e252]: 14 s
                              - generic [ref=f5e253]: Nouveau code dans 14 secondes
                          - paragraph [ref=f5e254]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e255]:
                            - generic [ref=f5e260]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e262]:
                          - generic [ref=f5e265]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e266]:
                          - generic [ref=f5e270]: Billet authentique, émis par Event Village
                  - generic [ref=f5e271]:
                    - button "Transférer" [ref=f5e272] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e278] [cursor=pointer]:
                      - generic [ref=f5e282]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e283] [cursor=pointer]:
                      - generic [ref=f5e291]: Lien
                    - button "Télécharger le billet en PDF" [ref=f5e292] [cursor=pointer]:
                      - generic [ref=f5e297]: PDF
                    - group "Ajouter à mon agenda" [ref=f5e298]:
                      - button "Ajouter à mon agenda" [ref=f5e299] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e304] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e306] [cursor=pointer]
              - listitem [ref=f5e312]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=f5e314]:
                  - generic [ref=f5e315]:
                    - generic [ref=f5e316]:
                      - generic [ref=f5e319]:
                        - paragraph [ref=f5e320]:
                          - generic [ref=f5e321]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f5e322]
                        - paragraph [ref=f5e323]: Baobab Scène
                      - generic [ref=f5e324]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e325]': Valable
                        - generic [ref=f5e328]: Dans 11 jours et 19 h
                    - generic [ref=f5e335]:
                      - generic [ref=f5e336]:
                        - generic [ref=f5e337]:
                          - term [ref=f5e338]: Date
                          - definition [ref=f5e339]: 11 DÉC 2026
                        - generic [ref=f5e340]:
                          - term [ref=f5e341]: Heure d’accès
                          - definition [ref=f5e342]: 18:00
                        - generic [ref=f5e343]:
                          - term [ref=f5e344]: Lieu
                          - definition [ref=f5e345]: Quai des Pêcheurs
                        - generic [ref=f5e346]:
                          - term [ref=f5e347]: Prix
                          - definition [ref=f5e348]: 7 500 F CFA
                        - generic [ref=f5e349]:
                          - term [ref=f5e350]: Frais de service
                          - definition [ref=f5e351]: 375 F CFA
                      - link "Reçu" [ref=f5e352] [cursor=pointer]:
                        - /url: /recu/569de6c0-fdb4-495e-a444-50129ffbd2c9
                      - generic [ref=f5e353]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e354] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e355]
                        - paragraph [ref=f5e358]:
                          - generic [ref=f5e359]: "Numéro du billet :"
                          - text: TCK-20261129-2DC452A00C
                        - paragraph [ref=f5e360]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e361]:
                          - generic [ref=f5e362]:
                            - generic [ref=f5e363]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e365]:
                              - generic [aria-hidden] [ref=f5e366]: 14 s
                              - generic [ref=f5e367]: Nouveau code dans 14 secondes
                          - paragraph [ref=f5e368]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e369]:
                            - generic [ref=f5e374]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e376]:
                          - generic [ref=f5e380]: Disponible sans réseau à partir du jeu. 10 déc. 2026 à 18:00
                        - paragraph [ref=f5e381]:
                          - generic [ref=f5e385]: Billet authentique, émis par Event Village
                  - generic [ref=f5e386]:
                    - button "Transférer" [ref=f5e387] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e393] [cursor=pointer]:
                      - generic [ref=f5e397]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e398] [cursor=pointer]:
                      - generic [ref=f5e406]: Lien
                    - button "Télécharger le billet en PDF" [ref=f5e407] [cursor=pointer]:
                      - generic [ref=f5e412]: PDF
                    - group "Ajouter à mon agenda" [ref=f5e413]:
                      - button "Ajouter à mon agenda" [ref=f5e414] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e419] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e421] [cursor=pointer]
        - status [ref=f5e427]
      - generic [ref=f5e428]:
        - heading "Pied de page" [level=2] [ref=f5e429]
        - generic [ref=f5e430]:
          - navigation "Sortir" [ref=f5e431]:
            - paragraph [ref=f5e432]: Sortir
            - list [ref=f5e433]:
              - listitem [ref=f5e434]:
                - link "Explorer les événements" [ref=f5e435] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f5e436]:
                - link "Aujourd’hui" [ref=f5e437] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=f5e438]:
                - link "Ce week-end" [ref=f5e439] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=f5e440]:
                - link "Événements gratuits" [ref=f5e441] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=f5e442]:
            - paragraph [ref=f5e443]: Services
            - list [ref=f5e444]:
              - listitem [ref=f5e445]:
                - link "Billetterie" [ref=f5e446] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f5e447]:
                - link "Salles de fête" [ref=f5e448] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=f5e449]:
                - link "Restaurants et tables" [ref=f5e450] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=f5e451]:
            - paragraph [ref=f5e452]: Mon compte
            - list [ref=f5e453]:
              - listitem [ref=f5e454]:
                - link "Mes billets" [ref=f5e455] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=f5e456]:
                - link "Mes commandes" [ref=f5e457] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=f5e458]:
                - link "Notifications" [ref=f5e459] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=f5e460]:
                - link "Mon profil" [ref=f5e461] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=f5e462]:
            - paragraph [ref=f5e463]: Event Village
            - list [ref=f5e464]:
              - listitem [ref=f5e465]:
                - link "Aide et contact" [ref=f5e466] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f5e467]:
                - link "Conditions générales" [ref=f5e468] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f5e469]:
                - link "Confidentialité" [ref=f5e470] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f5e471]:
                - link "Mentions légales" [ref=f5e472] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f5e473]:
                - link "Vendre mes billets" [ref=f5e474] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f5e475]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f5e476]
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
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH });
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