# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-abonnement — Abonnement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-abonnement (clair)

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
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - link "Rechercher un événement…" [ref=f5e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e123]:
          - button "Notifications, 37 non lues" [ref=f5e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e129]: "37"
          - button "Mariama Ndiaye" [ref=f5e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e132]: MN
      - main [ref=f5e134]:
        - generic [ref=f5e136]:
          - generic [ref=f5e138]:
            - generic [ref=f5e139]:
              - heading "Mon abonnement" [level=1] [ref=f5e140]
              - paragraph [ref=f5e141]: Votre offre, sa date de fin, vos paiements et vos reçus.
            - button "Actualiser" [ref=f5e143] [cursor=pointer]
          - region [ref=f5e151]:
            - generic [ref=f5e152]:
              - generic [ref=f5e153]:
                - heading "Essai gratuit" [level=2] [ref=f5e154]
                - generic [ref=f5e155]: Essai gratuit
              - generic [ref=f5e157]: 60 jours restants
            - paragraph [ref=f5e159]:
              - text: Votre essai gratuit court jusqu’au
              - strong [ref=f5e160]:
                - time [ref=f5e161]: ven. 12 févr. 2027
              - text: .
            - generic [ref=f5e162]:
              - progressbar "Part de l’essai gratuit écoulée" [ref=f5e163]
              - paragraph [ref=f5e165]: 60 % de l’essai écoulé · 150 jours en tout
            - link "Choisir mon offre" [ref=f5e167] [cursor=pointer]:
              - /url: "#offres"
          - region [ref=f5e169]:
            - generic [ref=f5e170]:
              - heading "Nos offres" [level=2] [ref=f5e171]
              - group "Durée affichée" [ref=f5e172]:
                - button "Au mois" [pressed] [ref=f5e173] [cursor=pointer]
                - button "Au trimestre" [ref=f5e174] [cursor=pointer]
            - list [ref=f5e175]:
              - listitem [ref=f5e176]:
                - article [ref=f5e177]:
                  - heading "Starter" [level=3] [ref=f5e179]
                  - paragraph [ref=f5e180]: Pour lancer votre activité et vendre vos premiers billets.
                  - generic [ref=f5e181]:
                    - paragraph [ref=f5e182]:
                      - generic [ref=f5e183]: 2 500 F CFA
                      - generic [ref=f5e184]: par mois
                    - paragraph [ref=f5e185]: Sans engagement
                  - list "Ce que comprend l’offre Starter" [ref=f5e186]:
                    - listitem [ref=f5e187]:
                      - generic [ref=f5e191]: Événements en ligne sans limite
                    - listitem [ref=f5e192]:
                      - generic [ref=f5e196]: Produits en vente sans limite
                    - listitem [ref=f5e197]:
                      - generic [ref=f5e201]: Votre page professionnelle
                    - listitem [ref=f5e202]:
                      - generic [ref=f5e206]: Statistiques de vos ventes
                  - generic [ref=f5e207]:
                    - 'button "Choisir : 2 500 F CFA" [ref=f5e208] [cursor=pointer]'
                    - paragraph [ref=f5e210]:
                      - text: Commence le
                      - time [ref=f5e211]: ven. 12 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=f5e212]:
                - article [ref=f5e213]:
                  - generic [ref=f5e214]:
                    - heading "Business" [level=3] [ref=f5e215]
                    - generic [ref=f5e216]: Conseillée
                  - paragraph [ref=f5e221]: Pour les organisateurs et établissements réguliers.
                  - generic [ref=f5e222]:
                    - paragraph [ref=f5e223]:
                      - generic [ref=f5e224]: 5 000 F CFA
                      - generic [ref=f5e225]: par mois
                    - paragraph [ref=f5e226]: Sans engagement
                  - list "Ce que comprend l’offre Business" [ref=f5e227]:
                    - listitem [ref=f5e228]:
                      - generic [ref=f5e232]: Événements en ligne sans limite
                    - listitem [ref=f5e233]:
                      - generic [ref=f5e237]: Produits en vente sans limite
                    - listitem [ref=f5e238]:
                      - generic [ref=f5e242]: Tout ce que propose Starter
                    - listitem [ref=f5e243]:
                      - generic [ref=f5e247]: Statistiques détaillées par jour
                  - generic [ref=f5e248]:
                    - 'button "Choisir : 5 000 F CFA" [ref=f5e249] [cursor=pointer]'
                    - paragraph [ref=f5e251]:
                      - text: Commence le
                      - time [ref=f5e252]: ven. 12 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=f5e253]:
                - article [ref=f5e254]:
                  - heading "Premium" [level=3] [ref=f5e256]
                  - paragraph [ref=f5e257]: Pour les grandes structures et les salles très actives.
                  - generic [ref=f5e258]:
                    - paragraph [ref=f5e259]:
                      - generic [ref=f5e260]: 10 000 F CFA
                      - generic [ref=f5e261]: par mois
                    - paragraph [ref=f5e262]: Sans engagement
                  - list "Ce que comprend l’offre Premium" [ref=f5e263]:
                    - listitem [ref=f5e264]:
                      - generic [ref=f5e268]: Événements en ligne sans limite
                    - listitem [ref=f5e269]:
                      - generic [ref=f5e273]: Produits en vente sans limite
                    - listitem [ref=f5e274]:
                      - generic [ref=f5e278]: Tout ce que propose Business
                    - listitem [ref=f5e279]:
                      - generic [ref=f5e283]: Événements et offres en ligne sans limite
                    - listitem [ref=f5e284]:
                      - generic [ref=f5e288]: Produits au catalogue sans limite
                    - listitem [ref=f5e289]:
                      - generic [ref=f5e293]: Accompagnement prioritaire
                  - generic [ref=f5e294]:
                    - 'button "Choisir : 10 000 F CFA" [ref=f5e295] [cursor=pointer]'
                    - paragraph [ref=f5e297]:
                      - text: Commence le
                      - time [ref=f5e298]: ven. 12 févr. 2027
                      - text: ", à la suite de votre période actuelle."
            - paragraph [ref=f5e299]: "Sans renouvellement automatique : l’offre dure la période payée. Pour continuer, renouvelez avant la fin ; pour arrêter, ne renouvelez pas — aucun prélèvement automatique n’aura lieu."
            - paragraph [ref=f5e300]: Une offre inférieure prend effet à la fin de votre période en cours. Un paiement ne se rembourse pas, sauf s’il est fait en double.
          - region [ref=f5e301]:
            - heading "Paiements et reçus" [level=2] [ref=f5e302]
            - paragraph [ref=f5e303]: Aucun paiement pour le moment.
            - link "Une question ? Écrire au support" [ref=f5e304] [cursor=pointer]:
              - /url: mailto:support@e2e.eventvillage.local?subject=Mon%20abonnement%20Event%20Village
  - alert [ref=f5e310]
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
      |                                                                                        ^ Error: contrôles responsive de org-abonnement (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```