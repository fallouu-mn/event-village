# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> profil-paiements — Mes paiements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil-paiements (clair)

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
          - link "Mon profil" [ref=f5e42] [cursor=pointer]:
            - /url: /profile
          - heading "Mes paiements" [level=1] [ref=f5e49]
        - generic [ref=f5e50]:
          - generic [ref=f5e51]:
            - paragraph [ref=f5e53]: Total payé
            - paragraph [ref=f5e58]: 56 175 F CFA
          - generic [ref=f5e59]:
            - paragraph [ref=f5e61]: Total remboursé
            - paragraph [ref=f5e66]: 15 750 F CFA
        - list "Liste de vos paiements" [ref=f5e67]:
          - listitem [ref=f5e68]:
            - link "Festival Jazz sur le Fleuve dim. 13 déc. 2026 à 16:55 Orange Money 7 875 F CFA Échoué" [ref=f5e69] [cursor=pointer]:
              - /url: /paiement/a63d2cd6-5388-44d2-a922-d21dec6c1bf6
              - generic [ref=f5e70]:
                - generic [ref=f5e71]: Festival Jazz sur le Fleuve
                - time [ref=f5e73]: dim. 13 déc. 2026 à 16:55
                - generic [ref=f5e74]: Orange Money
              - generic [ref=f5e75]:
                - generic [ref=f5e76]: 7 875 F CFA
                - generic [ref=f5e77]: Échoué
          - listitem [ref=f5e81]:
            - link "Gala des entrepreneurs du Saloum dim. 13 déc. 2026 à 16:55 Orange Money 10 500 F CFA En attente" [ref=f5e82] [cursor=pointer]:
              - /url: /paiement/24bf99ff-9b44-4ed0-a99b-5c818b54b7cc
              - generic [ref=f5e83]:
                - generic [ref=f5e84]: Gala des entrepreneurs du Saloum
                - time [ref=f5e86]: dim. 13 déc. 2026 à 16:55
                - generic [ref=f5e87]: Orange Money
              - generic [ref=f5e88]:
                - generic [ref=f5e89]: 10 500 F CFA
                - generic [ref=f5e90]: En attente
          - listitem [ref=f5e94]:
            - link "Concert des Lumières de Gorée dim. 13 déc. 2026 à 13:57 Orange Money 6 300 F CFA Confirmé" [ref=f5e95] [cursor=pointer]:
              - /url: /paiement/6eb12484-88c4-4554-ad4b-ecb8c6a4209f
              - generic [ref=f5e96]:
                - generic [ref=f5e97]: Concert des Lumières de Gorée
                - time [ref=f5e99]: dim. 13 déc. 2026 à 13:57
                - generic [ref=f5e100]: Orange Money
              - generic [ref=f5e101]:
                - generic [ref=f5e102]: 6 300 F CFA
                - generic [ref=f5e103]: Confirmé
            - link "Reçu" [ref=f5e107] [cursor=pointer]:
              - /url: /recu/6eb12484-88c4-4554-ad4b-ecb8c6a4209f
          - listitem [ref=f5e110]:
            - link "Croisière musicale vers Gorée sam. 12 déc. 2026 à 14:51 Wave 15 750 F CFA Remboursé" [ref=f5e111] [cursor=pointer]:
              - /url: /paiement/4a18531e-ef77-44d6-9ac5-c5fb926eb55f
              - generic [ref=f5e112]:
                - generic [ref=f5e113]: Croisière musicale vers Gorée
                - time [ref=f5e115]: sam. 12 déc. 2026 à 14:51
                - generic [ref=f5e116]: Wave
              - generic [ref=f5e117]:
                - generic [ref=f5e118]: 15 750 F CFA
                - generic [ref=f5e119]: Remboursé
            - link "Reçu" [ref=f5e123] [cursor=pointer]:
              - /url: /recu/4a18531e-ef77-44d6-9ac5-c5fb926eb55f
          - listitem [ref=f5e126]:
            - link "Festival Jazz sur le Fleuve sam. 12 déc. 2026 à 14:17 Wave 7 875 F CFA Confirmé" [ref=f5e127] [cursor=pointer]:
              - /url: /paiement/92a8f5c8-4b32-4b65-b62a-1a1066f10a38
              - generic [ref=f5e128]:
                - generic [ref=f5e129]: Festival Jazz sur le Fleuve
                - time [ref=f5e131]: sam. 12 déc. 2026 à 14:17
                - generic [ref=f5e132]: Wave
              - generic [ref=f5e133]:
                - generic [ref=f5e134]: 7 875 F CFA
                - generic [ref=f5e135]: Confirmé
            - link "Reçu" [ref=f5e139] [cursor=pointer]:
              - /url: /recu/92a8f5c8-4b32-4b65-b62a-1a1066f10a38
          - listitem [ref=f5e142]:
            - link "Nuit du Sabar — édition d’automne mar. 8 déc. 2026 à 09:17 Orange Money 10 500 F CFA Confirmé" [ref=f5e143] [cursor=pointer]:
              - /url: /paiement/8d3b6242-2f5c-4ee9-bf2c-341e6044bc5e
              - generic [ref=f5e144]:
                - generic [ref=f5e145]: Nuit du Sabar — édition d’automne
                - time [ref=f5e147]: mar. 8 déc. 2026 à 09:17
                - generic [ref=f5e148]: Orange Money
              - generic [ref=f5e149]:
                - generic [ref=f5e150]: 10 500 F CFA
                - generic [ref=f5e151]: Confirmé
            - link "Reçu" [ref=f5e155] [cursor=pointer]:
              - /url: /recu/8d3b6242-2f5c-4ee9-bf2c-341e6044bc5e
          - listitem [ref=f5e158]:
            - link "Brunch électro des Almadies dim. 6 déc. 2026 à 05:35 Wave 15 750 F CFA Confirmé" [ref=f5e159] [cursor=pointer]:
              - /url: /paiement/f58ec274-0ae4-43e7-8ac4-2201322bd5e4
              - generic [ref=f5e160]:
                - generic [ref=f5e161]: Brunch électro des Almadies
                - time [ref=f5e163]: dim. 6 déc. 2026 à 05:35
                - generic [ref=f5e164]: Wave
              - generic [ref=f5e165]:
                - generic [ref=f5e166]: 15 750 F CFA
                - generic [ref=f5e167]: Confirmé
            - link "Reçu" [ref=f5e171] [cursor=pointer]:
              - /url: /recu/f58ec274-0ae4-43e7-8ac4-2201322bd5e4
  - contentinfo [ref=f5e175]:
    - heading "Pied de page" [level=2] [ref=f5e176]
    - generic [ref=f5e177]:
      - generic [ref=f5e178]:
        - paragraph [ref=f5e179]: Event Village
        - paragraph [ref=f5e180]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e181]:
        - paragraph [ref=f5e182]: Sortir
        - list [ref=f5e183]:
          - listitem [ref=f5e184]:
            - link "Explorer les événements" [ref=f5e185] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e186]:
            - link "Aujourd’hui" [ref=f5e187] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e188]:
            - link "Ce week-end" [ref=f5e189] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e190]:
            - link "Événements gratuits" [ref=f5e191] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e192]:
        - paragraph [ref=f5e193]: Services
        - list [ref=f5e194]:
          - listitem [ref=f5e195]:
            - link "Billetterie" [ref=f5e196] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e197]:
            - link "Salles de fête" [ref=f5e198] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e199]:
            - link "Restaurants et tables" [ref=f5e200] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e201]:
        - paragraph [ref=f5e202]: Mon compte
        - list [ref=f5e203]:
          - listitem [ref=f5e204]:
            - link "Mes billets" [ref=f5e205] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e206]:
            - link "Mes commandes" [ref=f5e207] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e208]:
            - link "Notifications" [ref=f5e209] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e210]:
            - link "Mon profil" [ref=f5e211] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e212]:
        - paragraph [ref=f5e213]: Professionnels
        - list [ref=f5e214]:
          - listitem [ref=f5e215]:
            - link "Vendre mes billets" [ref=f5e216] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e217]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e218] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e219]:
        - paragraph [ref=f5e220]: Event Village
        - list [ref=f5e221]:
          - listitem [ref=f5e222]:
            - link "Aide et contact" [ref=f5e223] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e224]:
            - link "Conditions générales" [ref=f5e225] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e226]:
            - link "Confidentialité" [ref=f5e227] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e228]:
            - link "Mentions légales" [ref=f5e229] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e230]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e231]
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
      |                                                                                        ^ Error: contrôles responsive de profil-paiements (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```