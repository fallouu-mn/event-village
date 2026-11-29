# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> recu — Reçu d’un paiement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de recu (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "360 px : 3 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « Event Village est exploité par [à compl… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « RCCM [à compléter] — NINEA [à compléter… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « Contact : [à compléter], [à compléter]. » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p)",
+   "768 px : 3 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « Event Village est exploité par [à compl… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « RCCM [à compléter] — NINEA [à compléter… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « Contact : [à compléter], [à compléter]. » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p)",
+   "1440 px : 3 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « Event Village est exploité par [à compl… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « RCCM [à compléter] — NINEA [à compléter… » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p) ; 12 px « Contact : [à compléter], [à compléter]. » (article.space-y-5.rounded-3xl > footer.space-y-0.5.border-t > p)",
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
        - button "Notifications, 13 non lues" [ref=f2e26] [cursor=pointer]:
          - generic [ref=f2e30]: "13"
        - button "Fatou Mbaye" [ref=f2e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e33]: FM
    - main [ref=f2e37]:
      - generic [ref=f2e39]:
        - generic [ref=f2e40]:
          - heading "Reçu" [level=1] [ref=f2e41]
          - generic [ref=f2e44]:
            - link "PDF" [ref=f2e45] [cursor=pointer]:
              - /url: /api/payments/b9c9c509-a940-4e01-92fe-60d5e2253558/receipt?format=pdf
            - button "Imprimer" [ref=f2e49] [cursor=pointer]
        - article [ref=f2e54]:
          - generic [ref=f2e55]:
            - paragraph [ref=f2e56]: Reçu n° REC-20261124-B9C9C509
            - paragraph [ref=f2e57]: Commande n° ORD-EV-1795989280318-5CDF4DFB
            - paragraph [ref=f2e58]: Payé le mar. 24 nov. 2026 à 14:16 — Payé
          - generic [ref=f2e59]:
            - heading "Vendu par" [level=2] [ref=f2e60]
            - paragraph [ref=f2e61]: Baobab Scène (Baobab Scène Productions)
            - paragraph [ref=f2e62]: Event Village agit au nom et pour le compte du vendeur. Les frais de service sont vendus par Event Village.
          - generic [ref=f2e63]:
            - heading "Détail" [level=2] [ref=f2e64]
            - list [ref=f2e65]:
              - listitem [ref=f2e66]: Nuit du Sabar — édition d’automne — 29/11/2026 22:45
              - listitem [ref=f2e67]:
                - generic [ref=f2e68]: 2 × Standard
                - generic [ref=f2e69]: 10 000 F CFA
          - generic [ref=f2e70]:
            - generic [ref=f2e71]:
              - term [ref=f2e72]: Part du vendeur
              - definition [ref=f2e73]: 10 000 F CFA
            - generic [ref=f2e74]:
              - term [ref=f2e75]: Frais de service Event Village (5 %)
              - definition [ref=f2e76]: 500 F CFA
            - generic [ref=f2e77]:
              - term [ref=f2e78]: Total payé
              - definition [ref=f2e79]: 10 500 F CFA
          - paragraph [ref=f2e80]: "Moyen de paiement : Orange Money, numéro se terminant par 05"
          - generic [ref=f2e81]:
            - paragraph [ref=f2e82]: Event Village est exploité par [à compléter], [à compléter].
            - paragraph [ref=f2e83]: RCCM [à compléter] — NINEA [à compléter].
            - paragraph [ref=f2e84]: "Contact : [à compléter], [à compléter]."
      - generic [ref=f2e85]:
        - heading "Pied de page" [level=2] [ref=f2e86]
        - generic [ref=f2e87]:
          - navigation "Sortir" [ref=f2e88]:
            - paragraph [ref=f2e89]: Sortir
            - list [ref=f2e90]:
              - listitem [ref=f2e91]:
                - link "Explorer les événements" [ref=f2e92] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e93]:
                - link "Aujourd’hui" [ref=f2e94] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=f2e95]:
                - link "Ce week-end" [ref=f2e96] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=f2e97]:
                - link "Événements gratuits" [ref=f2e98] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=f2e99]:
            - paragraph [ref=f2e100]: Services
            - list [ref=f2e101]:
              - listitem [ref=f2e102]:
                - link "Billetterie" [ref=f2e103] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e104]:
                - link "Salles de fête" [ref=f2e105] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=f2e106]:
                - link "Restaurants et tables" [ref=f2e107] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=f2e108]:
            - paragraph [ref=f2e109]: Mon compte
            - list [ref=f2e110]:
              - listitem [ref=f2e111]:
                - link "Mes billets" [ref=f2e112] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=f2e113]:
                - link "Mes commandes" [ref=f2e114] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=f2e115]:
                - link "Notifications" [ref=f2e116] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=f2e117]:
                - link "Mon profil" [ref=f2e118] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=f2e119]:
            - paragraph [ref=f2e120]: Event Village
            - list [ref=f2e121]:
              - listitem [ref=f2e122]:
                - link "Aide et contact" [ref=f2e123] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f2e124]:
                - link "Conditions générales" [ref=f2e125] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f2e126]:
                - link "Confidentialité" [ref=f2e127] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f2e128]:
                - link "Mentions légales" [ref=f2e129] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f2e130]:
                - link "Vendre mes billets" [ref=f2e131] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f2e132]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f2e133]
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
      |                                                                                        ^ Error: contrôles responsive de recu (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```