# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-pilotage-ventes — Pilotage — Ventes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-ventes (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 37 non lues" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "37"
            - button "Mariama Ndiaye" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: MN
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - generic [ref=f5e138]:
            - link "Mes événements" [ref=f5e140] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f5e145]:
              - generic [ref=f5e146]:
                - generic [ref=f5e147]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e148]': Publié
                  - status [ref=f5e151]: Mis à jour à 14:56
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f5e153]
                - paragraph [ref=f5e154]:
                  - generic [ref=f5e155]:
                    - generic [ref=f5e156]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=f5e159]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f5e164]:
                - link "Mettre en avant" [ref=f5e165] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=f5e171] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=f5e177] [cursor=pointer]
          - generic [ref=f5e183]:
            - tablist "Rubriques du pilotage" [ref=f5e186]:
              - tab "Aperçu" [ref=f5e187] [cursor=pointer]
              - tab "Infos" [ref=f5e189] [cursor=pointer]
              - tab "Ventes" [selected] [ref=f5e191] [cursor=pointer]
              - tab "Invitations" [ref=f5e193] [cursor=pointer]
              - tab "Entrées" [ref=f5e195] [cursor=pointer]
              - tab "Équipe" [ref=f5e197] [cursor=pointer]
              - tab "Caisse" [ref=f5e199] [cursor=pointer]
              - tab "Clôture" [ref=f5e201] [cursor=pointer]
            - tabpanel "Ventes" [ref=f5e203]:
              - generic [ref=f5e204]:
                - region [ref=f5e205]:
                  - generic [ref=f5e207]:
                    - heading "Par catégorie" [level=2] [ref=f5e208]
                    - paragraph [ref=f5e209]: Restants = quantité mise en vente de la catégorie moins les ventes, les invitations et les paiements en cours. Une catégorie inactive n’a plus de place en vente. Recettes nettes = billets payés en ligne encore valables, remboursements exclus.
                  - region "Ventes par catégorie de billets" [ref=f5e211]:
                    - table [ref=f5e212]:
                      - caption [ref=f5e213]: Ventes par catégorie de billets
                      - rowgroup [ref=f5e214]:
                        - row [ref=f5e215]:
                          - columnheader "Catégorie" [ref=f5e216]
                          - columnheader "Prix" [ref=f5e217]
                          - columnheader "Vendus" [ref=f5e218]
                          - columnheader "En cours de paiement" [ref=f5e219]
                          - columnheader "Invitations" [ref=f5e220]
                          - columnheader "Restants" [ref=f5e221]
                          - columnheader "Recettes nettes" [ref=f5e222]
                      - rowgroup [ref=f5e223]:
                        - row [ref=f5e224]:
                          - cell "Prévente(inactive)" [ref=f5e225]
                          - cell "3 000 F CFA" [ref=f5e227]
                          - cell "22" [ref=f5e228]
                          - cell "0" [ref=f5e229]
                          - cell "0" [ref=f5e230]
                          - cell "Vente fermée" [ref=f5e231]
                          - cell "66 000 F CFA" [ref=f5e232]
                        - row [ref=f5e233]:
                          - cell "Standard En ligne et au guichet" [ref=f5e234]:
                            - generic [ref=f5e235]:
                              - text: Standard
                              - generic [ref=f5e236]: En ligne et au guichet
                          - cell "5 000 F CFA" [ref=f5e237]
                          - cell "50" [ref=f5e238]
                          - cell "2" [ref=f5e239]
                          - cell "0" [ref=f5e240]
                          - cell "128 / 180" [ref=f5e241]
                          - cell "180 000 F CFA" [ref=f5e242]
                        - row [ref=f5e243]:
                          - cell "VIP En ligne et au guichet" [ref=f5e244]:
                            - generic [ref=f5e245]:
                              - text: VIP
                              - generic [ref=f5e246]: En ligne et au guichet
                          - cell "15 000 F CFA" [ref=f5e247]
                          - cell "10" [ref=f5e248]
                          - cell "0" [ref=f5e249]
                          - cell "0" [ref=f5e250]
                          - cell "40 / 50" [ref=f5e251]
                          - cell "105 000 F CFA" [ref=f5e252]
                        - row [ref=f5e253]:
                          - cell "Carré presse Sur place uniquement" [ref=f5e254]:
                            - generic [ref=f5e255]:
                              - text: Carré presse
                              - generic [ref=f5e256]: Sur place uniquement
                          - cell "10 000 F CFA" [ref=f5e257]
                          - cell "1" [ref=f5e258]
                          - cell "0" [ref=f5e259]
                          - cell "0" [ref=f5e260]
                          - cell "9 / 10" [ref=f5e261]
                          - cell "0 F CFA" [ref=f5e262]
                        - row [ref=f5e263]:
                          - cell "Invités de la production Invitations seulement" [ref=f5e264]:
                            - generic [ref=f5e265]:
                              - text: Invités de la production
                              - generic [ref=f5e266]: Invitations seulement
                          - cell "0 F CFA" [ref=f5e267]
                          - cell "0" [ref=f5e268]
                          - cell "0" [ref=f5e269]
                          - cell "0" [ref=f5e270]
                          - cell "10 / 10" [ref=f5e271]
                          - cell "0 F CFA" [ref=f5e272]
                - region [ref=f5e273]:
                  - generic [ref=f5e275]:
                    - heading "Par origine" [level=2] [ref=f5e276]
                    - paragraph [ref=f5e277]: "Billets valables ou déjà utilisés, comptés par le serveur : vendus en ligne, gratuits pris en ligne, vendus au guichet et invitations."
                  - region "Ventes par origine" [ref=f5e279]:
                    - table [ref=f5e280]:
                      - caption [ref=f5e281]: Ventes par origine
                      - rowgroup [ref=f5e282]:
                        - row [ref=f5e283]:
                          - columnheader "Origine" [ref=f5e284]
                          - columnheader "Billets" [ref=f5e285]
                          - columnheader "Montant" [ref=f5e286]
                      - rowgroup [ref=f5e287]:
                        - row [ref=f5e288]:
                          - cell "En ligne" [ref=f5e289]
                          - cell "66" [ref=f5e290]
                          - cell "351 000 F CFA" [ref=f5e291]
                        - row [ref=f5e292]:
                          - cell "En ligne, gratuits" [ref=f5e293]
                          - cell "0" [ref=f5e294]
                          - cell "0 F CFA" [ref=f5e295]
                        - row [ref=f5e296]:
                          - cell "Au guichet" [ref=f5e297]
                          - cell "17" [ref=f5e298]
                          - cell "120 000 F CFA" [ref=f5e299]
                        - row [ref=f5e300]:
                          - cell "Invitations" [ref=f5e301]
                          - cell "0" [ref=f5e302]
                          - cell "0 F CFA" [ref=f5e303]
                - region [ref=f5e304]:
                  - generic [ref=f5e306]:
                    - heading "Évolution jour par jour" [level=2] [ref=f5e307]
                    - paragraph [ref=f5e308]: Billets vendus chaque jour, à l’heure de Dakar.
                  - list "Ventes par jour" [ref=f5e309]:
                    - listitem [ref=f5e310]:
                      - generic [ref=f5e311]:
                        - time [ref=f5e313]: 4 déc. 2026
                        - generic [ref=f5e314]: 0 billet
                    - listitem [ref=f5e316]:
                      - generic [ref=f5e317]:
                        - time [ref=f5e319]: 5 déc. 2026
                        - generic [ref=f5e320]: 0 billet
                    - listitem [ref=f5e322]:
                      - generic [ref=f5e323]:
                        - time [ref=f5e325]: 6 déc. 2026
                        - generic [ref=f5e326]: 0 billet
                    - listitem [ref=f5e328]:
                      - generic [ref=f5e329]:
                        - time [ref=f5e331]: 7 déc. 2026
                        - generic [ref=f5e332]: 0 billet
                    - listitem [ref=f5e334]:
                      - generic [ref=f5e335]:
                        - time [ref=f5e337]: 8 déc. 2026
                        - generic [ref=f5e338]: 11 billets
                    - listitem [ref=f5e341]:
                      - generic [ref=f5e342]:
                        - time [ref=f5e344]: 9 déc. 2026
                        - generic [ref=f5e345]: 5 billets
                    - listitem [ref=f5e348]:
                      - generic [ref=f5e349]:
                        - time [ref=f5e351]: 10 déc. 2026
                        - generic [ref=f5e352]: 7 billets
                    - listitem [ref=f5e355]:
                      - generic [ref=f5e356]:
                        - time [ref=f5e358]: 11 déc. 2026
                        - generic [ref=f5e359]: 4 billets
                    - listitem [ref=f5e362]:
                      - generic [ref=f5e363]:
                        - time [ref=f5e365]: 12 déc. 2026
                        - generic [ref=f5e366]: 6 billets
                    - listitem [ref=f5e369]:
                      - generic [ref=f5e370]:
                        - time [ref=f5e372]: 13 déc. 2026
                        - generic [ref=f5e373]: 1 billet
                    - listitem [ref=f5e376]:
                      - generic [ref=f5e377]:
                        - time [ref=f5e379]: 14 déc. 2026
                        - generic [ref=f5e380]: 7 billets
                    - listitem [ref=f5e383]:
                      - generic [ref=f5e384]:
                        - time [ref=f5e386]: 15 déc. 2026
                        - generic [ref=f5e387]: 9 billets
                    - listitem [ref=f5e390]:
                      - generic [ref=f5e391]:
                        - time [ref=f5e393]: 16 déc. 2026
                        - generic [ref=f5e394]: 33 billetsdont 17 en espèces
                - region [ref=f5e397]:
                  - generic [ref=f5e399]:
                    - heading "Remboursement d’un billet" [level=2] [ref=f5e400]
                    - paragraph [ref=f5e401]: Retrouvez le billet par le numéro imprimé dessus. Rien n’est remboursé avant votre confirmation.
                  - generic [ref=f5e403]:
                    - generic [ref=f5e404]:
                      - generic [ref=f5e405]: Numéro du billet
                      - textbox "Numéro du billet" [ref=f5e407]:
                        - /placeholder: TCK-20261101-XXXXXXXXXX
                    - button "Rechercher le billet" [ref=f5e408] [cursor=pointer]
  - alert [ref=f5e414]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-ventes (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```