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
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
            - link "Écrire à mes clients" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e108]: MN
          - generic [ref=f2e109]:
            - generic [ref=f2e110]: Mariama Ndiaye
            - generic [ref=f2e111]: Partenaire
        - generic [ref=f2e112]:
          - button "Se déconnecter" [ref=f2e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e118] [cursor=pointer]':
            - generic [ref=f2e119]: "Mode d'affichage :"
            - generic [ref=f2e120]: passer en mode clair
    - generic [ref=f2e126]:
      - banner [ref=f2e127]:
        - link "Rechercher un événement…" [ref=f2e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e134]:
          - button "Notifications, 37 non lues" [ref=f2e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e140]: "37"
          - button "Mariama Ndiaye" [ref=f2e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e143]: MN
      - main [ref=f2e145]:
        - generic [ref=f2e147]:
          - generic [ref=f2e148]:
            - link "Mes établissements" [ref=f2e150] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f2e155]:
              - generic [ref=f2e156]:
                - generic [ref=f2e157]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f2e160]
                - paragraph [ref=f2e161]: Restaurant · Dakar
              - generic [ref=f2e162]:
                - link "Modifier" [ref=f2e163] [cursor=pointer]:
                  - /url: /partner/tables/edition/050c0bda-d867-4080-9c6e-97e5af78e024
                - link "Plan de salle" [ref=f2e169] [cursor=pointer]:
                  - /url: /partner/tables/edition/050c0bda-d867-4080-9c6e-97e5af78e024/plan
                - link "Fermetures" [ref=f2e177] [cursor=pointer]:
                  - /url: /partner/tables/edition/050c0bda-d867-4080-9c6e-97e5af78e024/fermetures
                - link "Recettes" [ref=f2e184] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=f2e190]:
            - generic [ref=f2e191]:
              - generic [ref=f2e192]:
                - heading "Aujourd’hui" [level=2] [ref=f2e193]
                - status [ref=f2e194]: Mis à jour à 2 h 59
              - button "Actualiser le planning" [ref=f2e196] [cursor=pointer]
            - generic [ref=f2e203]:
              - list "Choisir le jour du planning" [ref=f2e204]:
                - listitem [ref=f2e205]:
                  - button "Hier 13 déc" [ref=f2e206] [cursor=pointer]:
                    - generic [ref=f2e207]: Hier
                    - generic [ref=f2e208]: "13"
                    - generic [ref=f2e209]: déc
                - listitem [ref=f2e210]:
                  - button "Aujourd’hui 14 déc" [pressed] [ref=f2e211] [cursor=pointer]:
                    - generic [ref=f2e212]: Aujourd’hui
                    - generic [ref=f2e213]: "14"
                    - generic [ref=f2e214]: déc
                - listitem [ref=f2e215]:
                  - button "Demain 15 déc" [ref=f2e216] [cursor=pointer]:
                    - generic [ref=f2e217]: Demain
                    - generic [ref=f2e218]: "15"
                    - generic [ref=f2e219]: déc
                - listitem [ref=f2e220]:
                  - button "Mer 16 déc" [ref=f2e221] [cursor=pointer]:
                    - generic [ref=f2e222]: Mer
                    - generic [ref=f2e223]: "16"
                    - generic [ref=f2e224]: déc
                - listitem [ref=f2e225]:
                  - button "Jeu 17 déc" [ref=f2e226] [cursor=pointer]:
                    - generic [ref=f2e227]: Jeu
                    - generic [ref=f2e228]: "17"
                    - generic [ref=f2e229]: déc
                - listitem [ref=f2e230]:
                  - button "Ven 18 déc" [ref=f2e231] [cursor=pointer]:
                    - generic [ref=f2e232]: Ven
                    - generic [ref=f2e233]: "18"
                    - generic [ref=f2e234]: déc
                - listitem [ref=f2e235]:
                  - button "Sam 19 déc" [ref=f2e236] [cursor=pointer]:
                    - generic [ref=f2e237]: Sam
                    - generic [ref=f2e238]: "19"
                    - generic [ref=f2e239]: déc
                - listitem [ref=f2e240]:
                  - button "Dim 20 déc" [ref=f2e241] [cursor=pointer]:
                    - generic [ref=f2e242]: Dim
                    - generic [ref=f2e243]: "20"
                    - generic [ref=f2e244]: déc
                - listitem [ref=f2e245]:
                  - button "Lun 21 déc" [ref=f2e246] [cursor=pointer]:
                    - generic [ref=f2e247]: Lun
                    - generic [ref=f2e248]: "21"
                    - generic [ref=f2e249]: déc
                - listitem [ref=f2e250]:
                  - button "Mar 22 déc" [ref=f2e251] [cursor=pointer]:
                    - generic [ref=f2e252]: Mar
                    - generic [ref=f2e253]: "22"
                    - generic [ref=f2e254]: déc
                - listitem [ref=f2e255]:
                  - button "Mer 23 déc" [ref=f2e256] [cursor=pointer]:
                    - generic [ref=f2e257]: Mer
                    - generic [ref=f2e258]: "23"
                    - generic [ref=f2e259]: déc
                - listitem [ref=f2e260]:
                  - button "Jeu 24 déc" [ref=f2e261] [cursor=pointer]:
                    - generic [ref=f2e262]: Jeu
                    - generic [ref=f2e263]: "24"
                    - generic [ref=f2e264]: déc
                - listitem [ref=f2e265]:
                  - button "Ven 25 déc" [ref=f2e266] [cursor=pointer]:
                    - generic [ref=f2e267]: Ven
                    - generic [ref=f2e268]: "25"
                    - generic [ref=f2e269]: déc
                - listitem [ref=f2e270]:
                  - button "Sam 26 déc" [ref=f2e271] [cursor=pointer]:
                    - generic [ref=f2e272]: Sam
                    - generic [ref=f2e273]: "26"
                    - generic [ref=f2e274]: déc
                - listitem [ref=f2e275]:
                  - button "Dim 27 déc" [ref=f2e276] [cursor=pointer]:
                    - generic [ref=f2e277]: Dim
                    - generic [ref=f2e278]: "27"
                    - generic [ref=f2e279]: déc
              - generic [ref=f2e280]:
                - generic [ref=f2e281]: Autre jour
                - textbox "Autre jour" [ref=f2e284]: 2026-12-14
          - status [ref=f2e285]
          - generic [ref=f2e286]:
            - generic [ref=f2e287]:
              - region [ref=f2e288]:
                - heading "Une demande à accepter" [level=2] [ref=f2e289]
                - paragraph [ref=f2e296]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f2e297]:
                  - listitem [ref=f2e298]:
                    - generic [ref=f2e299]:
                      - heading "Mercredi 16 décembre 19 h 30 · 2 personnes" [level=3] [ref=f2e300]:
                        - generic [ref=f2e301]: Mercredi 16 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f2e302]:
                        - generic [ref=f2e306]:
                          - text: Répondez avant 6 h 38 ·
                          - generic [ref=f2e307]: ","
                          - text: reste 3 h 39
                    - generic [ref=f2e308]:
                      - generic [ref=f2e309]:
                        - term [ref=f2e310]: "Client :"
                        - definition [ref=f2e311]: Fatou M.
                      - generic [ref=f2e312]:
                        - term [ref=f2e313]: "Place :"
                        - definition [ref=f2e314]: Table J1
                    - paragraph [ref=f2e315]:
                      - generic [ref=f2e319]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f2e320]:
                      - button "Accepter" [ref=f2e321] [cursor=pointer]
                      - button "Refuser" [ref=f2e326] [cursor=pointer]
                      - link "Appeler +221700000105" [ref=f2e332] [cursor=pointer]:
                        - /url: tel:+221700000105
                      - link "Détail de la demande de Fatou M., 19 h 30" [ref=f2e336] [cursor=pointer]:
                        - /url: /partner/tables/reservations/ece70f5b-2075-49d6-aa96-3cf1501168f1
                        - text: Détail
                        - generic [ref=f2e337]: de la demande de Fatou M., 19 h 30
              - region [ref=f2e340]:
                - generic [ref=f2e341]:
                  - heading "Réservations du jour" [level=2] [ref=f2e342]
                  - paragraph [ref=f2e343]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f2e345]:
                  - listitem [aria-hidden] [ref=f2e346]:
                    - generic [ref=f2e348]: Maintenant · 2 h 59
                  - listitem [ref=f2e350]:
                    - heading "7 h 1 réservation" [level=3] [ref=f2e351]:
                      - generic [ref=f2e352]: 7 h
                      - generic [ref=f2e354]: 1 réservation
                    - list [ref=f2e355]:
                      - listitem [ref=f2e356]:
                        - generic [ref=f2e357]:
                          - generic [ref=f2e358]:
                            - generic [ref=f2e359]: 7 h
                            - generic [ref=f2e360]: à 9 h
                          - generic [ref=f2e361]:
                            - generic [ref=f2e362]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f2e363]:
                                - generic [ref=f2e364]: 4 personnes
                                - text: ·
                                - generic [ref=f2e371]: ","
                                - text: Fatou M.
                              - generic [ref=f2e372]: Confirmée
                            - paragraph [ref=f2e374]: Table J3
                            - generic [ref=f2e375]: Table gardée jusqu’à 7 h 30
                            - paragraph [ref=f2e382]:
                              - generic [ref=f2e386]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f2e387]:
                          - link "+221700000105" [ref=f2e388] [cursor=pointer]:
                            - /url: tel:+221700000105
                          - button "Paiement sur place" [ref=f2e392] [cursor=pointer]
                          - button "Annuler" [ref=f2e398] [cursor=pointer]
                          - link "Détail de la réservation de Fatou M. à 7 h" [ref=f2e405] [cursor=pointer]:
                            - /url: /partner/tables/reservations/1e123bc3-5b69-450a-a7c3-e54c15bf0b84
                            - text: Détail
                            - generic [ref=f2e406]: de la réservation de Fatou M. à 7 h
            - complementary "Tables et réglages de l’écran" [ref=f2e409]:
              - region [ref=f2e410]:
                - generic [ref=f2e411]:
                  - heading "Les tables maintenant" [level=2] [ref=f2e412]
                  - paragraph [ref=f2e418]: 4 libres · 0 attendue · 0 occupée
                - list [ref=f2e419]:
                  - listitem [ref=f2e420]:
                    - generic [ref=f2e421]:
                      - generic [ref=f2e422]:
                        - generic [ref=f2e423]: Table J1
                        - generic [ref=f2e424]: Libre
                      - generic [ref=f2e425]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e426]:
                    - generic [ref=f2e427]:
                      - generic [ref=f2e428]:
                        - generic [ref=f2e429]: Table J2
                        - generic [ref=f2e430]: Libre
                      - generic [ref=f2e431]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e432]:
                    - button "Table J3 Libre prochaine réservation à 7 h" [ref=f2e433] [cursor=pointer]:
                      - generic [ref=f2e434]:
                        - generic [ref=f2e435]: Table J3
                        - generic [ref=f2e436]: Libre
                      - generic [ref=f2e437]: prochaine réservation à 7 h
                  - listitem [ref=f2e438]:
                    - generic [ref=f2e439]:
                      - generic [ref=f2e440]:
                        - generic [ref=f2e441]: Table J4
                        - generic [ref=f2e442]: Libre
                      - generic [ref=f2e443]: aucune autre réservation aujourd’hui
              - region [ref=f2e444]:
                - heading "Réglages de l’écran" [level=2] [ref=f2e445]
                - generic [ref=f2e447]:
                  - generic [ref=f2e448]:
                    - generic [ref=f2e449] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f2e450]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f2e451]:
                    - generic [aria-hidden] [ref=f2e452]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f2e453] [cursor=pointer]
              - paragraph [ref=f2e456]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f2e462]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```