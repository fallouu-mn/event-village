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
          - generic [ref=f5e149]:
            - generic [ref=f5e150]:
              - heading "Mes salles" [level=1] [ref=f5e151]
              - paragraph [ref=f5e152]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=f5e153]:
              - link "Recettes" [ref=f5e154] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=f5e160] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=f5e164]:
            - article [ref=f5e165]:
              - generic [ref=f5e166]: Aucune photo
              - generic [ref=f5e173]:
                - generic [ref=f5e174]:
                  - generic [ref=f5e175]: Suspendue
                  - generic [ref=f5e177]: Retirée de la vente
                - generic [ref=f5e179]:
                  - heading "Salle B3 4ec51e48" [level=2] [ref=f5e180]
                  - paragraph [ref=f5e181]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e182]:
                    - generic [ref=f5e186]: Villa 4ec51e48, rue des Cocotiers
                - paragraph [ref=f5e187]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=f5e188]:
                  - generic [ref=f5e193]:
                    - paragraph [ref=f5e194]: Motif de l’équipe d’Event Village
                    - generic [ref=f5e195]: Contrôle du lot Carte B3 4ec51e48
                - paragraph [ref=f5e197]: Aucune réservation à venir
                - generic [ref=f5e200]:
                  - link "Voir" [ref=f5e201] [cursor=pointer]:
                    - /url: /partner/halls/d8888143-3366-41b2-b996-dad54e993f95
                  - link "Modifier" [ref=f5e207] [cursor=pointer]:
                    - /url: /partner/halls/d8888143-3366-41b2-b996-dad54e993f95/edit
                  - link "Calendrier" [ref=f5e213] [cursor=pointer]:
                    - /url: /partner/halls/d8888143-3366-41b2-b996-dad54e993f95#calendrier
                  - button "Remettre en vente" [ref=f5e218] [cursor=pointer]
                  - button "Supprimer" [ref=f5e220] [cursor=pointer]
            - article [ref=f5e226]:
              - generic [ref=f5e227]: Aucune photo
              - generic [ref=f5e234]:
                - generic [ref=f5e235]:
                  - generic [ref=f5e236]: Validée
                  - generic [ref=f5e238]: Retirée de la vente
                - generic [ref=f5e240]:
                  - heading "Salle Les Rails 4ec51e48" [level=2] [ref=f5e241]
                  - paragraph [ref=f5e242]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e243]:
                    - generic [ref=f5e247]: Avenue de la Gare 4ec51e48, Thiès
                - paragraph [ref=f5e248]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e249]: Aucune réservation à venir
                - generic [ref=f5e252]:
                  - link "Voir" [ref=f5e253] [cursor=pointer]:
                    - /url: /partner/halls/cea29e5b-d4fc-4d99-9d49-d316be3e23dd
                  - link "Modifier" [ref=f5e259] [cursor=pointer]:
                    - /url: /partner/halls/cea29e5b-d4fc-4d99-9d49-d316be3e23dd/edit
                  - link "Calendrier" [ref=f5e265] [cursor=pointer]:
                    - /url: /partner/halls/cea29e5b-d4fc-4d99-9d49-d316be3e23dd#calendrier
                  - button "Remettre en vente" [ref=f5e270] [cursor=pointer]
                  - button "Supprimer" [ref=f5e272] [cursor=pointer]
            - article [ref=f5e278]:
              - generic [ref=f5e279]: Aucune photo
              - generic [ref=f5e286]:
                - generic [ref=f5e287]:
                  - generic [ref=f5e288]: Validée
                  - generic [ref=f5e290]: Retirée de la vente
                - generic [ref=f5e292]:
                  - heading "Salle Teranga 4ec51e48" [level=2] [ref=f5e293]
                  - paragraph [ref=f5e294]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e295]:
                    - generic [ref=f5e299]: Villa 4ec51e48, quartier Randoulène
                - paragraph [ref=f5e300]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e301]: Aucune réservation à venir
                - generic [ref=f5e304]:
                  - link "Voir" [ref=f5e305] [cursor=pointer]:
                    - /url: /partner/halls/32e27bff-0838-4fda-9549-736cec846bfc
                  - link "Modifier" [ref=f5e311] [cursor=pointer]:
                    - /url: /partner/halls/32e27bff-0838-4fda-9549-736cec846bfc/edit
                  - link "Calendrier" [ref=f5e317] [cursor=pointer]:
                    - /url: /partner/halls/32e27bff-0838-4fda-9549-736cec846bfc#calendrier
                  - button "Remettre en vente" [ref=f5e322] [cursor=pointer]
                  - button "Supprimer" [ref=f5e324] [cursor=pointer]
            - article [ref=f5e330]:
              - generic [ref=f5e331]: Aucune photo
              - generic [ref=f5e338]:
                - generic [ref=f5e339]: Refusée
                - generic [ref=f5e342]:
                  - heading "Jardin de Ngor" [level=2] [ref=f5e343]
                  - paragraph [ref=f5e344]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e345]:
                    - generic [ref=f5e349]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=f5e350]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=f5e351]:
                  - generic [ref=f5e356]:
                    - paragraph [ref=f5e357]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=f5e358]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=f5e360]: Aucune réservation à venir
                - generic [ref=f5e363]:
                  - link "Corriger et renvoyer" [ref=f5e364] [cursor=pointer]:
                    - /url: /partner/halls/396d4a20-404b-46f5-8a3e-bba3481181b8/edit
                  - link "Voir" [ref=f5e370] [cursor=pointer]:
                    - /url: /partner/halls/396d4a20-404b-46f5-8a3e-bba3481181b8
                  - link "Calendrier" [ref=f5e376] [cursor=pointer]:
                    - /url: /partner/halls/396d4a20-404b-46f5-8a3e-bba3481181b8#calendrier
                  - button "Renvoyer sans modifier" [ref=f5e381] [cursor=pointer]
                  - button "Retirer de la vente" [ref=f5e387] [cursor=pointer]
                  - button "Supprimer" [ref=f5e389] [cursor=pointer]
            - article [ref=f5e395]:
              - generic [ref=f5e397]:
                - generic [ref=f5e398]: En attente de validation
                - generic [ref=f5e401]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=f5e402]
                  - paragraph [ref=f5e403]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=f5e404]:
                    - generic [ref=f5e408]: Route de la Corniche Ouest, Fann
                - paragraph [ref=f5e409]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=f5e410]: Aucune réservation à venir
                - generic [ref=f5e413]:
                  - link "Voir" [ref=f5e414] [cursor=pointer]:
                    - /url: /partner/halls/82511281-a7db-418f-a0d0-d9587aadc3a9
                  - link "Modifier" [ref=f5e420] [cursor=pointer]:
                    - /url: /partner/halls/82511281-a7db-418f-a0d0-d9587aadc3a9/edit
                  - link "Calendrier" [ref=f5e426] [cursor=pointer]:
                    - /url: /partner/halls/82511281-a7db-418f-a0d0-d9587aadc3a9#calendrier
                  - button "Retirer de la vente" [ref=f5e431] [cursor=pointer]
                  - button "Supprimer" [ref=f5e433] [cursor=pointer]
            - article [ref=f5e439]:
              - generic [ref=f5e441]:
                - generic [ref=f5e442]: Validée
                - generic [ref=f5e445]:
                  - heading "Salle des Fromagers" [level=2] [ref=f5e446]
                  - paragraph [ref=f5e447]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=f5e448]:
                    - generic [ref=f5e452]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=f5e453]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e454]: 1 réservation à venir
                - generic [ref=f5e457]:
                  - link "Voir" [ref=f5e458] [cursor=pointer]:
                    - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c
                  - link "Modifier" [ref=f5e464] [cursor=pointer]:
                    - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c/edit
                  - link "Calendrier" [ref=f5e470] [cursor=pointer]:
                    - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c#calendrier
                  - button "Retirer de la vente" [ref=f5e475] [cursor=pointer]
                  - button "Supprimer" [ref=f5e477] [cursor=pointer]
            - paragraph [ref=f5e483]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
  - alert [ref=f5e489]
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
      |                                                                                        ^ Error: contrôles responsive de org-salles (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```