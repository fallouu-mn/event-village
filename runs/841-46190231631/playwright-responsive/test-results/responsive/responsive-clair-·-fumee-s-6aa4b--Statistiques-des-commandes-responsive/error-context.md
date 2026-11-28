# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-commandes-stats — Statistiques des commandes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-commandes-stats (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "320 px : textes qui se chevauchent : small.absolute.top-0 « 22 nov. » sur small.absolute.top-0 « 23 nov. » (7×15 px) ; small.absolute.top-0 « 23 nov. » sur small.absolute.top-0 « 24 nov. » (5×15 px) ; small.absolute.top-0 « 24 nov. » sur small.absolute.top-0 « 25 nov. » (5×15 px) ; small.absolute.top-0 « 25 nov. » sur small.absolute.top-0 « 26 nov. » (5×15 px) ; small.absolute.top-0 « 26 nov. » sur small.absolute.top-0 « 27 nov. » (5×15 px) ; small.absolute.top-0 « 27 nov. » sur small.absolute.top-0 « 28 nov. » (8×15 px)",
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
        - generic [ref=f5e65]:
          - paragraph [ref=f5e66]: Finances
          - link "Finance" [ref=f5e68] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e72]:
          - paragraph [ref=f5e73]: Engagement
          - generic [ref=f5e74]:
            - link "Parrainage" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e80] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e85] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e89]:
          - paragraph [ref=f5e90]: Système
          - generic [ref=f5e91]:
            - link "Réglages" [ref=f5e92] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Journal d’audit" [ref=f5e97] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e102] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e109] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e117] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e123] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e128]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e129] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e131]: ES
          - generic [ref=f5e132]:
            - generic [ref=f5e133]: Elhadji SuperAdmin
            - generic [ref=f5e134]: Super-administrateur
        - generic [ref=f5e135]:
          - button "Se déconnecter" [ref=f5e136] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e141] [cursor=pointer]
    - generic [ref=f5e145]:
      - banner [ref=f5e146]:
        - link "Rechercher un événement…" [ref=f5e148] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e153]:
          - button "Notifications, 65 non lues" [ref=f5e155] [cursor=pointer]:
            - generic [ref=f5e159]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e161] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e162]: ES
      - main [ref=f5e164]:
        - generic [ref=f5e166]:
          - generic [ref=f5e167]:
            - link "Retour aux commandes" [ref=f5e169] [cursor=pointer]:
              - /url: /admin/orders
            - generic [ref=f5e174]:
              - generic [ref=f5e175]:
                - heading "Statistiques des commandes" [level=1] [ref=f5e176]
                - paragraph [ref=f5e177]: Toute la plateforme, par partenaire ou par établissement ; ceux qui posent problème en tête.
              - button "Télécharger le relevé" [ref=f5e179] [cursor=pointer]
          - region [ref=f5e185]:
            - heading "Période" [level=2] [ref=f5e186]
            - group "Période" [ref=f5e188]:
              - button "Aujourd’hui" [ref=f5e189] [cursor=pointer]
              - button "7 jours" [pressed] [ref=f5e190] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e191]: ✓
                - text: 7 jours
              - button "30 jours" [ref=f5e192] [cursor=pointer]
              - button "Ce mois-ci" [ref=f5e193] [cursor=pointer]
              - button "Dates" [ref=f5e194] [cursor=pointer]
            - generic [ref=f5e196]:
              - generic [ref=f5e197]: Partenaire
              - combobox "Partenaire" [ref=f5e200] [cursor=pointer]:
                - option "Toutes les partenaires" [selected]
                - option "Baobab Scène"
                - option "Petite-Côte Événements"
                - option "Saloum Culture"
            - paragraph [ref=f5e201]: Commandes reçues du 22 au 28 novembre 2026.
          - region [ref=f5e202]:
            - heading "Chiffres clés" [level=2] [ref=f5e203]
            - generic [ref=f5e204]:
              - generic [ref=f5e205]:
                - paragraph [ref=f5e207]: Ventes en ligne
                - paragraph [ref=f5e212]: 66 100 F CFA
                - paragraph [ref=f5e213]:
                  - generic [ref=f5e217]: 187 % de plus que les 7 jours précédents.
                - paragraph [ref=f5e218]: Après 9 000 F CFA repris pour des remboursements.
              - generic [ref=f5e219]:
                - paragraph [ref=f5e221]: Commandes
                - paragraph [ref=f5e226]: "39"
                - paragraph [ref=f5e227]:
                  - generic [ref=f5e231]: 333 % de plus que les 7 jours précédents.
                - paragraph [ref=f5e232]: 12 remises au client.
              - generic [ref=f5e233]:
                - paragraph [ref=f5e235]: Panier moyen
                - paragraph [ref=f5e242]: 6 258 F CFA
                - paragraph [ref=f5e243]:
                  - generic [ref=f5e247]: 1 % de plus que les 7 jours précédents.
              - generic [ref=f5e248]:
                - paragraph [ref=f5e250]: Espèces à la remise
                - paragraph [ref=f5e255]: 19 000 F CFA
                - paragraph [ref=f5e256]:
                  - generic [ref=f5e260]: 7 % de moins que les 7 jours précédents.
                - paragraph [ref=f5e261]: Hors Event Village.
          - tablist "Statistiques" [ref=f5e263]:
            - tab "Vue d’ensemble" [selected] [ref=f5e264] [cursor=pointer]
            - tab "À surveiller , 2" [ref=f5e266] [cursor=pointer]:
              - generic [ref=f5e267]: À surveiller
              - generic [ref=f5e268]:
                - generic [ref=f5e269]: ","
                - text: "2"
            - tab "Plats" [ref=f5e270] [cursor=pointer]
            - tab "Heures de pointe" [ref=f5e272] [cursor=pointer]
            - tab "Livreurs" [ref=f5e274] [cursor=pointer]
          - tabpanel "Vue d’ensemble" [ref=f5e276]:
            - region [ref=f5e277]:
              - generic [ref=f5e278]:
                - generic [ref=f5e279]:
                  - heading "Jour par jour" [level=2] [ref=f5e280]
                  - paragraph [ref=f5e286]: "Votre meilleur moment : samedi 28 novembre 2026, 31 commandes."
                - group "Afficher" [ref=f5e287]:
                  - button "Commandes" [pressed] [ref=f5e288] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f5e289]: ✓
                    - text: Commandes
                  - button "Ventes" [ref=f5e290] [cursor=pointer]
              - figure "Commandes reçues" [ref=f5e291]:
                - generic [ref=f5e292]:
                  - paragraph [ref=f5e293]: samedi 28 novembre 2026
                  - paragraph [ref=f5e294]: 31 commandes
                - 'group "Commandes reçues : flèches gauche et droite pour lire chaque valeur" [ref=f5e295]':
                  - generic [aria-hidden] [ref=f5e318]:
                    - generic [ref=f5e319]: 22 nov.
                    - generic [ref=f5e320]: 23 nov.
                    - generic [ref=f5e321]: 24 nov.
                    - generic [ref=f5e322]: 25 nov.
                    - generic [ref=f5e323]: 26 nov.
                    - generic [ref=f5e324]: 27 nov.
                    - generic [ref=f5e325]: 28 nov.
                - list [ref=f5e327]:
                  - listitem [ref=f5e328]: "dimanche 22 novembre 2026 : 1 commande"
                  - listitem [ref=f5e329]: "lundi 23 novembre 2026 : 2 commandes"
                  - listitem [ref=f5e330]: "mardi 24 novembre 2026 : 1 commande"
                  - listitem [ref=f5e331]: "mercredi 25 novembre 2026 : 1 commande"
                  - listitem [ref=f5e332]: "jeudi 26 novembre 2026 : 2 commandes"
                  - listitem [ref=f5e333]: "vendredi 27 novembre 2026 : 1 commande"
                  - listitem [ref=f5e334]: "samedi 28 novembre 2026 : 31 commandes"
            - generic [ref=f5e335]:
              - region [ref=f5e336]:
                - generic [ref=f5e338]:
                  - heading "Issue des commandes" [level=2] [ref=f5e339]
                  - paragraph [ref=f5e344]: 31 % des commandes ont été remises au client.
                - generic [ref=f5e345]:
                  - generic [ref=f5e346]:
                    - term [ref=f5e347]: Annulées
                    - definition [ref=f5e348]:
                      - generic [ref=f5e349]: "9"
                      - generic [ref=f5e350]: 23 %
                  - generic [ref=f5e351]:
                    - term [ref=f5e352]: Refusées
                    - definition [ref=f5e353]:
                      - generic [ref=f5e354]: "1"
                      - generic [ref=f5e355]: 3 %
                  - generic [ref=f5e356]:
                    - term [ref=f5e357]: Sans réponse
                    - definition [ref=f5e358]:
                      - generic [ref=f5e359]: "2"
                      - generic [ref=f5e360]: 5 %
                  - generic [ref=f5e361]:
                    - term [ref=f5e362]: Client absent
                    - definition [ref=f5e363]:
                      - generic [ref=f5e364]: "2"
                      - generic [ref=f5e365]: 5 %
                - generic [ref=f5e366]:
                  - generic [ref=f5e367]:
                    - term [ref=f5e368]: Annulées par le client
                    - definition [ref=f5e369]: "8"
                  - generic [ref=f5e370]:
                    - term [ref=f5e371]: Annulées par l’établissement
                    - definition [ref=f5e372]: "0"
                  - generic [ref=f5e373]:
                    - term [ref=f5e374]: Annulées par Event Village
                    - definition [ref=f5e375]: "1"
                  - generic [ref=f5e376]:
                    - term [ref=f5e377]: Encore en cours
                    - definition [ref=f5e378]: "15"
                  - generic [ref=f5e379]:
                    - term [ref=f5e380]: Signalées par un client
                    - definition [ref=f5e381]: 1 · 3 %
              - region [ref=f5e382]:
                - generic [ref=f5e384]:
                  - heading "Répartition" [level=2] [ref=f5e385]
                  - paragraph [ref=f5e393]: 59 % de commandes à emporter.
                - list "Livraison, à emporter, sur place" [ref=f5e399]:
                  - listitem [ref=f5e400]:
                    - generic [ref=f5e401]: Livraison
                    - generic [ref=f5e404]: 9 · 23 %
                  - listitem [ref=f5e405]:
                    - generic [ref=f5e406]: À emporter
                    - generic [ref=f5e409]: 23 · 59 %
                  - listitem [ref=f5e410]:
                    - generic [ref=f5e411]: Sur place
                    - generic [ref=f5e414]: 7 · 18 %
                - list "Paiement en ligne ou en espèces" [ref=f5e419]:
                  - listitem [ref=f5e420]:
                    - generic [ref=f5e421]: Payées en ligne
                    - generic [ref=f5e424]: 11 · 28 %
                  - listitem [ref=f5e425]:
                    - generic [ref=f5e426]: Acompte en ligne, reste en espèces
                    - generic [ref=f5e429]: 0 · 0 %
                  - listitem [ref=f5e430]:
                    - generic [ref=f5e431]: Payées en espèces à la remise
                    - generic [ref=f5e434]: 28 · 72 %
              - region [ref=f5e435]:
                - heading "Temps moyens" [level=2] [ref=f5e438]
                - generic [ref=f5e444]:
                  - generic [ref=f5e445]:
                    - term [ref=f5e446]: Réponse à une commande
                    - definition [ref=f5e447]: 3 min
                  - generic [ref=f5e448]:
                    - term [ref=f5e449]: Préparation
                    - definition [ref=f5e450]: 5 min
                  - generic [ref=f5e451]:
                    - term [ref=f5e452]: Livraison (départ → remise)
                    - definition [ref=f5e453]: 21 min
                  - generic [ref=f5e454]:
                    - term [ref=f5e455]: Remises plus de 10 min après l’heure prévue
                    - definition [ref=f5e456]: 2 · 17 %
              - region [ref=f5e457]:
                - heading "Argent" [level=2] [ref=f5e460]
                - generic [ref=f5e466]:
                  - generic [ref=f5e467]:
                    - term [ref=f5e468]: Ventes en ligne
                    - definition [ref=f5e469]: 75 100 F CFA
                  - generic [ref=f5e470]:
                    - term [ref=f5e471]: Repris pour des remboursements
                    - definition [ref=f5e472]: 9 000 F CFA
                  - generic [ref=f5e473]:
                    - term [ref=f5e474]: Ventes en ligne nettes
                    - definition [ref=f5e475]: 66 100 F CFA
                  - generic [ref=f5e476]:
                    - term [ref=f5e477]:
                      - text: Espèces reçues à la remise
                      - generic [ref=f5e478]: Hors Event Village
                    - definition [ref=f5e479]: 19 000 F CFA
                  - generic [ref=f5e480]:
                    - term [ref=f5e481]: Remboursés aux clients
                    - definition [ref=f5e482]: 14 175 F CFA · 2
                  - generic [ref=f5e483]:
                    - term [ref=f5e484]: dont repris sur les établissements
                    - definition [ref=f5e485]: 9 000 F CFA
                  - generic [ref=f5e486]:
                    - term [ref=f5e487]: dont pris en charge par Event Village
                    - definition [ref=f5e488]: 5 175 F CFA
                - paragraph [ref=f5e489]: Les montants sont datés du jour où l’argent bouge ; les commandes, du jour où elles sont reçues.
  - alert [ref=f5e490]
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
      |                                                                                        ^ Error: contrôles responsive de adm-commandes-stats (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```