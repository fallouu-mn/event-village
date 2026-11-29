# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-calendrier — Calendrier
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-calendrier (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-calendrier à 1440 px : exception sur /partner/calendar : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: MN
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Mariama Ndiaye
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e91] [cursor=pointer]
    - generic [ref=f2e99]:
      - banner [ref=f2e100]:
        - link "Rechercher un événement…" [ref=f2e102] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e107]:
          - button "Notifications, 37 non lues" [ref=f2e109] [cursor=pointer]:
            - generic [ref=f2e113]: "37"
          - button "Mariama Ndiaye" [ref=f2e115] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e116]: MN
      - main [ref=f2e118]:
        - generic [ref=f2e120]:
          - generic [ref=f2e122]:
            - generic [ref=f2e123]:
              - heading "Calendrier" [level=1] [ref=f2e124]
              - paragraph [ref=f2e125]: Vos événements, placés à leur date de début.
            - link "Nouvel événement" [ref=f2e127] [cursor=pointer]:
              - /url: /partner/events/new
          - generic [ref=f2e131]:
            - region [ref=f2e132]:
              - generic [ref=f2e133]:
                - generic [ref=f2e134]:
                  - heading "novembre 2026" [level=2] [ref=f2e135]
                  - paragraph [ref=f2e136]: 10 événements ce mois-ci
                - generic [ref=f2e137]:
                  - button "Mois précédent" [ref=f2e138] [cursor=pointer]
                  - button "Mois suivant" [ref=f2e142] [cursor=pointer]
              - generic [ref=f2e146]:
                - generic [aria-hidden] [ref=f2e147]:
                  - generic [ref=f2e148]: Lun
                  - generic [ref=f2e149]: Mar
                  - generic [ref=f2e150]: Mer
                  - generic [ref=f2e151]: Jeu
                  - generic [ref=f2e152]: Ven
                  - generic [ref=f2e153]: Sam
                  - generic [ref=f2e154]: Dim
                - list "Jours de novembre 2026" [ref=f2e155]:
                  - listitem [aria-hidden] [ref=f2e156]
                  - listitem [aria-hidden] [ref=f2e157]
                  - listitem [aria-hidden] [ref=f2e158]
                  - listitem [aria-hidden] [ref=f2e159]
                  - listitem [aria-hidden] [ref=f2e160]
                  - listitem [aria-hidden] [ref=f2e161]
                  - listitem [ref=f2e162]:
                    - button "dimanche 1 novembre 2026, aucun événement" [ref=f2e163] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e164]: "1"
                  - listitem [ref=f2e165]:
                    - button "lundi 2 novembre 2026, aucun événement" [ref=f2e166] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e167]: "2"
                  - listitem [ref=f2e168]:
                    - button "mardi 3 novembre 2026, aucun événement" [ref=f2e169] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e170]: "3"
                  - listitem [ref=f2e171]:
                    - button "mercredi 4 novembre 2026, aucun événement" [ref=f2e172] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e173]: "4"
                  - listitem [ref=f2e174]:
                    - button "jeudi 5 novembre 2026, aucun événement" [ref=f2e175] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e176]: "5"
                  - listitem [ref=f2e177]:
                    - button "vendredi 6 novembre 2026, aucun événement" [ref=f2e178] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e179]: "6"
                  - listitem [ref=f2e180]:
                    - button "samedi 7 novembre 2026, aucun événement" [ref=f2e181] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e182]: "7"
                  - listitem [ref=f2e183]:
                    - button "dimanche 8 novembre 2026, aucun événement" [ref=f2e184] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e185]: "8"
                  - listitem [ref=f2e186]:
                    - button "lundi 9 novembre 2026, aucun événement" [ref=f2e187] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e188]: "9"
                  - listitem [ref=f2e189]:
                    - button "mardi 10 novembre 2026, aucun événement" [ref=f2e190] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e191]: "10"
                  - listitem [ref=f2e192]:
                    - button "mercredi 11 novembre 2026, aucun événement" [ref=f2e193] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e194]: "11"
                  - listitem [ref=f2e195]:
                    - button "jeudi 12 novembre 2026, aucun événement" [ref=f2e196] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e197]: "12"
                  - listitem [ref=f2e198]:
                    - button "vendredi 13 novembre 2026, aucun événement" [ref=f2e199] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e200]: "13"
                  - listitem [ref=f2e201]:
                    - button "samedi 14 novembre 2026, aucun événement" [ref=f2e202] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e203]: "14"
                  - listitem [ref=f2e204]:
                    - button "dimanche 15 novembre 2026, aucun événement" [ref=f2e205] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e206]: "15"
                  - listitem [ref=f2e207]:
                    - button "lundi 16 novembre 2026, aucun événement" [ref=f2e208] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e209]: "16"
                  - listitem [ref=f2e210]:
                    - button "mardi 17 novembre 2026, aucun événement" [ref=f2e211] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e212]: "17"
                  - listitem [ref=f2e213]:
                    - button "mercredi 18 novembre 2026, aucun événement" [ref=f2e214] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e215]: "18"
                  - listitem [ref=f2e216]:
                    - button "jeudi 19 novembre 2026, aucun événement" [ref=f2e217] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e218]: "19"
                  - listitem [ref=f2e219]:
                    - button "vendredi 20 novembre 2026, aucun événement" [ref=f2e220] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e221]: "20"
                  - listitem [ref=f2e222]:
                    - button "samedi 21 novembre 2026, aucun événement" [ref=f2e223] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e224]: "21"
                  - listitem [ref=f2e225]:
                    - button "dimanche 22 novembre 2026, aucun événement" [ref=f2e226] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e227]: "22"
                  - listitem [ref=f2e228]:
                    - button "lundi 23 novembre 2026, aucun événement" [ref=f2e229] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e230]: "23"
                  - listitem [ref=f2e231]:
                    - button "mardi 24 novembre 2026, aucun événement" [ref=f2e232] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e233]: "24"
                  - listitem [ref=f2e234]:
                    - button "mercredi 25 novembre 2026, 1 événement" [ref=f2e235] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e236]: "25"
                      - generic [aria-hidden] [ref=f2e237]: 1 év.
                  - listitem [ref=f2e238]:
                    - button "jeudi 26 novembre 2026, aucun événement" [ref=f2e239] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e240]: "26"
                  - listitem [ref=f2e241]:
                    - button "vendredi 27 novembre 2026, aucun événement" [ref=f2e242] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e243]: "27"
                  - listitem [ref=f2e244]:
                    - button "samedi 28 novembre 2026, aucun événement" [ref=f2e245] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e246]: "28"
                  - listitem [ref=f2e247]:
                    - button "dimanche 29 novembre 2026, 6 événements, aujourd’hui" [ref=f2e248] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e249]: "29"
                      - generic [aria-hidden] [ref=f2e250]: 6 év.
                  - listitem [ref=f2e251]:
                    - button "lundi 30 novembre 2026, 3 événements" [ref=f2e252] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e253]: "30"
                      - generic [aria-hidden] [ref=f2e254]: 3 év.
                - paragraph [ref=f2e255]: Un jour avec des événements est encadré et indique leur nombre ; choisissez-le pour n’afficher que ses événements.
            - region [ref=f2e256]:
              - heading "Événements de novembre 2026" [level=2] [ref=f2e258]
              - list [ref=f2e259]:
                - listitem [ref=f2e260]:
                  - heading "mercredi 25 novembre 2026" [level=3] [ref=f2e261]
                  - list [ref=f2e262]:
                    - listitem [ref=f2e263]:
                      - link "Brunch électro des Almadies Terminé mer. 25 nov. 2026 à 12:00 Rooftop de la Pointe des Almadies, Dakar" [ref=f2e264] [cursor=pointer]:
                        - /url: /partner/events/f2d152d5-8a03-47a0-92c3-6abc11b16dcd
                        - generic [ref=f2e265]:
                          - generic [ref=f2e266]: Brunch électro des Almadies
                          - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e267]': Terminé
                        - generic [ref=f2e270]: mer. 25 nov. 2026 à 12:00
                        - generic [ref=f2e271]: Rooftop de la Pointe des Almadies, Dakar
                - listitem [ref=f2e276]:
                  - heading "dimanche 29 novembre 2026" [level=3] [ref=f2e277]
                  - list [ref=f2e278]:
                    - listitem [ref=f2e279]:
                      - link "Soirée en cours aa670223 Publié dim. 29 nov. 2026 à 22:58 Esplanade de test, Dakar" [ref=f2e280] [cursor=pointer]:
                        - /url: /partner/events/fe70b797-b565-4ca1-b090-f395b7d96ce7
                        - generic [ref=f2e281]:
                          - generic [ref=f2e282]: Soirée en cours aa670223
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e283]': Publié
                        - generic [ref=f2e286]: dim. 29 nov. 2026 à 22:58
                        - generic [ref=f2e287]: Esplanade de test, Dakar
                    - listitem [ref=f2e292]:
                      - link "Soirée en cours d5cecdb5 Publié dim. 29 nov. 2026 à 22:58 Esplanade de test, Dakar" [ref=f2e293] [cursor=pointer]:
                        - /url: /partner/events/2759ea08-6682-43de-8008-54d80c4539a7
                        - generic [ref=f2e294]:
                          - generic [ref=f2e295]: Soirée en cours d5cecdb5
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e296]': Publié
                        - generic [ref=f2e299]: dim. 29 nov. 2026 à 22:58
                        - generic [ref=f2e300]: Esplanade de test, Dakar
                    - listitem [ref=f2e305]:
                      - link "Soirée en cours c1195cbb Publié dim. 29 nov. 2026 à 22:58 Esplanade de test, Dakar" [ref=f2e306] [cursor=pointer]:
                        - /url: /partner/events/ef870697-9b0f-49f3-ad42-9d39efbd5adc
                        - generic [ref=f2e307]:
                          - generic [ref=f2e308]: Soirée en cours c1195cbb
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e309]': Publié
                        - generic [ref=f2e312]: dim. 29 nov. 2026 à 22:58
                        - generic [ref=f2e313]: Esplanade de test, Dakar
                    - listitem [ref=f2e318]:
                      - link "Soirée en cours 387c7be0 Publié dim. 29 nov. 2026 à 22:59 Esplanade de test, Dakar" [ref=f2e319] [cursor=pointer]:
                        - /url: /partner/events/a5b35072-bdbc-47c5-862e-94a2eec5cf3f
                        - generic [ref=f2e320]:
                          - generic [ref=f2e321]: Soirée en cours 387c7be0
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e322]': Publié
                        - generic [ref=f2e325]: dim. 29 nov. 2026 à 22:59
                        - generic [ref=f2e326]: Esplanade de test, Dakar
                    - listitem [ref=f2e331]:
                      - link "Soirée en cours 085968a6 Publié dim. 29 nov. 2026 à 22:59 Esplanade de test, Dakar" [ref=f2e332] [cursor=pointer]:
                        - /url: /partner/events/d3d54c0a-6271-4e78-913d-6e09f626f40b
                        - generic [ref=f2e333]:
                          - generic [ref=f2e334]: Soirée en cours 085968a6
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e335]': Publié
                        - generic [ref=f2e338]: dim. 29 nov. 2026 à 22:59
                        - generic [ref=f2e339]: Esplanade de test, Dakar
                    - listitem [ref=f2e344]:
                      - link "Soirée en cours a37103e8 Publié dim. 29 nov. 2026 à 23:00 Esplanade de test, Dakar" [ref=f2e345] [cursor=pointer]:
                        - /url: /partner/events/0be3f039-f398-4a8d-99a5-4c96e1312f33
                        - generic [ref=f2e346]:
                          - generic [ref=f2e347]: Soirée en cours a37103e8
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e348]': Publié
                        - generic [ref=f2e351]: dim. 29 nov. 2026 à 23:00
                        - generic [ref=f2e352]: Esplanade de test, Dakar
                - listitem [ref=f2e357]:
                  - heading "lundi 30 novembre 2026" [level=3] [ref=f2e358]
                  - list [ref=f2e359]:
                    - listitem [ref=f2e360]:
                      - link "Nuit du Sabar — édition d’automne Publié lun. 30 nov. 2026 à 00:00 Esplanade de la Corniche Ouest, Dakar" [ref=f2e361] [cursor=pointer]:
                        - /url: /partner/events/eb63b704-4043-4686-840f-11e7f1833df5
                        - generic [ref=f2e362]:
                          - generic [ref=f2e363]: Nuit du Sabar — édition d’automne
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e364]': Publié
                        - generic [ref=f2e367]: lun. 30 nov. 2026 à 00:00
                        - generic [ref=f2e368]: Esplanade de la Corniche Ouest, Dakar
                    - listitem [ref=f2e373]:
                      - link "Croisière musicale vers Gorée Annulé lun. 30 nov. 2026 à 03:15 Embarcadère du port de Dakar, Dakar" [ref=f2e374] [cursor=pointer]:
                        - /url: /partner/events/a0623ff8-cd28-4441-835e-112b5a870b10
                        - generic [ref=f2e375]:
                          - generic [ref=f2e376]: Croisière musicale vers Gorée
                          - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e377]': Annulé
                        - generic [ref=f2e380]: lun. 30 nov. 2026 à 03:15
                        - generic [ref=f2e381]: Embarcadère du port de Dakar, Dakar
                    - listitem [ref=f2e386]:
                      - link "Concert des Lumières de Gorée Publié lun. 30 nov. 2026 à 19:15 Place du Gouvernement, Gorée" [ref=f2e387] [cursor=pointer]:
                        - /url: /partner/events/7ecafa76-1a19-4e1a-aa9b-6ab3c73d7be5
                        - generic [ref=f2e388]:
                          - generic [ref=f2e389]: Concert des Lumières de Gorée
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e390]': Publié
                        - generic [ref=f2e393]: lun. 30 nov. 2026 à 19:15
                        - generic [ref=f2e394]: Place du Gouvernement, Gorée
  - alert [ref=f2e399]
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
      |                                                                                        ^ Error: contrôles responsive de org-calendrier (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```