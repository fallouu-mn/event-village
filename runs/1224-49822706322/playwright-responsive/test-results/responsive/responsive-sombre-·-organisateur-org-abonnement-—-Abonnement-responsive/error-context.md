# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-abonnement — Abonnement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-abonnement (sombre)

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
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e139]:
            - generic [ref=f2e140]:
              - heading "Mon abonnement" [level=1] [ref=f2e141]
              - paragraph [ref=f2e142]: Votre offre, sa date de fin, vos paiements et vos reçus.
            - button "Actualiser" [ref=f2e144] [cursor=pointer]
          - region [ref=f2e152]:
            - generic [ref=f2e153]:
              - generic [ref=f2e154]:
                - heading "Essai gratuit" [level=2] [ref=f2e155]
                - generic [ref=f2e156]: Essai gratuit
              - generic [ref=f2e158]: 60 jours restants
            - paragraph [ref=f2e160]:
              - text: Votre essai gratuit court jusqu’au
              - strong [ref=f2e161]:
                - time [ref=f2e162]: dim. 14 févr. 2027
              - text: .
            - generic [ref=f2e163]:
              - progressbar "Part de l’essai gratuit écoulée" [ref=f2e164]
              - paragraph [ref=f2e166]: 60 % de l’essai écoulé · 150 jours en tout
            - link "Choisir mon offre" [ref=f2e168] [cursor=pointer]:
              - /url: "#offres"
          - region [ref=f2e170]:
            - generic [ref=f2e171]:
              - heading "Nos offres" [level=2] [ref=f2e172]
              - group "Durée affichée" [ref=f2e173]:
                - button "Au mois" [pressed] [ref=f2e174] [cursor=pointer]
                - button "Au trimestre" [ref=f2e175] [cursor=pointer]
            - list [ref=f2e176]:
              - listitem [ref=f2e177]:
                - article [ref=f2e178]:
                  - heading "Starter" [level=3] [ref=f2e180]
                  - paragraph [ref=f2e181]: Pour lancer votre activité et vendre vos premiers billets.
                  - generic [ref=f2e182]:
                    - paragraph [ref=f2e183]:
                      - generic [ref=f2e184]: 2 500 F CFA
                      - generic [ref=f2e185]: par mois
                    - paragraph [ref=f2e186]: Sans engagement
                  - list "Ce que comprend l’offre Starter" [ref=f2e187]:
                    - listitem [ref=f2e188]:
                      - generic [ref=f2e192]: Événements en ligne sans limite
                    - listitem [ref=f2e193]:
                      - generic [ref=f2e197]: Produits en vente sans limite
                    - listitem [ref=f2e198]:
                      - generic [ref=f2e202]: Votre page professionnelle
                    - listitem [ref=f2e203]:
                      - generic [ref=f2e207]: Statistiques de vos ventes
                  - generic [ref=f2e208]:
                    - 'button "Choisir : 2 500 F CFA" [ref=f2e209] [cursor=pointer]'
                    - paragraph [ref=f2e211]:
                      - text: Commence le
                      - time [ref=f2e212]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=f2e213]:
                - article [ref=f2e214]:
                  - generic [ref=f2e215]:
                    - heading "Business" [level=3] [ref=f2e216]
                    - generic [ref=f2e217]: Conseillée
                  - paragraph [ref=f2e222]: Pour les organisateurs et établissements réguliers.
                  - generic [ref=f2e223]:
                    - paragraph [ref=f2e224]:
                      - generic [ref=f2e225]: 5 000 F CFA
                      - generic [ref=f2e226]: par mois
                    - paragraph [ref=f2e227]: Sans engagement
                  - list "Ce que comprend l’offre Business" [ref=f2e228]:
                    - listitem [ref=f2e229]:
                      - generic [ref=f2e233]: Événements en ligne sans limite
                    - listitem [ref=f2e234]:
                      - generic [ref=f2e238]: Produits en vente sans limite
                    - listitem [ref=f2e239]:
                      - generic [ref=f2e243]: Tout ce que propose Starter
                    - listitem [ref=f2e244]:
                      - generic [ref=f2e248]: Statistiques détaillées par jour
                  - generic [ref=f2e249]:
                    - 'button "Choisir : 5 000 F CFA" [ref=f2e250] [cursor=pointer]'
                    - paragraph [ref=f2e252]:
                      - text: Commence le
                      - time [ref=f2e253]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=f2e254]:
                - article [ref=f2e255]:
                  - heading "Premium" [level=3] [ref=f2e257]
                  - paragraph [ref=f2e258]: Pour les grandes structures et les salles très actives.
                  - generic [ref=f2e259]:
                    - paragraph [ref=f2e260]:
                      - generic [ref=f2e261]: 10 000 F CFA
                      - generic [ref=f2e262]: par mois
                    - paragraph [ref=f2e263]: Sans engagement
                  - list "Ce que comprend l’offre Premium" [ref=f2e264]:
                    - listitem [ref=f2e265]:
                      - generic [ref=f2e269]: Événements en ligne sans limite
                    - listitem [ref=f2e270]:
                      - generic [ref=f2e274]: Produits en vente sans limite
                    - listitem [ref=f2e275]:
                      - generic [ref=f2e279]: Tout ce que propose Business
                    - listitem [ref=f2e280]:
                      - generic [ref=f2e284]: Événements et offres en ligne sans limite
                    - listitem [ref=f2e285]:
                      - generic [ref=f2e289]: Produits au catalogue sans limite
                    - listitem [ref=f2e290]:
                      - generic [ref=f2e294]: Accompagnement prioritaire
                  - generic [ref=f2e295]:
                    - 'button "Choisir : 10 000 F CFA" [ref=f2e296] [cursor=pointer]'
                    - paragraph [ref=f2e298]:
                      - text: Commence le
                      - time [ref=f2e299]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
            - paragraph [ref=f2e300]: "Sans renouvellement automatique : l’offre dure la période payée. Pour continuer, renouvelez avant la fin ; pour arrêter, ne renouvelez pas — aucun prélèvement automatique n’aura lieu."
            - paragraph [ref=f2e301]: Une offre inférieure prend effet à la fin de votre période en cours. Un paiement ne se rembourse pas, sauf s’il est fait en double.
          - region [ref=f2e302]:
            - heading "Paiements et reçus" [level=2] [ref=f2e303]
            - paragraph [ref=f2e304]: Aucun paiement pour le moment.
            - link "Une question ? Écrire au support" [ref=f2e305] [cursor=pointer]:
              - /url: mailto:support@e2e.eventvillage.local?subject=Mon%20abonnement%20Event%20Village
  - alert [ref=f2e311]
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
      |                                                                                        ^ Error: contrôles responsive de org-abonnement (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```