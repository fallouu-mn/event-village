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
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f2e128]:
          - link "Rechercher un événement…" [ref=f2e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e135]:
            - button "Notifications, 37 non lues" [ref=f2e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e141]: "37"
            - button "Mariama Ndiaye" [ref=f2e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e144]: MN
      - main [ref=f2e146]:
        - generic [ref=f2e148]:
          - generic [ref=f2e150]:
            - generic [ref=f2e151]:
              - heading "Mes établissements" [level=1] [ref=f2e152]
              - paragraph [ref=f2e153]: 8 établissements · 1 réservation aujourd’hui.
            - generic [ref=f2e154]:
              - link "Recettes" [ref=f2e155] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=f2e161] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=f2e165]:
            - status [ref=f2e166]:
              - generic [ref=f2e171]:
                - paragraph [ref=f2e172]: Une demande attend votre réponse
                - generic [ref=f2e173]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=f2e174]:
              - generic [ref=f2e175]: Aucune photo
              - generic [ref=f2e183]:
                - generic [ref=f2e184]: Validé
                - generic [ref=f2e187]:
                  - heading "Le Fromager 222187" [level=2] [ref=f2e188]
                  - paragraph [ref=f2e189]: Restaurant · Dakar
                  - paragraph [ref=f2e190]:
                    - generic [ref=f2e194]: Rue 6, Médina
                - generic [ref=f2e195]:
                  - generic [ref=f2e196]:
                    - term [ref=f2e203]: tables
                    - definition [ref=f2e204]: "0"
                  - generic [ref=f2e205]:
                    - term [ref=f2e211]: réservations aujourd’hui
                    - definition [ref=f2e212]: "0"
                  - generic [ref=f2e213]:
                    - term [ref=f2e220]: à accepter
                    - definition [ref=f2e221]: "0"
                - generic [ref=f2e222]:
                  - link "Planning du jour" [ref=f2e223] [cursor=pointer]:
                    - /url: /partner/tables/ee0bc9e0-3664-4249-b7df-0e62439dd784
                  - link "Modifier" [ref=f2e228] [cursor=pointer]:
                    - /url: /partner/tables/edition/ee0bc9e0-3664-4249-b7df-0e62439dd784
            - article [ref=f2e234]:
              - generic [ref=f2e235]: Aucune photo
              - generic [ref=f2e243]:
                - generic [ref=f2e244]: Validé
                - generic [ref=f2e247]:
                  - heading "Chez Fatou 222187" [level=2] [ref=f2e248]
                  - paragraph [ref=f2e249]: Restaurant · Dakar
                  - paragraph [ref=f2e250]:
                    - generic [ref=f2e254]: Rue 6, Médina
                - generic [ref=f2e255]:
                  - generic [ref=f2e256]:
                    - term [ref=f2e263]: tables
                    - definition [ref=f2e264]: "0"
                  - generic [ref=f2e265]:
                    - term [ref=f2e271]: réservations aujourd’hui
                    - definition [ref=f2e272]: "0"
                  - generic [ref=f2e273]:
                    - term [ref=f2e280]: à accepter
                    - definition [ref=f2e281]: "0"
                - generic [ref=f2e282]:
                  - link "Planning du jour" [ref=f2e283] [cursor=pointer]:
                    - /url: /partner/tables/10ee0613-7c3f-48ab-97da-2c9d82f4b596
                  - link "Modifier" [ref=f2e288] [cursor=pointer]:
                    - /url: /partner/tables/edition/10ee0613-7c3f-48ab-97da-2c9d82f4b596
            - article [ref=f2e294]:
              - generic [ref=f2e295]: Aucune photo
              - generic [ref=f2e303]:
                - generic [ref=f2e304]: Validé
                - generic [ref=f2e307]:
                  - heading "Le Fromager 88e2ec" [level=2] [ref=f2e308]
                  - paragraph [ref=f2e309]: Restaurant · Dakar
                  - paragraph [ref=f2e310]:
                    - generic [ref=f2e314]: Avenue Blaise Diagne, Dakar
                - generic [ref=f2e315]:
                  - generic [ref=f2e316]:
                    - term [ref=f2e323]: tables
                    - definition [ref=f2e324]: "0"
                  - generic [ref=f2e325]:
                    - term [ref=f2e331]: réservations aujourd’hui
                    - definition [ref=f2e332]: "0"
                  - generic [ref=f2e333]:
                    - term [ref=f2e340]: à accepter
                    - definition [ref=f2e341]: "0"
                - generic [ref=f2e342]:
                  - link "Planning du jour" [ref=f2e343] [cursor=pointer]:
                    - /url: /partner/tables/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
                  - link "Modifier" [ref=f2e348] [cursor=pointer]:
                    - /url: /partner/tables/edition/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
            - article [ref=f2e354]:
              - generic [ref=f2e355]: Aucune photo
              - generic [ref=f2e363]:
                - generic [ref=f2e364]: Validé
                - generic [ref=f2e367]:
                  - heading "Le Baobab 88e2ec" [level=2] [ref=f2e368]
                  - paragraph [ref=f2e369]: Restaurant · Dakar
                  - paragraph [ref=f2e370]:
                    - generic [ref=f2e374]: Rue 10, Médina
                - generic [ref=f2e375]:
                  - generic [ref=f2e376]:
                    - term [ref=f2e383]: tables
                    - definition [ref=f2e384]: "0"
                  - generic [ref=f2e385]:
                    - term [ref=f2e391]: réservations aujourd’hui
                    - definition [ref=f2e392]: "0"
                  - generic [ref=f2e393]:
                    - term [ref=f2e400]: à accepter
                    - definition [ref=f2e401]: "0"
                - generic [ref=f2e402]:
                  - link "Planning du jour" [ref=f2e403] [cursor=pointer]:
                    - /url: /partner/tables/a03476de-e9e5-45ba-a895-b7bf9cea57e9
                  - link "Modifier" [ref=f2e408] [cursor=pointer]:
                    - /url: /partner/tables/edition/a03476de-e9e5-45ba-a895-b7bf9cea57e9
            - article [ref=f2e414]:
              - generic [ref=f2e417]:
                - generic [ref=f2e418]:
                  - generic [ref=f2e419]: Validé
                  - generic [ref=f2e421]: 1 demande à accepter
                - generic [ref=f2e429]:
                  - heading "Le Petit Jardin" [level=2] [ref=f2e430]
                  - paragraph [ref=f2e431]: Restaurant · Dakar
                  - paragraph [ref=f2e432]:
                    - generic [ref=f2e436]: Rue 10, Sicap Liberté 2
                - generic [ref=f2e437]:
                  - generic [ref=f2e438]:
                    - term [ref=f2e445]: tables
                    - definition [ref=f2e446]: "4"
                  - generic [ref=f2e447]:
                    - term [ref=f2e453]: réservation aujourd’hui
                    - definition [ref=f2e454]: "1"
                  - generic [ref=f2e455]:
                    - term [ref=f2e462]: à accepter
                    - definition [ref=f2e463]: "1"
                - generic [ref=f2e464]:
                  - link "Planning du jour" [ref=f2e465] [cursor=pointer]:
                    - /url: /partner/tables/3267d559-fe75-4799-8c39-2cde0f97fd03
                  - link "Modifier" [ref=f2e470] [cursor=pointer]:
                    - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03
            - article [ref=f2e476]:
              - generic [ref=f2e479]:
                - generic [ref=f2e480]: Refusé
                - generic [ref=f2e483]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=f2e484]
                  - paragraph [ref=f2e485]: Espace · Dakar
                  - paragraph [ref=f2e486]:
                    - generic [ref=f2e490]: Route des Almadies
                - status [ref=f2e491]:
                  - generic [ref=f2e496]:
                    - paragraph [ref=f2e497]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=f2e498]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=f2e500]:
                  - generic [ref=f2e501]:
                    - term [ref=f2e508]: tables
                    - definition [ref=f2e509]: "2"
                  - generic [ref=f2e510]:
                    - term [ref=f2e516]: réservations aujourd’hui
                    - definition [ref=f2e517]: "0"
                  - generic [ref=f2e518]:
                    - term [ref=f2e525]: à accepter
                    - definition [ref=f2e526]: "0"
                - generic [ref=f2e527]:
                  - link "Planning du jour" [ref=f2e528] [cursor=pointer]:
                    - /url: /partner/tables/f71e3342-94e5-4a22-af64-d69839d5c614
                  - link "Corriger et renvoyer" [ref=f2e533] [cursor=pointer]:
                    - /url: /partner/tables/edition/f71e3342-94e5-4a22-af64-d69839d5c614
            - article [ref=f2e539]:
              - generic [ref=f2e542]:
                - generic [ref=f2e543]: En attente de validation
                - generic [ref=f2e546]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=f2e547]
                  - paragraph [ref=f2e548]: Bar · Dakar
                  - paragraph [ref=f2e549]:
                    - generic [ref=f2e553]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=f2e554]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=f2e555]:
                  - generic [ref=f2e556]:
                    - term [ref=f2e563]: tables
                    - definition [ref=f2e564]: "3"
                  - generic [ref=f2e565]:
                    - term [ref=f2e571]: réservations aujourd’hui
                    - definition [ref=f2e572]: "0"
                  - generic [ref=f2e573]:
                    - term [ref=f2e580]: à accepter
                    - definition [ref=f2e581]: "0"
                - generic [ref=f2e582]:
                  - link "Planning du jour" [ref=f2e583] [cursor=pointer]:
                    - /url: /partner/tables/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
                  - link "Modifier" [ref=f2e588] [cursor=pointer]:
                    - /url: /partner/tables/edition/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
            - article [ref=f2e594]:
              - generic [ref=f2e597]:
                - generic [ref=f2e598]: Validé
                - generic [ref=f2e601]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=f2e602]
                  - paragraph [ref=f2e603]: Restaurant · Dakar
                  - paragraph [ref=f2e604]:
                    - generic [ref=f2e608]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=f2e609]:
                  - generic [ref=f2e610]:
                    - term [ref=f2e617]: tables
                    - definition [ref=f2e618]: "8"
                  - generic [ref=f2e619]:
                    - term [ref=f2e625]: réservations aujourd’hui
                    - definition [ref=f2e626]: "0"
                  - generic [ref=f2e627]:
                    - term [ref=f2e634]: à accepter
                    - definition [ref=f2e635]: "0"
                - generic [ref=f2e636]:
                  - link "Planning du jour" [ref=f2e637] [cursor=pointer]:
                    - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                  - link "Modifier" [ref=f2e642] [cursor=pointer]:
                    - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2
  - alert [ref=f2e648]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```