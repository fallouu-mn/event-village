# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-salle-modification — Modification d’une salle
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-modification (clair)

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
            - link "Salles de fête" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f5e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f5e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e49]:
          - paragraph [ref=f5e50]: Outils
          - generic [ref=f5e51]:
            - link "Finances" [ref=f5e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e108]: MN
          - generic [ref=f5e109]:
            - generic [ref=f5e110]: Mariama Ndiaye
            - generic [ref=f5e111]: Partenaire
        - generic [ref=f5e112]:
          - button "Se déconnecter" [ref=f5e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e118] [cursor=pointer]':
            - generic [ref=f5e119]: "Mode d'affichage :"
            - generic [ref=f5e120]: passer en mode sombre
    - generic [ref=f5e126]:
      - banner [ref=f5e127]:
        - link "Rechercher un événement…" [ref=f5e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e134]:
          - button "Notifications, 37 non lues" [ref=f5e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e140]: "37"
          - button "Mariama Ndiaye" [ref=f5e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e143]: MN
      - main [ref=f5e145]:
        - generic [ref=f5e147]:
          - generic [ref=f5e148]:
            - link "Retour à la salle" [ref=f5e150] [cursor=pointer]:
              - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c
            - generic [ref=f5e156]:
              - heading "Modifier la salle" [level=1] [ref=f5e157]
              - paragraph [ref=f5e158]: Salle des Fromagers
          - generic [ref=f5e159]:
            - status [ref=f5e160]:
              - generic [ref=f5e165]:
                - paragraph [ref=f5e166]: "Cette salle est validée : elle reste visible pendant vos modifications."
                - generic [ref=f5e167]: Un changement de prix, d’adresse, de nom ou de photos est signalé à l’équipe d’Event Village. Les réservations déjà faites gardent leurs montants et leur règle d’annulation.
            - region [ref=f5e168]:
              - generic [ref=f5e169]:
                - generic [aria-hidden] [ref=f5e170]: "1"
                - generic [ref=f5e171]:
                  - heading "La salle" [level=2] [ref=f5e172]
                  - paragraph [ref=f5e173]: Ce que les clients voient en premier.
              - generic [ref=f5e174]:
                - generic [ref=f5e176]:
                  - text: Nom de la salle*
                  - generic [ref=f5e177]: (obligatoire)
                - textbox "Nom de la salle (obligatoire)" [ref=f5e178]:
                  - /placeholder: "Par exemple : Salle des fêtes Les Almadies"
                  - text: Salle des Fromagers
              - generic [ref=f5e179]:
                - generic [ref=f5e180]:
                  - generic [ref=f5e181]: Description
                  - generic [ref=f5e182]: 209 / 4000
                - textbox "Description" [ref=f5e183]:
                  - /placeholder: Ambiance, type de fêtes accueillies, services proposés…
                  - text: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - generic [ref=f5e184]:
                - generic [ref=f5e186]:
                  - text: Capacité (nombre de personnes)*
                  - generic [ref=f5e187]: (obligatoire)
                - textbox "Capacité (nombre de personnes) (obligatoire)" [ref=f5e188]:
                  - /placeholder: "Par exemple : 300"
                  - text: "350"
                - paragraph [ref=f5e189]: Nombre de personnes que la salle peut accueillir.
            - region [ref=f5e190]:
              - generic [ref=f5e191]:
                - generic [aria-hidden] [ref=f5e192]: "2"
                - generic [ref=f5e193]:
                  - heading "Prix et acompte" [level=2] [ref=f5e194]
                  - paragraph [ref=f5e195]: Les frais de service d’Event Village s’ajoutent au prix et sont montrés au client avant qu’il paie.
              - generic [ref=f5e196]:
                - generic [ref=f5e197]:
                  - generic [ref=f5e199]:
                    - text: Prix par jour (F CFA)*
                    - generic [ref=f5e200]: (obligatoire)
                  - textbox "Prix par jour (F CFA) (obligatoire)" [ref=f5e201]:
                    - /placeholder: "Par exemple : 150 000"
                    - text: "450000"
                - generic [ref=f5e202]:
                  - generic [ref=f5e203]: Prix par heure (F CFA)
                  - textbox "Prix par heure (F CFA)" [ref=f5e205]:
                    - /placeholder: Facultatif
                    - text: "60000"
                  - paragraph [ref=f5e206]: Facultatif. Laissez vide si la salle ne se loue qu’à la journée.
              - group "Acompte" [ref=f5e207]:
                - paragraph [ref=f5e209]: Le client paie l’acompte en réservant pour garder la date. La date est tenue 15 minutes le temps de payer l’acompte. Le solde est à payer au plus tard 7 jours avant la date ; pour une date plus proche, tout se paie en une fois.
                - generic [ref=f5e210]:
                  - generic [ref=f5e211] [cursor=pointer]:
                    - 'radio "Acompte d’Event Village : 30 % 30 % du prix, la valeur par défaut fixée par Event Village." [ref=f5e212]'
                    - generic [ref=f5e213]:
                      - generic [ref=f5e214]: "Acompte d’Event Village : 30 %"
                      - generic [ref=f5e215]: 30 % du prix, la valeur par défaut fixée par Event Village.
                  - generic [ref=f5e216] [cursor=pointer]:
                    - radio "Pourcentage du prix Vous choisissez la part du prix payée à la réservation." [checked] [ref=f5e217]
                    - generic [ref=f5e218]:
                      - generic [ref=f5e219]: Pourcentage du prix
                      - generic [ref=f5e220]: Vous choisissez la part du prix payée à la réservation.
                  - generic [ref=f5e221] [cursor=pointer]:
                    - radio "Montant fixe Le même acompte en francs CFA, quelle que soit la durée." [ref=f5e222]
                    - generic [ref=f5e223]:
                      - generic [ref=f5e224]: Montant fixe
                      - generic [ref=f5e225]: Le même acompte en francs CFA, quelle que soit la durée.
                - generic [ref=f5e226]:
                  - generic [ref=f5e228]:
                    - text: Acompte (en % du prix)*
                    - generic [ref=f5e229]: (obligatoire)
                  - textbox "Acompte (en % du prix) (obligatoire)" [ref=f5e230]:
                    - /placeholder: "Par exemple : 30"
                    - text: "40"
                  - paragraph [ref=f5e231]: De 1 à 100 %.
            - region [ref=f5e232]:
              - generic [ref=f5e233]:
                - generic [aria-hidden] [ref=f5e234]: "3"
                - generic [ref=f5e235]:
                  - heading "Règle d’annulation" [level=2] [ref=f5e236]
                  - paragraph [ref=f5e237]: Elle est montrée au client avant qu’il paie. Une réservation déjà faite garde la règle de sa création.
              - group "Choisissez la règle d’annulation" [ref=f5e238]:
                - generic [ref=f5e240] [cursor=pointer]:
                  - 'radio "Souple Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite." [ref=f5e241]'
                  - generic [ref=f5e242]:
                    - generic [ref=f5e243]: Souple
                    - generic [ref=f5e244]: "Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite."
                - generic [ref=f5e245] [cursor=pointer]:
                  - 'radio "Modérée Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite." [checked] [ref=f5e246]'
                  - generic [ref=f5e247]:
                    - generic [ref=f5e248]: Modérée
                    - generic [ref=f5e249]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=f5e250] [cursor=pointer]:
                  - 'radio "Stricte Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite." [ref=f5e251]'
                  - generic [ref=f5e252]:
                    - generic [ref=f5e253]: Stricte
                    - generic [ref=f5e254]: "Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite."
            - region [ref=f5e255]:
              - generic [ref=f5e256]:
                - generic [aria-hidden] [ref=f5e257]: "4"
                - generic [ref=f5e258]:
                  - heading "Adresse et position" [level=2] [ref=f5e259]
                  - paragraph [ref=f5e260]: Pour que les clients trouvent la salle.
              - generic [ref=f5e261]:
                - generic [ref=f5e262]:
                  - generic [ref=f5e264]:
                    - text: Adresse*
                    - generic [ref=f5e265]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f5e266]:
                    - /placeholder: Rue, quartier, point de repère
                    - text: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                  - paragraph [ref=f5e267]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=f5e268]:
                  - generic [ref=f5e270]:
                    - text: Ville*
                    - generic [ref=f5e271]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f5e273] [cursor=pointer]:
                    - option "Choisir la ville" [disabled]
                    - option "Cap Skirring"
                    - option "Dakar" [selected]
                    - option "Diamniadio"
                    - option "Diourbel"
                    - option "Fatick"
                    - option "Guédiawaye"
                    - option "Joal-Fadiouth"
                    - option "Kaffrine"
                    - option "Kaolack"
                    - option "Kédougou"
                    - option "Kolda"
                    - option "Louga"
                    - option "Matam"
                    - option "Mbacké"
                    - option "Mbour"
                    - option "Pikine"
                    - option "Richard-Toll"
                    - option "Rufisque"
                    - option "Saint-Louis"
                    - option "Saly"
                    - option "Sédhiou"
                    - option "Tambacounda"
                    - option "Thiès"
                    - option "Tivaouane"
                    - option "Touba"
                    - option "Ziguinchor"
                    - option "Autre ville"
              - group "Position sur la carte (obligatoire)" [ref=f5e274]:
                - generic [ref=f5e275]:
                  - text: Position sur la carte*
                  - generic [ref=f5e276]: (obligatoire)
                - generic [ref=f5e277]:
                  - search "Rechercher un lieu" [ref=f5e278]:
                    - generic [ref=f5e279]:
                      - generic [ref=f5e280]:
                        - generic [ref=f5e281]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=f5e283]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=f5e284] [cursor=pointer]
                    - generic [ref=f5e290]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=f5e292]:
                    - paragraph [ref=f5e293]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                    - button "Ma position" [ref=f5e294] [cursor=pointer]
                  - region "Carte du lieu" [ref=f5e301]:
                    - img "Repère de la position du lieu" [ref=f5e302] [cursor=pointer]
                    - generic:
                      - generic [ref=f5e303]:
                        - button "Zoom avant" [ref=f5e304] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f5e305] [cursor=pointer]: −
                      - generic [ref=f5e306]:
                        - text: ©
                        - link "Stadia Maps" [ref=f5e307] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f5e308] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f5e309] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - generic [ref=f5e310]:
                    - generic [ref=f5e311]:
                      - generic [ref=f5e312]: Latitude
                      - textbox "Latitude" [ref=f5e314]:
                        - /placeholder: "Par exemple : 14.6937"
                        - text: "14.6712"
                    - generic [ref=f5e315]:
                      - generic [ref=f5e316]: Longitude
                      - textbox "Longitude" [ref=f5e318]:
                        - /placeholder: "Par exemple : -17.4441"
                        - text: "-17.437"
                  - status [ref=f5e319]:
                    - generic [ref=f5e323]: Position choisie
            - region [ref=f5e324]:
              - generic [ref=f5e325]:
                - generic [aria-hidden] [ref=f5e326]: "5"
                - generic [ref=f5e327]:
                  - heading "Équipements" [level=2] [ref=f5e328]
                  - paragraph [ref=f5e329]: "Touchez un équipement pour l’ajouter ou le retirer (30 au plus). Choisis : 8."
              - group "Équipements proposés" [ref=f5e330]:
                - button "Climatisation" [pressed] [ref=f5e331] [cursor=pointer]
                - button "Sonorisation" [pressed] [ref=f5e334] [cursor=pointer]
                - button "Éclairage" [ref=f5e337] [cursor=pointer]
                - button "Scène" [pressed] [ref=f5e338] [cursor=pointer]
                - button "Parking" [ref=f5e341] [cursor=pointer]
                - button "Cuisine" [ref=f5e342] [cursor=pointer]
                - button "Groupe électrogène" [pressed] [ref=f5e343] [cursor=pointer]
                - button "Wi-Fi" [ref=f5e346] [cursor=pointer]
                - button "Tables et chaises" [ref=f5e347] [cursor=pointer]
                - button "Vestiaire" [ref=f5e348] [cursor=pointer]
                - button "Accès en fauteuil roulant" [ref=f5e349] [cursor=pointer]
                - button "Espace extérieur" [ref=f5e350] [cursor=pointer]
              - generic [ref=f5e351]:
                - paragraph [ref=f5e352]: Vos équipements
                - group "Vos équipements" [ref=f5e353]:
                  - button "Retirer Piste de danse" [pressed] [ref=f5e354] [cursor=pointer]: Piste de danse
                  - button "Retirer Cuisine équipée" [pressed] [ref=f5e357] [cursor=pointer]: Cuisine équipée
                  - button "Retirer Parking surveillé" [pressed] [ref=f5e360] [cursor=pointer]: Parking surveillé
                  - button "Retirer Terrasse" [pressed] [ref=f5e363] [cursor=pointer]: Terrasse
              - generic [ref=f5e366]:
                - generic [ref=f5e367]:
                  - generic [ref=f5e368]: Autre équipement
                  - textbox "Autre équipement" [ref=f5e370]:
                    - /placeholder: "Par exemple : Piste de danse"
                - button "Ajouter" [ref=f5e371] [cursor=pointer]
            - region [ref=f5e375]:
              - generic [ref=f5e376]:
                - generic [aria-hidden] [ref=f5e377]: "6"
                - generic [ref=f5e378]:
                  - heading "Photos" [level=2] [ref=f5e379]
                  - paragraph [ref=f5e380]: "De 1 à 12 photos. La première est la photo principale, montrée sur la carte de la salle. Photos : 1 sur 12."
              - list "Photos de la salle, dans l’ordre d’affichage" [ref=f5e381]:
                - listitem [ref=f5e382]:
                  - generic [ref=f5e383]:
                    - img "Photo principale de la salle" [ref=f5e384]
                    - generic [ref=f5e385]: Photo principale
                  - generic [ref=f5e386]:
                    - generic [ref=f5e387]: "1"
                    - generic [ref=f5e388]:
                      - button "Placer la photo 1 avant" [disabled] [ref=f5e389]
                      - button "Placer la photo 1 après" [disabled] [ref=f5e393]
                      - button "Retirer la photo 1" [ref=f5e397] [cursor=pointer]
              - paragraph [ref=f5e402]
              - generic [ref=f5e403]:
                - generic [ref=f5e404]: Ajouter une autre photo
                - button "Ajouter une autre photo" [ref=f5e405]
                - generic [ref=f5e406] [cursor=pointer]: Choisir une image ou la déposer ici
                - paragraph [ref=f5e413]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; elle est enregistrée dans un format léger pour s’afficher vite.
            - generic [ref=f5e414]:
              - link "Annuler" [ref=f5e415] [cursor=pointer]:
                - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c
              - button "Enregistrer les modifications" [ref=f5e417] [cursor=pointer]
  - alert [ref=f5e424]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-modification (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```