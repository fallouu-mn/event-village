# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-salles — Mes salles (validée, en attente, refusée)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salles (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-salles à 1440 px : exception sur /partner/halls : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
              - heading "Mes salles" [level=1] [ref=f5e131]
              - paragraph [ref=f5e132]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=f5e133]:
              - link "Recettes" [ref=f5e134] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=f5e140] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=f5e144]:
            - article [ref=f5e145]:
              - generic [ref=f5e146]: Aucune photo
              - generic [ref=f5e153]:
                - generic [ref=f5e154]:
                  - generic [ref=f5e155]: Suspendue
                  - generic [ref=f5e157]: Retirée de la vente
                - generic [ref=f5e159]:
                  - heading "Salle B3 76cb5416" [level=2] [ref=f5e160]
                  - paragraph [ref=f5e161]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e162]:
                    - generic [ref=f5e166]: Villa 76cb5416, rue des Cocotiers
                - paragraph [ref=f5e167]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=f5e168]:
                  - generic [ref=f5e173]:
                    - paragraph [ref=f5e174]: Motif de l’équipe d’Event Village
                    - generic [ref=f5e175]: Contrôle du lot Carte B3 76cb5416
                - paragraph [ref=f5e177]: Aucune réservation à venir
                - generic [ref=f5e180]:
                  - link "Voir" [ref=f5e181] [cursor=pointer]:
                    - /url: /partner/halls/5c4d1e40-b344-4e6c-bac8-e6659da448fe
                  - link "Modifier" [ref=f5e187] [cursor=pointer]:
                    - /url: /partner/halls/5c4d1e40-b344-4e6c-bac8-e6659da448fe/edit
                  - link "Calendrier" [ref=f5e193] [cursor=pointer]:
                    - /url: /partner/halls/5c4d1e40-b344-4e6c-bac8-e6659da448fe#calendrier
                  - button "Remettre en vente" [ref=f5e198] [cursor=pointer]
                  - button "Supprimer" [ref=f5e200] [cursor=pointer]
            - article [ref=f5e206]:
              - generic [ref=f5e207]: Aucune photo
              - generic [ref=f5e214]:
                - generic [ref=f5e215]:
                  - generic [ref=f5e216]: Validée
                  - generic [ref=f5e218]: Retirée de la vente
                - generic [ref=f5e220]:
                  - heading "Salle Les Rails 76cb5416" [level=2] [ref=f5e221]
                  - paragraph [ref=f5e222]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e223]:
                    - generic [ref=f5e227]: Avenue de la Gare 76cb5416, Thiès
                - paragraph [ref=f5e228]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e229]: Aucune réservation à venir
                - generic [ref=f5e232]:
                  - link "Voir" [ref=f5e233] [cursor=pointer]:
                    - /url: /partner/halls/c2686ae3-2638-416a-8209-29e300d3d602
                  - link "Modifier" [ref=f5e239] [cursor=pointer]:
                    - /url: /partner/halls/c2686ae3-2638-416a-8209-29e300d3d602/edit
                  - link "Calendrier" [ref=f5e245] [cursor=pointer]:
                    - /url: /partner/halls/c2686ae3-2638-416a-8209-29e300d3d602#calendrier
                  - button "Remettre en vente" [ref=f5e250] [cursor=pointer]
                  - button "Supprimer" [ref=f5e252] [cursor=pointer]
            - article [ref=f5e258]:
              - generic [ref=f5e259]: Aucune photo
              - generic [ref=f5e266]:
                - generic [ref=f5e267]:
                  - generic [ref=f5e268]: Validée
                  - generic [ref=f5e270]: Retirée de la vente
                - generic [ref=f5e272]:
                  - heading "Salle Teranga 76cb5416" [level=2] [ref=f5e273]
                  - paragraph [ref=f5e274]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e275]:
                    - generic [ref=f5e279]: Villa 76cb5416, quartier Randoulène
                - paragraph [ref=f5e280]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e281]: Aucune réservation à venir
                - generic [ref=f5e284]:
                  - link "Voir" [ref=f5e285] [cursor=pointer]:
                    - /url: /partner/halls/d1cb9969-0d88-49a7-b413-531cb26e3211
                  - link "Modifier" [ref=f5e291] [cursor=pointer]:
                    - /url: /partner/halls/d1cb9969-0d88-49a7-b413-531cb26e3211/edit
                  - link "Calendrier" [ref=f5e297] [cursor=pointer]:
                    - /url: /partner/halls/d1cb9969-0d88-49a7-b413-531cb26e3211#calendrier
                  - button "Remettre en vente" [ref=f5e302] [cursor=pointer]
                  - button "Supprimer" [ref=f5e304] [cursor=pointer]
            - article [ref=f5e310]:
              - generic [ref=f5e311]: Aucune photo
              - generic [ref=f5e318]:
                - generic [ref=f5e319]: Refusée
                - generic [ref=f5e322]:
                  - heading "Jardin de Ngor" [level=2] [ref=f5e323]
                  - paragraph [ref=f5e324]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e325]:
                    - generic [ref=f5e329]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=f5e330]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=f5e331]:
                  - generic [ref=f5e336]:
                    - paragraph [ref=f5e337]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=f5e338]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=f5e340]: Aucune réservation à venir
                - generic [ref=f5e343]:
                  - link "Corriger et renvoyer" [ref=f5e344] [cursor=pointer]:
                    - /url: /partner/halls/66746447-e9c4-4d44-8eea-89a0bc5eba8e/edit
                  - link "Voir" [ref=f5e350] [cursor=pointer]:
                    - /url: /partner/halls/66746447-e9c4-4d44-8eea-89a0bc5eba8e
                  - link "Calendrier" [ref=f5e356] [cursor=pointer]:
                    - /url: /partner/halls/66746447-e9c4-4d44-8eea-89a0bc5eba8e#calendrier
                  - button "Renvoyer sans modifier" [ref=f5e361] [cursor=pointer]
                  - button "Retirer de la vente" [ref=f5e367] [cursor=pointer]
                  - button "Supprimer" [ref=f5e369] [cursor=pointer]
            - article [ref=f5e375]:
              - generic [ref=f5e377]:
                - generic [ref=f5e378]: En attente de validation
                - generic [ref=f5e381]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=f5e382]
                  - paragraph [ref=f5e383]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=f5e384]:
                    - generic [ref=f5e388]: Route de la Corniche Ouest, Fann
                - paragraph [ref=f5e389]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=f5e390]: Aucune réservation à venir
                - generic [ref=f5e393]:
                  - link "Voir" [ref=f5e394] [cursor=pointer]:
                    - /url: /partner/halls/7545bad6-31f9-485a-bdd0-19f96386fdc8
                  - link "Modifier" [ref=f5e400] [cursor=pointer]:
                    - /url: /partner/halls/7545bad6-31f9-485a-bdd0-19f96386fdc8/edit
                  - link "Calendrier" [ref=f5e406] [cursor=pointer]:
                    - /url: /partner/halls/7545bad6-31f9-485a-bdd0-19f96386fdc8#calendrier
                  - button "Retirer de la vente" [ref=f5e411] [cursor=pointer]
                  - button "Supprimer" [ref=f5e413] [cursor=pointer]
            - article [ref=f5e419]:
              - generic [ref=f5e421]:
                - generic [ref=f5e422]: Validée
                - generic [ref=f5e425]:
                  - heading "Salle des Fromagers" [level=2] [ref=f5e426]
                  - paragraph [ref=f5e427]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=f5e428]:
                    - generic [ref=f5e432]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=f5e433]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e434]: 1 réservation à venir
                - generic [ref=f5e437]:
                  - link "Voir" [ref=f5e438] [cursor=pointer]:
                    - /url: /partner/halls/bff3b2af-870c-421b-aa52-2dadd44dbf02
                  - link "Modifier" [ref=f5e444] [cursor=pointer]:
                    - /url: /partner/halls/bff3b2af-870c-421b-aa52-2dadd44dbf02/edit
                  - link "Calendrier" [ref=f5e450] [cursor=pointer]:
                    - /url: /partner/halls/bff3b2af-870c-421b-aa52-2dadd44dbf02#calendrier
                  - button "Retirer de la vente" [ref=f5e455] [cursor=pointer]
                  - button "Supprimer" [ref=f5e457] [cursor=pointer]
            - paragraph [ref=f5e463]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
  - alert [ref=f5e469]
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
      |                                                                                        ^ Error: contrôles responsive de org-salles (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```