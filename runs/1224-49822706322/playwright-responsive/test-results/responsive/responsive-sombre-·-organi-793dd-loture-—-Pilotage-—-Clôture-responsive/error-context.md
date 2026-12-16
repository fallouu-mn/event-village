# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-pilotage-cloture — Pilotage — Clôture
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-cloture (sombre)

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
            - generic [ref=f2e146]:
              - generic [ref=f2e147]:
                - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e148]': Terminé
                - status [ref=f2e151]: Mis à jour à 15:05
              - heading "Brunch électro des Almadies" [level=1] [ref=f2e153]
              - paragraph [ref=f2e154]:
                - generic [ref=f2e155]:
                  - generic [ref=f2e156]: sam. 12 déc. 2026 à 12:00
                  - generic [ref=f2e159]: Rooftop de la Pointe des Almadies, Dakar
          - generic [ref=f2e164]:
            - tablist "Rubriques du pilotage" [ref=f2e167]:
              - tab "Aperçu" [ref=f2e168] [cursor=pointer]
              - tab "Infos" [ref=f2e170] [cursor=pointer]
              - tab "Ventes" [ref=f2e172] [cursor=pointer]
              - tab "Invitations" [ref=f2e174] [cursor=pointer]
              - tab "Entrées" [ref=f2e176] [cursor=pointer]
              - tab "Équipe" [ref=f2e178] [cursor=pointer]
              - tab "Caisse" [ref=f2e180] [cursor=pointer]
              - tab "Clôture" [selected] [ref=f2e182] [cursor=pointer]
            - tabpanel "Clôture" [ref=f2e184]:
              - generic [ref=f2e185]:
                - generic [ref=f2e186]:
                  - generic [ref=f2e187]:
                    - generic [ref=f2e188]:
                      - paragraph [ref=f2e190]: Recettes nettes
                      - paragraph [ref=f2e194]:
                        - generic [ref=f2e195]: 375 000 F CFA
                      - paragraph [ref=f2e196]: Ventes en ligne moins les remboursements.
                    - generic [ref=f2e197]:
                      - paragraph [ref=f2e199]: Disponibilité des fonds
                      - paragraph [ref=f2e205]: ven. 18 déc. 2026 à 20:45
                      - paragraph [ref=f2e206]: Selon le délai de versement de la plateforme
                    - generic [ref=f2e207]:
                      - paragraph [ref=f2e209]: Absents
                      - paragraph [ref=f2e216]: "17"
                      - paragraph [ref=f2e217]: Billets valides jamais scannés à l’entrée
                  - region [ref=f2e218]:
                    - generic [ref=f2e220]:
                      - heading "Rapport de clôture" [level=2] [ref=f2e221]
                      - paragraph [ref=f2e222]: Bilan complet de l’événement.
                    - generic [ref=f2e223]:
                      - generic [ref=f2e224]:
                        - generic [ref=f2e225]:
                          - term [ref=f2e226]: Billets vendus (hors invitations)
                          - definition [ref=f2e227]: "25"
                        - generic [ref=f2e228]:
                          - term [ref=f2e229]: Invitations
                          - definition [ref=f2e230]: "0"
                        - generic [ref=f2e231]:
                          - term [ref=f2e232]: Quantités mises en vente
                          - definition [ref=f2e233]: "80"
                        - generic [ref=f2e234]:
                          - term [ref=f2e235]: Entrées (dont guichet)
                          - definition [ref=f2e236]: 8 (0)
                        - generic [ref=f2e237]:
                          - term [ref=f2e238]: Refus au contrôle
                          - definition [ref=f2e239]: "0"
                      - generic [ref=f2e240]:
                        - generic [ref=f2e241]:
                          - term [ref=f2e242]: Ventes en ligne (brut)
                          - definition [ref=f2e243]: 375 000 F CFA
                        - generic [ref=f2e244]:
                          - term [ref=f2e245]: Remboursements
                          - definition [ref=f2e246]: − 0 F CFA
                        - generic [ref=f2e247]:
                          - term [ref=f2e248]: Recettes nettes
                          - definition [ref=f2e249]: 375 000 F CFA
                        - generic [ref=f2e250]:
                          - term [ref=f2e251]: Ventes en espèces (hors solde)
                          - definition [ref=f2e252]: 0 F CFA
                        - generic [ref=f2e253]:
                          - term [ref=f2e254]: Frais de service payés par les acheteurs
                          - definition [ref=f2e255]: 18 750 F CFA
                        - generic [ref=f2e256]:
                          - term [ref=f2e257]: Déjà disponible / en attente
                          - definition [ref=f2e258]: 0 F CFA / 375 000 F CFA
                  - region [ref=f2e259]:
                    - heading "Entrées" [level=2] [ref=f2e262]
                    - generic [ref=f2e263]:
                      - region [ref=f2e264]:
                        - heading "Par point d’entrée" [level=2] [ref=f2e267]
                        - region "Entrées par point d’entrée" [ref=f2e269]:
                          - table [ref=f2e270]:
                            - caption [ref=f2e271]: Entrées par point d’entrée
                            - rowgroup [ref=f2e272]:
                              - row [ref=f2e273]:
                                - columnheader "Point d’entrée" [ref=f2e274]
                                - columnheader "Entrées" [ref=f2e275]
                                - columnheader "Refus" [ref=f2e276]
                            - rowgroup [ref=f2e277]:
                              - row [ref=f2e278]:
                                - cell "Point d’entrée non précisé" [ref=f2e279]
                                - cell "8" [ref=f2e280]
                                - cell "0" [ref=f2e281]
                      - generic [ref=f2e282]:
                        - region [ref=f2e283]:
                          - heading "Par catégorie" [level=2] [ref=f2e286]
                          - list "Entrées par catégorie" [ref=f2e287]:
                            - listitem [ref=f2e288]:
                              - generic [ref=f2e289]:
                                - generic [ref=f2e290]: Brunch
                                - generic [ref=f2e291]: 8 entrés sur 25
                        - region [ref=f2e294]:
                          - heading "Par origine" [level=2] [ref=f2e297]
                          - list "Entrées par origine" [ref=f2e298]:
                            - listitem [ref=f2e299]:
                              - generic [ref=f2e300]:
                                - generic [ref=f2e301]: En ligne
                                - generic [ref=f2e302]: 8 entrés sur 25
                            - listitem [ref=f2e305]:
                              - generic [ref=f2e306]:
                                - generic [ref=f2e307]: Guichet
                                - generic [ref=f2e308]: 0 entré sur 0
                            - listitem [ref=f2e310]:
                              - generic [ref=f2e311]:
                                - generic [ref=f2e312]: Gratuit
                                - generic [ref=f2e313]: 0 entré sur 0
                            - listitem [ref=f2e315]:
                              - generic [ref=f2e316]:
                                - generic [ref=f2e317]: Invitation
                                - generic [ref=f2e318]: 0 entré sur 0
                        - region [ref=f2e320]:
                          - generic [ref=f2e322]:
                            - heading "Flux par quart d’heure" [level=2] [ref=f2e323]
                            - paragraph [ref=f2e324]: Heure de Dakar.
                          - list "Entrées par quart d’heure" [ref=f2e325]:
                            - listitem [ref=f2e326]:
                              - generic [ref=f2e327]:
                                - time [ref=f2e329]: sam. 12 déc. 2026 à 11:30
                                - generic [ref=f2e330]: 1 entrée
                            - listitem [ref=f2e333]:
                              - generic [ref=f2e334]:
                                - time [ref=f2e336]: sam. 12 déc. 2026 à 11:45
                                - generic [ref=f2e337]: 1 entrée
                            - listitem [ref=f2e340]:
                              - generic [ref=f2e341]:
                                - time [ref=f2e343]: sam. 12 déc. 2026 à 12:15
                                - generic [ref=f2e344]: 1 entrée
                            - listitem [ref=f2e347]:
                              - generic [ref=f2e348]:
                                - time [ref=f2e350]: sam. 12 déc. 2026 à 12:45
                                - generic [ref=f2e351]: 1 entrée
                            - listitem [ref=f2e354]:
                              - generic [ref=f2e355]:
                                - time [ref=f2e357]: sam. 12 déc. 2026 à 13:00
                                - generic [ref=f2e358]: 1 entrée
                            - listitem [ref=f2e361]:
                              - generic [ref=f2e362]:
                                - time [ref=f2e364]: sam. 12 déc. 2026 à 13:30
                                - generic [ref=f2e365]: 1 entrée
                            - listitem [ref=f2e368]:
                              - generic [ref=f2e369]:
                                - time [ref=f2e371]: sam. 12 déc. 2026 à 13:45
                                - generic [ref=f2e372]: 1 entrée
                            - listitem [ref=f2e375]:
                              - generic [ref=f2e376]:
                                - time [ref=f2e378]: sam. 12 déc. 2026 à 14:15
                                - generic [ref=f2e379]: 1 entrée
                        - region [ref=f2e382]:
                          - heading "Refus par motif" [level=2] [ref=f2e385]
                          - paragraph [ref=f2e386]: Aucun refus.
                      - region [ref=f2e387]:
                        - generic [ref=f2e389]:
                          - heading "Validations par la liste des invités" [level=2] [ref=f2e390]
                          - paragraph [ref=f2e391]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                        - paragraph [ref=f2e392]: Aucune entrée validée par la liste des invités.
                - region [ref=f2e393]:
                  - generic [ref=f2e395]:
                    - heading "Récapitulatifs de caisse" [level=2] [ref=f2e396]
                    - paragraph [ref=f2e397]: "Un récapitulatif par caisse : fonds, attendu, déclaré hors fonds et écart, détail par source et par catégorie."
                  - paragraph [ref=f2e398]: Aucune caisse pour cet événement.
                - region [ref=f2e399]:
                  - generic [ref=f2e401]:
                    - heading "Absents" [level=2] [ref=f2e402]
                    - paragraph [ref=f2e403]: Participants dont le billet valide n’a pas été scanné à l’entrée.
                  - region "Participants absents" [ref=f2e405]:
                    - table [ref=f2e406]:
                      - caption [ref=f2e407]: Participants absents
                      - rowgroup [ref=f2e408]:
                        - row [ref=f2e409]:
                          - columnheader "Participant" [ref=f2e410]
                          - columnheader "Catégorie" [ref=f2e411]
                      - rowgroup [ref=f2e412]:
                        - row [ref=f2e413]:
                          - cell "Adama Diouf" [ref=f2e414]
                          - cell "Brunch" [ref=f2e415]
                        - row [ref=f2e416]:
                          - cell "Adama Diouf" [ref=f2e417]
                          - cell "Brunch" [ref=f2e418]
                        - row [ref=f2e419]:
                          - cell "Awa Sow" [ref=f2e420]
                          - cell "Brunch" [ref=f2e421]
                        - row [ref=f2e422]:
                          - cell "Awa Sow" [ref=f2e423]
                          - cell "Brunch" [ref=f2e424]
                        - row [ref=f2e425]:
                          - cell "Awa Sow" [ref=f2e426]
                          - cell "Brunch" [ref=f2e427]
                        - row [ref=f2e428]:
                          - cell "Awa Sow" [ref=f2e429]
                          - cell "Brunch" [ref=f2e430]
                        - row [ref=f2e431]:
                          - cell "Awa Sow" [ref=f2e432]
                          - cell "Brunch" [ref=f2e433]
                        - row [ref=f2e434]:
                          - cell "Awa Sow" [ref=f2e435]
                          - cell "Brunch" [ref=f2e436]
                        - row [ref=f2e437]:
                          - cell "Awa Sow" [ref=f2e438]
                          - cell "Brunch" [ref=f2e439]
                        - row [ref=f2e440]:
                          - cell "Awa Sow" [ref=f2e441]
                          - cell "Brunch" [ref=f2e442]
                        - row [ref=f2e443]:
                          - cell "Awa Sow" [ref=f2e444]
                          - cell "Brunch" [ref=f2e445]
                        - row [ref=f2e446]:
                          - cell "Awa Sow" [ref=f2e447]
                          - cell "Brunch" [ref=f2e448]
                        - row [ref=f2e449]:
                          - cell "Awa Sow" [ref=f2e450]
                          - cell "Brunch" [ref=f2e451]
                        - row [ref=f2e452]:
                          - cell "Awa Sow" [ref=f2e453]
                          - cell "Brunch" [ref=f2e454]
                        - row [ref=f2e455]:
                          - cell "Awa Sow" [ref=f2e456]
                          - cell "Brunch" [ref=f2e457]
                        - row [ref=f2e458]:
                          - cell "Awa Sow" [ref=f2e459]
                          - cell "Brunch" [ref=f2e460]
                        - row [ref=f2e461]:
                          - cell "Awa Sow" [ref=f2e462]
                          - cell "Brunch" [ref=f2e463]
                - region [ref=f2e464]:
                  - generic [ref=f2e466]:
                    - heading "Export des participants" [level=2] [ref=f2e467]
                    - paragraph [ref=f2e468]: "Fichier CSV : nom, catégorie, origine, statut du billet, heure d’entrée, zone et porte. Aucune donnée de paiement ni numéro de billet."
                  - generic [ref=f2e469]:
                    - generic [ref=f2e470] [cursor=pointer]:
                      - checkbox "Inclure le téléphone et l’email des participants Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés." [ref=f2e471]
                      - generic [ref=f2e472]:
                        - text: Inclure le téléphone et l’email des participants
                        - generic [ref=f2e473]: Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés.
                    - generic [ref=f2e474]:
                      - button "Exporter les participants" [ref=f2e475] [cursor=pointer]
                      - generic [ref=f2e481]: CSV compatible tableur (UTF-8)
  - alert [ref=f2e485]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-cloture (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```