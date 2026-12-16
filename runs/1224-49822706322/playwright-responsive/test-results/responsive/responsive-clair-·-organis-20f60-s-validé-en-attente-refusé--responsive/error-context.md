# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables — Mes établissements (validé, en attente, refusé)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables (clair)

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
          - generic [ref=f5e150]:
            - generic [ref=f5e151]:
              - heading "Mes établissements" [level=1] [ref=f5e152]
              - paragraph [ref=f5e153]: 8 établissements · 1 réservation aujourd’hui.
            - generic [ref=f5e154]:
              - link "Recettes" [ref=f5e155] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=f5e161] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=f5e165]:
            - status [ref=f5e166]:
              - generic [ref=f5e171]:
                - paragraph [ref=f5e172]: Une demande attend votre réponse
                - generic [ref=f5e173]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=f5e174]:
              - generic [ref=f5e175]: Aucune photo
              - generic [ref=f5e183]:
                - generic [ref=f5e184]: Validé
                - generic [ref=f5e187]:
                  - heading "Le Fromager 222187" [level=2] [ref=f5e188]
                  - paragraph [ref=f5e189]: Restaurant · Dakar
                  - paragraph [ref=f5e190]:
                    - generic [ref=f5e194]: Rue 6, Médina
                - generic [ref=f5e195]:
                  - generic [ref=f5e196]:
                    - term [ref=f5e203]: tables
                    - definition [ref=f5e204]: "0"
                  - generic [ref=f5e205]:
                    - term [ref=f5e211]: réservations aujourd’hui
                    - definition [ref=f5e212]: "0"
                  - generic [ref=f5e213]:
                    - term [ref=f5e220]: à accepter
                    - definition [ref=f5e221]: "0"
                - generic [ref=f5e222]:
                  - link "Planning du jour" [ref=f5e223] [cursor=pointer]:
                    - /url: /partner/tables/ee0bc9e0-3664-4249-b7df-0e62439dd784
                  - link "Modifier" [ref=f5e228] [cursor=pointer]:
                    - /url: /partner/tables/edition/ee0bc9e0-3664-4249-b7df-0e62439dd784
            - article [ref=f5e234]:
              - generic [ref=f5e235]: Aucune photo
              - generic [ref=f5e243]:
                - generic [ref=f5e244]: Validé
                - generic [ref=f5e247]:
                  - heading "Chez Fatou 222187" [level=2] [ref=f5e248]
                  - paragraph [ref=f5e249]: Restaurant · Dakar
                  - paragraph [ref=f5e250]:
                    - generic [ref=f5e254]: Rue 6, Médina
                - generic [ref=f5e255]:
                  - generic [ref=f5e256]:
                    - term [ref=f5e263]: tables
                    - definition [ref=f5e264]: "0"
                  - generic [ref=f5e265]:
                    - term [ref=f5e271]: réservations aujourd’hui
                    - definition [ref=f5e272]: "0"
                  - generic [ref=f5e273]:
                    - term [ref=f5e280]: à accepter
                    - definition [ref=f5e281]: "0"
                - generic [ref=f5e282]:
                  - link "Planning du jour" [ref=f5e283] [cursor=pointer]:
                    - /url: /partner/tables/10ee0613-7c3f-48ab-97da-2c9d82f4b596
                  - link "Modifier" [ref=f5e288] [cursor=pointer]:
                    - /url: /partner/tables/edition/10ee0613-7c3f-48ab-97da-2c9d82f4b596
            - article [ref=f5e294]:
              - generic [ref=f5e295]: Aucune photo
              - generic [ref=f5e303]:
                - generic [ref=f5e304]: Validé
                - generic [ref=f5e307]:
                  - heading "Le Fromager 88e2ec" [level=2] [ref=f5e308]
                  - paragraph [ref=f5e309]: Restaurant · Dakar
                  - paragraph [ref=f5e310]:
                    - generic [ref=f5e314]: Avenue Blaise Diagne, Dakar
                - generic [ref=f5e315]:
                  - generic [ref=f5e316]:
                    - term [ref=f5e323]: tables
                    - definition [ref=f5e324]: "0"
                  - generic [ref=f5e325]:
                    - term [ref=f5e331]: réservations aujourd’hui
                    - definition [ref=f5e332]: "0"
                  - generic [ref=f5e333]:
                    - term [ref=f5e340]: à accepter
                    - definition [ref=f5e341]: "0"
                - generic [ref=f5e342]:
                  - link "Planning du jour" [ref=f5e343] [cursor=pointer]:
                    - /url: /partner/tables/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
                  - link "Modifier" [ref=f5e348] [cursor=pointer]:
                    - /url: /partner/tables/edition/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
            - article [ref=f5e354]:
              - generic [ref=f5e355]: Aucune photo
              - generic [ref=f5e363]:
                - generic [ref=f5e364]: Validé
                - generic [ref=f5e367]:
                  - heading "Le Baobab 88e2ec" [level=2] [ref=f5e368]
                  - paragraph [ref=f5e369]: Restaurant · Dakar
                  - paragraph [ref=f5e370]:
                    - generic [ref=f5e374]: Rue 10, Médina
                - generic [ref=f5e375]:
                  - generic [ref=f5e376]:
                    - term [ref=f5e383]: tables
                    - definition [ref=f5e384]: "0"
                  - generic [ref=f5e385]:
                    - term [ref=f5e391]: réservations aujourd’hui
                    - definition [ref=f5e392]: "0"
                  - generic [ref=f5e393]:
                    - term [ref=f5e400]: à accepter
                    - definition [ref=f5e401]: "0"
                - generic [ref=f5e402]:
                  - link "Planning du jour" [ref=f5e403] [cursor=pointer]:
                    - /url: /partner/tables/a03476de-e9e5-45ba-a895-b7bf9cea57e9
                  - link "Modifier" [ref=f5e408] [cursor=pointer]:
                    - /url: /partner/tables/edition/a03476de-e9e5-45ba-a895-b7bf9cea57e9
            - article [ref=f5e414]:
              - generic [ref=f5e417]:
                - generic [ref=f5e418]:
                  - generic [ref=f5e419]: Validé
                  - generic [ref=f5e421]: 1 demande à accepter
                - generic [ref=f5e429]:
                  - heading "Le Petit Jardin" [level=2] [ref=f5e430]
                  - paragraph [ref=f5e431]: Restaurant · Dakar
                  - paragraph [ref=f5e432]:
                    - generic [ref=f5e436]: Rue 10, Sicap Liberté 2
                - generic [ref=f5e437]:
                  - generic [ref=f5e438]:
                    - term [ref=f5e445]: tables
                    - definition [ref=f5e446]: "4"
                  - generic [ref=f5e447]:
                    - term [ref=f5e453]: réservation aujourd’hui
                    - definition [ref=f5e454]: "1"
                  - generic [ref=f5e455]:
                    - term [ref=f5e462]: à accepter
                    - definition [ref=f5e463]: "1"
                - generic [ref=f5e464]:
                  - link "Planning du jour" [ref=f5e465] [cursor=pointer]:
                    - /url: /partner/tables/3267d559-fe75-4799-8c39-2cde0f97fd03
                  - link "Modifier" [ref=f5e470] [cursor=pointer]:
                    - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03
            - article [ref=f5e476]:
              - generic [ref=f5e479]:
                - generic [ref=f5e480]: Refusé
                - generic [ref=f5e483]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=f5e484]
                  - paragraph [ref=f5e485]: Espace · Dakar
                  - paragraph [ref=f5e486]:
                    - generic [ref=f5e490]: Route des Almadies
                - status [ref=f5e491]:
                  - generic [ref=f5e496]:
                    - paragraph [ref=f5e497]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=f5e498]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=f5e500]:
                  - generic [ref=f5e501]:
                    - term [ref=f5e508]: tables
                    - definition [ref=f5e509]: "2"
                  - generic [ref=f5e510]:
                    - term [ref=f5e516]: réservations aujourd’hui
                    - definition [ref=f5e517]: "0"
                  - generic [ref=f5e518]:
                    - term [ref=f5e525]: à accepter
                    - definition [ref=f5e526]: "0"
                - generic [ref=f5e527]:
                  - link "Planning du jour" [ref=f5e528] [cursor=pointer]:
                    - /url: /partner/tables/f71e3342-94e5-4a22-af64-d69839d5c614
                  - link "Corriger et renvoyer" [ref=f5e533] [cursor=pointer]:
                    - /url: /partner/tables/edition/f71e3342-94e5-4a22-af64-d69839d5c614
            - article [ref=f5e539]:
              - generic [ref=f5e542]:
                - generic [ref=f5e543]: En attente de validation
                - generic [ref=f5e546]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=f5e547]
                  - paragraph [ref=f5e548]: Bar · Dakar
                  - paragraph [ref=f5e549]:
                    - generic [ref=f5e553]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=f5e554]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=f5e555]:
                  - generic [ref=f5e556]:
                    - term [ref=f5e563]: tables
                    - definition [ref=f5e564]: "3"
                  - generic [ref=f5e565]:
                    - term [ref=f5e571]: réservations aujourd’hui
                    - definition [ref=f5e572]: "0"
                  - generic [ref=f5e573]:
                    - term [ref=f5e580]: à accepter
                    - definition [ref=f5e581]: "0"
                - generic [ref=f5e582]:
                  - link "Planning du jour" [ref=f5e583] [cursor=pointer]:
                    - /url: /partner/tables/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
                  - link "Modifier" [ref=f5e588] [cursor=pointer]:
                    - /url: /partner/tables/edition/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
            - article [ref=f5e594]:
              - generic [ref=f5e597]:
                - generic [ref=f5e598]: Validé
                - generic [ref=f5e601]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=f5e602]
                  - paragraph [ref=f5e603]: Restaurant · Dakar
                  - paragraph [ref=f5e604]:
                    - generic [ref=f5e608]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=f5e609]:
                  - generic [ref=f5e610]:
                    - term [ref=f5e617]: tables
                    - definition [ref=f5e618]: "8"
                  - generic [ref=f5e619]:
                    - term [ref=f5e625]: réservations aujourd’hui
                    - definition [ref=f5e626]: "0"
                  - generic [ref=f5e627]:
                    - term [ref=f5e634]: à accepter
                    - definition [ref=f5e635]: "0"
                - generic [ref=f5e636]:
                  - link "Planning du jour" [ref=f5e637] [cursor=pointer]:
                    - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                  - link "Modifier" [ref=f5e642] [cursor=pointer]:
                    - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2
  - alert [ref=f5e648]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```