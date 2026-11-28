# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> tables-recherche — Tables — recherche des établissements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de tables-recherche (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur tables-recherche à 768 px : exception sur /tables : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - navigation "Rubriques" [ref=f2e13]:
          - link "Accueil" [ref=f2e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f2e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f2e16] [cursor=pointer]:
            - /url: /tickets
          - link "Commandes" [ref=f2e17] [cursor=pointer]:
            - /url: /orders
          - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e20] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e25]:
        - button "Notifications, 13 non lues" [ref=f2e27] [cursor=pointer]:
          - generic [ref=f2e31]: "13"
        - button "Fatou Mbaye" [ref=f2e33] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e34]: FM
    - main [ref=f2e38]:
      - generic [ref=f2e40]:
        - generic [ref=f2e42]:
          - generic [ref=f2e43]:
            - heading "Réserver une table" [level=1] [ref=f2e44]
            - paragraph [ref=f2e45]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
          - link "Mes réservations" [ref=f2e47] [cursor=pointer]:
            - /url: /tables/reservations
        - generic [ref=f2e53]:
          - search "Rechercher une table" [ref=f2e54]:
            - generic [ref=f2e55]:
              - generic [ref=f2e56]:
                - generic [ref=f2e57]: Jour
                - textbox "Jour" [ref=f2e59]: 2026-11-28
              - generic [ref=f2e60]:
                - generic [ref=f2e61]: Heure
                - combobox "Heure" [ref=f2e64] [cursor=pointer]:
                  - option "Toute la journée" [selected]
                  - option "0 h"
                  - option "0 h 15"
                  - option "0 h 30"
                  - option "0 h 45"
                  - option "1 h"
                  - option "1 h 15"
                  - option "1 h 30"
                  - option "1 h 45"
                  - option "2 h"
                  - option "2 h 15"
                  - option "2 h 30"
                  - option "2 h 45"
                  - option "3 h"
                  - option "3 h 15"
                  - option "3 h 30"
                  - option "3 h 45"
                  - option "4 h"
                  - option "4 h 15"
                  - option "4 h 30"
                  - option "4 h 45"
                  - option "5 h"
                  - option "5 h 15"
                  - option "5 h 30"
                  - option "5 h 45"
                  - option "6 h"
                  - option "6 h 15"
                  - option "6 h 30"
                  - option "6 h 45"
                  - option "7 h"
                  - option "7 h 15"
                  - option "7 h 30"
                  - option "7 h 45"
                  - option "8 h"
                  - option "8 h 15"
                  - option "8 h 30"
                  - option "8 h 45"
                  - option "9 h"
                  - option "9 h 15"
                  - option "9 h 30"
                  - option "9 h 45"
                  - option "10 h"
                  - option "10 h 15"
                  - option "10 h 30"
                  - option "10 h 45"
                  - option "11 h"
                  - option "11 h 15"
                  - option "11 h 30"
                  - option "11 h 45"
                  - option "12 h"
                  - option "12 h 15"
                  - option "12 h 30"
                  - option "12 h 45"
                  - option "13 h"
                  - option "13 h 15"
                  - option "13 h 30"
                  - option "13 h 45"
                  - option "14 h"
                  - option "14 h 15"
                  - option "14 h 30"
                  - option "14 h 45"
                  - option "15 h"
                  - option "15 h 15"
                  - option "15 h 30"
                  - option "15 h 45"
                  - option "16 h"
                  - option "16 h 15"
                  - option "16 h 30"
                  - option "16 h 45"
                  - option "17 h"
                  - option "17 h 15"
                  - option "17 h 30"
                  - option "17 h 45"
                  - option "18 h"
                  - option "18 h 15"
                  - option "18 h 30"
                  - option "18 h 45"
                  - option "19 h"
                  - option "19 h 15"
                  - option "19 h 30"
                  - option "19 h 45"
                  - option "20 h"
                  - option "20 h 15"
                  - option "20 h 30"
                  - option "20 h 45"
                  - option "21 h"
                  - option "21 h 15"
                  - option "21 h 30"
                  - option "21 h 45"
                  - option "22 h"
                  - option "22 h 15"
                  - option "22 h 30"
                  - option "22 h 45"
                  - option "23 h"
                  - option "23 h 15"
                  - option "23 h 30"
                  - option "23 h 45"
              - generic [ref=f2e65]:
                - generic [ref=f2e66]: Personnes
                - spinbutton "Personnes" [ref=f2e68]
              - generic [ref=f2e69]:
                - generic [ref=f2e70]: Ville
                - combobox "Ville" [ref=f2e73] [cursor=pointer]:
                  - option "Toutes les villes" [selected]
                  - option "Dakar"
              - generic [ref=f2e74]:
                - generic [ref=f2e75]:
                  - generic [ref=f2e76]:
                    - generic [ref=f2e77]: Nom ou quartier
                    - searchbox "Nom ou quartier" [ref=f2e79]
                  - group "Genre" [ref=f2e80]:
                    - generic [ref=f2e82]:
                      - button "Tous" [pressed] [ref=f2e83] [cursor=pointer]:
                        - generic [aria-hidden] [ref=f2e84]: ✓
                        - text: Tous
                      - button "Restaurant" [ref=f2e85] [cursor=pointer]
                      - button "Bar" [ref=f2e86] [cursor=pointer]
                      - button "Espace" [ref=f2e87] [cursor=pointer]
                - generic [ref=f2e89]:
                  - generic [ref=f2e90]:
                    - generic [ref=f2e91] [cursor=pointer]: Seulement les tables libres
                    - paragraph [ref=f2e92]: Cache les établissements complets à ce moment-là.
                  - generic [ref=f2e93]:
                    - generic [aria-hidden] [ref=f2e94]: Désactivé
                    - switch "Seulement les tables libres" [ref=f2e95] [cursor=pointer]
              - button "Rechercher" [ref=f2e99] [cursor=pointer]
          - generic [ref=f2e105]:
            - status [ref=f2e106]
            - region [ref=f2e107]:
              - heading "3 établissements" [level=2] [ref=f2e108]
              - list [ref=f2e109]:
                - listitem [ref=f2e110]:
                  - article [ref=f2e111]:
                    - generic [ref=f2e112]: Restaurant
                    - generic [ref=f2e116]:
                      - generic [ref=f2e117]:
                        - heading [level=3] [ref=f2e118]:
                          - link "Chez Fatou 88e396" [ref=f2e119] [cursor=pointer]:
                            - /url: /tables/e6d99da9-4bbd-4e2f-ba38-0cb87ff8a495?date=2026-11-28&guests=2
                        - paragraph [ref=f2e120]:
                          - generic [ref=f2e124]: Dakar · Route de la Corniche Ouest
                      - list "Conditions" [ref=f2e125]:
                        - listitem [ref=f2e126]: Gratuit
                        - listitem [ref=f2e130]: Confirmation immédiate
                      - generic [ref=f2e133]:
                        - paragraph [ref=f2e134]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=f2e135]:
                          - listitem [ref=f2e136]:
                            - link "Réserver à 22 h" [ref=f2e137] [cursor=pointer]:
                              - /url: /tables/e6d99da9-4bbd-4e2f-ba38-0cb87ff8a495?date=2026-11-28&time=22%3A00&guests=2
                              - text: 22 h
                - listitem [ref=f2e138]:
                  - article [ref=f2e139]:
                    - generic [ref=f2e140]: Restaurant
                    - generic [ref=f2e144]:
                      - generic [ref=f2e145]:
                        - heading [level=3] [ref=f2e146]:
                          - link "Le Petit Jardin" [ref=f2e147] [cursor=pointer]:
                            - /url: /tables/81b6794a-194e-41ed-ae36-e72023a33cc6?date=2026-11-28&guests=2
                        - paragraph [ref=f2e148]:
                          - generic [ref=f2e152]: Dakar · Rue 10, Sicap Liberté 2
                      - list "Conditions" [ref=f2e153]:
                        - listitem [ref=f2e154]: Gratuit
                        - listitem [ref=f2e158]: Sur acceptation
                      - generic [ref=f2e162]:
                        - paragraph [ref=f2e163]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=f2e164]:
                          - listitem [ref=f2e165]:
                            - link "Réserver à 22 h" [ref=f2e166] [cursor=pointer]:
                              - /url: /tables/81b6794a-194e-41ed-ae36-e72023a33cc6?date=2026-11-28&time=22%3A00&guests=2
                              - text: 22 h
                - listitem [ref=f2e167]:
                  - article [ref=f2e168]:
                    - generic [ref=f2e169]:
                      - generic [ref=f2e170]: Restaurant
                      - generic [ref=f2e173]: 2 photos
                    - generic [ref=f2e182]:
                      - generic [ref=f2e183]:
                        - heading [level=3] [ref=f2e184]:
                          - link "La Terrasse du Plateau" [ref=f2e185] [cursor=pointer]:
                            - /url: /tables/a9eee432-4905-4537-aed7-c49f8d16ef5d?date=2026-11-28&guests=2
                        - paragraph [ref=f2e186]:
                          - generic [ref=f2e190]: Dakar · 8, rue Carnot, Dakar-Plateau
                      - list "Conditions" [ref=f2e191]:
                        - listitem [ref=f2e192]:
                          - generic [ref=f2e196]: Acompte 5 000 F CFA par personne
                        - listitem [ref=f2e197]: Confirmation immédiate
                      - generic [ref=f2e200]:
                        - paragraph [ref=f2e201]: Aujourd’hui, 2 personnes
                        - paragraph [ref=f2e202]: Aucun créneau ce jour-là. Voyez les autres jours sur la fiche.
  - alert [ref=f2e203]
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
      |                                                                                        ^ Error: contrôles responsive de tables-recherche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```