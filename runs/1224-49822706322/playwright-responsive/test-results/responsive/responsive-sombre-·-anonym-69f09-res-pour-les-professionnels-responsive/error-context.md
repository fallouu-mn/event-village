# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> offres — Offres pour les professionnels
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de offres (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - generic [ref=f2e6]:
          - link "Event Village, accueil" [ref=f2e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f2e9]: Event Village
          - navigation "Rubriques" [ref=f2e14]:
            - link "Accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f2e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f2e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e24]: "Rechercher :"
          - generic [ref=f2e25]: Artiste, lieu, salle…
        - generic [ref=f2e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e28] [cursor=pointer]':
            - generic [ref=f2e29]: "Mode d'affichage :"
            - generic [ref=f2e30]: passer en mode clair
          - button "Notifications" [ref=f2e37] [cursor=pointer]
          - button "Mon compte" [ref=f2e42] [cursor=pointer]
    - main [ref=f2e48]:
      - generic [ref=f2e50]:
        - generic [ref=f2e51]:
          - paragraph [ref=f2e52]: Pour les organisateurs, salles et restaurants
          - heading "Une offre simple, à la mesure de votre activité" [level=1] [ref=f2e53]
          - paragraph [ref=f2e54]: Commencez gratuitement, puis choisissez l’offre qui vous convient. Les prix sont en francs CFA, sans frais cachés.
        - region [ref=f2e55]:
          - heading "Les offres" [level=2] [ref=f2e56]
          - group "Durée affichée" [ref=f2e58]:
            - button "Au mois" [pressed] [ref=f2e59] [cursor=pointer]
            - button "Au trimestre" [ref=f2e60] [cursor=pointer]
          - list [ref=f2e61]:
            - listitem [ref=f2e62]:
              - article [ref=f2e63]:
                - heading "Starter" [level=3] [ref=f2e65]
                - paragraph [ref=f2e66]: Pour lancer votre activité et vendre vos premiers billets.
                - generic [ref=f2e67]:
                  - paragraph [ref=f2e68]:
                    - generic [ref=f2e69]: 2 500 F CFA
                    - generic [ref=f2e70]: par mois
                  - paragraph [ref=f2e71]: Sans engagement
                - list "Ce que comprend l’offre Starter" [ref=f2e72]:
                  - listitem [ref=f2e73]:
                    - generic [ref=f2e77]: Événements en ligne sans limite
                  - listitem [ref=f2e78]:
                    - generic [ref=f2e82]: Produits en vente sans limite
                  - listitem [ref=f2e83]:
                    - generic [ref=f2e87]: Votre page professionnelle
                  - listitem [ref=f2e88]:
                    - generic [ref=f2e92]: Statistiques de vos ventes
                - link "Commencer l’essai gratuit" [ref=f2e94] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f2e96]:
              - article [ref=f2e97]:
                - generic [ref=f2e98]:
                  - heading "Business" [level=3] [ref=f2e99]
                  - generic [ref=f2e100]: Conseillée
                - paragraph [ref=f2e105]: Pour les organisateurs et établissements réguliers.
                - generic [ref=f2e106]:
                  - paragraph [ref=f2e107]:
                    - generic [ref=f2e108]: 5 000 F CFA
                    - generic [ref=f2e109]: par mois
                  - paragraph [ref=f2e110]: Sans engagement
                - list "Ce que comprend l’offre Business" [ref=f2e111]:
                  - listitem [ref=f2e112]:
                    - generic [ref=f2e116]: Événements en ligne sans limite
                  - listitem [ref=f2e117]:
                    - generic [ref=f2e121]: Produits en vente sans limite
                  - listitem [ref=f2e122]:
                    - generic [ref=f2e126]: Tout ce que propose Starter
                  - listitem [ref=f2e127]:
                    - generic [ref=f2e131]: Statistiques détaillées par jour
                - link "Commencer l’essai gratuit" [ref=f2e133] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f2e135]:
              - article [ref=f2e136]:
                - heading "Premium" [level=3] [ref=f2e138]
                - paragraph [ref=f2e139]: Pour les grandes structures et les salles très actives.
                - generic [ref=f2e140]:
                  - paragraph [ref=f2e141]:
                    - generic [ref=f2e142]: 10 000 F CFA
                    - generic [ref=f2e143]: par mois
                  - paragraph [ref=f2e144]: Sans engagement
                - list "Ce que comprend l’offre Premium" [ref=f2e145]:
                  - listitem [ref=f2e146]:
                    - generic [ref=f2e150]: Événements en ligne sans limite
                  - listitem [ref=f2e151]:
                    - generic [ref=f2e155]: Produits en vente sans limite
                  - listitem [ref=f2e156]:
                    - generic [ref=f2e160]: Tout ce que propose Business
                  - listitem [ref=f2e161]:
                    - generic [ref=f2e165]: Événements et offres en ligne sans limite
                  - listitem [ref=f2e166]:
                    - generic [ref=f2e170]: Produits au catalogue sans limite
                  - listitem [ref=f2e171]:
                    - generic [ref=f2e175]: Accompagnement prioritaire
                - link "Commencer l’essai gratuit" [ref=f2e177] [cursor=pointer]:
                  - /url: /partner/register
        - region [ref=f2e179]:
          - heading "Bon à savoir" [level=2] [ref=f2e180]
          - list [ref=f2e181]:
            - listitem [ref=f2e182]:
              - generic [ref=f2e187]:
                - heading "Essai gratuit" [level=3] [ref=f2e188]
                - paragraph [ref=f2e189]: Votre essai commence dès la validation de votre compte. Aucun paiement demandé avant sa fin.
            - listitem [ref=f2e190]:
              - generic [ref=f2e197]:
                - heading "Sans engagement" [level=3] [ref=f2e198]
                - paragraph [ref=f2e199]: Payez au mois ou au trimestre avec Wave ou Orange Money, et changez d’offre quand vous voulez.
            - listitem [ref=f2e200]:
              - generic [ref=f2e205]:
                - heading "Vos ventes protégées" [level=3] [ref=f2e206]
                - paragraph [ref=f2e207]: À la fin d’une offre, vos billets vendus, réservations et retraits restent honorés.
        - region [ref=f2e208]:
          - heading "Prêt à vous lancer ?" [level=2] [ref=f2e209]
          - paragraph [ref=f2e210]: "Créez votre compte professionnel : votre essai gratuit démarre dès sa validation."
          - generic [ref=f2e211]:
            - link "Créer mon compte professionnel" [ref=f2e212] [cursor=pointer]:
              - /url: /partner/register
            - link "Je suis déjà partenaire" [ref=f2e214] [cursor=pointer]:
              - /url: /partner/subscription
  - contentinfo [ref=f2e217]:
    - heading "Pied de page" [level=2] [ref=f2e218]
    - generic [ref=f2e219]:
      - generic [ref=f2e220]:
        - paragraph [ref=f2e221]: Event Village
        - paragraph [ref=f2e222]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e223]:
        - paragraph [ref=f2e224]: Sortir
        - list [ref=f2e225]:
          - listitem [ref=f2e226]:
            - link "Explorer" [ref=f2e227] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e228]:
            - link "Ce week-end" [ref=f2e229] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e230]:
            - link "Gratuits" [ref=f2e231] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e232]:
        - paragraph [ref=f2e233]: Réserver
        - list [ref=f2e234]:
          - listitem [ref=f2e235]:
            - link "Salles de fête" [ref=f2e236] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e237]:
            - link "Restaurants et tables" [ref=f2e238] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e239]:
        - paragraph [ref=f2e240]: Professionnels
        - list [ref=f2e241]:
          - listitem [ref=f2e242]:
            - link "Vendre mes billets" [ref=f2e243] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e244]:
            - link "Proposer ma salle" [ref=f2e245] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e246]:
        - paragraph [ref=f2e247]: Aide
        - list [ref=f2e248]:
          - listitem [ref=f2e249]:
            - link "Aide et contact" [ref=f2e250] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e252]:
            - link "Conditions" [ref=f2e253] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e254]:
            - link "Confidentialité" [ref=f2e255] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e256]:
            - link "Mentions légales" [ref=f2e257] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e258]:
      - generic [ref=f2e259]: © Event Village 2026
  - alert [ref=f2e260]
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
      |                                                                                        ^ Error: contrôles responsive de offres (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```