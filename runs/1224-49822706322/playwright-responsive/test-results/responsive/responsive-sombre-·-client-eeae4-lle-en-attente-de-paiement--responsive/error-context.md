# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> salles-reservation — Ma réservation de salle (en attente de paiement)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de salles-reservation (sombre)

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
            - link "Commandes" [ref=f2e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=f2e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e25]: "Rechercher :"
          - generic [ref=f2e26]: Artiste, lieu, salle…
        - generic [ref=f2e27]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e29] [cursor=pointer]':
            - generic [ref=f2e30]: "Mode d'affichage :"
            - generic [ref=f2e31]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=f2e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e42]: "13"
          - button "Mon compte" [ref=f2e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e45]: FM
    - main [ref=f2e47]:
      - generic [ref=f2e49]:
        - generic [ref=f2e50]:
          - link "Mes réservations" [ref=f2e52] [cursor=pointer]:
            - /url: /halls/reservations
          - generic [ref=f2e58]:
            - generic [ref=f2e59]: À payer pour garder la date
            - heading "Salle des Fromagers" [level=1] [ref=f2e62]
            - paragraph [ref=f2e63]: Le 9 janvier 2027
        - status [ref=f2e64]:
          - generic [ref=f2e69]:
            - paragraph [ref=f2e70]: Payez avant 18:44 pour garder la date
            - generic [ref=f2e71]: Sans paiement à cette heure-là, la date est libérée pour d’autres clients.
        - generic [ref=f2e72]:
          - generic [ref=f2e73]:
            - region "La salle" [ref=f2e74]:
              - heading "La salle" [level=2] [ref=f2e75]
              - generic [ref=f2e82]:
                - paragraph [ref=f2e83]: Salle des Fromagers
                - paragraph [ref=f2e84]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
                - link "Voir la fiche de la salle" [ref=f2e85] [cursor=pointer]:
                  - /url: /halls/cdd93089-b649-4257-b328-1f11fb27f96a
              - paragraph [ref=f2e86]:
                - generic [ref=f2e89]:
                  - text: Le 9 janvier 2027
                  - generic [ref=f2e90]: "Location à la journée : 1 jour"
            - region "Montants" [ref=f2e91]:
              - heading "Montants" [level=2] [ref=f2e92]
              - generic [ref=f2e97]:
                - generic [ref=f2e98]:
                  - term [ref=f2e99]: Prix (1 jour)
                  - definition [ref=f2e100]: 450 000 F CFA
                - generic [ref=f2e101]:
                  - term [ref=f2e102]: Frais de service
                  - definition [ref=f2e103]: 22 500 F CFA
                - generic [ref=f2e104]:
                  - term [ref=f2e105]: Total
                  - definition [ref=f2e106]: 472 500 F CFA
                - generic [ref=f2e107]:
                  - term [ref=f2e108]: Déjà payé
                  - definition [ref=f2e109]: 0 F CFA
                - generic [ref=f2e110]:
                  - term [ref=f2e111]: Reste à payer
                  - definition [ref=f2e112]: 472 500 F CFA
              - paragraph [ref=f2e113]: "Acompte pour garder la date : 189 000 F CFA."
            - region "Conditions d’annulation" [ref=f2e114]:
              - heading "Conditions d’annulation" [level=2] [ref=f2e115]
              - paragraph [ref=f2e120]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - paragraph [ref=f2e121]: Réservation n° 2A3B-0A21, faite le 16 décembre 2026.
          - complementary "Actions" [ref=f2e122]:
            - button "Payer l’acompte (189 000 F CFA)" [ref=f2e123] [cursor=pointer]
            - button "Payer la totalité (472 500 F CFA)" [ref=f2e125] [cursor=pointer]
            - paragraph [ref=f2e127]: Paiement par Wave ou Orange Money.
            - generic [ref=f2e128]:
              - paragraph [ref=f2e129]: Droit de rétractation
              - paragraph [ref=f2e130]: Jusqu’au 24/12/2026 à 14 h 44, vous pouvez annuler et être remboursé en entier (0 F CFA, frais compris).
              - button "Me rétracter" [ref=f2e131] [cursor=pointer]
            - button "Annuler la réservation" [ref=f2e133] [cursor=pointer]
            - link "Mes paiements et reçus" [ref=f2e135] [cursor=pointer]:
              - /url: /profile/payments
  - contentinfo [ref=f2e137]:
    - heading "Pied de page" [level=2] [ref=f2e138]
    - generic [ref=f2e139]:
      - generic [ref=f2e140]:
        - paragraph [ref=f2e141]: Event Village
        - paragraph [ref=f2e142]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e143]:
        - paragraph [ref=f2e144]: Sortir
        - list [ref=f2e145]:
          - listitem [ref=f2e146]:
            - link "Explorer" [ref=f2e147] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e148]:
            - link "Ce week-end" [ref=f2e149] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e150]:
            - link "Gratuits" [ref=f2e151] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e152]:
        - paragraph [ref=f2e153]: Réserver
        - list [ref=f2e154]:
          - listitem [ref=f2e155]:
            - link "Salles de fête" [ref=f2e156] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e157]:
            - link "Restaurants et tables" [ref=f2e158] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e159]:
        - paragraph [ref=f2e160]: Professionnels
        - list [ref=f2e161]:
          - listitem [ref=f2e162]:
            - link "Vendre mes billets" [ref=f2e163] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e164]:
            - link "Proposer ma salle" [ref=f2e165] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e166]:
        - paragraph [ref=f2e167]: Aide
        - list [ref=f2e168]:
          - listitem [ref=f2e169]:
            - link "Aide et contact" [ref=f2e170] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e172]:
            - link "Conditions" [ref=f2e173] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e174]:
            - link "Confidentialité" [ref=f2e175] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e176]:
            - link "Mentions légales" [ref=f2e177] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e178]:
      - generic [ref=f2e179]: © Event Village 2026
  - alert [ref=f2e180]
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
      |                                                                                        ^ Error: contrôles responsive de salles-reservation (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```