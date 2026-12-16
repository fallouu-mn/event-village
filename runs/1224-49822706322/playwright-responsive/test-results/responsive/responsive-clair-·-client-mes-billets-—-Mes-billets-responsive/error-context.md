# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> mes-billets — Mes billets
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de mes-billets (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=f5e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e41]: "13"
          - button "Mon compte" [ref=f5e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e44]: FM
    - main [ref=f5e46]:
      - generic [ref=f5e48]:
        - generic [ref=f5e50]:
          - generic [ref=f5e51]:
            - heading "Mes billets" [level=1] [ref=f5e52]
            - paragraph [ref=f5e53]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=f5e54]:
            - link "Mes billets sans réseau" [ref=f5e55] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=f5e63] [cursor=pointer]
            - link "Réserver un billet" [ref=f5e69] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=f5e76]:
          - tab "À venir , 3" [selected] [ref=f5e77] [cursor=pointer]:
            - generic [ref=f5e78]: À venir
            - generic [ref=f5e79]:
              - generic [ref=f5e80]: ","
              - text: "3"
          - tab "Tous mes billets" [ref=f5e81] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e83]: "00"
          - tab "Historique" [ref=f5e84] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e86]: "00"
          - tab "Billets reçus , 1" [ref=f5e87] [cursor=pointer]:
            - generic [ref=f5e88]: Billets reçus
            - generic [ref=f5e89]:
              - generic [ref=f5e90]: ","
              - text: "1"
        - tabpanel "À venir , 3" [ref=f5e91]:
          - region "Billets à venir" [ref=f5e92]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=f5e93]':
              - listitem [ref=f5e94]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f5e96]:
                  - generic [ref=f5e97]:
                    - generic [ref=f5e98]:
                      - generic [ref=f5e102]:
                        - paragraph [ref=f5e103]:
                          - generic [ref=f5e104]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e105]
                        - paragraph [ref=f5e106]: Baobab Scène
                      - generic [ref=f5e107]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e108]': Valable
                        - generic [ref=f5e111]: Dans 37 min
                    - generic [ref=f5e118]:
                      - generic [ref=f5e119]:
                        - generic [ref=f5e120]:
                          - term [ref=f5e121]: Date
                          - definition [ref=f5e122]: 16 DÉC 2026
                        - generic [ref=f5e123]:
                          - term [ref=f5e124]: Heure d’accès
                          - definition [ref=f5e125]: 15:30
                        - generic [ref=f5e126]:
                          - term [ref=f5e127]: Lieu
                          - definition [ref=f5e128]: Esplanade de la Corniche Ouest
                        - generic [ref=f5e129]:
                          - term [ref=f5e130]: Prix
                          - definition [ref=f5e131]: 5 000 F CFA
                        - generic [ref=f5e132]:
                          - term [ref=f5e133]: Frais de service
                          - definition [ref=f5e134]: 250 F CFA
                      - link "Reçu" [ref=f5e135] [cursor=pointer]:
                        - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                      - generic [ref=f5e136]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e137] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e138]
                        - paragraph [ref=f5e141]:
                          - generic [ref=f5e142]: "Numéro du billet :"
                          - text: TCK-20261216-DE81CC5233
                        - paragraph [ref=f5e143]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e144]:
                          - generic [ref=f5e145]:
                            - generic [ref=f5e146]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e148]:
                              - generic [aria-hidden] [ref=f5e149]: 7 s
                              - generic [ref=f5e150]: Nouveau code dans 7 secondes
                          - paragraph [ref=f5e151]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e152]:
                            - generic [ref=f5e157]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e159]:
                          - generic [ref=f5e162]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e163]:
                          - generic [ref=f5e167]: Billet authentique, émis par Event Village
                  - generic [ref=f5e168]:
                    - button "Transférer" [ref=f5e169] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e175] [cursor=pointer]:
                      - generic [ref=f5e179]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e180] [cursor=pointer]:
                      - generic [ref=f5e188]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e189] [cursor=pointer]':
                      - generic [ref=f5e194]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e195]:
                      - button "Ajouter à mon agenda" [ref=f5e196] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e201] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e203] [cursor=pointer]
              - listitem [ref=f5e209]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=f5e211]:
                  - generic [ref=f5e212]:
                    - generic [ref=f5e213]:
                      - generic [ref=f5e217]:
                        - paragraph [ref=f5e218]:
                          - generic [ref=f5e219]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=f5e220]
                        - paragraph [ref=f5e221]: Baobab Scène
                      - generic [ref=f5e222]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e223]': Valable
                        - generic [ref=f5e226]: Dans 19 h 52 min
                    - generic [ref=f5e233]:
                      - generic [ref=f5e234]:
                        - generic [ref=f5e235]:
                          - term [ref=f5e236]: Date
                          - definition [ref=f5e237]: 17 DÉC 2026
                        - generic [ref=f5e238]:
                          - term [ref=f5e239]: Heure d’accès
                          - definition [ref=f5e240]: 10:45
                        - generic [ref=f5e241]:
                          - term [ref=f5e242]: Lieu
                          - definition [ref=f5e243]: Place du Gouvernement
                        - generic [ref=f5e244]:
                          - term [ref=f5e245]: Prix
                          - definition [ref=f5e246]: 6 000 F CFA
                        - generic [ref=f5e247]:
                          - term [ref=f5e248]: Frais de service
                          - definition [ref=f5e249]: 300 F CFA
                      - link "Reçu" [ref=f5e250] [cursor=pointer]:
                        - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
                      - generic [ref=f5e251]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e252] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e253]
                        - paragraph [ref=f5e256]:
                          - generic [ref=f5e257]: "Numéro du billet :"
                          - text: TCK-20261216-4794E523EE
                        - paragraph [ref=f5e258]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e259]:
                          - generic [ref=f5e260]:
                            - generic [ref=f5e261]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e263]:
                              - generic [aria-hidden] [ref=f5e264]: 7 s
                              - generic [ref=f5e265]: Nouveau code dans 7 secondes
                          - paragraph [ref=f5e266]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e267]:
                            - generic [ref=f5e272]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e274]:
                          - generic [ref=f5e277]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=f5e278]:
                          - generic [ref=f5e282]: Billet authentique, émis par Event Village
                  - generic [ref=f5e283]:
                    - button "Transférer" [ref=f5e284] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e290] [cursor=pointer]:
                      - generic [ref=f5e294]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e295] [cursor=pointer]:
                      - generic [ref=f5e303]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e304] [cursor=pointer]':
                      - generic [ref=f5e309]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e310]:
                      - button "Ajouter à mon agenda" [ref=f5e311] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e316] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e318] [cursor=pointer]
              - listitem [ref=f5e324]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=f5e326]:
                  - generic [ref=f5e327]:
                    - generic [ref=f5e328]:
                      - generic [ref=f5e332]:
                        - paragraph [ref=f5e333]:
                          - generic [ref=f5e334]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f5e335]
                        - paragraph [ref=f5e336]: Baobab Scène
                      - generic [ref=f5e337]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e338]': Valable
                        - generic [ref=f5e341]: Dans 12 jours et 3 h
                    - generic [ref=f5e348]:
                      - generic [ref=f5e349]:
                        - generic [ref=f5e350]:
                          - term [ref=f5e351]: Date
                          - definition [ref=f5e352]: 28 DÉC 2026
                        - generic [ref=f5e353]:
                          - term [ref=f5e354]: Heure d’accès
                          - definition [ref=f5e355]: 18:00
                        - generic [ref=f5e356]:
                          - term [ref=f5e357]: Lieu
                          - definition [ref=f5e358]: Quai des Pêcheurs
                        - generic [ref=f5e359]:
                          - term [ref=f5e360]: Prix
                          - definition [ref=f5e361]: 7 500 F CFA
                        - generic [ref=f5e362]:
                          - term [ref=f5e363]: Frais de service
                          - definition [ref=f5e364]: 375 F CFA
                      - link "Reçu" [ref=f5e365] [cursor=pointer]:
                        - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
                      - generic [ref=f5e366]:
                        - button "Agrandir le QR code en plein écran" [ref=f5e367] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=f5e368]
                        - paragraph [ref=f5e371]:
                          - generic [ref=f5e372]: "Numéro du billet :"
                          - text: TCK-20261216-009EA9C232
                        - paragraph [ref=f5e373]: Touchez le QR pour l’agrandir.
                        - generic [ref=f5e374]:
                          - generic [ref=f5e375]:
                            - generic [ref=f5e376]: Code renouvelé toutes les 20 s
                            - generic [ref=f5e378]:
                              - generic [aria-hidden] [ref=f5e379]: 6 s
                              - generic [ref=f5e380]: Nouveau code dans 6 secondes
                          - paragraph [ref=f5e381]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=f5e382]:
                            - generic [ref=f5e387]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=f5e389]:
                          - generic [ref=f5e393]: Disponible sans réseau à partir du dim. 27 déc. 2026 à 18:00
                        - paragraph [ref=f5e394]:
                          - generic [ref=f5e398]: Billet authentique, émis par Event Village
                  - generic [ref=f5e399]:
                    - button "Transférer" [ref=f5e400] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e406] [cursor=pointer]:
                      - generic [ref=f5e410]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=f5e411] [cursor=pointer]:
                      - generic [ref=f5e419]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=f5e420] [cursor=pointer]':
                      - generic [ref=f5e425]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=f5e426]:
                      - button "Ajouter à mon agenda" [ref=f5e427] [cursor=pointer]
                      - button "Google Agenda" [ref=f5e432] [cursor=pointer]
                    - button "Aide au transfert" [ref=f5e434] [cursor=pointer]
        - status [ref=f5e440]
  - contentinfo [ref=f5e442]:
    - heading "Pied de page" [level=2] [ref=f5e443]
    - generic [ref=f5e444]:
      - generic [ref=f5e445]:
        - paragraph [ref=f5e446]: Event Village
        - paragraph [ref=f5e447]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e448]:
        - paragraph [ref=f5e449]: Sortir
        - list [ref=f5e450]:
          - listitem [ref=f5e451]:
            - link "Explorer" [ref=f5e452] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e453]:
            - link "Ce week-end" [ref=f5e454] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e455]:
            - link "Gratuits" [ref=f5e456] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e457]:
        - paragraph [ref=f5e458]: Réserver
        - list [ref=f5e459]:
          - listitem [ref=f5e460]:
            - link "Salles de fête" [ref=f5e461] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e462]:
            - link "Restaurants et tables" [ref=f5e463] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e464]:
        - paragraph [ref=f5e465]: Professionnels
        - list [ref=f5e466]:
          - listitem [ref=f5e467]:
            - link "Vendre mes billets" [ref=f5e468] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e469]:
            - link "Proposer ma salle" [ref=f5e470] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e471]:
        - paragraph [ref=f5e472]: Aide
        - list [ref=f5e473]:
          - listitem [ref=f5e474]:
            - link "Aide et contact" [ref=f5e475] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e477]:
            - link "Conditions" [ref=f5e478] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e479]:
            - link "Confidentialité" [ref=f5e480] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e481]:
            - link "Mentions légales" [ref=f5e482] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e483]:
      - generic [ref=f5e484]: © Event Village 2026
  - alert [ref=f5e485]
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
      |                                                                                        ^ Error: contrôles responsive de mes-billets (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```