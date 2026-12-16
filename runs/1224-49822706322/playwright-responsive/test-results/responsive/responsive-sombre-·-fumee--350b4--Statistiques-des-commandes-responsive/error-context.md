# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-commandes-stats — Statistiques des commandes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-commandes-stats (sombre)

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
            - link "Retour aux commandes" [ref=f2e216] [cursor=pointer]:
              - /url: /admin/orders
            - generic [ref=f2e221]:
              - generic [ref=f2e222]:
                - heading "Statistiques des commandes" [level=1] [ref=f2e223]
                - paragraph [ref=f2e224]: Toute la plateforme, par partenaire ou par établissement ; ceux qui posent problème en tête.
              - button "Télécharger le relevé" [ref=f2e226] [cursor=pointer]
          - region [ref=f2e232]:
            - heading "Période" [level=2] [ref=f2e233]
            - group "Période" [ref=f2e235]:
              - button "Aujourd’hui" [ref=f2e236] [cursor=pointer]
              - button "7 jours" [pressed] [ref=f2e237] [cursor=pointer]
              - button "30 jours" [ref=f2e240] [cursor=pointer]
              - button "Ce mois-ci" [ref=f2e241] [cursor=pointer]
              - button "Dates" [ref=f2e242] [cursor=pointer]
            - generic [ref=f2e245]:
              - generic [ref=f2e246]: Partenaire
              - searchbox "Partenaire" [ref=f2e248]
              - paragraph [ref=f2e249]: Toutes les partenaires ; tapez au moins deux lettres d’un nom pour en choisir une
            - paragraph [ref=f2e250]: Commandes reçues du 10 au 16 décembre 2026.
          - region [ref=f2e251]:
            - heading "Chiffres clés" [level=2] [ref=f2e252]
            - generic [ref=f2e253]:
              - generic [ref=f2e254]:
                - paragraph [ref=f2e256]: Ventes en ligne
                - paragraph [ref=f2e261]: 52 500 F CFA
                - paragraph [ref=f2e262]:
                  - generic [ref=f2e266]: 27 % de plus que les 7 jours précédents.
              - generic [ref=f2e267]:
                - paragraph [ref=f2e269]: Commandes
                - paragraph [ref=f2e274]: "30"
                - paragraph [ref=f2e275]:
                  - generic [ref=f2e279]: 131 % de plus que les 7 jours précédents.
                - paragraph [ref=f2e280]: 12 remises au client.
              - generic [ref=f2e281]:
                - paragraph [ref=f2e283]: Panier moyen
                - paragraph [ref=f2e290]: 6 792 F CFA
                - paragraph [ref=f2e291]:
                  - generic [ref=f2e295]: 5 % de plus que les 7 jours précédents.
              - generic [ref=f2e296]:
                - paragraph [ref=f2e298]: Espèces à la remise
                - paragraph [ref=f2e303]: 39 000 F CFA
                - paragraph [ref=f2e304]:
                  - generic [ref=f2e308]: 70 % de plus que les 7 jours précédents.
                - paragraph [ref=f2e309]: Hors Event Village.
          - tablist "Statistiques" [ref=f2e311]:
            - tab "Vue d’ensemble" [selected] [ref=f2e312] [cursor=pointer]
            - tab "À surveiller , 1" [ref=f2e314] [cursor=pointer]:
              - generic [ref=f2e315]: À surveiller
              - generic [ref=f2e316]:
                - generic [ref=f2e317]: ","
                - text: "1"
            - tab "Plats" [ref=f2e318] [cursor=pointer]
            - tab "Heures de pointe" [ref=f2e320] [cursor=pointer]
            - tab "Livreurs" [ref=f2e322] [cursor=pointer]
          - tabpanel "Vue d’ensemble" [ref=f2e324]:
            - region [ref=f2e325]:
              - generic [ref=f2e326]:
                - generic [ref=f2e327]:
                  - heading "Jour par jour" [level=2] [ref=f2e328]
                  - paragraph [ref=f2e334]: "Le meilleur moment : mercredi 16 décembre 2026, 19 commandes."
                - group "Afficher" [ref=f2e335]:
                  - button "Commandes" [pressed] [ref=f2e336] [cursor=pointer]
                  - button "Ventes" [ref=f2e339] [cursor=pointer]
              - figure "Commandes reçues" [ref=f2e340]:
                - generic [ref=f2e341]:
                  - paragraph [ref=f2e342]: mercredi 16 décembre 2026
                  - paragraph [ref=f2e343]: 19 commandes
                - 'group "Commandes reçues : flèches gauche et droite pour lire chaque valeur" [ref=f2e344]':
                  - generic [aria-hidden] [ref=f2e367]:
                    - generic [ref=f2e368]: 10 déc.
                    - generic [ref=f2e369]: 11 déc.
                    - generic [ref=f2e370]: 12 déc.
                    - generic [ref=f2e371]: 13 déc.
                    - generic [ref=f2e372]: 14 déc.
                    - generic [ref=f2e373]: 15 déc.
                    - generic [ref=f2e374]: 16 déc.
                - list [ref=f2e376]:
                  - listitem [ref=f2e377]: "jeudi 10 décembre 2026 : 1 commande"
                  - listitem [ref=f2e378]: "vendredi 11 décembre 2026 : 2 commandes"
                  - listitem [ref=f2e379]: "samedi 12 décembre 2026 : 2 commandes"
                  - listitem [ref=f2e380]: "dimanche 13 décembre 2026 : 1 commande"
                  - listitem [ref=f2e381]: "lundi 14 décembre 2026 : 2 commandes"
                  - listitem [ref=f2e382]: "mardi 15 décembre 2026 : 3 commandes"
                  - listitem [ref=f2e383]: "mercredi 16 décembre 2026 : 19 commandes"
            - generic [ref=f2e384]:
              - region [ref=f2e385]:
                - generic [ref=f2e387]:
                  - heading "Issue des commandes" [level=2] [ref=f2e388]
                  - paragraph [ref=f2e393]: 40 % des commandes ont été remises au client.
                - generic [ref=f2e394]:
                  - generic [ref=f2e395]:
                    - term [ref=f2e396]: Annulées
                    - definition [ref=f2e397]:
                      - generic [ref=f2e398]: "1"
                      - generic [ref=f2e399]: 3 %
                  - generic [ref=f2e400]:
                    - term [ref=f2e401]: Refusées
                    - definition [ref=f2e402]:
                      - generic [ref=f2e403]: "0"
                      - generic [ref=f2e404]: 0 %
                  - generic [ref=f2e405]:
                    - term [ref=f2e406]: Sans réponse
                    - definition [ref=f2e407]:
                      - generic [ref=f2e408]: "2"
                      - generic [ref=f2e409]: 7 %
                  - generic [ref=f2e410]:
                    - term [ref=f2e411]: Client absent
                    - definition [ref=f2e412]:
                      - generic [ref=f2e413]: "2"
                      - generic [ref=f2e414]: 7 %
                - generic [ref=f2e415]:
                  - generic [ref=f2e416]:
                    - term [ref=f2e417]: Annulées par le client
                    - definition [ref=f2e418]: "0"
                  - generic [ref=f2e419]:
                    - term [ref=f2e420]: Annulées par l’établissement
                    - definition [ref=f2e421]: "0"
                  - generic [ref=f2e422]:
                    - term [ref=f2e423]: Annulées par Event Village
                    - definition [ref=f2e424]: "1"
                  - generic [ref=f2e425]:
                    - term [ref=f2e426]: Encore en cours
                    - definition [ref=f2e427]: "15"
                  - generic [ref=f2e428]:
                    - term [ref=f2e429]: Signalées par un client
                    - definition [ref=f2e430]: 1 · 3 %
              - region [ref=f2e431]:
                - generic [ref=f2e433]:
                  - heading "Répartition" [level=2] [ref=f2e434]
                  - paragraph [ref=f2e442]: 40 % de commandes à emporter.
                - list "Livraison, à emporter, sur place" [ref=f2e448]:
                  - listitem [ref=f2e449]:
                    - generic [ref=f2e450]: Livraison
                    - generic [ref=f2e453]: 10 · 33 %
                  - listitem [ref=f2e454]:
                    - generic [ref=f2e455]: À emporter
                    - generic [ref=f2e458]: 12 · 40 %
                  - listitem [ref=f2e459]:
                    - generic [ref=f2e460]: Sur place
                    - generic [ref=f2e463]: 8 · 27 %
                - list "Paiement en ligne ou en espèces" [ref=f2e468]:
                  - listitem [ref=f2e469]:
                    - generic [ref=f2e470]: Payées en ligne
                    - generic [ref=f2e473]: 7 · 23 %
                  - listitem [ref=f2e474]:
                    - generic [ref=f2e475]: Acompte en ligne, reste en espèces
                    - generic [ref=f2e478]: 0 · 0 %
                  - listitem [ref=f2e479]:
                    - generic [ref=f2e480]: Payées en espèces à la remise
                    - generic [ref=f2e483]: 23 · 77 %
              - region [ref=f2e484]:
                - heading "Temps moyens" [level=2] [ref=f2e487]
                - generic [ref=f2e493]:
                  - generic [ref=f2e494]:
                    - term [ref=f2e495]: Réponse à une commande
                    - definition [ref=f2e496]: 1 min
                  - generic [ref=f2e497]:
                    - term [ref=f2e498]: Préparation
                    - definition [ref=f2e499]: 9 min
                  - generic [ref=f2e500]:
                    - term [ref=f2e501]: Livraison (départ → remise)
                    - definition [ref=f2e502]: 16 min
                  - generic [ref=f2e503]:
                    - term [ref=f2e504]: Remises plus de 10 min après l’heure prévue
                    - definition [ref=f2e505]: 1 · 8 %
              - region [ref=f2e506]:
                - heading "Argent" [level=2] [ref=f2e509]
                - generic [ref=f2e515]:
                  - generic [ref=f2e516]:
                    - term [ref=f2e517]: Ventes en ligne
                    - definition [ref=f2e518]: 52 500 F CFA
                  - generic [ref=f2e519]:
                    - term [ref=f2e520]: Repris pour des remboursements
                    - definition [ref=f2e521]: 0 F CFA
                  - generic [ref=f2e522]:
                    - term [ref=f2e523]: Ventes en ligne nettes
                    - definition [ref=f2e524]: 52 500 F CFA
                  - generic [ref=f2e525]:
                    - term [ref=f2e526]:
                      - text: Espèces reçues à la remise
                      - generic [ref=f2e527]: Hors Event Village
                    - definition [ref=f2e528]: 39 000 F CFA
                  - generic [ref=f2e529]:
                    - term [ref=f2e530]: Remboursés aux clients
                    - definition [ref=f2e531]: 4 725 F CFA · 1
                  - generic [ref=f2e532]:
                    - term [ref=f2e533]: dont repris sur les établissements
                    - definition [ref=f2e534]: 0 F CFA
                  - generic [ref=f2e535]:
                    - term [ref=f2e536]: dont pris en charge par Event Village
                    - definition [ref=f2e537]: 4 725 F CFA
                - paragraph [ref=f2e538]: Les montants sont datés du jour où l’argent bouge ; les commandes, du jour où elles sont reçues.
  - alert [ref=f2e539]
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
      |                                                                                        ^ Error: contrôles responsive de adm-commandes-stats (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```