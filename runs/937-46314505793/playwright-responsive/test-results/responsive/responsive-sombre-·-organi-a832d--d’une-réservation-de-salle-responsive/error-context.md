# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-salle-reservation — Détail d’une réservation de salle
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-reservation (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "erreur d'hydratation sur org-salle-reservation à 768 px : exception sur /partner/halls/reservations/50645219-df74-4774-9edc-84253f6cad4b : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "erreur d'hydratation sur org-salle-reservation à 1440 px : exception sur /partner/halls/reservations/50645219-df74-4774-9edc-84253f6cad4b : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Salles de fête" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f2e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f2e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e49]:
          - paragraph [ref=f2e50]: Outils
          - generic [ref=f2e51]:
            - link "Finances" [ref=f2e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e68] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e72] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e83] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e89]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e90] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e92]: MN
          - generic [ref=f2e93]:
            - generic [ref=f2e94]: Mariama Ndiaye
            - generic [ref=f2e95]: Partenaire
        - generic [ref=f2e96]:
          - button "Se déconnecter" [ref=f2e97] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e102] [cursor=pointer]
    - generic [ref=f2e110]:
      - banner [ref=f2e111]:
        - link "Rechercher un événement…" [ref=f2e113] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e118]:
          - button "Notifications, 37 non lues" [ref=f2e120] [cursor=pointer]:
            - generic [ref=f2e124]: "37"
          - button "Mariama Ndiaye" [ref=f2e126] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e127]: MN
      - main [ref=f2e129]:
        - generic [ref=f2e131]:
          - generic [ref=f2e132]:
            - link "Calendrier de la salle" [ref=f2e134] [cursor=pointer]:
              - /url: /partner/halls/bff3b2af-870c-421b-aa52-2dadd44dbf02#calendrier
            - generic [ref=f2e140]:
              - generic [ref=f2e141]: En attente de paiement
              - heading "Salle des Fromagers" [level=1] [ref=f2e144]
              - paragraph [ref=f2e145]: Le 23 décembre 2026
          - status [ref=f2e146]:
            - generic [ref=f2e151]:
              - paragraph [ref=f2e152]: Date tenue jusqu’à 01:54 le temps du paiement
              - generic [ref=f2e153]: Si le client ne paie pas l’acompte d’ici là, la date redevient libre. Ses coordonnées s’affichent une fois l’acompte payé.
          - generic [ref=f2e154]:
            - region [ref=f2e155]:
              - heading "Période" [level=2] [ref=f2e156]
              - generic [ref=f2e160]:
                - generic [ref=f2e161]:
                  - term [ref=f2e162]: Dates
                  - definition [ref=f2e163]: Le 23 décembre 2026
                - generic [ref=f2e164]:
                  - term [ref=f2e165]: Durée
                  - definition [ref=f2e166]: 1 jour
                - generic [ref=f2e167]:
                  - term [ref=f2e168]: Réservée le
                  - definition [ref=f2e169]: 29 novembre 2026
            - region [ref=f2e170]:
              - heading "Client" [level=2] [ref=f2e171]
              - generic [ref=f2e176]:
                - generic [ref=f2e177]:
                  - term [ref=f2e178]: Nom
                  - definition [ref=f2e179]: Fatou
                - generic [ref=f2e180]:
                  - term [ref=f2e181]: Téléphone
                  - definition [ref=f2e182]: Affiché une fois l’acompte payé
            - region [ref=f2e183]:
              - heading "Montants" [level=2] [ref=f2e184]
              - generic [ref=f2e189]:
                - generic [ref=f2e190]:
                  - term [ref=f2e191]: Prix de la salle
                  - definition [ref=f2e192]: 450 000 F CFA
                - generic [ref=f2e193]:
                  - term [ref=f2e194]: Frais de service d’Event Village
                  - definition [ref=f2e195]: 22 500 F CFA
                - generic [ref=f2e196]:
                  - term [ref=f2e197]: Total de la réservation
                  - definition [ref=f2e198]: 472 500 F CFA
                - generic [ref=f2e199]:
                  - term [ref=f2e200]: Déjà payé
                  - definition [ref=f2e201]: 0 F CFA
                - generic [ref=f2e202]:
                  - term [ref=f2e203]: Reste à payer
                  - definition [ref=f2e204]: 472 500 F CFA
              - paragraph [ref=f2e205]: Votre recette sur cette réservation est indiquée dans « Recettes », avec sa date de disponibilité.
            - region [ref=f2e206]:
              - heading "Règle d’annulation de cette réservation" [level=2] [ref=f2e207]
              - paragraph [ref=f2e213]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f2e214]:
              - heading "Annuler la réservation" [level=2] [ref=f2e215]
              - paragraph [ref=f2e216]: Si vous annulez, le client est remboursé en entier de ce qu’il a payé, et la date redevient libre. Le motif lui est envoyé.
              - button "Annuler la réservation" [ref=f2e217] [cursor=pointer]
            - link "Voir les recettes des salles" [ref=f2e220] [cursor=pointer]:
              - /url: /partner/halls/recettes
  - alert [ref=f2e222]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-reservation (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```