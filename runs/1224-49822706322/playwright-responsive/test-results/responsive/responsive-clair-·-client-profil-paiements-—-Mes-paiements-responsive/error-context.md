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

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=f5e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e41]: "13"
          - button "Mon compte" [ref=f5e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e44]: FM
    - main [ref=f5e46]:
      - generic [ref=f5e48]:
        - generic [ref=f5e49]:
          - link "Mon profil" [ref=f5e51] [cursor=pointer]:
            - /url: /profile
          - heading "Mes paiements" [level=1] [ref=f5e58]
        - generic [ref=f5e59]:
          - generic [ref=f5e60]:
            - paragraph [ref=f5e62]: Total payé
            - paragraph [ref=f5e67]: 56 175 F CFA
          - generic [ref=f5e68]:
            - paragraph [ref=f5e70]: Total remboursé
            - paragraph [ref=f5e75]: 15 750 F CFA
        - list "Liste de vos paiements" [ref=f5e76]:
          - listitem [ref=f5e77]:
            - link "Festival Jazz sur le Fleuve mer. 16 déc. 2026 à 14:44 Orange Money 7 875 F CFA Échoué" [ref=f5e78] [cursor=pointer]:
              - /url: /paiement/fe05b5ae-d9a1-460d-8334-891b1769359f
              - generic [ref=f5e79]:
                - generic [ref=f5e80]: Festival Jazz sur le Fleuve
                - time [ref=f5e82]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e83]: Orange Money
              - generic [ref=f5e84]:
                - generic [ref=f5e85]: 7 875 F CFA
                - generic [ref=f5e86]: Échoué
          - listitem [ref=f5e90]:
            - link "Gala des entrepreneurs du Saloum mer. 16 déc. 2026 à 14:44 Orange Money 10 500 F CFA En attente" [ref=f5e91] [cursor=pointer]:
              - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
              - generic [ref=f5e92]:
                - generic [ref=f5e93]: Gala des entrepreneurs du Saloum
                - time [ref=f5e95]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e96]: Orange Money
              - generic [ref=f5e97]:
                - generic [ref=f5e98]: 10 500 F CFA
                - generic [ref=f5e99]: En attente
          - listitem [ref=f5e103]:
            - link "Concert des Lumières de Gorée mer. 16 déc. 2026 à 11:45 Orange Money 6 300 F CFA Confirmé" [ref=f5e104] [cursor=pointer]:
              - /url: /paiement/82f01e27-9034-41d7-ad49-8a7f9605d628
              - generic [ref=f5e105]:
                - generic [ref=f5e106]: Concert des Lumières de Gorée
                - time [ref=f5e108]: mer. 16 déc. 2026 à 11:45
                - generic [ref=f5e109]: Orange Money
              - generic [ref=f5e110]:
                - generic [ref=f5e111]: 6 300 F CFA
                - generic [ref=f5e112]: Confirmé
            - link "Reçu" [ref=f5e116] [cursor=pointer]:
              - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
          - listitem [ref=f5e119]:
            - link "Croisière musicale vers Gorée mar. 15 déc. 2026 à 12:39 Wave 15 750 F CFA Remboursé" [ref=f5e120] [cursor=pointer]:
              - /url: /paiement/ad2695ab-3365-48b0-b487-c95ee442cdc6
              - generic [ref=f5e121]:
                - generic [ref=f5e122]: Croisière musicale vers Gorée
                - time [ref=f5e124]: mar. 15 déc. 2026 à 12:39
                - generic [ref=f5e125]: Wave
              - generic [ref=f5e126]:
                - generic [ref=f5e127]: 15 750 F CFA
                - generic [ref=f5e128]: Remboursé
            - link "Reçu" [ref=f5e132] [cursor=pointer]:
              - /url: /recu/ad2695ab-3365-48b0-b487-c95ee442cdc6
          - listitem [ref=f5e135]:
            - link "Festival Jazz sur le Fleuve mar. 15 déc. 2026 à 12:05 Wave 7 875 F CFA Confirmé" [ref=f5e136] [cursor=pointer]:
              - /url: /paiement/f96cd2a9-6b10-46e6-bc64-823735a443b5
              - generic [ref=f5e137]:
                - generic [ref=f5e138]: Festival Jazz sur le Fleuve
                - time [ref=f5e140]: mar. 15 déc. 2026 à 12:05
                - generic [ref=f5e141]: Wave
              - generic [ref=f5e142]:
                - generic [ref=f5e143]: 7 875 F CFA
                - generic [ref=f5e144]: Confirmé
            - link "Reçu" [ref=f5e148] [cursor=pointer]:
              - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
          - listitem [ref=f5e151]:
            - link "Nuit du Sabar — édition d’automne ven. 11 déc. 2026 à 07:05 Orange Money 10 500 F CFA Confirmé" [ref=f5e152] [cursor=pointer]:
              - /url: /paiement/e11641bd-1eca-48de-8ffc-100bbd1874e8
              - generic [ref=f5e153]:
                - generic [ref=f5e154]: Nuit du Sabar — édition d’automne
                - time [ref=f5e156]: ven. 11 déc. 2026 à 07:05
                - generic [ref=f5e157]: Orange Money
              - generic [ref=f5e158]:
                - generic [ref=f5e159]: 10 500 F CFA
                - generic [ref=f5e160]: Confirmé
            - link "Reçu" [ref=f5e164] [cursor=pointer]:
              - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
          - listitem [ref=f5e167]:
            - link "Brunch électro des Almadies mer. 9 déc. 2026 à 05:35 Wave 15 750 F CFA Confirmé" [ref=f5e168] [cursor=pointer]:
              - /url: /paiement/a496e3ae-a10d-42fa-8368-b72805b006fc
              - generic [ref=f5e169]:
                - generic [ref=f5e170]: Brunch électro des Almadies
                - time [ref=f5e172]: mer. 9 déc. 2026 à 05:35
                - generic [ref=f5e173]: Wave
              - generic [ref=f5e174]:
                - generic [ref=f5e175]: 15 750 F CFA
                - generic [ref=f5e176]: Confirmé
            - link "Reçu" [ref=f5e180] [cursor=pointer]:
              - /url: /recu/a496e3ae-a10d-42fa-8368-b72805b006fc
  - contentinfo [ref=f5e184]:
    - heading "Pied de page" [level=2] [ref=f5e185]
    - generic [ref=f5e186]:
      - generic [ref=f5e187]:
        - paragraph [ref=f5e188]: Event Village
        - paragraph [ref=f5e189]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e190]:
        - paragraph [ref=f5e191]: Sortir
        - list [ref=f5e192]:
          - listitem [ref=f5e193]:
            - link "Explorer" [ref=f5e194] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e195]:
            - link "Ce week-end" [ref=f5e196] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e197]:
            - link "Gratuits" [ref=f5e198] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e199]:
        - paragraph [ref=f5e200]: Réserver
        - list [ref=f5e201]:
          - listitem [ref=f5e202]:
            - link "Salles de fête" [ref=f5e203] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e204]:
            - link "Restaurants et tables" [ref=f5e205] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e206]:
        - paragraph [ref=f5e207]: Professionnels
        - list [ref=f5e208]:
          - listitem [ref=f5e209]:
            - link "Vendre mes billets" [ref=f5e210] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e211]:
            - link "Proposer ma salle" [ref=f5e212] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e213]:
        - paragraph [ref=f5e214]: Aide
        - list [ref=f5e215]:
          - listitem [ref=f5e216]:
            - link "Aide et contact" [ref=f5e217] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e219]:
            - link "Conditions" [ref=f5e220] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e221]:
            - link "Confidentialité" [ref=f5e222] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e223]:
            - link "Mentions légales" [ref=f5e224] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e225]:
      - generic [ref=f5e226]: © Event Village 2026
  - alert [ref=f5e227]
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
      |                                                                                        ^ Error: contrôles responsive de profil-paiements (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```