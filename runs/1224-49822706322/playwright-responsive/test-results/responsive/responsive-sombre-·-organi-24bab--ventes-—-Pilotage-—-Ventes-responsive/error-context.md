# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-pilotage-ventes — Pilotage — Ventes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-ventes (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e138]:
            - link "Mes événements" [ref=f2e140] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e145]:
              - generic [ref=f2e146]:
                - generic [ref=f2e147]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e148]': Publié
                  - status [ref=f2e151]: Mis à jour à 15:05
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e153]
                - paragraph [ref=f2e154]:
                  - generic [ref=f2e155]:
                    - generic [ref=f2e156]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=f2e159]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f2e164]:
                - link "Mettre en avant" [ref=f2e165] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=f2e171] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=f2e177] [cursor=pointer]
          - generic [ref=f2e183]:
            - tablist "Rubriques du pilotage" [ref=f2e186]:
              - tab "Aperçu" [ref=f2e187] [cursor=pointer]
              - tab "Infos" [ref=f2e189] [cursor=pointer]
              - tab "Ventes" [selected] [ref=f2e191] [cursor=pointer]
              - tab "Invitations" [ref=f2e193] [cursor=pointer]
              - tab "Entrées" [ref=f2e195] [cursor=pointer]
              - tab "Équipe" [ref=f2e197] [cursor=pointer]
              - tab "Caisse" [ref=f2e199] [cursor=pointer]
              - tab "Clôture" [ref=f2e201] [cursor=pointer]
            - tabpanel "Ventes" [ref=f2e203]:
              - generic [ref=f2e204]:
                - region [ref=f2e205]:
                  - generic [ref=f2e207]:
                    - heading "Par catégorie" [level=2] [ref=f2e208]
                    - paragraph [ref=f2e209]: Restants = quantité mise en vente de la catégorie moins les ventes, les invitations et les paiements en cours. Une catégorie inactive n’a plus de place en vente. Recettes nettes = billets payés en ligne encore valables, remboursements exclus.
                  - region "Ventes par catégorie de billets" [ref=f2e211]:
                    - table [ref=f2e212]:
                      - caption [ref=f2e213]: Ventes par catégorie de billets
                      - rowgroup [ref=f2e214]:
                        - row [ref=f2e215]:
                          - columnheader "Catégorie" [ref=f2e216]
                          - columnheader "Prix" [ref=f2e217]
                          - columnheader "Vendus" [ref=f2e218]
                          - columnheader "En cours de paiement" [ref=f2e219]
                          - columnheader "Invitations" [ref=f2e220]
                          - columnheader "Restants" [ref=f2e221]
                          - columnheader "Recettes nettes" [ref=f2e222]
                      - rowgroup [ref=f2e223]:
                        - row [ref=f2e224]:
                          - cell "Prévente(inactive)" [ref=f2e225]
                          - cell "3 000 F CFA" [ref=f2e227]
                          - cell "22" [ref=f2e228]
                          - cell "0" [ref=f2e229]
                          - cell "0" [ref=f2e230]
                          - cell "Vente fermée" [ref=f2e231]
                          - cell "66 000 F CFA" [ref=f2e232]
                        - row [ref=f2e233]:
                          - cell "Standard En ligne et au guichet" [ref=f2e234]:
                            - generic [ref=f2e235]:
                              - text: Standard
                              - generic [ref=f2e236]: En ligne et au guichet
                          - cell "5 000 F CFA" [ref=f2e237]
                          - cell "50" [ref=f2e238]
                          - cell "2" [ref=f2e239]
                          - cell "0" [ref=f2e240]
                          - cell "128 / 180" [ref=f2e241]
                          - cell "180 000 F CFA" [ref=f2e242]
                        - row [ref=f2e243]:
                          - cell "VIP En ligne et au guichet" [ref=f2e244]:
                            - generic [ref=f2e245]:
                              - text: VIP
                              - generic [ref=f2e246]: En ligne et au guichet
                          - cell "15 000 F CFA" [ref=f2e247]
                          - cell "10" [ref=f2e248]
                          - cell "0" [ref=f2e249]
                          - cell "0" [ref=f2e250]
                          - cell "40 / 50" [ref=f2e251]
                          - cell "105 000 F CFA" [ref=f2e252]
                        - row [ref=f2e253]:
                          - cell "Carré presse Sur place uniquement" [ref=f2e254]:
                            - generic [ref=f2e255]:
                              - text: Carré presse
                              - generic [ref=f2e256]: Sur place uniquement
                          - cell "10 000 F CFA" [ref=f2e257]
                          - cell "1" [ref=f2e258]
                          - cell "0" [ref=f2e259]
                          - cell "0" [ref=f2e260]
                          - cell "9 / 10" [ref=f2e261]
                          - cell "0 F CFA" [ref=f2e262]
                        - row [ref=f2e263]:
                          - cell "Invités de la production Invitations seulement" [ref=f2e264]:
                            - generic [ref=f2e265]:
                              - text: Invités de la production
                              - generic [ref=f2e266]: Invitations seulement
                          - cell "0 F CFA" [ref=f2e267]
                          - cell "0" [ref=f2e268]
                          - cell "0" [ref=f2e269]
                          - cell "0" [ref=f2e270]
                          - cell "10 / 10" [ref=f2e271]
                          - cell "0 F CFA" [ref=f2e272]
                - region [ref=f2e273]:
                  - generic [ref=f2e275]:
                    - heading "Par origine" [level=2] [ref=f2e276]
                    - paragraph [ref=f2e277]: "Billets valables ou déjà utilisés, comptés par le serveur : vendus en ligne, gratuits pris en ligne, vendus au guichet et invitations."
                  - region "Ventes par origine" [ref=f2e279]:
                    - table [ref=f2e280]:
                      - caption [ref=f2e281]: Ventes par origine
                      - rowgroup [ref=f2e282]:
                        - row [ref=f2e283]:
                          - columnheader "Origine" [ref=f2e284]
                          - columnheader "Billets" [ref=f2e285]
                          - columnheader "Montant" [ref=f2e286]
                      - rowgroup [ref=f2e287]:
                        - row [ref=f2e288]:
                          - cell "En ligne" [ref=f2e289]
                          - cell "66" [ref=f2e290]
                          - cell "351 000 F CFA" [ref=f2e291]
                        - row [ref=f2e292]:
                          - cell "En ligne, gratuits" [ref=f2e293]
                          - cell "0" [ref=f2e294]
                          - cell "0 F CFA" [ref=f2e295]
                        - row [ref=f2e296]:
                          - cell "Au guichet" [ref=f2e297]
                          - cell "17" [ref=f2e298]
                          - cell "120 000 F CFA" [ref=f2e299]
                        - row [ref=f2e300]:
                          - cell "Invitations" [ref=f2e301]
                          - cell "0" [ref=f2e302]
                          - cell "0 F CFA" [ref=f2e303]
                - region [ref=f2e304]:
                  - generic [ref=f2e306]:
                    - heading "Évolution jour par jour" [level=2] [ref=f2e307]
                    - paragraph [ref=f2e308]: Billets vendus chaque jour, à l’heure de Dakar.
                  - list "Ventes par jour" [ref=f2e309]:
                    - listitem [ref=f2e310]:
                      - generic [ref=f2e311]:
                        - time [ref=f2e313]: 4 déc. 2026
                        - generic [ref=f2e314]: 0 billet
                    - listitem [ref=f2e316]:
                      - generic [ref=f2e317]:
                        - time [ref=f2e319]: 5 déc. 2026
                        - generic [ref=f2e320]: 0 billet
                    - listitem [ref=f2e322]:
                      - generic [ref=f2e323]:
                        - time [ref=f2e325]: 6 déc. 2026
                        - generic [ref=f2e326]: 0 billet
                    - listitem [ref=f2e328]:
                      - generic [ref=f2e329]:
                        - time [ref=f2e331]: 7 déc. 2026
                        - generic [ref=f2e332]: 0 billet
                    - listitem [ref=f2e334]:
                      - generic [ref=f2e335]:
                        - time [ref=f2e337]: 8 déc. 2026
                        - generic [ref=f2e338]: 11 billets
                    - listitem [ref=f2e341]:
                      - generic [ref=f2e342]:
                        - time [ref=f2e344]: 9 déc. 2026
                        - generic [ref=f2e345]: 5 billets
                    - listitem [ref=f2e348]:
                      - generic [ref=f2e349]:
                        - time [ref=f2e351]: 10 déc. 2026
                        - generic [ref=f2e352]: 7 billets
                    - listitem [ref=f2e355]:
                      - generic [ref=f2e356]:
                        - time [ref=f2e358]: 11 déc. 2026
                        - generic [ref=f2e359]: 4 billets
                    - listitem [ref=f2e362]:
                      - generic [ref=f2e363]:
                        - time [ref=f2e365]: 12 déc. 2026
                        - generic [ref=f2e366]: 6 billets
                    - listitem [ref=f2e369]:
                      - generic [ref=f2e370]:
                        - time [ref=f2e372]: 13 déc. 2026
                        - generic [ref=f2e373]: 1 billet
                    - listitem [ref=f2e376]:
                      - generic [ref=f2e377]:
                        - time [ref=f2e379]: 14 déc. 2026
                        - generic [ref=f2e380]: 7 billets
                    - listitem [ref=f2e383]:
                      - generic [ref=f2e384]:
                        - time [ref=f2e386]: 15 déc. 2026
                        - generic [ref=f2e387]: 9 billets
                    - listitem [ref=f2e390]:
                      - generic [ref=f2e391]:
                        - time [ref=f2e393]: 16 déc. 2026
                        - generic [ref=f2e394]: 33 billetsdont 17 en espèces
                - region [ref=f2e397]:
                  - generic [ref=f2e399]:
                    - heading "Remboursement d’un billet" [level=2] [ref=f2e400]
                    - paragraph [ref=f2e401]: Retrouvez le billet par le numéro imprimé dessus. Rien n’est remboursé avant votre confirmation.
                  - generic [ref=f2e403]:
                    - generic [ref=f2e404]:
                      - generic [ref=f2e405]: Numéro du billet
                      - textbox "Numéro du billet" [ref=f2e407]:
                        - /placeholder: TCK-20261101-XXXXXXXXXX
                    - button "Rechercher le billet" [ref=f2e408] [cursor=pointer]
  - alert [ref=f2e414]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-ventes (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```