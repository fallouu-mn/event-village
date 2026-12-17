# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tables-planning-demande — Planning du jour avec une demande à accepter
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-planning-demande (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : défilement horizontal (largeur du document 364 px, fenêtre 360 px)",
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
      - navigation "Navigation principale" [ref=f2e22]:
        - generic [ref=f2e23]:
          - paragraph [ref=f2e24]: Gestion
          - generic [ref=f2e25]:
            - link "Tableau de bord" [ref=f2e26] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e33] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f2e37] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f2e43] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f2e48] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e55]:
          - paragraph [ref=f2e56]: Outils
          - generic [ref=f2e57]:
            - link "Finances" [ref=f2e58] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e79] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e83] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e88] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e95] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e99] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e105] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e111]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e112] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e114]: MN
          - generic [ref=f2e115]:
            - generic [ref=f2e116]: Mariama Ndiaye
            - generic [ref=f2e117]: Partenaire
        - generic [ref=f2e118]:
          - button "Se déconnecter" [ref=f2e119] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e126] [cursor=pointer]':
            - generic [ref=f2e127]: "Mode d'affichage :"
            - generic [ref=f2e128]: passer en mode clair
    - generic [ref=f2e134]:
      - banner [ref=f2e135]:
        - generic [ref=f2e136]:
          - link "Rechercher un événement…" [ref=f2e138] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e143]:
            - button "Notifications, 37 non lues" [ref=f2e145] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e149]: "37"
            - button "Mariama Ndiaye" [ref=f2e151] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e152]: MN
      - main [ref=f2e154]:
        - generic [ref=f2e156]:
          - generic [ref=f2e157]:
            - link "Mes établissements" [ref=f2e159] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f2e164]:
              - generic [ref=f2e165]:
                - generic [ref=f2e166]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f2e169]
                - paragraph [ref=f2e170]: Restaurant · Dakar
              - 'button "Plus : Le Petit Jardin" [ref=f2e173] [cursor=pointer]':
                - generic [ref=f2e180]:
                  - text: Plus
                  - generic [ref=f2e181]: ": Le Petit Jardin"
          - generic [ref=f2e182]:
            - generic [ref=f2e183]:
              - generic [ref=f2e184]:
                - heading "Aujourd’hui" [level=2] [ref=f2e185]
                - status [ref=f2e186]: Mis à jour à 15 h 13
              - button "Actualiser le planning" [ref=f2e188] [cursor=pointer]
            - generic [ref=f2e197]:
              - list "Choisir le jour du planning" [ref=f2e198]:
                - listitem [ref=f2e199]:
                  - button "Hier 16 déc" [ref=f2e200] [cursor=pointer]:
                    - generic [ref=f2e201]: Hier
                    - generic [ref=f2e202]: "16"
                    - generic [ref=f2e203]: déc
                - listitem [ref=f2e204]:
                  - button "Aujourd’hui 17 déc" [pressed] [ref=f2e205] [cursor=pointer]:
                    - generic [ref=f2e206]: Aujourd’hui
                    - generic [ref=f2e207]: "17"
                    - generic [ref=f2e208]: déc
                - listitem [ref=f2e209]:
                  - button "Demain 18 déc" [ref=f2e210] [cursor=pointer]:
                    - generic [ref=f2e211]: Demain
                    - generic [ref=f2e212]: "18"
                    - generic [ref=f2e213]: déc
                - listitem [ref=f2e214]:
                  - button "Sam 19 déc" [ref=f2e215] [cursor=pointer]:
                    - generic [ref=f2e216]: Sam
                    - generic [ref=f2e217]: "19"
                    - generic [ref=f2e218]: déc
                - listitem [ref=f2e219]:
                  - button "Dim 20 déc" [ref=f2e220] [cursor=pointer]:
                    - generic [ref=f2e221]: Dim
                    - generic [ref=f2e222]: "20"
                    - generic [ref=f2e223]: déc
                - listitem [ref=f2e224]:
                  - button "Lun 21 déc" [ref=f2e225] [cursor=pointer]:
                    - generic [ref=f2e226]: Lun
                    - generic [ref=f2e227]: "21"
                    - generic [ref=f2e228]: déc
                - listitem [ref=f2e229]:
                  - button "Mar 22 déc" [ref=f2e230] [cursor=pointer]:
                    - generic [ref=f2e231]: Mar
                    - generic [ref=f2e232]: "22"
                    - generic [ref=f2e233]: déc
                - listitem [ref=f2e234]:
                  - button "Mer 23 déc" [ref=f2e235] [cursor=pointer]:
                    - generic [ref=f2e236]: Mer
                    - generic [ref=f2e237]: "23"
                    - generic [ref=f2e238]: déc
                - listitem [ref=f2e239]:
                  - button "Jeu 24 déc" [ref=f2e240] [cursor=pointer]:
                    - generic [ref=f2e241]: Jeu
                    - generic [ref=f2e242]: "24"
                    - generic [ref=f2e243]: déc
                - listitem [ref=f2e244]:
                  - button "Ven 25 déc" [ref=f2e245] [cursor=pointer]:
                    - generic [ref=f2e246]: Ven
                    - generic [ref=f2e247]: "25"
                    - generic [ref=f2e248]: déc
                - listitem [ref=f2e249]:
                  - button "Sam 26 déc" [ref=f2e250] [cursor=pointer]:
                    - generic [ref=f2e251]: Sam
                    - generic [ref=f2e252]: "26"
                    - generic [ref=f2e253]: déc
                - listitem [ref=f2e254]:
                  - button "Dim 27 déc" [ref=f2e255] [cursor=pointer]:
                    - generic [ref=f2e256]: Dim
                    - generic [ref=f2e257]: "27"
                    - generic [ref=f2e258]: déc
                - listitem [ref=f2e259]:
                  - button "Lun 28 déc" [ref=f2e260] [cursor=pointer]:
                    - generic [ref=f2e261]: Lun
                    - generic [ref=f2e262]: "28"
                    - generic [ref=f2e263]: déc
                - listitem [ref=f2e264]:
                  - button "Mar 29 déc" [ref=f2e265] [cursor=pointer]:
                    - generic [ref=f2e266]: Mar
                    - generic [ref=f2e267]: "29"
                    - generic [ref=f2e268]: déc
                - listitem [ref=f2e269]:
                  - button "Mer 30 déc" [ref=f2e270] [cursor=pointer]:
                    - generic [ref=f2e271]: Mer
                    - generic [ref=f2e272]: "30"
                    - generic [ref=f2e273]: déc
              - generic [ref=f2e274]:
                - generic [ref=f2e275]: Autre jour
                - textbox "Autre jour" [ref=f2e278]: 2026-12-17
          - status [ref=f2e279]
          - generic [ref=f2e280]:
            - generic [ref=f2e281]:
              - region [ref=f2e282]:
                - heading "Une demande à accepter" [level=2] [ref=f2e283]
                - paragraph [ref=f2e290]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f2e291]:
                  - listitem [ref=f2e292]:
                    - generic [ref=f2e293]:
                      - heading "Samedi 19 décembre 19 h 30 · 2 personnes" [level=3] [ref=f2e294]:
                        - generic [ref=f2e295]: Samedi 19 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f2e296]:
                        - generic [ref=f2e300]:
                          - text: Répondez avant 18 h 51 ·
                          - generic [ref=f2e301]: ","
                          - text: reste 3 h 38
                    - generic [ref=f2e302]:
                      - generic [ref=f2e303]:
                        - term [ref=f2e304]: "Client :"
                        - definition [ref=f2e305]: Fatou M.
                      - generic [ref=f2e306]:
                        - term [ref=f2e307]: "Place :"
                        - definition [ref=f2e308]: Table J1
                    - paragraph [ref=f2e309]:
                      - generic [ref=f2e313]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f2e314]:
                      - button "Accepter" [ref=f2e315] [cursor=pointer]
                      - button "Refuser" [ref=f2e321] [cursor=pointer]
                      - 'button "Plus : Fatou M., 19 h 30" [ref=f2e329] [cursor=pointer]'
              - region [ref=f2e337]:
                - generic [ref=f2e338]:
                  - heading "Réservations du jour" [level=2] [ref=f2e339]
                  - paragraph [ref=f2e340]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f2e342]:
                  - listitem [aria-hidden] [ref=f2e343]:
                    - generic [ref=f2e345]: Maintenant · 15 h 13
                  - listitem [ref=f2e347]:
                    - heading "19 h 1 réservation" [level=3] [ref=f2e348]:
                      - generic [ref=f2e349]: 19 h
                      - generic [ref=f2e351]: 1 réservation
                    - list [ref=f2e352]:
                      - listitem [ref=f2e353]:
                        - generic [ref=f2e354]:
                          - generic [ref=f2e355]:
                            - generic [ref=f2e356]: 19 h
                            - generic [ref=f2e357]: à 21 h
                          - generic [ref=f2e358]:
                            - generic [ref=f2e359]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f2e360]:
                                - generic [ref=f2e361]: 4 personnes
                                - text: ·
                                - generic [ref=f2e368]: ","
                                - text: Fatou M.
                              - generic [ref=f2e369]: Confirmée
                            - paragraph [ref=f2e371]: Table J3
                            - generic [ref=f2e372]: Table gardée jusqu’à 19 h 30
                            - paragraph [ref=f2e379]:
                              - generic [ref=f2e383]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f2e384]:
                          - button "Paiement sur place" [ref=f2e385] [cursor=pointer]
                          - 'button "Plus : Fatou M., 19 h" [ref=f2e393] [cursor=pointer]':
                            - generic [ref=f2e400]:
                              - text: Plus
                              - generic [ref=f2e401]: ": Fatou M., 19 h"
            - complementary "Tables et réglages de l’écran" [ref=f2e402]:
              - region [ref=f2e403]:
                - generic [ref=f2e404]:
                  - heading "Les tables maintenant" [level=2] [ref=f2e405]
                  - paragraph [ref=f2e411]: 4 libres · 0 attendue · 0 occupée
                - list [ref=f2e412]:
                  - listitem [ref=f2e413]:
                    - generic [ref=f2e414]:
                      - generic [ref=f2e415]:
                        - generic [ref=f2e416]: Table J1
                        - generic [ref=f2e417]: Libre
                      - generic [ref=f2e418]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e419]:
                    - generic [ref=f2e420]:
                      - generic [ref=f2e421]:
                        - generic [ref=f2e422]: Table J2
                        - generic [ref=f2e423]: Libre
                      - generic [ref=f2e424]: aucune autre réservation aujourd’hui
                  - listitem [ref=f2e425]:
                    - button "Table J3 Libre prochaine réservation à 19 h" [ref=f2e426] [cursor=pointer]:
                      - generic [ref=f2e427]:
                        - generic [ref=f2e428]: Table J3
                        - generic [ref=f2e429]: Libre
                      - generic [ref=f2e430]: prochaine réservation à 19 h
                  - listitem [ref=f2e431]:
                    - generic [ref=f2e432]:
                      - generic [ref=f2e433]:
                        - generic [ref=f2e434]: Table J4
                        - generic [ref=f2e435]: Libre
                      - generic [ref=f2e436]: aucune autre réservation aujourd’hui
              - region [ref=f2e437]:
                - heading "Réglages de l’écran" [level=2] [ref=f2e438]
                - generic [ref=f2e440]:
                  - generic [ref=f2e441]:
                    - generic [ref=f2e442] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f2e443]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f2e444]:
                    - generic [aria-hidden] [ref=f2e445]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f2e446] [cursor=pointer]
              - paragraph [ref=f2e449]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f2e455]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```