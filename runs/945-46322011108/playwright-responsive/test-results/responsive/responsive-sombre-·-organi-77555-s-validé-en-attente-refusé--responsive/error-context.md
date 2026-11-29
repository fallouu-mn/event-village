# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tables — Mes établissements (validé, en attente, refusé)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables à 1440 px : exception sur /partner/tables : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
          - generic [ref=f2e133]:
            - generic [ref=f2e134]:
              - heading "Mes établissements" [level=1] [ref=f2e135]
              - paragraph [ref=f2e136]: 8 établissements · aucune réservation aujourd’hui.
            - generic [ref=f2e137]:
              - link "Recettes" [ref=f2e138] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=f2e144] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=f2e148]:
            - status [ref=f2e149]:
              - generic [ref=f2e154]:
                - paragraph [ref=f2e155]: Une demande attend votre réponse
                - generic [ref=f2e156]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=f2e157]:
              - generic [ref=f2e158]: Aucune photo
              - generic [ref=f2e166]:
                - generic [ref=f2e167]: Validé
                - generic [ref=f2e170]:
                  - heading "Le Fromager de3309" [level=2] [ref=f2e171]
                  - paragraph [ref=f2e172]: Restaurant · Dakar
                  - paragraph [ref=f2e173]:
                    - generic [ref=f2e177]: Rue 6, Médina
                - generic [ref=f2e178]:
                  - generic [ref=f2e179]:
                    - term [ref=f2e186]: tables
                    - definition [ref=f2e187]: "0"
                  - generic [ref=f2e188]:
                    - term [ref=f2e194]: réservations aujourd’hui
                    - definition [ref=f2e195]: "0"
                  - generic [ref=f2e196]:
                    - term [ref=f2e203]: à accepter
                    - definition [ref=f2e204]: "0"
                - generic [ref=f2e205]:
                  - link "Planning du jour" [ref=f2e206] [cursor=pointer]:
                    - /url: /partner/tables/d1d65d10-235b-49cc-90e5-618a31770cc0
                  - link "Modifier" [ref=f2e211] [cursor=pointer]:
                    - /url: /partner/tables/edition/d1d65d10-235b-49cc-90e5-618a31770cc0
            - article [ref=f2e217]:
              - generic [ref=f2e218]: Aucune photo
              - generic [ref=f2e226]:
                - generic [ref=f2e227]: Validé
                - generic [ref=f2e230]:
                  - heading "Chez Fatou de3309" [level=2] [ref=f2e231]
                  - paragraph [ref=f2e232]: Restaurant · Dakar
                  - paragraph [ref=f2e233]:
                    - generic [ref=f2e237]: Rue 6, Médina
                - generic [ref=f2e238]:
                  - generic [ref=f2e239]:
                    - term [ref=f2e246]: tables
                    - definition [ref=f2e247]: "0"
                  - generic [ref=f2e248]:
                    - term [ref=f2e254]: réservations aujourd’hui
                    - definition [ref=f2e255]: "0"
                  - generic [ref=f2e256]:
                    - term [ref=f2e263]: à accepter
                    - definition [ref=f2e264]: "0"
                - generic [ref=f2e265]:
                  - link "Planning du jour" [ref=f2e266] [cursor=pointer]:
                    - /url: /partner/tables/fac3dcfe-41ae-49c2-96ef-04c175a868af
                  - link "Modifier" [ref=f2e271] [cursor=pointer]:
                    - /url: /partner/tables/edition/fac3dcfe-41ae-49c2-96ef-04c175a868af
            - article [ref=f2e277]:
              - generic [ref=f2e278]: Aucune photo
              - generic [ref=f2e286]:
                - generic [ref=f2e287]: Validé
                - generic [ref=f2e290]:
                  - heading "Le Fromager 920ae0" [level=2] [ref=f2e291]
                  - paragraph [ref=f2e292]: Restaurant · Dakar
                  - paragraph [ref=f2e293]:
                    - generic [ref=f2e297]: Avenue Blaise Diagne, Dakar
                - generic [ref=f2e298]:
                  - generic [ref=f2e299]:
                    - term [ref=f2e306]: tables
                    - definition [ref=f2e307]: "0"
                  - generic [ref=f2e308]:
                    - term [ref=f2e314]: réservations aujourd’hui
                    - definition [ref=f2e315]: "0"
                  - generic [ref=f2e316]:
                    - term [ref=f2e323]: à accepter
                    - definition [ref=f2e324]: "0"
                - generic [ref=f2e325]:
                  - link "Planning du jour" [ref=f2e326] [cursor=pointer]:
                    - /url: /partner/tables/649422c7-7851-4c73-a122-3c02a93982c0
                  - link "Modifier" [ref=f2e331] [cursor=pointer]:
                    - /url: /partner/tables/edition/649422c7-7851-4c73-a122-3c02a93982c0
            - article [ref=f2e337]:
              - generic [ref=f2e338]: Aucune photo
              - generic [ref=f2e346]:
                - generic [ref=f2e347]: Validé
                - generic [ref=f2e350]:
                  - heading "Le Baobab 920ae0" [level=2] [ref=f2e351]
                  - paragraph [ref=f2e352]: Restaurant · Dakar
                  - paragraph [ref=f2e353]:
                    - generic [ref=f2e357]: Rue 10, Médina
                - generic [ref=f2e358]:
                  - generic [ref=f2e359]:
                    - term [ref=f2e366]: tables
                    - definition [ref=f2e367]: "0"
                  - generic [ref=f2e368]:
                    - term [ref=f2e374]: réservations aujourd’hui
                    - definition [ref=f2e375]: "0"
                  - generic [ref=f2e376]:
                    - term [ref=f2e383]: à accepter
                    - definition [ref=f2e384]: "0"
                - generic [ref=f2e385]:
                  - link "Planning du jour" [ref=f2e386] [cursor=pointer]:
                    - /url: /partner/tables/d1accad7-12b2-423c-9be5-3e71081da825
                  - link "Modifier" [ref=f2e391] [cursor=pointer]:
                    - /url: /partner/tables/edition/d1accad7-12b2-423c-9be5-3e71081da825
            - article [ref=f2e397]:
              - generic [ref=f2e399]:
                - generic [ref=f2e400]:
                  - generic [ref=f2e401]: Validé
                  - generic [ref=f2e403]: 1 demande à accepter
                - generic [ref=f2e411]:
                  - heading "Le Petit Jardin" [level=2] [ref=f2e412]
                  - paragraph [ref=f2e413]: Restaurant · Dakar
                  - paragraph [ref=f2e414]:
                    - generic [ref=f2e418]: Rue 10, Sicap Liberté 2
                - generic [ref=f2e419]:
                  - generic [ref=f2e420]:
                    - term [ref=f2e427]: tables
                    - definition [ref=f2e428]: "4"
                  - generic [ref=f2e429]:
                    - term [ref=f2e435]: réservations aujourd’hui
                    - definition [ref=f2e436]: "0"
                  - generic [ref=f2e437]:
                    - term [ref=f2e444]: à accepter
                    - definition [ref=f2e445]: "1"
                - generic [ref=f2e446]:
                  - link "Planning du jour" [ref=f2e447] [cursor=pointer]:
                    - /url: /partner/tables/a897f808-3e21-4609-9588-eb447d3ab6e9
                  - link "Modifier" [ref=f2e452] [cursor=pointer]:
                    - /url: /partner/tables/edition/a897f808-3e21-4609-9588-eb447d3ab6e9
            - article [ref=f2e458]:
              - generic [ref=f2e460]:
                - generic [ref=f2e461]: Refusé
                - generic [ref=f2e464]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=f2e465]
                  - paragraph [ref=f2e466]: Espace · Dakar
                  - paragraph [ref=f2e467]:
                    - generic [ref=f2e471]: Route des Almadies
                - status [ref=f2e472]:
                  - generic [ref=f2e477]:
                    - paragraph [ref=f2e478]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=f2e479]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=f2e481]:
                  - generic [ref=f2e482]:
                    - term [ref=f2e489]: tables
                    - definition [ref=f2e490]: "2"
                  - generic [ref=f2e491]:
                    - term [ref=f2e497]: réservations aujourd’hui
                    - definition [ref=f2e498]: "0"
                  - generic [ref=f2e499]:
                    - term [ref=f2e506]: à accepter
                    - definition [ref=f2e507]: "0"
                - generic [ref=f2e508]:
                  - link "Planning du jour" [ref=f2e509] [cursor=pointer]:
                    - /url: /partner/tables/573fcd3d-d203-49a0-809f-fc3a55cfc930
                  - link "Corriger et renvoyer" [ref=f2e514] [cursor=pointer]:
                    - /url: /partner/tables/edition/573fcd3d-d203-49a0-809f-fc3a55cfc930
            - article [ref=f2e520]:
              - generic [ref=f2e522]:
                - generic [ref=f2e523]: En attente de validation
                - generic [ref=f2e526]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=f2e527]
                  - paragraph [ref=f2e528]: Bar · Dakar
                  - paragraph [ref=f2e529]:
                    - generic [ref=f2e533]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=f2e534]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=f2e535]:
                  - generic [ref=f2e536]:
                    - term [ref=f2e543]: tables
                    - definition [ref=f2e544]: "3"
                  - generic [ref=f2e545]:
                    - term [ref=f2e551]: réservations aujourd’hui
                    - definition [ref=f2e552]: "0"
                  - generic [ref=f2e553]:
                    - term [ref=f2e560]: à accepter
                    - definition [ref=f2e561]: "0"
                - generic [ref=f2e562]:
                  - link "Planning du jour" [ref=f2e563] [cursor=pointer]:
                    - /url: /partner/tables/3f491a90-6db3-4c92-9bb3-ae03ba53a22d
                  - link "Modifier" [ref=f2e568] [cursor=pointer]:
                    - /url: /partner/tables/edition/3f491a90-6db3-4c92-9bb3-ae03ba53a22d
            - article [ref=f2e574]:
              - generic [ref=f2e576]:
                - generic [ref=f2e577]: Validé
                - generic [ref=f2e580]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=f2e581]
                  - paragraph [ref=f2e582]: Restaurant · Dakar
                  - paragraph [ref=f2e583]:
                    - generic [ref=f2e587]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=f2e588]:
                  - generic [ref=f2e589]:
                    - term [ref=f2e596]: tables
                    - definition [ref=f2e597]: "8"
                  - generic [ref=f2e598]:
                    - term [ref=f2e604]: réservations aujourd’hui
                    - definition [ref=f2e605]: "0"
                  - generic [ref=f2e606]:
                    - term [ref=f2e613]: à accepter
                    - definition [ref=f2e614]: "0"
                - generic [ref=f2e615]:
                  - link "Planning du jour" [ref=f2e616] [cursor=pointer]:
                    - /url: /partner/tables/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
                  - link "Modifier" [ref=f2e621] [cursor=pointer]:
                    - /url: /partner/tables/edition/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
  - alert [ref=f2e627]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```