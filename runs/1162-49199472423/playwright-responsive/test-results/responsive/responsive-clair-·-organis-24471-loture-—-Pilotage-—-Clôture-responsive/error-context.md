# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-pilotage-cloture — Pilotage — Clôture
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-cloture (clair)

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
            - generic [ref=f5e145]:
              - generic [ref=f5e146]:
                - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e147]': Terminé
                - status [ref=f5e150]: Mis à jour à 02:51
              - heading "Brunch électro des Almadies" [level=1] [ref=f5e152]
              - paragraph [ref=f5e153]:
                - generic [ref=f5e154]:
                  - generic [ref=f5e155]: jeu. 10 déc. 2026 à 12:00
                  - generic [ref=f5e158]: Rooftop de la Pointe des Almadies, Dakar
          - generic [ref=f5e163]:
            - tablist "Rubriques du pilotage" [ref=f5e166]:
              - tab "Aperçu" [ref=f5e167] [cursor=pointer]
              - tab "Infos" [ref=f5e169] [cursor=pointer]
              - tab "Ventes" [ref=f5e171] [cursor=pointer]
              - tab "Invitations" [ref=f5e173] [cursor=pointer]
              - tab "Entrées" [ref=f5e175] [cursor=pointer]
              - tab "Équipe" [ref=f5e177] [cursor=pointer]
              - tab "Caisse" [ref=f5e179] [cursor=pointer]
              - tab "Clôture" [selected] [ref=f5e181] [cursor=pointer]
            - tabpanel "Clôture" [ref=f5e183]:
              - generic [ref=f5e184]:
                - generic [ref=f5e185]:
                  - generic [ref=f5e186]:
                    - generic [ref=f5e187]:
                      - paragraph [ref=f5e189]: Recettes nettes
                      - paragraph [ref=f5e193]:
                        - generic [ref=f5e194]: 375 000 F CFA
                      - paragraph [ref=f5e195]: Ventes en ligne moins les remboursements.
                    - generic [ref=f5e196]:
                      - paragraph [ref=f5e198]: Disponibilité des fonds
                      - paragraph [ref=f5e204]: mer. 16 déc. 2026 à 08:45
                      - paragraph [ref=f5e205]: Selon le délai de versement de la plateforme
                    - generic [ref=f5e206]:
                      - paragraph [ref=f5e208]: Absents
                      - paragraph [ref=f5e215]: "17"
                      - paragraph [ref=f5e216]: Billets valides jamais scannés à l’entrée
                  - region [ref=f5e217]:
                    - generic [ref=f5e219]:
                      - heading "Rapport de clôture" [level=2] [ref=f5e220]
                      - paragraph [ref=f5e221]: Bilan complet de l’événement.
                    - generic [ref=f5e222]:
                      - generic [ref=f5e223]:
                        - generic [ref=f5e224]:
                          - term [ref=f5e225]: Billets vendus (hors invitations)
                          - definition [ref=f5e226]: "25"
                        - generic [ref=f5e227]:
                          - term [ref=f5e228]: Invitations
                          - definition [ref=f5e229]: "0"
                        - generic [ref=f5e230]:
                          - term [ref=f5e231]: Quantités mises en vente
                          - definition [ref=f5e232]: "80"
                        - generic [ref=f5e233]:
                          - term [ref=f5e234]: Entrées (dont guichet)
                          - definition [ref=f5e235]: 8 (0)
                        - generic [ref=f5e236]:
                          - term [ref=f5e237]: Refus au contrôle
                          - definition [ref=f5e238]: "0"
                      - generic [ref=f5e239]:
                        - generic [ref=f5e240]:
                          - term [ref=f5e241]: Ventes en ligne (brut)
                          - definition [ref=f5e242]: 375 000 F CFA
                        - generic [ref=f5e243]:
                          - term [ref=f5e244]: Remboursements
                          - definition [ref=f5e245]: − 0 F CFA
                        - generic [ref=f5e246]:
                          - term [ref=f5e247]: Recettes nettes
                          - definition [ref=f5e248]: 375 000 F CFA
                        - generic [ref=f5e249]:
                          - term [ref=f5e250]: Ventes en espèces (hors solde)
                          - definition [ref=f5e251]: 0 F CFA
                        - generic [ref=f5e252]:
                          - term [ref=f5e253]: Frais de service payés par les acheteurs
                          - definition [ref=f5e254]: 18 750 F CFA
                        - generic [ref=f5e255]:
                          - term [ref=f5e256]: Déjà disponible / en attente
                          - definition [ref=f5e257]: 0 F CFA / 375 000 F CFA
                  - region [ref=f5e258]:
                    - heading "Entrées" [level=2] [ref=f5e261]
                    - generic [ref=f5e262]:
                      - region [ref=f5e263]:
                        - heading "Par point d’entrée" [level=2] [ref=f5e266]
                        - region "Entrées par point d’entrée" [ref=f5e268]:
                          - table [ref=f5e269]:
                            - caption [ref=f5e270]: Entrées par point d’entrée
                            - rowgroup [ref=f5e271]:
                              - row [ref=f5e272]:
                                - columnheader "Point d’entrée" [ref=f5e273]
                                - columnheader "Entrées" [ref=f5e274]
                                - columnheader "Refus" [ref=f5e275]
                            - rowgroup [ref=f5e276]:
                              - row [ref=f5e277]:
                                - cell "Point d’entrée non précisé" [ref=f5e278]
                                - cell "8" [ref=f5e279]
                                - cell "0" [ref=f5e280]
                      - generic [ref=f5e281]:
                        - region [ref=f5e282]:
                          - heading "Par catégorie" [level=2] [ref=f5e285]
                          - list "Entrées par catégorie" [ref=f5e286]:
                            - listitem [ref=f5e287]:
                              - generic [ref=f5e288]:
                                - generic [ref=f5e289]: Brunch
                                - generic [ref=f5e290]: 8 entrés sur 25
                        - region [ref=f5e293]:
                          - heading "Par origine" [level=2] [ref=f5e296]
                          - list "Entrées par origine" [ref=f5e297]:
                            - listitem [ref=f5e298]:
                              - generic [ref=f5e299]:
                                - generic [ref=f5e300]: En ligne
                                - generic [ref=f5e301]: 8 entrés sur 25
                            - listitem [ref=f5e304]:
                              - generic [ref=f5e305]:
                                - generic [ref=f5e306]: Guichet
                                - generic [ref=f5e307]: 0 entré sur 0
                            - listitem [ref=f5e309]:
                              - generic [ref=f5e310]:
                                - generic [ref=f5e311]: Gratuit
                                - generic [ref=f5e312]: 0 entré sur 0
                            - listitem [ref=f5e314]:
                              - generic [ref=f5e315]:
                                - generic [ref=f5e316]: Invitation
                                - generic [ref=f5e317]: 0 entré sur 0
                        - region [ref=f5e319]:
                          - generic [ref=f5e321]:
                            - heading "Flux par quart d’heure" [level=2] [ref=f5e322]
                            - paragraph [ref=f5e323]: Heure de Dakar.
                          - list "Entrées par quart d’heure" [ref=f5e324]:
                            - listitem [ref=f5e325]:
                              - generic [ref=f5e326]:
                                - time [ref=f5e328]: jeu. 10 déc. 2026 à 11:30
                                - generic [ref=f5e329]: 1 entrée
                            - listitem [ref=f5e332]:
                              - generic [ref=f5e333]:
                                - time [ref=f5e335]: jeu. 10 déc. 2026 à 11:45
                                - generic [ref=f5e336]: 1 entrée
                            - listitem [ref=f5e339]:
                              - generic [ref=f5e340]:
                                - time [ref=f5e342]: jeu. 10 déc. 2026 à 12:15
                                - generic [ref=f5e343]: 1 entrée
                            - listitem [ref=f5e346]:
                              - generic [ref=f5e347]:
                                - time [ref=f5e349]: jeu. 10 déc. 2026 à 12:45
                                - generic [ref=f5e350]: 1 entrée
                            - listitem [ref=f5e353]:
                              - generic [ref=f5e354]:
                                - time [ref=f5e356]: jeu. 10 déc. 2026 à 13:00
                                - generic [ref=f5e357]: 1 entrée
                            - listitem [ref=f5e360]:
                              - generic [ref=f5e361]:
                                - time [ref=f5e363]: jeu. 10 déc. 2026 à 13:30
                                - generic [ref=f5e364]: 1 entrée
                            - listitem [ref=f5e367]:
                              - generic [ref=f5e368]:
                                - time [ref=f5e370]: jeu. 10 déc. 2026 à 13:45
                                - generic [ref=f5e371]: 1 entrée
                            - listitem [ref=f5e374]:
                              - generic [ref=f5e375]:
                                - time [ref=f5e377]: jeu. 10 déc. 2026 à 14:15
                                - generic [ref=f5e378]: 1 entrée
                        - region [ref=f5e381]:
                          - heading "Refus par motif" [level=2] [ref=f5e384]
                          - paragraph [ref=f5e385]: Aucun refus.
                      - region [ref=f5e386]:
                        - generic [ref=f5e388]:
                          - heading "Validations par la liste des invités" [level=2] [ref=f5e389]
                          - paragraph [ref=f5e390]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                        - paragraph [ref=f5e391]: Aucune entrée validée par la liste des invités.
                - region [ref=f5e392]:
                  - generic [ref=f5e394]:
                    - heading "Récapitulatifs de caisse" [level=2] [ref=f5e395]
                    - paragraph [ref=f5e396]: "Un récapitulatif par caisse : fonds, attendu, déclaré hors fonds et écart, détail par source et par catégorie."
                  - paragraph [ref=f5e397]: Aucune caisse pour cet événement.
                - region [ref=f5e398]:
                  - generic [ref=f5e400]:
                    - heading "Absents" [level=2] [ref=f5e401]
                    - paragraph [ref=f5e402]: Participants dont le billet valide n’a pas été scanné à l’entrée.
                  - region "Participants absents" [ref=f5e404]:
                    - table [ref=f5e405]:
                      - caption [ref=f5e406]: Participants absents
                      - rowgroup [ref=f5e407]:
                        - row [ref=f5e408]:
                          - columnheader "Participant" [ref=f5e409]
                          - columnheader "Catégorie" [ref=f5e410]
                      - rowgroup [ref=f5e411]:
                        - row [ref=f5e412]:
                          - cell "Adama Diouf" [ref=f5e413]
                          - cell "Brunch" [ref=f5e414]
                        - row [ref=f5e415]:
                          - cell "Adama Diouf" [ref=f5e416]
                          - cell "Brunch" [ref=f5e417]
                        - row [ref=f5e418]:
                          - cell "Awa Sow" [ref=f5e419]
                          - cell "Brunch" [ref=f5e420]
                        - row [ref=f5e421]:
                          - cell "Awa Sow" [ref=f5e422]
                          - cell "Brunch" [ref=f5e423]
                        - row [ref=f5e424]:
                          - cell "Awa Sow" [ref=f5e425]
                          - cell "Brunch" [ref=f5e426]
                        - row [ref=f5e427]:
                          - cell "Awa Sow" [ref=f5e428]
                          - cell "Brunch" [ref=f5e429]
                        - row [ref=f5e430]:
                          - cell "Awa Sow" [ref=f5e431]
                          - cell "Brunch" [ref=f5e432]
                        - row [ref=f5e433]:
                          - cell "Awa Sow" [ref=f5e434]
                          - cell "Brunch" [ref=f5e435]
                        - row [ref=f5e436]:
                          - cell "Awa Sow" [ref=f5e437]
                          - cell "Brunch" [ref=f5e438]
                        - row [ref=f5e439]:
                          - cell "Awa Sow" [ref=f5e440]
                          - cell "Brunch" [ref=f5e441]
                        - row [ref=f5e442]:
                          - cell "Awa Sow" [ref=f5e443]
                          - cell "Brunch" [ref=f5e444]
                        - row [ref=f5e445]:
                          - cell "Awa Sow" [ref=f5e446]
                          - cell "Brunch" [ref=f5e447]
                        - row [ref=f5e448]:
                          - cell "Awa Sow" [ref=f5e449]
                          - cell "Brunch" [ref=f5e450]
                        - row [ref=f5e451]:
                          - cell "Awa Sow" [ref=f5e452]
                          - cell "Brunch" [ref=f5e453]
                        - row [ref=f5e454]:
                          - cell "Awa Sow" [ref=f5e455]
                          - cell "Brunch" [ref=f5e456]
                        - row [ref=f5e457]:
                          - cell "Awa Sow" [ref=f5e458]
                          - cell "Brunch" [ref=f5e459]
                        - row [ref=f5e460]:
                          - cell "Awa Sow" [ref=f5e461]
                          - cell "Brunch" [ref=f5e462]
                - region [ref=f5e463]:
                  - generic [ref=f5e465]:
                    - heading "Export des participants" [level=2] [ref=f5e466]
                    - paragraph [ref=f5e467]: "Fichier CSV : nom, catégorie, origine, statut du billet, heure d’entrée, zone et porte. Aucune donnée de paiement ni numéro de billet."
                  - generic [ref=f5e468]:
                    - generic [ref=f5e469] [cursor=pointer]:
                      - checkbox "Inclure le téléphone et l’email des participants Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés." [ref=f5e470]
                      - generic [ref=f5e471]:
                        - text: Inclure le téléphone et l’email des participants
                        - generic [ref=f5e472]: Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés.
                    - generic [ref=f5e473]:
                      - button "Exporter les participants" [ref=f5e474] [cursor=pointer]
                      - generic [ref=f5e480]: CSV compatible tableur (UTF-8)
  - alert [ref=f5e484]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-cloture (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```