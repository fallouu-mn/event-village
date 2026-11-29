# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-etablissement — Fiche d’un établissement en attente de validation
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-etablissement (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-etablissement à 768 px : exception sur /admin/venues/3f491a90-6db3-4c92-9bb3-ae03ba53a22d : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e69]:
          - paragraph [ref=f2e70]: Finances
          - link "Finance" [ref=f2e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f2e76]:
          - paragraph [ref=f2e77]: Engagement
          - generic [ref=f2e78]:
            - link "Parrainage" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e93]:
          - paragraph [ref=f2e94]: Système
          - generic [ref=f2e95]:
            - link "Réglages" [ref=f2e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e141]: ES
          - generic [ref=f2e142]:
            - generic [ref=f2e143]: Elhadji SuperAdmin
            - generic [ref=f2e144]: Super-administrateur
        - generic [ref=f2e145]:
          - button "Se déconnecter" [ref=f2e146] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e151] [cursor=pointer]
    - generic [ref=f2e159]:
      - banner [ref=f2e160]:
        - link "Rechercher un événement…" [ref=f2e162] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e167]:
          - button "Notifications, 65 non lues" [ref=f2e169] [cursor=pointer]:
            - generic [ref=f2e173]: "65"
          - button "Elhadji SuperAdmin" [ref=f2e175] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e176]: ES
      - main [ref=f2e178]:
        - generic [ref=f2e180]:
          - generic [ref=f2e181]:
            - link "Retour aux établissements" [ref=f2e183] [cursor=pointer]:
              - /url: /admin/venues
            - generic [ref=f2e189]:
              - generic [ref=f2e190]:
                - generic [ref=f2e191]: En attente de validation
                - generic [ref=f2e193]: Bar
              - heading "Le Comptoir de la Médina" [level=1] [ref=f2e195]
              - paragraph [ref=f2e196]: Baobab Scène · Dakar
          - region [ref=f2e197]:
            - heading "Décision" [level=2] [ref=f2e199]
            - paragraph [ref=f2e200]:
              - generic [ref=f2e205]:
                - text: Envoyé en validation le
                - time [ref=f2e206]: dim. 29 nov. 2026 à 23:15
            - generic [ref=f2e208]:
              - button "Valider l’établissement" [ref=f2e209] [cursor=pointer]
              - button "Refuser" [ref=f2e215] [cursor=pointer]
          - generic [ref=f2e222]:
            - generic [ref=f2e223]:
              - region [ref=f2e224]:
                - heading "Photos" [level=2] [ref=f2e226]
                - figure "Photo 1 sur 1 Voir en taille réelle" [ref=f2e228]:
                  - 'img "Le Comptoir de la Médina : photo 1 sur 1" [ref=f2e230]'
                  - generic [ref=f2e231]:
                    - generic [ref=f2e232]: Photo 1 sur 1
                    - link "Voir en taille réelle" [ref=f2e233] [cursor=pointer]:
                      - /url: http://127.0.0.1:54321/storage/v1/object/public/public-images/venues/b08ca383-c235-435a-b736-d1635b3f3eef/1795994128857_3b311705.webp
              - region [ref=f2e240]:
                - heading "Description" [level=2] [ref=f2e242]
                - paragraph [ref=f2e243]: Bar à jus et cocktails sans alcool, musique live le week-end. Tables hautes au comptoir et salon au calme pour les groupes.
              - region [ref=f2e244]:
                - heading "Réservation des tables" [level=2] [ref=f2e246]
                - generic [ref=f2e247]:
                  - generic [ref=f2e248]:
                    - term [ref=f2e249]: Acompte
                    - definition [ref=f2e254]: "Gratuit : aucun acompte demandé"
                  - generic [ref=f2e255]:
                    - term [ref=f2e256]: Confirmation
                    - definition [ref=f2e261]:
                      - text: Confirmation immédiate
                      - generic [ref=f2e262]: La table est réservée dès que le client valide (et paie l’acompte s’il y en a un).
                  - generic [ref=f2e263]:
                    - term [ref=f2e264]: Durée d’un créneau
                    - definition [ref=f2e269]: 1 h 30
                  - generic [ref=f2e270]:
                    - term [ref=f2e271]: Plan de salle
                    - definition [ref=f2e278]:
                      - text: Non montré aux clients
                      - generic [ref=f2e279]: Les clients ne choisissent pas leur table sur un plan.
              - region [ref=f2e280]:
                - heading "Horaires de la semaine" [level=2] [ref=f2e282]
                - generic [ref=f2e283]:
                  - generic [ref=f2e284]:
                    - term [ref=f2e285]: Lundi
                    - definition [ref=f2e286]: Fermé
                  - generic [ref=f2e287]:
                    - term [ref=f2e288]: Mardi
                    - definition [ref=f2e289]:
                      - list [ref=f2e290]:
                        - listitem [ref=f2e291]: 18 h à 1 h (le lendemain)
                  - generic [ref=f2e292]:
                    - term [ref=f2e293]: Mercredi
                    - definition [ref=f2e294]:
                      - list [ref=f2e295]:
                        - listitem [ref=f2e296]: 18 h à 1 h (le lendemain)
                  - generic [ref=f2e297]:
                    - term [ref=f2e298]: Jeudi
                    - definition [ref=f2e299]:
                      - list [ref=f2e300]:
                        - listitem [ref=f2e301]: 18 h à 1 h (le lendemain)
                  - generic [ref=f2e302]:
                    - term [ref=f2e303]: Vendredi
                    - definition [ref=f2e304]:
                      - list [ref=f2e305]:
                        - listitem [ref=f2e306]: 18 h à 1 h (le lendemain)
                  - generic [ref=f2e307]:
                    - term [ref=f2e308]: Samedi
                    - definition [ref=f2e309]:
                      - list [ref=f2e310]:
                        - listitem [ref=f2e311]: 18 h à 1 h (le lendemain)
                  - generic [ref=f2e312]:
                    - term [ref=f2e313]: Dimanche
                    - definition [ref=f2e314]:
                      - list [ref=f2e315]:
                        - listitem [ref=f2e316]: 18 h à 1 h (le lendemain)
              - region [ref=f2e317]:
                - heading "Zones et tables" [level=2] [ref=f2e319]
                - region "Tables" [ref=f2e321]:
                  - generic [ref=f2e322]:
                    - heading "Tables" [level=3] [ref=f2e323]
                    - generic [ref=f2e324]: 3 tables
                  - list [ref=f2e325]:
                    - listitem [ref=f2e326]:
                      - generic [ref=f2e331]:
                        - generic [ref=f2e332]: Table C1
                        - generic [ref=f2e333]: 2 personnes
                    - listitem [ref=f2e334]:
                      - generic [ref=f2e339]:
                        - generic [ref=f2e340]: Table C2
                        - generic [ref=f2e341]: 2 personnes
                    - listitem [ref=f2e342]:
                      - generic [ref=f2e347]:
                        - generic [ref=f2e348]: Table S1
                        - generic [ref=f2e349]: 2 à 6 personnes
              - region [ref=f2e350]:
                - heading "Adresse" [level=2] [ref=f2e352]
                - generic [ref=f2e354]:
                  - term [ref=f2e355]: Adresse
                  - definition [ref=f2e360]: 45, avenue Blaise-Diagne, Médina, Dakar
                - 'region "Carte : Le Comptoir de la Médina" [ref=f2e362]':
                  - generic:
                    - 'img "Emplacement : Le Comptoir de la Médina" [ref=f2e363] [cursor=pointer]'
                    - generic [ref=f2e364]:
                      - strong [ref=f2e367]: Le Comptoir de la Médina
                      - button "Fermer la bulle" [ref=f2e369] [cursor=pointer]: ×
                  - generic:
                    - generic [ref=f2e370]:
                      - button "Zoom avant" [ref=f2e371] [cursor=pointer]: +
                      - button "Zoom arrière" [ref=f2e372] [cursor=pointer]: −
                    - generic [ref=f2e373]:
                      - text: ©
                      - link "Stadia Maps" [ref=f2e374] [cursor=pointer]:
                        - /url: https://stadiamaps.com/
                      - text: ©
                      - link "OpenMapTiles" [ref=f2e375] [cursor=pointer]:
                        - /url: https://openmaptiles.org/
                      - text: ©
                      - link "contributeurs OpenStreetMap" [ref=f2e376] [cursor=pointer]:
                        - /url: https://www.openstreetmap.org/copyright
            - generic [ref=f2e377]:
              - region [ref=f2e378]:
                - heading "Partenaire" [level=2] [ref=f2e380]
                - generic [ref=f2e381]:
                  - generic [ref=f2e382]:
                    - term [ref=f2e383]: Nom
                    - definition [ref=f2e389]:
                      - text: Baobab Scène
                      - generic [ref=f2e390]: Compte validé
                  - generic [ref=f2e393]:
                    - term [ref=f2e394]: Téléphone
                    - definition [ref=f2e398]:
                      - link "+221700000101" [ref=f2e399] [cursor=pointer]:
                        - /url: tel:+221700000101
                  - generic [ref=f2e400]:
                    - term [ref=f2e401]: Email
                    - definition [ref=f2e406]:
                      - link "mariama.ndiaye@demo.eventvillage.local" [ref=f2e407] [cursor=pointer]:
                        - /url: mailto:mariama.ndiaye@demo.eventvillage.local
                  - generic [ref=f2e408]:
                    - term [ref=f2e409]: Ville
                    - definition [ref=f2e414]: Dakar
              - region [ref=f2e415]:
                - heading "Réservations" [level=2] [ref=f2e417]
                - generic [ref=f2e419]:
                  - term [ref=f2e420]: À venir
                  - definition [ref=f2e426]: Aucune réservation à venir
              - region [ref=f2e427]:
                - heading "Historique" [level=2] [ref=f2e429]
                - generic [ref=f2e430]:
                  - generic [ref=f2e431]:
                    - term [ref=f2e432]: Créé le
                    - definition [ref=f2e433]:
                      - time [ref=f2e434]: dim. 29 nov. 2026 à 23:15
                  - generic [ref=f2e435]:
                    - term [ref=f2e436]: Envoyé en validation le
                    - definition [ref=f2e437]:
                      - time [ref=f2e438]: dim. 29 nov. 2026 à 23:15
                - list [ref=f2e439]:
                  - listitem [ref=f2e440]:
                    - paragraph [ref=f2e442]: Horaires modifiés
                    - paragraph [ref=f2e443]:
                      - time [ref=f2e444]: dim. 29 nov. 2026 à 23:15
                  - listitem [ref=f2e445]:
                    - paragraph [ref=f2e447]: Créé et envoyé en validation
                    - paragraph [ref=f2e448]:
                      - time [ref=f2e449]: dim. 29 nov. 2026 à 23:15
  - alert [ref=f2e450]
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
      |                                                                                        ^ Error: contrôles responsive de adm-etablissement (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```