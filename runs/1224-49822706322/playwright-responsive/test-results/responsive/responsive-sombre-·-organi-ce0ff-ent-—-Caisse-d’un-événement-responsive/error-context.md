# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-caisse-evenement — Caisse d’un événement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-caisse-evenement (sombre)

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
              - tab "Ventes" [ref=f2e191] [cursor=pointer]
              - tab "Invitations" [ref=f2e193] [cursor=pointer]
              - tab "Entrées" [ref=f2e195] [cursor=pointer]
              - tab "Équipe" [ref=f2e197] [cursor=pointer]
              - tab "Caisse" [selected] [ref=f2e199] [cursor=pointer]
              - tab "Clôture" [ref=f2e201] [cursor=pointer]
            - tabpanel "Caisse" [ref=f2e203]:
              - generic [ref=f2e204]:
                - generic [ref=f2e205]:
                  - generic [ref=f2e206]:
                    - paragraph [ref=f2e208]: Espèces encaissées
                    - paragraph [ref=f2e213]:
                      - generic [ref=f2e214]: 120 000 F CFA
                    - paragraph [ref=f2e215]: Ventes au guichet, toutes caisses
                  - generic [ref=f2e216]:
                    - paragraph [ref=f2e218]: Caisses ouvertes
                    - paragraph [ref=f2e223]: "1"
                    - paragraph [ref=f2e224]: Contrôleurs en service
                  - generic [ref=f2e225]:
                    - paragraph [ref=f2e227]: Caisses clôturées
                    - paragraph [ref=f2e234]: "2"
                    - paragraph [ref=f2e235]: Caisses fermées
                  - generic [ref=f2e236]:
                    - paragraph [ref=f2e238]: Écart cumulé
                    - paragraph [ref=f2e244]:
                      - generic [ref=f2e245]: Il manque 2 000 F CFA
                    - paragraph [ref=f2e246]: Espèces comptées comparées aux espèces attendues, caisses clôturées
                - region [ref=f2e247]:
                  - generic [ref=f2e249]:
                    - heading "Code PIN régisseur" [level=2] [ref=f2e250]
                    - paragraph [ref=f2e251]: Code de 6 chiffres, exigé à l’ouverture de chaque caisse. Il n’est affiché qu’une fois, à sa génération. Un écart de clôture se valide ici, depuis votre compte, et non plus par le code PIN.
                  - generic [ref=f2e252]:
                    - paragraph [ref=f2e253]:
                      - generic [ref=f2e257]:
                        - text: Un code est en place depuis le
                        - time [ref=f2e258]: mer. 16 déc. 2026 à 14:44
                        - text: .
                    - button "Régénérer le code PIN" [ref=f2e259] [cursor=pointer]
                - region [ref=f2e265]:
                  - heading "Espèces par contrôleur" [level=2] [ref=f2e268]
                  - generic [ref=f2e269]:
                    - generic [ref=f2e270]:
                      - term [ref=f2e271]: Ibrahima Gueye · 1 caisse, dont une ouverte
                      - definition [ref=f2e272]: 55 000 F CFA
                    - generic [ref=f2e273]:
                      - term [ref=f2e274]: Seynabou Ba · 1 caisse
                      - definition [ref=f2e275]: 50 000 F CFA
                    - generic [ref=f2e276]:
                      - term [ref=f2e277]: Lamine Cissé · 1 caisse
                      - definition [ref=f2e278]: 15 000 F CFA
                - region [ref=f2e279]:
                  - generic [ref=f2e281]:
                    - heading "Sessions de caisse" [level=2] [ref=f2e282]
                    - paragraph [ref=f2e283]: Le récapitulatif détaillé de chaque caisse figure dans l’onglet Clôture.
                  - region "Sessions de caisse de l’événement" [ref=f2e285]:
                    - table [ref=f2e286]:
                      - caption [ref=f2e287]: Sessions de caisse de l’événement
                      - rowgroup [ref=f2e288]:
                        - row [ref=f2e289]:
                          - columnheader "Contrôleur" [ref=f2e290]
                          - columnheader "État" [ref=f2e291]
                          - columnheader "Ouverte le" [ref=f2e292]
                          - columnheader "Fonds de caisse" [ref=f2e293]
                          - columnheader "Encaissé" [ref=f2e294]
                          - columnheader "Déclaré" [ref=f2e295]
                          - columnheader "Écart" [ref=f2e296]
                          - columnheader "Action" [ref=f2e297]
                      - rowgroup [ref=f2e298]:
                        - row [ref=f2e299]:
                          - cell "Ibrahima Gueye" [ref=f2e300]
                          - cell "Ouverte" [ref=f2e301]
                          - cell [ref=f2e302]:
                            - time [ref=f2e303]: mer. 16 déc. 2026 à 14:44
                          - cell "10 000 F CFA" [ref=f2e304]
                          - cell "55 000 F CFA" [ref=f2e305]
                          - cell "Pas encore" [ref=f2e306]
                          - cell "Caisse ouverte" [ref=f2e307]
                          - cell [ref=f2e308]:
                            - button "Fermer cette caisse (Ibrahima Gueye)" [ref=f2e309] [cursor=pointer]:
                              - generic [ref=f2e314]: Fermer cette caisse
                        - row [ref=f2e315]:
                          - cell "Seynabou Ba" [ref=f2e316]
                          - cell "Clôturée" [ref=f2e317]
                          - cell [ref=f2e318]:
                            - time [ref=f2e319]: mer. 16 déc. 2026 à 14:44
                          - cell "5 000 F CFA" [ref=f2e320]
                          - cell "50 000 F CFA" [ref=f2e321]
                          - cell "48 000 F CFA" [ref=f2e322]
                          - cell "Il manque 2 000 F CFA Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service." [ref=f2e323]:
                            - generic [ref=f2e324]:
                              - text: Il manque 2 000 F CFA
                              - generic [ref=f2e325]: Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service.
                          - cell [ref=f2e326]
                        - row [ref=f2e327]:
                          - cell "Lamine Cissé" [ref=f2e328]
                          - cell "Clôturée" [ref=f2e329]
                          - cell [ref=f2e330]:
                            - time [ref=f2e331]: mer. 16 déc. 2026 à 14:44
                          - cell "5 000 F CFA" [ref=f2e332]
                          - cell "15 000 F CFA" [ref=f2e333]
                          - cell "15 000 F CFA" [ref=f2e334]
                          - cell "Aucun écart" [ref=f2e335]
                          - cell [ref=f2e336]
                - region [ref=f2e337]:
                  - generic [ref=f2e339]:
                    - heading "Écarts à valider" [level=2] [ref=f2e340]
                    - paragraph [ref=f2e341]: Une caisse fermée avec un écart attend votre validation. Vérifiez la justification du contrôleur avant de valider.
                  - list [ref=f2e342]:
                    - listitem [ref=f2e343]:
                      - generic [ref=f2e344]:
                        - paragraph [ref=f2e345]: Seynabou Ba · Il manque 2 000 F CFA
                        - paragraph [ref=f2e346]: « Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service. »
                        - paragraph [ref=f2e347]:
                          - text: Fermée le
                          - time [ref=f2e348]: mer. 16 déc. 2026 à 14:44
                      - button "Valider l’écart de la caisse de Seynabou Ba" [ref=f2e349] [cursor=pointer]:
                        - generic [ref=f2e354]: Valider l’écart
  - alert [ref=f2e355]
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
      |                                                                                        ^ Error: contrôles responsive de org-caisse-evenement (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```