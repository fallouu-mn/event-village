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
+ Received  + 6

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - generic [ref=f2e6]:
          - link "Event Village, accueil" [ref=f2e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f2e9]: Event Village
          - navigation "Rubriques" [ref=f2e14]:
            - link "Accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f2e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f2e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e24]: "Rechercher :"
          - generic [ref=f2e25]: Artiste, lieu, salle…
        - generic [ref=f2e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e28] [cursor=pointer]':
            - generic [ref=f2e29]: "Mode d'affichage :"
            - generic [ref=f2e30]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=f2e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e41]: "13"
          - button "Mon compte" [ref=f2e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e44]: FM
    - main [ref=f2e46]:
      - generic [ref=f2e48]:
        - generic [ref=f2e50]:
          - generic [ref=f2e51]:
            - heading "Mes billets" [level=1] [ref=f2e52]
            - paragraph [ref=f2e53]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=f2e54]:
            - link "Mes billets sans réseau" [ref=f2e55] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=f2e63] [cursor=pointer]
            - link "Réserver un billet" [ref=f2e69] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=f2e76]:
          - tab "À venir , 3" [selected] [ref=f2e77] [cursor=pointer]:
            - generic [ref=f2e78]: À venir
            - generic [ref=f2e79]:
              - generic [ref=f2e80]: ","
              - text: "3"
          - tab "Tous mes billets" [ref=f2e81] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e83]: "00"
          - tab "Historique" [ref=f2e84] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e86]: "00"
          - tab "Billets reçus , 1" [ref=f2e87] [cursor=pointer]:
            - generic [ref=f2e88]: Billets reçus
            - generic [ref=f2e89]:
              - generic [ref=f2e90]: ","
              - text: "1"
        - tabpanel "À venir , 3" [ref=f2e91]:
          - region "Billets à venir" [ref=f2e92]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=f2e93]':
              - listitem [ref=f2e94]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f2e96]:
                  - generic [ref=f2e97]:
                    - generic [ref=f2e98]:
                      - generic [ref=f2e102]:
                        - paragraph [ref=f2e103]:
                          - generic [ref=f2e104]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f2e105]
                        - paragraph [ref=f2e106]: Baobab Scène
                      - generic [ref=f2e107]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e108]': Valable
                        - generic [ref=f2e111]: Dans 27 min
                    - generic [ref=f2e118]:
                      - generic [ref=f2e119]:
                        - generic [ref=f2e120]:
                          - term [ref=f2e121]: Date
                          - definition [ref=f2e122]: 16 DÉC 2026
                        - generic [ref=f2e123]:
                          - term [ref=f2e124]: Heure d’accès
                          - definition [ref=f2e125]: 15:30
                        - generic [ref=f2e126]:
                          - term [ref=f2e127]: Lieu
                          - definition [ref=f2e128]: Esplanade de la Corniche Ouest
                        - generic [ref=f2e129]:
                          - term [ref=f2e130]: Prix
                          - definition [ref=f2e131]: 5 000 F CFA
                        - generic [ref=f2e132]:
                          - term [ref=f2e133]: Frais de service
                          - definition [ref=f2e134]: 250 F CFA
                      - link "Reçu" [ref=f2e135] [cursor=pointer]:
                        - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                      - generic [ref=f2e136]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e137] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e138]
                        - paragraph [ref=f2e141]:
                          - generic [ref=f2e142]: "Numéro du billet :"
                          - text: TCK-20261216-DE81CC5233
                        - paragraph [ref=f2e143]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e144]:
                          - generic [ref=f2e145]:
                            - generic [ref=f2e146]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e148]:
                              - generic [aria-hidden] [ref=f2e149]: 18 s
                              - generic [ref=f2e150]: Nouveau code dans 18 secondes
                          - paragraph [ref=f2e151]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e152]:
                            - generic [ref=f2e157]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e159]:
                          - generic [ref=f2e162]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f2e163]:
                          - generic [ref=f2e167]: Billet authentique, émis par Event Village
                  - generic [ref=f2e168]:
                    - button "Transférer" [ref=f2e169] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e175] [cursor=pointer]:
                      - generic [ref=f2e179]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e180] [cursor=pointer]:
                      - generic [ref=f2e188]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f2e189] [cursor=pointer]':
                      - generic [ref=f2e194]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f2e195]:
                      - button "Ajouter à mon agenda" [ref=f2e196] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e201] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e203] [cursor=pointer]
              - listitem [ref=f2e209]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=f2e211]:
                  - generic [ref=f2e212]:
                    - generic [ref=f2e213]:
                      - generic [ref=f2e217]:
                        - paragraph [ref=f2e218]:
                          - generic [ref=f2e219]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=f2e220]
                        - paragraph [ref=f2e221]: Baobab Scène
                      - generic [ref=f2e222]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e223]': Valable
                        - generic [ref=f2e226]: Dans 19 h 42 min
                    - generic [ref=f2e233]:
                      - generic [ref=f2e234]:
                        - generic [ref=f2e235]:
                          - term [ref=f2e236]: Date
                          - definition [ref=f2e237]: 17 DÉC 2026
                        - generic [ref=f2e238]:
                          - term [ref=f2e239]: Heure d’accès
                          - definition [ref=f2e240]: 10:45
                        - generic [ref=f2e241]:
                          - term [ref=f2e242]: Lieu
                          - definition [ref=f2e243]: Place du Gouvernement
                        - generic [ref=f2e244]:
                          - term [ref=f2e245]: Prix
                          - definition [ref=f2e246]: 6 000 F CFA
                        - generic [ref=f2e247]:
                          - term [ref=f2e248]: Frais de service
                          - definition [ref=f2e249]: 300 F CFA
                      - link "Reçu" [ref=f2e250] [cursor=pointer]:
                        - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
                      - generic [ref=f2e251]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e252] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e253]
                        - paragraph [ref=f2e256]:
                          - generic [ref=f2e257]: "Numéro du billet :"
                          - text: TCK-20261216-4794E523EE
                        - paragraph [ref=f2e258]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e259]:
                          - generic [ref=f2e260]:
                            - generic [ref=f2e261]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e263]:
                              - generic [aria-hidden] [ref=f2e264]: 18 s
                              - generic [ref=f2e265]: Nouveau code dans 18 secondes
                          - paragraph [ref=f2e266]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e267]:
                            - generic [ref=f2e272]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e274]:
                          - generic [ref=f2e277]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f2e278]:
                          - generic [ref=f2e282]: Billet authentique, émis par Event Village
                  - generic [ref=f2e283]:
                    - button "Transférer" [ref=f2e284] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e290] [cursor=pointer]:
                      - generic [ref=f2e294]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e295] [cursor=pointer]:
                      - generic [ref=f2e303]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f2e304] [cursor=pointer]':
                      - generic [ref=f2e309]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f2e310]:
                      - button "Ajouter à mon agenda" [ref=f2e311] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e316] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e318] [cursor=pointer]
              - listitem [ref=f2e324]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=f2e326]:
                  - generic [ref=f2e327]:
                    - generic [ref=f2e328]:
                      - generic [ref=f2e332]:
                        - paragraph [ref=f2e333]:
                          - generic [ref=f2e334]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f2e335]
                        - paragraph [ref=f2e336]: Baobab Scène
                      - generic [ref=f2e337]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f2e338]': Valable
                        - generic [ref=f2e341]: Dans 12 jours et 2 h
                    - generic [ref=f2e348]:
                      - generic [ref=f2e349]:
                        - generic [ref=f2e350]:
                          - term [ref=f2e351]: Date
                          - definition [ref=f2e352]: 28 DÉC 2026
                        - generic [ref=f2e353]:
                          - term [ref=f2e354]: Heure d’accès
                          - definition [ref=f2e355]: 18:00
                        - generic [ref=f2e356]:
                          - term [ref=f2e357]: Lieu
                          - definition [ref=f2e358]: Quai des Pêcheurs
                        - generic [ref=f2e359]:
                          - term [ref=f2e360]: Prix
                          - definition [ref=f2e361]: 7 500 F CFA
                        - generic [ref=f2e362]:
                          - term [ref=f2e363]: Frais de service
                          - definition [ref=f2e364]: 375 F CFA
                      - link "Reçu" [ref=f2e365] [cursor=pointer]:
                        - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
                      - generic [ref=f2e366]:
                        - button "Agrandir le QR code en plein écran" [ref=f2e367] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f2e368]
                        - paragraph [ref=f2e371]:
                          - generic [ref=f2e372]: "Numéro du billet :"
                          - text: TCK-20261216-009EA9C232
                        - paragraph [ref=f2e373]: Touchez le QR pour l’agrandir.
                        - generic [ref=f2e374]:
                          - generic [ref=f2e375]:
                            - generic [ref=f2e376]: Code renouvelé toutes les 20 s
                            - generic [ref=f2e378]:
                              - generic [aria-hidden] [ref=f2e379]: 18 s
                              - generic [ref=f2e380]: Nouveau code dans 18 secondes
                          - paragraph [ref=f2e381]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f2e382]:
                            - generic [ref=f2e387]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f2e389]:
                          - generic [ref=f2e393]: Disponible sans réseau à partir du dim. 27 déc. 2026 à 18:00
                        - paragraph [ref=f2e394]:
                          - generic [ref=f2e398]: Billet authentique, émis par Event Village
                  - generic [ref=f2e399]:
                    - button "Transférer" [ref=f2e400] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f2e406] [cursor=pointer]:
                      - generic [ref=f2e410]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f2e411] [cursor=pointer]:
                      - generic [ref=f2e419]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f2e420] [cursor=pointer]':
                      - generic [ref=f2e425]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f2e426]:
                      - button "Ajouter à mon agenda" [ref=f2e427] [cursor=pointer]
                      - button "Google Agenda" [ref=f2e432] [cursor=pointer]
                    - button "Aide au transfert" [ref=f2e434] [cursor=pointer]
        - status [ref=f2e440]
  - contentinfo [ref=f2e442]:
    - heading "Pied de page" [level=2] [ref=f2e443]
    - generic [ref=f2e444]:
      - generic [ref=f2e445]:
        - paragraph [ref=f2e446]: Event Village
        - paragraph [ref=f2e447]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e448]:
        - paragraph [ref=f2e449]: Sortir
        - list [ref=f2e450]:
          - listitem [ref=f2e451]:
            - link "Explorer" [ref=f2e452] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e453]:
            - link "Ce week-end" [ref=f2e454] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e455]:
            - link "Gratuits" [ref=f2e456] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e457]:
        - paragraph [ref=f2e458]: Réserver
        - list [ref=f2e459]:
          - listitem [ref=f2e460]:
            - link "Salles de fête" [ref=f2e461] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e462]:
            - link "Restaurants et tables" [ref=f2e463] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e464]:
        - paragraph [ref=f2e465]: Professionnels
        - list [ref=f2e466]:
          - listitem [ref=f2e467]:
            - link "Vendre mes billets" [ref=f2e468] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e469]:
            - link "Proposer ma salle" [ref=f2e470] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e471]:
        - paragraph [ref=f2e472]: Aide
        - list [ref=f2e473]:
          - listitem [ref=f2e474]:
            - link "Aide et contact" [ref=f2e475] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e477]:
            - link "Conditions" [ref=f2e478] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e479]:
            - link "Confidentialité" [ref=f2e480] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e481]:
            - link "Mentions légales" [ref=f2e482] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e483]:
      - generic [ref=f2e484]: © Event Village 2026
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
      |                                                                                        ^ Error: contrôles responsive de mes-billets (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```