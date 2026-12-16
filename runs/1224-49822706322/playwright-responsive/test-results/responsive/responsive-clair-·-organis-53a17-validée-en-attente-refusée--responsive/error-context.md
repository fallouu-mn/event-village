# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-salles — Mes salles (validée, en attente, refusée)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salles (clair)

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
          - generic [ref=f5e150]:
            - generic [ref=f5e151]:
              - heading "Mes salles" [level=1] [ref=f5e152]
              - paragraph [ref=f5e153]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=f5e154]:
              - link "Recettes" [ref=f5e155] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=f5e161] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=f5e165]:
            - article [ref=f5e166]:
              - generic [ref=f5e167]: Aucune photo
              - generic [ref=f5e174]:
                - generic [ref=f5e175]:
                  - generic [ref=f5e176]: Suspendue
                  - generic [ref=f5e178]: Retirée de la vente
                - generic [ref=f5e180]:
                  - heading "Salle B3 c8d97872" [level=2] [ref=f5e181]
                  - paragraph [ref=f5e182]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e183]:
                    - generic [ref=f5e187]: Villa c8d97872, rue des Cocotiers
                - paragraph [ref=f5e188]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=f5e189]:
                  - generic [ref=f5e194]:
                    - paragraph [ref=f5e195]: Motif de l’équipe d’Event Village
                    - generic [ref=f5e196]: Contrôle du lot Carte B3 c8d97872
                - paragraph [ref=f5e198]: Aucune réservation à venir
                - generic [ref=f5e201]:
                  - link "Voir" [ref=f5e202] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4
                  - link "Modifier" [ref=f5e208] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4/edit
                  - link "Calendrier" [ref=f5e214] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4#calendrier
                  - button "Remettre en vente" [ref=f5e219] [cursor=pointer]
                  - button "Supprimer" [ref=f5e221] [cursor=pointer]
            - article [ref=f5e227]:
              - generic [ref=f5e228]: Aucune photo
              - generic [ref=f5e235]:
                - generic [ref=f5e236]:
                  - generic [ref=f5e237]: Validée
                  - generic [ref=f5e239]: Retirée de la vente
                - generic [ref=f5e241]:
                  - heading "Salle Les Rails c8d97872" [level=2] [ref=f5e242]
                  - paragraph [ref=f5e243]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e244]:
                    - generic [ref=f5e248]: Avenue de la Gare c8d97872, Thiès
                - paragraph [ref=f5e249]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e250]: Aucune réservation à venir
                - generic [ref=f5e253]:
                  - link "Voir" [ref=f5e254] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9
                  - link "Modifier" [ref=f5e260] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9/edit
                  - link "Calendrier" [ref=f5e266] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9#calendrier
                  - button "Remettre en vente" [ref=f5e271] [cursor=pointer]
                  - button "Supprimer" [ref=f5e273] [cursor=pointer]
            - article [ref=f5e279]:
              - generic [ref=f5e280]: Aucune photo
              - generic [ref=f5e287]:
                - generic [ref=f5e288]:
                  - generic [ref=f5e289]: Validée
                  - generic [ref=f5e291]: Retirée de la vente
                - generic [ref=f5e293]:
                  - heading "Salle Teranga c8d97872" [level=2] [ref=f5e294]
                  - paragraph [ref=f5e295]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e296]:
                    - generic [ref=f5e300]: Villa c8d97872, quartier Randoulène
                - paragraph [ref=f5e301]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e302]: Aucune réservation à venir
                - generic [ref=f5e305]:
                  - link "Voir" [ref=f5e306] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05
                  - link "Modifier" [ref=f5e312] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05/edit
                  - link "Calendrier" [ref=f5e318] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05#calendrier
                  - button "Remettre en vente" [ref=f5e323] [cursor=pointer]
                  - button "Supprimer" [ref=f5e325] [cursor=pointer]
            - article [ref=f5e331]:
              - generic [ref=f5e332]: Aucune photo
              - generic [ref=f5e339]:
                - generic [ref=f5e340]: Refusée
                - generic [ref=f5e343]:
                  - heading "Jardin de Ngor" [level=2] [ref=f5e344]
                  - paragraph [ref=f5e345]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=f5e346]:
                    - generic [ref=f5e350]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=f5e351]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=f5e352]:
                  - generic [ref=f5e357]:
                    - paragraph [ref=f5e358]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=f5e359]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=f5e361]: Aucune réservation à venir
                - generic [ref=f5e364]:
                  - link "Corriger et renvoyer" [ref=f5e365] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381/edit
                  - link "Voir" [ref=f5e371] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381
                  - link "Calendrier" [ref=f5e377] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381#calendrier
                  - button "Renvoyer sans modifier" [ref=f5e382] [cursor=pointer]
                  - button "Retirer de la vente" [ref=f5e388] [cursor=pointer]
                  - button "Supprimer" [ref=f5e390] [cursor=pointer]
            - article [ref=f5e396]:
              - generic [ref=f5e399]:
                - generic [ref=f5e400]: En attente de validation
                - generic [ref=f5e403]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=f5e404]
                  - paragraph [ref=f5e405]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=f5e406]:
                    - generic [ref=f5e410]: Route de la Corniche Ouest, Fann
                - paragraph [ref=f5e411]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=f5e412]: Aucune réservation à venir
                - generic [ref=f5e415]:
                  - link "Voir" [ref=f5e416] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df
                  - link "Modifier" [ref=f5e422] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df/edit
                  - link "Calendrier" [ref=f5e428] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df#calendrier
                  - button "Retirer de la vente" [ref=f5e433] [cursor=pointer]
                  - button "Supprimer" [ref=f5e435] [cursor=pointer]
            - article [ref=f5e441]:
              - generic [ref=f5e444]:
                - generic [ref=f5e445]: Validée
                - generic [ref=f5e448]:
                  - heading "Salle des Fromagers" [level=2] [ref=f5e449]
                  - paragraph [ref=f5e450]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=f5e451]:
                    - generic [ref=f5e455]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=f5e456]: La salle est visible et peut être réservée.
                - paragraph [ref=f5e457]: 1 réservation à venir
                - generic [ref=f5e460]:
                  - link "Voir" [ref=f5e461] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
                  - link "Modifier" [ref=f5e467] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a/edit
                  - link "Calendrier" [ref=f5e473] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a#calendrier
                  - button "Retirer de la vente" [ref=f5e478] [cursor=pointer]
                  - button "Supprimer" [ref=f5e480] [cursor=pointer]
            - paragraph [ref=f5e486]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
  - alert [ref=f5e492]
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
      |                                                                                        ^ Error: contrôles responsive de org-salles (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```