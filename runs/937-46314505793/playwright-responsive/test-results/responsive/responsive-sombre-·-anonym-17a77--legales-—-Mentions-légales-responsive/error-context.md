# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> mentions-legales — Mentions légales
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de mentions-legales (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1440 px : 8 cible(s) < 44 px : a « L'essentiel en 6 points » 226×31 ; a « L'éditeur » 226×31 ; a « L'hébergeur » 226×31 ; a « Les paiements » 226×31 ; a « Les données personnelles » 226×31 ; a « Les contenus » 226×31 ; a « Les cartes » 226×31 ; a « Les conditions » 226×31",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - navigation "Rubriques" [ref=f2e13]:
          - link "Accueil" [ref=f2e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f2e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f2e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f2e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e24]:
        - button "Notifications" [ref=f2e26] [cursor=pointer]
        - button "Mon compte" [ref=f2e31] [cursor=pointer]
    - main [ref=f2e39]:
      - generic [ref=f2e41]:
        - generic [ref=f2e42]:
          - paragraph [ref=f2e43]: Event Village
          - heading "Mentions légales" [level=1] [ref=f2e44]
          - paragraph [ref=f2e45]: Version 1.0 du 29/11/2026 — version en vigueur.
          - generic [ref=f2e46]:
            - link "Toutes les versions" [ref=f2e47] [cursor=pointer]:
              - /url: /mentions-legales/versions
            - link "Télécharger" [ref=f2e52] [cursor=pointer]:
              - /url: /api/legal/mentions-legales/1.0
        - generic [ref=f2e56]:
          - complementary "Sommaire" [ref=f2e57]:
            - generic [ref=f2e58]:
              - paragraph [ref=f2e59]: Sommaire
              - list [ref=f2e63]:
                - listitem [ref=f2e64]:
                  - link "L'essentiel en 6 points" [ref=f2e65] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f2e66]:
                  - link "L'éditeur" [ref=f2e67] [cursor=pointer]:
                    - /url: "#lediteur"
                - listitem [ref=f2e68]:
                  - link "L'hébergeur" [ref=f2e69] [cursor=pointer]:
                    - /url: "#lhebergeur"
                - listitem [ref=f2e70]:
                  - link "Les paiements" [ref=f2e71] [cursor=pointer]:
                    - /url: "#les-paiements"
                - listitem [ref=f2e72]:
                  - link "Les données personnelles" [ref=f2e73] [cursor=pointer]:
                    - /url: "#les-donnees-personnelles"
                - listitem [ref=f2e74]:
                  - link "Les contenus" [ref=f2e75] [cursor=pointer]:
                    - /url: "#les-contenus"
                - listitem [ref=f2e76]:
                  - link "Les cartes" [ref=f2e77] [cursor=pointer]:
                    - /url: "#les-cartes"
                - listitem [ref=f2e78]:
                  - link "Les conditions" [ref=f2e79] [cursor=pointer]:
                    - /url: "#les-conditions"
          - generic [ref=f2e80]:
            - generic [ref=f2e82]:
              - generic [ref=f2e83]:
                - generic [ref=f2e84]:
                  - generic [ref=f2e85]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f2e86]
                - button "Imprimer" [ref=f2e87] [cursor=pointer]
              - paragraph [ref=f2e93]
            - article [ref=f2e94]:
              - generic [ref=f2e95]:
                - generic [ref=f2e96]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f2e97]
                  - list [ref=f2e98]:
                    - listitem [ref=f2e99]: Event Village est édité par [à compléter], société de droit sénégalais.
                    - listitem [ref=f2e100]: Son siège est à [à compléter].
                    - listitem [ref=f2e101]: Elle est inscrite au RCCM sous le numéro [à compléter], NINEA [à compléter].
                    - listitem [ref=f2e102]: L'application est hébergée par [à compléter].
                    - listitem [ref=f2e103]: Les paiements passent par SamirPay, établissement agréé par la BCEAO, avec Wave et Orange Money.
                    - listitem [ref=f2e104]: "Pour nous joindre : [à compléter], [à compléter]."
                - generic [ref=f2e105]:
                  - heading "L'éditeur" [level=3] [ref=f2e106]
                  - list [ref=f2e107]:
                    - listitem [ref=f2e108]:
                      - strong [ref=f2e109]: Nom
                      - text: ": [à compléter]"
                    - listitem [ref=f2e110]:
                      - strong [ref=f2e111]: Forme
                      - text: ": [à compléter]"
                    - listitem [ref=f2e112]:
                      - strong [ref=f2e113]: Capital
                      - text: ": [à compléter] F CFA"
                    - listitem [ref=f2e114]:
                      - strong [ref=f2e115]: Siège
                      - text: ": [à compléter]"
                    - listitem [ref=f2e116]:
                      - strong [ref=f2e117]: RCCM
                      - text: ": [à compléter], greffe de [à compléter]"
                    - listitem [ref=f2e118]:
                      - strong [ref=f2e119]: NINEA
                      - text: ": [à compléter]"
                    - listitem [ref=f2e120]:
                      - strong [ref=f2e121]: Téléphone
                      - text: ": [à compléter]"
                    - listitem [ref=f2e122]:
                      - strong [ref=f2e123]: Email
                      - text: ": [à compléter]"
                    - listitem [ref=f2e124]:
                      - strong [ref=f2e125]: Représentant légal
                      - text: ": [à compléter]"
                    - listitem [ref=f2e126]:
                      - strong [ref=f2e127]: Directeur de la publication
                      - text: ": [à compléter]"
                - generic [ref=f2e128]:
                  - heading "L'hébergeur" [level=3] [ref=f2e129]
                  - list [ref=f2e130]:
                    - listitem [ref=f2e131]:
                      - strong [ref=f2e132]: Application
                      - text: ": [à compléter], [à compléter], [à compléter] ([à compléter])"
                    - listitem [ref=f2e133]:
                      - strong [ref=f2e134]: Base de données et fichiers
                      - text: ": Supabase, données stockées dans l'Union européenne ([à compléter])"
                - generic [ref=f2e135]:
                  - heading "Les paiements" [level=3] [ref=f2e136]
                  - paragraph [ref=f2e137]:
                    - text: Les paiements sont encaissés par
                    - strong [ref=f2e138]: SamirPay
                    - text: ", établissement de paiement agréé par la BCEAO. Moyens acceptés : Wave et Orange Money."
                - generic [ref=f2e139]:
                  - heading "Les données personnelles" [level=3] [ref=f2e140]
                  - list [ref=f2e141]:
                    - listitem [ref=f2e142]: Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP).
                    - listitem [ref=f2e143]:
                      - text: Pour tout savoir, lisez notre
                      - strong [ref=f2e144]: Politique de confidentialité
                      - text: .
                    - listitem [ref=f2e145]: "Pour exercer vos droits : donnees@eventvillage.sn."
                - generic [ref=f2e146]:
                  - heading "Les contenus" [level=3] [ref=f2e147]
                  - list [ref=f2e148]:
                    - listitem [ref=f2e149]: Les textes, logos, marques et images d'Event Village appartiennent à [à compléter]. Toute copie sans accord est interdite.
                    - listitem [ref=f2e150]: Les fiches des événements, des salles et des restaurants, avec leurs textes et leurs images, sont publiées par les partenaires, sous leur responsabilité.
                    - listitem [ref=f2e151]:
                      - strong [ref=f2e152]: Signaler un contenu illégal
                      - text: ": utilisez le lien « Signaler » de la page, ou écrivez à [à compléter] en indiquant la page. Nous le retirons rapidement s'il est manifestement illégal."
                - generic [ref=f2e153]:
                  - heading "Les cartes" [level=3] [ref=f2e154]
                  - paragraph [ref=f2e155]: "Fonds de carte : © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap. Recherche d'adresse : OpenStreetMap (Nominatim)."
                - generic [ref=f2e156]:
                  - heading "Les conditions" [level=3] [ref=f2e157]
                  - paragraph [ref=f2e158]:
                    - text: L'utilisation d'Event Village est soumise aux
                    - strong [ref=f2e159]: Conditions générales d'utilisation et de vente
                    - text: .
            - paragraph [ref=f2e160]: Version 1.0 du 29/11/2026.
      - generic [ref=f2e161]:
        - heading "Pied de page" [level=2] [ref=f2e162]
        - generic [ref=f2e163]:
          - navigation "Sortir" [ref=f2e164]:
            - paragraph [ref=f2e165]: Sortir
            - list [ref=f2e166]:
              - listitem [ref=f2e167]:
                - link "Explorer les événements" [ref=f2e168] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e169]:
                - link "Aujourd’hui" [ref=f2e170] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=f2e171]:
                - link "Ce week-end" [ref=f2e172] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=f2e173]:
                - link "Événements gratuits" [ref=f2e174] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=f2e175]:
            - paragraph [ref=f2e176]: Services
            - list [ref=f2e177]:
              - listitem [ref=f2e178]:
                - link "Billetterie" [ref=f2e179] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e180]:
                - link "Salles de fête" [ref=f2e181] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=f2e182]:
                - link "Restaurants et tables" [ref=f2e183] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=f2e184]:
            - paragraph [ref=f2e185]: Mon compte
            - list [ref=f2e186]:
              - listitem [ref=f2e187]:
                - link "Mes billets" [ref=f2e188] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=f2e189]:
                - link "Mes commandes" [ref=f2e190] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=f2e191]:
                - link "Notifications" [ref=f2e192] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=f2e193]:
                - link "Mon profil" [ref=f2e194] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=f2e195]:
            - paragraph [ref=f2e196]: Event Village
            - list [ref=f2e197]:
              - listitem [ref=f2e198]:
                - link "Aide et contact" [ref=f2e199] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f2e200]:
                - link "Conditions générales" [ref=f2e201] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f2e202]:
                - link "Confidentialité" [ref=f2e203] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f2e204]:
                - link "Mentions légales" [ref=f2e205] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f2e206]:
                - link "Vendre mes billets" [ref=f2e207] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f2e208]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f2e209]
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
      |                                                                                        ^ Error: contrôles responsive de mentions-legales (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```