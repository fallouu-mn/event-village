# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> billet-arrivee-avis — Mon billet (arrivée d’un avis)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de billet-arrivee-avis (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e24]:
        - button "Notifications, 13 non lues" [ref=f5e26] [cursor=pointer]:
          - generic [ref=f5e30]: "13"
        - button "Fatou Mbaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: FM
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - generic [ref=f5e40]:
          - link "Tous mes billets" [ref=f5e42] [cursor=pointer]:
            - /url: /tickets
          - generic [ref=f5e48]:
            - heading "Mon billet" [level=1] [ref=f5e49]
            - paragraph [ref=f5e50]: "Nuit du Sabar — édition d’automne · 13 DÉC 2026. Présentez le QR code à l’entrée : il se renouvelle tout seul."
        - list "Billet" [ref=f5e51]:
          - listitem [ref=f5e52]:
            - article "Billet pour Nuit du Sabar — édition d’automne" [ref=f5e53]:
              - generic [ref=f5e54]:
                - generic [ref=f5e55]:
                  - generic [ref=f5e58]:
                    - paragraph [ref=f5e59]:
                      - generic [ref=f5e60]: "Catégorie :"
                      - text: Standard
                    - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e61]
                    - paragraph [ref=f5e62]: Baobab Scène
                  - generic [ref=f5e63]:
                    - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=f5e64]': Valable
                    - generic [ref=f5e67]: Dans 39 min
                - generic [ref=f5e74]:
                  - generic [ref=f5e75]:
                    - generic [ref=f5e76]:
                      - term [ref=f5e77]: Date
                      - definition [ref=f5e78]: 13 DÉC 2026
                    - generic [ref=f5e79]:
                      - term [ref=f5e80]: Heure d’accès
                      - definition [ref=f5e81]: 17:45
                    - generic [ref=f5e82]:
                      - term [ref=f5e83]: Lieu
                      - definition [ref=f5e84]: Esplanade de la Corniche Ouest
                    - generic [ref=f5e85]:
                      - term [ref=f5e86]: Prix
                      - definition [ref=f5e87]: 5 000 F CFA
                    - generic [ref=f5e88]:
                      - term [ref=f5e89]: Frais de service
                      - definition [ref=f5e90]: 250 F CFA
                  - link "Reçu" [ref=f5e91] [cursor=pointer]:
                    - /url: /recu/8d3b6242-2f5c-4ee9-bf2c-341e6044bc5e
                  - generic [ref=f5e92]:
                    - button "Agrandir le QR code en plein écran" [ref=f5e93] [cursor=pointer]:
                      - img "QR d’entrée dynamique" [ref=f5e94]
                    - paragraph [ref=f5e97]:
                      - generic [ref=f5e98]: "Numéro du billet :"
                      - text: TCK-20261213-73D7FA0DFD
                    - paragraph [ref=f5e99]: Touchez le QR pour l’agrandir.
                    - generic [ref=f5e100]:
                      - generic [ref=f5e101]:
                        - generic [ref=f5e102]: Code renouvelé toutes les 20 s
                        - generic [ref=f5e104]:
                          - generic [aria-hidden] [ref=f5e105]: 5 s
                          - generic [ref=f5e106]: Nouveau code dans 5 secondes
                      - paragraph [ref=f5e107]: Une capture d’écran n’est pas acceptée au contrôle.
                      - paragraph [ref=f5e108]:
                        - generic [ref=f5e113]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                    - status [ref=f5e115]:
                      - generic [ref=f5e118]: Ouvrez ce billet avec du réseau avant d’arriver
                    - paragraph [ref=f5e119]:
                      - generic [ref=f5e123]: Billet authentique, émis par Event Village
              - generic [ref=f5e124]:
                - button "Transférer" [ref=f5e125] [cursor=pointer]
                - button "Partager le lien de l’événement sur WhatsApp" [ref=f5e131] [cursor=pointer]:
                  - generic [ref=f5e135]: WhatsApp
                - button "Partager ou copier le lien de l’événement" [ref=f5e136] [cursor=pointer]:
                  - generic [ref=f5e144]: Lien
                - button "Télécharger le billet en PDF" [ref=f5e145] [cursor=pointer]:
                  - generic [ref=f5e150]: PDF
                - group "Ajouter à mon agenda" [ref=f5e151]:
                  - button "Ajouter à mon agenda" [ref=f5e152] [cursor=pointer]
                  - button "Google Agenda" [ref=f5e157] [cursor=pointer]
                - button "Aide au transfert" [ref=f5e159] [cursor=pointer]
  - contentinfo [ref=f5e166]:
    - heading "Pied de page" [level=2] [ref=f5e167]
    - generic [ref=f5e168]:
      - generic [ref=f5e169]:
        - paragraph [ref=f5e170]: Event Village
        - paragraph [ref=f5e171]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e172]:
        - paragraph [ref=f5e173]: Sortir
        - list [ref=f5e174]:
          - listitem [ref=f5e175]:
            - link "Explorer les événements" [ref=f5e176] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e177]:
            - link "Aujourd’hui" [ref=f5e178] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e179]:
            - link "Ce week-end" [ref=f5e180] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e181]:
            - link "Événements gratuits" [ref=f5e182] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e183]:
        - paragraph [ref=f5e184]: Services
        - list [ref=f5e185]:
          - listitem [ref=f5e186]:
            - link "Billetterie" [ref=f5e187] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e188]:
            - link "Salles de fête" [ref=f5e189] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e190]:
            - link "Restaurants et tables" [ref=f5e191] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e192]:
        - paragraph [ref=f5e193]: Mon compte
        - list [ref=f5e194]:
          - listitem [ref=f5e195]:
            - link "Mes billets" [ref=f5e196] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e197]:
            - link "Mes commandes" [ref=f5e198] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e199]:
            - link "Notifications" [ref=f5e200] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e201]:
            - link "Mon profil" [ref=f5e202] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e203]:
        - paragraph [ref=f5e204]: Professionnels
        - list [ref=f5e205]:
          - listitem [ref=f5e206]:
            - link "Vendre mes billets" [ref=f5e207] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e208]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e209] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e210]:
        - paragraph [ref=f5e211]: Event Village
        - list [ref=f5e212]:
          - listitem [ref=f5e213]:
            - link "Aide et contact" [ref=f5e214] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e215]:
            - link "Conditions générales" [ref=f5e216] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e217]:
            - link "Confidentialité" [ref=f5e218] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e219]:
            - link "Mentions légales" [ref=f5e220] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e221]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e222]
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
      |                                                                                        ^ Error: contrôles responsive de billet-arrivee-avis (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```