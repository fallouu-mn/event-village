# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-tableau-de-bord — Tableau de bord
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-tableau-de-bord (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "320 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
+   "360 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
+   "390 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
+   "768 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
+   "1024 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
+   "1440 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « 2026-12-01 » (section.flex.flex-col > div.flex.items-center > span) ; 12 px « 321 » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « billet(s) » (section.flex.flex-col > div.flex.items-center > span.font-semibold.text-foreground-strong) ; 12 px « 2026-12-13 » (section.flex.flex-col > div.flex.items-center > span)",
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
            - link "Notifications" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e155] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e161] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e166]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e167] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e169]: ES
          - generic [ref=f5e170]:
            - generic [ref=f5e171]: Elhadji SuperAdmin
            - generic [ref=f5e172]: Super-administrateur
        - generic [ref=f5e173]:
          - button "Se déconnecter" [ref=f5e174] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e179] [cursor=pointer]':
            - generic [ref=f5e180]: "Mode d'affichage :"
            - generic [ref=f5e181]: passer en mode sombre
    - generic [ref=f5e187]:
      - banner [ref=f5e188]:
        - link "Rechercher un événement…" [ref=f5e190] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e195]:
          - button "Notifications, 65 non lues" [ref=f5e197] [cursor=pointer]:
            - generic [ref=f5e201]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e203] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e204]: ES
      - main [ref=f5e206]:
        - generic [ref=f5e208]:
          - generic [ref=f5e210]:
            - generic [ref=f5e211]:
              - heading "Tableau de bord" [level=1] [ref=f5e212]
              - paragraph [ref=f5e213]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f5e214]:
              - status [ref=f5e215]: Mis à jour à 01:10
              - button "Actualiser" [ref=f5e217] [cursor=pointer]
          - region [ref=f5e225]:
            - heading "À faire maintenant" [level=2] [ref=f5e226]
            - list [ref=f5e227]:
              - listitem [ref=f5e228]:
                - paragraph [ref=f5e234]: "Argent qui attend : 2 versements à reprendre, aucune créance"
                - paragraph [ref=f5e235]: 34 650 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir les versements à reprendre" [ref=f5e236] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f5e241]:
                - paragraph [ref=f5e248]: 4 événements à valider
                - paragraph [ref=f5e249]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f5e250] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f5e255]:
                - paragraph [ref=f5e262]: 1 salle à valider
                - paragraph [ref=f5e263]: La plus ancienne attend depuis moins d’une heure.
                - link "Examiner les salles" [ref=f5e264] [cursor=pointer]:
                  - /url: /admin/halls
              - listitem [ref=f5e269]:
                - paragraph [ref=f5e277]: 1 établissement à valider
                - paragraph [ref=f5e278]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les établissements" [ref=f5e279] [cursor=pointer]:
                  - /url: /admin/venues
              - listitem [ref=f5e284]:
                - paragraph [ref=f5e290]: 3 produits à vérifier
                - paragraph [ref=f5e291]: Le plus ancien attend depuis moins d’une heure.
                - link "Vérifier les produits" [ref=f5e292] [cursor=pointer]:
                  - /url: /admin/products
              - listitem [ref=f5e297]:
                - paragraph [ref=f5e304]: 2 événements suspendus à décider
                - paragraph [ref=f5e305]: "2 à venir : réactivez-les ou annulez-les."
                - link "Voir les événements suspendus" [ref=f5e306] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f5e311]:
                - paragraph [ref=f5e317]: 1 écart de caisse à valider
                - paragraph [ref=f5e318]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f5e319] [cursor=pointer]:
                  - /url: /partner/events/8f78a611-1778-43e5-9e34-d261238af2e5?tab=caisse
              - listitem [ref=f5e324]:
                - paragraph [ref=f5e329]: 1 envoi en échec aujourd’hui
                - paragraph [ref=f5e330]: SMS, emails ou notifications qui ne sont pas partis.
                - link "Voir les envois en échec" [ref=f5e331] [cursor=pointer]:
                  - /url: /admin/notifications?status=FAILED
          - region [ref=f5e336]:
            - generic [ref=f5e337]:
              - heading "Indicateurs" [level=2] [ref=f5e338]
              - group "Période des indicateurs" [ref=f5e339]:
                - button "7 jours" [ref=f5e340] [cursor=pointer]
                - button "30 jours" [ref=f5e342] [cursor=pointer]
                - button "Ce mois-ci" [pressed] [ref=f5e344] [cursor=pointer]
            - paragraph [ref=f5e346]: Ce mois-ci — du 1er au 13 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 13 novembre 2026).
            - generic [ref=f5e347]:
              - generic [ref=f5e348]:
                - paragraph [ref=f5e350]: Frais encaissés
                - paragraph [ref=f5e354]: 108 279,92 F CFA
                - paragraph [ref=f5e355]: 0 sur la période précédente.
              - generic [ref=f5e356]:
                - paragraph [ref=f5e358]: Billets vendus
                - paragraph [ref=f5e362]: "321"
                - paragraph [ref=f5e363]: 0 sur la période précédente.
              - generic [ref=f5e364]:
                - paragraph [ref=f5e366]: Nouveaux comptes
                - paragraph [ref=f5e373]: "74"
                - paragraph [ref=f5e374]: 0 sur la période précédente.
              - generic [ref=f5e375]:
                - paragraph [ref=f5e377]: Nouveaux partenaires
                - paragraph [ref=f5e383]: "6"
                - paragraph [ref=f5e384]: 0 sur la période précédente.
            - generic [ref=f5e385]:
              - region [ref=f5e386]:
                - generic [ref=f5e387]:
                  - heading "Ventes par jour" [level=3] [ref=f5e388]
                  - paragraph [ref=f5e389]: Billets créés chaque jour de la période (heure de Dakar).
                - 'img "Ventes par jour : 321 billets du 2026-12-01 au 2026-12-13" [ref=f5e390]':
                  - 'generic "2026-12-01 : 2 billet(s)" [ref=f5e391]'
                  - 'generic "2026-12-02 : 2 billet(s)" [ref=f5e392]'
                  - 'generic "2026-12-03 : 5 billet(s)" [ref=f5e393]'
                  - 'generic "2026-12-04 : 18 billet(s)" [ref=f5e394]'
                  - 'generic "2026-12-05 : 12 billet(s)" [ref=f5e395]'
                  - 'generic "2026-12-06 : 17 billet(s)" [ref=f5e396]'
                  - 'generic "2026-12-07 : 18 billet(s)" [ref=f5e397]'
                  - 'generic "2026-12-08 : 15 billet(s)" [ref=f5e398]'
                  - 'generic "2026-12-09 : 17 billet(s)" [ref=f5e399]'
                  - 'generic "2026-12-10 : 11 billet(s)" [ref=f5e400]'
                  - 'generic "2026-12-11 : 25 billet(s)" [ref=f5e401]'
                  - 'generic "2026-12-12 : 44 billet(s)" [ref=f5e402]'
                  - 'generic "2026-12-13 : 135 billet(s)" [ref=f5e403]'
                - generic [ref=f5e404]:
                  - generic [ref=f5e405]: 2026-12-01
                  - generic [ref=f5e406]: 321 billet(s)
                  - generic [ref=f5e407]: 2026-12-13
              - region [ref=f5e408]:
                - heading "Activité récente" [level=3] [ref=f5e409]
                - list [ref=f5e410]:
                  - listitem [ref=f5e411]:
                    - generic [ref=f5e413]:
                      - text: Événement soumis à validation
                      - time [ref=f5e414]: dim. 13 déc. 2026 à 01:02
                  - listitem [ref=f5e415]:
                    - generic [ref=f5e417]:
                      - text: Événement soumis à validation
                      - time [ref=f5e418]: dim. 13 déc. 2026 à 01:02
                  - listitem [ref=f5e419]:
                    - generic [ref=f5e421]:
                      - text: Événement soumis à validation
                      - time [ref=f5e422]: dim. 13 déc. 2026 à 01:02
                  - listitem [ref=f5e423]:
                    - generic [ref=f5e425]:
                      - text: Événement soumis à validation
                      - time [ref=f5e426]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e427]:
                    - generic [ref=f5e429]:
                      - text: Événement soumis à validation
                      - time [ref=f5e430]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e431]:
                    - generic [ref=f5e433]:
                      - text: Événement soumis à validation
                      - time [ref=f5e434]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e435]:
                    - generic [ref=f5e437]:
                      - text: Événement soumis à validation
                      - time [ref=f5e438]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e439]:
                    - generic [ref=f5e441]:
                      - text: Événement soumis à validation
                      - time [ref=f5e442]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e443]:
                    - generic [ref=f5e445]:
                      - text: Événement soumis à validation
                      - time [ref=f5e446]: dim. 13 déc. 2026 à 00:59
                  - listitem [ref=f5e447]:
                    - generic [ref=f5e449]:
                      - text: Événement soumis à validation
                      - time [ref=f5e450]: dim. 13 déc. 2026 à 00:58
          - region [ref=f5e451]:
            - heading "Raccourcis" [level=2] [ref=f5e452]
            - generic [ref=f5e453]:
              - link "Parrainage et ambassadeurs" [ref=f5e454] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f5e460] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f5e465] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f5e472]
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
      |                                                                                        ^ Error: contrôles responsive de adm-tableau-de-bord (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```