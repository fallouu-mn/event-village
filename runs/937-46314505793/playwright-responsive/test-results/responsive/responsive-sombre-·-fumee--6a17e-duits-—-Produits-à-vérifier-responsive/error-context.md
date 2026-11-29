# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-produits — Produits à vérifier
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-produits (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-produits à 1440 px : exception sur /admin/products : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e69]:
          - paragraph [ref=f2e70]: Finances
          - link "Finance" [ref=f2e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f2e76]:
          - paragraph [ref=f2e77]: Engagement
          - generic [ref=f2e78]:
            - link "Parrainage" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e93]:
          - paragraph [ref=f2e94]: Système
          - generic [ref=f2e95]:
            - link "Réglages" [ref=f2e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e141]: ES
          - generic [ref=f2e142]:
            - generic [ref=f2e143]: Elhadji SuperAdmin
            - generic [ref=f2e144]: Super-administrateur
        - generic [ref=f2e145]:
          - button "Se déconnecter" [ref=f2e146] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e151] [cursor=pointer]
    - generic [ref=f2e159]:
      - banner [ref=f2e160]:
        - link "Rechercher un événement…" [ref=f2e162] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e167]:
          - button "Notifications, 65 non lues" [ref=f2e169] [cursor=pointer]:
            - generic [ref=f2e173]: "65"
          - button "Elhadji SuperAdmin" [ref=f2e175] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e176]: ES
      - main [ref=f2e178]:
        - generic [ref=f2e180]:
          - generic [ref=f2e183]:
            - heading "Produits à vérifier" [level=1] [ref=f2e184]
            - paragraph [ref=f2e185]: Un produit dont le nom, la description, la catégorie ou un supplément contient un mot de la liste ne se vend pas en ligne tant que vous n’avez pas décidé. Les produits marqués « réglementé » par leur partenaire, ou mis à vérifier par l’administration, sont aussi listés.
          - tablist "Produits à vérifier" [ref=f2e187]:
            - tab "À vérifier , 3" [selected] [ref=f2e188] [cursor=pointer]:
              - generic [ref=f2e189]: À vérifier
              - generic [ref=f2e190]:
                - generic [ref=f2e191]: ","
                - text: "3"
            - tab "Mettre à vérifier" [ref=f2e192] [cursor=pointer]
            - tab "Historique" [ref=f2e194] [cursor=pointer]
            - tab "Liste des mots , 36" [ref=f2e196] [cursor=pointer]:
              - generic [ref=f2e197]: Liste des mots
              - generic [ref=f2e198]:
                - generic [ref=f2e199]: ","
                - text: "36"
          - tabpanel "À vérifier , 3" [ref=f2e200]:
            - list [ref=f2e201]:
              - listitem [ref=f2e202]:
                - generic [ref=f2e213]:
                  - generic [ref=f2e214]:
                    - generic [ref=f2e215]:
                      - 'heading "Mot trouvé : Whisky 12 ans" [level=2] [ref=f2e216]':
                        - mark [ref=f2e217]:
                          - generic [ref=f2e218]: "Mot trouvé :"
                          - text: Whisky
                        - text: 12 ans
                      - paragraph [ref=f2e219]:
                        - generic [ref=f2e220]: Chez Fatou 473b27
                        - generic [ref=f2e226]: Saloum Culture
                        - generic [ref=f2e227]:
                          - text: Signalé le
                          - time [ref=f2e228]: dim. 29 nov. 2026 à 22:00
                      - paragraph [ref=f2e229]:
                        - generic [ref=f2e232]: "Catégorie : Boissons 473b27"
                    - generic [ref=f2e233]: 15 000 F CFA
                  - generic [ref=f2e234]:
                    - generic [ref=f2e235]: "Mot trouvé : whisky"
                    - generic [ref=f2e240]: Marqué réglementé par la partenaire (Alcool)
                  - paragraph [ref=f2e247]: "La partenaire a coché « réglementé » : même autorisé, le produit reste affiché sans vente en ligne tant que la case est cochée."
                  - generic [ref=f2e248]:
                    - button "Autoriser à la vente" [ref=f2e249] [cursor=pointer]
                    - button "Refuser à la vente" [ref=f2e255] [cursor=pointer]
              - listitem [ref=f2e262]:
                - generic [ref=f2e273]:
                  - generic [ref=f2e274]:
                    - generic [ref=f2e275]:
                      - 'heading "Mot trouvé : Bière Mot trouvé : Gazelle 65 cl" [level=2] [ref=f2e276]':
                        - mark [ref=f2e277]:
                          - generic [ref=f2e278]: "Mot trouvé :"
                          - text: Bière
                        - mark [ref=f2e279]:
                          - generic [ref=f2e280]: "Mot trouvé :"
                          - text: Gazelle
                        - text: 65 cl
                      - paragraph [ref=f2e281]:
                        - generic [ref=f2e282]: Chez Fatou 473b27
                        - generic [ref=f2e288]: Saloum Culture
                        - generic [ref=f2e289]:
                          - text: Signalé le
                          - time [ref=f2e290]: dim. 29 nov. 2026 à 22:00
                      - paragraph [ref=f2e291]:
                        - generic [ref=f2e294]: "Catégorie : Boissons 473b27"
                    - generic [ref=f2e295]: 1 500 F CFA
                  - generic [ref=f2e296]: "Mots trouvés : bière, gazelle"
                  - paragraph [ref=f2e302]:
                    - mark [ref=f2e303]:
                      - generic [ref=f2e304]: "Mot trouvé :"
                      - text: Bière
                    - text: blonde locale, servie fraîche.
                  - generic [ref=f2e305]:
                    - button "Autoriser à la vente" [ref=f2e306] [cursor=pointer]
                    - button "Refuser à la vente" [ref=f2e312] [cursor=pointer]
              - listitem [ref=f2e319]:
                - generic [ref=f2e330]:
                  - generic [ref=f2e331]:
                    - generic [ref=f2e332]:
                      - 'heading "Mot trouvé : Gazelle" [level=2] [ref=f2e333]':
                        - mark [ref=f2e334]:
                          - generic [ref=f2e335]: "Mot trouvé :"
                          - text: Gazelle
                      - paragraph [ref=f2e336]:
                        - generic [ref=f2e337]: Chez Fatou 24716f
                        - generic [ref=f2e343]: Petite-Côte Événements
                        - generic [ref=f2e344]:
                          - text: Signalé le
                          - time [ref=f2e345]: dim. 29 nov. 2026 à 22:00
                      - paragraph [ref=f2e346]:
                        - generic [ref=f2e349]: "Catégorie : Boissons"
                    - generic [ref=f2e350]: 1 200 F CFA
                  - generic [ref=f2e351]: Marqué réglementé par la partenaire (Alcool)
                  - paragraph [ref=f2e359]: "La partenaire a coché « réglementé » : même autorisé, le produit reste affiché sans vente en ligne tant que la case est cochée."
                  - generic [ref=f2e360]:
                    - button "Autoriser à la vente" [ref=f2e361] [cursor=pointer]
                    - button "Refuser à la vente" [ref=f2e367] [cursor=pointer]
  - alert [ref=f2e374]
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
      |                                                                                        ^ Error: contrôles responsive de adm-produits (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```