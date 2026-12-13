# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> mes-billets — Mes billets
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de mes-billets (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - link "Portefeuille" [ref=f2e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e24]:
        - button "Notifications, 13 non lues" [ref=f2e26] [cursor=pointer]:
          - generic [ref=f2e30]: "13"
        - button "Fatou Mbaye" [ref=f2e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e33]: FM
    - main [ref=f2e37]:
      - generic [ref=f2e39]:
        - generic [ref=f2e41]:
          - generic [ref=f2e42]:
            - status [ref=f2e44]: En direct
            - heading "Mes billets" [level=1] [ref=f2e46]
            - paragraph [ref=f2e47]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
          - generic [ref=f2e48]:
            - link "Mes billets sans réseau" [ref=f2e49] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=f2e57] [cursor=pointer]
            - link "Réserver un billet" [ref=f2e63] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=f2e70]:
          - tab "À venir" [selected] [ref=f2e71] [cursor=pointer]
          - tab "Tous mes billets" [ref=f2e73] [cursor=pointer]
          - tab "Historique" [ref=f2e75] [cursor=pointer]
          - tab "Billets reçus , 1" [ref=f2e77] [cursor=pointer]:
            - generic [ref=f2e78]: Billets reçus
            - generic [ref=f2e79]:
              - generic [ref=f2e80]: ","
              - text: "1"
        - tabpanel "À venir" [ref=f2e81]:
          - region "Billets à venir" [ref=f2e82]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=f2e83]':
              - listitem [ref=f2e84]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f2e86]:
                  - generic [ref=f2e87]:
                    - generic [ref=f2e88]:
                      - generic [ref=f2e91]:
                        - paragraph [ref=f2e92]:
                          - generic [ref=f2e93]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f2e94]
                        - paragraph [ref=f2e95]: Baobab Scène
                      - generic [ref=f2e96]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e97]': Valable
                        - generic [ref=f2e100]: Dans 32 min
                    - generic [ref=f2e107]:
                      - generic [ref=f2e108]:
                        - generic [ref=f2e109]:
                          - term [ref=f2e110]: Date
                          - definition [ref=f2e111]: 13 DÉC 2026
                        - generic [ref=f2e112]:
                          - term [ref=f2e113]: Heure d’accès
                          - definition [ref=f2e114]: 17:45
                        - generic [ref=f2e115]:
                          - term [ref=f2e116]: Lieu
                          - definition [ref=f2e117]: Esplanade de la Corniche Ouest
                        - generic [ref=f2e118]:
                          - term [ref=f2e119]: Prix
                          - definition [ref=f2e120]: 5 000 F CFA
                        - generic [ref=f2e121]:
                          - term [ref=f2e122]: Frais de service
                          - definition [ref=f2e123]: 250 F CFA
                      - link "Reçu" [ref=f2e124] [cursor=pointer]:
                        - /url: /recu/8d3b6242-2f5c-4ee9-bf2c-341e6044bc5e
                      - generic [ref=f2e125]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e126] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e127]
                        - paragraph [ref=f2e130]:
                          - generic [ref=f2e131]: "Numéro du billet :"
                          - text: TCK-20261213-73D7FA0DFD
                        - paragraph [ref=f2e132]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e133]:
                          - generic [ref=f2e134]:
                            - generic [ref=f2e135]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e137]:
                              - generic [aria-hidden] [ref=f2e138]: 8 s
                              - generic [ref=f2e139]: Nouveau code dans 8 secondes
                          - paragraph [ref=f2e140]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e141]:
                            - generic [ref=f2e146]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e148]:
                          - generic [ref=f2e151]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f2e152]:
                          - generic [ref=f2e156]: Billet authentique, émis par Event Village
                  - generic [ref=f2e157]:
                    - button "Transférer" [ref=f2e158] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e164] [cursor=pointer]:
                      - generic [ref=f2e168]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e169] [cursor=pointer]:
                      - generic [ref=f2e177]: Lien
                    - button "Télécharger le billet en PDF" [ref=f2e178] [cursor=pointer]:
                      - generic [ref=f2e183]: PDF
                    - group "Ajouter à mon agenda" [ref=f2e184]:
                      - button "Ajouter à mon agenda" [ref=f2e185] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e190] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e192] [cursor=pointer]
              - listitem [ref=f2e198]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=f2e200]:
                  - generic [ref=f2e201]:
                    - generic [ref=f2e202]:
                      - generic [ref=f2e205]:
                        - paragraph [ref=f2e206]:
                          - generic [ref=f2e207]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=f2e208]
                        - paragraph [ref=f2e209]: Baobab Scène
                      - generic [ref=f2e210]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e211]': Valable
                        - generic [ref=f2e214]: Dans 19 h 47 min
                    - generic [ref=f2e221]:
                      - generic [ref=f2e222]:
                        - generic [ref=f2e223]:
                          - term [ref=f2e224]: Date
                          - definition [ref=f2e225]: 14 DÉC 2026
                        - generic [ref=f2e226]:
                          - term [ref=f2e227]: Heure d’accès
                          - definition [ref=f2e228]: 13:00
                        - generic [ref=f2e229]:
                          - term [ref=f2e230]: Lieu
                          - definition [ref=f2e231]: Place du Gouvernement
                        - generic [ref=f2e232]:
                          - term [ref=f2e233]: Prix
                          - definition [ref=f2e234]: 6 000 F CFA
                        - generic [ref=f2e235]:
                          - term [ref=f2e236]: Frais de service
                          - definition [ref=f2e237]: 300 F CFA
                      - link "Reçu" [ref=f2e238] [cursor=pointer]:
                        - /url: /recu/6eb12484-88c4-4554-ad4b-ecb8c6a4209f
                      - generic [ref=f2e239]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e240] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e241]
                        - paragraph [ref=f2e244]:
                          - generic [ref=f2e245]: "Numéro du billet :"
                          - text: TCK-20261213-3DA3ED0E20
                        - paragraph [ref=f2e246]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e247]:
                          - generic [ref=f2e248]:
                            - generic [ref=f2e249]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e251]:
                              - generic [aria-hidden] [ref=f2e252]: 8 s
                              - generic [ref=f2e253]: Nouveau code dans 8 secondes
                          - paragraph [ref=f2e254]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e255]:
                            - generic [ref=f2e260]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e262]:
                          - generic [ref=f2e265]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f2e266]:
                          - generic [ref=f2e270]: Billet authentique, émis par Event Village
                  - generic [ref=f2e271]:
                    - button "Transférer" [ref=f2e272] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e278] [cursor=pointer]:
                      - generic [ref=f2e282]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e283] [cursor=pointer]:
                      - generic [ref=f2e291]: Lien
                    - button "Télécharger le billet en PDF" [ref=f2e292] [cursor=pointer]:
                      - generic [ref=f2e297]: PDF
                    - group "Ajouter à mon agenda" [ref=f2e298]:
                      - button "Ajouter à mon agenda" [ref=f2e299] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e304] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e306] [cursor=pointer]
              - listitem [ref=f2e312]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=f2e314]:
                  - generic [ref=f2e315]:
                    - generic [ref=f2e316]:
                      - generic [ref=f2e319]:
                        - paragraph [ref=f2e320]:
                          - generic [ref=f2e321]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f2e322]
                        - paragraph [ref=f2e323]: Baobab Scène
                      - generic [ref=f2e324]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e325]': Valable
                        - generic [ref=f2e328]: Dans 12 jours
                    - generic [ref=f2e335]:
                      - generic [ref=f2e336]:
                        - generic [ref=f2e337]:
                          - term [ref=f2e338]: Date
                          - definition [ref=f2e339]: 25 DÉC 2026
                        - generic [ref=f2e340]:
                          - term [ref=f2e341]: Heure d’accès
                          - definition [ref=f2e342]: 18:00
                        - generic [ref=f2e343]:
                          - term [ref=f2e344]: Lieu
                          - definition [ref=f2e345]: Quai des Pêcheurs
                        - generic [ref=f2e346]:
                          - term [ref=f2e347]: Prix
                          - definition [ref=f2e348]: 7 500 F CFA
                        - generic [ref=f2e349]:
                          - term [ref=f2e350]: Frais de service
                          - definition [ref=f2e351]: 375 F CFA
                      - link "Reçu" [ref=f2e352] [cursor=pointer]:
                        - /url: /recu/92a8f5c8-4b32-4b65-b62a-1a1066f10a38
                      - generic [ref=f2e353]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e354] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e355]
                        - paragraph [ref=f2e358]:
                          - generic [ref=f2e359]: "Numéro du billet :"
                          - text: TCK-20261213-A4B8142DEB
                        - paragraph [ref=f2e360]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e361]:
                          - generic [ref=f2e362]:
                            - generic [ref=f2e363]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e365]:
                              - generic [aria-hidden] [ref=f2e366]: 8 s
                              - generic [ref=f2e367]: Nouveau code dans 8 secondes
                          - paragraph [ref=f2e368]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e369]:
                            - generic [ref=f2e374]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e376]:
                          - generic [ref=f2e380]: Disponible sans réseau à partir du jeu. 24 déc. 2026 à 18:00
                        - paragraph [ref=f2e381]:
                          - generic [ref=f2e385]: Billet authentique, émis par Event Village
                  - generic [ref=f2e386]:
                    - button "Transférer" [ref=f2e387] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e393] [cursor=pointer]:
                      - generic [ref=f2e397]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e398] [cursor=pointer]:
                      - generic [ref=f2e406]: Lien
                    - button "Télécharger le billet en PDF" [ref=f2e407] [cursor=pointer]:
                      - generic [ref=f2e412]: PDF
                    - group "Ajouter à mon agenda" [ref=f2e413]:
                      - button "Ajouter à mon agenda" [ref=f2e414] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e419] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e421] [cursor=pointer]
        - status [ref=f2e427]
  - contentinfo [ref=f2e429]:
    - heading "Pied de page" [level=2] [ref=f2e430]
    - generic [ref=f2e431]:
      - generic [ref=f2e432]:
        - paragraph [ref=f2e433]: Event Village
        - paragraph [ref=f2e434]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e435]:
        - paragraph [ref=f2e436]: Sortir
        - list [ref=f2e437]:
          - listitem [ref=f2e438]:
            - link "Explorer les événements" [ref=f2e439] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e440]:
            - link "Aujourd’hui" [ref=f2e441] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e442]:
            - link "Ce week-end" [ref=f2e443] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e444]:
            - link "Événements gratuits" [ref=f2e445] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e446]:
        - paragraph [ref=f2e447]: Services
        - list [ref=f2e448]:
          - listitem [ref=f2e449]:
            - link "Billetterie" [ref=f2e450] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e451]:
            - link "Salles de fête" [ref=f2e452] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e453]:
            - link "Restaurants et tables" [ref=f2e454] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e455]:
        - paragraph [ref=f2e456]: Mon compte
        - list [ref=f2e457]:
          - listitem [ref=f2e458]:
            - link "Mes billets" [ref=f2e459] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e460]:
            - link "Mes commandes" [ref=f2e461] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e462]:
            - link "Notifications" [ref=f2e463] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e464]:
            - link "Mon profil" [ref=f2e465] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e466]:
        - paragraph [ref=f2e467]: Professionnels
        - list [ref=f2e468]:
          - listitem [ref=f2e469]:
            - link "Vendre mes billets" [ref=f2e470] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e471]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e472] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e473]:
        - paragraph [ref=f2e474]: Event Village
        - list [ref=f2e475]:
          - listitem [ref=f2e476]:
            - link "Aide et contact" [ref=f2e477] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e478]:
            - link "Conditions générales" [ref=f2e479] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e480]:
            - link "Confidentialité" [ref=f2e481] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e482]:
            - link "Mentions légales" [ref=f2e483] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e484]: Event Village, 2026. Tous droits réservés.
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
      |                                                                                        ^ Error: contrôles responsive de mes-billets (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```