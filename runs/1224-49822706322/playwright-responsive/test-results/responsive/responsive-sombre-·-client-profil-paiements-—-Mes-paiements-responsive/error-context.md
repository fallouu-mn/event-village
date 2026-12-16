# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> profil-paiements — Mes paiements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil-paiements (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - generic [ref=f2e6]:
          - link "Event Village, accueil" [ref=f2e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f2e9]: Event Village
          - navigation "Rubriques" [ref=f2e14]:
            - link "Accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f2e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f2e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e24]: "Rechercher :"
          - generic [ref=f2e25]: Artiste, lieu, salle…
        - generic [ref=f2e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e28] [cursor=pointer]':
            - generic [ref=f2e29]: "Mode d'affichage :"
            - generic [ref=f2e30]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=f2e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e41]: "13"
          - button "Mon compte" [ref=f2e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e44]: FM
    - main [ref=f2e46]:
      - generic [ref=f2e48]:
        - generic [ref=f2e49]:
          - link "Mon profil" [ref=f2e51] [cursor=pointer]:
            - /url: /profile
          - heading "Mes paiements" [level=1] [ref=f2e58]
        - generic [ref=f2e59]:
          - generic [ref=f2e60]:
            - paragraph [ref=f2e62]: Total payé
            - paragraph [ref=f2e67]: 56 175 F CFA
          - generic [ref=f2e68]:
            - paragraph [ref=f2e70]: Total remboursé
            - paragraph [ref=f2e75]: 15 750 F CFA
        - list "Liste de vos paiements" [ref=f2e76]:
          - listitem [ref=f2e77]:
            - link "Festival Jazz sur le Fleuve mer. 16 déc. 2026 à 14:44 Orange Money 7 875 F CFA Échoué" [ref=f2e78] [cursor=pointer]:
              - /url: /paiement/fe05b5ae-d9a1-460d-8334-891b1769359f
              - generic [ref=f2e79]:
                - generic [ref=f2e80]: Festival Jazz sur le Fleuve
                - time [ref=f2e82]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e83]: Orange Money
              - generic [ref=f2e84]:
                - generic [ref=f2e85]: 7 875 F CFA
                - generic [ref=f2e86]: Échoué
          - listitem [ref=f2e90]:
            - link "Gala des entrepreneurs du Saloum mer. 16 déc. 2026 à 14:44 Orange Money 10 500 F CFA En attente" [ref=f2e91] [cursor=pointer]:
              - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
              - generic [ref=f2e92]:
                - generic [ref=f2e93]: Gala des entrepreneurs du Saloum
                - time [ref=f2e95]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e96]: Orange Money
              - generic [ref=f2e97]:
                - generic [ref=f2e98]: 10 500 F CFA
                - generic [ref=f2e99]: En attente
          - listitem [ref=f2e103]:
            - link "Concert des Lumières de Gorée mer. 16 déc. 2026 à 11:45 Orange Money 6 300 F CFA Confirmé" [ref=f2e104] [cursor=pointer]:
              - /url: /paiement/82f01e27-9034-41d7-ad49-8a7f9605d628
              - generic [ref=f2e105]:
                - generic [ref=f2e106]: Concert des Lumières de Gorée
                - time [ref=f2e108]: mer. 16 déc. 2026 à 11:45
                - generic [ref=f2e109]: Orange Money
              - generic [ref=f2e110]:
                - generic [ref=f2e111]: 6 300 F CFA
                - generic [ref=f2e112]: Confirmé
            - link "Reçu" [ref=f2e116] [cursor=pointer]:
              - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
          - listitem [ref=f2e119]:
            - link "Croisière musicale vers Gorée mar. 15 déc. 2026 à 12:39 Wave 15 750 F CFA Remboursé" [ref=f2e120] [cursor=pointer]:
              - /url: /paiement/ad2695ab-3365-48b0-b487-c95ee442cdc6
              - generic [ref=f2e121]:
                - generic [ref=f2e122]: Croisière musicale vers Gorée
                - time [ref=f2e124]: mar. 15 déc. 2026 à 12:39
                - generic [ref=f2e125]: Wave
              - generic [ref=f2e126]:
                - generic [ref=f2e127]: 15 750 F CFA
                - generic [ref=f2e128]: Remboursé
            - link "Reçu" [ref=f2e132] [cursor=pointer]:
              - /url: /recu/ad2695ab-3365-48b0-b487-c95ee442cdc6
          - listitem [ref=f2e135]:
            - link "Festival Jazz sur le Fleuve mar. 15 déc. 2026 à 12:05 Wave 7 875 F CFA Confirmé" [ref=f2e136] [cursor=pointer]:
              - /url: /paiement/f96cd2a9-6b10-46e6-bc64-823735a443b5
              - generic [ref=f2e137]:
                - generic [ref=f2e138]: Festival Jazz sur le Fleuve
                - time [ref=f2e140]: mar. 15 déc. 2026 à 12:05
                - generic [ref=f2e141]: Wave
              - generic [ref=f2e142]:
                - generic [ref=f2e143]: 7 875 F CFA
                - generic [ref=f2e144]: Confirmé
            - link "Reçu" [ref=f2e148] [cursor=pointer]:
              - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
          - listitem [ref=f2e151]:
            - link "Nuit du Sabar — édition d’automne ven. 11 déc. 2026 à 07:05 Orange Money 10 500 F CFA Confirmé" [ref=f2e152] [cursor=pointer]:
              - /url: /paiement/e11641bd-1eca-48de-8ffc-100bbd1874e8
              - generic [ref=f2e153]:
                - generic [ref=f2e154]: Nuit du Sabar — édition d’automne
                - time [ref=f2e156]: ven. 11 déc. 2026 à 07:05
                - generic [ref=f2e157]: Orange Money
              - generic [ref=f2e158]:
                - generic [ref=f2e159]: 10 500 F CFA
                - generic [ref=f2e160]: Confirmé
            - link "Reçu" [ref=f2e164] [cursor=pointer]:
              - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
          - listitem [ref=f2e167]:
            - link "Brunch électro des Almadies mer. 9 déc. 2026 à 05:35 Wave 15 750 F CFA Confirmé" [ref=f2e168] [cursor=pointer]:
              - /url: /paiement/a496e3ae-a10d-42fa-8368-b72805b006fc
              - generic [ref=f2e169]:
                - generic [ref=f2e170]: Brunch électro des Almadies
                - time [ref=f2e172]: mer. 9 déc. 2026 à 05:35
                - generic [ref=f2e173]: Wave
              - generic [ref=f2e174]:
                - generic [ref=f2e175]: 15 750 F CFA
                - generic [ref=f2e176]: Confirmé
            - link "Reçu" [ref=f2e180] [cursor=pointer]:
              - /url: /recu/a496e3ae-a10d-42fa-8368-b72805b006fc
  - contentinfo [ref=f2e184]:
    - heading "Pied de page" [level=2] [ref=f2e185]
    - generic [ref=f2e186]:
      - generic [ref=f2e187]:
        - paragraph [ref=f2e188]: Event Village
        - paragraph [ref=f2e189]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e190]:
        - paragraph [ref=f2e191]: Sortir
        - list [ref=f2e192]:
          - listitem [ref=f2e193]:
            - link "Explorer" [ref=f2e194] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e195]:
            - link "Ce week-end" [ref=f2e196] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e197]:
            - link "Gratuits" [ref=f2e198] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e199]:
        - paragraph [ref=f2e200]: Réserver
        - list [ref=f2e201]:
          - listitem [ref=f2e202]:
            - link "Salles de fête" [ref=f2e203] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e204]:
            - link "Restaurants et tables" [ref=f2e205] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e206]:
        - paragraph [ref=f2e207]: Professionnels
        - list [ref=f2e208]:
          - listitem [ref=f2e209]:
            - link "Vendre mes billets" [ref=f2e210] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e211]:
            - link "Proposer ma salle" [ref=f2e212] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e213]:
        - paragraph [ref=f2e214]: Aide
        - list [ref=f2e215]:
          - listitem [ref=f2e216]:
            - link "Aide et contact" [ref=f2e217] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e219]:
            - link "Conditions" [ref=f2e220] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e221]:
            - link "Confidentialité" [ref=f2e222] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e223]:
            - link "Mentions légales" [ref=f2e224] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e225]:
      - generic [ref=f2e226]: © Event Village 2026
  - alert [ref=f2e227]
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
      |                                                                                        ^ Error: contrôles responsive de profil-paiements (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```