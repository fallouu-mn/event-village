# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-tableau-de-bord — Tableau de bord
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-tableau-de-bord (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-tableau-de-bord à 1440 px : exception sur /admin/dashboard : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 65 non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e178]:
            - generic [ref=f5e179]:
              - heading "Tableau de bord" [level=1] [ref=f5e180]
              - paragraph [ref=f5e181]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f5e182]:
              - status [ref=f5e183]: Mis à jour à 01:07
              - button "Actualiser" [ref=f5e185] [cursor=pointer]
          - region [ref=f5e193]:
            - heading "À faire aujourd’hui" [level=2] [ref=f5e194]
            - list [ref=f5e195]:
              - listitem [ref=f5e196]:
                - paragraph [ref=f5e202]: "Argent qui attend : 2 versements à reprendre, aucune créance"
                - paragraph [ref=f5e203]: 25 200 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir l’argent qui attend" [ref=f5e204] [cursor=pointer]:
                  - /url: "#argent-qui-attend"
              - listitem [ref=f5e209]:
                - paragraph [ref=f5e216]: 4 événements à valider
                - paragraph [ref=f5e217]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f5e218] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f5e223]:
                - paragraph [ref=f5e230]: 2 événements suspendus à décider
                - paragraph [ref=f5e231]: "2 à venir : réactivez-les ou annulez-les."
                - link "Voir les événements suspendus" [ref=f5e232] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f5e237]:
                - paragraph [ref=f5e243]: 1 écart de caisse à valider
                - paragraph [ref=f5e244]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f5e245] [cursor=pointer]:
                  - /url: /partner/events/7d80fb6f-d380-4061-b8e7-a6c953a1c866?tab=caisse
              - listitem [ref=f5e250]:
                - paragraph [ref=f5e255]: 1 envoi en échec aujourd’hui
                - paragraph [ref=f5e256]: SMS, emails ou notifications qui ne sont pas partis.
                - link "Voir les envois en échec" [ref=f5e257] [cursor=pointer]:
                  - /url: /admin/notifications?status=FAILED
            - list "À jour" [ref=f5e262]:
              - listitem [ref=f5e263]: "Candidatures de partenaires : aucune"
              - listitem [ref=f5e267]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=f5e272]:
            - heading "Argent qui attend" [level=2] [ref=f5e273]
            - list [ref=f5e274]:
              - listitem [ref=f5e275]:
                - paragraph [ref=f5e281]: 2 versements à reprendre
                - paragraph [ref=f5e282]: 25 200 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=f5e283] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f5e288]:
                - paragraph [ref=f5e297]: 10 remboursements à verser
                - paragraph [ref=f5e298]: 117 600 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=f5e299] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
            - list "À jour" [ref=f5e304]:
              - listitem [ref=f5e305]: "Créances : aucune"
          - region [ref=f5e309]:
            - heading "Indicateurs" [level=2] [ref=f5e310]
            - generic [ref=f5e311]:
              - generic [ref=f5e312]:
                - paragraph [ref=f5e314]: Gagné par Event Village
                - paragraph [ref=f5e318]: 108 430,64 F CFA
                - paragraph [ref=f5e319]: Ce mois-ci, du 1er au 30 novembre 2026. Détail sur la page Finance.
              - generic [ref=f5e320]:
                - paragraph [ref=f5e322]: Encaissé ce mois-ci
                - paragraph [ref=f5e327]: 3 766 950 F CFA
                - paragraph [ref=f5e328]: Paiements en ligne, frais de service compris.
              - generic [ref=f5e329]:
                - paragraph [ref=f5e331]: Partenaires validés
                - paragraph [ref=f5e337]: "6"
                - paragraph [ref=f5e338]: sur 6 inscrits
              - generic [ref=f5e339]:
                - paragraph [ref=f5e341]: Utilisateurs inscrits
                - paragraph [ref=f5e348]: "74"
                - paragraph [ref=f5e349]: 0 ambassadeur(s) actif(s)
          - region [ref=f5e350]:
            - generic [ref=f5e351]:
              - heading "Candidatures des partenaires" [level=2] [ref=f5e352]
              - paragraph [ref=f5e353]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=f5e355]:
              - tab "En attente , 0" [selected] [ref=f5e356] [cursor=pointer]:
                - generic [ref=f5e357]: En attente
                - generic [ref=f5e358]:
                  - generic [ref=f5e359]: ","
                  - text: "0"
              - tab "Validés , 6" [ref=f5e360] [cursor=pointer]:
                - generic [ref=f5e361]: Validés
                - generic [ref=f5e362]:
                  - generic [ref=f5e363]: ","
                  - text: "6"
              - tab "Refusés , 0" [ref=f5e364] [cursor=pointer]:
                - generic [ref=f5e365]: Refusés
                - generic [ref=f5e366]:
                  - generic [ref=f5e367]: ","
                  - text: "0"
              - tab "Tous , 6" [ref=f5e368] [cursor=pointer]:
                - generic [ref=f5e369]: Tous
                - generic [ref=f5e370]:
                  - generic [ref=f5e371]: ","
                  - text: "6"
            - tabpanel "En attente , 0" [ref=f5e372]:
              - generic [ref=f5e373]:
                - heading "Aucune candidature en attente" [level=3] [ref=f5e379]
                - paragraph [ref=f5e380]: Les nouvelles inscriptions « Devenir partenaire » apparaissent ici en direct, avec leurs pièces justificatives.
          - region [ref=f5e381]:
            - heading "Raccourcis" [level=2] [ref=f5e382]
            - generic [ref=f5e383]:
              - link "Parrainage et ambassadeurs" [ref=f5e384] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f5e390] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f5e395] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f5e402]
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
      |                                                                                        ^ Error: contrôles responsive de adm-tableau-de-bord (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```