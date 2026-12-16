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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Partenaires" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f5e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f5e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f5e83]:
          - paragraph [ref=f5e84]: Finances
          - generic [ref=f5e85]:
            - link "Finance" [ref=f5e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f5e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f5e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f5e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f5e104]:
          - paragraph [ref=f5e105]: Engagement
          - generic [ref=f5e106]:
            - link "Parrainage" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f5e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e129]:
          - paragraph [ref=f5e130]: Système
          - generic [ref=f5e131]:
            - link "Réglages" [ref=f5e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f5e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e173]: ES
          - generic [ref=f5e174]:
            - generic [ref=f5e175]: Elhadji SuperAdmin
            - generic [ref=f5e176]: Super-administrateur
        - generic [ref=f5e177]:
          - button "Se déconnecter" [ref=f5e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e183] [cursor=pointer]':
            - generic [ref=f5e184]: "Mode d'affichage :"
            - generic [ref=f5e185]: passer en mode sombre
    - generic [ref=f5e191]:
      - banner [ref=f5e192]:
        - generic [ref=f5e193]:
          - link "Rechercher un événement…" [ref=f5e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e200]:
            - button "Notifications, 65 non lues" [ref=f5e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f5e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e209]: ES
      - main [ref=f5e211]:
        - generic [ref=f5e213]:
          - generic [ref=f5e214]:
            - link "Retour aux événements" [ref=f5e216] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=f5e221]:
              - generic [ref=f5e222]:
                - generic [ref=f5e223]:
                  - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e224]: En attente de validation
                  - generic [ref=f5e227]: Festivals
                - heading "Festival des musiques du Saloum" [level=1] [ref=f5e228]
                - paragraph [ref=f5e229]: Sine-Saloum Culture & Loisirs · lun. 18 janv. 2027 à 17:00
              - generic [ref=f5e230]:
                - button "Refuser" [ref=f5e231] [cursor=pointer]
                - button "Valider" [ref=f5e233] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=f5e235] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
                - link "Équipe de cet événement" [ref=f5e241] [cursor=pointer]:
                  - /url: /partner/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3?tab=equipe
          - generic [ref=f5e249]:
            - generic [ref=f5e250]:
              - region [ref=f5e251]:
                - heading "Dates et lieu" [level=2] [ref=f5e252]
                - generic [ref=f5e253]:
                  - generic [ref=f5e254]:
                    - term [ref=f5e255]: Début
                    - definition [ref=f5e259]: lun. 18 janv. 2027 à 17:00
                  - generic [ref=f5e260]:
                    - term [ref=f5e261]: Fin
                    - definition [ref=f5e266]: mar. 19 janv. 2027 à 00:00
                  - generic [ref=f5e267]:
                    - term [ref=f5e268]: Lieu
                    - definition [ref=f5e273]: Parc de la Promenade, Kaolack
                  - generic [ref=f5e274]:
                    - term [ref=f5e275]: Jauge déclarée
                    - definition [ref=f5e282]: 1 000 personnes
                - generic [ref=f5e283]:
                  - 'region "Carte : Parc de la Promenade" [ref=f5e284]':
                    - generic:
                      - 'img "Emplacement : Parc de la Promenade" [ref=f5e285] [cursor=pointer]'
                      - generic [ref=f5e286]:
                        - strong [ref=f5e289]: Parc de la Promenade
                        - button "Fermer la bulle" [ref=f5e291] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=f5e292]:
                        - button "Zoom avant" [ref=f5e293] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f5e294] [cursor=pointer]: −
                      - generic [ref=f5e295]:
                        - text: ©
                        - link "Stadia Maps" [ref=f5e296] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f5e297] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f5e298] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=f5e299] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.144,-16.066
                - generic [ref=f5e309]:
                  - generic [ref=f5e310]:
                    - term [ref=f5e311]: Adresse
                    - definition [ref=f5e312]: Parc de la Promenade, Kaolack
                  - generic [ref=f5e313]:
                    - term [ref=f5e314]: Stationnement
                    - definition [ref=f5e315]: Stationnement surveillé à proximité.
                  - generic [ref=f5e316]:
                    - term [ref=f5e317]: Règlement
                    - definition [ref=f5e318]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region [ref=f5e319]:
                - heading "Description" [level=2] [ref=f5e320]
                - paragraph [ref=f5e321]: Deux jours de concerts gratuits pour les moins de douze ans, scène jeunes talents et village associatif.
              - region [ref=f5e322]:
                - heading "Programme" [level=2] [ref=f5e323]
                - list [ref=f5e324]:
                  - listitem [ref=f5e325]:
                    - generic [ref=f5e326]: 17:00
                    - generic [ref=f5e328]:
                      - generic [ref=f5e329]: Scène jeunes talents
                      - generic [ref=f5e330]: Artiste
                  - listitem [ref=f5e332]:
                    - generic [ref=f5e333]: 20:00
                    - generic [ref=f5e334]:
                      - generic [ref=f5e335]:
                        - generic [ref=f5e336]: Tête d’affiche
                        - generic [ref=f5e337]: Artiste
                      - paragraph [ref=f5e339]: Orchestre du Sine
              - region [ref=f5e340]:
                - heading "Catégories et prix" [level=2] [ref=f5e341]
                - region "Catégories de billets, tous canaux et inactives comprises" [ref=f5e343]:
                  - table [ref=f5e344]:
                    - caption [ref=f5e345]: Catégories de billets, tous canaux et inactives comprises
                    - rowgroup [ref=f5e346]:
                      - row [ref=f5e347]:
                        - columnheader "Catégorie" [ref=f5e348]
                        - columnheader "Prix" [ref=f5e349]
                        - columnheader "Quantité mise en vente" [ref=f5e350]
                        - columnheader "Période de vente" [ref=f5e351]
                        - columnheader "Par commande" [ref=f5e352]
                        - columnheader "Au contrôle" [ref=f5e353]
                        - columnheader "Canaux et état" [ref=f5e354]
                    - rowgroup [ref=f5e355]:
                      - row [ref=f5e356]:
                        - cell "Pass journée Une journée." [ref=f5e357]:
                          - generic [ref=f5e358]:
                            - generic [ref=f5e359]: Pass journée
                            - generic [ref=f5e360]: Une journée.
                        - cell "3 000 F CFA" [ref=f5e361]
                        - cell "800" [ref=f5e362]
                        - cell "Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement" [ref=f5e363]
                        - cell "10 au plus" [ref=f5e365]
                        - cell "Blanc Aucune consigne" [ref=f5e366]:
                          - generic [ref=f5e367]:
                            - generic [ref=f5e368]: Blanc
                            - generic [ref=f5e371]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f5e372]:
                          - generic [ref=f5e373]:
                            - generic [ref=f5e374]: En ligne et au guichet
                            - generic [ref=f5e376]: Active
                      - row [ref=f5e378]:
                        - cell "Pass deux jours Les deux journées." [ref=f5e379]:
                          - generic [ref=f5e380]:
                            - generic [ref=f5e381]: Pass deux jours
                            - generic [ref=f5e382]: Les deux journées.
                        - cell "5 000 F CFA" [ref=f5e383]
                        - cell "200" [ref=f5e384]
                        - cell "Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement" [ref=f5e385]
                        - cell "10 au plus" [ref=f5e387]
                        - cell "Noir Aucune consigne" [ref=f5e388]:
                          - generic [ref=f5e389]:
                            - generic [ref=f5e390]: Noir
                            - generic [ref=f5e393]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f5e394]:
                          - generic [ref=f5e395]:
                            - generic [ref=f5e396]: En ligne et au guichet
                            - generic [ref=f5e398]: Active
              - region [ref=f5e400]:
                - heading "Contrôle à l’entrée" [level=2] [ref=f5e401]
                - paragraph [ref=f5e402]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=f5e403]:
              - region [ref=f5e404]:
                - heading "Affiche" [level=2] [ref=f5e405]
                - img "Affiche de « Festival des musiques du Saloum »" [ref=f5e406]
              - region [ref=f5e407]:
                - heading "Organisateur" [level=2] [ref=f5e408]
                - generic [ref=f5e409]:
                  - generic [ref=f5e410]:
                    - term [ref=f5e411]: Structure
                    - definition [ref=f5e417]:
                      - text: Sine-Saloum Culture & Loisirs
                      - generic [ref=f5e418]: Saloum Culture
                      - generic [ref=f5e419]: Compte validé
                  - generic [ref=f5e422]:
                    - term [ref=f5e423]: Responsable
                    - definition [ref=f5e430]: Ousmane Faye
                  - generic [ref=f5e431]:
                    - term [ref=f5e432]: Téléphone
                    - definition [ref=f5e436]:
                      - link "+221700000102" [ref=f5e437] [cursor=pointer]:
                        - /url: tel:+221700000102
                  - generic [ref=f5e438]:
                    - term [ref=f5e439]: Email
                    - definition [ref=f5e444]:
                      - link "ousmane.faye@demo.eventvillage.local" [ref=f5e445] [cursor=pointer]:
                        - /url: mailto:ousmane.faye@demo.eventvillage.local
                  - generic [ref=f5e446]:
                    - term [ref=f5e447]: Ville
                    - definition [ref=f5e452]: Kaolack
              - region [ref=f5e453]:
                - heading "Historique des statuts" [level=2] [ref=f5e454]
                - list [ref=f5e455]:
                  - listitem [ref=f5e456]:
                    - paragraph [ref=f5e458]: Brouillon → En attente de validation
                    - paragraph [ref=f5e459]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=f5e460]:
                      - time [ref=f5e461]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=f5e462]:
                    - paragraph [ref=f5e464]: "Création : Brouillon"
                    - paragraph [ref=f5e465]: Ousmane Faye (Partenaire) · Création
                    - paragraph [ref=f5e466]:
                      - time [ref=f5e467]: mer. 16 déc. 2026 à 14:43
  - alert [ref=f5e468]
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
      |                                                                                        ^ Error: contrôles responsive de adm-evenement (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```