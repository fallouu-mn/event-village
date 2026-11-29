# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tables-planning-demande — Planning du jour avec une demande à accepter
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-planning-demande (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables-planning-demande à 1440 px : exception sur /partner/tables/8e8d4e7b-0970-469d-8de6-64dee5690086 : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Salles de fête" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f2e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f2e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e49]:
          - paragraph [ref=f2e50]: Outils
          - generic [ref=f2e51]:
            - link "Finances" [ref=f2e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e68] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e72] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e83] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e89]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e90] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e92]: MN
          - generic [ref=f2e93]:
            - generic [ref=f2e94]: Mariama Ndiaye
            - generic [ref=f2e95]: Partenaire
        - generic [ref=f2e96]:
          - button "Se déconnecter" [ref=f2e97] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e102] [cursor=pointer]
    - generic [ref=f2e110]:
      - banner [ref=f2e111]:
        - link "Rechercher un événement…" [ref=f2e113] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e118]:
          - button "Notifications, 37 non lues" [ref=f2e120] [cursor=pointer]:
            - generic [ref=f2e124]: "37"
          - button "Mariama Ndiaye" [ref=f2e126] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e127]: MN
      - main [ref=f2e129]:
        - generic [ref=f2e131]:
          - generic [ref=f2e132]:
            - link "Mes établissements" [ref=f2e134] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f2e139]:
              - generic [ref=f2e140]:
                - generic [ref=f2e141]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f2e144]
                - paragraph [ref=f2e145]: Restaurant · Dakar
              - generic [ref=f2e146]:
                - link "Modifier" [ref=f2e147] [cursor=pointer]:
                  - /url: /partner/tables/edition/8e8d4e7b-0970-469d-8de6-64dee5690086
                - link "Plan de salle" [ref=f2e153] [cursor=pointer]:
                  - /url: /partner/tables/edition/8e8d4e7b-0970-469d-8de6-64dee5690086/plan
                - link "Fermetures" [ref=f2e161] [cursor=pointer]:
                  - /url: /partner/tables/edition/8e8d4e7b-0970-469d-8de6-64dee5690086/fermetures
                - link "Recettes" [ref=f2e168] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=f2e174]:
            - generic [ref=f2e175]:
              - generic [ref=f2e176]:
                - heading "Aujourd’hui" [level=2] [ref=f2e177]
                - status [ref=f2e178]: Mis à jour à 22 h 19
              - button "Actualiser le planning" [ref=f2e180] [cursor=pointer]
            - generic [ref=f2e187]:
              - list "Choisir le jour du planning" [ref=f2e188]:
                - listitem [ref=f2e189]:
                  - button "Hier 28 nov" [ref=f2e190] [cursor=pointer]:
                    - generic [ref=f2e191]: Hier
                    - generic [ref=f2e192]: "28"
                    - generic [ref=f2e193]: nov
                - listitem [ref=f2e194]:
                  - button "Aujourd’hui 29 nov" [pressed] [ref=f2e195] [cursor=pointer]:
                    - generic [ref=f2e196]: Aujourd’hui
                    - generic [ref=f2e197]: "29"
                    - generic [ref=f2e198]: nov
                - listitem [ref=f2e199]:
                  - button "Demain 30 nov" [ref=f2e200] [cursor=pointer]:
                    - generic [ref=f2e201]: Demain
                    - generic [ref=f2e202]: "30"
                    - generic [ref=f2e203]: nov
                - listitem [ref=f2e204]:
                  - button "Mar 1 déc" [ref=f2e205] [cursor=pointer]:
                    - generic [ref=f2e206]: Mar
                    - generic [ref=f2e207]: "1"
                    - generic [ref=f2e208]: déc
                - listitem [ref=f2e209]:
                  - button "Mer 2 déc" [ref=f2e210] [cursor=pointer]:
                    - generic [ref=f2e211]: Mer
                    - generic [ref=f2e212]: "2"
                    - generic [ref=f2e213]: déc
                - listitem [ref=f2e214]:
                  - button "Jeu 3 déc" [ref=f2e215] [cursor=pointer]:
                    - generic [ref=f2e216]: Jeu
                    - generic [ref=f2e217]: "3"
                    - generic [ref=f2e218]: déc
                - listitem [ref=f2e219]:
                  - button "Ven 4 déc" [ref=f2e220] [cursor=pointer]:
                    - generic [ref=f2e221]: Ven
                    - generic [ref=f2e222]: "4"
                    - generic [ref=f2e223]: déc
                - listitem [ref=f2e224]:
                  - button "Sam 5 déc" [ref=f2e225] [cursor=pointer]:
                    - generic [ref=f2e226]: Sam
                    - generic [ref=f2e227]: "5"
                    - generic [ref=f2e228]: déc
                - listitem [ref=f2e229]:
                  - button "Dim 6 déc" [ref=f2e230] [cursor=pointer]:
                    - generic [ref=f2e231]: Dim
                    - generic [ref=f2e232]: "6"
                    - generic [ref=f2e233]: déc
                - listitem [ref=f2e234]:
                  - button "Lun 7 déc" [ref=f2e235] [cursor=pointer]:
                    - generic [ref=f2e236]: Lun
                    - generic [ref=f2e237]: "7"
                    - generic [ref=f2e238]: déc
                - listitem [ref=f2e239]:
                  - button "Mar 8 déc" [ref=f2e240] [cursor=pointer]:
                    - generic [ref=f2e241]: Mar
                    - generic [ref=f2e242]: "8"
                    - generic [ref=f2e243]: déc
                - listitem [ref=f2e244]:
                  - button "Mer 9 déc" [ref=f2e245] [cursor=pointer]:
                    - generic [ref=f2e246]: Mer
                    - generic [ref=f2e247]: "9"
                    - generic [ref=f2e248]: déc
                - listitem [ref=f2e249]:
                  - button "Jeu 10 déc" [ref=f2e250] [cursor=pointer]:
                    - generic [ref=f2e251]: Jeu
                    - generic [ref=f2e252]: "10"
                    - generic [ref=f2e253]: déc
                - listitem [ref=f2e254]:
                  - button "Ven 11 déc" [ref=f2e255] [cursor=pointer]:
                    - generic [ref=f2e256]: Ven
                    - generic [ref=f2e257]: "11"
                    - generic [ref=f2e258]: déc
                - listitem [ref=f2e259]:
                  - button "Sam 12 déc" [ref=f2e260] [cursor=pointer]:
                    - generic [ref=f2e261]: Sam
                    - generic [ref=f2e262]: "12"
                    - generic [ref=f2e263]: déc
              - generic [ref=f2e264]:
                - generic [ref=f2e265]: Autre jour
                - textbox "Autre jour" [ref=f2e268]: 2026-11-29
          - status [ref=f2e269]
          - generic [ref=f2e270]:
            - generic [ref=f2e271]:
              - region [ref=f2e272]:
                - heading "Une demande à accepter" [level=2] [ref=f2e273]
                - paragraph [ref=f2e280]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f2e281]:
                  - listitem [ref=f2e282]:
                    - generic [ref=f2e283]:
                      - heading "Mardi 1 décembre 19 h 30 · 2 personnes" [level=3] [ref=f2e284]:
                        - generic [ref=f2e285]: Mardi 1 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f2e286]:
                        - generic [ref=f2e290]:
                          - text: Répondez avant demain à 1 h 54 ·
                          - generic [ref=f2e291]: ","
                          - text: reste 3 h 35
                    - generic [ref=f2e292]:
                      - generic [ref=f2e293]:
                        - term [ref=f2e294]: "Client :"
                        - definition [ref=f2e295]: Fatou M.
                      - generic [ref=f2e296]:
                        - term [ref=f2e297]: "Place :"
                        - definition [ref=f2e298]: Table J1
                    - paragraph [ref=f2e299]:
                      - generic [ref=f2e303]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f2e304]:
                      - button "Accepter" [ref=f2e305] [cursor=pointer]
                      - button "Refuser" [ref=f2e310] [cursor=pointer]
                      - link "Appeler +221700000105" [ref=f2e316] [cursor=pointer]:
                        - /url: tel:+221700000105
                      - link "Détail de la demande de Fatou M., 19 h 30" [ref=f2e320] [cursor=pointer]:
                        - /url: /partner/tables/reservations/70b4f11c-1f67-4342-89a4-1076bda3b009
                        - text: Détail
                        - generic [ref=f2e321]: de la demande de Fatou M., 19 h 30
              - region [ref=f2e324]:
                - generic [ref=f2e325]:
                  - heading "Réservations du jour" [level=2] [ref=f2e326]
                  - paragraph [ref=f2e327]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f2e329]:
                  - listitem [ref=f2e330]:
                    - heading "22 h 1 réservation" [level=3] [ref=f2e331]:
                      - generic [ref=f2e332]: 22 h
                      - generic [ref=f2e334]: 1 réservation
                    - list [ref=f2e335]:
                      - listitem [ref=f2e336]:
                        - generic [ref=f2e337]:
                          - generic [ref=f2e338]:
                            - generic [ref=f2e339]: 22 h 30
                            - generic [ref=f2e340]: à 0 h 30
                          - generic [ref=f2e341]:
                            - generic [ref=f2e342]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f2e343]:
                                - generic [ref=f2e344]: 4 personnes
                                - text: ·
                                - generic [ref=f2e351]: ","
                                - text: Fatou M.
                              - generic [ref=f2e352]: Confirmée
                            - paragraph [ref=f2e354]: Table J3
                            - generic [ref=f2e355]: Table gardée jusqu’à 23 h
                            - paragraph [ref=f2e362]:
                              - generic [ref=f2e366]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f2e367]:
                          - button "Client arrivé" [ref=f2e368] [cursor=pointer]
                          - link "+221700000105" [ref=f2e375] [cursor=pointer]:
                            - /url: tel:+221700000105
                          - button "Paiement sur place" [ref=f2e379] [cursor=pointer]
                          - button "Annuler" [ref=f2e385] [cursor=pointer]
                          - link "Détail de la réservation de Fatou M. à 22 h 30" [ref=f2e392] [cursor=pointer]:
                            - /url: /partner/tables/reservations/25e6d750-c2e0-419f-8761-302b9b246079
                            - text: Détail
                            - generic [ref=f2e393]: de la réservation de Fatou M. à 22 h 30
                  - listitem [aria-hidden] [ref=f2e396]:
                    - generic [ref=f2e398]: Maintenant · 22 h 19
            - complementary "Tables et réglages de l’écran" [ref=f2e400]:
              - region [ref=f2e401]:
                - generic [ref=f2e402]:
                  - heading "Les tables maintenant" [level=2] [ref=f2e403]
                  - paragraph [ref=f2e409]: 3 libres · 1 attendue · 0 occupée
                - list [ref=f2e410]:
                  - listitem [ref=f2e411]:
                    - generic [ref=f2e412]:
                      - generic [ref=f2e413]:
                        - generic [ref=f2e414]: Table J1
                        - generic [ref=f2e415]: Libre
                      - generic [ref=f2e416]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e417]:
                    - generic [ref=f2e418]:
                      - generic [ref=f2e419]:
                        - generic [ref=f2e420]: Table J2
                        - generic [ref=f2e421]: Libre
                      - generic [ref=f2e422]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e423]:
                    - button "Table J3 Client attendu 4 personnes à 22 h 30, Fatou M." [ref=f2e424] [cursor=pointer]:
                      - generic [ref=f2e425]:
                        - generic [ref=f2e426]: Table J3
                        - generic [ref=f2e427]: Client attendu
                      - generic [ref=f2e428]: 4 personnes à 22 h 30, Fatou M.
                  - listitem [ref=f2e429]:
                    - generic [ref=f2e430]:
                      - generic [ref=f2e431]:
                        - generic [ref=f2e432]: Table J4
                        - generic [ref=f2e433]: Libre
                      - generic [ref=f2e434]: aucune autre réservation aujourd’hui
              - region [ref=f2e435]:
                - heading "Réglages de l’écran" [level=2] [ref=f2e436]
                - generic [ref=f2e438]:
                  - generic [ref=f2e439]:
                    - generic [ref=f2e440] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f2e441]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f2e442]:
                    - generic [aria-hidden] [ref=f2e443]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f2e444] [cursor=pointer]
              - paragraph [ref=f2e448]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f2e454]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```