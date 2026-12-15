# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> accueil — Accueil
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de accueil (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : défilement horizontal (largeur du document 487 px, fenêtre 320 px)",
+   "320 px : texte hors de l’écran : button.inline-flex.min-h-11 « Réserver une table » de 345 à 471 px (fenêtre 320 px)",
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
        - 'button "Ville : Sénégal" [ref=f5e11] [cursor=pointer]':
          - generic [ref=f5e12]:
            - text: "Ville :"
            - generic [ref=f5e13]: Sénégal
          - generic [aria-hidden] [ref=f5e17]: Sénégal
        - 'button "Ville : Sénégal" [ref=f5e21] [cursor=pointer]':
          - generic [ref=f5e22]:
            - text: "Ville :"
            - generic [ref=f5e23]: Sénégal
          - generic [aria-hidden] [ref=f5e27]: Sénégal
        - navigation "Rubriques" [ref=f5e32]:
          - link "Accueil" [ref=f5e33] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e34] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e35] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e36] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e38] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e43]:
        - button "Notifications" [ref=f5e45] [cursor=pointer]
        - button "Mon compte" [ref=f5e50] [cursor=pointer]
    - main [ref=f5e58]:
      - generic [ref=f5e60]:
        - heading "Accueil" [level=1] [ref=f5e61]
        - navigation "Portes d’entrée" [ref=f5e62]:
          - list [ref=f5e63]:
            - listitem [ref=f5e64]:
              - link "Événements Concerts, festivals, soirées" [ref=f5e65] [cursor=pointer]:
                - /url: /explore
                - generic [ref=f5e66]:
                  - generic [ref=f5e67]: Événements
                  - generic [ref=f5e68]: Concerts, festivals, soirées
        - region [ref=f5e69]:
          - heading "Catégories" [level=2] [ref=f5e70]
          - list [ref=f5e71]:
            - listitem [ref=f5e72]:
              - link "Concerts & Musique 24 sorties" [ref=f5e73] [cursor=pointer]:
                - /url: /explore?categorie=CONCERT
                - generic [ref=f5e74]:
                  - generic [ref=f5e75]: Concerts & Musique
                  - generic [ref=f5e76]: 24 sorties
            - listitem [ref=f5e77]:
              - link "Festivals 3 sorties" [ref=f5e78] [cursor=pointer]:
                - /url: /explore?categorie=FESTIVAL
                - generic [ref=f5e79]:
                  - generic [ref=f5e80]: Festivals
                  - generic [ref=f5e81]: 3 sorties
            - listitem [ref=f5e82]:
              - link "Gastronomie & Tables 1 sortie" [ref=f5e83] [cursor=pointer]:
                - /url: /explore?categorie=FOOD
                - generic [ref=f5e84]:
                  - generic [ref=f5e85]: Gastronomie & Tables
                  - generic [ref=f5e86]: 1 sortie
            - listitem [ref=f5e87]:
              - link "Salles & Réceptions 2 sorties" [ref=f5e88] [cursor=pointer]:
                - /url: /explore?categorie=SALLE
                - generic [ref=f5e89]:
                  - generic [ref=f5e90]: Salles & Réceptions
                  - generic [ref=f5e91]: 2 sorties
        - link "Tout explorer" [ref=f5e93] [cursor=pointer]:
          - /url: /explore
        - region [ref=f5e98]:
          - heading "Comment ça marche" [level=2] [ref=f5e99]
          - list [ref=f5e101]:
            - listitem [ref=f5e102]:
              - paragraph [ref=f5e107]:
                - generic [ref=f5e108]: "Étape 1 :"
                - text: Choisissez votre événement et vos billets
            - listitem [ref=f5e109]:
              - paragraph [ref=f5e113]:
                - generic [ref=f5e114]: "Étape 2 :"
                - text: Payez par Wave ou Orange Money
            - listitem [ref=f5e115]:
              - paragraph [ref=f5e123]:
                - generic [ref=f5e124]: "Étape 3 :"
                - text: Présentez votre QR à l’entrée (dans Mes billets)
        - generic [ref=f5e125]:
          - region [ref=f5e126]:
            - generic [ref=f5e128]:
              - paragraph [ref=f5e129]: Organisateurs
              - heading "Vous organisez un événement ?" [level=2] [ref=f5e130]
              - paragraph [ref=f5e131]: Vendez vos billets avec Event Village.
              - list [ref=f5e132]:
                - listitem [ref=f5e133]:
                  - generic [ref=f5e137]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                - listitem [ref=f5e138]:
                  - generic [ref=f5e142]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                - listitem [ref=f5e143]:
                  - generic [ref=f5e147]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
              - link "Vendre mes billets" [ref=f5e149] [cursor=pointer]:
                - /url: /partner/register
          - region [ref=f5e154]:
            - generic [ref=f5e161]:
              - heading "Parrainez vos amis" [level=2] [ref=f5e162]
              - paragraph [ref=f5e163]:
                - text: "Partagez votre lien : vous recevez"
                - strong [ref=f5e164]: 5 %
                - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                - strong [ref=f5e165]: 12 mois
                - text: ", et"
                - strong [ref=f5e166]: 2 %
                - text: sur ceux des personnes qu’ils invitent.
            - link "Obtenir mon lien" [ref=f5e168] [cursor=pointer]:
              - /url: /wallet
  - contentinfo [ref=f5e174]:
    - heading "Pied de page" [level=2] [ref=f5e175]
    - generic [ref=f5e176]:
      - generic [ref=f5e177]:
        - paragraph [ref=f5e178]: Event Village
        - paragraph [ref=f5e179]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e180]:
        - paragraph [ref=f5e181]: Sortir
        - list [ref=f5e182]:
          - listitem [ref=f5e183]:
            - link "Explorer les événements" [ref=f5e184] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e185]:
            - link "Aujourd’hui" [ref=f5e186] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e187]:
            - link "Ce week-end" [ref=f5e188] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e189]:
            - link "Événements gratuits" [ref=f5e190] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e191]:
        - paragraph [ref=f5e192]: Services
        - list [ref=f5e193]:
          - listitem [ref=f5e194]:
            - link "Billetterie" [ref=f5e195] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e196]:
            - link "Salles de fête" [ref=f5e197] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e198]:
            - link "Restaurants et tables" [ref=f5e199] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e200]:
        - paragraph [ref=f5e201]: Mon compte
        - list [ref=f5e202]:
          - listitem [ref=f5e203]:
            - link "Mes billets" [ref=f5e204] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e205]:
            - link "Mes commandes" [ref=f5e206] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e207]:
            - link "Notifications" [ref=f5e208] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e209]:
            - link "Mon profil" [ref=f5e210] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e211]:
        - paragraph [ref=f5e212]: Professionnels
        - list [ref=f5e213]:
          - listitem [ref=f5e214]:
            - link "Vendre mes billets" [ref=f5e215] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e216]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e217] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e218]:
        - paragraph [ref=f5e219]: Event Village
        - list [ref=f5e220]:
          - listitem [ref=f5e221]:
            - link "Aide et contact" [ref=f5e222] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e223]:
            - link "Conditions générales" [ref=f5e224] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e225]:
            - link "Confidentialité" [ref=f5e226] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e227]:
            - link "Mentions légales" [ref=f5e228] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e229]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e230]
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
      |                                                                                        ^ Error: contrôles responsive de accueil (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```