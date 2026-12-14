# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> explorer — Explorer
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de explorer (clair)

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
        - button "Notifications" [ref=f5e26] [cursor=pointer]
        - button "Mon compte" [ref=f5e31] [cursor=pointer]
    - main [ref=f5e39]:
      - generic [ref=f5e41]:
        - generic [ref=f5e43]:
          - generic [ref=f5e44]:
            - heading "Explorer les événements" [level=1] [ref=f5e45]
            - paragraph [ref=f5e46]: Concerts, festivals, soirées et rencontres à venir au Sénégal. La liste se met à jour d’elle-même.
          - generic [ref=f5e47]:
            - link "Prestataires" [ref=f5e48] [cursor=pointer]:
              - /url: /explore/prestataires
            - status [ref=f5e54]: En direct
        - region "Recherche et filtres" [ref=f5e56]:
          - generic [ref=f5e58]:
            - generic [ref=f5e59]: Rechercher un événement
            - searchbox "Rechercher un événement" [ref=f5e61]
          - group "Date et prix" [ref=f5e62]:
            - button "Aujourd’hui" [ref=f5e63] [cursor=pointer]
            - button "Ce soir" [ref=f5e64] [cursor=pointer]
            - button "Ce week-end" [ref=f5e65] [cursor=pointer]
            - button "Cette semaine" [ref=f5e66] [cursor=pointer]
            - button "Gratuit" [ref=f5e67] [cursor=pointer]
          - generic [ref=f5e68]:
            - generic [ref=f5e69]:
              - generic [ref=f5e70]: Ville
              - combobox "Ville" [ref=f5e73] [cursor=pointer]:
                - option "Toutes les villes" [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
            - generic [ref=f5e74]:
              - generic [ref=f5e75]: Trier par
              - combobox "Trier par" [ref=f5e78] [cursor=pointer]:
                - option "Date" [selected]
                - option "Prix croissant"
        - group "Catégorie" [ref=f5e80]:
          - button "Toutes les catégories" [pressed] [ref=f5e81] [cursor=pointer]
          - button "Concerts & Musique" [ref=f5e84] [cursor=pointer]
          - button "Festivals" [ref=f5e85] [cursor=pointer]
          - button "Gastronomie & Tables" [ref=f5e86] [cursor=pointer]
          - button "Salles & Réceptions" [ref=f5e87] [cursor=pointer]
        - tablist "Affichage des événements" [ref=f5e89]:
          - tab "Liste" [selected] [ref=f5e90] [cursor=pointer]
          - tab "Carte" [ref=f5e91] [cursor=pointer]
          - tab "Calendrier" [ref=f5e92] [cursor=pointer]
        - tabpanel "Liste" [ref=f5e93]:
          - heading "12 sur 27 événements" [level=2] [ref=f5e95]
          - list [ref=f5e96]:
            - listitem [ref=f5e97]:
              - article [ref=f5e98]:
                - generic [ref=f5e99]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 4455a379" [ref=f5e100] [cursor=pointer]'
                - generic [ref=f5e103]:
                  - paragraph [ref=f5e104]: Concerts & Musique
                  - heading [level=3] [ref=f5e105]:
                    - link "Soirée en cours 4455a379" [ref=f5e106] [cursor=pointer]:
                      - /url: /events/2ded8313-9566-4639-9f99-a62a05310836
                  - paragraph [ref=f5e107]:
                    - generic [ref=f5e110]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e111]: Dakar
                  - paragraph [ref=f5e112]:
                    - generic [ref=f5e113]:
                      - generic [ref=f5e114]: Dès
                      - generic [ref=f5e115]: 5 000 F CFA
            - listitem [ref=f5e116]:
              - article [ref=f5e117]:
                - generic [ref=f5e118]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 1f41886c" [ref=f5e119] [cursor=pointer]'
                - generic [ref=f5e122]:
                  - paragraph [ref=f5e123]: Concerts & Musique
                  - heading [level=3] [ref=f5e124]:
                    - link "Soirée en cours 1f41886c" [ref=f5e125] [cursor=pointer]:
                      - /url: /events/79cb996c-5d9c-42c0-8504-eb2883725a52
                  - paragraph [ref=f5e126]:
                    - generic [ref=f5e129]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e130]: Dakar
                  - paragraph [ref=f5e131]:
                    - generic [ref=f5e132]:
                      - generic [ref=f5e133]: Dès
                      - generic [ref=f5e134]: 5 000 F CFA
            - listitem [ref=f5e135]:
              - article [ref=f5e136]:
                - generic [ref=f5e137]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours a322b4b2" [ref=f5e138] [cursor=pointer]'
                - generic [ref=f5e141]:
                  - paragraph [ref=f5e142]: Concerts & Musique
                  - heading [level=3] [ref=f5e143]:
                    - link "Soirée en cours a322b4b2" [ref=f5e144] [cursor=pointer]:
                      - /url: /events/e41692a4-2c41-4cda-beb8-180cfb73876b
                  - paragraph [ref=f5e145]:
                    - generic [ref=f5e148]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e149]: Dakar
                  - paragraph [ref=f5e150]:
                    - generic [ref=f5e151]:
                      - generic [ref=f5e152]: Dès
                      - generic [ref=f5e153]: 5 000 F CFA
            - listitem [ref=f5e154]:
              - article [ref=f5e155]:
                - generic [ref=f5e156]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e157] [cursor=pointer]'
                - generic [ref=f5e160]:
                  - paragraph [ref=f5e161]: Concerts & Musique
                  - heading [level=3] [ref=f5e162]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e163] [cursor=pointer]:
                      - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
                  - paragraph [ref=f5e164]:
                    - generic [ref=f5e167]: lun. 14 déc. · 02:30
                  - paragraph [ref=f5e168]: Commence dans 46 min
                  - paragraph [ref=f5e169]: Dakar
                  - paragraph [ref=f5e170]:
                    - generic [ref=f5e171]:
                      - generic [ref=f5e172]: Dès
                      - generic [ref=f5e173]: 5 000 F CFA
            - listitem [ref=f5e174]:
              - article [ref=f5e175]:
                - generic [ref=f5e176]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables e4a7d7" [ref=f5e177] [cursor=pointer]'
                - generic [ref=f5e180]:
                  - paragraph [ref=f5e181]: Concerts & Musique
                  - heading [level=3] [ref=f5e182]:
                    - link "Nuit des tables e4a7d7" [ref=f5e183] [cursor=pointer]:
                      - /url: /events/5373b98e-6ea0-4b19-b3c6-614de3dd0e8d
                  - paragraph [ref=f5e184]:
                    - generic [ref=f5e187]: lun. 14 déc. · 02:40
                  - paragraph [ref=f5e188]: Commence dans 56 min
                  - paragraph [ref=f5e189]: Dakar
                  - paragraph [ref=f5e190]:
                    - generic [ref=f5e191]:
                      - generic [ref=f5e192]: Dès
                      - generic [ref=f5e193]: 5 000 F CFA
            - listitem [ref=f5e194]:
              - article [ref=f5e195]:
                - generic [ref=f5e196]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e197] [cursor=pointer]'
                - generic [ref=f5e200]:
                  - paragraph [ref=f5e201]: Concerts & Musique
                  - heading [level=3] [ref=f5e202]:
                    - link "Concert des Lumières de Gorée" [ref=f5e203] [cursor=pointer]:
                      - /url: /events/2868b5ea-7078-408e-9e46-e20a0296c0e9
                  - paragraph [ref=f5e204]:
                    - generic [ref=f5e207]: lun. 14 déc. · 21:45
                  - paragraph [ref=f5e208]: Commence dans 20 h 01 min
                  - paragraph [ref=f5e209]: Gorée
                  - paragraph [ref=f5e210]:
                    - generic [ref=f5e211]:
                      - generic [ref=f5e212]: Dès
                      - generic [ref=f5e213]: 6 000 F CFA
            - listitem [ref=f5e214]:
              - article [ref=f5e215]:
                - generic [ref=f5e216]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre C c858ea" [ref=f5e217] [cursor=pointer]'
                - generic [ref=f5e220]:
                  - paragraph [ref=f5e221]: Concerts & Musique
                  - heading [level=3] [ref=f5e222]:
                    - link "Combat de la barre C c858ea" [ref=f5e223] [cursor=pointer]:
                      - /url: /events/36503fda-5274-47df-b94a-5ba3f62a7d38
                  - paragraph [ref=f5e224]:
                    - generic [ref=f5e227]: mar. 15 déc. · 03:36
                  - paragraph [ref=f5e228]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e229]: Dakar
                  - paragraph [ref=f5e230]:
                    - generic [ref=f5e231]:
                      - generic [ref=f5e232]: Dès
                      - generic [ref=f5e233]: 15 000 F CFA
            - listitem [ref=f5e234]:
              - article [ref=f5e235]:
                - generic [ref=f5e236]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre A c858ea" [ref=f5e237] [cursor=pointer]'
                - generic [ref=f5e240]:
                  - paragraph [ref=f5e241]: Concerts & Musique
                  - heading [level=3] [ref=f5e242]:
                    - link "Combat de la barre A c858ea" [ref=f5e243] [cursor=pointer]:
                      - /url: /events/4e4b8ba7-7ae3-4bd1-b3b9-c2ae3a124532
                  - paragraph [ref=f5e244]:
                    - generic [ref=f5e247]: mar. 15 déc. · 03:36
                  - paragraph [ref=f5e248]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e249]: Dakar
                  - paragraph [ref=f5e250]:
                    - generic [ref=f5e251]:
                      - generic [ref=f5e252]: Dès
                      - generic [ref=f5e253]: 15 000 F CFA
            - listitem [ref=f5e254]:
              - article [ref=f5e255]:
                - generic [ref=f5e256]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre B c858ea" [ref=f5e257] [cursor=pointer]'
                - generic [ref=f5e260]:
                  - paragraph [ref=f5e261]: Concerts & Musique
                  - heading [level=3] [ref=f5e262]:
                    - link "Combat de la barre B c858ea" [ref=f5e263] [cursor=pointer]:
                      - /url: /events/8f539a35-ed01-4d50-af5d-dbfc623904bf
                  - paragraph [ref=f5e264]:
                    - generic [ref=f5e267]: mar. 15 déc. · 03:36
                  - paragraph [ref=f5e268]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e269]: Dakar
                  - paragraph [ref=f5e270]:
                    - generic [ref=f5e271]:
                      - generic [ref=f5e272]: Dès
                      - generic [ref=f5e273]: 15 000 F CFA
            - listitem [ref=f5e274]:
              - article [ref=f5e275]:
                - generic [ref=f5e276]:
                  - generic: En cours
                  - 'button "Mettre en favori : Brunch des tables 527eb8" [ref=f5e277] [cursor=pointer]'
                - generic [ref=f5e280]:
                  - paragraph [ref=f5e281]: Concerts & Musique
                  - heading [level=3] [ref=f5e282]:
                    - link "Brunch des tables 527eb8" [ref=f5e283] [cursor=pointer]:
                      - /url: /events/118a4c58-0574-4c5a-a87d-8c52f3fc9e67
                  - paragraph [ref=f5e284]:
                    - generic [ref=f5e287]: mar. 15 déc. · 03:40
                  - paragraph [ref=f5e288]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e289]: Dakar
                  - paragraph [ref=f5e290]:
                    - generic [ref=f5e291]:
                      - generic [ref=f5e292]: Dès
                      - generic [ref=f5e293]: 3 000 F CFA
            - listitem [ref=f5e294]:
              - article [ref=f5e295]:
                - generic [ref=f5e296]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 527eb8" [ref=f5e297] [cursor=pointer]'
                - generic [ref=f5e300]:
                  - paragraph [ref=f5e301]: Concerts & Musique
                  - heading [level=3] [ref=f5e302]:
                    - link "Soirée des tables 527eb8" [ref=f5e303] [cursor=pointer]:
                      - /url: /events/a8bc2ccf-764f-41e3-964f-da91b8455792
                  - paragraph [ref=f5e304]:
                    - generic [ref=f5e307]: mar. 15 déc. · 03:40
                  - paragraph [ref=f5e308]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e309]: Dakar
                  - paragraph [ref=f5e310]:
                    - generic [ref=f5e311]:
                      - generic [ref=f5e312]: Dès
                      - generic [ref=f5e313]: 5 000 F CFA
            - listitem [ref=f5e314]:
              - article [ref=f5e315]:
                - generic [ref=f5e316]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e317] [cursor=pointer]'
                - generic [ref=f5e320]:
                  - paragraph [ref=f5e321]: Concerts & Musique
                  - heading [level=3] [ref=f5e322]:
                    - link "Nuit du slam de Kaolack" [ref=f5e323] [cursor=pointer]:
                      - /url: /events/482fcafd-c65a-46bb-9cb8-2641446c88da
                  - paragraph [ref=f5e324]:
                    - generic [ref=f5e327]: mar. 15 déc. · 21:00
                  - paragraph [ref=f5e328]: Commence dans 1 j 19 h
                  - paragraph [ref=f5e329]: Kaolack
                  - generic [ref=f5e330]: Dernières places
                  - paragraph [ref=f5e333]:
                    - generic [ref=f5e334]:
                      - generic [ref=f5e335]: Dès
                      - generic [ref=f5e336]: 3 000 F CFA
          - link "Voir plus d’événements" [ref=f5e338] [cursor=pointer]:
            - /url: /explore?page=2
  - contentinfo [ref=f5e341]:
    - heading "Pied de page" [level=2] [ref=f5e342]
    - generic [ref=f5e343]:
      - generic [ref=f5e344]:
        - paragraph [ref=f5e345]: Event Village
        - paragraph [ref=f5e346]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e347]:
        - paragraph [ref=f5e348]: Sortir
        - list [ref=f5e349]:
          - listitem [ref=f5e350]:
            - link "Explorer les événements" [ref=f5e351] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e352]:
            - link "Aujourd’hui" [ref=f5e353] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e354]:
            - link "Ce week-end" [ref=f5e355] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e356]:
            - link "Événements gratuits" [ref=f5e357] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e358]:
        - paragraph [ref=f5e359]: Services
        - list [ref=f5e360]:
          - listitem [ref=f5e361]:
            - link "Billetterie" [ref=f5e362] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e363]:
            - link "Salles de fête" [ref=f5e364] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e365]:
            - link "Restaurants et tables" [ref=f5e366] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e367]:
        - paragraph [ref=f5e368]: Mon compte
        - list [ref=f5e369]:
          - listitem [ref=f5e370]:
            - link "Mes billets" [ref=f5e371] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e372]:
            - link "Mes commandes" [ref=f5e373] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e374]:
            - link "Notifications" [ref=f5e375] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e376]:
            - link "Mon profil" [ref=f5e377] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e378]:
        - paragraph [ref=f5e379]: Professionnels
        - list [ref=f5e380]:
          - listitem [ref=f5e381]:
            - link "Vendre mes billets" [ref=f5e382] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e383]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e384] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e385]:
        - paragraph [ref=f5e386]: Event Village
        - list [ref=f5e387]:
          - listitem [ref=f5e388]:
            - link "Aide et contact" [ref=f5e389] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e390]:
            - link "Conditions générales" [ref=f5e391] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e392]:
            - link "Confidentialité" [ref=f5e393] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e394]:
            - link "Mentions légales" [ref=f5e395] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e396]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e397]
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
      |                                                                                        ^ Error: contrôles responsive de explorer (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```