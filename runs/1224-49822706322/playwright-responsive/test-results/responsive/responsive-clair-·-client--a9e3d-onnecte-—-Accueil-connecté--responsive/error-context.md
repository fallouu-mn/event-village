# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> accueil-connecte — Accueil (connecté)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de accueil-connecte (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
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
          - button "Notifications, 13 non lues" [ref=f5e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e41]: "13"
          - button "Mon compte" [ref=f5e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e44]: FM
    - main [ref=f5e46]:
      - generic [ref=f5e47]:
        - heading "Accueil" [level=1] [ref=f5e48]
        - generic [ref=f5e49]:
          - region [ref=f5e50]:
            - generic [ref=f5e51]:
              - heading "Trouvez votre prochaine sortie." [level=2] [ref=f5e52]
              - link "Explorer les sorties" [ref=f5e53] [cursor=pointer]:
                - /url: /explore
              - link "Mettez votre événement à la une" [ref=f5e56] [cursor=pointer]:
                - /url: /partner/register
          - region [ref=f5e57]:
            - heading "Catégories" [level=2] [ref=f5e58]
            - list [ref=f5e59]:
              - listitem [ref=f5e60]:
                - link "Musique 21 événements" [ref=f5e61] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - generic [ref=f5e73]:
                    - generic [ref=f5e74]: Musique
                    - generic [ref=f5e75]: 21 événements
              - listitem [ref=f5e76]:
                - link "Festivals 3 événements" [ref=f5e77] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - generic [ref=f5e85]:
                    - generic [ref=f5e86]: Festivals
                    - generic [ref=f5e87]: 3 événements
              - listitem [ref=f5e88]:
                - link "Gastronomie 1 événement" [ref=f5e89] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - generic [ref=f5e99]:
                    - generic [ref=f5e100]: Gastronomie
                    - generic [ref=f5e101]: 1 événement
              - listitem [ref=f5e102]:
                - link "Réceptions 2 événements" [ref=f5e103] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - generic [ref=f5e119]:
                    - generic [ref=f5e120]: Réceptions
                    - generic [ref=f5e121]: 2 événements
          - generic [ref=f5e122]:
            - link "Explorer sur la carte" [ref=f5e123] [cursor=pointer]:
              - /url: /explore?vue=carte
              - generic [aria-hidden] [ref=f5e129]: 5 000 F
              - generic [aria-hidden] [ref=f5e130]: Gratuit
              - generic [aria-hidden] [ref=f5e131]: 3 000 F
            - link "Toutes les sorties Tout explorer" [ref=f5e135] [cursor=pointer]:
              - /url: /explore
              - generic [ref=f5e136]: Toutes les sorties
              - generic [ref=f5e137]: Tout explorer
          - region [ref=f5e140]:
            - generic [ref=f5e141]:
              - heading "Cette semaine" [level=2] [ref=f5e142]
              - link "Voir tout dans Explorer" [ref=f5e143] [cursor=pointer]:
                - /url: /explore?quand=semaine
            - list [ref=f5e144]:
              - listitem [ref=f5e145]:
                - article [ref=f5e146]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours ea6ef567 Dès 5 000 F CFA" [ref=f5e147] [cursor=pointer]:
                    - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                    - generic [ref=f5e148]:
                      - generic [ref=f5e149]: Aujourd’hui
                      - generic [aria-hidden] [ref=f5e151]: Réserver
                    - generic [ref=f5e152]: mer. 16 déc. · 14:28
                    - generic [ref=f5e153]: Soirée en cours ea6ef567
                    - generic [ref=f5e154]: Dès 5 000 F CFA
              - listitem [ref=f5e155]:
                - article [ref=f5e156]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours b8751ee6 Dès 5 000 F CFA" [ref=f5e157] [cursor=pointer]:
                    - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                    - generic [ref=f5e158]:
                      - generic [ref=f5e159]: Aujourd’hui
                      - generic [aria-hidden] [ref=f5e161]: Réserver
                    - generic [ref=f5e162]: mer. 16 déc. · 14:28
                    - generic [ref=f5e163]: Soirée en cours b8751ee6
                    - generic [ref=f5e164]: Dès 5 000 F CFA
              - listitem [ref=f5e165]:
                - article [ref=f5e166]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours 7093cd43 Dès 5 000 F CFA" [ref=f5e167] [cursor=pointer]:
                    - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                    - generic [ref=f5e168]:
                      - generic [ref=f5e169]: Aujourd’hui
                      - generic [aria-hidden] [ref=f5e171]: Réserver
                    - generic [ref=f5e172]: mer. 16 déc. · 14:28
                    - generic [ref=f5e173]: Soirée en cours 7093cd43
                    - generic [ref=f5e174]: Dès 5 000 F CFA
              - listitem [ref=f5e175]:
                - article [ref=f5e176]:
                  - link "Aujourd’hui mer. 16 déc. · 15:30 Nuit du Sabar — édition d’automne Dès 5 000 F CFA" [ref=f5e177] [cursor=pointer]:
                    - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                    - generic [ref=f5e178]:
                      - generic [ref=f5e180]: Aujourd’hui
                      - generic [aria-hidden] [ref=f5e182]: Réserver
                    - generic [ref=f5e183]: mer. 16 déc. · 15:30
                    - generic [ref=f5e184]: Nuit du Sabar — édition d’automne
                    - generic [ref=f5e185]: Dès 5 000 F CFA
              - listitem [ref=f5e186]:
                - article [ref=f5e187]:
                  - link "Aujourd’hui mer. 16 déc. · 15:51 Nuit des tables 2bd082 Dès 5 000 F CFA" [ref=f5e188] [cursor=pointer]:
                    - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                    - generic [ref=f5e189]:
                      - generic [ref=f5e190]: Aujourd’hui
                      - generic [aria-hidden] [ref=f5e192]: Réserver
                    - generic [ref=f5e193]: mer. 16 déc. · 15:51
                    - generic [ref=f5e194]: Nuit des tables 2bd082
                    - generic [ref=f5e195]: Dès 5 000 F CFA
              - listitem [ref=f5e196]:
                - article [ref=f5e197]:
                  - link "Demain jeu. 17 déc. · 10:45 Concert des Lumières de Gorée Dès 6 000 F CFA" [ref=f5e198] [cursor=pointer]:
                    - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                    - generic [ref=f5e199]:
                      - generic [ref=f5e201]: Demain
                      - generic [aria-hidden] [ref=f5e203]: Réserver
                    - generic [ref=f5e204]: jeu. 17 déc. · 10:45
                    - generic [ref=f5e205]: Concert des Lumières de Gorée
                    - generic [ref=f5e206]: Dès 6 000 F CFA
          - generic [ref=f5e207]:
            - region [ref=f5e208]:
              - generic [ref=f5e213]:
                - heading "Vous organisez un événement ?" [level=2] [ref=f5e214]
                - text: Vendez vos billets, encaissez par Wave ou Orange Money
              - link "Commencer" [ref=f5e215] [cursor=pointer]:
                - /url: /partner/register
            - region [ref=f5e216]:
              - generic [ref=f5e222]:
                - heading "Parrainez vos amis" [level=2] [ref=f5e223]
                - generic [ref=f5e224]: Gagnez sur leurs achats
              - link "Partager" [ref=f5e225] [cursor=pointer]:
                - /url: /wallet
  - contentinfo [ref=f5e227]:
    - heading "Pied de page" [level=2] [ref=f5e228]
    - generic [ref=f5e229]:
      - generic [ref=f5e230]:
        - paragraph [ref=f5e231]: Event Village
        - paragraph [ref=f5e232]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e233]:
        - paragraph [ref=f5e234]: Sortir
        - list [ref=f5e235]:
          - listitem [ref=f5e236]:
            - link "Explorer" [ref=f5e237] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e238]:
            - link "Ce week-end" [ref=f5e239] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e240]:
            - link "Gratuits" [ref=f5e241] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e242]:
        - paragraph [ref=f5e243]: Réserver
        - list [ref=f5e244]:
          - listitem [ref=f5e245]:
            - link "Salles de fête" [ref=f5e246] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e247]:
            - link "Restaurants et tables" [ref=f5e248] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e249]:
        - paragraph [ref=f5e250]: Professionnels
        - list [ref=f5e251]:
          - listitem [ref=f5e252]:
            - link "Vendre mes billets" [ref=f5e253] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e254]:
            - link "Proposer ma salle" [ref=f5e255] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e256]:
        - paragraph [ref=f5e257]: Aide
        - list [ref=f5e258]:
          - listitem [ref=f5e259]:
            - link "Aide et contact" [ref=f5e260] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e262]:
            - link "Conditions" [ref=f5e263] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e264]:
            - link "Confidentialité" [ref=f5e265] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e266]:
            - link "Mentions légales" [ref=f5e267] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e268]:
      - generic [ref=f5e269]: © Event Village 2026
  - alert [ref=f5e270]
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
      |                                                                                        ^ Error: contrôles responsive de accueil-connecte (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```