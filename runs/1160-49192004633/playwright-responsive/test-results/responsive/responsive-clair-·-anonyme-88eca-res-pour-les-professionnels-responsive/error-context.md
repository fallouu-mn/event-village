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
+ Received  + 3

- Array []
+ Array [
+   "320 px : texte hors de l’écran : small.max-w-full.whitespace-nowrap « Portefeuille » de 255 à 322 px (fenêtre 320 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e24]:
        - button "Notifications" [ref=f5e26] [cursor=pointer]
        - button "Mon compte" [ref=f5e31] [cursor=pointer]
    - main [ref=f5e39]:
      - generic [ref=f5e41]:
        - generic [ref=f5e42]:
          - paragraph [ref=f5e43]: Pour les organisateurs, salles et restaurants
          - heading "Une offre simple, à la mesure de votre activité" [level=1] [ref=f5e44]
          - paragraph [ref=f5e45]: Commencez gratuitement, puis choisissez l’offre qui vous convient. Les prix sont en francs CFA, sans frais cachés.
        - region [ref=f5e46]:
          - heading "Les offres" [level=2] [ref=f5e47]
          - group "Durée affichée" [ref=f5e49]:
            - button "Au mois" [pressed] [ref=f5e50] [cursor=pointer]
            - button "Au trimestre" [ref=f5e51] [cursor=pointer]
          - list [ref=f5e52]:
            - listitem [ref=f5e53]:
              - article [ref=f5e54]:
                - heading "Starter" [level=3] [ref=f5e56]
                - paragraph [ref=f5e57]: Pour lancer votre activité et vendre vos premiers billets.
                - generic [ref=f5e58]:
                  - paragraph [ref=f5e59]:
                    - generic [ref=f5e60]: 2 500 F CFA
                    - generic [ref=f5e61]: par mois
                  - paragraph [ref=f5e62]: Sans engagement
                - list "Ce que comprend l’offre Starter" [ref=f5e63]:
                  - listitem [ref=f5e64]:
                    - generic [ref=f5e68]: Événements en ligne sans limite
                  - listitem [ref=f5e69]:
                    - generic [ref=f5e73]: Produits en vente sans limite
                  - listitem [ref=f5e74]:
                    - generic [ref=f5e78]: Votre page professionnelle
                  - listitem [ref=f5e79]:
                    - generic [ref=f5e83]: Statistiques de vos ventes
                - link "Commencer l’essai gratuit" [ref=f5e85] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f5e87]:
              - article [ref=f5e88]:
                - generic [ref=f5e89]:
                  - heading "Business" [level=3] [ref=f5e90]
                  - generic [ref=f5e91]: Conseillée
                - paragraph [ref=f5e96]: Pour les organisateurs et établissements réguliers.
                - generic [ref=f5e97]:
                  - paragraph [ref=f5e98]:
                    - generic [ref=f5e99]: 5 000 F CFA
                    - generic [ref=f5e100]: par mois
                  - paragraph [ref=f5e101]: Sans engagement
                - list "Ce que comprend l’offre Business" [ref=f5e102]:
                  - listitem [ref=f5e103]:
                    - generic [ref=f5e107]: Événements en ligne sans limite
                  - listitem [ref=f5e108]:
                    - generic [ref=f5e112]: Produits en vente sans limite
                  - listitem [ref=f5e113]:
                    - generic [ref=f5e117]: Tout ce que propose Starter
                  - listitem [ref=f5e118]:
                    - generic [ref=f5e122]: Statistiques détaillées par jour
                - link "Commencer l’essai gratuit" [ref=f5e124] [cursor=pointer]:
                  - /url: /partner/register
            - listitem [ref=f5e126]:
              - article [ref=f5e127]:
                - heading "Premium" [level=3] [ref=f5e129]
                - paragraph [ref=f5e130]: Pour les grandes structures et les salles très actives.
                - generic [ref=f5e131]:
                  - paragraph [ref=f5e132]:
                    - generic [ref=f5e133]: 10 000 F CFA
                    - generic [ref=f5e134]: par mois
                  - paragraph [ref=f5e135]: Sans engagement
                - list "Ce que comprend l’offre Premium" [ref=f5e136]:
                  - listitem [ref=f5e137]:
                    - generic [ref=f5e141]: Événements en ligne sans limite
                  - listitem [ref=f5e142]:
                    - generic [ref=f5e146]: Produits en vente sans limite
                  - listitem [ref=f5e147]:
                    - generic [ref=f5e151]: Tout ce que propose Business
                  - listitem [ref=f5e152]:
                    - generic [ref=f5e156]: Événements et offres en ligne sans limite
                  - listitem [ref=f5e157]:
                    - generic [ref=f5e161]: Produits au catalogue sans limite
                  - listitem [ref=f5e162]:
                    - generic [ref=f5e166]: Accompagnement prioritaire
                - link "Commencer l’essai gratuit" [ref=f5e168] [cursor=pointer]:
                  - /url: /partner/register
        - region [ref=f5e170]:
          - heading "Bon à savoir" [level=2] [ref=f5e171]
          - list [ref=f5e172]:
            - listitem [ref=f5e173]:
              - generic [ref=f5e178]:
                - heading "Essai gratuit" [level=3] [ref=f5e179]
                - paragraph [ref=f5e180]: Votre essai commence dès la validation de votre compte. Aucun paiement demandé avant sa fin.
            - listitem [ref=f5e181]:
              - generic [ref=f5e188]:
                - heading "Sans engagement" [level=3] [ref=f5e189]
                - paragraph [ref=f5e190]: Payez au mois ou au trimestre avec Wave ou Orange Money, et changez d’offre quand vous voulez.
            - listitem [ref=f5e191]:
              - generic [ref=f5e196]:
                - heading "Vos ventes protégées" [level=3] [ref=f5e197]
                - paragraph [ref=f5e198]: À la fin d’une offre, vos billets vendus, réservations et retraits restent honorés.
        - region [ref=f5e199]:
          - heading "Prêt à vous lancer ?" [level=2] [ref=f5e200]
          - paragraph [ref=f5e201]: "Créez votre compte professionnel : votre essai gratuit démarre dès sa validation."
          - generic [ref=f5e202]:
            - link "Créer mon compte professionnel" [ref=f5e203] [cursor=pointer]:
              - /url: /partner/register
            - link "Je suis déjà partenaire" [ref=f5e205] [cursor=pointer]:
              - /url: /partner/subscription
  - contentinfo [ref=f5e208]:
    - heading "Pied de page" [level=2] [ref=f5e209]
    - generic [ref=f5e210]:
      - generic [ref=f5e211]:
        - paragraph [ref=f5e212]: Event Village
        - paragraph [ref=f5e213]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e214]:
        - paragraph [ref=f5e215]: Sortir
        - list [ref=f5e216]:
          - listitem [ref=f5e217]:
            - link "Explorer les événements" [ref=f5e218] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e219]:
            - link "Aujourd’hui" [ref=f5e220] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e221]:
            - link "Ce week-end" [ref=f5e222] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e223]:
            - link "Événements gratuits" [ref=f5e224] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e225]:
        - paragraph [ref=f5e226]: Services
        - list [ref=f5e227]:
          - listitem [ref=f5e228]:
            - link "Billetterie" [ref=f5e229] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e230]:
            - link "Salles de fête" [ref=f5e231] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e232]:
            - link "Restaurants et tables" [ref=f5e233] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e234]:
        - paragraph [ref=f5e235]: Mon compte
        - list [ref=f5e236]:
          - listitem [ref=f5e237]:
            - link "Mes billets" [ref=f5e238] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e239]:
            - link "Mes commandes" [ref=f5e240] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e241]:
            - link "Notifications" [ref=f5e242] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e243]:
            - link "Mon profil" [ref=f5e244] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e245]:
        - paragraph [ref=f5e246]: Professionnels
        - list [ref=f5e247]:
          - listitem [ref=f5e248]:
            - link "Vendre mes billets" [ref=f5e249] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e250]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e251] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e252]:
        - paragraph [ref=f5e253]: Event Village
        - list [ref=f5e254]:
          - listitem [ref=f5e255]:
            - link "Aide et contact" [ref=f5e256] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e257]:
            - link "Conditions générales" [ref=f5e258] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e259]:
            - link "Confidentialité" [ref=f5e260] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e261]:
            - link "Mentions légales" [ref=f5e262] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e263]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e264]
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