# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-evenement — Fiche d’un événement à valider
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-evenement (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Partenaires" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f2e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Finances
          - generic [ref=f2e85]:
            - link "Finance" [ref=f2e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f2e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f2e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f2e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f2e104]:
          - paragraph [ref=f2e105]: Engagement
          - generic [ref=f2e106]:
            - link "Parrainage" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f2e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e129]:
          - paragraph [ref=f2e130]: Système
          - generic [ref=f2e131]:
            - link "Réglages" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f2e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f2e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f2e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e173]: ES
          - generic [ref=f2e174]:
            - generic [ref=f2e175]: Elhadji SuperAdmin
            - generic [ref=f2e176]: Super-administrateur
        - generic [ref=f2e177]:
          - button "Se déconnecter" [ref=f2e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e183] [cursor=pointer]':
            - generic [ref=f2e184]: "Mode d'affichage :"
            - generic [ref=f2e185]: passer en mode clair
    - generic [ref=f2e191]:
      - banner [ref=f2e192]:
        - generic [ref=f2e193]:
          - link "Rechercher un événement…" [ref=f2e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e200]:
            - button "Notifications, 65 non lues" [ref=f2e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f2e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e209]: ES
      - main [ref=f2e211]:
        - generic [ref=f2e213]:
          - generic [ref=f2e214]:
            - link "Retour aux événements" [ref=f2e216] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=f2e221]:
              - generic [ref=f2e222]:
                - generic [ref=f2e223]:
                  - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e224]: En attente de validation
                  - generic [ref=f2e227]: Festivals
                - heading "Festival des musiques du Saloum" [level=1] [ref=f2e228]
                - paragraph [ref=f2e229]: Sine-Saloum Culture & Loisirs · lun. 18 janv. 2027 à 17:00
              - generic [ref=f2e230]:
                - button "Refuser" [ref=f2e231] [cursor=pointer]
                - button "Valider" [ref=f2e233] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=f2e235] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
                - link "Équipe de cet événement" [ref=f2e241] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3?tab=equipe
          - generic [ref=f2e249]:
            - generic [ref=f2e250]:
              - region [ref=f2e251]:
                - heading "Dates et lieu" [level=2] [ref=f2e252]
                - generic [ref=f2e253]:
                  - generic [ref=f2e254]:
                    - term [ref=f2e255]: Début
                    - definition [ref=f2e259]: lun. 18 janv. 2027 à 17:00
                  - generic [ref=f2e260]:
                    - term [ref=f2e261]: Fin
                    - definition [ref=f2e266]: mar. 19 janv. 2027 à 00:00
                  - generic [ref=f2e267]:
                    - term [ref=f2e268]: Lieu
                    - definition [ref=f2e273]: Parc de la Promenade, Kaolack
                  - generic [ref=f2e274]:
                    - term [ref=f2e275]: Jauge déclarée
                    - definition [ref=f2e282]: 1 000 personnes
                - generic [ref=f2e283]:
                  - 'region "Carte : Parc de la Promenade" [ref=f2e284]':
                    - generic:
                      - 'img "Emplacement : Parc de la Promenade" [ref=f2e285] [cursor=pointer]'
                      - generic [ref=f2e286]:
                        - strong [ref=f2e289]: Parc de la Promenade
                        - button "Fermer la bulle" [ref=f2e291] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=f2e292]:
                        - button "Zoom avant" [ref=f2e293] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e294] [cursor=pointer]: −
                      - generic [ref=f2e295]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e296] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e297] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e298] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=f2e299] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.144,-16.066
                - generic [ref=f2e309]:
                  - generic [ref=f2e310]:
                    - term [ref=f2e311]: Adresse
                    - definition [ref=f2e312]: Parc de la Promenade, Kaolack
                  - generic [ref=f2e313]:
                    - term [ref=f2e314]: Stationnement
                    - definition [ref=f2e315]: Stationnement surveillé à proximité.
                  - generic [ref=f2e316]:
                    - term [ref=f2e317]: Règlement
                    - definition [ref=f2e318]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region [ref=f2e319]:
                - heading "Description" [level=2] [ref=f2e320]
                - paragraph [ref=f2e321]: Deux jours de concerts gratuits pour les moins de douze ans, scène jeunes talents et village associatif.
              - region [ref=f2e322]:
                - heading "Programme" [level=2] [ref=f2e323]
                - list [ref=f2e324]:
                  - listitem [ref=f2e325]:
                    - generic [ref=f2e326]: 17:00
                    - generic [ref=f2e328]:
                      - generic [ref=f2e329]: Scène jeunes talents
                      - generic [ref=f2e330]: Artiste
                  - listitem [ref=f2e332]:
                    - generic [ref=f2e333]: 20:00
                    - generic [ref=f2e334]:
                      - generic [ref=f2e335]:
                        - generic [ref=f2e336]: Tête d’affiche
                        - generic [ref=f2e337]: Artiste
                      - paragraph [ref=f2e339]: Orchestre du Sine
              - region [ref=f2e340]:
                - heading "Catégories et prix" [level=2] [ref=f2e341]
                - region "Catégories de billets, tous canaux et inactives comprises" [ref=f2e343]:
                  - table [ref=f2e344]:
                    - caption [ref=f2e345]: Catégories de billets, tous canaux et inactives comprises
                    - rowgroup [ref=f2e346]:
                      - row [ref=f2e347]:
                        - columnheader "Catégorie" [ref=f2e348]
                        - columnheader "Prix" [ref=f2e349]
                        - columnheader "Quantité mise en vente" [ref=f2e350]
                        - columnheader "Période de vente" [ref=f2e351]
                        - columnheader "Par commande" [ref=f2e352]
                        - columnheader "Au contrôle" [ref=f2e353]
                        - columnheader "Canaux et état" [ref=f2e354]
                    - rowgroup [ref=f2e355]:
                      - row [ref=f2e356]:
                        - cell "Pass journée Une journée." [ref=f2e357]:
                          - generic [ref=f2e358]:
                            - generic [ref=f2e359]: Pass journée
                            - generic [ref=f2e360]: Une journée.
                        - cell "3 000 F CFA" [ref=f2e361]
                        - cell "800" [ref=f2e362]
                        - cell "Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement" [ref=f2e363]
                        - cell "10 au plus" [ref=f2e365]
                        - cell "Blanc Aucune consigne" [ref=f2e366]:
                          - generic [ref=f2e367]:
                            - generic [ref=f2e368]: Blanc
                            - generic [ref=f2e371]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f2e372]:
                          - generic [ref=f2e373]:
                            - generic [ref=f2e374]: En ligne et au guichet
                            - generic [ref=f2e376]: Active
                      - row [ref=f2e378]:
                        - cell "Pass deux jours Les deux journées." [ref=f2e379]:
                          - generic [ref=f2e380]:
                            - generic [ref=f2e381]: Pass deux jours
                            - generic [ref=f2e382]: Les deux journées.
                        - cell "5 000 F CFA" [ref=f2e383]
                        - cell "200" [ref=f2e384]
                        - cell "Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement" [ref=f2e385]
                        - cell "10 au plus" [ref=f2e387]
                        - cell "Noir Aucune consigne" [ref=f2e388]:
                          - generic [ref=f2e389]:
                            - generic [ref=f2e390]: Noir
                            - generic [ref=f2e393]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f2e394]:
                          - generic [ref=f2e395]:
                            - generic [ref=f2e396]: En ligne et au guichet
                            - generic [ref=f2e398]: Active
              - region [ref=f2e400]:
                - heading "Contrôle à l’entrée" [level=2] [ref=f2e401]
                - paragraph [ref=f2e402]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=f2e403]:
              - region [ref=f2e404]:
                - heading "Affiche" [level=2] [ref=f2e405]
                - img "Affiche de « Festival des musiques du Saloum »" [ref=f2e406]
              - region [ref=f2e407]:
                - heading "Organisateur" [level=2] [ref=f2e408]
                - generic [ref=f2e409]:
                  - generic [ref=f2e410]:
                    - term [ref=f2e411]: Structure
                    - definition [ref=f2e417]:
                      - text: Sine-Saloum Culture & Loisirs
                      - generic [ref=f2e418]: Saloum Culture
                      - generic [ref=f2e419]: Compte validé
                  - generic [ref=f2e422]:
                    - term [ref=f2e423]: Responsable
                    - definition [ref=f2e430]: Ousmane Faye
                  - generic [ref=f2e431]:
                    - term [ref=f2e432]: Téléphone
                    - definition [ref=f2e436]:
                      - link "+221700000102" [ref=f2e437] [cursor=pointer]:
                        - /url: tel:+221700000102
                  - generic [ref=f2e438]:
                    - term [ref=f2e439]: Email
                    - definition [ref=f2e444]:
                      - link "ousmane.faye@demo.eventvillage.local" [ref=f2e445] [cursor=pointer]:
                        - /url: mailto:ousmane.faye@demo.eventvillage.local
                  - generic [ref=f2e446]:
                    - term [ref=f2e447]: Ville
                    - definition [ref=f2e452]: Kaolack
              - region [ref=f2e453]:
                - heading "Historique des statuts" [level=2] [ref=f2e454]
                - list [ref=f2e455]:
                  - listitem [ref=f2e456]:
                    - paragraph [ref=f2e458]: Brouillon → En attente de validation
                    - paragraph [ref=f2e459]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=f2e460]:
                      - time [ref=f2e461]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=f2e462]:
                    - paragraph [ref=f2e464]: "Création : Brouillon"
                    - paragraph [ref=f2e465]: Ousmane Faye (Partenaire) · Création
                    - paragraph [ref=f2e466]:
                      - time [ref=f2e467]: mer. 16 déc. 2026 à 14:43
  - alert [ref=f2e468]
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
      |                                                                                        ^ Error: contrôles responsive de adm-evenement (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```