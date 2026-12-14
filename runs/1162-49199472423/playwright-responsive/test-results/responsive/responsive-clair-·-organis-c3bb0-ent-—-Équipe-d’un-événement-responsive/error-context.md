# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-equipe-evenement — Équipe d’un événement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-equipe-evenement (clair)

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
          - generic [ref=f5e137]:
            - link "Mes événements" [ref=f5e139] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f5e144]:
              - generic [ref=f5e145]:
                - generic [ref=f5e146]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e147]': Publié
                  - status [ref=f5e150]: Mis à jour à 02:52
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f5e152]
                - paragraph [ref=f5e153]:
                  - generic [ref=f5e154]:
                    - generic [ref=f5e155]: lun. 14 déc. 2026 à 03:30
                    - generic [ref=f5e158]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f5e163]:
                - link "Mettre en avant" [ref=f5e164] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/6ea02c56-67e3-4ffd-a121-67baf4491b34
                - link "Modifier" [ref=f5e170] [cursor=pointer]:
                  - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34/edit
                - button "Annuler l’événement" [ref=f5e176] [cursor=pointer]
          - generic [ref=f5e182]:
            - tablist "Rubriques du pilotage" [ref=f5e185]:
              - tab "Aperçu" [ref=f5e186] [cursor=pointer]
              - tab "Infos" [ref=f5e188] [cursor=pointer]
              - tab "Ventes" [ref=f5e190] [cursor=pointer]
              - tab "Invitations" [ref=f5e192] [cursor=pointer]
              - tab "Entrées" [ref=f5e194] [cursor=pointer]
              - tab "Équipe" [selected] [ref=f5e196] [cursor=pointer]
              - tab "Caisse" [ref=f5e198] [cursor=pointer]
              - tab "Clôture" [ref=f5e200] [cursor=pointer]
            - tabpanel "Équipe" [ref=f5e202]:
              - region [ref=f5e204]:
                - generic [ref=f5e205]:
                  - generic [ref=f5e206]:
                    - heading "Équipe de cet événement" [level=2] [ref=f5e207]
                    - paragraph [ref=f5e208]: 3 contrôleurs · 3 prêts · 0 en attente
                    - status [ref=f5e209]: Mis à jour à 02:52
                  - button "Inviter un contrôleur" [ref=f5e212] [cursor=pointer]
                - group [ref=f5e218]:
                  - generic "Portes et couleurs" [ref=f5e219] [cursor=pointer]
                  - list "Portes et couleurs des événements" [ref=f5e220]:
                    - listitem [ref=f5e221]:
                      - generic [ref=f5e222]:
                        - paragraph [ref=f5e223]: Nuit du Sabar — édition d’automne · 14 déc. 2026 à 03:30
                        - link "Modifier les portes et les couleurs" [ref=f5e224] [cursor=pointer]:
                          - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34/edit?etape=controle
                      - paragraph [ref=f5e226]: "Pas de zones : chaque contrôleur laisse entrer toutes les catégories."
                - generic [ref=f5e227]:
                  - generic [ref=f5e228]:
                    - paragraph [ref=f5e229]: Vous (organisatrice) — toutes les portes
                    - paragraph [ref=f5e230]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
                  - link "Scanner les billets" [ref=f5e231] [cursor=pointer]:
                    - /url: /partner/scan
                - region "Contrôleurs de l’équipe" [ref=f5e234]:
                  - table [ref=f5e235]:
                    - caption [ref=f5e236]: Contrôleurs de l’équipe
                    - rowgroup [ref=f5e237]:
                      - row [ref=f5e238]:
                        - columnheader "Contrôleur" [ref=f5e239]
                        - columnheader "État" [ref=f5e240]
                        - columnheader "Porte et espèces" [ref=f5e241]
                    - rowgroup [ref=f5e242]:
                      - row [ref=f5e243]:
                        - cell [ref=f5e244]:
                          - generic [ref=f5e245]:
                            - generic [ref=f5e246]:
                              - paragraph [ref=f5e247]: Ibrahima Gueye
                              - paragraph [ref=f5e248]: 70 000 01 06
                            - generic [ref=f5e249]:
                              - link "Appeler Ibrahima Gueye" [ref=f5e250] [cursor=pointer]:
                                - /url: tel:+221700000106
                                - generic [ref=f5e253]: Appeler
                              - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=f5e254] [cursor=pointer]:
                                - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f5e257]: WhatsApp
                        - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e258]:
                          - generic [ref=f5e259]:
                            - generic [ref=f5e260]: Prêt
                            - paragraph [ref=f5e262]: Actif depuis le 14 déc. 2026
                            - button "Retirer de l’équipe" [ref=f5e264] [cursor=pointer]
                        - cell [ref=f5e266]:
                          - list "Événements de Ibrahima Gueye" [ref=f5e268]:
                            - listitem [ref=f5e269]:
                              - paragraph [ref=f5e270]: "Point d’entrée : Entrée principale"
                              - paragraph [ref=f5e271]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f5e272]:
                                - generic [ref=f5e273]: Espèces autorisées
                                - generic [ref=f5e275]:
                                  - button "Caisse ouverte" [ref=f5e276] [cursor=pointer]
                                  - button "32 entrées · dernier scan à 02:35" [ref=f5e277] [cursor=pointer]
                              - generic [ref=f5e278]:
                                - button "Modifier" [ref=f5e279] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f5e281] [cursor=pointer]
                      - row [ref=f5e283]:
                        - cell [ref=f5e284]:
                          - generic [ref=f5e285]:
                            - generic [ref=f5e286]:
                              - paragraph [ref=f5e287]: Lamine Cissé
                              - paragraph [ref=f5e288]: 70 000 01 08
                            - generic [ref=f5e289]:
                              - link "Appeler Lamine Cissé" [ref=f5e290] [cursor=pointer]:
                                - /url: tel:+221700000108
                                - generic [ref=f5e293]: Appeler
                              - link "Écrire à Lamine Cissé sur WhatsApp" [ref=f5e294] [cursor=pointer]:
                                - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f5e297]: WhatsApp
                        - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e298]:
                          - generic [ref=f5e299]:
                            - generic [ref=f5e300]: Prêt
                            - paragraph [ref=f5e302]: Actif depuis le 14 déc. 2026
                            - button "Retirer de l’équipe" [ref=f5e304] [cursor=pointer]
                        - cell [ref=f5e306]:
                          - list "Événements de Lamine Cissé" [ref=f5e308]:
                            - listitem [ref=f5e309]:
                              - paragraph [ref=f5e310]: "Point d’entrée : Entrée principale"
                              - paragraph [ref=f5e311]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f5e312]:
                                - generic [ref=f5e313]: Espèces autorisées
                                - button "21 entrées · dernier scan à 02:31" [ref=f5e316] [cursor=pointer]
                              - generic [ref=f5e317]:
                                - button "Modifier" [ref=f5e318] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f5e320] [cursor=pointer]
                      - row [ref=f5e322]:
                        - cell [ref=f5e323]:
                          - generic [ref=f5e324]:
                            - generic [ref=f5e325]:
                              - paragraph [ref=f5e326]: Seynabou Ba
                              - paragraph [ref=f5e327]: 70 000 01 07
                            - generic [ref=f5e328]:
                              - link "Appeler Seynabou Ba" [ref=f5e329] [cursor=pointer]:
                                - /url: tel:+221700000107
                                - generic [ref=f5e332]: Appeler
                              - link "Écrire à Seynabou Ba sur WhatsApp" [ref=f5e333] [cursor=pointer]:
                                - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                                - generic [ref=f5e336]: WhatsApp
                        - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e337]:
                          - generic [ref=f5e338]:
                            - generic [ref=f5e339]: Prêt
                            - paragraph [ref=f5e341]: Actif depuis le 14 déc. 2026
                            - button "Retirer de l’équipe" [ref=f5e343] [cursor=pointer]
                        - cell [ref=f5e345]:
                          - list "Événements de Seynabou Ba" [ref=f5e347]:
                            - listitem [ref=f5e348]:
                              - paragraph [ref=f5e349]: "Point d’entrée : Entrée VIP"
                              - paragraph [ref=f5e350]: "Laisse entrer : toutes les catégories"
                              - generic [ref=f5e351]:
                                - generic [ref=f5e352]: Espèces autorisées
                                - button "10 entrées · dernier scan à 02:27" [ref=f5e355] [cursor=pointer]
                              - generic [ref=f5e356]:
                                - button "Modifier" [ref=f5e357] [cursor=pointer]
                                - button "Retirer de cet événement" [ref=f5e359] [cursor=pointer]
  - alert [ref=f5e361]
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
      |                                                                                        ^ Error: contrôles responsive de org-equipe-evenement (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```