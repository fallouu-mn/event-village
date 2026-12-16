# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-evenements — Événements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-evenements (sombre)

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
          - generic [ref=f2e216]:
            - heading "Événements" [level=1] [ref=f2e217]
            - paragraph [ref=f2e218]: Examinez les soumissions des organisateurs, puis suivez chaque événement tout au long de son cycle de vie.
          - search "Rechercher un événement" [ref=f2e219]:
            - generic [ref=f2e220]:
              - generic [ref=f2e221]: Rechercher par titre
              - searchbox "Rechercher par titre" [ref=f2e223]
          - tablist "Statut des événements" [ref=f2e226]:
            - tab "En attente de validation , 4" [selected] [ref=f2e227] [cursor=pointer]:
              - generic [ref=f2e228]: En attente de validation
              - generic [ref=f2e229]:
                - generic [ref=f2e230]: ","
                - text: "4"
            - tab "Publié , 27" [ref=f2e231] [cursor=pointer]:
              - generic [ref=f2e232]: Publié
              - generic [ref=f2e233]:
                - generic [ref=f2e234]: ","
                - text: "27"
            - tab "Validé , 2" [ref=f2e235] [cursor=pointer]:
              - generic [ref=f2e236]: Validé
              - generic [ref=f2e237]:
                - generic [ref=f2e238]: ","
                - text: "2"
            - tab "Suspendu , 2" [ref=f2e239] [cursor=pointer]:
              - generic [ref=f2e240]: Suspendu
              - generic [ref=f2e241]:
                - generic [ref=f2e242]: ","
                - text: "2"
            - tab "Brouillon , 3" [ref=f2e243] [cursor=pointer]:
              - generic [ref=f2e244]: Brouillon
              - generic [ref=f2e245]:
                - generic [ref=f2e246]: ","
                - text: "3"
            - tab "Terminé , 4" [ref=f2e247] [cursor=pointer]:
              - generic [ref=f2e248]: Terminé
              - generic [ref=f2e249]:
                - generic [ref=f2e250]: ","
                - text: "4"
            - tab "Annulé , 4" [ref=f2e251] [cursor=pointer]:
              - generic [ref=f2e252]: Annulé
              - generic [ref=f2e253]:
                - generic [ref=f2e254]: ","
                - text: "4"
            - tab "Tous" [ref=f2e255] [cursor=pointer]
          - tabpanel "En attente de validation , 4" [ref=f2e257]:
            - paragraph [ref=f2e258]: Soumis à l’équipe Event Village, qui vérifie la fiche avant validation.
            - 'region "Événements : En attente de validation" [ref=f2e260]':
              - table [ref=f2e261]:
                - caption [ref=f2e262]: "Événements : En attente de validation"
                - rowgroup [ref=f2e263]:
                  - row [ref=f2e264]:
                    - columnheader "Événement" [ref=f2e265]
                    - columnheader "Organisateur" [ref=f2e266]
                    - columnheader "Date" [ref=f2e267]
                    - columnheader "Statut" [ref=f2e268]
                    - columnheader "Soumis le" [ref=f2e269]
                    - columnheader "Action" [ref=f2e270]
                - rowgroup [ref=f2e271]:
                  - row [ref=f2e272]:
                    - cell "Matinée gospel et chorales Théâtre de verdure de Sicap, Dakar" [ref=f2e273]:
                      - generic [ref=f2e274]:
                        - link "Matinée gospel et chorales" [ref=f2e275] [cursor=pointer]:
                          - /url: /admin/events/b77163b3-a2dd-4d6d-977f-f1152b7661b3
                        - generic [ref=f2e276]: Théâtre de verdure de Sicap, Dakar
                    - cell "Baobab Scène Productions" [ref=f2e277]
                    - cell "sam. 9 janv. 2027 à 10:00" [ref=f2e278]
                    - cell "En attente de validation" [ref=f2e279]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e280]: En attente de validation
                    - cell [ref=f2e283]:
                      - time [ref=f2e284]: mer. 16 déc. 2026 à 14:43
                    - cell [ref=f2e285]:
                      - link "Examiner" [ref=f2e286] [cursor=pointer]:
                        - /url: /admin/events/b77163b3-a2dd-4d6d-977f-f1152b7661b3
                  - row [ref=f2e288]:
                    - cell "Exposition-vente de l’artisanat de Thiès Halle du Marché Moderne, Thiès" [ref=f2e289]:
                      - generic [ref=f2e290]:
                        - link "Exposition-vente de l’artisanat de Thiès" [ref=f2e291] [cursor=pointer]:
                          - /url: /admin/events/dd3a09f2-a8ee-4bb4-b8bd-ad968693b504
                        - generic [ref=f2e292]: Halle du Marché Moderne, Thiès
                    - cell "Atelier Petite-Côte" [ref=f2e293]
                    - cell "lun. 4 janv. 2027 à 09:00" [ref=f2e294]
                    - cell "En attente de validation" [ref=f2e295]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e296]: En attente de validation
                    - cell [ref=f2e299]:
                      - time [ref=f2e300]: mer. 16 déc. 2026 à 14:43
                    - cell [ref=f2e301]:
                      - link "Examiner" [ref=f2e302] [cursor=pointer]:
                        - /url: /admin/events/dd3a09f2-a8ee-4bb4-b8bd-ad968693b504
                  - row [ref=f2e304]:
                    - cell "Atelier cuisine du thiéboudienne Maison des Saveurs, Kaolack" [ref=f2e305]:
                      - generic [ref=f2e306]:
                        - link "Atelier cuisine du thiéboudienne" [ref=f2e307] [cursor=pointer]:
                          - /url: /admin/events/26144106-6152-4737-aab6-4124b929e570
                        - generic [ref=f2e308]: Maison des Saveurs, Kaolack
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f2e309]
                    - cell "ven. 1 janv. 2027 à 10:00" [ref=f2e310]
                    - cell "En attente de validation" [ref=f2e311]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e312]: En attente de validation
                    - cell [ref=f2e315]:
                      - time [ref=f2e316]: mer. 16 déc. 2026 à 14:43
                    - cell [ref=f2e317]:
                      - link "Examiner" [ref=f2e318] [cursor=pointer]:
                        - /url: /admin/events/26144106-6152-4737-aab6-4124b929e570
                  - row [ref=f2e320]:
                    - cell "Festival des musiques du Saloum Parc de la Promenade, Kaolack" [ref=f2e321]:
                      - generic [ref=f2e322]:
                        - link "Festival des musiques du Saloum" [ref=f2e323] [cursor=pointer]:
                          - /url: /admin/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
                        - generic [ref=f2e324]: Parc de la Promenade, Kaolack
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f2e325]
                    - cell "lun. 18 janv. 2027 à 17:00" [ref=f2e326]
                    - cell "En attente de validation" [ref=f2e327]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e328]: En attente de validation
                    - cell [ref=f2e331]:
                      - time [ref=f2e332]: mer. 16 déc. 2026 à 14:43
                    - cell [ref=f2e333]:
                      - link "Examiner" [ref=f2e334] [cursor=pointer]:
                        - /url: /admin/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
  - alert [ref=f2e336]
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
      |                                                                                        ^ Error: contrôles responsive de adm-evenements (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```