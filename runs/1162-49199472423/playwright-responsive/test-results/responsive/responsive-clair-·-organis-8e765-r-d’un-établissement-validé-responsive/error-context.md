# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables-planning — Planning du jour d’un établissement validé
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-planning (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f5e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e134]:
          - button "Notifications, 37 non lues" [ref=f5e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e140]: "37"
          - button "Mariama Ndiaye" [ref=f5e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e143]: MN
      - main [ref=f5e145]:
        - generic [ref=f5e147]:
          - generic [ref=f5e148]:
            - link "Mes établissements" [ref=f5e150] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f5e155]:
              - generic [ref=f5e156]:
                - generic [ref=f5e157]: Validé
                - heading "La Terrasse du Plateau" [level=1] [ref=f5e160]
                - paragraph [ref=f5e161]: Restaurant · Dakar
              - generic [ref=f5e162]:
                - link "Modifier" [ref=f5e163] [cursor=pointer]:
                  - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58
                - link "Plan de salle" [ref=f5e169] [cursor=pointer]:
                  - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/plan
                - link "Fermetures" [ref=f5e177] [cursor=pointer]:
                  - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/fermetures
                - link "Recettes" [ref=f5e184] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=f5e190]:
            - generic [ref=f5e191]:
              - generic [ref=f5e192]:
                - heading "Aujourd’hui" [level=2] [ref=f5e193]
                - status [ref=f5e194]: Mis à jour à 2 h 53
              - button "Actualiser le planning" [ref=f5e196] [cursor=pointer]
            - generic [ref=f5e203]:
              - list "Choisir le jour du planning" [ref=f5e204]:
                - listitem [ref=f5e205]:
                  - button "Hier 13 déc" [ref=f5e206] [cursor=pointer]:
                    - generic [ref=f5e207]: Hier
                    - generic [ref=f5e208]: "13"
                    - generic [ref=f5e209]: déc
                - listitem [ref=f5e210]:
                  - button "Aujourd’hui 14 déc" [pressed] [ref=f5e211] [cursor=pointer]:
                    - generic [ref=f5e212]: Aujourd’hui
                    - generic [ref=f5e213]: "14"
                    - generic [ref=f5e214]: déc
                - listitem [ref=f5e215]:
                  - button "Demain 15 déc" [ref=f5e216] [cursor=pointer]:
                    - generic [ref=f5e217]: Demain
                    - generic [ref=f5e218]: "15"
                    - generic [ref=f5e219]: déc
                - listitem [ref=f5e220]:
                  - button "Mer 16 déc" [ref=f5e221] [cursor=pointer]:
                    - generic [ref=f5e222]: Mer
                    - generic [ref=f5e223]: "16"
                    - generic [ref=f5e224]: déc
                - listitem [ref=f5e225]:
                  - button "Jeu 17 déc" [ref=f5e226] [cursor=pointer]:
                    - generic [ref=f5e227]: Jeu
                    - generic [ref=f5e228]: "17"
                    - generic [ref=f5e229]: déc
                - listitem [ref=f5e230]:
                  - button "Ven 18 déc" [ref=f5e231] [cursor=pointer]:
                    - generic [ref=f5e232]: Ven
                    - generic [ref=f5e233]: "18"
                    - generic [ref=f5e234]: déc
                - listitem [ref=f5e235]:
                  - button "Sam 19 déc" [ref=f5e236] [cursor=pointer]:
                    - generic [ref=f5e237]: Sam
                    - generic [ref=f5e238]: "19"
                    - generic [ref=f5e239]: déc
                - listitem [ref=f5e240]:
                  - button "Dim 20 déc" [ref=f5e241] [cursor=pointer]:
                    - generic [ref=f5e242]: Dim
                    - generic [ref=f5e243]: "20"
                    - generic [ref=f5e244]: déc
                - listitem [ref=f5e245]:
                  - button "Lun 21 déc" [ref=f5e246] [cursor=pointer]:
                    - generic [ref=f5e247]: Lun
                    - generic [ref=f5e248]: "21"
                    - generic [ref=f5e249]: déc
                - listitem [ref=f5e250]:
                  - button "Mar 22 déc" [ref=f5e251] [cursor=pointer]:
                    - generic [ref=f5e252]: Mar
                    - generic [ref=f5e253]: "22"
                    - generic [ref=f5e254]: déc
                - listitem [ref=f5e255]:
                  - button "Mer 23 déc" [ref=f5e256] [cursor=pointer]:
                    - generic [ref=f5e257]: Mer
                    - generic [ref=f5e258]: "23"
                    - generic [ref=f5e259]: déc
                - listitem [ref=f5e260]:
                  - button "Jeu 24 déc" [ref=f5e261] [cursor=pointer]:
                    - generic [ref=f5e262]: Jeu
                    - generic [ref=f5e263]: "24"
                    - generic [ref=f5e264]: déc
                - listitem [ref=f5e265]:
                  - button "Ven 25 déc" [ref=f5e266] [cursor=pointer]:
                    - generic [ref=f5e267]: Ven
                    - generic [ref=f5e268]: "25"
                    - generic [ref=f5e269]: déc
                - listitem [ref=f5e270]:
                  - button "Sam 26 déc" [ref=f5e271] [cursor=pointer]:
                    - generic [ref=f5e272]: Sam
                    - generic [ref=f5e273]: "26"
                    - generic [ref=f5e274]: déc
                - listitem [ref=f5e275]:
                  - button "Dim 27 déc" [ref=f5e276] [cursor=pointer]:
                    - generic [ref=f5e277]: Dim
                    - generic [ref=f5e278]: "27"
                    - generic [ref=f5e279]: déc
              - generic [ref=f5e280]:
                - generic [ref=f5e281]: Autre jour
                - textbox "Autre jour" [ref=f5e284]: 2026-12-14
          - status [ref=f5e285]
          - generic [ref=f5e286]:
            - region [ref=f5e288]:
              - heading "Réservations du jour" [level=2] [ref=f5e290]
              - generic [ref=f5e292]:
                - heading "Aucune réservation aujourd’hui pour le moment" [level=3] [ref=f5e298]
                - paragraph [ref=f5e299]: Les nouvelles réservations apparaissent ici d’elles-mêmes, avec un signal discret. Gardez cette page ouverte pendant le service.
            - complementary "Tables et réglages de l’écran" [ref=f5e300]:
              - region [ref=f5e301]:
                - generic [ref=f5e302]:
                  - heading "Les tables maintenant" [level=2] [ref=f5e303]
                  - paragraph [ref=f5e309]: 8 libres · 0 attendue · 0 occupée
                - generic [ref=f5e310]:
                  - generic [ref=f5e311]:
                    - 'group "Plan de salle : état des tables maintenant" [ref=f5e312]':
                      - generic [ref=f5e313]:
                        - generic:
                          - generic "Salle climatisée"
                        - generic:
                          - generic "Terrasse"
                        - button "Table 1, 2 places, libre, aucune autre réservation aujourd’hui" [ref=f5e314] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e316]:
                            - generic [ref=f5e317]: "1"
                            - generic [ref=f5e318]: "2"
                        - button "Table 2, 2 places, libre, aucune autre réservation aujourd’hui" [ref=f5e324] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e326]:
                            - generic [ref=f5e327]: "2"
                            - generic [ref=f5e328]: "2"
                        - button "Table 3, 4 places, à partir de 2, libre, aucune autre réservation aujourd’hui" [ref=f5e334] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e336]:
                            - generic [ref=f5e337]: "3"
                            - generic [ref=f5e338]: "4"
                        - button "Table 4, 4 places, à partir de 2, libre, aucune autre réservation aujourd’hui" [ref=f5e344] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e346]:
                            - generic [ref=f5e347]: "4"
                            - generic [ref=f5e348]: "4"
                        - button "Table 5, 6 places, à partir de 3, libre, aucune autre réservation aujourd’hui" [ref=f5e354] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e356]:
                            - generic [ref=f5e357]: "5"
                            - generic [ref=f5e358]: "6"
                        - button "Table 6, 4 places, à partir de 2, libre, aucune autre réservation aujourd’hui" [ref=f5e364] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e366]:
                            - generic [ref=f5e367]: "6"
                            - generic [ref=f5e368]: "4"
                        - button "Table 7, 6 places, à partir de 3, libre, aucune autre réservation aujourd’hui" [ref=f5e374] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e376]:
                            - generic [ref=f5e377]: "7"
                            - generic [ref=f5e378]: "6"
                        - button "Table 8, 8 places, à partir de 4, libre, aucune autre réservation aujourd’hui" [ref=f5e384] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e386]:
                            - generic [ref=f5e387]: "8"
                            - generic [ref=f5e388]: "8"
                    - paragraph [ref=f5e394]: "Zones du plan : Salle climatisée, Terrasse"
                    - list "Légende du plan" [ref=f5e395]:
                      - listitem [ref=f5e396]:
                        - generic [ref=f5e398]: Libre
                    - paragraph [ref=f5e399]: "Flèches : déplacer de 1 %. Majuscule et flèches : déplacer de 5 %. Touche R : tourner la table de 15 degrés."
                    - paragraph [ref=f5e400]
                  - paragraph [ref=f5e401]: Touchez une table pour ouvrir sa réservation.
              - region [ref=f5e402]:
                - heading "Réglages de l’écran" [level=2] [ref=f5e403]
                - generic [ref=f5e405]:
                  - generic [ref=f5e406]:
                    - generic [ref=f5e407] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f5e408]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f5e409]:
                    - generic [aria-hidden] [ref=f5e410]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f5e411] [cursor=pointer]
              - paragraph [ref=f5e414]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f5e420]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```