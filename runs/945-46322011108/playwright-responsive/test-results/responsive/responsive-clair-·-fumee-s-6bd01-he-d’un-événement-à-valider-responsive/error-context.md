# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-evenement — Fiche d’un événement à valider
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-evenement (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-evenement à 360 px : exception sur /admin/events/241b9d07-156f-48cc-bfa4-dba93a8d8c7f : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 65 non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e177]:
            - link "Retour aux événements" [ref=f5e179] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=f5e184]:
              - generic [ref=f5e185]:
                - generic [ref=f5e186]:
                  - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e187]: En attente de validation
                  - generic [ref=f5e190]: Festivals
                - heading "Festival des musiques du Saloum" [level=1] [ref=f5e191]
                - paragraph [ref=f5e192]: Sine-Saloum Culture & Loisirs · ven. 1 janv. 2027 à 17:00
              - generic [ref=f5e193]:
                - button "Refuser" [ref=f5e194] [cursor=pointer]
                - button "Valider" [ref=f5e196] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=f5e198] [cursor=pointer]:
                  - /url: /partner/events/241b9d07-156f-48cc-bfa4-dba93a8d8c7f
                - link "Équipe de cet événement" [ref=f5e204] [cursor=pointer]:
                  - /url: /partner/events/241b9d07-156f-48cc-bfa4-dba93a8d8c7f?tab=equipe
          - generic [ref=f5e212]:
            - generic [ref=f5e213]:
              - region [ref=f5e214]:
                - heading "Dates et lieu" [level=2] [ref=f5e215]
                - generic [ref=f5e216]:
                  - generic [ref=f5e217]:
                    - term [ref=f5e218]: Début
                    - definition [ref=f5e222]: ven. 1 janv. 2027 à 17:00
                  - generic [ref=f5e223]:
                    - term [ref=f5e224]: Fin
                    - definition [ref=f5e229]: sam. 2 janv. 2027 à 00:00
                  - generic [ref=f5e230]:
                    - term [ref=f5e231]: Lieu
                    - definition [ref=f5e236]: Parc de la Promenade, Kaolack
                  - generic [ref=f5e237]:
                    - term [ref=f5e238]: Jauge déclarée
                    - definition [ref=f5e245]: 1 000 personnes
                - generic [ref=f5e246]:
                  - 'region "Carte : Parc de la Promenade" [ref=f5e247]':
                    - generic:
                      - 'img "Emplacement : Parc de la Promenade" [ref=f5e248] [cursor=pointer]'
                      - generic [ref=f5e249]:
                        - strong [ref=f5e252]: Parc de la Promenade
                        - button "Fermer la bulle" [ref=f5e254] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=f5e255]:
                        - button "Zoom avant" [ref=f5e256] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f5e257] [cursor=pointer]: −
                      - generic [ref=f5e258]:
                        - text: ©
                        - link "Stadia Maps" [ref=f5e259] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f5e260] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f5e261] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=f5e262] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.144,-16.066
                - generic [ref=f5e272]:
                  - generic [ref=f5e273]:
                    - term [ref=f5e274]: Adresse
                    - definition [ref=f5e275]: Parc de la Promenade, Kaolack
                  - generic [ref=f5e276]:
                    - term [ref=f5e277]: Stationnement
                    - definition [ref=f5e278]: Stationnement surveillé à proximité.
                  - generic [ref=f5e279]:
                    - term [ref=f5e280]: Règlement
                    - definition [ref=f5e281]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region [ref=f5e282]:
                - heading "Description" [level=2] [ref=f5e283]
                - paragraph [ref=f5e284]: Deux jours de concerts gratuits pour les moins de douze ans, scène jeunes talents et village associatif.
              - region [ref=f5e285]:
                - heading "Programme" [level=2] [ref=f5e286]
                - list [ref=f5e287]:
                  - listitem [ref=f5e288]:
                    - generic [ref=f5e289]: 17:00
                    - generic [ref=f5e291]:
                      - generic [ref=f5e292]: Scène jeunes talents
                      - generic [ref=f5e293]: Artiste
                  - listitem [ref=f5e295]:
                    - generic [ref=f5e296]: 20:00
                    - generic [ref=f5e297]:
                      - generic [ref=f5e298]:
                        - generic [ref=f5e299]: Tête d’affiche
                        - generic [ref=f5e300]: Artiste
                      - paragraph [ref=f5e302]: Orchestre du Sine
              - region [ref=f5e303]:
                - heading "Catégories et prix" [level=2] [ref=f5e304]
                - region "Catégories de billets, tous canaux et inactives comprises" [ref=f5e306]:
                  - table [ref=f5e307]:
                    - caption [ref=f5e308]: Catégories de billets, tous canaux et inactives comprises
                    - rowgroup [ref=f5e309]:
                      - row [ref=f5e310]:
                        - columnheader "Catégorie" [ref=f5e311]
                        - columnheader "Prix" [ref=f5e312]
                        - columnheader "Quota" [ref=f5e313]
                        - columnheader "Période de vente" [ref=f5e314]
                        - columnheader "Par commande" [ref=f5e315]
                        - columnheader "Au contrôle" [ref=f5e316]
                        - columnheader "Canaux et état" [ref=f5e317]
                    - rowgroup [ref=f5e318]:
                      - row [ref=f5e319]:
                        - cell "Pass journée Une journée." [ref=f5e320]:
                          - generic [ref=f5e321]:
                            - generic [ref=f5e322]: Pass journée
                            - generic [ref=f5e323]: Une journée.
                        - cell "3 000 F CFA" [ref=f5e324]
                        - cell "800" [ref=f5e325]
                        - cell "Du mar. 17 nov. 2026 à 23:14 · jusqu’à l’événement" [ref=f5e326]
                        - cell "10 au plus" [ref=f5e328]
                        - cell "Blanc Aucune consigne" [ref=f5e329]:
                          - generic [ref=f5e330]:
                            - generic [ref=f5e331]: Blanc
                            - generic [ref=f5e334]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f5e335]:
                          - generic [ref=f5e336]:
                            - generic [ref=f5e337]: En ligne et au guichet
                            - generic [ref=f5e339]: Active
                      - row [ref=f5e341]:
                        - cell "Pass deux jours Les deux journées." [ref=f5e342]:
                          - generic [ref=f5e343]:
                            - generic [ref=f5e344]: Pass deux jours
                            - generic [ref=f5e345]: Les deux journées.
                        - cell "5 000 F CFA" [ref=f5e346]
                        - cell "200" [ref=f5e347]
                        - cell "Du mar. 17 nov. 2026 à 23:14 · jusqu’à l’événement" [ref=f5e348]
                        - cell "10 au plus" [ref=f5e350]
                        - cell "Noir Aucune consigne" [ref=f5e351]:
                          - generic [ref=f5e352]:
                            - generic [ref=f5e353]: Noir
                            - generic [ref=f5e356]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f5e357]:
                          - generic [ref=f5e358]:
                            - generic [ref=f5e359]: En ligne et au guichet
                            - generic [ref=f5e361]: Active
              - region [ref=f5e363]:
                - heading "Contrôle à l’entrée" [level=2] [ref=f5e364]
                - paragraph [ref=f5e365]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=f5e366]:
              - region [ref=f5e367]:
                - heading "Affiche" [level=2] [ref=f5e368]
                - img "Affiche de « Festival des musiques du Saloum »" [ref=f5e369]
              - region [ref=f5e370]:
                - heading "Organisateur" [level=2] [ref=f5e371]
                - generic [ref=f5e372]:
                  - generic [ref=f5e373]:
                    - term [ref=f5e374]: Structure
                    - definition [ref=f5e380]:
                      - text: Sine-Saloum Culture & Loisirs
                      - generic [ref=f5e381]: Saloum Culture
                      - generic [ref=f5e382]: Compte validé
                  - generic [ref=f5e385]:
                    - term [ref=f5e386]: Responsable
                    - definition [ref=f5e393]: Ousmane Faye
                  - generic [ref=f5e394]:
                    - term [ref=f5e395]: Téléphone
                    - definition [ref=f5e399]:
                      - link "+221700000102" [ref=f5e400] [cursor=pointer]:
                        - /url: tel:+221700000102
                  - generic [ref=f5e401]:
                    - term [ref=f5e402]: Email
                    - definition [ref=f5e407]:
                      - link "ousmane.faye@demo.eventvillage.local" [ref=f5e408] [cursor=pointer]:
                        - /url: mailto:ousmane.faye@demo.eventvillage.local
                  - generic [ref=f5e409]:
                    - term [ref=f5e410]: Ville
                    - definition [ref=f5e415]: Kaolack
              - region [ref=f5e416]:
                - heading "Historique des statuts" [level=2] [ref=f5e417]
                - list [ref=f5e418]:
                  - listitem [ref=f5e419]:
                    - paragraph [ref=f5e421]: Brouillon → En attente de validation
                    - paragraph [ref=f5e422]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=f5e423]:
                      - time [ref=f5e424]: dim. 29 nov. 2026 à 23:15
                  - listitem [ref=f5e425]:
                    - paragraph [ref=f5e427]: "Création : Brouillon"
                    - paragraph [ref=f5e428]: Ousmane Faye (Partenaire) · Création
                    - paragraph [ref=f5e429]:
                      - time [ref=f5e430]: dim. 29 nov. 2026 à 23:15
  - alert [ref=f5e431]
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
      |                                                                                        ^ Error: contrôles responsive de adm-evenement (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```