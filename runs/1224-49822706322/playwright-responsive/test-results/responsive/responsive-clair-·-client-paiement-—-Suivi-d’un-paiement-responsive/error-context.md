# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> paiement — Suivi d’un paiement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de paiement (clair)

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
        - region [ref=f5e49]:
          - generic [ref=f5e51]:
            - status [ref=f5e58]:
              - generic [ref=f5e59]: En attente
              - heading "Validez le paiement" [level=1] [ref=f5e62]
              - paragraph [ref=f5e63]: Confirmez le paiement de 10 500 F CFA dans Orange Money. Cette page se met à jour automatiquement.
            - list "Étapes du paiement" [ref=f5e64]:
              - listitem [ref=f5e65]:
                - generic [ref=f5e69]:
                  - text: Demande envoyée
                  - generic [ref=f5e70]: ": terminé"
              - listitem [ref=f5e71]:
                - generic [ref=f5e75]:
                  - text: Validation Orange Money
                  - generic [ref=f5e76]: ": en cours"
              - listitem [ref=f5e77]:
                - generic [ref=f5e81]:
                  - text: Confirmation
                  - generic [ref=f5e82]: ": à venir"
            - generic [ref=f5e83]:
              - generic [ref=f5e84]:
                - generic [ref=f5e85]: Places gardées encore
                - generic [ref=f5e89]: 3 h 50 min
              - paragraph [ref=f5e92]:
                - text: Vos places sont gardées 10 minutes. Validez le paiement sur votre téléphone avant l’échéance. Échéance à
                - time [ref=f5e93]: 18:44
                - text: .
            - paragraph [ref=f5e95]:
              - generic [ref=f5e98]: Validez la demande dans Orange Money, sur le téléphone du payeur.
            - region [ref=f5e99]:
              - heading "Ce que vous allez recevoir" [level=2] [ref=f5e100]
              - generic [ref=f5e101]:
                - generic [ref=f5e105]:
                  - paragraph [ref=f5e106]: Gala des entrepreneurs du Saloum
                  - paragraph [ref=f5e107]:
                    - time [ref=f5e108]: mer. 6 janv. 2027 à 19:30
                - generic [ref=f5e112]:
                  - paragraph [ref=f5e113]: 1 billet, avec son QR code, dans Mes billets
                  - list [ref=f5e114]:
                    - listitem [ref=f5e115]: 1 × Entrée individuelle
              - generic [ref=f5e116]:
                - paragraph [ref=f5e117]: "Dès la confirmation :"
                - list [ref=f5e118]:
                  - listitem [ref=f5e119]:
                    - generic [ref=f5e122]: Un SMS de confirmation au 70*****05
                  - listitem [ref=f5e123]:
                    - generic [ref=f5e127]: Une notification dans Event Village
                  - listitem [ref=f5e128]:
                    - generic [ref=f5e131]: Une notification sur votre téléphone, si vous les avez activées
              - paragraph [ref=f5e132]: "Gardez cette page ouverte pour suivre la confirmation. Si elle se ferme, votre achat est quand même enregistré : vous recevrez un SMS au 70*****05 et vos billets apparaîtront dans Mes billets."
            - generic [ref=f5e133]:
              - generic [ref=f5e134]:
                - term [ref=f5e135]: Prix
                - definition [ref=f5e136]: 10 000 F CFA
              - generic [ref=f5e137]:
                - term [ref=f5e138]: Frais de service
                - definition [ref=f5e139]: 500 F CFA
              - generic [ref=f5e140]:
                - term [ref=f5e141]: Total
                - definition [ref=f5e142]: 10 500 F CFA
              - generic [ref=f5e143]:
                - term [ref=f5e144]: Opérateur
                - definition [ref=f5e145]: Orange Money
              - generic [ref=f5e147]:
                - term [ref=f5e148]: Référence
                - definition [ref=f5e149]:
                  - code [ref=f5e150]: c76bdba3-daed-433b-ab83-723560dff343
                  - button "Copier la référence du paiement" [ref=f5e151] [cursor=pointer]:
                    - generic [ref=f5e156]: Copier
            - button "Annuler ce paiement" [ref=f5e158] [cursor=pointer]
        - paragraph [ref=f5e160]:
          - generic [ref=f5e164]: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
  - contentinfo [ref=f5e166]:
    - heading "Pied de page" [level=2] [ref=f5e167]
    - generic [ref=f5e168]:
      - generic [ref=f5e169]:
        - paragraph [ref=f5e170]: Event Village
        - paragraph [ref=f5e171]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e172]:
        - paragraph [ref=f5e173]: Sortir
        - list [ref=f5e174]:
          - listitem [ref=f5e175]:
            - link "Explorer" [ref=f5e176] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e177]:
            - link "Ce week-end" [ref=f5e178] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e179]:
            - link "Gratuits" [ref=f5e180] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e181]:
        - paragraph [ref=f5e182]: Réserver
        - list [ref=f5e183]:
          - listitem [ref=f5e184]:
            - link "Salles de fête" [ref=f5e185] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e186]:
            - link "Restaurants et tables" [ref=f5e187] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e188]:
        - paragraph [ref=f5e189]: Professionnels
        - list [ref=f5e190]:
          - listitem [ref=f5e191]:
            - link "Vendre mes billets" [ref=f5e192] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e193]:
            - link "Proposer ma salle" [ref=f5e194] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e195]:
        - paragraph [ref=f5e196]: Aide
        - list [ref=f5e197]:
          - listitem [ref=f5e198]:
            - link "Aide et contact" [ref=f5e199] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e201]:
            - link "Conditions" [ref=f5e202] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e203]:
            - link "Confidentialité" [ref=f5e204] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e205]:
            - link "Mentions légales" [ref=f5e206] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e207]:
      - generic [ref=f5e208]: © Event Village 2026
  - alert [ref=f5e209]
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
      |                                                                                        ^ Error: contrôles responsive de paiement (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```