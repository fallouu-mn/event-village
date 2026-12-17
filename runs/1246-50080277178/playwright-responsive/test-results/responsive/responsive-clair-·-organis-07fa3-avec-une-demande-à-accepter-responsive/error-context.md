# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables-planning-demande — Planning du jour avec une demande à accepter
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-planning-demande (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : défilement horizontal (largeur du document 364 px, fenêtre 320 px)",
+   "360 px : défilement horizontal (largeur du document 364 px, fenêtre 360 px)",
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
      - navigation "Navigation principale" [ref=f5e22]:
        - generic [ref=f5e23]:
          - paragraph [ref=f5e24]: Gestion
          - generic [ref=f5e25]:
            - link "Tableau de bord" [ref=f5e26] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e33] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f5e37] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f5e43] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f5e48] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e55]:
          - paragraph [ref=f5e56]: Outils
          - generic [ref=f5e57]:
            - link "Finances" [ref=f5e58] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e79] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e83] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e88] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e95] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e99] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e105] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e111]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e112] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e114]: MN
          - generic [ref=f5e115]:
            - generic [ref=f5e116]: Mariama Ndiaye
            - generic [ref=f5e117]: Partenaire
        - generic [ref=f5e118]:
          - button "Se déconnecter" [ref=f5e119] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e126] [cursor=pointer]':
            - generic [ref=f5e127]: "Mode d'affichage :"
            - generic [ref=f5e128]: passer en mode sombre
    - generic [ref=f5e134]:
      - banner [ref=f5e135]:
        - generic [ref=f5e136]:
          - link "Rechercher un événement…" [ref=f5e138] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e143]:
            - button "Notifications, 37 non lues" [ref=f5e145] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e149]: "37"
            - button "Mariama Ndiaye" [ref=f5e151] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e152]: MN
      - main [ref=f5e154]:
        - generic [ref=f5e156]:
          - generic [ref=f5e157]:
            - link "Mes établissements" [ref=f5e159] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f5e164]:
              - generic [ref=f5e165]:
                - generic [ref=f5e166]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=f5e169]
                - paragraph [ref=f5e170]: Restaurant · Dakar
              - 'button "Plus : Le Petit Jardin" [ref=f5e173] [cursor=pointer]':
                - generic [ref=f5e180]:
                  - text: Plus
                  - generic [ref=f5e181]: ": Le Petit Jardin"
          - generic [ref=f5e182]:
            - generic [ref=f5e183]:
              - generic [ref=f5e184]:
                - heading "Aujourd’hui" [level=2] [ref=f5e185]
                - status [ref=f5e186]: Mis à jour à 15 h 07
              - button "Actualiser le planning" [ref=f5e188] [cursor=pointer]
            - generic [ref=f5e197]:
              - list "Choisir le jour du planning" [ref=f5e198]:
                - listitem [ref=f5e199]:
                  - button "Hier 16 déc" [ref=f5e200] [cursor=pointer]:
                    - generic [ref=f5e201]: Hier
                    - generic [ref=f5e202]: "16"
                    - generic [ref=f5e203]: déc
                - listitem [ref=f5e204]:
                  - button "Aujourd’hui 17 déc" [pressed] [ref=f5e205] [cursor=pointer]:
                    - generic [ref=f5e206]: Aujourd’hui
                    - generic [ref=f5e207]: "17"
                    - generic [ref=f5e208]: déc
                - listitem [ref=f5e209]:
                  - button "Demain 18 déc" [ref=f5e210] [cursor=pointer]:
                    - generic [ref=f5e211]: Demain
                    - generic [ref=f5e212]: "18"
                    - generic [ref=f5e213]: déc
                - listitem [ref=f5e214]:
                  - button "Sam 19 déc" [ref=f5e215] [cursor=pointer]:
                    - generic [ref=f5e216]: Sam
                    - generic [ref=f5e217]: "19"
                    - generic [ref=f5e218]: déc
                - listitem [ref=f5e219]:
                  - button "Dim 20 déc" [ref=f5e220] [cursor=pointer]:
                    - generic [ref=f5e221]: Dim
                    - generic [ref=f5e222]: "20"
                    - generic [ref=f5e223]: déc
                - listitem [ref=f5e224]:
                  - button "Lun 21 déc" [ref=f5e225] [cursor=pointer]:
                    - generic [ref=f5e226]: Lun
                    - generic [ref=f5e227]: "21"
                    - generic [ref=f5e228]: déc
                - listitem [ref=f5e229]:
                  - button "Mar 22 déc" [ref=f5e230] [cursor=pointer]:
                    - generic [ref=f5e231]: Mar
                    - generic [ref=f5e232]: "22"
                    - generic [ref=f5e233]: déc
                - listitem [ref=f5e234]:
                  - button "Mer 23 déc" [ref=f5e235] [cursor=pointer]:
                    - generic [ref=f5e236]: Mer
                    - generic [ref=f5e237]: "23"
                    - generic [ref=f5e238]: déc
                - listitem [ref=f5e239]:
                  - button "Jeu 24 déc" [ref=f5e240] [cursor=pointer]:
                    - generic [ref=f5e241]: Jeu
                    - generic [ref=f5e242]: "24"
                    - generic [ref=f5e243]: déc
                - listitem [ref=f5e244]:
                  - button "Ven 25 déc" [ref=f5e245] [cursor=pointer]:
                    - generic [ref=f5e246]: Ven
                    - generic [ref=f5e247]: "25"
                    - generic [ref=f5e248]: déc
                - listitem [ref=f5e249]:
                  - button "Sam 26 déc" [ref=f5e250] [cursor=pointer]:
                    - generic [ref=f5e251]: Sam
                    - generic [ref=f5e252]: "26"
                    - generic [ref=f5e253]: déc
                - listitem [ref=f5e254]:
                  - button "Dim 27 déc" [ref=f5e255] [cursor=pointer]:
                    - generic [ref=f5e256]: Dim
                    - generic [ref=f5e257]: "27"
                    - generic [ref=f5e258]: déc
                - listitem [ref=f5e259]:
                  - button "Lun 28 déc" [ref=f5e260] [cursor=pointer]:
                    - generic [ref=f5e261]: Lun
                    - generic [ref=f5e262]: "28"
                    - generic [ref=f5e263]: déc
                - listitem [ref=f5e264]:
                  - button "Mar 29 déc" [ref=f5e265] [cursor=pointer]:
                    - generic [ref=f5e266]: Mar
                    - generic [ref=f5e267]: "29"
                    - generic [ref=f5e268]: déc
                - listitem [ref=f5e269]:
                  - button "Mer 30 déc" [ref=f5e270] [cursor=pointer]:
                    - generic [ref=f5e271]: Mer
                    - generic [ref=f5e272]: "30"
                    - generic [ref=f5e273]: déc
              - generic [ref=f5e274]:
                - generic [ref=f5e275]: Autre jour
                - textbox "Autre jour" [ref=f5e278]: 2026-12-17
          - status [ref=f5e279]
          - generic [ref=f5e280]:
            - generic [ref=f5e281]:
              - region [ref=f5e282]:
                - heading "Une demande à accepter" [level=2] [ref=f5e283]
                - paragraph [ref=f5e290]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=f5e291]:
                  - listitem [ref=f5e292]:
                    - generic [ref=f5e293]:
                      - heading "Samedi 19 décembre 19 h 30 · 2 personnes" [level=3] [ref=f5e294]:
                        - generic [ref=f5e295]: Samedi 19 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=f5e296]:
                        - generic [ref=f5e300]:
                          - text: Répondez avant 18 h 51 ·
                          - generic [ref=f5e301]: ","
                          - text: reste 3 h 44
                    - generic [ref=f5e302]:
                      - generic [ref=f5e303]:
                        - term [ref=f5e304]: "Client :"
                        - definition [ref=f5e305]: Fatou M.
                      - generic [ref=f5e306]:
                        - term [ref=f5e307]: "Place :"
                        - definition [ref=f5e308]: Table J1
                    - paragraph [ref=f5e309]:
                      - generic [ref=f5e313]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=f5e314]:
                      - button "Accepter" [ref=f5e315] [cursor=pointer]
                      - button "Refuser" [ref=f5e321] [cursor=pointer]
                      - 'button "Plus : Fatou M., 19 h 30" [ref=f5e329] [cursor=pointer]'
              - region [ref=f5e337]:
                - generic [ref=f5e338]:
                  - heading "Réservations du jour" [level=2] [ref=f5e339]
                  - paragraph [ref=f5e340]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=f5e342]:
                  - listitem [aria-hidden] [ref=f5e343]:
                    - generic [ref=f5e345]: Maintenant · 15 h 07
                  - listitem [ref=f5e347]:
                    - heading "19 h 1 réservation" [level=3] [ref=f5e348]:
                      - generic [ref=f5e349]: 19 h
                      - generic [ref=f5e351]: 1 réservation
                    - list [ref=f5e352]:
                      - listitem [ref=f5e353]:
                        - generic [ref=f5e354]:
                          - generic [ref=f5e355]:
                            - generic [ref=f5e356]: 19 h
                            - generic [ref=f5e357]: à 21 h
                          - generic [ref=f5e358]:
                            - generic [ref=f5e359]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=f5e360]:
                                - generic [ref=f5e361]: 4 personnes
                                - text: ·
                                - generic [ref=f5e368]: ","
                                - text: Fatou M.
                              - generic [ref=f5e369]: Confirmée
                            - paragraph [ref=f5e371]: Table J3
                            - generic [ref=f5e372]: Table gardée jusqu’à 19 h 30
                            - paragraph [ref=f5e379]:
                              - generic [ref=f5e383]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=f5e384]:
                          - button "Paiement sur place" [ref=f5e385] [cursor=pointer]
                          - 'button "Plus : Fatou M., 19 h" [ref=f5e393] [cursor=pointer]':
                            - generic [ref=f5e400]:
                              - text: Plus
                              - generic [ref=f5e401]: ": Fatou M., 19 h"
            - complementary "Tables et réglages de l’écran" [ref=f5e402]:
              - region [ref=f5e403]:
                - generic [ref=f5e404]:
                  - heading "Les tables maintenant" [level=2] [ref=f5e405]
                  - paragraph [ref=f5e411]: 4 libres · 0 attendue · 0 occupée
                - list [ref=f5e412]:
                  - listitem [ref=f5e413]:
                    - generic [ref=f5e414]:
                      - generic [ref=f5e415]:
                        - generic [ref=f5e416]: Table J1
                        - generic [ref=f5e417]: Libre
                      - generic [ref=f5e418]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e419]:
                    - generic [ref=f5e420]:
                      - generic [ref=f5e421]:
                        - generic [ref=f5e422]: Table J2
                        - generic [ref=f5e423]: Libre
                      - generic [ref=f5e424]: aucune autre réservation aujourd’hui
                  - listitem [ref=f5e425]:
                    - button "Table J3 Libre prochaine réservation à 19 h" [ref=f5e426] [cursor=pointer]:
                      - generic [ref=f5e427]:
                        - generic [ref=f5e428]: Table J3
                        - generic [ref=f5e429]: Libre
                      - generic [ref=f5e430]: prochaine réservation à 19 h
                  - listitem [ref=f5e431]:
                    - generic [ref=f5e432]:
                      - generic [ref=f5e433]:
                        - generic [ref=f5e434]: Table J4
                        - generic [ref=f5e435]: Libre
                      - generic [ref=f5e436]: aucune autre réservation aujourd’hui
              - region [ref=f5e437]:
                - heading "Réglages de l’écran" [level=2] [ref=f5e438]
                - generic [ref=f5e440]:
                  - generic [ref=f5e441]:
                    - generic [ref=f5e442] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=f5e443]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=f5e444]:
                    - generic [aria-hidden] [ref=f5e445]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=f5e446] [cursor=pointer]
              - paragraph [ref=f5e449]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
  - alert [ref=f5e455]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-planning-demande (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```