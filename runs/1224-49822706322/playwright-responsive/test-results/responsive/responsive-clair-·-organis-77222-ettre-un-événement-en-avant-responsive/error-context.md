# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-mettre-en-avant — Mettre un événement en avant
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-mettre-en-avant (clair)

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
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 37 non lues" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "37"
            - button "Mariama Ndiaye" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: MN
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - link "Mes événements" [ref=f5e138] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=f5e145]:
            - heading "Mettre en avant" [level=1] [ref=f5e146]
            - paragraph [ref=f5e147]: « Festival Jazz sur le Fleuve » en tête de l’accueil et d’Explorer, avec la mention « Sponsorisé ».
          - generic [ref=f5e148]:
            - generic [ref=f5e149]:
              - region [ref=f5e150]:
                - heading "1. Combien de jours ?" [level=2] [ref=f5e151]
                - radiogroup "1. Combien de jours ?" [ref=f5e152]:
                  - radio "3 jours 5 000 F CFA 1 667 F CFA par jour" [ref=f5e153] [cursor=pointer]:
                    - generic [ref=f5e154]: 3 jours
                    - generic [ref=f5e155]: 5 000 F CFA
                    - generic [ref=f5e156]: 1 667 F CFA par jour
                  - radio "7 jours 10 000 F CFA 1 429 F CFA par jour" [checked] [ref=f5e157] [cursor=pointer]:
                    - generic [ref=f5e158]: 7 jours
                    - generic [ref=f5e159]: 10 000 F CFA
                    - generic [ref=f5e160]: 1 429 F CFA par jour
                  - radio "14 jours 18 000 F CFA 1 286 F CFA par jour" [ref=f5e161] [cursor=pointer]:
                    - generic [ref=f5e162]: 14 jours
                    - generic [ref=f5e163]: 18 000 F CFA
                    - generic [ref=f5e164]: 1 286 F CFA par jour
              - region [ref=f5e165]:
                - heading "2. À partir de quel jour ?" [level=2] [ref=f5e166]
                - paragraph [ref=f5e167]: "Touchez le premier jour. Votre événement a lieu le lun. 28 déc. 2026 : la mise en avant se termine au plus tard ce jour-là. 5 sorties au plus sont mises en avant le même jour."
                - generic [ref=f5e168]:
                  - generic [ref=f5e169]:
                    - heading "décembre 2026" [level=3] [ref=f5e170]
                    - group "décembre 2026" [ref=f5e171]:
                      - generic [aria-hidden] [ref=f5e172]: L
                      - generic [aria-hidden] [ref=f5e173]: M
                      - generic [aria-hidden] [ref=f5e174]: M
                      - generic [aria-hidden] [ref=f5e175]: J
                      - generic [aria-hidden] [ref=f5e176]: V
                      - generic [aria-hidden] [ref=f5e177]: S
                      - generic [aria-hidden] [ref=f5e178]: D
                      - 'button "mer. 16 déc. 2026 : dans votre période" [pressed] [ref=f5e181] [cursor=pointer]': "16"
                      - 'button "jeu. 17 déc. 2026 : dans votre période" [ref=f5e182] [cursor=pointer]': "17"
                      - 'button "ven. 18 déc. 2026 : dans votre période" [ref=f5e183] [cursor=pointer]': "18"
                      - 'button "sam. 19 déc. 2026 : dans votre période" [ref=f5e184] [cursor=pointer]': "19"
                      - 'button "dim. 20 déc. 2026 : dans votre période" [ref=f5e185] [cursor=pointer]': "20"
                      - 'button "lun. 21 déc. 2026 : dans votre période" [ref=f5e186] [cursor=pointer]': "21"
                      - 'button "mar. 22 déc. 2026 : dans votre période" [ref=f5e187] [cursor=pointer]': "22"
                      - 'button "mer. 23 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e188]': "23"
                      - 'button "jeu. 24 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e189]': "24"
                      - 'button "ven. 25 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e190]': "25"
                      - 'button "sam. 26 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e191]': "26"
                      - 'button "dim. 27 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e192]': "27"
                      - 'button "lun. 28 déc. 2026 : Pas assez de jours libres à la suite pour cette durée" [disabled] [ref=f5e193]': "28"
                      - 'button "mar. 29 déc. 2026 : Après votre événement" [disabled] [ref=f5e194]': "29"
                      - 'button "mer. 30 déc. 2026 : Après votre événement" [disabled] [ref=f5e195]': "30"
                      - 'button "jeu. 31 déc. 2026 : Après votre événement" [disabled] [ref=f5e196]': "31"
                  - generic [ref=f5e197]:
                    - heading "janvier 2027" [level=3] [ref=f5e198]
                    - group "janvier 2027" [ref=f5e199]:
                      - generic [aria-hidden] [ref=f5e200]: L
                      - generic [aria-hidden] [ref=f5e201]: M
                      - generic [aria-hidden] [ref=f5e202]: M
                      - generic [aria-hidden] [ref=f5e203]: J
                      - generic [aria-hidden] [ref=f5e204]: V
                      - generic [aria-hidden] [ref=f5e205]: S
                      - generic [aria-hidden] [ref=f5e206]: D
                      - 'button "ven. 1 janv. 2027 : Après votre événement" [disabled] [ref=f5e211]': "1"
                      - 'button "sam. 2 janv. 2027 : Après votre événement" [disabled] [ref=f5e212]': "2"
                      - 'button "dim. 3 janv. 2027 : Après votre événement" [disabled] [ref=f5e213]': "3"
                      - 'button "lun. 4 janv. 2027 : Après votre événement" [disabled] [ref=f5e214]': "4"
                      - 'button "mar. 5 janv. 2027 : Après votre événement" [disabled] [ref=f5e215]': "5"
                      - 'button "mer. 6 janv. 2027 : Après votre événement" [disabled] [ref=f5e216]': "6"
                      - 'button "jeu. 7 janv. 2027 : Après votre événement" [disabled] [ref=f5e217]': "7"
                      - 'button "ven. 8 janv. 2027 : Après votre événement" [disabled] [ref=f5e218]': "8"
                      - 'button "sam. 9 janv. 2027 : Après votre événement" [disabled] [ref=f5e219]': "9"
                      - 'button "dim. 10 janv. 2027 : Après votre événement" [disabled] [ref=f5e220]': "10"
                      - 'button "lun. 11 janv. 2027 : Après votre événement" [disabled] [ref=f5e221]': "11"
                      - 'button "mar. 12 janv. 2027 : Après votre événement" [disabled] [ref=f5e222]': "12"
                      - 'button "mer. 13 janv. 2027 : Après votre événement" [disabled] [ref=f5e223]': "13"
                      - 'button "jeu. 14 janv. 2027 : Après votre événement" [disabled] [ref=f5e224]': "14"
                      - 'button "ven. 15 janv. 2027 : Après votre événement" [disabled] [ref=f5e225]': "15"
                      - 'button "sam. 16 janv. 2027 : Après votre événement" [disabled] [ref=f5e226]': "16"
                      - 'button "dim. 17 janv. 2027 : Après votre événement" [disabled] [ref=f5e227]': "17"
                      - 'button "lun. 18 janv. 2027 : Après votre événement" [disabled] [ref=f5e228]': "18"
                      - 'button "mar. 19 janv. 2027 : Après votre événement" [disabled] [ref=f5e229]': "19"
                      - 'button "mer. 20 janv. 2027 : Après votre événement" [disabled] [ref=f5e230]': "20"
                      - 'button "jeu. 21 janv. 2027 : Après votre événement" [disabled] [ref=f5e231]': "21"
                      - 'button "ven. 22 janv. 2027 : Après votre événement" [disabled] [ref=f5e232]': "22"
                      - 'button "sam. 23 janv. 2027 : Après votre événement" [disabled] [ref=f5e233]': "23"
                      - 'button "dim. 24 janv. 2027 : Après votre événement" [disabled] [ref=f5e234]': "24"
                      - 'button "lun. 25 janv. 2027 : Après votre événement" [disabled] [ref=f5e235]': "25"
                      - 'button "mar. 26 janv. 2027 : Après votre événement" [disabled] [ref=f5e236]': "26"
                      - 'button "mer. 27 janv. 2027 : Après votre événement" [disabled] [ref=f5e237]': "27"
                      - 'button "jeu. 28 janv. 2027 : Après votre événement" [disabled] [ref=f5e238]': "28"
                      - 'button "ven. 29 janv. 2027 : Après votre événement" [disabled] [ref=f5e239]': "29"
                      - 'button "sam. 30 janv. 2027 : Après votre événement" [disabled] [ref=f5e240]': "30"
                      - 'button "dim. 31 janv. 2027 : Après votre événement" [disabled] [ref=f5e241]': "31"
                  - generic [ref=f5e242]:
                    - heading "février 2027" [level=3] [ref=f5e243]
                    - group "février 2027" [ref=f5e244]:
                      - generic [aria-hidden] [ref=f5e245]: L
                      - generic [aria-hidden] [ref=f5e246]: M
                      - generic [aria-hidden] [ref=f5e247]: M
                      - generic [aria-hidden] [ref=f5e248]: J
                      - generic [aria-hidden] [ref=f5e249]: V
                      - generic [aria-hidden] [ref=f5e250]: S
                      - generic [aria-hidden] [ref=f5e251]: D
                      - 'button "lun. 1 févr. 2027 : Après votre événement" [disabled] [ref=f5e252]': "1"
                      - 'button "mar. 2 févr. 2027 : Après votre événement" [disabled] [ref=f5e253]': "2"
                      - 'button "mer. 3 févr. 2027 : Après votre événement" [disabled] [ref=f5e254]': "3"
                      - 'button "jeu. 4 févr. 2027 : Après votre événement" [disabled] [ref=f5e255]': "4"
                      - 'button "ven. 5 févr. 2027 : Après votre événement" [disabled] [ref=f5e256]': "5"
                      - 'button "sam. 6 févr. 2027 : Après votre événement" [disabled] [ref=f5e257]': "6"
                      - 'button "dim. 7 févr. 2027 : Après votre événement" [disabled] [ref=f5e258]': "7"
                      - 'button "lun. 8 févr. 2027 : Après votre événement" [disabled] [ref=f5e259]': "8"
                      - 'button "mar. 9 févr. 2027 : Après votre événement" [disabled] [ref=f5e260]': "9"
                      - 'button "mer. 10 févr. 2027 : Après votre événement" [disabled] [ref=f5e261]': "10"
                      - 'button "jeu. 11 févr. 2027 : Après votre événement" [disabled] [ref=f5e262]': "11"
                      - 'button "ven. 12 févr. 2027 : Après votre événement" [disabled] [ref=f5e263]': "12"
                      - 'button "sam. 13 févr. 2027 : Après votre événement" [disabled] [ref=f5e264]': "13"
                      - 'button "dim. 14 févr. 2027 : Après votre événement" [disabled] [ref=f5e265]': "14"
                - list "Légende du calendrier" [ref=f5e266]:
                  - listitem [ref=f5e267]: Votre période
                  - listitem [ref=f5e269]: "Jour barré : complet, déjà mis en avant ou après l’événement"
                  - listitem [ref=f5e271]: Libre, mais trop peu de jours libres à la suite
              - region [ref=f5e273]:
                - heading "3. Paiement" [level=2] [ref=f5e274]
                - paragraph [ref=f5e275]: Wave ou Orange Money. Votre sortie passe en tête seulement quand le paiement est confirmé.
            - complementary [ref=f5e278]:
              - heading "Récapitulatif" [level=2] [ref=f5e279]
              - generic "Aperçu de votre sortie en tête de l’accueil" [ref=f5e280]:
                - generic [ref=f5e283]:
                  - generic [ref=f5e284]: Sponsorisé
                  - paragraph [ref=f5e285]: lun. 28 déc. 2026
                  - paragraph [ref=f5e286]: Festival Jazz sur le Fleuve
                  - paragraph [ref=f5e287]: Saint-Louis · Quai des Pêcheurs
              - generic [ref=f5e288]:
                - generic [ref=f5e289]:
                  - term [ref=f5e290]: Durée
                  - definition [ref=f5e291]: 7 jours
                - generic [ref=f5e292]:
                  - term [ref=f5e293]: Du
                  - definition [ref=f5e294]: mer. 16 déc. 2026
                - generic [ref=f5e295]:
                  - term [ref=f5e296]: Au
                  - definition [ref=f5e297]: mar. 22 déc. 2026
              - paragraph [ref=f5e298]: 10 000 F CFA
              - button "Payer et mettre en avant" [ref=f5e299] [cursor=pointer]
              - paragraph [ref=f5e301]: Pas de remboursement une fois la période commencée.
  - alert [ref=f5e302]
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
      |                                                                                        ^ Error: contrôles responsive de org-mettre-en-avant (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```