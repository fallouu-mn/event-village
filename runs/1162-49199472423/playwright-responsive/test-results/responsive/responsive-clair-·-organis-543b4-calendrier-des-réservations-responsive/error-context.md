# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-salle-fiche — Fiche d’une salle et calendrier des réservations
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-fiche (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f5e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e134]:
          - button "Notifications, 37 non lues" [ref=f5e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e140]: "37"
          - button "Mariama Ndiaye" [ref=f5e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e143]: MN
      - main [ref=f5e145]:
        - generic [ref=f5e147]:
          - generic [ref=f5e148]:
            - link "Mes salles" [ref=f5e150] [cursor=pointer]:
              - /url: /partner/halls
            - generic [ref=f5e155]:
              - generic [ref=f5e156]:
                - generic [ref=f5e157]: Validée
                - heading "Salle des Fromagers" [level=1] [ref=f5e160]
                - paragraph [ref=f5e161]: Dakar · 350 personnes
              - link "Modifier" [ref=f5e163] [cursor=pointer]:
                - /url: /partner/halls/fc3dd3de-3105-407f-b3a3-464f80f96e7c/edit
          - status [ref=f5e169]:
            - generic [ref=f5e175]:
              - paragraph [ref=f5e176]: Validée
              - generic [ref=f5e177]: La salle est visible et peut être réservée.
          - generic [ref=f5e179]:
            - generic [ref=f5e180]:
              - generic [ref=f5e182]:
                - img "Photo principale de Salle des Fromagers" [ref=f5e183]
                - generic [ref=f5e184]: Photo principale
              - region [ref=f5e185]:
                - heading "Description" [level=2] [ref=f5e186]
                - paragraph [ref=f5e187]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - region [ref=f5e188]:
                - heading "Équipements" [level=2] [ref=f5e189]
                - list [ref=f5e190]:
                  - listitem [ref=f5e191]: Climatisation
                  - listitem [ref=f5e192]: Sonorisation
                  - listitem [ref=f5e193]: Scène
                  - listitem [ref=f5e194]: Piste de danse
                  - listitem [ref=f5e195]: Cuisine équipée
                  - listitem [ref=f5e196]: Parking surveillé
                  - listitem [ref=f5e197]: Groupe électrogène
                  - listitem [ref=f5e198]: Terrasse
            - region [ref=f5e199]:
              - heading "Informations clés" [level=2] [ref=f5e200]
              - generic [ref=f5e201]:
                - generic [ref=f5e202]:
                  - term [ref=f5e203]: Prix par jour
                  - definition [ref=f5e204]: 450 000 F CFA
                - generic [ref=f5e205]:
                  - term [ref=f5e206]: Prix par heure
                  - definition [ref=f5e207]: 60 000 F CFA
                - generic [ref=f5e208]:
                  - term [ref=f5e209]: Acompte
                  - definition [ref=f5e210]: 40 % du prix
                - generic [ref=f5e211]:
                  - term [ref=f5e212]: Capacité
                  - definition [ref=f5e213]: 350 personnes
                - generic [ref=f5e214]:
                  - term [ref=f5e215]: Règle d’annulation
                  - definition [ref=f5e216]:
                    - generic [ref=f5e217]: Modérée
                    - generic [ref=f5e218]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=f5e219]:
                  - term [ref=f5e220]: Adresse
                  - definition [ref=f5e221]:
                    - generic [ref=f5e222]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - link "Voir les recettes des salles" [ref=f5e227] [cursor=pointer]:
                - /url: /partner/halls/recettes
          - region [ref=f5e234]:
            - heading "Calendrier des réservations" [level=2] [ref=f5e236]
            - generic [ref=f5e237]:
              - button "Mois précédent" [ref=f5e238] [cursor=pointer]
              - paragraph [ref=f5e242]: décembre 2026
              - button "Mois suivant" [ref=f5e243] [cursor=pointer]
            - group "Jours de décembre 2026" [ref=f5e247]:
              - generic [aria-hidden] [ref=f5e248]:
                - generic [ref=f5e249]: Lun
                - generic [ref=f5e250]: Mar
                - generic [ref=f5e251]: Mer
                - generic [ref=f5e252]: Jeu
                - generic [ref=f5e253]: Ven
                - generic [ref=f5e254]: Sam
                - generic [ref=f5e255]: Dim
              - list [ref=f5e256]:
                - listitem [aria-hidden] [ref=f5e257]
                - listitem [ref=f5e258]:
                  - generic [ref=f5e259]:
                    - generic [ref=f5e261]: "1"
                    - generic [ref=f5e262]: mardi 1 décembre 2026
                - listitem [ref=f5e263]:
                  - generic [ref=f5e264]:
                    - generic [ref=f5e266]: "2"
                    - generic [ref=f5e267]: mercredi 2 décembre 2026
                - listitem [ref=f5e268]:
                  - generic [ref=f5e269]:
                    - generic [ref=f5e271]: "3"
                    - generic [ref=f5e272]: jeudi 3 décembre 2026
                - listitem [ref=f5e273]:
                  - generic [ref=f5e274]:
                    - generic [ref=f5e276]: "4"
                    - generic [ref=f5e277]: vendredi 4 décembre 2026
                - listitem [ref=f5e278]:
                  - generic [ref=f5e279]:
                    - generic [ref=f5e281]: "5"
                    - generic [ref=f5e282]: samedi 5 décembre 2026
                - listitem [ref=f5e283]:
                  - generic [ref=f5e284]:
                    - generic [ref=f5e286]: "6"
                    - generic [ref=f5e287]: dimanche 6 décembre 2026
                - listitem [ref=f5e288]:
                  - generic [ref=f5e289]:
                    - generic [ref=f5e291]: "7"
                    - generic [ref=f5e292]: lundi 7 décembre 2026
                - listitem [ref=f5e293]:
                  - generic [ref=f5e294]:
                    - generic [ref=f5e296]: "8"
                    - generic [ref=f5e297]: mardi 8 décembre 2026
                - listitem [ref=f5e298]:
                  - generic [ref=f5e299]:
                    - generic [ref=f5e301]: "9"
                    - generic [ref=f5e302]: mercredi 9 décembre 2026
                - listitem [ref=f5e303]:
                  - generic [ref=f5e304]:
                    - generic [ref=f5e306]: "10"
                    - generic [ref=f5e307]: jeudi 10 décembre 2026
                - listitem [ref=f5e308]:
                  - generic [ref=f5e309]:
                    - generic [ref=f5e311]: "11"
                    - generic [ref=f5e312]: vendredi 11 décembre 2026
                - listitem [ref=f5e313]:
                  - generic [ref=f5e314]:
                    - generic [ref=f5e316]: "12"
                    - generic [ref=f5e317]: samedi 12 décembre 2026
                - listitem [ref=f5e318]:
                  - generic [ref=f5e319]:
                    - generic [ref=f5e321]: "13"
                    - generic [ref=f5e322]: dimanche 13 décembre 2026
                - listitem [ref=f5e323]:
                  - generic [ref=f5e324]:
                    - generic [ref=f5e326]: "14"
                    - generic [ref=f5e327]: lundi 14 décembre 2026, aujourd’hui
                - listitem [ref=f5e328]:
                  - generic [ref=f5e329]:
                    - generic [ref=f5e331]: "15"
                    - generic [ref=f5e332]: mardi 15 décembre 2026
                - listitem [ref=f5e333]:
                  - generic [ref=f5e334]:
                    - generic [ref=f5e336]: "16"
                    - generic [ref=f5e337]: mercredi 16 décembre 2026
                - listitem [ref=f5e338]:
                  - generic [ref=f5e339]:
                    - generic [ref=f5e341]: "17"
                    - generic [ref=f5e342]: jeudi 17 décembre 2026
                - listitem [ref=f5e343]:
                  - generic [ref=f5e344]:
                    - generic [ref=f5e346]: "18"
                    - generic [ref=f5e347]: vendredi 18 décembre 2026
                - listitem [ref=f5e348]:
                  - generic [ref=f5e349]:
                    - generic [ref=f5e351]: "19"
                    - generic [ref=f5e352]: samedi 19 décembre 2026
                - listitem [ref=f5e353]:
                  - generic [ref=f5e354]:
                    - generic [ref=f5e356]: "20"
                    - generic [ref=f5e357]: dimanche 20 décembre 2026
                - listitem [ref=f5e358]:
                  - generic [ref=f5e359]:
                    - generic [ref=f5e361]: "21"
                    - generic [ref=f5e362]: lundi 21 décembre 2026
                - listitem [ref=f5e363]:
                  - generic [ref=f5e364]:
                    - generic [ref=f5e366]: "22"
                    - generic [ref=f5e367]: mardi 22 décembre 2026
                - listitem [ref=f5e368]:
                  - generic [ref=f5e369]:
                    - generic [ref=f5e371]: "23"
                    - generic [ref=f5e372]: mercredi 23 décembre 2026
                - listitem [ref=f5e373]:
                  - generic [ref=f5e374]:
                    - generic [ref=f5e376]: "24"
                    - generic [ref=f5e377]: jeudi 24 décembre 2026
                - listitem [ref=f5e378]:
                  - generic [ref=f5e379]:
                    - generic [ref=f5e381]: "25"
                    - generic [ref=f5e382]: vendredi 25 décembre 2026
                - listitem [ref=f5e383]:
                  - generic [ref=f5e384]:
                    - generic [ref=f5e386]: "26"
                    - generic [ref=f5e387]: samedi 26 décembre 2026
                - listitem [ref=f5e388]:
                  - generic [ref=f5e389]:
                    - generic [ref=f5e391]: "27"
                    - generic [ref=f5e392]: dimanche 27 décembre 2026
                - listitem [ref=f5e393]:
                  - generic [ref=f5e394]:
                    - generic [ref=f5e396]: "28"
                    - generic [ref=f5e397]: lundi 28 décembre 2026
                - listitem [ref=f5e398]:
                  - generic [ref=f5e399]:
                    - generic [ref=f5e401]: "29"
                    - generic [ref=f5e402]: mardi 29 décembre 2026
                - listitem [ref=f5e403]:
                  - generic [ref=f5e404]:
                    - generic [ref=f5e406]: "30"
                    - generic [ref=f5e407]: mercredi 30 décembre 2026
                - listitem [ref=f5e408]:
                  - generic [ref=f5e409]:
                    - generic [ref=f5e411]: "31"
                    - generic [ref=f5e412]: jeudi 31 décembre 2026
            - list "Légende du calendrier" [ref=f5e413]:
              - listitem [ref=f5e414]: Jour réservé
              - listitem [ref=f5e416]: Réservation annulée seulement
              - listitem [ref=f5e418]:
                - generic [aria-hidden] [ref=f5e419]: "12"
                - text: Aujourd’hui
            - generic [ref=f5e420]:
              - heading "Réservations de décembre 2026" [level=3] [ref=f5e422]
              - paragraph [ref=f5e423]: Aucune réservation en décembre 2026.
  - alert [ref=f5e424]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-fiche (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```