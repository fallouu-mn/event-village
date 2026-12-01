# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables-planning-demande — Planning du jour avec une demande à accepter
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-planning-demande (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables-planning-demande à 360 px : exception sur /partner/tables/721440dc-ae4c-45ca-8f2c-5229b357a07a : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
          - generic [ref=f5e128]:
            - link "Mes établissements" [ref=f5e130] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f5e135]:
              - generic [ref=f5e136]:
                - generic [ref=f5e137]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f5e140]
                - paragraph [ref=f5e141]: Restaurant · Dakar
              - generic [ref=f5e142]:
                - link "Modifier" [ref=f5e143] [cursor=pointer]:
                  - /url: /partner/tables/edition/721440dc-ae4c-45ca-8f2c-5229b357a07a
                - link "Plan de salle" [ref=f5e149] [cursor=pointer]:
                  - /url: /partner/tables/edition/721440dc-ae4c-45ca-8f2c-5229b357a07a/plan
                - link "Fermetures" [ref=f5e157] [cursor=pointer]:
                  - /url: /partner/tables/edition/721440dc-ae4c-45ca-8f2c-5229b357a07a/fermetures
                - link "Recettes" [ref=f5e164] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=f5e170]:
            - generic [ref=f5e171]:
              - generic [ref=f5e172]:
                - heading "Aujourd’hui" [level=2] [ref=f5e173]
                - status [ref=f5e174]: Mis à jour à 0 h 26
              - button "Actualiser le planning" [ref=f5e176] [cursor=pointer]
            - generic [ref=f5e183]:
              - list "Choisir le jour du planning" [ref=f5e184]:
                - listitem [ref=f5e185]:
                  - button "Hier 30 nov" [ref=f5e186] [cursor=pointer]:
                    - generic [ref=f5e187]: Hier
                    - generic [ref=f5e188]: "30"
                    - generic [ref=f5e189]: nov
                - listitem [ref=f5e190]:
                  - button "Aujourd’hui 1 déc" [pressed] [ref=f5e191] [cursor=pointer]:
                    - generic [ref=f5e192]: Aujourd’hui
                    - generic [ref=f5e193]: "1"
                    - generic [ref=f5e194]: déc
                - listitem [ref=f5e195]:
                  - button "Demain 2 déc" [ref=f5e196] [cursor=pointer]:
                    - generic [ref=f5e197]: Demain
                    - generic [ref=f5e198]: "2"
                    - generic [ref=f5e199]: déc
                - listitem [ref=f5e200]:
                  - button "Jeu 3 déc" [ref=f5e201] [cursor=pointer]:
                    - generic [ref=f5e202]: Jeu
                    - generic [ref=f5e203]: "3"
                    - generic [ref=f5e204]: déc
                - listitem [ref=f5e205]:
                  - button "Ven 4 déc" [ref=f5e206] [cursor=pointer]:
                    - generic [ref=f5e207]: Ven
                    - generic [ref=f5e208]: "4"
                    - generic [ref=f5e209]: déc
                - listitem [ref=f5e210]:
                  - button "Sam 5 déc" [ref=f5e211] [cursor=pointer]:
                    - generic [ref=f5e212]: Sam
                    - generic [ref=f5e213]: "5"
                    - generic [ref=f5e214]: déc
                - listitem [ref=f5e215]:
                  - button "Dim 6 déc" [ref=f5e216] [cursor=pointer]:
                    - generic [ref=f5e217]: Dim
                    - generic [ref=f5e218]: "6"
                    - generic [ref=f5e219]: déc
                - listitem [ref=f5e220]:
                  - button "Lun 7 déc" [ref=f5e221] [cursor=pointer]:
                    - generic [ref=f5e222]: Lun
                    - generic [ref=f5e223]: "7"
                    - generic [ref=f5e224]: déc
                - listitem [ref=f5e225]:
                  - button "Mar 8 déc" [ref=f5e226] [cursor=pointer]:
                    - generic [ref=f5e227]: Mar
                    - generic [ref=f5e228]: "8"
                    - generic [ref=f5e229]: déc
                - listitem [ref=f5e230]:
                  - button "Mer 9 déc" [ref=f5e231] [cursor=pointer]:
                    - generic [ref=f5e232]: Mer
                    - generic [ref=f5e233]: "9"
                    - generic [ref=f5e234]: déc
                - listitem [ref=f5e235]:
                  - button "Jeu 10 déc" [ref=f5e236] [cursor=pointer]:
                    - generic [ref=f5e237]: Jeu
                    - generic [ref=f5e238]: "10"
                    - generic [ref=f5e239]: déc
                - listitem [ref=f5e240]:
                  - button "Ven 11 déc" [ref=f5e241] [cursor=pointer]:
                    - generic [ref=f5e242]: Ven
                    - generic [ref=f5e243]: "11"
                    - generic [ref=f5e244]: déc
                - listitem [ref=f5e245]:
                  - button "Sam 12 déc" [ref=f5e246] [cursor=pointer]:
                    - generic [ref=f5e247]: Sam
                    - generic [ref=f5e248]: "12"
                    - generic [ref=f5e249]: déc
                - listitem [ref=f5e250]:
                  - button "Dim 13 déc" [ref=f5e251] [cursor=pointer]:
                    - generic [ref=f5e252]: Dim
                    - generic [ref=f5e253]: "13"
                    - generic [ref=f5e254]: déc
                - listitem [ref=f5e255]:
                  - button "Lun 14 déc" [ref=f5e256] [cursor=pointer]:
                    - generic [ref=f5e257]: Lun
                    - generic [ref=f5e258]: "14"
                    - generic [ref=f5e259]: déc
              - generic [ref=f5e260]:
                - generic [ref=f5e261]: Autre jour
                - textbox "Autre jour" [ref=f5e264]: 2026-12-01
          - status [ref=f5e265]
          - generic [ref=f5e266]:
            - generic [ref=f5e267]:
              - region [ref=f5e268]:
                - heading "Une demande à accepter" [level=2] [ref=f5e269]
                - paragraph [ref=f5e276]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f5e277]:
                  - listitem [ref=f5e278]:
                    - generic [ref=f5e279]:
                      - heading "Jeudi 3 décembre 19 h 30 · 2 personnes" [level=3] [ref=f5e280]:
                        - generic [ref=f5e281]: Jeudi 3 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f5e282]:
                        - generic [ref=f5e286]:
                          - text: Répondez avant 4 h 08 ·
                          - generic [ref=f5e287]: ","
                          - text: reste 3 h 41
                    - generic [ref=f5e288]:
                      - generic [ref=f5e289]:
                        - term [ref=f5e290]: "Client :"
                        - definition [ref=f5e291]: Fatou M.
                      - generic [ref=f5e292]:
                        - term [ref=f5e293]: "Place :"
                        - definition [ref=f5e294]: Table J1
                    - paragraph [ref=f5e295]:
                      - generic [ref=f5e299]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f5e300]:
                      - button "Accepter" [ref=f5e301] [cursor=pointer]
                      - button "Refuser" [ref=f5e306] [cursor=pointer]
                      - link "Appeler +221700000105" [ref=f5e312] [cursor=pointer]:
                        - /url: tel:+221700000105
                      - link "Détail de la demande de Fatou M., 19 h 30" [ref=f5e316] [cursor=pointer]:
                        - /url: /partner/tables/reservations/51bab46d-1d98-4dd0-801b-86c847341cf5
                        - text: Détail
                        - generic [ref=f5e317]: de la demande de Fatou M., 19 h 30
              - region [ref=f5e320]:
                - generic [ref=f5e321]:
                  - heading "Réservations du jour" [level=2] [ref=f5e322]
                  - paragraph [ref=f5e323]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f5e325]:
                  - listitem [aria-hidden] [ref=f5e326]:
                    - generic [ref=f5e328]: Maintenant · 0 h 26
                  - listitem [ref=f5e330]:
                    - heading "7 h 1 réservation" [level=3] [ref=f5e331]:
                      - generic [ref=f5e332]: 7 h
                      - generic [ref=f5e334]: 1 réservation
                    - list [ref=f5e335]:
                      - listitem [ref=f5e336]:
                        - generic [ref=f5e337]:
                          - generic [ref=f5e338]:
                            - generic [ref=f5e339]: 7 h
                            - generic [ref=f5e340]: à 9 h
                          - generic [ref=f5e341]:
                            - generic [ref=f5e342]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f5e343]:
                                - generic [ref=f5e344]: 4 personnes
                                - text: ·
                                - generic [ref=f5e351]: ","
                                - text: Fatou M.
                              - generic [ref=f5e352]: Confirmée
                            - paragraph [ref=f5e354]: Table J3
                            - generic [ref=f5e355]: Table gardée jusqu’à 7 h 30
                            - paragraph [ref=f5e362]:
                              - generic [ref=f5e366]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f5e367]:
                          - link "+221700000105" [ref=f5e368] [cursor=pointer]:
                            - /url: tel:+221700000105
                          - button "Paiement sur place" [ref=f5e372] [cursor=pointer]
                          - button "Annuler" [ref=f5e378] [cursor=pointer]
                          - link "Détail de la réservation de Fatou M. à 7 h" [ref=f5e385] [cursor=pointer]:
                            - /url: /partner/tables/reservations/1159f902-aedb-41f3-b9bb-d63f9de584cc
                            - text: Détail
                            - generic [ref=f5e386]: de la réservation de Fatou M. à 7 h
            - complementary "Tables et réglages de l’écran" [ref=f5e389]:
              - region [ref=f5e390]:
                - generic [ref=f5e391]:
                  - heading "Les tables maintenant" [level=2] [ref=f5e392]
                  - paragraph [ref=f5e398]: 4 libres · 0 attendue · 0 occupée
                - list [ref=f5e399]:
                  - listitem [ref=f5e400]:
                    - generic [ref=f5e401]:
                      - generic [ref=f5e402]:
                        - generic [ref=f5e403]: Table J1
                        - generic [ref=f5e404]: Libre
                      - generic [ref=f5e405]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e406]:
                    - generic [ref=f5e407]:
                      - generic [ref=f5e408]:
                        - generic [ref=f5e409]: Table J2
                        - generic [ref=f5e410]: Libre
                      - generic [ref=f5e411]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e412]:
                    - button "Table J3 Libre prochaine réservation à 7 h" [ref=f5e413] [cursor=pointer]:
                      - generic [ref=f5e414]:
                        - generic [ref=f5e415]: Table J3
                        - generic [ref=f5e416]: Libre
                      - generic [ref=f5e417]: prochaine réservation à 7 h
                  - listitem [ref=f5e418]:
                    - generic [ref=f5e419]:
                      - generic [ref=f5e420]:
                        - generic [ref=f5e421]: Table J4
                        - generic [ref=f5e422]: Libre
                      - generic [ref=f5e423]: aucune autre réservation aujourd’hui
              - region [ref=f5e424]:
                - heading "Réglages de l’écran" [level=2] [ref=f5e425]
                - generic [ref=f5e427]:
                  - generic [ref=f5e428]:
                    - generic [ref=f5e429] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f5e430]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f5e431]:
                    - generic [aria-hidden] [ref=f5e432]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f5e433] [cursor=pointer]
              - paragraph [ref=f5e437]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f5e443]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```