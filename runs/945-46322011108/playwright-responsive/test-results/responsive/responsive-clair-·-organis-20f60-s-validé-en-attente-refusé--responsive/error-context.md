# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables — Mes établissements (validé, en attente, refusé)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables à 360 px : exception sur /partner/tables : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f5e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f5e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e49]:
          - paragraph [ref=f5e50]: Outils
          - generic [ref=f5e51]:
            - link "Finances" [ref=f5e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e68] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e72] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e83] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e89]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e90] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e92]: MN
          - generic [ref=f5e93]:
            - generic [ref=f5e94]: Mariama Ndiaye
            - generic [ref=f5e95]: Partenaire
        - generic [ref=f5e96]:
          - button "Se déconnecter" [ref=f5e97] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e102] [cursor=pointer]
    - generic [ref=f5e106]:
      - banner [ref=f5e107]:
        - link "Rechercher un événement…" [ref=f5e109] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e114]:
          - button "Notifications, 37 non lues" [ref=f5e116] [cursor=pointer]:
            - generic [ref=f5e120]: "37"
          - button "Mariama Ndiaye" [ref=f5e122] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e123]: MN
      - main [ref=f5e125]:
        - generic [ref=f5e127]:
          - generic [ref=f5e129]:
            - generic [ref=f5e130]:
              - heading "Mes établissements" [level=1] [ref=f5e131]
              - paragraph [ref=f5e132]: 8 établissements · aucune réservation aujourd’hui.
            - generic [ref=f5e133]:
              - link "Recettes" [ref=f5e134] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=f5e140] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=f5e144]:
            - status [ref=f5e145]:
              - generic [ref=f5e150]:
                - paragraph [ref=f5e151]: Une demande attend votre réponse
                - generic [ref=f5e152]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=f5e153]:
              - generic [ref=f5e154]: Aucune photo
              - generic [ref=f5e162]:
                - generic [ref=f5e163]: Validé
                - generic [ref=f5e166]:
                  - heading "Le Fromager de3309" [level=2] [ref=f5e167]
                  - paragraph [ref=f5e168]: Restaurant · Dakar
                  - paragraph [ref=f5e169]:
                    - generic [ref=f5e173]: Rue 6, Médina
                - generic [ref=f5e174]:
                  - generic [ref=f5e175]:
                    - term [ref=f5e182]: tables
                    - definition [ref=f5e183]: "0"
                  - generic [ref=f5e184]:
                    - term [ref=f5e190]: réservations aujourd’hui
                    - definition [ref=f5e191]: "0"
                  - generic [ref=f5e192]:
                    - term [ref=f5e199]: à accepter
                    - definition [ref=f5e200]: "0"
                - generic [ref=f5e201]:
                  - link "Planning du jour" [ref=f5e202] [cursor=pointer]:
                    - /url: /partner/tables/d1d65d10-235b-49cc-90e5-618a31770cc0
                  - link "Modifier" [ref=f5e207] [cursor=pointer]:
                    - /url: /partner/tables/edition/d1d65d10-235b-49cc-90e5-618a31770cc0
            - article [ref=f5e213]:
              - generic [ref=f5e214]: Aucune photo
              - generic [ref=f5e222]:
                - generic [ref=f5e223]: Validé
                - generic [ref=f5e226]:
                  - heading "Chez Fatou de3309" [level=2] [ref=f5e227]
                  - paragraph [ref=f5e228]: Restaurant · Dakar
                  - paragraph [ref=f5e229]:
                    - generic [ref=f5e233]: Rue 6, Médina
                - generic [ref=f5e234]:
                  - generic [ref=f5e235]:
                    - term [ref=f5e242]: tables
                    - definition [ref=f5e243]: "0"
                  - generic [ref=f5e244]:
                    - term [ref=f5e250]: réservations aujourd’hui
                    - definition [ref=f5e251]: "0"
                  - generic [ref=f5e252]:
                    - term [ref=f5e259]: à accepter
                    - definition [ref=f5e260]: "0"
                - generic [ref=f5e261]:
                  - link "Planning du jour" [ref=f5e262] [cursor=pointer]:
                    - /url: /partner/tables/fac3dcfe-41ae-49c2-96ef-04c175a868af
                  - link "Modifier" [ref=f5e267] [cursor=pointer]:
                    - /url: /partner/tables/edition/fac3dcfe-41ae-49c2-96ef-04c175a868af
            - article [ref=f5e273]:
              - generic [ref=f5e274]: Aucune photo
              - generic [ref=f5e282]:
                - generic [ref=f5e283]: Validé
                - generic [ref=f5e286]:
                  - heading "Le Fromager 920ae0" [level=2] [ref=f5e287]
                  - paragraph [ref=f5e288]: Restaurant · Dakar
                  - paragraph [ref=f5e289]:
                    - generic [ref=f5e293]: Avenue Blaise Diagne, Dakar
                - generic [ref=f5e294]:
                  - generic [ref=f5e295]:
                    - term [ref=f5e302]: tables
                    - definition [ref=f5e303]: "0"
                  - generic [ref=f5e304]:
                    - term [ref=f5e310]: réservations aujourd’hui
                    - definition [ref=f5e311]: "0"
                  - generic [ref=f5e312]:
                    - term [ref=f5e319]: à accepter
                    - definition [ref=f5e320]: "0"
                - generic [ref=f5e321]:
                  - link "Planning du jour" [ref=f5e322] [cursor=pointer]:
                    - /url: /partner/tables/649422c7-7851-4c73-a122-3c02a93982c0
                  - link "Modifier" [ref=f5e327] [cursor=pointer]:
                    - /url: /partner/tables/edition/649422c7-7851-4c73-a122-3c02a93982c0
            - article [ref=f5e333]:
              - generic [ref=f5e334]: Aucune photo
              - generic [ref=f5e342]:
                - generic [ref=f5e343]: Validé
                - generic [ref=f5e346]:
                  - heading "Le Baobab 920ae0" [level=2] [ref=f5e347]
                  - paragraph [ref=f5e348]: Restaurant · Dakar
                  - paragraph [ref=f5e349]:
                    - generic [ref=f5e353]: Rue 10, Médina
                - generic [ref=f5e354]:
                  - generic [ref=f5e355]:
                    - term [ref=f5e362]: tables
                    - definition [ref=f5e363]: "0"
                  - generic [ref=f5e364]:
                    - term [ref=f5e370]: réservations aujourd’hui
                    - definition [ref=f5e371]: "0"
                  - generic [ref=f5e372]:
                    - term [ref=f5e379]: à accepter
                    - definition [ref=f5e380]: "0"
                - generic [ref=f5e381]:
                  - link "Planning du jour" [ref=f5e382] [cursor=pointer]:
                    - /url: /partner/tables/d1accad7-12b2-423c-9be5-3e71081da825
                  - link "Modifier" [ref=f5e387] [cursor=pointer]:
                    - /url: /partner/tables/edition/d1accad7-12b2-423c-9be5-3e71081da825
            - article [ref=f5e393]:
              - generic [ref=f5e395]:
                - generic [ref=f5e396]:
                  - generic [ref=f5e397]: Validé
                  - generic [ref=f5e399]: 1 demande à accepter
                - generic [ref=f5e407]:
                  - heading "Le Petit Jardin" [level=2] [ref=f5e408]
                  - paragraph [ref=f5e409]: Restaurant · Dakar
                  - paragraph [ref=f5e410]:
                    - generic [ref=f5e414]: Rue 10, Sicap Liberté 2
                - generic [ref=f5e415]:
                  - generic [ref=f5e416]:
                    - term [ref=f5e423]: tables
                    - definition [ref=f5e424]: "4"
                  - generic [ref=f5e425]:
                    - term [ref=f5e431]: réservations aujourd’hui
                    - definition [ref=f5e432]: "0"
                  - generic [ref=f5e433]:
                    - term [ref=f5e440]: à accepter
                    - definition [ref=f5e441]: "1"
                - generic [ref=f5e442]:
                  - link "Planning du jour" [ref=f5e443] [cursor=pointer]:
                    - /url: /partner/tables/a897f808-3e21-4609-9588-eb447d3ab6e9
                  - link "Modifier" [ref=f5e448] [cursor=pointer]:
                    - /url: /partner/tables/edition/a897f808-3e21-4609-9588-eb447d3ab6e9
            - article [ref=f5e454]:
              - generic [ref=f5e456]:
                - generic [ref=f5e457]: Refusé
                - generic [ref=f5e460]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=f5e461]
                  - paragraph [ref=f5e462]: Espace · Dakar
                  - paragraph [ref=f5e463]:
                    - generic [ref=f5e467]: Route des Almadies
                - status [ref=f5e468]:
                  - generic [ref=f5e473]:
                    - paragraph [ref=f5e474]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=f5e475]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=f5e477]:
                  - generic [ref=f5e478]:
                    - term [ref=f5e485]: tables
                    - definition [ref=f5e486]: "2"
                  - generic [ref=f5e487]:
                    - term [ref=f5e493]: réservations aujourd’hui
                    - definition [ref=f5e494]: "0"
                  - generic [ref=f5e495]:
                    - term [ref=f5e502]: à accepter
                    - definition [ref=f5e503]: "0"
                - generic [ref=f5e504]:
                  - link "Planning du jour" [ref=f5e505] [cursor=pointer]:
                    - /url: /partner/tables/573fcd3d-d203-49a0-809f-fc3a55cfc930
                  - link "Corriger et renvoyer" [ref=f5e510] [cursor=pointer]:
                    - /url: /partner/tables/edition/573fcd3d-d203-49a0-809f-fc3a55cfc930
            - article [ref=f5e516]:
              - generic [ref=f5e518]:
                - generic [ref=f5e519]: En attente de validation
                - generic [ref=f5e522]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=f5e523]
                  - paragraph [ref=f5e524]: Bar · Dakar
                  - paragraph [ref=f5e525]:
                    - generic [ref=f5e529]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=f5e530]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=f5e531]:
                  - generic [ref=f5e532]:
                    - term [ref=f5e539]: tables
                    - definition [ref=f5e540]: "3"
                  - generic [ref=f5e541]:
                    - term [ref=f5e547]: réservations aujourd’hui
                    - definition [ref=f5e548]: "0"
                  - generic [ref=f5e549]:
                    - term [ref=f5e556]: à accepter
                    - definition [ref=f5e557]: "0"
                - generic [ref=f5e558]:
                  - link "Planning du jour" [ref=f5e559] [cursor=pointer]:
                    - /url: /partner/tables/3f491a90-6db3-4c92-9bb3-ae03ba53a22d
                  - link "Modifier" [ref=f5e564] [cursor=pointer]:
                    - /url: /partner/tables/edition/3f491a90-6db3-4c92-9bb3-ae03ba53a22d
            - article [ref=f5e570]:
              - generic [ref=f5e572]:
                - generic [ref=f5e573]: Validé
                - generic [ref=f5e576]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=f5e577]
                  - paragraph [ref=f5e578]: Restaurant · Dakar
                  - paragraph [ref=f5e579]:
                    - generic [ref=f5e583]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=f5e584]:
                  - generic [ref=f5e585]:
                    - term [ref=f5e592]: tables
                    - definition [ref=f5e593]: "8"
                  - generic [ref=f5e594]:
                    - term [ref=f5e600]: réservations aujourd’hui
                    - definition [ref=f5e601]: "0"
                  - generic [ref=f5e602]:
                    - term [ref=f5e609]: à accepter
                    - definition [ref=f5e610]: "0"
                - generic [ref=f5e611]:
                  - link "Planning du jour" [ref=f5e612] [cursor=pointer]:
                    - /url: /partner/tables/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
                  - link "Modifier" [ref=f5e617] [cursor=pointer]:
                    - /url: /partner/tables/edition/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
  - alert [ref=f5e623]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```