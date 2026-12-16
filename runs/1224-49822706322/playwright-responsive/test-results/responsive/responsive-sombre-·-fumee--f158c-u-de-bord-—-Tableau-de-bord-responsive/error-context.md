# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-tableau-de-bord — Tableau de bord
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-tableau-de-bord (sombre)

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
          - generic [ref=f2e215]:
            - generic [ref=f2e216]:
              - heading "Tableau de bord" [level=1] [ref=f2e217]
              - paragraph [ref=f2e218]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f2e219]:
              - status [ref=f2e220]: Mis à jour à 15:06
              - button "Actualiser" [ref=f2e222] [cursor=pointer]
          - region [ref=f2e230]:
            - heading "À faire maintenant" [level=2] [ref=f2e231]
            - list [ref=f2e232]:
              - listitem [ref=f2e233]:
                - paragraph [ref=f2e239]: "Argent qui attend : 2 versements à reprendre, aucune créance"
                - paragraph [ref=f2e240]: 28 350 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir les versements à reprendre" [ref=f2e241] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f2e246]:
                - paragraph [ref=f2e253]: 4 événements à valider
                - paragraph [ref=f2e254]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f2e255] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f2e260]:
                - paragraph [ref=f2e267]: 1 salle à valider
                - paragraph [ref=f2e268]: La plus ancienne attend depuis moins d’une heure.
                - link "Examiner les salles" [ref=f2e269] [cursor=pointer]:
                  - /url: /admin/halls
              - listitem [ref=f2e274]:
                - paragraph [ref=f2e282]: 1 établissement à valider
                - paragraph [ref=f2e283]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les établissements" [ref=f2e284] [cursor=pointer]:
                  - /url: /admin/venues
              - listitem [ref=f2e289]:
                - paragraph [ref=f2e295]: 3 produits à vérifier
                - paragraph [ref=f2e296]: Le plus ancien attend depuis moins d’une heure.
                - link "Vérifier les produits" [ref=f2e297] [cursor=pointer]:
                  - /url: /admin/products
              - listitem [ref=f2e302]:
                - paragraph [ref=f2e309]: 2 événements suspendus à décider
                - paragraph [ref=f2e310]: "2 à venir : réactivez-les ou annulez-les."
                - link "Voir les événements suspendus" [ref=f2e311] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f2e316]:
                - paragraph [ref=f2e322]: 1 écart de caisse à valider
                - paragraph [ref=f2e323]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f2e324] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=caisse
              - listitem [ref=f2e329]:
                - paragraph [ref=f2e334]: 1 envoi en échec aujourd’hui
                - paragraph [ref=f2e335]: SMS, emails ou notifications qui ne sont pas partis.
                - link "Voir les envois en échec" [ref=f2e336] [cursor=pointer]:
                  - /url: /admin/notifications?status=FAILED
          - region [ref=f2e341]:
            - generic [ref=f2e342]:
              - heading "Indicateurs" [level=2] [ref=f2e343]
              - group "Période des indicateurs" [ref=f2e344]:
                - button "7 jours" [ref=f2e345] [cursor=pointer]
                - button "30 jours" [ref=f2e347] [cursor=pointer]
                - button "Ce mois-ci" [pressed] [ref=f2e349] [cursor=pointer]
            - paragraph [ref=f2e351]: Ce mois-ci — du 1er au 16 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 16 novembre 2026).
            - generic [ref=f2e352]:
              - generic [ref=f2e357]:
                - paragraph [ref=f2e358]: Frais encaissés
                - paragraph [ref=f2e359]: 88 565,64 F CFA
                - paragraph [ref=f2e360]: 0 sur la période précédente.
              - generic [ref=f2e365]:
                - paragraph [ref=f2e366]: Billets vendus
                - paragraph [ref=f2e367]: "300"
                - paragraph [ref=f2e368]: 0 sur la période précédente.
              - generic [ref=f2e376]:
                - paragraph [ref=f2e377]: Nouveaux comptes
                - paragraph [ref=f2e378]: "71"
                - paragraph [ref=f2e379]: 0 sur la période précédente.
              - generic [ref=f2e386]:
                - paragraph [ref=f2e387]: Nouveaux partenaires
                - paragraph [ref=f2e388]: "6"
                - paragraph [ref=f2e389]: 0 sur la période précédente.
            - generic [ref=f2e390]:
              - region [ref=f2e391]:
                - generic [ref=f2e392]:
                  - heading "Ventes par jour" [level=3] [ref=f2e393]
                  - paragraph [ref=f2e394]: Billets créés chaque jour de la période (heure de Dakar).
                - 'img "Ventes par jour : 300 billets du 2026-12-01 au 2026-12-16" [ref=f2e395]':
                  - 'generic "2026-12-01 : 2 billet(s)" [ref=f2e396]'
                  - 'generic "2026-12-02 : 0 billet(s)" [ref=f2e397]'
                  - 'generic "2026-12-03 : 3 billet(s)" [ref=f2e398]'
                  - 'generic "2026-12-04 : 2 billet(s)" [ref=f2e399]'
                  - 'generic "2026-12-05 : 2 billet(s)" [ref=f2e400]'
                  - 'generic "2026-12-06 : 0 billet(s)" [ref=f2e401]'
                  - 'generic "2026-12-07 : 6 billet(s)" [ref=f2e402]'
                  - 'generic "2026-12-08 : 17 billet(s)" [ref=f2e403]'
                  - 'generic "2026-12-09 : 18 billet(s)" [ref=f2e404]'
                  - 'generic "2026-12-10 : 11 billet(s)" [ref=f2e405]'
                  - 'generic "2026-12-11 : 19 billet(s)" [ref=f2e406]'
                  - 'generic "2026-12-12 : 16 billet(s)" [ref=f2e407]'
                  - 'generic "2026-12-13 : 15 billet(s)" [ref=f2e408]'
                  - 'generic "2026-12-14 : 11 billet(s)" [ref=f2e409]'
                  - 'generic "2026-12-15 : 25 billet(s)" [ref=f2e410]'
                  - 'generic "2026-12-16 : 153 billet(s)" [ref=f2e411]'
                - generic [ref=f2e412]:
                  - generic [ref=f2e413]: 2026-12-01
                  - generic [ref=f2e414]: 300 billet(s)
                  - generic [ref=f2e415]: 2026-12-16
              - region [ref=f2e416]:
                - heading "Activité récente" [level=3] [ref=f2e417]
                - list [ref=f2e418]:
                  - listitem [ref=f2e419]:
                    - generic [ref=f2e421]:
                      - text: Événement soumis à validation
                      - time [ref=f2e422]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=f2e423]:
                    - generic [ref=f2e425]:
                      - text: Événement soumis à validation
                      - time [ref=f2e426]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=f2e427]:
                    - generic [ref=f2e429]:
                      - text: Événement soumis à validation
                      - time [ref=f2e430]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=f2e431]:
                    - generic [ref=f2e433]:
                      - text: Événement soumis à validation
                      - time [ref=f2e434]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e435]:
                    - generic [ref=f2e437]:
                      - text: Événement soumis à validation
                      - time [ref=f2e438]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e439]:
                    - generic [ref=f2e441]:
                      - text: Événement soumis à validation
                      - time [ref=f2e442]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e443]:
                    - generic [ref=f2e445]:
                      - text: Événement soumis à validation
                      - time [ref=f2e446]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e447]:
                    - generic [ref=f2e449]:
                      - text: Événement soumis à validation
                      - time [ref=f2e450]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e451]:
                    - generic [ref=f2e453]:
                      - text: Événement soumis à validation
                      - time [ref=f2e454]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=f2e455]:
                    - generic [ref=f2e457]:
                      - text: Événement soumis à validation
                      - time [ref=f2e458]: mer. 16 déc. 2026 à 14:46
          - region [ref=f2e459]:
            - heading "Raccourcis" [level=2] [ref=f2e460]
            - generic [ref=f2e461]:
              - link "Parrainage et ambassadeurs" [ref=f2e462] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f2e468] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f2e473] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f2e480]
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
      |                                                                                        ^ Error: contrôles responsive de adm-tableau-de-bord (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```