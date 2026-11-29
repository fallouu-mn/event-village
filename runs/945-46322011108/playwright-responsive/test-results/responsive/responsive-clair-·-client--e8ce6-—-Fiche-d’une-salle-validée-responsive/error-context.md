# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> salles-fiche — Fiche d’une salle validée
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de salles-fiche (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur salles-fiche à 768 px : exception sur /halls/38415bcc-e806-4953-b527-926f8c96f70f : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Commandes" [ref=f5e17] [cursor=pointer]:
            - /url: /orders
          - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e20] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e25]:
        - button "Notifications, 13 non lues" [ref=f5e27] [cursor=pointer]:
          - generic [ref=f5e31]: "13"
        - button "Fatou Mbaye" [ref=f5e33] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e34]: FM
    - main [ref=f5e38]:
      - generic [ref=f5e40]:
        - link "Toutes les salles" [ref=f5e41] [cursor=pointer]:
          - /url: /halls
        - generic [ref=f5e46]:
          - article [ref=f5e47]:
            - region "Photos de la salle Salle des Fromagers" [ref=f5e48]:
              - generic [ref=f5e49]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=f5e51]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=f5e52]
                - button "Voir les photos en plein écran" [ref=f5e54] [cursor=pointer]
            - generic [ref=f5e61]:
              - heading "Salle des Fromagers" [level=1] [ref=f5e62]
              - paragraph [ref=f5e63]:
                - generic [ref=f5e67]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=f5e68]: Proposée par Baobab Scène
            - list "L’essentiel" [ref=f5e69]:
              - listitem [ref=f5e70]:
                - generic [ref=f5e77]:
                  - paragraph [ref=f5e78]: Jusqu’à 350 invités
                  - paragraph [ref=f5e79]: Capacité indiquée par la salle
              - listitem [ref=f5e80]:
                - generic [ref=f5e85]:
                  - paragraph [ref=f5e86]: 450 000 F CFA par jour
                  - paragraph [ref=f5e87]: ou 60 000 F CFA par heure
            - region [ref=f5e88]:
              - heading "À propos de la salle" [level=2] [ref=f5e89]
              - paragraph [ref=f5e90]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=f5e91]:
              - heading "Équipements" [level=2] [ref=f5e92]
              - list [ref=f5e93]:
                - listitem [ref=f5e94]:
                  - generic [ref=f5e97]: Climatisation
                - listitem [ref=f5e98]:
                  - generic [ref=f5e101]: Sonorisation
                - listitem [ref=f5e102]:
                  - generic [ref=f5e105]: Scène
                - listitem [ref=f5e106]:
                  - generic [ref=f5e109]: Piste de danse
                - listitem [ref=f5e110]:
                  - generic [ref=f5e113]: Cuisine équipée
                - listitem [ref=f5e114]:
                  - generic [ref=f5e117]: Parking surveillé
                - listitem [ref=f5e118]:
                  - generic [ref=f5e121]: Groupe électrogène
                - listitem [ref=f5e122]:
                  - generic [ref=f5e125]: Terrasse
            - region [ref=f5e126]:
              - heading "Adresse" [level=2] [ref=f5e127]
              - paragraph [ref=f5e128]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=f5e129]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=f5e136]:
                  - generic [ref=f5e137]: Salle des Fromagers
                - button "Afficher la carte" [ref=f5e141] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e146] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=f5e156]:
              - heading "Paiement et annulation" [level=2] [ref=f5e157]
              - generic [ref=f5e158]:
                - generic [ref=f5e159]:
                  - heading "Acompte" [level=3] [ref=f5e160]
                  - paragraph [ref=f5e161]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=f5e162]:
                  - heading "Solde" [level=3] [ref=f5e163]
                  - paragraph [ref=f5e164]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=f5e165]:
                  - heading "Délai pour payer" [level=3] [ref=f5e166]
                  - paragraph [ref=f5e167]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=f5e168]:
                  - heading "Frais de service" [level=3] [ref=f5e169]
                  - paragraph [ref=f5e170]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=f5e171]:
                  - heading "Conditions d’annulation" [level=3] [ref=f5e172]
                  - paragraph [ref=f5e173]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f5e174]:
              - heading "Disponibilités" [level=2] [ref=f5e175]
              - generic [ref=f5e177]:
                - generic [ref=f5e178]:
                  - button "Mois précédent" [disabled] [ref=f5e179]
                  - heading "Novembre 2026" [level=3] [ref=f5e183]
                  - button "Mois suivant" [ref=f5e184] [cursor=pointer]
                - generic [ref=f5e189]:
                  - generic [aria-hidden] [ref=f5e190]:
                    - generic [ref=f5e191]: lun.
                    - generic [ref=f5e192]: mar.
                    - generic [ref=f5e193]: mer.
                    - generic [ref=f5e194]: jeu.
                    - generic [ref=f5e195]: ven.
                    - generic [ref=f5e196]: sam.
                    - generic [ref=f5e197]: dim.
                  - list "Jours de Novembre 2026" [ref=f5e198]:
                    - listitem [aria-hidden] [ref=f5e199]
                    - listitem [aria-hidden] [ref=f5e200]
                    - listitem [aria-hidden] [ref=f5e201]
                    - listitem [aria-hidden] [ref=f5e202]
                    - listitem [aria-hidden] [ref=f5e203]
                    - listitem [aria-hidden] [ref=f5e204]
                    - listitem [ref=f5e205]:
                      - button "Dimanche 1 novembre 2026, passé" [disabled] [ref=f5e206]:
                        - generic [ref=f5e207]: "1"
                    - listitem [ref=f5e209]:
                      - button "Lundi 2 novembre 2026, passé" [disabled] [ref=f5e210]:
                        - generic [ref=f5e211]: "2"
                    - listitem [ref=f5e213]:
                      - button "Mardi 3 novembre 2026, passé" [disabled] [ref=f5e214]:
                        - generic [ref=f5e215]: "3"
                    - listitem [ref=f5e217]:
                      - button "Mercredi 4 novembre 2026, passé" [disabled] [ref=f5e218]:
                        - generic [ref=f5e219]: "4"
                    - listitem [ref=f5e221]:
                      - button "Jeudi 5 novembre 2026, passé" [disabled] [ref=f5e222]:
                        - generic [ref=f5e223]: "5"
                    - listitem [ref=f5e225]:
                      - button "Vendredi 6 novembre 2026, passé" [disabled] [ref=f5e226]:
                        - generic [ref=f5e227]: "6"
                    - listitem [ref=f5e229]:
                      - button "Samedi 7 novembre 2026, passé" [disabled] [ref=f5e230]:
                        - generic [ref=f5e231]: "7"
                    - listitem [ref=f5e233]:
                      - button "Dimanche 8 novembre 2026, passé" [disabled] [ref=f5e234]:
                        - generic [ref=f5e235]: "8"
                    - listitem [ref=f5e237]:
                      - button "Lundi 9 novembre 2026, passé" [disabled] [ref=f5e238]:
                        - generic [ref=f5e239]: "9"
                    - listitem [ref=f5e241]:
                      - button "Mardi 10 novembre 2026, passé" [disabled] [ref=f5e242]:
                        - generic [ref=f5e243]: "10"
                    - listitem [ref=f5e245]:
                      - button "Mercredi 11 novembre 2026, passé" [disabled] [ref=f5e246]:
                        - generic [ref=f5e247]: "11"
                    - listitem [ref=f5e249]:
                      - button "Jeudi 12 novembre 2026, passé" [disabled] [ref=f5e250]:
                        - generic [ref=f5e251]: "12"
                    - listitem [ref=f5e253]:
                      - button "Vendredi 13 novembre 2026, passé" [disabled] [ref=f5e254]:
                        - generic [ref=f5e255]: "13"
                    - listitem [ref=f5e257]:
                      - button "Samedi 14 novembre 2026, passé" [disabled] [ref=f5e258]:
                        - generic [ref=f5e259]: "14"
                    - listitem [ref=f5e261]:
                      - button "Dimanche 15 novembre 2026, passé" [disabled] [ref=f5e262]:
                        - generic [ref=f5e263]: "15"
                    - listitem [ref=f5e265]:
                      - button "Lundi 16 novembre 2026, passé" [disabled] [ref=f5e266]:
                        - generic [ref=f5e267]: "16"
                    - listitem [ref=f5e269]:
                      - button "Mardi 17 novembre 2026, passé" [disabled] [ref=f5e270]:
                        - generic [ref=f5e271]: "17"
                    - listitem [ref=f5e273]:
                      - button "Mercredi 18 novembre 2026, passé" [disabled] [ref=f5e274]:
                        - generic [ref=f5e275]: "18"
                    - listitem [ref=f5e277]:
                      - button "Jeudi 19 novembre 2026, passé" [disabled] [ref=f5e278]:
                        - generic [ref=f5e279]: "19"
                    - listitem [ref=f5e281]:
                      - button "Vendredi 20 novembre 2026, passé" [disabled] [ref=f5e282]:
                        - generic [ref=f5e283]: "20"
                    - listitem [ref=f5e285]:
                      - button "Samedi 21 novembre 2026, passé" [disabled] [ref=f5e286]:
                        - generic [ref=f5e287]: "21"
                    - listitem [ref=f5e289]:
                      - button "Dimanche 22 novembre 2026, passé" [disabled] [ref=f5e290]:
                        - generic [ref=f5e291]: "22"
                    - listitem [ref=f5e293]:
                      - button "Lundi 23 novembre 2026, passé" [disabled] [ref=f5e294]:
                        - generic [ref=f5e295]: "23"
                    - listitem [ref=f5e297]:
                      - button "Mardi 24 novembre 2026, passé" [disabled] [ref=f5e298]:
                        - generic [ref=f5e299]: "24"
                    - listitem [ref=f5e301]:
                      - button "Mercredi 25 novembre 2026, passé" [disabled] [ref=f5e302]:
                        - generic [ref=f5e303]: "25"
                    - listitem [ref=f5e305]:
                      - button "Jeudi 26 novembre 2026, passé" [disabled] [ref=f5e306]:
                        - generic [ref=f5e307]: "26"
                    - listitem [ref=f5e309]:
                      - button "Vendredi 27 novembre 2026, passé" [disabled] [ref=f5e310]:
                        - generic [ref=f5e311]: "27"
                    - listitem [ref=f5e313]:
                      - button "Samedi 28 novembre 2026, passé" [disabled] [ref=f5e314]:
                        - generic [ref=f5e315]: "28"
                    - listitem [ref=f5e317]:
                      - button "Dimanche 29 novembre 2026, aujourd’hui, libre" [ref=f5e318] [cursor=pointer]:
                        - generic [ref=f5e319]: "29"
                    - listitem [ref=f5e322]:
                      - button "Lundi 30 novembre 2026, libre" [ref=f5e323] [cursor=pointer]:
                        - generic [ref=f5e324]: "30"
                - list "Légende du calendrier" [ref=f5e327]:
                  - listitem [ref=f5e328]:
                    - generic [ref=f5e330]: "5"
                    - text: Libre
                  - listitem [ref=f5e333]:
                    - generic [ref=f5e335]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=f5e339]:
                    - generic [ref=f5e341]: "5"
                    - text: Déjà réservé
                  - listitem [ref=f5e345]:
                    - generic [ref=f5e347]: "5"
                    - text: Passé
                  - listitem [ref=f5e349]:
                    - generic [ref=f5e351]: "5"
                    - text: Votre date
                  - listitem [ref=f5e355]:
                    - generic [aria-hidden] [ref=f5e356]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=f5e357]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e358] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=38415bcc-e806-4953-b527-926f8c96f70f
          - complementary [ref=f5e359]:
            - generic [ref=f5e360]:
              - generic [ref=f5e361]:
                - heading "Réserver la salle" [level=2] [ref=f5e362]
                - paragraph [ref=f5e363]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=f5e364]:
                - button "À la journée" [pressed] [ref=f5e365] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f5e366]: ✓
                  - text: À la journée
                - button "À l’heure" [ref=f5e369] [cursor=pointer]
              - generic [ref=f5e373]:
                - generic [ref=f5e374]:
                  - generic [ref=f5e375]: Date
                  - textbox "Date" [ref=f5e377]
                  - paragraph [ref=f5e378]: Ou touchez un jour libre du calendrier.
                - generic [ref=f5e379]:
                  - generic [ref=f5e380]: Nombre de jours
                  - combobox "Nombre de jours" [ref=f5e383] [cursor=pointer]:
                    - option "1 jour" [selected]
                    - option "2 jours"
                    - option "3 jours"
                    - option "4 jours"
                    - option "5 jours"
                    - option "6 jours"
                    - option "7 jours"
                    - option "8 jours"
                    - option "9 jours"
                    - option "10 jours"
                    - option "11 jours"
                    - option "12 jours"
                    - option "13 jours"
                    - option "14 jours"
                    - option "15 jours"
                    - option "16 jours"
                    - option "17 jours"
                    - option "18 jours"
                    - option "19 jours"
                    - option "20 jours"
                    - option "21 jours"
                    - option "22 jours"
                    - option "23 jours"
                    - option "24 jours"
                    - option "25 jours"
                    - option "26 jours"
                    - option "27 jours"
                    - option "28 jours"
                    - option "29 jours"
                    - option "30 jours"
              - status [ref=f5e384]
              - paragraph [ref=f5e386]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=f5e387]:
                - button "Réserver et payer l’acompte" [disabled] [ref=f5e388]
                - paragraph [ref=f5e390]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
    - contentinfo [ref=f5e392]:
      - heading "Pied de page" [level=2] [ref=f5e393]
      - generic [ref=f5e394]:
        - navigation "Sortir" [ref=f5e395]:
          - paragraph [ref=f5e396]: Sortir
          - list [ref=f5e397]:
            - listitem [ref=f5e398]:
              - link "Explorer les événements" [ref=f5e399] [cursor=pointer]:
                - /url: /explore
            - listitem [ref=f5e400]:
              - link "Aujourd’hui" [ref=f5e401] [cursor=pointer]:
                - /url: /explore?quand=aujourdhui
            - listitem [ref=f5e402]:
              - link "Ce week-end" [ref=f5e403] [cursor=pointer]:
                - /url: /explore?quand=weekend
            - listitem [ref=f5e404]:
              - link "Événements gratuits" [ref=f5e405] [cursor=pointer]:
                - /url: /explore?gratuit=1
        - navigation "Services" [ref=f5e406]:
          - paragraph [ref=f5e407]: Services
          - list [ref=f5e408]:
            - listitem [ref=f5e409]:
              - link "Billetterie" [ref=f5e410] [cursor=pointer]:
                - /url: /explore
            - listitem [ref=f5e411]:
              - link "Salles de fête" [ref=f5e412] [cursor=pointer]:
                - /url: /halls
            - listitem [ref=f5e413]:
              - link "Restaurants et tables" [ref=f5e414] [cursor=pointer]:
                - /url: /tables
        - navigation "Mon compte" [ref=f5e415]:
          - paragraph [ref=f5e416]: Mon compte
          - list [ref=f5e417]:
            - listitem [ref=f5e418]:
              - link "Mes billets" [ref=f5e419] [cursor=pointer]:
                - /url: /tickets
            - listitem [ref=f5e420]:
              - link "Mes commandes" [ref=f5e421] [cursor=pointer]:
                - /url: /orders
            - listitem [ref=f5e422]:
              - link "Notifications" [ref=f5e423] [cursor=pointer]:
                - /url: /notifications
            - listitem [ref=f5e424]:
              - link "Mon profil" [ref=f5e425] [cursor=pointer]:
                - /url: /profile
        - navigation "Event Village" [ref=f5e426]:
          - paragraph [ref=f5e427]: Event Village
          - list [ref=f5e428]:
            - listitem [ref=f5e429]:
              - link "Aide et contact" [ref=f5e430] [cursor=pointer]:
                - /url: /aide
            - listitem [ref=f5e431]:
              - link "Conditions générales" [ref=f5e432] [cursor=pointer]:
                - /url: /conditions
            - listitem [ref=f5e433]:
              - link "Confidentialité" [ref=f5e434] [cursor=pointer]:
                - /url: /confidentialite
            - listitem [ref=f5e435]:
              - link "Mentions légales" [ref=f5e436] [cursor=pointer]:
                - /url: /mentions-legales
            - listitem [ref=f5e437]:
              - link "Vendre mes billets" [ref=f5e438] [cursor=pointer]:
                - /url: /partner/register
      - paragraph [ref=f5e439]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f5e440]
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
      |                                                                                        ^ Error: contrôles responsive de salles-fiche (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```