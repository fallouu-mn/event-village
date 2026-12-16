# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-salles — Mes salles (validée, en attente, refusée)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salles (sombre)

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
            - link "Écrire à mes clients" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e108]: MN
          - generic [ref=f2e109]:
            - generic [ref=f2e110]: Mariama Ndiaye
            - generic [ref=f2e111]: Partenaire
        - generic [ref=f2e112]:
          - button "Se déconnecter" [ref=f2e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e118] [cursor=pointer]':
            - generic [ref=f2e119]: "Mode d'affichage :"
            - generic [ref=f2e120]: passer en mode clair
    - generic [ref=f2e126]:
      - banner [ref=f2e127]:
        - generic [ref=f2e128]:
          - link "Rechercher un événement…" [ref=f2e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e135]:
            - button "Notifications, 37 non lues" [ref=f2e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e141]: "37"
            - button "Mariama Ndiaye" [ref=f2e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e144]: MN
      - main [ref=f2e146]:
        - generic [ref=f2e148]:
          - generic [ref=f2e150]:
            - generic [ref=f2e151]:
              - heading "Mes salles" [level=1] [ref=f2e152]
              - paragraph [ref=f2e153]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=f2e154]:
              - link "Recettes" [ref=f2e155] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=f2e161] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=f2e165]:
            - article [ref=f2e166]:
              - generic [ref=f2e167]: Aucune photo
              - generic [ref=f2e174]:
                - generic [ref=f2e175]:
                  - generic [ref=f2e176]: Suspendue
                  - generic [ref=f2e178]: Retirée de la vente
                - generic [ref=f2e180]:
                  - heading "Salle B3 c8d97872" [level=2] [ref=f2e181]
                  - paragraph [ref=f2e182]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f2e183]:
                    - generic [ref=f2e187]: Villa c8d97872, rue des Cocotiers
                - paragraph [ref=f2e188]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=f2e189]:
                  - generic [ref=f2e194]:
                    - paragraph [ref=f2e195]: Motif de l’équipe d’Event Village
                    - generic [ref=f2e196]: Contrôle du lot Carte B3 c8d97872
                - paragraph [ref=f2e198]: Aucune réservation à venir
                - generic [ref=f2e201]:
                  - link "Voir" [ref=f2e202] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4
                  - link "Modifier" [ref=f2e208] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4/edit
                  - link "Calendrier" [ref=f2e214] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4#calendrier
                  - button "Remettre en vente" [ref=f2e219] [cursor=pointer]
                  - button "Supprimer" [ref=f2e221] [cursor=pointer]
            - article [ref=f2e227]:
              - generic [ref=f2e228]: Aucune photo
              - generic [ref=f2e235]:
                - generic [ref=f2e236]:
                  - generic [ref=f2e237]: Validée
                  - generic [ref=f2e239]: Retirée de la vente
                - generic [ref=f2e241]:
                  - heading "Salle Les Rails c8d97872" [level=2] [ref=f2e242]
                  - paragraph [ref=f2e243]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f2e244]:
                    - generic [ref=f2e248]: Avenue de la Gare c8d97872, Thiès
                - paragraph [ref=f2e249]: La salle est visible et peut être réservée.
                - paragraph [ref=f2e250]: Aucune réservation à venir
                - generic [ref=f2e253]:
                  - link "Voir" [ref=f2e254] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9
                  - link "Modifier" [ref=f2e260] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9/edit
                  - link "Calendrier" [ref=f2e266] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9#calendrier
                  - button "Remettre en vente" [ref=f2e271] [cursor=pointer]
                  - button "Supprimer" [ref=f2e273] [cursor=pointer]
            - article [ref=f2e279]:
              - generic [ref=f2e280]: Aucune photo
              - generic [ref=f2e287]:
                - generic [ref=f2e288]:
                  - generic [ref=f2e289]: Validée
                  - generic [ref=f2e291]: Retirée de la vente
                - generic [ref=f2e293]:
                  - heading "Salle Teranga c8d97872" [level=2] [ref=f2e294]
                  - paragraph [ref=f2e295]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f2e296]:
                    - generic [ref=f2e300]: Villa c8d97872, quartier Randoulène
                - paragraph [ref=f2e301]: La salle est visible et peut être réservée.
                - paragraph [ref=f2e302]: Aucune réservation à venir
                - generic [ref=f2e305]:
                  - link "Voir" [ref=f2e306] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05
                  - link "Modifier" [ref=f2e312] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05/edit
                  - link "Calendrier" [ref=f2e318] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05#calendrier
                  - button "Remettre en vente" [ref=f2e323] [cursor=pointer]
                  - button "Supprimer" [ref=f2e325] [cursor=pointer]
            - article [ref=f2e331]:
              - generic [ref=f2e332]: Aucune photo
              - generic [ref=f2e339]:
                - generic [ref=f2e340]: Refusée
                - generic [ref=f2e343]:
                  - heading "Jardin de Ngor" [level=2] [ref=f2e344]
                  - paragraph [ref=f2e345]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f2e346]:
                    - generic [ref=f2e350]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=f2e351]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=f2e352]:
                  - generic [ref=f2e357]:
                    - paragraph [ref=f2e358]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=f2e359]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=f2e361]: Aucune réservation à venir
                - generic [ref=f2e364]:
                  - link "Corriger et renvoyer" [ref=f2e365] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381/edit
                  - link "Voir" [ref=f2e371] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381
                  - link "Calendrier" [ref=f2e377] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381#calendrier
                  - button "Renvoyer sans modifier" [ref=f2e382] [cursor=pointer]
                  - button "Retirer de la vente" [ref=f2e388] [cursor=pointer]
                  - button "Supprimer" [ref=f2e390] [cursor=pointer]
            - article [ref=f2e396]:
              - generic [ref=f2e399]:
                - generic [ref=f2e400]: En attente de validation
                - generic [ref=f2e403]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=f2e404]
                  - paragraph [ref=f2e405]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=f2e406]:
                    - generic [ref=f2e410]: Route de la Corniche Ouest, Fann
                - paragraph [ref=f2e411]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=f2e412]: Aucune réservation à venir
                - generic [ref=f2e415]:
                  - link "Voir" [ref=f2e416] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df
                  - link "Modifier" [ref=f2e422] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df/edit
                  - link "Calendrier" [ref=f2e428] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df#calendrier
                  - button "Retirer de la vente" [ref=f2e433] [cursor=pointer]
                  - button "Supprimer" [ref=f2e435] [cursor=pointer]
            - article [ref=f2e441]:
              - generic [ref=f2e444]:
                - generic [ref=f2e445]: Validée
                - generic [ref=f2e448]:
                  - heading "Salle des Fromagers" [level=2] [ref=f2e449]
                  - paragraph [ref=f2e450]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=f2e451]:
                    - generic [ref=f2e455]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=f2e456]: La salle est visible et peut être réservée.
                - paragraph [ref=f2e457]: 1 réservation à venir
                - generic [ref=f2e460]:
                  - link "Voir" [ref=f2e461] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
                  - link "Modifier" [ref=f2e467] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a/edit
                  - link "Calendrier" [ref=f2e473] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a#calendrier
                  - button "Retirer de la vente" [ref=f2e478] [cursor=pointer]
                  - button "Supprimer" [ref=f2e480] [cursor=pointer]
            - paragraph [ref=f2e486]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
  - alert [ref=f2e492]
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
      |                                                                                        ^ Error: contrôles responsive de org-salles (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```