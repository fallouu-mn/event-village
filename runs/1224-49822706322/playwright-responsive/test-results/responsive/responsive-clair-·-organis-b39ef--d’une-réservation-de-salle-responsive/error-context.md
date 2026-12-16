# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-salle-reservation — Détail d’une réservation de salle
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-reservation (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f5e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f5e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e49]:
          - paragraph [ref=f5e50]: Outils
          - generic [ref=f5e51]:
            - link "Finances" [ref=f5e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e108]: MN
          - generic [ref=f5e109]:
            - generic [ref=f5e110]: Mariama Ndiaye
            - generic [ref=f5e111]: Partenaire
        - generic [ref=f5e112]:
          - button "Se déconnecter" [ref=f5e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e118] [cursor=pointer]':
            - generic [ref=f5e119]: "Mode d'affichage :"
            - generic [ref=f5e120]: passer en mode sombre
    - generic [ref=f5e126]:
      - banner [ref=f5e127]:
        - generic [ref=f5e128]:
          - link "Rechercher un événement…" [ref=f5e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e135]:
            - button "Notifications, 37 non lues" [ref=f5e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e141]: "37"
            - button "Mariama Ndiaye" [ref=f5e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e144]: MN
      - main [ref=f5e146]:
        - generic [ref=f5e148]:
          - generic [ref=f5e149]:
            - link "Calendrier de la salle" [ref=f5e151] [cursor=pointer]:
              - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a#calendrier
            - generic [ref=f5e157]:
              - generic [ref=f5e158]: En attente de paiement
              - heading "Salle des Fromagers" [level=1] [ref=f5e161]
              - paragraph [ref=f5e162]: Le 9 janvier 2027
          - status [ref=f5e163]:
            - generic [ref=f5e168]:
              - paragraph [ref=f5e169]: Date tenue jusqu’à 18:44 le temps du paiement
              - generic [ref=f5e170]: Si le client ne paie pas l’acompte d’ici là, la date redevient libre. Ses coordonnées s’affichent une fois l’acompte payé.
          - generic [ref=f5e171]:
            - region [ref=f5e172]:
              - heading "Période" [level=2] [ref=f5e173]
              - generic [ref=f5e177]:
                - generic [ref=f5e178]:
                  - term [ref=f5e179]: Numéro de réservation
                  - definition [ref=f5e180]: 2A3B-0A21
                - generic [ref=f5e181]:
                  - term [ref=f5e182]: Dates
                  - definition [ref=f5e183]: Le 9 janvier 2027
                - generic [ref=f5e184]:
                  - term [ref=f5e185]: Durée
                  - definition [ref=f5e186]: 1 jour
                - generic [ref=f5e187]:
                  - term [ref=f5e188]: Réservée le
                  - definition [ref=f5e189]: 16 décembre 2026
            - region [ref=f5e190]:
              - heading "Client" [level=2] [ref=f5e191]
              - generic [ref=f5e196]:
                - generic [ref=f5e197]:
                  - term [ref=f5e198]: Nom
                  - definition [ref=f5e199]: Fatou
                - generic [ref=f5e200]:
                  - term [ref=f5e201]: Téléphone
                  - definition [ref=f5e202]: Affiché une fois l’acompte payé
            - region [ref=f5e203]:
              - heading "Montants" [level=2] [ref=f5e204]
              - generic [ref=f5e209]:
                - generic [ref=f5e210]:
                  - term [ref=f5e211]: Prix de la salle
                  - definition [ref=f5e212]: 450 000 F CFA
                - generic [ref=f5e213]:
                  - term [ref=f5e214]: Frais de service d’Event Village
                  - definition [ref=f5e215]: 22 500 F CFA
                - generic [ref=f5e216]:
                  - term [ref=f5e217]: Total de la réservation
                  - definition [ref=f5e218]: 472 500 F CFA
                - generic [ref=f5e219]:
                  - term [ref=f5e220]: Déjà payé
                  - definition [ref=f5e221]: 0 F CFA
                - generic [ref=f5e222]:
                  - term [ref=f5e223]: Reste à payer
                  - definition [ref=f5e224]: 472 500 F CFA
              - paragraph [ref=f5e225]: Votre recette sur cette réservation est indiquée dans « Recettes », avec sa date de disponibilité.
            - region [ref=f5e226]:
              - heading "Règle d’annulation de cette réservation" [level=2] [ref=f5e227]
              - paragraph [ref=f5e233]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f5e234]:
              - heading "Annuler la réservation" [level=2] [ref=f5e235]
              - paragraph [ref=f5e236]: Si vous annulez, le client est remboursé en entier de ce qu’il a payé, et la date redevient libre. Le motif lui est envoyé.
              - button "Annuler la réservation" [ref=f5e237] [cursor=pointer]
            - link "Voir les recettes des salles" [ref=f5e240] [cursor=pointer]:
              - /url: /partner/halls/recettes
  - alert [ref=f5e242]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-reservation (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```