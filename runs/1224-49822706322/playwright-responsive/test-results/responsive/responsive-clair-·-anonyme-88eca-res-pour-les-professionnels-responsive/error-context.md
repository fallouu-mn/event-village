# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> offres — Offres pour les professionnels
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de offres (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "1024 px : 1 cible(s) < 44 px : button « Mon compte » 38×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications" [ref=f5e37] [cursor=pointer]
          - button "Mon compte" [ref=f5e42] [cursor=pointer]
    - main [ref=f5e48]:
      - generic [ref=f5e50]:
        - generic [ref=f5e51]:
          - paragraph [ref=f5e52]: Pour les organisateurs, salles et restaurants
          - heading "Une offre simple, à la mesure de votre activité" [level=1] [ref=f5e53]
          - paragraph [ref=f5e54]: Commencez gratuitement, puis choisissez l’offre qui vous convient. Les prix sont en francs CFA, sans frais cachés.
        - region [ref=f5e55]:
          - heading "Les offres" [level=2] [ref=f5e56]
          - group "Durée affichée" [ref=f5e58]:
            - button "Au mois" [pressed] [ref=f5e59] [cursor=pointer]
            - button "Au trimestre" [ref=f5e60] [cursor=pointer]
          - list [ref=f5e61]:
            - listitem [ref=f5e62]:
              - article [ref=f5e63]:
                - heading "Starter" [level=3] [ref=f5e65]
                - paragraph [ref=f5e66]: Pour lancer votre activité et vendre vos premiers billets.
                - generic [ref=f5e67]:
                  - paragraph [ref=f5e68]:
                    - generic [ref=f5e69]: 2 500 F CFA
                    - generic [ref=f5e70]: par mois
                  - paragraph [ref=f5e71]: Sans engagement
                - list "Ce que comprend l’offre Starter" [ref=f5e72]:
                  - listitem [ref=f5e73]:
                    - generic [ref=f5e77]: Événements en ligne sans limite
                  - listitem [ref=f5e78]:
                    - generic [ref=f5e82]: Produits en vente sans limite
                  - listitem [ref=f5e83]:
                    - generic [ref=f5e87]: Votre page professionnelle
                  - listitem [ref=f5e88]:
                    - generic [ref=f5e92]: Statistiques de vos ventes
                - link "Commencer l’essai gratuit" [ref=f5e94] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f5e96]:
              - article [ref=f5e97]:
                - generic [ref=f5e98]:
                  - heading "Business" [level=3] [ref=f5e99]
                  - generic [ref=f5e100]: Conseillée
                - paragraph [ref=f5e105]: Pour les organisateurs et établissements réguliers.
                - generic [ref=f5e106]:
                  - paragraph [ref=f5e107]:
                    - generic [ref=f5e108]: 5 000 F CFA
                    - generic [ref=f5e109]: par mois
                  - paragraph [ref=f5e110]: Sans engagement
                - list "Ce que comprend l’offre Business" [ref=f5e111]:
                  - listitem [ref=f5e112]:
                    - generic [ref=f5e116]: Événements en ligne sans limite
                  - listitem [ref=f5e117]:
                    - generic [ref=f5e121]: Produits en vente sans limite
                  - listitem [ref=f5e122]:
                    - generic [ref=f5e126]: Tout ce que propose Starter
                  - listitem [ref=f5e127]:
                    - generic [ref=f5e131]: Statistiques détaillées par jour
                - link "Commencer l’essai gratuit" [ref=f5e133] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f5e135]:
              - article [ref=f5e136]:
                - heading "Premium" [level=3] [ref=f5e138]
                - paragraph [ref=f5e139]: Pour les grandes structures et les salles très actives.
                - generic [ref=f5e140]:
                  - paragraph [ref=f5e141]:
                    - generic [ref=f5e142]: 10 000 F CFA
                    - generic [ref=f5e143]: par mois
                  - paragraph [ref=f5e144]: Sans engagement
                - list "Ce que comprend l’offre Premium" [ref=f5e145]:
                  - listitem [ref=f5e146]:
                    - generic [ref=f5e150]: Événements en ligne sans limite
                  - listitem [ref=f5e151]:
                    - generic [ref=f5e155]: Produits en vente sans limite
                  - listitem [ref=f5e156]:
                    - generic [ref=f5e160]: Tout ce que propose Business
                  - listitem [ref=f5e161]:
                    - generic [ref=f5e165]: Événements et offres en ligne sans limite
                  - listitem [ref=f5e166]:
                    - generic [ref=f5e170]: Produits au catalogue sans limite
                  - listitem [ref=f5e171]:
                    - generic [ref=f5e175]: Accompagnement prioritaire
                - link "Commencer l’essai gratuit" [ref=f5e177] [cursor=pointer]:
                  - /url: /partner/register
        - region [ref=f5e179]:
          - heading "Bon à savoir" [level=2] [ref=f5e180]
          - list [ref=f5e181]:
            - listitem [ref=f5e182]:
              - generic [ref=f5e187]:
                - heading "Essai gratuit" [level=3] [ref=f5e188]
                - paragraph [ref=f5e189]: Votre essai commence dès la validation de votre compte. Aucun paiement demandé avant sa fin.
            - listitem [ref=f5e190]:
              - generic [ref=f5e197]:
                - heading "Sans engagement" [level=3] [ref=f5e198]
                - paragraph [ref=f5e199]: Payez au mois ou au trimestre avec Wave ou Orange Money, et changez d’offre quand vous voulez.
            - listitem [ref=f5e200]:
              - generic [ref=f5e205]:
                - heading "Vos ventes protégées" [level=3] [ref=f5e206]
                - paragraph [ref=f5e207]: À la fin d’une offre, vos billets vendus, réservations et retraits restent honorés.
        - region [ref=f5e208]:
          - heading "Prêt à vous lancer ?" [level=2] [ref=f5e209]
          - paragraph [ref=f5e210]: "Créez votre compte professionnel : votre essai gratuit démarre dès sa validation."
          - generic [ref=f5e211]:
            - link "Créer mon compte professionnel" [ref=f5e212] [cursor=pointer]:
              - /url: /partner/register
            - link "Je suis déjà partenaire" [ref=f5e214] [cursor=pointer]:
              - /url: /partner/subscription
  - contentinfo [ref=f5e217]:
    - heading "Pied de page" [level=2] [ref=f5e218]
    - generic [ref=f5e219]:
      - generic [ref=f5e220]:
        - paragraph [ref=f5e221]: Event Village
        - paragraph [ref=f5e222]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e223]:
        - paragraph [ref=f5e224]: Sortir
        - list [ref=f5e225]:
          - listitem [ref=f5e226]:
            - link "Explorer" [ref=f5e227] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e228]:
            - link "Ce week-end" [ref=f5e229] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e230]:
            - link "Gratuits" [ref=f5e231] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e232]:
        - paragraph [ref=f5e233]: Réserver
        - list [ref=f5e234]:
          - listitem [ref=f5e235]:
            - link "Salles de fête" [ref=f5e236] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e237]:
            - link "Restaurants et tables" [ref=f5e238] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e239]:
        - paragraph [ref=f5e240]: Professionnels
        - list [ref=f5e241]:
          - listitem [ref=f5e242]:
            - link "Vendre mes billets" [ref=f5e243] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e244]:
            - link "Proposer ma salle" [ref=f5e245] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e246]:
        - paragraph [ref=f5e247]: Aide
        - list [ref=f5e248]:
          - listitem [ref=f5e249]:
            - link "Aide et contact" [ref=f5e250] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e252]:
            - link "Conditions" [ref=f5e253] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e254]:
            - link "Confidentialité" [ref=f5e255] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e256]:
            - link "Mentions légales" [ref=f5e257] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e258]:
      - generic [ref=f5e259]: © Event Village 2026
  - alert [ref=f5e260]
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
      |                                                                                        ^ Error: contrôles responsive de offres (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```