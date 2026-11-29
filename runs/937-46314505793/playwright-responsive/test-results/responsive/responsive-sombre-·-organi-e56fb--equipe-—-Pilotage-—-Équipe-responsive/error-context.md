# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-pilotage-equipe — Pilotage — Équipe
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-equipe (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-pilotage-equipe à 1440 px : exception sur /partner/events/e3d813ae-d23e-44dc-abf5-f70ba465e520?tab=equipe : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: MN
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Mariama Ndiaye
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e91] [cursor=pointer]
    - generic [ref=f2e99]:
      - banner [ref=f2e100]:
        - link "Rechercher un événement…" [ref=f2e102] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e107]:
          - button "Notifications, 37 non lues" [ref=f2e109] [cursor=pointer]:
            - generic [ref=f2e113]: "37"
          - button "Mariama Ndiaye" [ref=f2e115] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e116]: MN
      - main [ref=f2e118]:
        - generic [ref=f2e120]:
          - generic [ref=f2e121]:
            - link "Mes événements" [ref=f2e123] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e128]:
              - generic [ref=f2e129]:
                - generic [ref=f2e130]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e131]': Publié
                  - status [ref=f2e134]: En direct
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e136]
                - paragraph [ref=f2e137]:
                  - generic [ref=f2e138]:
                    - generic [ref=f2e139]: dim. 29 nov. 2026 à 22:45
                    - generic [ref=f2e142]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f2e147]:
                - link "Modifier" [ref=f2e148] [cursor=pointer]:
                  - /url: /partner/events/e3d813ae-d23e-44dc-abf5-f70ba465e520/edit
                - button "Annuler l’événement" [ref=f2e154] [cursor=pointer]
          - generic [ref=f2e160]:
            - tablist "Rubriques du pilotage" [ref=f2e163]:
              - tab "Aperçu" [ref=f2e164] [cursor=pointer]
              - tab "Infos" [ref=f2e166] [cursor=pointer]
              - tab "Ventes" [ref=f2e168] [cursor=pointer]
              - tab "Invitations" [ref=f2e170] [cursor=pointer]
              - tab "Entrées" [ref=f2e172] [cursor=pointer]
              - tab "Équipe" [selected] [ref=f2e174] [cursor=pointer]
              - tab "Caisse" [ref=f2e176] [cursor=pointer]
              - tab "Clôture" [ref=f2e178] [cursor=pointer]
            - tabpanel "Équipe" [ref=f2e180]:
              - region [ref=f2e182]:
                - generic [ref=f2e183]:
                  - generic [ref=f2e184]:
                    - heading "Équipe de cet événement" [level=2] [ref=f2e185]
                    - paragraph [ref=f2e186]: 3 contrôleurs · 3 prêts · 0 en attente
                    - status [ref=f2e187]: Mis à jour à 22:18
                  - button "Inviter un contrôleur" [ref=f2e190] [cursor=pointer]
                - group [ref=f2e196]:
                  - generic "Portes et couleurs" [ref=f2e197] [cursor=pointer]
                  - list "Portes et couleurs des événements" [ref=f2e198]:
                    - listitem [ref=f2e199]:
                      - generic [ref=f2e200]:
                        - paragraph [ref=f2e201]: Nuit du Sabar — édition d’automne · 29 nov. 2026 à 22:45
                        - link "Modifier les portes et les couleurs" [ref=f2e202] [cursor=pointer]:
                          - /url: /partner/events/e3d813ae-d23e-44dc-abf5-f70ba465e520/edit?etape=controle
                      - paragraph [ref=f2e204]: "Pas de zones : chaque contrôleur laisse entrer toutes les catégories."
                - generic [ref=f2e205]:
                  - generic [ref=f2e206]:
                    - paragraph [ref=f2e207]: Vous (organisatrice) — toutes les portes
                    - paragraph [ref=f2e208]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
                  - link "Scanner les billets" [ref=f2e209] [cursor=pointer]:
                    - /url: /partner/scan
                - region "Contrôleurs de l’équipe" [ref=f2e212]:
                  - table [ref=f2e213]:
                    - caption [ref=f2e214]: Contrôleurs de l’équipe
                    - rowgroup [ref=f2e215]:
                      - row [ref=f2e216]:
                        - columnheader "Contrôleur" [ref=f2e217]
                        - columnheader "État" [ref=f2e218]
                        - columnheader "Porte et espèces" [ref=f2e219]
                    - rowgroup [ref=f2e220]:
                      - row [ref=f2e221]:
                        - cell [ref=f2e222]:
                          - generic [ref=f2e223]:
                            - generic [ref=f2e224]:
                              - paragraph [ref=f2e225]: Ibrahima Gueye
                              - paragraph [ref=f2e226]: 70 000 01 06
                            - generic [ref=f2e227]:
                              - link "Appeler Ibrahima Gueye" [ref=f2e228] [cursor=pointer]:
                                - /url: tel:+221700000106
                                - generic [ref=f2e231]: Appeler
                              - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=f2e232] [cursor=pointer]:
                                - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2029%20nov.%202026%20%C3%A0%2022%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f2e235]: WhatsApp
                        - cell "Prêt Actif depuis le 29 nov. 2026 Retirer de l’équipe" [ref=f2e236]:
                          - generic [ref=f2e237]:
                            - generic [ref=f2e238]: Prêt
                            - paragraph [ref=f2e240]: Actif depuis le 29 nov. 2026
                            - button "Retirer de l’équipe" [ref=f2e242] [cursor=pointer]
                        - cell [ref=f2e244]:
                          - list "Événements de Ibrahima Gueye" [ref=f2e246]:
                            - listitem [ref=f2e247]:
                              - paragraph [ref=f2e248]: "Point d’entrée : Entrée principale"
                              - paragraph [ref=f2e249]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f2e250]:
                                - generic [ref=f2e251]: Espèces autorisées
                                - generic [ref=f2e253]:
                                  - button "Caisse ouverte" [ref=f2e254] [cursor=pointer]
                                  - button "32 entrées · dernier scan à 21:51" [ref=f2e255] [cursor=pointer]
                              - generic [ref=f2e256]:
                                - button "Modifier" [ref=f2e257] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f2e259] [cursor=pointer]
                      - row [ref=f2e261]:
                        - cell [ref=f2e262]:
                          - generic [ref=f2e263]:
                            - generic [ref=f2e264]:
                              - paragraph [ref=f2e265]: Lamine Cissé
                              - paragraph [ref=f2e266]: 70 000 01 08
                            - generic [ref=f2e267]:
                              - link "Appeler Lamine Cissé" [ref=f2e268] [cursor=pointer]:
                                - /url: tel:+221700000108
                                - generic [ref=f2e271]: Appeler
                              - link "Écrire à Lamine Cissé sur WhatsApp" [ref=f2e272] [cursor=pointer]:
                                - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2029%20nov.%202026%20%C3%A0%2022%3A45%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f2e275]: WhatsApp
                        - cell "Prêt Actif depuis le 29 nov. 2026 Retirer de l’équipe" [ref=f2e276]:
                          - generic [ref=f2e277]:
                            - generic [ref=f2e278]: Prêt
                            - paragraph [ref=f2e280]: Actif depuis le 29 nov. 2026
                            - button "Retirer de l’équipe" [ref=f2e282] [cursor=pointer]
                        - cell [ref=f2e284]:
                          - list "Événements de Lamine Cissé" [ref=f2e286]:
                            - listitem [ref=f2e287]:
                              - paragraph [ref=f2e288]: "Point d’entrée : Entrée principale"
                              - paragraph [ref=f2e289]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f2e290]:
                                - generic [ref=f2e291]: Espèces autorisées
                                - button "21 entrées · dernier scan à 21:47" [ref=f2e294] [cursor=pointer]
                              - generic [ref=f2e295]:
                                - button "Modifier" [ref=f2e296] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f2e298] [cursor=pointer]
                      - row [ref=f2e300]:
                        - cell [ref=f2e301]:
                          - generic [ref=f2e302]:
                            - generic [ref=f2e303]:
                              - paragraph [ref=f2e304]: Seynabou Ba
                              - paragraph [ref=f2e305]: 70 000 01 07
                            - generic [ref=f2e306]:
                              - link "Appeler Seynabou Ba" [ref=f2e307] [cursor=pointer]:
                                - /url: tel:+221700000107
                                - generic [ref=f2e310]: Appeler
                              - link "Écrire à Seynabou Ba sur WhatsApp" [ref=f2e311] [cursor=pointer]:
                                - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2029%20nov.%202026%20%C3%A0%2022%3A45%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f2e314]: WhatsApp
                        - cell "Prêt Actif depuis le 29 nov. 2026 Retirer de l’équipe" [ref=f2e315]:
                          - generic [ref=f2e316]:
                            - generic [ref=f2e317]: Prêt
                            - paragraph [ref=f2e319]: Actif depuis le 29 nov. 2026
                            - button "Retirer de l’équipe" [ref=f2e321] [cursor=pointer]
                        - cell [ref=f2e323]:
                          - list "Événements de Seynabou Ba" [ref=f2e325]:
                            - listitem [ref=f2e326]:
                              - paragraph [ref=f2e327]: "Point d’entrée : Entrée VIP"
                              - paragraph [ref=f2e328]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f2e329]:
                                - generic [ref=f2e330]: Espèces autorisées
                                - button "10 entrées · dernier scan à 21:43" [ref=f2e333] [cursor=pointer]
                              - generic [ref=f2e334]:
                                - button "Modifier" [ref=f2e335] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f2e337] [cursor=pointer]
  - alert [ref=f2e339]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-equipe (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```