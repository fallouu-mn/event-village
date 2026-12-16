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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "1024 px : 1 cible(s) < 44 px : button « Mon compte » 38×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications" [ref=f5e37] [cursor=pointer]
          - button "Mon compte" [ref=f5e42] [cursor=pointer]
    - main [ref=f5e48]:
      - generic [ref=f5e50]:
        - heading "Explorer les événements" [level=1] [ref=f5e51]
        - region "Recherche et filtres" [ref=f5e52]:
          - generic [ref=f5e53]:
            - generic [ref=f5e55]:
              - generic [ref=f5e56]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=f5e58]
            - button "Filtres" [ref=f5e59] [cursor=pointer]
          - generic [ref=f5e63]:
            - group "Date et prix" [ref=f5e64]:
              - button "Quand ?" [ref=f5e65] [cursor=pointer]
            - group "Catégorie" [ref=f5e68]:
              - button "Toutes" [pressed] [ref=f5e69] [cursor=pointer]
              - button "Concerts & Musique" [ref=f5e72] [cursor=pointer]
              - button "Festivals" [ref=f5e73] [cursor=pointer]
              - button "Gastronomie & Tables" [ref=f5e74] [cursor=pointer]
              - button "Salles & Réceptions" [ref=f5e75] [cursor=pointer]
            - link "Prestataires" [ref=f5e76] [cursor=pointer]:
              - /url: /explore/prestataires
        - region "Liste des événements" [ref=f5e82]:
          - heading "12 sur 27 événements" [level=2] [ref=f5e84]
          - list [ref=f5e85]:
            - listitem [ref=f5e86]:
              - article [ref=f5e87]:
                - generic [ref=f5e88]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours ea6ef567" [ref=f5e89] [cursor=pointer]'
                - generic [ref=f5e92]:
                  - paragraph [ref=f5e93]: Concerts & Musique
                  - heading [level=3] [ref=f5e94]:
                    - link "Soirée en cours ea6ef567" [ref=f5e95] [cursor=pointer]:
                      - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                  - paragraph [ref=f5e96]:
                    - generic [ref=f5e99]: Aujourd’hui · 14:28
                  - paragraph [ref=f5e100]: Dakar
                  - paragraph [ref=f5e101]:
                    - generic [ref=f5e102]:
                      - generic [ref=f5e103]: Dès
                      - generic [ref=f5e104]: 5 000 F CFA
            - listitem [ref=f5e105]:
              - article [ref=f5e106]:
                - generic [ref=f5e107]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours b8751ee6" [ref=f5e108] [cursor=pointer]'
                - generic [ref=f5e111]:
                  - paragraph [ref=f5e112]: Concerts & Musique
                  - heading [level=3] [ref=f5e113]:
                    - link "Soirée en cours b8751ee6" [ref=f5e114] [cursor=pointer]:
                      - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                  - paragraph [ref=f5e115]:
                    - generic [ref=f5e118]: Aujourd’hui · 14:28
                  - paragraph [ref=f5e119]: Dakar
                  - paragraph [ref=f5e120]:
                    - generic [ref=f5e121]:
                      - generic [ref=f5e122]: Dès
                      - generic [ref=f5e123]: 5 000 F CFA
            - listitem [ref=f5e124]:
              - article [ref=f5e125]:
                - generic [ref=f5e126]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 7093cd43" [ref=f5e127] [cursor=pointer]'
                - generic [ref=f5e130]:
                  - paragraph [ref=f5e131]: Concerts & Musique
                  - heading [level=3] [ref=f5e132]:
                    - link "Soirée en cours 7093cd43" [ref=f5e133] [cursor=pointer]:
                      - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                  - paragraph [ref=f5e134]:
                    - generic [ref=f5e137]: Aujourd’hui · 14:28
                  - paragraph [ref=f5e138]: Dakar
                  - paragraph [ref=f5e139]:
                    - generic [ref=f5e140]:
                      - generic [ref=f5e141]: Dès
                      - generic [ref=f5e142]: 5 000 F CFA
            - listitem [ref=f5e143]:
              - article [ref=f5e144]:
                - generic [ref=f5e145]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e146] [cursor=pointer]'
                - generic [ref=f5e149]:
                  - paragraph [ref=f5e150]: Concerts & Musique
                  - heading [level=3] [ref=f5e151]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e152] [cursor=pointer]:
                      - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                  - paragraph [ref=f5e153]:
                    - generic [ref=f5e156]: Aujourd’hui · 15:30
                  - paragraph [ref=f5e157]: Commence dans 38 min
                  - paragraph [ref=f5e158]: Dakar
                  - paragraph [ref=f5e159]:
                    - generic [ref=f5e160]:
                      - generic [ref=f5e161]: Dès
                      - generic [ref=f5e162]: 5 000 F CFA
            - listitem [ref=f5e163]:
              - article [ref=f5e164]:
                - generic [ref=f5e165]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables 2bd082" [ref=f5e166] [cursor=pointer]'
                - generic [ref=f5e169]:
                  - paragraph [ref=f5e170]: Concerts & Musique
                  - heading [level=3] [ref=f5e171]:
                    - link "Nuit des tables 2bd082" [ref=f5e172] [cursor=pointer]:
                      - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                  - paragraph [ref=f5e173]:
                    - generic [ref=f5e176]: Aujourd’hui · 15:51
                  - paragraph [ref=f5e177]: Commence dans 59 min
                  - paragraph [ref=f5e178]: Dakar
                  - paragraph [ref=f5e179]:
                    - generic [ref=f5e180]:
                      - generic [ref=f5e181]: Dès
                      - generic [ref=f5e182]: 5 000 F CFA
            - listitem [ref=f5e183]:
              - article [ref=f5e184]:
                - generic [ref=f5e185]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e186] [cursor=pointer]'
                - generic [ref=f5e189]:
                  - paragraph [ref=f5e190]: Concerts & Musique
                  - heading [level=3] [ref=f5e191]:
                    - link "Concert des Lumières de Gorée" [ref=f5e192] [cursor=pointer]:
                      - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                  - paragraph [ref=f5e193]:
                    - generic [ref=f5e196]: Demain · 10:45
                  - paragraph [ref=f5e197]: Commence dans 19 h 53 min
                  - paragraph [ref=f5e198]: Gorée
                  - paragraph [ref=f5e199]:
                    - generic [ref=f5e200]:
                      - generic [ref=f5e201]: Dès
                      - generic [ref=f5e202]: 6 000 F CFA
            - listitem [ref=f5e203]:
              - article [ref=f5e204]:
                - generic [ref=f5e205]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre A 7c6d57" [ref=f5e206] [cursor=pointer]'
                - generic [ref=f5e209]:
                  - paragraph [ref=f5e210]: Concerts & Musique
                  - heading [level=3] [ref=f5e211]:
                    - link "Combat de la barre A 7c6d57" [ref=f5e212] [cursor=pointer]:
                      - /url: /events/866439d6-7baf-4ffe-a57c-e428347fd01f
                  - paragraph [ref=f5e213]:
                    - generic [ref=f5e216]: Demain · 16:48
                  - paragraph [ref=f5e217]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e218]: Dakar
                  - paragraph [ref=f5e219]:
                    - generic [ref=f5e220]:
                      - generic [ref=f5e221]: Dès
                      - generic [ref=f5e222]: 15 000 F CFA
            - listitem [ref=f5e223]:
              - article [ref=f5e224]:
                - generic [ref=f5e225]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre B 7c6d57" [ref=f5e226] [cursor=pointer]'
                - generic [ref=f5e229]:
                  - paragraph [ref=f5e230]: Concerts & Musique
                  - heading [level=3] [ref=f5e231]:
                    - link "Combat de la barre B 7c6d57" [ref=f5e232] [cursor=pointer]:
                      - /url: /events/9c2b234c-be54-4784-8a32-0b6e77807cc1
                  - paragraph [ref=f5e233]:
                    - generic [ref=f5e236]: Demain · 16:48
                  - paragraph [ref=f5e237]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e238]: Dakar
                  - paragraph [ref=f5e239]:
                    - generic [ref=f5e240]:
                      - generic [ref=f5e241]: Dès
                      - generic [ref=f5e242]: 15 000 F CFA
            - listitem [ref=f5e243]:
              - article [ref=f5e244]:
                - generic [ref=f5e245]:
                  - generic: En cours
                  - 'button "Mettre en favori : Combat de la barre C 7c6d57" [ref=f5e246] [cursor=pointer]'
                - generic [ref=f5e249]:
                  - paragraph [ref=f5e250]: Concerts & Musique
                  - heading [level=3] [ref=f5e251]:
                    - link "Combat de la barre C 7c6d57" [ref=f5e252] [cursor=pointer]:
                      - /url: /events/a6c1eea9-4ed7-4122-823b-91e0d03a1dbb
                  - paragraph [ref=f5e253]:
                    - generic [ref=f5e256]: Demain · 16:48
                  - paragraph [ref=f5e257]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e258]: Dakar
                  - paragraph [ref=f5e259]:
                    - generic [ref=f5e260]:
                      - generic [ref=f5e261]: Dès
                      - generic [ref=f5e262]: 15 000 F CFA
            - listitem [ref=f5e263]:
              - article [ref=f5e264]:
                - generic [ref=f5e265]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 9fba17" [ref=f5e266] [cursor=pointer]'
                - generic [ref=f5e269]:
                  - paragraph [ref=f5e270]: Concerts & Musique
                  - heading [level=3] [ref=f5e271]:
                    - link "Soirée des tables 9fba17" [ref=f5e272] [cursor=pointer]:
                      - /url: /events/418eb1b2-1738-417a-8082-d648637fb75d
                  - paragraph [ref=f5e273]:
                    - generic [ref=f5e276]: Demain · 16:51
                  - paragraph [ref=f5e277]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e278]: Dakar
                  - paragraph [ref=f5e279]:
                    - generic [ref=f5e280]:
                      - generic [ref=f5e281]: Dès
                      - generic [ref=f5e282]: 5 000 F CFA
            - listitem [ref=f5e283]:
              - article [ref=f5e284]:
                - generic [ref=f5e285]:
                  - generic: En cours
                  - 'button "Mettre en favori : Brunch des tables 9fba17" [ref=f5e286] [cursor=pointer]'
                - generic [ref=f5e289]:
                  - paragraph [ref=f5e290]: Concerts & Musique
                  - heading [level=3] [ref=f5e291]:
                    - link "Brunch des tables 9fba17" [ref=f5e292] [cursor=pointer]:
                      - /url: /events/5e5fcbd8-502d-4c04-84b9-ee29a06ae1b5
                  - paragraph [ref=f5e293]:
                    - generic [ref=f5e296]: Demain · 16:51
                  - paragraph [ref=f5e297]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e298]: Dakar
                  - paragraph [ref=f5e299]:
                    - generic [ref=f5e300]:
                      - generic [ref=f5e301]: Dès
                      - generic [ref=f5e302]: 3 000 F CFA
            - listitem [ref=f5e303]:
              - article [ref=f5e304]:
                - generic [ref=f5e305]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e306] [cursor=pointer]'
                - generic [ref=f5e309]:
                  - paragraph [ref=f5e310]: Concerts & Musique
                  - heading [level=3] [ref=f5e311]:
                    - link "Nuit du slam de Kaolack" [ref=f5e312] [cursor=pointer]:
                      - /url: /events/f11e23d4-36b7-4c91-b8c2-34a7f75751da
                  - paragraph [ref=f5e313]:
                    - generic [ref=f5e316]: Demain · 21:00
                  - paragraph [ref=f5e317]: Commence dans 1 j 6 h
                  - paragraph [ref=f5e318]: Kaolack
                  - generic [ref=f5e319]: Dernières places
                  - paragraph [ref=f5e322]:
                    - generic [ref=f5e323]:
                      - generic [ref=f5e324]: Dès
                      - generic [ref=f5e325]: 3 000 F CFA
          - link "Voir plus d’événements" [ref=f5e327] [cursor=pointer]:
            - /url: /explore?page=2
        - button "Carte" [ref=f5e329] [cursor=pointer]
  - contentinfo [ref=f5e333]:
    - heading "Pied de page" [level=2] [ref=f5e334]
    - generic [ref=f5e335]:
      - generic [ref=f5e336]:
        - paragraph [ref=f5e337]: Event Village
        - paragraph [ref=f5e338]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e339]:
        - paragraph [ref=f5e340]: Sortir
        - list [ref=f5e341]:
          - listitem [ref=f5e342]:
            - link "Explorer" [ref=f5e343] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e344]:
            - link "Ce week-end" [ref=f5e345] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e346]:
            - link "Gratuits" [ref=f5e347] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e348]:
        - paragraph [ref=f5e349]: Réserver
        - list [ref=f5e350]:
          - listitem [ref=f5e351]:
            - link "Salles de fête" [ref=f5e352] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e353]:
            - link "Restaurants et tables" [ref=f5e354] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e355]:
        - paragraph [ref=f5e356]: Professionnels
        - list [ref=f5e357]:
          - listitem [ref=f5e358]:
            - link "Vendre mes billets" [ref=f5e359] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e360]:
            - link "Proposer ma salle" [ref=f5e361] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e362]:
        - paragraph [ref=f5e363]: Aide
        - list [ref=f5e364]:
          - listitem [ref=f5e365]:
            - link "Aide et contact" [ref=f5e366] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e368]:
            - link "Conditions" [ref=f5e369] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e370]:
            - link "Confidentialité" [ref=f5e371] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e372]:
            - link "Mentions légales" [ref=f5e373] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e374]:
      - generic [ref=f5e375]: © Event Village 2026
  - alert [ref=f5e376]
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