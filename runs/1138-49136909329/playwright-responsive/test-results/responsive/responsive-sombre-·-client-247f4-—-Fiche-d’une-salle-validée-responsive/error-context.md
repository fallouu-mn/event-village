# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> salles-fiche — Fiche d’une salle validée
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de salles-fiche (sombre)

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
          - link "Commandes" [ref=f2e17] [cursor=pointer]:
            - /url: /orders
          - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e20] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e25]:
        - button "Notifications, 13 non lues" [ref=f2e27] [cursor=pointer]:
          - generic [ref=f2e31]: "13"
        - button "Fatou Mbaye" [ref=f2e33] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e34]: FM
    - main [ref=f2e38]:
      - generic [ref=f2e40]:
        - link "Toutes les salles" [ref=f2e41] [cursor=pointer]:
          - /url: /halls
        - generic [ref=f2e46]:
          - article [ref=f2e47]:
            - region "Photos de la salle Salle des Fromagers" [ref=f2e48]:
              - generic [ref=f2e49]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=f2e51]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=f2e52]
                - button "Voir les photos en plein écran" [ref=f2e54] [cursor=pointer]
            - generic [ref=f2e61]:
              - heading "Salle des Fromagers" [level=1] [ref=f2e62]
              - paragraph [ref=f2e63]:
                - generic [ref=f2e67]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=f2e68]:
                - generic [ref=f2e69]: Proposée par
                - link "Baobab Scène" [ref=f2e70] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=f2e71]:
              - listitem [ref=f2e72]:
                - generic [ref=f2e79]:
                  - paragraph [ref=f2e80]: Jusqu’à 350 invités
                  - paragraph [ref=f2e81]: Capacité indiquée par la salle
              - listitem [ref=f2e82]:
                - generic [ref=f2e87]:
                  - paragraph [ref=f2e88]: 450 000 F CFA par jour
                  - paragraph [ref=f2e89]: ou 60 000 F CFA par heure
            - region [ref=f2e90]:
              - heading "À propos de la salle" [level=2] [ref=f2e91]
              - paragraph [ref=f2e92]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=f2e93]:
              - heading "Équipements" [level=2] [ref=f2e94]
              - list [ref=f2e95]:
                - listitem [ref=f2e96]:
                  - generic [ref=f2e99]: Climatisation
                - listitem [ref=f2e100]:
                  - generic [ref=f2e103]: Sonorisation
                - listitem [ref=f2e104]:
                  - generic [ref=f2e107]: Scène
                - listitem [ref=f2e108]:
                  - generic [ref=f2e111]: Piste de danse
                - listitem [ref=f2e112]:
                  - generic [ref=f2e115]: Cuisine équipée
                - listitem [ref=f2e116]:
                  - generic [ref=f2e119]: Parking surveillé
                - listitem [ref=f2e120]:
                  - generic [ref=f2e123]: Groupe électrogène
                - listitem [ref=f2e124]:
                  - generic [ref=f2e127]: Terrasse
            - region [ref=f2e128]:
              - heading "Adresse" [level=2] [ref=f2e129]
              - paragraph [ref=f2e130]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=f2e131]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=f2e138]:
                  - generic [ref=f2e139]: Salle des Fromagers
                - button "Afficher la carte" [ref=f2e143] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e148] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=f2e158]:
              - heading "Paiement et annulation" [level=2] [ref=f2e159]
              - generic [ref=f2e160]:
                - generic [ref=f2e161]:
                  - heading "Acompte" [level=3] [ref=f2e162]
                  - paragraph [ref=f2e163]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=f2e164]:
                  - heading "Solde" [level=3] [ref=f2e165]
                  - paragraph [ref=f2e166]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=f2e167]:
                  - heading "Délai pour payer" [level=3] [ref=f2e168]
                  - paragraph [ref=f2e169]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=f2e170]:
                  - heading "Frais de service" [level=3] [ref=f2e171]
                  - paragraph [ref=f2e172]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=f2e173]:
                  - heading "Conditions d’annulation" [level=3] [ref=f2e174]
                  - paragraph [ref=f2e175]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f2e176]:
              - heading "Disponibilités" [level=2] [ref=f2e177]
              - generic [ref=f2e179]:
                - generic [ref=f2e180]:
                  - button "Mois précédent" [disabled] [ref=f2e181]
                  - heading "Décembre 2026" [level=3] [ref=f2e185]
                  - button "Mois suivant" [ref=f2e186] [cursor=pointer]
                - generic [ref=f2e191]:
                  - generic [aria-hidden] [ref=f2e192]:
                    - generic [ref=f2e193]: lun.
                    - generic [ref=f2e194]: mar.
                    - generic [ref=f2e195]: mer.
                    - generic [ref=f2e196]: jeu.
                    - generic [ref=f2e197]: ven.
                    - generic [ref=f2e198]: sam.
                    - generic [ref=f2e199]: dim.
                  - list "Jours de Décembre 2026" [ref=f2e200]:
                    - listitem [aria-hidden] [ref=f2e201]
                    - listitem [ref=f2e202]:
                      - button "Mardi 1 décembre 2026, passé" [disabled] [ref=f2e203]:
                        - generic [ref=f2e204]: "1"
                    - listitem [ref=f2e206]:
                      - button "Mercredi 2 décembre 2026, passé" [disabled] [ref=f2e207]:
                        - generic [ref=f2e208]: "2"
                    - listitem [ref=f2e210]:
                      - button "Jeudi 3 décembre 2026, passé" [disabled] [ref=f2e211]:
                        - generic [ref=f2e212]: "3"
                    - listitem [ref=f2e214]:
                      - button "Vendredi 4 décembre 2026, passé" [disabled] [ref=f2e215]:
                        - generic [ref=f2e216]: "4"
                    - listitem [ref=f2e218]:
                      - button "Samedi 5 décembre 2026, passé" [disabled] [ref=f2e219]:
                        - generic [ref=f2e220]: "5"
                    - listitem [ref=f2e222]:
                      - button "Dimanche 6 décembre 2026, passé" [disabled] [ref=f2e223]:
                        - generic [ref=f2e224]: "6"
                    - listitem [ref=f2e226]:
                      - button "Lundi 7 décembre 2026, passé" [disabled] [ref=f2e227]:
                        - generic [ref=f2e228]: "7"
                    - listitem [ref=f2e230]:
                      - button "Mardi 8 décembre 2026, passé" [disabled] [ref=f2e231]:
                        - generic [ref=f2e232]: "8"
                    - listitem [ref=f2e234]:
                      - button "Mercredi 9 décembre 2026, passé" [disabled] [ref=f2e235]:
                        - generic [ref=f2e236]: "9"
                    - listitem [ref=f2e238]:
                      - button "Jeudi 10 décembre 2026, passé" [disabled] [ref=f2e239]:
                        - generic [ref=f2e240]: "10"
                    - listitem [ref=f2e242]:
                      - button "Vendredi 11 décembre 2026, passé" [disabled] [ref=f2e243]:
                        - generic [ref=f2e244]: "11"
                    - listitem [ref=f2e246]:
                      - button "Samedi 12 décembre 2026, passé" [disabled] [ref=f2e247]:
                        - generic [ref=f2e248]: "12"
                    - listitem [ref=f2e250]:
                      - button "Dimanche 13 décembre 2026, aujourd’hui, libre" [ref=f2e251] [cursor=pointer]:
                        - generic [ref=f2e252]: "13"
                    - listitem [ref=f2e255]:
                      - button "Lundi 14 décembre 2026, libre" [ref=f2e256] [cursor=pointer]:
                        - generic [ref=f2e257]: "14"
                    - listitem [ref=f2e260]:
                      - button "Mardi 15 décembre 2026, libre" [ref=f2e261] [cursor=pointer]:
                        - generic [ref=f2e262]: "15"
                    - listitem [ref=f2e265]:
                      - button "Mercredi 16 décembre 2026, libre" [ref=f2e266] [cursor=pointer]:
                        - generic [ref=f2e267]: "16"
                    - listitem [ref=f2e270]:
                      - button "Jeudi 17 décembre 2026, libre" [ref=f2e271] [cursor=pointer]:
                        - generic [ref=f2e272]: "17"
                    - listitem [ref=f2e275]:
                      - button "Vendredi 18 décembre 2026, libre" [ref=f2e276] [cursor=pointer]:
                        - generic [ref=f2e277]: "18"
                    - listitem [ref=f2e280]:
                      - button "Samedi 19 décembre 2026, libre" [ref=f2e281] [cursor=pointer]:
                        - generic [ref=f2e282]: "19"
                    - listitem [ref=f2e285]:
                      - button "Dimanche 20 décembre 2026, libre" [ref=f2e286] [cursor=pointer]:
                        - generic [ref=f2e287]: "20"
                    - listitem [ref=f2e290]:
                      - button "Lundi 21 décembre 2026, libre" [ref=f2e291] [cursor=pointer]:
                        - generic [ref=f2e292]: "21"
                    - listitem [ref=f2e295]:
                      - button "Mardi 22 décembre 2026, libre" [ref=f2e296] [cursor=pointer]:
                        - generic [ref=f2e297]: "22"
                    - listitem [ref=f2e300]:
                      - button "Mercredi 23 décembre 2026, libre" [ref=f2e301] [cursor=pointer]:
                        - generic [ref=f2e302]: "23"
                    - listitem [ref=f2e305]:
                      - button "Jeudi 24 décembre 2026, libre" [ref=f2e306] [cursor=pointer]:
                        - generic [ref=f2e307]: "24"
                    - listitem [ref=f2e310]:
                      - button "Vendredi 25 décembre 2026, libre" [ref=f2e311] [cursor=pointer]:
                        - generic [ref=f2e312]: "25"
                    - listitem [ref=f2e315]:
                      - button "Samedi 26 décembre 2026, libre" [ref=f2e316] [cursor=pointer]:
                        - generic [ref=f2e317]: "26"
                    - listitem [ref=f2e320]:
                      - button "Dimanche 27 décembre 2026, libre" [ref=f2e321] [cursor=pointer]:
                        - generic [ref=f2e322]: "27"
                    - listitem [ref=f2e325]:
                      - button "Lundi 28 décembre 2026, libre" [ref=f2e326] [cursor=pointer]:
                        - generic [ref=f2e327]: "28"
                    - listitem [ref=f2e330]:
                      - button "Mardi 29 décembre 2026, libre" [ref=f2e331] [cursor=pointer]:
                        - generic [ref=f2e332]: "29"
                    - listitem [ref=f2e335]:
                      - button "Mercredi 30 décembre 2026, libre" [ref=f2e336] [cursor=pointer]:
                        - generic [ref=f2e337]: "30"
                    - listitem [ref=f2e340]:
                      - button "Jeudi 31 décembre 2026, libre" [ref=f2e341] [cursor=pointer]:
                        - generic [ref=f2e342]: "31"
                - list "Légende du calendrier" [ref=f2e345]:
                  - listitem [ref=f2e346]:
                    - generic [ref=f2e348]: "5"
                    - text: Libre
                  - listitem [ref=f2e351]:
                    - generic [ref=f2e353]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=f2e357]:
                    - generic [ref=f2e359]: "5"
                    - text: Déjà réservé
                  - listitem [ref=f2e363]:
                    - generic [ref=f2e365]: "5"
                    - text: Passé
                  - listitem [ref=f2e367]:
                    - generic [ref=f2e369]: "5"
                    - text: Votre date
                  - listitem [ref=f2e373]:
                    - generic [aria-hidden] [ref=f2e374]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=f2e375]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e376] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=918cb770-1e16-4f89-b7f9-d1e84046fc60
          - complementary [ref=f2e377]:
            - generic [ref=f2e378]:
              - generic [ref=f2e379]:
                - heading "Réserver la salle" [level=2] [ref=f2e380]
                - paragraph [ref=f2e381]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=f2e382]:
                - button "À la journée" [pressed] [ref=f2e383] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f2e384]: ✓
                  - text: À la journée
                - button "À l’heure" [ref=f2e387] [cursor=pointer]
              - generic [ref=f2e391]:
                - generic [ref=f2e392]:
                  - generic [ref=f2e393]: Date
                  - textbox "Date" [ref=f2e395]
                  - paragraph [ref=f2e396]: Ou touchez un jour libre du calendrier.
                - generic [ref=f2e397]:
                  - generic [ref=f2e398]: Nombre de jours
                  - combobox "Nombre de jours" [ref=f2e401] [cursor=pointer]:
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
              - status [ref=f2e402]
              - paragraph [ref=f2e404]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=f2e405]:
                - button "Réserver et payer l’acompte" [disabled] [ref=f2e406]
                - paragraph [ref=f2e408]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
  - contentinfo [ref=f2e410]:
    - heading "Pied de page" [level=2] [ref=f2e411]
    - generic [ref=f2e412]:
      - generic [ref=f2e413]:
        - paragraph [ref=f2e414]: Event Village
        - paragraph [ref=f2e415]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e416]:
        - paragraph [ref=f2e417]: Sortir
        - list [ref=f2e418]:
          - listitem [ref=f2e419]:
            - link "Explorer les événements" [ref=f2e420] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e421]:
            - link "Aujourd’hui" [ref=f2e422] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e423]:
            - link "Ce week-end" [ref=f2e424] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e425]:
            - link "Événements gratuits" [ref=f2e426] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e427]:
        - paragraph [ref=f2e428]: Services
        - list [ref=f2e429]:
          - listitem [ref=f2e430]:
            - link "Billetterie" [ref=f2e431] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e432]:
            - link "Salles de fête" [ref=f2e433] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e434]:
            - link "Restaurants et tables" [ref=f2e435] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e436]:
        - paragraph [ref=f2e437]: Mon compte
        - list [ref=f2e438]:
          - listitem [ref=f2e439]:
            - link "Mes billets" [ref=f2e440] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e441]:
            - link "Mes commandes" [ref=f2e442] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e443]:
            - link "Notifications" [ref=f2e444] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e445]:
            - link "Mon profil" [ref=f2e446] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e447]:
        - paragraph [ref=f2e448]: Professionnels
        - list [ref=f2e449]:
          - listitem [ref=f2e450]:
            - link "Vendre mes billets" [ref=f2e451] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e452]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e453] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e454]:
        - paragraph [ref=f2e455]: Event Village
        - list [ref=f2e456]:
          - listitem [ref=f2e457]:
            - link "Aide et contact" [ref=f2e458] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e459]:
            - link "Conditions générales" [ref=f2e460] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e461]:
            - link "Confidentialité" [ref=f2e462] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e463]:
            - link "Mentions légales" [ref=f2e464] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e465]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e466]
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
      |                                                                                        ^ Error: contrôles responsive de salles-fiche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```