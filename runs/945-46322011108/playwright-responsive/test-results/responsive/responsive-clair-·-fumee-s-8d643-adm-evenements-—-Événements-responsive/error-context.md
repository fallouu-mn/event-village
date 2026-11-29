# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-evenements — Événements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-evenements (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "erreur d'hydratation sur adm-evenements à 360 px : exception sur /admin/events : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "erreur d'hydratation sur adm-evenements à 390 px : exception sur /admin/events : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "erreur d'hydratation sur adm-evenements à 1024 px : exception sur /admin/events : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 65 non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e178]:
            - generic [ref=f5e179]:
              - heading "Événements" [level=1] [ref=f5e180]
              - paragraph [ref=f5e181]: Examinez les soumissions des organisateurs, puis suivez chaque événement tout au long de son cycle de vie.
            - status [ref=f5e183]: En direct
          - search "Rechercher un événement" [ref=f5e185]:
            - generic [ref=f5e186]:
              - generic [ref=f5e187]: Rechercher par titre
              - searchbox "Rechercher par titre" [ref=f5e189]
          - tablist "Statut des événements" [ref=f5e192]:
            - tab "En attente de validation , 4" [selected] [ref=f5e193] [cursor=pointer]:
              - generic [ref=f5e194]: En attente de validation
              - generic [ref=f5e195]:
                - generic [ref=f5e196]: ","
                - text: "4"
            - tab "Publié , 27" [ref=f5e197] [cursor=pointer]:
              - generic [ref=f5e198]: Publié
              - generic [ref=f5e199]:
                - generic [ref=f5e200]: ","
                - text: "27"
            - tab "Validé , 2" [ref=f5e201] [cursor=pointer]:
              - generic [ref=f5e202]: Validé
              - generic [ref=f5e203]:
                - generic [ref=f5e204]: ","
                - text: "2"
            - tab "Suspendu , 2" [ref=f5e205] [cursor=pointer]:
              - generic [ref=f5e206]: Suspendu
              - generic [ref=f5e207]:
                - generic [ref=f5e208]: ","
                - text: "2"
            - tab "Brouillon , 3" [ref=f5e209] [cursor=pointer]:
              - generic [ref=f5e210]: Brouillon
              - generic [ref=f5e211]:
                - generic [ref=f5e212]: ","
                - text: "3"
            - tab "Terminé , 4" [ref=f5e213] [cursor=pointer]:
              - generic [ref=f5e214]: Terminé
              - generic [ref=f5e215]:
                - generic [ref=f5e216]: ","
                - text: "4"
            - tab "Annulé , 4" [ref=f5e217] [cursor=pointer]:
              - generic [ref=f5e218]: Annulé
              - generic [ref=f5e219]:
                - generic [ref=f5e220]: ","
                - text: "4"
            - tab "Tous" [ref=f5e221] [cursor=pointer]
          - tabpanel "En attente de validation , 4" [ref=f5e223]:
            - paragraph [ref=f5e224]: Soumis à l’équipe Event Village, qui vérifie la fiche avant validation.
            - 'region "Événements : En attente de validation" [ref=f5e226]':
              - table [ref=f5e227]:
                - caption [ref=f5e228]: "Événements : En attente de validation"
                - rowgroup [ref=f5e229]:
                  - row [ref=f5e230]:
                    - columnheader "Événement" [ref=f5e231]
                    - columnheader "Organisateur" [ref=f5e232]
                    - columnheader "Date" [ref=f5e233]
                    - columnheader "Statut" [ref=f5e234]
                    - columnheader "Soumis le" [ref=f5e235]
                    - columnheader "Action" [ref=f5e236]
                - rowgroup [ref=f5e237]:
                  - row [ref=f5e238]:
                    - cell "Matinée gospel et chorales Théâtre de verdure de Sicap, Dakar" [ref=f5e239]:
                      - generic [ref=f5e240]:
                        - link "Matinée gospel et chorales" [ref=f5e241] [cursor=pointer]:
                          - /url: /admin/events/fe774983-238c-4430-bbaa-5bd050797ff8
                        - generic [ref=f5e242]: Théâtre de verdure de Sicap, Dakar
                    - cell "Baobab Scène Productions" [ref=f5e243]
                    - cell "mer. 23 déc. 2026 à 10:00" [ref=f5e244]
                    - cell "En attente de validation" [ref=f5e245]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e246]: En attente de validation
                    - cell [ref=f5e249]:
                      - time [ref=f5e250]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e251]:
                      - link "Examiner" [ref=f5e252] [cursor=pointer]:
                        - /url: /admin/events/fe774983-238c-4430-bbaa-5bd050797ff8
                  - row [ref=f5e254]:
                    - cell "Exposition-vente de l’artisanat de Thiès Halle du Marché Moderne, Thiès" [ref=f5e255]:
                      - generic [ref=f5e256]:
                        - link "Exposition-vente de l’artisanat de Thiès" [ref=f5e257] [cursor=pointer]:
                          - /url: /admin/events/0af314f8-1786-4e6c-8e01-541aef8f18af
                        - generic [ref=f5e258]: Halle du Marché Moderne, Thiès
                    - cell "Atelier Petite-Côte" [ref=f5e259]
                    - cell "ven. 18 déc. 2026 à 09:00" [ref=f5e260]
                    - cell "En attente de validation" [ref=f5e261]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e262]: En attente de validation
                    - cell [ref=f5e265]:
                      - time [ref=f5e266]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e267]:
                      - link "Examiner" [ref=f5e268] [cursor=pointer]:
                        - /url: /admin/events/0af314f8-1786-4e6c-8e01-541aef8f18af
                  - row [ref=f5e270]:
                    - cell "Atelier cuisine du thiéboudienne Maison des Saveurs, Kaolack" [ref=f5e271]:
                      - generic [ref=f5e272]:
                        - link "Atelier cuisine du thiéboudienne" [ref=f5e273] [cursor=pointer]:
                          - /url: /admin/events/f0314fdb-70a9-48d0-bef7-c385151c139b
                        - generic [ref=f5e274]: Maison des Saveurs, Kaolack
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f5e275]
                    - cell "mar. 15 déc. 2026 à 10:00" [ref=f5e276]
                    - cell "En attente de validation" [ref=f5e277]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e278]: En attente de validation
                    - cell [ref=f5e281]:
                      - time [ref=f5e282]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e283]:
                      - link "Examiner" [ref=f5e284] [cursor=pointer]:
                        - /url: /admin/events/f0314fdb-70a9-48d0-bef7-c385151c139b
                  - row [ref=f5e286]:
                    - cell "Festival des musiques du Saloum Parc de la Promenade, Kaolack" [ref=f5e287]:
                      - generic [ref=f5e288]:
                        - link "Festival des musiques du Saloum" [ref=f5e289] [cursor=pointer]:
                          - /url: /admin/events/241b9d07-156f-48cc-bfa4-dba93a8d8c7f
                        - generic [ref=f5e290]: Parc de la Promenade, Kaolack
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f5e291]
                    - cell "ven. 1 janv. 2027 à 17:00" [ref=f5e292]
                    - cell "En attente de validation" [ref=f5e293]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e294]: En attente de validation
                    - cell [ref=f5e297]:
                      - time [ref=f5e298]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e299]:
                      - link "Examiner" [ref=f5e300] [cursor=pointer]:
                        - /url: /admin/events/241b9d07-156f-48cc-bfa4-dba93a8d8c7f
  - alert [ref=f5e302]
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
      |                                                                                        ^ Error: contrôles responsive de adm-evenements (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```