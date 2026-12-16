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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Écrire à mes clients" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e108]: MN
          - generic [ref=f5e109]:
            - generic [ref=f5e110]: Mariama Ndiaye
            - generic [ref=f5e111]: Partenaire
        - generic [ref=f5e112]:
          - button "Se déconnecter" [ref=f5e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e118] [cursor=pointer]':
            - generic [ref=f5e119]: "Mode d'affichage :"
            - generic [ref=f5e120]: passer en mode sombre
    - generic [ref=f5e126]:
      - banner [ref=f5e127]:
        - generic [ref=f5e128]:
          - link "Rechercher un événement…" [ref=f5e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e135]:
            - button "Notifications, 37 non lues" [ref=f5e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e141]: "37"
            - button "Mariama Ndiaye" [ref=f5e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e144]: MN
      - main [ref=f5e146]:
        - generic [ref=f5e148]:
          - generic [ref=f5e149]:
            - link "Mes établissements" [ref=f5e151] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f5e156]:
              - generic [ref=f5e157]:
                - generic [ref=f5e158]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f5e161]
                - paragraph [ref=f5e162]: Restaurant · Dakar
              - generic [ref=f5e163]:
                - link "Modifier" [ref=f5e164] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03
                - link "Plan de salle" [ref=f5e170] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03/plan
                - link "Fermetures" [ref=f5e178] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03/fermetures
                - link "Recettes" [ref=f5e185] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=f5e191]:
            - generic [ref=f5e192]:
              - generic [ref=f5e193]:
                - heading "Aujourd’hui" [level=2] [ref=f5e194]
                - status [ref=f5e195]: Mis à jour à 14 h 58
              - button "Actualiser le planning" [ref=f5e197] [cursor=pointer]
            - generic [ref=f5e204]:
              - list "Choisir le jour du planning" [ref=f5e205]:
                - listitem [ref=f5e206]:
                  - button "Hier 15 déc" [ref=f5e207] [cursor=pointer]:
                    - generic [ref=f5e208]: Hier
                    - generic [ref=f5e209]: "15"
                    - generic [ref=f5e210]: déc
                - listitem [ref=f5e211]:
                  - button "Aujourd’hui 16 déc" [pressed] [ref=f5e212] [cursor=pointer]:
                    - generic [ref=f5e213]: Aujourd’hui
                    - generic [ref=f5e214]: "16"
                    - generic [ref=f5e215]: déc
                - listitem [ref=f5e216]:
                  - button "Demain 17 déc" [ref=f5e217] [cursor=pointer]:
                    - generic [ref=f5e218]: Demain
                    - generic [ref=f5e219]: "17"
                    - generic [ref=f5e220]: déc
                - listitem [ref=f5e221]:
                  - button "Ven 18 déc" [ref=f5e222] [cursor=pointer]:
                    - generic [ref=f5e223]: Ven
                    - generic [ref=f5e224]: "18"
                    - generic [ref=f5e225]: déc
                - listitem [ref=f5e226]:
                  - button "Sam 19 déc" [ref=f5e227] [cursor=pointer]:
                    - generic [ref=f5e228]: Sam
                    - generic [ref=f5e229]: "19"
                    - generic [ref=f5e230]: déc
                - listitem [ref=f5e231]:
                  - button "Dim 20 déc" [ref=f5e232] [cursor=pointer]:
                    - generic [ref=f5e233]: Dim
                    - generic [ref=f5e234]: "20"
                    - generic [ref=f5e235]: déc
                - listitem [ref=f5e236]:
                  - button "Lun 21 déc" [ref=f5e237] [cursor=pointer]:
                    - generic [ref=f5e238]: Lun
                    - generic [ref=f5e239]: "21"
                    - generic [ref=f5e240]: déc
                - listitem [ref=f5e241]:
                  - button "Mar 22 déc" [ref=f5e242] [cursor=pointer]:
                    - generic [ref=f5e243]: Mar
                    - generic [ref=f5e244]: "22"
                    - generic [ref=f5e245]: déc
                - listitem [ref=f5e246]:
                  - button "Mer 23 déc" [ref=f5e247] [cursor=pointer]:
                    - generic [ref=f5e248]: Mer
                    - generic [ref=f5e249]: "23"
                    - generic [ref=f5e250]: déc
                - listitem [ref=f5e251]:
                  - button "Jeu 24 déc" [ref=f5e252] [cursor=pointer]:
                    - generic [ref=f5e253]: Jeu
                    - generic [ref=f5e254]: "24"
                    - generic [ref=f5e255]: déc
                - listitem [ref=f5e256]:
                  - button "Ven 25 déc" [ref=f5e257] [cursor=pointer]:
                    - generic [ref=f5e258]: Ven
                    - generic [ref=f5e259]: "25"
                    - generic [ref=f5e260]: déc
                - listitem [ref=f5e261]:
                  - button "Sam 26 déc" [ref=f5e262] [cursor=pointer]:
                    - generic [ref=f5e263]: Sam
                    - generic [ref=f5e264]: "26"
                    - generic [ref=f5e265]: déc
                - listitem [ref=f5e266]:
                  - button "Dim 27 déc" [ref=f5e267] [cursor=pointer]:
                    - generic [ref=f5e268]: Dim
                    - generic [ref=f5e269]: "27"
                    - generic [ref=f5e270]: déc
                - listitem [ref=f5e271]:
                  - button "Lun 28 déc" [ref=f5e272] [cursor=pointer]:
                    - generic [ref=f5e273]: Lun
                    - generic [ref=f5e274]: "28"
                    - generic [ref=f5e275]: déc
                - listitem [ref=f5e276]:
                  - button "Mar 29 déc" [ref=f5e277] [cursor=pointer]:
                    - generic [ref=f5e278]: Mar
                    - generic [ref=f5e279]: "29"
                    - generic [ref=f5e280]: déc
              - generic [ref=f5e281]:
                - generic [ref=f5e282]: Autre jour
                - textbox "Autre jour" [ref=f5e285]: 2026-12-16
          - status [ref=f5e286]
          - generic [ref=f5e287]:
            - generic [ref=f5e288]:
              - region [ref=f5e289]:
                - heading "Une demande à accepter" [level=2] [ref=f5e290]
                - paragraph [ref=f5e297]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f5e298]:
                  - listitem [ref=f5e299]:
                    - generic [ref=f5e300]:
                      - heading "Vendredi 18 décembre 19 h 30 · 2 personnes" [level=3] [ref=f5e301]:
                        - generic [ref=f5e302]: Vendredi 18 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f5e303]:
                        - generic [ref=f5e307]:
                          - text: Répondez avant 18 h 44 ·
                          - generic [ref=f5e308]: ","
                          - text: reste 3 h 45
                    - generic [ref=f5e309]:
                      - generic [ref=f5e310]:
                        - term [ref=f5e311]: "Client :"
                        - definition [ref=f5e312]: Fatou M.
                      - generic [ref=f5e313]:
                        - term [ref=f5e314]: "Place :"
                        - definition [ref=f5e315]: Table J1
                    - paragraph [ref=f5e316]:
                      - generic [ref=f5e320]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f5e321]:
                      - button "Accepter" [ref=f5e322] [cursor=pointer]
                      - button "Refuser" [ref=f5e327] [cursor=pointer]
                      - link "Appeler +221700000105" [ref=f5e333] [cursor=pointer]:
                        - /url: tel:+221700000105
                      - link "Détail de la demande de Fatou M., 19 h 30" [ref=f5e337] [cursor=pointer]:
                        - /url: /partner/tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
                        - text: Détail
                        - generic [ref=f5e338]: de la demande de Fatou M., 19 h 30
              - region [ref=f5e341]:
                - generic [ref=f5e342]:
                  - heading "Réservations du jour" [level=2] [ref=f5e343]
                  - paragraph [ref=f5e344]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f5e346]:
                  - listitem [aria-hidden] [ref=f5e347]:
                    - generic [ref=f5e349]: Maintenant · 14 h 58
                  - listitem [ref=f5e351]:
                    - heading "18 h 1 réservation" [level=3] [ref=f5e352]:
                      - generic [ref=f5e353]: 18 h
                      - generic [ref=f5e355]: 1 réservation
                    - list [ref=f5e356]:
                      - listitem [ref=f5e357]:
                        - generic [ref=f5e358]:
                          - generic [ref=f5e359]:
                            - generic [ref=f5e360]: 18 h 45
                            - generic [ref=f5e361]: à 20 h 45
                          - generic [ref=f5e362]:
                            - generic [ref=f5e363]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f5e364]:
                                - generic [ref=f5e365]: 4 personnes
                                - text: ·
                                - generic [ref=f5e372]: ","
                                - text: Fatou M.
                              - generic [ref=f5e373]: Confirmée
                            - paragraph [ref=f5e375]: Table J3
                            - generic [ref=f5e376]: Table gardée jusqu’à 19 h 15
                            - paragraph [ref=f5e383]:
                              - generic [ref=f5e387]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f5e388]:
                          - link "+221700000105" [ref=f5e389] [cursor=pointer]:
                            - /url: tel:+221700000105
                          - button "Paiement sur place" [ref=f5e393] [cursor=pointer]
                          - button "Annuler" [ref=f5e399] [cursor=pointer]
                          - link "Détail de la réservation de Fatou M. à 18 h 45" [ref=f5e406] [cursor=pointer]:
                            - /url: /partner/tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
                            - text: Détail
                            - generic [ref=f5e407]: de la réservation de Fatou M. à 18 h 45
            - complementary "Tables et réglages de l’écran" [ref=f5e410]:
              - region [ref=f5e411]:
                - generic [ref=f5e412]:
                  - heading "Les tables maintenant" [level=2] [ref=f5e413]
                  - paragraph [ref=f5e419]: 4 libres · 0 attendue · 0 occupée
                - list [ref=f5e420]:
                  - listitem [ref=f5e421]:
                    - generic [ref=f5e422]:
                      - generic [ref=f5e423]:
                        - generic [ref=f5e424]: Table J1
                        - generic [ref=f5e425]: Libre
                      - generic [ref=f5e426]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e427]:
                    - generic [ref=f5e428]:
                      - generic [ref=f5e429]:
                        - generic [ref=f5e430]: Table J2
                        - generic [ref=f5e431]: Libre
                      - generic [ref=f5e432]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e433]:
                    - button "Table J3 Libre prochaine réservation à 18 h 45" [ref=f5e434] [cursor=pointer]:
                      - generic [ref=f5e435]:
                        - generic [ref=f5e436]: Table J3
                        - generic [ref=f5e437]: Libre
                      - generic [ref=f5e438]: prochaine réservation à 18 h 45
                  - listitem [ref=f5e439]:
                    - generic [ref=f5e440]:
                      - generic [ref=f5e441]:
                        - generic [ref=f5e442]: Table J4
                        - generic [ref=f5e443]: Libre
                      - generic [ref=f5e444]: aucune autre réservation aujourd’hui
              - region [ref=f5e445]:
                - heading "Réglages de l’écran" [level=2] [ref=f5e446]
                - generic [ref=f5e448]:
                  - generic [ref=f5e449]:
                    - generic [ref=f5e450] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f5e451]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f5e452]:
                    - generic [aria-hidden] [ref=f5e453]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f5e454] [cursor=pointer]
              - paragraph [ref=f5e457]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f5e463]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```