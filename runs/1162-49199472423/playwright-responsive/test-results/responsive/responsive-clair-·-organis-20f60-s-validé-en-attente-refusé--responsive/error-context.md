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
              - heading "Mes établissements" [level=1] [ref=f5e151]
              - paragraph [ref=f5e152]: 8 établissements · 1 réservation aujourd’hui.
            - generic [ref=f5e153]:
              - link "Recettes" [ref=f5e154] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=f5e160] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=f5e164]:
            - status [ref=f5e165]:
              - generic [ref=f5e170]:
                - paragraph [ref=f5e171]: Une demande attend votre réponse
                - generic [ref=f5e172]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=f5e173]:
              - generic [ref=f5e174]: Aucune photo
              - generic [ref=f5e182]:
                - generic [ref=f5e183]: Validé
                - generic [ref=f5e186]:
                  - heading "Le Fromager 0fc61b" [level=2] [ref=f5e187]
                  - paragraph [ref=f5e188]: Restaurant · Dakar
                  - paragraph [ref=f5e189]:
                    - generic [ref=f5e193]: Rue 6, Médina
                - generic [ref=f5e194]:
                  - generic [ref=f5e195]:
                    - term [ref=f5e202]: tables
                    - definition [ref=f5e203]: "0"
                  - generic [ref=f5e204]:
                    - term [ref=f5e210]: réservations aujourd’hui
                    - definition [ref=f5e211]: "0"
                  - generic [ref=f5e212]:
                    - term [ref=f5e219]: à accepter
                    - definition [ref=f5e220]: "0"
                - generic [ref=f5e221]:
                  - link "Planning du jour" [ref=f5e222] [cursor=pointer]:
                    - /url: /partner/tables/ee39ca85-d020-4754-8454-08516e647fc9
                  - link "Modifier" [ref=f5e227] [cursor=pointer]:
                    - /url: /partner/tables/edition/ee39ca85-d020-4754-8454-08516e647fc9
            - article [ref=f5e233]:
              - generic [ref=f5e234]: Aucune photo
              - generic [ref=f5e242]:
                - generic [ref=f5e243]: Validé
                - generic [ref=f5e246]:
                  - heading "Chez Fatou 0fc61b" [level=2] [ref=f5e247]
                  - paragraph [ref=f5e248]: Restaurant · Dakar
                  - paragraph [ref=f5e249]:
                    - generic [ref=f5e253]: Rue 6, Médina
                - generic [ref=f5e254]:
                  - generic [ref=f5e255]:
                    - term [ref=f5e262]: tables
                    - definition [ref=f5e263]: "0"
                  - generic [ref=f5e264]:
                    - term [ref=f5e270]: réservations aujourd’hui
                    - definition [ref=f5e271]: "0"
                  - generic [ref=f5e272]:
                    - term [ref=f5e279]: à accepter
                    - definition [ref=f5e280]: "0"
                - generic [ref=f5e281]:
                  - link "Planning du jour" [ref=f5e282] [cursor=pointer]:
                    - /url: /partner/tables/a03c30e3-4a7d-407e-a511-d0b1356fd286
                  - link "Modifier" [ref=f5e287] [cursor=pointer]:
                    - /url: /partner/tables/edition/a03c30e3-4a7d-407e-a511-d0b1356fd286
            - article [ref=f5e293]:
              - generic [ref=f5e294]: Aucune photo
              - generic [ref=f5e302]:
                - generic [ref=f5e303]: Validé
                - generic [ref=f5e306]:
                  - heading "Le Fromager f61120" [level=2] [ref=f5e307]
                  - paragraph [ref=f5e308]: Restaurant · Dakar
                  - paragraph [ref=f5e309]:
                    - generic [ref=f5e313]: Avenue Blaise Diagne, Dakar
                - generic [ref=f5e314]:
                  - generic [ref=f5e315]:
                    - term [ref=f5e322]: tables
                    - definition [ref=f5e323]: "0"
                  - generic [ref=f5e324]:
                    - term [ref=f5e330]: réservations aujourd’hui
                    - definition [ref=f5e331]: "0"
                  - generic [ref=f5e332]:
                    - term [ref=f5e339]: à accepter
                    - definition [ref=f5e340]: "0"
                - generic [ref=f5e341]:
                  - link "Planning du jour" [ref=f5e342] [cursor=pointer]:
                    - /url: /partner/tables/8d0b959d-17f4-4d13-8784-78ec76833ef0
                  - link "Modifier" [ref=f5e347] [cursor=pointer]:
                    - /url: /partner/tables/edition/8d0b959d-17f4-4d13-8784-78ec76833ef0
            - article [ref=f5e353]:
              - generic [ref=f5e354]: Aucune photo
              - generic [ref=f5e362]:
                - generic [ref=f5e363]: Validé
                - generic [ref=f5e366]:
                  - heading "Le Baobab f61120" [level=2] [ref=f5e367]
                  - paragraph [ref=f5e368]: Restaurant · Dakar
                  - paragraph [ref=f5e369]:
                    - generic [ref=f5e373]: Rue 10, Médina
                - generic [ref=f5e374]:
                  - generic [ref=f5e375]:
                    - term [ref=f5e382]: tables
                    - definition [ref=f5e383]: "0"
                  - generic [ref=f5e384]:
                    - term [ref=f5e390]: réservations aujourd’hui
                    - definition [ref=f5e391]: "0"
                  - generic [ref=f5e392]:
                    - term [ref=f5e399]: à accepter
                    - definition [ref=f5e400]: "0"
                - generic [ref=f5e401]:
                  - link "Planning du jour" [ref=f5e402] [cursor=pointer]:
                    - /url: /partner/tables/cd12577b-a856-4726-bec5-73b223d82156
                  - link "Modifier" [ref=f5e407] [cursor=pointer]:
                    - /url: /partner/tables/edition/cd12577b-a856-4726-bec5-73b223d82156
            - article [ref=f5e413]:
              - generic [ref=f5e415]:
                - generic [ref=f5e416]:
                  - generic [ref=f5e417]: Validé
                  - generic [ref=f5e419]: 1 demande à accepter
                - generic [ref=f5e427]:
                  - heading "Le Petit Jardin" [level=2] [ref=f5e428]
                  - paragraph [ref=f5e429]: Restaurant · Dakar
                  - paragraph [ref=f5e430]:
                    - generic [ref=f5e434]: Rue 10, Sicap Liberté 2
                - generic [ref=f5e435]:
                  - generic [ref=f5e436]:
                    - term [ref=f5e443]: tables
                    - definition [ref=f5e444]: "4"
                  - generic [ref=f5e445]:
                    - term [ref=f5e451]: réservation aujourd’hui
                    - definition [ref=f5e452]: "1"
                  - generic [ref=f5e453]:
                    - term [ref=f5e460]: à accepter
                    - definition [ref=f5e461]: "1"
                - generic [ref=f5e462]:
                  - link "Planning du jour" [ref=f5e463] [cursor=pointer]:
                    - /url: /partner/tables/050c0bda-d867-4080-9c6e-97e5af78e024
                  - link "Modifier" [ref=f5e468] [cursor=pointer]:
                    - /url: /partner/tables/edition/050c0bda-d867-4080-9c6e-97e5af78e024
            - article [ref=f5e474]:
              - generic [ref=f5e476]:
                - generic [ref=f5e477]: Refusé
                - generic [ref=f5e480]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=f5e481]
                  - paragraph [ref=f5e482]: Espace · Dakar
                  - paragraph [ref=f5e483]:
                    - generic [ref=f5e487]: Route des Almadies
                - status [ref=f5e488]:
                  - generic [ref=f5e493]:
                    - paragraph [ref=f5e494]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=f5e495]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=f5e497]:
                  - generic [ref=f5e498]:
                    - term [ref=f5e505]: tables
                    - definition [ref=f5e506]: "2"
                  - generic [ref=f5e507]:
                    - term [ref=f5e513]: réservations aujourd’hui
                    - definition [ref=f5e514]: "0"
                  - generic [ref=f5e515]:
                    - term [ref=f5e522]: à accepter
                    - definition [ref=f5e523]: "0"
                - generic [ref=f5e524]:
                  - link "Planning du jour" [ref=f5e525] [cursor=pointer]:
                    - /url: /partner/tables/cf1d47f3-146a-490a-bf54-9e380742120f
                  - link "Corriger et renvoyer" [ref=f5e530] [cursor=pointer]:
                    - /url: /partner/tables/edition/cf1d47f3-146a-490a-bf54-9e380742120f
            - article [ref=f5e536]:
              - generic [ref=f5e538]:
                - generic [ref=f5e539]: En attente de validation
                - generic [ref=f5e542]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=f5e543]
                  - paragraph [ref=f5e544]: Bar · Dakar
                  - paragraph [ref=f5e545]:
                    - generic [ref=f5e549]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=f5e550]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=f5e551]:
                  - generic [ref=f5e552]:
                    - term [ref=f5e559]: tables
                    - definition [ref=f5e560]: "3"
                  - generic [ref=f5e561]:
                    - term [ref=f5e567]: réservations aujourd’hui
                    - definition [ref=f5e568]: "0"
                  - generic [ref=f5e569]:
                    - term [ref=f5e576]: à accepter
                    - definition [ref=f5e577]: "0"
                - generic [ref=f5e578]:
                  - link "Planning du jour" [ref=f5e579] [cursor=pointer]:
                    - /url: /partner/tables/9c6cbb58-370f-434f-98c4-d0df510f993c
                  - link "Modifier" [ref=f5e584] [cursor=pointer]:
                    - /url: /partner/tables/edition/9c6cbb58-370f-434f-98c4-d0df510f993c
            - article [ref=f5e590]:
              - generic [ref=f5e592]:
                - generic [ref=f5e593]: Validé
                - generic [ref=f5e596]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=f5e597]
                  - paragraph [ref=f5e598]: Restaurant · Dakar
                  - paragraph [ref=f5e599]:
                    - generic [ref=f5e603]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=f5e604]:
                  - generic [ref=f5e605]:
                    - term [ref=f5e612]: tables
                    - definition [ref=f5e613]: "8"
                  - generic [ref=f5e614]:
                    - term [ref=f5e620]: réservations aujourd’hui
                    - definition [ref=f5e621]: "0"
                  - generic [ref=f5e622]:
                    - term [ref=f5e629]: à accepter
                    - definition [ref=f5e630]: "0"
                - generic [ref=f5e631]:
                  - link "Planning du jour" [ref=f5e632] [cursor=pointer]:
                    - /url: /partner/tables/3260dea1-78be-4355-b6a2-52d84129ee58
                  - link "Modifier" [ref=f5e637] [cursor=pointer]:
                    - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58
  - alert [ref=f5e643]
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