# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-salle-modification — Modification d’une salle
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-modification (sombre)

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
            - link "Salles de fête" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f2e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f2e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e49]:
          - paragraph [ref=f2e50]: Outils
          - generic [ref=f2e51]:
            - link "Finances" [ref=f2e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e108]: MN
          - generic [ref=f2e109]:
            - generic [ref=f2e110]: Mariama Ndiaye
            - generic [ref=f2e111]: Partenaire
        - generic [ref=f2e112]:
          - button "Se déconnecter" [ref=f2e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e118] [cursor=pointer]':
            - generic [ref=f2e119]: "Mode d'affichage :"
            - generic [ref=f2e120]: passer en mode clair
    - generic [ref=f2e126]:
      - banner [ref=f2e127]:
        - generic [ref=f2e128]:
          - link "Rechercher un événement…" [ref=f2e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e135]:
            - button "Notifications, 37 non lues" [ref=f2e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e141]: "37"
            - button "Mariama Ndiaye" [ref=f2e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e144]: MN
      - main [ref=f2e146]:
        - generic [ref=f2e148]:
          - generic [ref=f2e149]:
            - link "Retour à la salle" [ref=f2e151] [cursor=pointer]:
              - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
            - generic [ref=f2e157]:
              - heading "Modifier la salle" [level=1] [ref=f2e158]
              - paragraph [ref=f2e159]: Salle des Fromagers
          - generic [ref=f2e160]:
            - status [ref=f2e161]:
              - generic [ref=f2e166]:
                - paragraph [ref=f2e167]: "Cette salle est validée : elle reste visible pendant vos modifications."
                - generic [ref=f2e168]: Un changement de prix, d’adresse, de nom ou de photos est signalé à l’équipe d’Event Village. Les réservations déjà faites gardent leurs montants et leur règle d’annulation.
            - region [ref=f2e169]:
              - generic [ref=f2e170]:
                - generic [aria-hidden] [ref=f2e171]: "1"
                - generic [ref=f2e172]:
                  - heading "La salle" [level=2] [ref=f2e173]
                  - paragraph [ref=f2e174]: Ce que les clients voient en premier.
              - generic [ref=f2e175]:
                - generic [ref=f2e177]:
                  - text: Nom de la salle*
                  - generic [ref=f2e178]: (obligatoire)
                - textbox "Nom de la salle (obligatoire)" [ref=f2e179]:
                  - /placeholder: "Par exemple : Salle des fêtes Les Almadies"
                  - text: Salle des Fromagers
              - generic [ref=f2e180]:
                - generic [ref=f2e181]:
                  - generic [ref=f2e182]: Description
                  - generic [ref=f2e183]: 209 / 4000
                - textbox "Description" [ref=f2e184]:
                  - /placeholder: Ambiance, type de fêtes accueillies, services proposés…
                  - text: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - generic [ref=f2e185]:
                - generic [ref=f2e187]:
                  - text: Capacité (nombre de personnes)*
                  - generic [ref=f2e188]: (obligatoire)
                - textbox "Capacité (nombre de personnes) (obligatoire)" [ref=f2e189]:
                  - /placeholder: "Par exemple : 300"
                  - text: "350"
                - paragraph [ref=f2e190]: Nombre de personnes que la salle peut accueillir.
            - region [ref=f2e191]:
              - generic [ref=f2e192]:
                - generic [aria-hidden] [ref=f2e193]: "2"
                - generic [ref=f2e194]:
                  - heading "Prix et acompte" [level=2] [ref=f2e195]
                  - paragraph [ref=f2e196]: Les frais de service d’Event Village s’ajoutent au prix et sont montrés au client avant qu’il paie.
              - generic [ref=f2e197]:
                - generic [ref=f2e198]:
                  - generic [ref=f2e200]:
                    - text: Prix par jour (F CFA)*
                    - generic [ref=f2e201]: (obligatoire)
                  - textbox "Prix par jour (F CFA) (obligatoire)" [ref=f2e202]:
                    - /placeholder: "Par exemple : 150 000"
                    - text: "450000"
                - generic [ref=f2e203]:
                  - generic [ref=f2e204]: Prix par heure (F CFA)
                  - textbox "Prix par heure (F CFA)" [ref=f2e206]:
                    - /placeholder: Facultatif
                    - text: "60000"
                  - paragraph [ref=f2e207]: Facultatif. Laissez vide si la salle ne se loue qu’à la journée.
              - group "Acompte" [ref=f2e208]:
                - paragraph [ref=f2e210]: Le client paie l’acompte en réservant pour garder la date. La date est tenue 15 minutes le temps de payer l’acompte. Le solde est à payer au plus tard 7 jours avant la date ; pour une date plus proche, tout se paie en une fois.
                - generic [ref=f2e211]:
                  - generic [ref=f2e212] [cursor=pointer]:
                    - 'radio "Acompte d’Event Village : 30 % 30 % du prix, la valeur par défaut fixée par Event Village." [ref=f2e213]'
                    - generic [ref=f2e214]:
                      - generic [ref=f2e215]: "Acompte d’Event Village : 30 %"
                      - generic [ref=f2e216]: 30 % du prix, la valeur par défaut fixée par Event Village.
                  - generic [ref=f2e217] [cursor=pointer]:
                    - radio "Pourcentage du prix Vous choisissez la part du prix payée à la réservation." [checked] [ref=f2e218]
                    - generic [ref=f2e219]:
                      - generic [ref=f2e220]: Pourcentage du prix
                      - generic [ref=f2e221]: Vous choisissez la part du prix payée à la réservation.
                  - generic [ref=f2e222] [cursor=pointer]:
                    - radio "Montant fixe Le même acompte en francs CFA, quelle que soit la durée." [ref=f2e223]
                    - generic [ref=f2e224]:
                      - generic [ref=f2e225]: Montant fixe
                      - generic [ref=f2e226]: Le même acompte en francs CFA, quelle que soit la durée.
                - generic [ref=f2e227]:
                  - generic [ref=f2e229]:
                    - text: Acompte (en % du prix)*
                    - generic [ref=f2e230]: (obligatoire)
                  - textbox "Acompte (en % du prix) (obligatoire)" [ref=f2e231]:
                    - /placeholder: "Par exemple : 30"
                    - text: "40"
                  - paragraph [ref=f2e232]: De 1 à 100 %.
            - region [ref=f2e233]:
              - generic [ref=f2e234]:
                - generic [aria-hidden] [ref=f2e235]: "3"
                - generic [ref=f2e236]:
                  - heading "Règle d’annulation" [level=2] [ref=f2e237]
                  - paragraph [ref=f2e238]: Elle est montrée au client avant qu’il paie. Une réservation déjà faite garde la règle de sa création.
              - group "Choisissez la règle d’annulation" [ref=f2e239]:
                - generic [ref=f2e241] [cursor=pointer]:
                  - 'radio "Souple Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite." [ref=f2e242]'
                  - generic [ref=f2e243]:
                    - generic [ref=f2e244]: Souple
                    - generic [ref=f2e245]: "Règle Souple : remboursement total si le client annule au moins 7 jours avant la date, 50 % ensuite."
                - generic [ref=f2e246] [cursor=pointer]:
                  - 'radio "Modérée Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite." [checked] [ref=f2e247]'
                  - generic [ref=f2e248]:
                    - generic [ref=f2e249]: Modérée
                    - generic [ref=f2e250]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=f2e251] [cursor=pointer]:
                  - 'radio "Stricte Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite." [ref=f2e252]'
                  - generic [ref=f2e253]:
                    - generic [ref=f2e254]: Stricte
                    - generic [ref=f2e255]: "Règle Stricte : 50 % remboursés si le client annule au moins 30 jours avant la date, rien ensuite."
            - region [ref=f2e256]:
              - generic [ref=f2e257]:
                - generic [aria-hidden] [ref=f2e258]: "4"
                - generic [ref=f2e259]:
                  - heading "Adresse et position" [level=2] [ref=f2e260]
                  - paragraph [ref=f2e261]: Pour que les clients trouvent la salle.
              - generic [ref=f2e262]:
                - generic [ref=f2e263]:
                  - generic [ref=f2e265]:
                    - text: Adresse*
                    - generic [ref=f2e266]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f2e267]:
                    - /placeholder: Rue, quartier, point de repère
                    - text: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                  - paragraph [ref=f2e268]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=f2e269]:
                  - generic [ref=f2e271]:
                    - text: Ville*
                    - generic [ref=f2e272]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f2e274] [cursor=pointer]:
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
              - group "Position sur la carte (obligatoire)" [ref=f2e275]:
                - generic [ref=f2e276]:
                  - text: Position sur la carte*
                  - generic [ref=f2e277]: (obligatoire)
                - generic [ref=f2e278]:
                  - search "Rechercher un lieu" [ref=f2e279]:
                    - generic [ref=f2e280]:
                      - generic [ref=f2e281]:
                        - generic [ref=f2e282]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=f2e284]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=f2e285] [cursor=pointer]
                    - generic [ref=f2e291]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=f2e293]:
                    - paragraph [ref=f2e294]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                    - button "Ma position" [ref=f2e295] [cursor=pointer]
                  - region "Carte du lieu" [ref=f2e302]:
                    - img "Repère de la position du lieu" [ref=f2e303] [cursor=pointer]
                    - generic:
                      - generic [ref=f2e304]:
                        - button "Zoom avant" [ref=f2e305] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e306] [cursor=pointer]: −
                      - generic [ref=f2e307]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e308] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e309] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e310] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - generic [ref=f2e311]:
                    - generic [ref=f2e312]:
                      - generic [ref=f2e313]: Latitude
                      - textbox "Latitude" [ref=f2e315]:
                        - /placeholder: "Par exemple : 14.6937"
                        - text: "14.6712"
                    - generic [ref=f2e316]:
                      - generic [ref=f2e317]: Longitude
                      - textbox "Longitude" [ref=f2e319]:
                        - /placeholder: "Par exemple : -17.4441"
                        - text: "-17.437"
                  - status [ref=f2e320]:
                    - generic [ref=f2e324]: Position choisie
            - region [ref=f2e325]:
              - generic [ref=f2e326]:
                - generic [aria-hidden] [ref=f2e327]: "5"
                - generic [ref=f2e328]:
                  - heading "Équipements" [level=2] [ref=f2e329]
                  - paragraph [ref=f2e330]: "Touchez un équipement pour l’ajouter ou le retirer (30 au plus). Choisis : 8."
              - group "Équipements proposés" [ref=f2e331]:
                - button "Climatisation" [pressed] [ref=f2e332] [cursor=pointer]
                - button "Sonorisation" [pressed] [ref=f2e335] [cursor=pointer]
                - button "Éclairage" [ref=f2e338] [cursor=pointer]
                - button "Scène" [pressed] [ref=f2e339] [cursor=pointer]
                - button "Parking" [ref=f2e342] [cursor=pointer]
                - button "Cuisine" [ref=f2e343] [cursor=pointer]
                - button "Groupe électrogène" [pressed] [ref=f2e344] [cursor=pointer]
                - button "Wi-Fi" [ref=f2e347] [cursor=pointer]
                - button "Tables et chaises" [ref=f2e348] [cursor=pointer]
                - button "Vestiaire" [ref=f2e349] [cursor=pointer]
                - button "Accès en fauteuil roulant" [ref=f2e350] [cursor=pointer]
                - button "Espace extérieur" [ref=f2e351] [cursor=pointer]
              - generic [ref=f2e352]:
                - paragraph [ref=f2e353]: Vos équipements
                - group "Vos équipements" [ref=f2e354]:
                  - button "Retirer Piste de danse" [pressed] [ref=f2e355] [cursor=pointer]: Piste de danse
                  - button "Retirer Cuisine équipée" [pressed] [ref=f2e358] [cursor=pointer]: Cuisine équipée
                  - button "Retirer Parking surveillé" [pressed] [ref=f2e361] [cursor=pointer]: Parking surveillé
                  - button "Retirer Terrasse" [pressed] [ref=f2e364] [cursor=pointer]: Terrasse
              - generic [ref=f2e367]:
                - generic [ref=f2e368]:
                  - generic [ref=f2e369]: Autre équipement
                  - textbox "Autre équipement" [ref=f2e371]:
                    - /placeholder: "Par exemple : Piste de danse"
                - button "Ajouter" [ref=f2e372] [cursor=pointer]
            - region [ref=f2e376]:
              - generic [ref=f2e377]:
                - generic [aria-hidden] [ref=f2e378]: "6"
                - generic [ref=f2e379]:
                  - heading "Photos" [level=2] [ref=f2e380]
                  - paragraph [ref=f2e381]: "De 1 à 12 photos. La première est la photo principale, montrée sur la carte de la salle. Photos : 1 sur 12."
              - list "Photos de la salle, dans l’ordre d’affichage" [ref=f2e382]:
                - listitem [ref=f2e383]:
                  - generic [ref=f2e384]:
                    - img "Photo principale de la salle" [ref=f2e385]
                    - generic [ref=f2e386]: Photo principale
                  - generic [ref=f2e387]:
                    - generic [ref=f2e388]: "1"
                    - generic [ref=f2e389]:
                      - button "Placer la photo 1 avant" [disabled] [ref=f2e390]
                      - button "Placer la photo 1 après" [disabled] [ref=f2e394]
                      - button "Retirer la photo 1" [ref=f2e398] [cursor=pointer]
              - paragraph [ref=f2e403]
              - generic [ref=f2e404]:
                - generic [ref=f2e405]: Ajouter une autre photo
                - button "Ajouter une autre photo" [ref=f2e406]
                - generic [ref=f2e407] [cursor=pointer]: Choisir une image ou la déposer ici
                - paragraph [ref=f2e414]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; elle est enregistrée dans un format léger pour s’afficher vite.
            - generic [ref=f2e415]:
              - link "Annuler" [ref=f2e416] [cursor=pointer]:
                - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
              - button "Enregistrer les modifications" [ref=f2e418] [cursor=pointer]
  - alert [ref=f2e425]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-modification (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```