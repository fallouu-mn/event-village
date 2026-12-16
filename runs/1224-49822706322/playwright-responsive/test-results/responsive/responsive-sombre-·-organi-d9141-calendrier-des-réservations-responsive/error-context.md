# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-salle-fiche — Fiche d’une salle et calendrier des réservations
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-salle-fiche (sombre)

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
          - generic [ref=f2e149]:
            - link "Mes salles" [ref=f2e151] [cursor=pointer]:
              - /url: /partner/halls
            - generic [ref=f2e156]:
              - generic [ref=f2e157]:
                - generic [ref=f2e158]: Validée
                - heading "Salle des Fromagers" [level=1] [ref=f2e161]
                - paragraph [ref=f2e162]: Dakar · 350 personnes
              - link "Modifier" [ref=f2e164] [cursor=pointer]:
                - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a/edit
          - status [ref=f2e170]:
            - generic [ref=f2e176]:
              - paragraph [ref=f2e177]: Validée
              - generic [ref=f2e178]: La salle est visible et peut être réservée.
          - generic [ref=f2e180]:
            - generic [ref=f2e181]:
              - generic [ref=f2e183]:
                - img "Photo principale de Salle des Fromagers" [ref=f2e184]
                - generic [ref=f2e185]: Photo principale
              - region [ref=f2e186]:
                - heading "Description" [level=2] [ref=f2e187]
                - paragraph [ref=f2e188]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - region [ref=f2e189]:
                - heading "Équipements" [level=2] [ref=f2e190]
                - list [ref=f2e191]:
                  - listitem [ref=f2e192]: Climatisation
                  - listitem [ref=f2e193]: Sonorisation
                  - listitem [ref=f2e194]: Scène
                  - listitem [ref=f2e195]: Piste de danse
                  - listitem [ref=f2e196]: Cuisine équipée
                  - listitem [ref=f2e197]: Parking surveillé
                  - listitem [ref=f2e198]: Groupe électrogène
                  - listitem [ref=f2e199]: Terrasse
            - region [ref=f2e200]:
              - heading "Informations clés" [level=2] [ref=f2e201]
              - generic [ref=f2e202]:
                - generic [ref=f2e203]:
                  - term [ref=f2e204]: Prix par jour
                  - definition [ref=f2e205]: 450 000 F CFA
                - generic [ref=f2e206]:
                  - term [ref=f2e207]: Prix par heure
                  - definition [ref=f2e208]: 60 000 F CFA
                - generic [ref=f2e209]:
                  - term [ref=f2e210]: Acompte
                  - definition [ref=f2e211]: 40 % du prix
                - generic [ref=f2e212]:
                  - term [ref=f2e213]: Capacité
                  - definition [ref=f2e214]: 350 personnes
                - generic [ref=f2e215]:
                  - term [ref=f2e216]: Règle d’annulation
                  - definition [ref=f2e217]:
                    - generic [ref=f2e218]: Modérée
                    - generic [ref=f2e219]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=f2e220]:
                  - term [ref=f2e221]: Adresse
                  - definition [ref=f2e222]:
                    - generic [ref=f2e223]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - link "Voir les recettes des salles" [ref=f2e228] [cursor=pointer]:
                - /url: /partner/halls/recettes
          - region [ref=f2e235]:
            - heading "Calendrier des réservations" [level=2] [ref=f2e237]
            - generic [ref=f2e238]:
              - button "Mois précédent" [ref=f2e239] [cursor=pointer]
              - paragraph [ref=f2e243]: décembre 2026
              - button "Mois suivant" [ref=f2e244] [cursor=pointer]
            - group "Jours de décembre 2026" [ref=f2e248]:
              - generic [aria-hidden] [ref=f2e249]:
                - generic [ref=f2e250]: Lun
                - generic [ref=f2e251]: Mar
                - generic [ref=f2e252]: Mer
                - generic [ref=f2e253]: Jeu
                - generic [ref=f2e254]: Ven
                - generic [ref=f2e255]: Sam
                - generic [ref=f2e256]: Dim
              - list [ref=f2e257]:
                - listitem [aria-hidden] [ref=f2e258]
                - listitem [ref=f2e259]:
                  - generic [ref=f2e260]:
                    - generic [ref=f2e262]: "1"
                    - generic [ref=f2e263]: mardi 1 décembre 2026
                - listitem [ref=f2e264]:
                  - generic [ref=f2e265]:
                    - generic [ref=f2e267]: "2"
                    - generic [ref=f2e268]: mercredi 2 décembre 2026
                - listitem [ref=f2e269]:
                  - generic [ref=f2e270]:
                    - generic [ref=f2e272]: "3"
                    - generic [ref=f2e273]: jeudi 3 décembre 2026
                - listitem [ref=f2e274]:
                  - generic [ref=f2e275]:
                    - generic [ref=f2e277]: "4"
                    - generic [ref=f2e278]: vendredi 4 décembre 2026
                - listitem [ref=f2e279]:
                  - generic [ref=f2e280]:
                    - generic [ref=f2e282]: "5"
                    - generic [ref=f2e283]: samedi 5 décembre 2026
                - listitem [ref=f2e284]:
                  - generic [ref=f2e285]:
                    - generic [ref=f2e287]: "6"
                    - generic [ref=f2e288]: dimanche 6 décembre 2026
                - listitem [ref=f2e289]:
                  - generic [ref=f2e290]:
                    - generic [ref=f2e292]: "7"
                    - generic [ref=f2e293]: lundi 7 décembre 2026
                - listitem [ref=f2e294]:
                  - generic [ref=f2e295]:
                    - generic [ref=f2e297]: "8"
                    - generic [ref=f2e298]: mardi 8 décembre 2026
                - listitem [ref=f2e299]:
                  - generic [ref=f2e300]:
                    - generic [ref=f2e302]: "9"
                    - generic [ref=f2e303]: mercredi 9 décembre 2026
                - listitem [ref=f2e304]:
                  - generic [ref=f2e305]:
                    - generic [ref=f2e307]: "10"
                    - generic [ref=f2e308]: jeudi 10 décembre 2026
                - listitem [ref=f2e309]:
                  - generic [ref=f2e310]:
                    - generic [ref=f2e312]: "11"
                    - generic [ref=f2e313]: vendredi 11 décembre 2026
                - listitem [ref=f2e314]:
                  - generic [ref=f2e315]:
                    - generic [ref=f2e317]: "12"
                    - generic [ref=f2e318]: samedi 12 décembre 2026
                - listitem [ref=f2e319]:
                  - generic [ref=f2e320]:
                    - generic [ref=f2e322]: "13"
                    - generic [ref=f2e323]: dimanche 13 décembre 2026
                - listitem [ref=f2e324]:
                  - generic [ref=f2e325]:
                    - generic [ref=f2e327]: "14"
                    - generic [ref=f2e328]: lundi 14 décembre 2026
                - listitem [ref=f2e329]:
                  - generic [ref=f2e330]:
                    - generic [ref=f2e332]: "15"
                    - generic [ref=f2e333]: mardi 15 décembre 2026
                - listitem [ref=f2e334]:
                  - generic [ref=f2e335]:
                    - generic [ref=f2e337]: "16"
                    - generic [ref=f2e338]: mercredi 16 décembre 2026, aujourd’hui
                - listitem [ref=f2e339]:
                  - generic [ref=f2e340]:
                    - generic [ref=f2e342]: "17"
                    - generic [ref=f2e343]: jeudi 17 décembre 2026
                - listitem [ref=f2e344]:
                  - generic [ref=f2e345]:
                    - generic [ref=f2e347]: "18"
                    - generic [ref=f2e348]: vendredi 18 décembre 2026
                - listitem [ref=f2e349]:
                  - generic [ref=f2e350]:
                    - generic [ref=f2e352]: "19"
                    - generic [ref=f2e353]: samedi 19 décembre 2026
                - listitem [ref=f2e354]:
                  - generic [ref=f2e355]:
                    - generic [ref=f2e357]: "20"
                    - generic [ref=f2e358]: dimanche 20 décembre 2026
                - listitem [ref=f2e359]:
                  - generic [ref=f2e360]:
                    - generic [ref=f2e362]: "21"
                    - generic [ref=f2e363]: lundi 21 décembre 2026
                - listitem [ref=f2e364]:
                  - generic [ref=f2e365]:
                    - generic [ref=f2e367]: "22"
                    - generic [ref=f2e368]: mardi 22 décembre 2026
                - listitem [ref=f2e369]:
                  - generic [ref=f2e370]:
                    - generic [ref=f2e372]: "23"
                    - generic [ref=f2e373]: mercredi 23 décembre 2026
                - listitem [ref=f2e374]:
                  - generic [ref=f2e375]:
                    - generic [ref=f2e377]: "24"
                    - generic [ref=f2e378]: jeudi 24 décembre 2026
                - listitem [ref=f2e379]:
                  - generic [ref=f2e380]:
                    - generic [ref=f2e382]: "25"
                    - generic [ref=f2e383]: vendredi 25 décembre 2026
                - listitem [ref=f2e384]:
                  - generic [ref=f2e385]:
                    - generic [ref=f2e387]: "26"
                    - generic [ref=f2e388]: samedi 26 décembre 2026
                - listitem [ref=f2e389]:
                  - generic [ref=f2e390]:
                    - generic [ref=f2e392]: "27"
                    - generic [ref=f2e393]: dimanche 27 décembre 2026
                - listitem [ref=f2e394]:
                  - generic [ref=f2e395]:
                    - generic [ref=f2e397]: "28"
                    - generic [ref=f2e398]: lundi 28 décembre 2026
                - listitem [ref=f2e399]:
                  - generic [ref=f2e400]:
                    - generic [ref=f2e402]: "29"
                    - generic [ref=f2e403]: mardi 29 décembre 2026
                - listitem [ref=f2e404]:
                  - generic [ref=f2e405]:
                    - generic [ref=f2e407]: "30"
                    - generic [ref=f2e408]: mercredi 30 décembre 2026
                - listitem [ref=f2e409]:
                  - generic [ref=f2e410]:
                    - generic [ref=f2e412]: "31"
                    - generic [ref=f2e413]: jeudi 31 décembre 2026
            - list "Légende du calendrier" [ref=f2e414]:
              - listitem [ref=f2e415]: Jour réservé
              - listitem [ref=f2e417]: Réservation annulée seulement
              - listitem [ref=f2e419]:
                - generic [aria-hidden] [ref=f2e420]: "12"
                - text: Aujourd’hui
            - generic [ref=f2e421]:
              - heading "Réservations de décembre 2026" [level=3] [ref=f2e423]
              - paragraph [ref=f2e424]: Aucune réservation en décembre 2026.
  - alert [ref=f2e425]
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
      |                                                                                        ^ Error: contrôles responsive de org-salle-fiche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```