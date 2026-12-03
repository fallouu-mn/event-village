# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-mettre-en-avant — Mettre un événement en avant
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-mettre-en-avant (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : textes qui se chevauchent : span.text-lg.font-extrabold « 10 000 F CFA » sur span.text-lg.font-extrabold « 18 000 F CFA » (5×23 px)",
+   "360 px : 61 cible(s) < 44 px : button « jeu. 3 déc. 2026 : dans votre période » 42×44 ; button « ven. 4 déc. 2026 : dans votre période » 42×44 ; button « sam. 5 déc. 2026 : dans votre période » 42×44 ; button « dim. 6 déc. 2026 : dans votre période » 42×44 ; button « lun. 7 déc. 2026 : dans votre période » 42×44 ; button « mar. 8 déc. 2026 : dans votre période » 42×44 ; button « mer. 9 déc. 2026 : dans votre période » 42×44 ; button « jeu. 10 déc. 2026 : Pas assez de jours l » 42×44",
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
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: MN
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Mariama Ndiaye
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e91] [cursor=pointer]':
            - generic [ref=f2e92]: "Mode d'affichage :"
            - generic [ref=f2e93]: passer en mode clair
    - generic [ref=f2e99]:
      - banner [ref=f2e100]:
        - link "Rechercher un événement…" [ref=f2e102] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e107]:
          - button "Notifications, 37 non lues" [ref=f2e109] [cursor=pointer]:
            - generic [ref=f2e113]: "37"
          - button "Mariama Ndiaye" [ref=f2e115] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e116]: MN
      - main [ref=f2e118]:
        - generic [ref=f2e120]:
          - link "Mes événements" [ref=f2e121] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=f2e128]:
            - heading "Mettre en avant" [level=1] [ref=f2e129]
            - paragraph [ref=f2e130]: « Festival Jazz sur le Fleuve » en tête de l’accueil et d’Explorer, avec la mention « Sponsorisé ».
          - generic [ref=f2e131]:
            - generic [ref=f2e132]:
              - region [ref=f2e133]:
                - heading "1. Combien de jours ?" [level=2] [ref=f2e134]
                - radiogroup "1. Combien de jours ?" [ref=f2e135]:
                  - radio "3 jours 5 000 F CFA 1 667 F par jour" [ref=f2e136] [cursor=pointer]:
                    - generic [ref=f2e137]: 3 jours
                    - generic [ref=f2e138]: 5 000 F CFA
                    - generic [ref=f2e139]: 1 667 F par jour
                  - radio "7 jours 10 000 F CFA 1 429 F par jour" [checked] [ref=f2e140] [cursor=pointer]:
                    - generic [ref=f2e141]: 7 jours
                    - generic [ref=f2e142]: 10 000 F CFA
                    - generic [ref=f2e143]: 1 429 F par jour
                  - radio "14 jours 18 000 F CFA 1 286 F par jour" [ref=f2e144] [cursor=pointer]:
                    - generic [ref=f2e145]: 14 jours
                    - generic [ref=f2e146]: 18 000 F CFA
                    - generic [ref=f2e147]: 1 286 F par jour
              - region [ref=f2e148]:
                - heading "2. À partir de quel jour ?" [level=2] [ref=f2e149]
                - paragraph [ref=f2e150]: "Touchez le premier jour. Votre événement a lieu le mar. 15 déc. 2026 : la mise en avant se termine au plus tard ce jour-là. 5 sorties au plus sont mises en avant le même jour."
                - generic [ref=f2e151]:
                  - generic [ref=f2e152]:
                    - heading "décembre 2026" [level=3] [ref=f2e153]
                    - group "décembre 2026" [ref=f2e154]:
                      - generic [aria-hidden] [ref=f2e155]: L
                      - generic [aria-hidden] [ref=f2e156]: M
                      - generic [aria-hidden] [ref=f2e157]: M
                      - generic [aria-hidden] [ref=f2e158]: J
                      - generic [aria-hidden] [ref=f2e159]: V
                      - generic [aria-hidden] [ref=f2e160]: S
                      - generic [aria-hidden] [ref=f2e161]: D
                      - 'button "jeu. 3 déc. 2026 : dans votre période" [pressed] [ref=f2e165] [cursor=pointer]': "3"
                      - 'button "ven. 4 déc. 2026 : dans votre période" [ref=f2e166] [cursor=pointer]': "4"
                      - 'button "sam. 5 déc. 2026 : dans votre période" [ref=f2e167] [cursor=pointer]': "5"
                      - 'button "dim. 6 déc. 2026 : dans votre période" [ref=f2e168] [cursor=pointer]': "6"
                      - 'button "lun. 7 déc. 2026 : dans votre période" [ref=f2e169] [cursor=pointer]': "7"
                      - 'button "mar. 8 déc. 2026 : dans votre période" [ref=f2e170] [cursor=pointer]': "8"
                      - 'button "mer. 9 déc. 2026 : dans votre période" [ref=f2e171] [cursor=pointer]': "9"
                      - 'button "jeu. 10 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e172]': "10"
                      - 'button "ven. 11 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e173]': "11"
                      - 'button "sam. 12 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e174]': "12"
                      - 'button "dim. 13 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e175]': "13"
                      - 'button "lun. 14 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e176]': "14"
                      - 'button "mar. 15 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f2e177]': "15"
                      - 'button "mer. 16 déc. 2026 : Après votre événement" [disabled] [ref=f2e178]': "16"
                      - 'button "jeu. 17 déc. 2026 : Après votre événement" [disabled] [ref=f2e179]': "17"
                      - 'button "ven. 18 déc. 2026 : Après votre événement" [disabled] [ref=f2e180]': "18"
                      - 'button "sam. 19 déc. 2026 : Après votre événement" [disabled] [ref=f2e181]': "19"
                      - 'button "dim. 20 déc. 2026 : Après votre événement" [disabled] [ref=f2e182]': "20"
                      - 'button "lun. 21 déc. 2026 : Après votre événement" [disabled] [ref=f2e183]': "21"
                      - 'button "mar. 22 déc. 2026 : Après votre événement" [disabled] [ref=f2e184]': "22"
                      - 'button "mer. 23 déc. 2026 : Après votre événement" [disabled] [ref=f2e185]': "23"
                      - 'button "jeu. 24 déc. 2026 : Après votre événement" [disabled] [ref=f2e186]': "24"
                      - 'button "ven. 25 déc. 2026 : Après votre événement" [disabled] [ref=f2e187]': "25"
                      - 'button "sam. 26 déc. 2026 : Après votre événement" [disabled] [ref=f2e188]': "26"
                      - 'button "dim. 27 déc. 2026 : Après votre événement" [disabled] [ref=f2e189]': "27"
                      - 'button "lun. 28 déc. 2026 : Après votre événement" [disabled] [ref=f2e190]': "28"
                      - 'button "mar. 29 déc. 2026 : Après votre événement" [disabled] [ref=f2e191]': "29"
                      - 'button "mer. 30 déc. 2026 : Après votre événement" [disabled] [ref=f2e192]': "30"
                      - 'button "jeu. 31 déc. 2026 : Après votre événement" [disabled] [ref=f2e193]': "31"
                  - generic [ref=f2e194]:
                    - heading "janvier 2027" [level=3] [ref=f2e195]
                    - group "janvier 2027" [ref=f2e196]:
                      - generic [aria-hidden] [ref=f2e197]: L
                      - generic [aria-hidden] [ref=f2e198]: M
                      - generic [aria-hidden] [ref=f2e199]: M
                      - generic [aria-hidden] [ref=f2e200]: J
                      - generic [aria-hidden] [ref=f2e201]: V
                      - generic [aria-hidden] [ref=f2e202]: S
                      - generic [aria-hidden] [ref=f2e203]: D
                      - 'button "ven. 1 janv. 2027 : Après votre événement" [disabled] [ref=f2e208]': "1"
                      - 'button "sam. 2 janv. 2027 : Après votre événement" [disabled] [ref=f2e209]': "2"
                      - 'button "dim. 3 janv. 2027 : Après votre événement" [disabled] [ref=f2e210]': "3"
                      - 'button "lun. 4 janv. 2027 : Après votre événement" [disabled] [ref=f2e211]': "4"
                      - 'button "mar. 5 janv. 2027 : Après votre événement" [disabled] [ref=f2e212]': "5"
                      - 'button "mer. 6 janv. 2027 : Après votre événement" [disabled] [ref=f2e213]': "6"
                      - 'button "jeu. 7 janv. 2027 : Après votre événement" [disabled] [ref=f2e214]': "7"
                      - 'button "ven. 8 janv. 2027 : Après votre événement" [disabled] [ref=f2e215]': "8"
                      - 'button "sam. 9 janv. 2027 : Après votre événement" [disabled] [ref=f2e216]': "9"
                      - 'button "dim. 10 janv. 2027 : Après votre événement" [disabled] [ref=f2e217]': "10"
                      - 'button "lun. 11 janv. 2027 : Après votre événement" [disabled] [ref=f2e218]': "11"
                      - 'button "mar. 12 janv. 2027 : Après votre événement" [disabled] [ref=f2e219]': "12"
                      - 'button "mer. 13 janv. 2027 : Après votre événement" [disabled] [ref=f2e220]': "13"
                      - 'button "jeu. 14 janv. 2027 : Après votre événement" [disabled] [ref=f2e221]': "14"
                      - 'button "ven. 15 janv. 2027 : Après votre événement" [disabled] [ref=f2e222]': "15"
                      - 'button "sam. 16 janv. 2027 : Après votre événement" [disabled] [ref=f2e223]': "16"
                      - 'button "dim. 17 janv. 2027 : Après votre événement" [disabled] [ref=f2e224]': "17"
                      - 'button "lun. 18 janv. 2027 : Après votre événement" [disabled] [ref=f2e225]': "18"
                      - 'button "mar. 19 janv. 2027 : Après votre événement" [disabled] [ref=f2e226]': "19"
                      - 'button "mer. 20 janv. 2027 : Après votre événement" [disabled] [ref=f2e227]': "20"
                      - 'button "jeu. 21 janv. 2027 : Après votre événement" [disabled] [ref=f2e228]': "21"
                      - 'button "ven. 22 janv. 2027 : Après votre événement" [disabled] [ref=f2e229]': "22"
                      - 'button "sam. 23 janv. 2027 : Après votre événement" [disabled] [ref=f2e230]': "23"
                      - 'button "dim. 24 janv. 2027 : Après votre événement" [disabled] [ref=f2e231]': "24"
                      - 'button "lun. 25 janv. 2027 : Après votre événement" [disabled] [ref=f2e232]': "25"
                      - 'button "mar. 26 janv. 2027 : Après votre événement" [disabled] [ref=f2e233]': "26"
                      - 'button "mer. 27 janv. 2027 : Après votre événement" [disabled] [ref=f2e234]': "27"
                      - 'button "jeu. 28 janv. 2027 : Après votre événement" [disabled] [ref=f2e235]': "28"
                      - 'button "ven. 29 janv. 2027 : Après votre événement" [disabled] [ref=f2e236]': "29"
                      - 'button "sam. 30 janv. 2027 : Après votre événement" [disabled] [ref=f2e237]': "30"
                      - 'button "dim. 31 janv. 2027 : Après votre événement" [disabled] [ref=f2e238]': "31"
                  - generic [ref=f2e239]:
                    - heading "février 2027" [level=3] [ref=f2e240]
                    - group "février 2027" [ref=f2e241]:
                      - generic [aria-hidden] [ref=f2e242]: L
                      - generic [aria-hidden] [ref=f2e243]: M
                      - generic [aria-hidden] [ref=f2e244]: M
                      - generic [aria-hidden] [ref=f2e245]: J
                      - generic [aria-hidden] [ref=f2e246]: V
                      - generic [aria-hidden] [ref=f2e247]: S
                      - generic [aria-hidden] [ref=f2e248]: D
                      - 'button "lun. 1 févr. 2027 : Après votre événement" [disabled] [ref=f2e249]': "1"
                - list "Légende du calendrier" [ref=f2e250]:
                  - listitem [ref=f2e251]: Votre période
                  - listitem [ref=f2e253]: "Jour barré : complet, déjà mis en avant ou après l’événement"
                  - listitem [ref=f2e255]: Libre, mais trop peu de jours libres à la suite
              - region [ref=f2e257]:
                - heading "3. Paiement" [level=2] [ref=f2e258]
                - paragraph [ref=f2e259]: Wave ou Orange Money. Votre sortie passe en tête seulement quand le paiement est confirmé.
            - complementary [ref=f2e262]:
              - heading "Récapitulatif" [level=2] [ref=f2e263]
              - generic "Aperçu de votre sortie en tête de l’accueil" [ref=f2e264]:
                - generic [ref=f2e267]:
                  - generic [ref=f2e268]: Sponsorisé
                  - paragraph [ref=f2e269]: mar. 15 déc. 2026
                  - paragraph [ref=f2e270]: Festival Jazz sur le Fleuve
                  - paragraph [ref=f2e271]: Saint-Louis · Quai des Pêcheurs
              - generic [ref=f2e272]:
                - generic [ref=f2e273]:
                  - term [ref=f2e274]: Durée
                  - definition [ref=f2e275]: 7 jours
                - generic [ref=f2e276]:
                  - term [ref=f2e277]: Du
                  - definition [ref=f2e278]: jeu. 3 déc. 2026
                - generic [ref=f2e279]:
                  - term [ref=f2e280]: Au
                  - definition [ref=f2e281]: mer. 9 déc. 2026
              - paragraph [ref=f2e282]: 10 000 F CFA
              - button "Payer et mettre en avant" [ref=f2e283] [cursor=pointer]
              - paragraph [ref=f2e285]: Pas de remboursement une fois la période commencée.
  - alert [ref=f2e286]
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
      |                                                                                        ^ Error: contrôles responsive de org-mettre-en-avant (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```