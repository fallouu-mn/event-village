# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> profil-notifications — Réglages des notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil-notifications (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur profil-notifications à 1440 px : exception sur /profile/notifications : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
          - link "Mon profil" [ref=f2e42] [cursor=pointer]:
            - /url: /profile
          - generic [ref=f2e48]:
            - heading "Préférences de notification" [level=1] [ref=f2e49]
            - paragraph [ref=f2e50]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
        - region [ref=f2e51]:
          - heading "Sur cet appareil" [level=2] [ref=f2e52]
          - status [ref=f2e55]:
            - generic [ref=f2e61]:
              - paragraph [ref=f2e62]: Refusées dans le navigateur
              - paragraph [ref=f2e63]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
        - region [ref=f2e64]:
          - generic [ref=f2e65]:
            - heading "Vous choisissez" [level=2] [ref=f2e66]
            - paragraph [ref=f2e67]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=f2e68]:
            - generic [ref=f2e73]:
              - paragraph [ref=f2e74]: Emails non disponibles
              - generic [ref=f2e75]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=f2e77] [cursor=pointer]:
              - /url: /profile
          - region [ref=f2e79]:
            - generic [ref=f2e86]:
              - heading "Rappels avant l’événement" [level=3] [ref=f2e87]
              - paragraph [ref=f2e88]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=f2e89]:
              - listitem [ref=f2e90]:
                - generic [ref=f2e92]:
                  - generic [ref=f2e93]: Application
                  - generic [ref=f2e95]:
                    - generic [aria-hidden] [ref=f2e96]: Activé
                    - switch "Application" [checked] [ref=f2e97] [cursor=pointer]
              - listitem [ref=f2e100]:
                - generic [ref=f2e102]:
                  - generic [ref=f2e103]: SMS
                  - generic [ref=f2e105]:
                    - generic [aria-hidden] [ref=f2e106]: Désactivé
                    - switch "SMS" [ref=f2e107] [cursor=pointer]
              - listitem [ref=f2e110]:
                - generic [ref=f2e112]:
                  - generic [ref=f2e113]:
                    - generic [ref=f2e114]: Email
                    - paragraph [ref=f2e115]: Adresse email non vérifiée
                  - generic [ref=f2e116]:
                    - generic [aria-hidden] [ref=f2e117]: Désactivé
                    - switch "Email" [disabled] [ref=f2e118]
              - listitem [ref=f2e121]:
                - generic [ref=f2e123]:
                  - generic [ref=f2e124]: Notifications du téléphone
                  - generic [ref=f2e126]:
                    - generic [aria-hidden] [ref=f2e127]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e128] [cursor=pointer]
          - region [ref=f2e131]:
            - generic [ref=f2e139]:
              - heading "Reprise d’un événement" [level=3] [ref=f2e140]
              - paragraph [ref=f2e141]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=f2e142]:
              - listitem [ref=f2e143]:
                - generic [ref=f2e145]:
                  - generic [ref=f2e146]: Application
                  - generic [ref=f2e148]:
                    - generic [aria-hidden] [ref=f2e149]: Activé
                    - switch "Application" [checked] [ref=f2e150] [cursor=pointer]
              - listitem [ref=f2e153]:
                - generic [ref=f2e155]:
                  - generic [ref=f2e156]: SMS
                  - generic [ref=f2e158]:
                    - generic [aria-hidden] [ref=f2e159]: Activé
                    - switch "SMS" [checked] [ref=f2e160] [cursor=pointer]
              - listitem [ref=f2e163]:
                - generic [ref=f2e165]:
                  - generic [ref=f2e166]:
                    - generic [ref=f2e167]: Email
                    - paragraph [ref=f2e168]: Adresse email non vérifiée
                  - generic [ref=f2e169]:
                    - generic [aria-hidden] [ref=f2e170]: Désactivé
                    - switch "Email" [disabled] [ref=f2e171]
              - listitem [ref=f2e174]:
                - generic [ref=f2e176]:
                  - generic [ref=f2e177]: Notifications du téléphone
                  - generic [ref=f2e179]:
                    - generic [aria-hidden] [ref=f2e180]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e181] [cursor=pointer]
          - region [ref=f2e184]:
            - generic [ref=f2e192]:
              - heading "Après l’événement" [level=3] [ref=f2e193]
              - paragraph [ref=f2e194]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=f2e195]:
              - listitem [ref=f2e196]:
                - generic [ref=f2e198]:
                  - generic [ref=f2e199]: Application
                  - generic [ref=f2e201]:
                    - generic [aria-hidden] [ref=f2e202]: Activé
                    - switch "Application" [checked] [ref=f2e203] [cursor=pointer]
              - listitem [ref=f2e206]:
                - generic [ref=f2e208]:
                  - generic [ref=f2e209]: SMS
                  - generic [ref=f2e211]:
                    - generic [aria-hidden] [ref=f2e212]: Activé
                    - switch "SMS" [checked] [ref=f2e213] [cursor=pointer]
              - listitem [ref=f2e216]:
                - generic [ref=f2e218]:
                  - generic [ref=f2e219]:
                    - generic [ref=f2e220]: Email
                    - paragraph [ref=f2e221]: Adresse email non vérifiée
                  - generic [ref=f2e222]:
                    - generic [aria-hidden] [ref=f2e223]: Désactivé
                    - switch "Email" [disabled] [ref=f2e224]
              - listitem [ref=f2e227]:
                - generic [ref=f2e229]:
                  - generic [ref=f2e230]: Notifications du téléphone
                  - generic [ref=f2e232]:
                    - generic [aria-hidden] [ref=f2e233]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e234] [cursor=pointer]
        - region [ref=f2e237]:
          - generic [ref=f2e243]:
            - heading "Toujours envoyées" [level=2] [ref=f2e244]
            - paragraph [ref=f2e245]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=f2e246]:
            - listitem [ref=f2e247]: Codes de connexion
            - listitem [ref=f2e251]: Confirmations d’achat et reçus
            - listitem [ref=f2e255]: Billets transférés
            - listitem [ref=f2e259]: Annulations
            - listitem [ref=f2e263]: Remboursements
            - listitem [ref=f2e267]: Sécurité du compte
            - listitem [ref=f2e271]: Changements de date ou de lieu
            - listitem [ref=f2e275]: Suspension d’un événement
    - contentinfo [ref=f2e280]:
      - heading "Pied de page" [level=2] [ref=f2e281]
      - generic [ref=f2e282]:
        - navigation "Sortir" [ref=f2e283]:
          - paragraph [ref=f2e284]: Sortir
          - list [ref=f2e285]:
            - listitem [ref=f2e286]:
              - link "Explorer les événements" [ref=f2e287] [cursor=pointer]:
                - /url: /explore
            - listitem [ref=f2e288]:
              - link "Aujourd’hui" [ref=f2e289] [cursor=pointer]:
                - /url: /explore?quand=aujourdhui
            - listitem [ref=f2e290]:
              - link "Ce week-end" [ref=f2e291] [cursor=pointer]:
                - /url: /explore?quand=weekend
            - listitem [ref=f2e292]:
              - link "Événements gratuits" [ref=f2e293] [cursor=pointer]:
                - /url: /explore?gratuit=1
        - navigation "Services" [ref=f2e294]:
          - paragraph [ref=f2e295]: Services
          - list [ref=f2e296]:
            - listitem [ref=f2e297]:
              - link "Billetterie" [ref=f2e298] [cursor=pointer]:
                - /url: /explore
            - listitem [ref=f2e299]:
              - link "Salles de fête" [ref=f2e300] [cursor=pointer]:
                - /url: /halls
            - listitem [ref=f2e301]:
              - link "Restaurants et tables" [ref=f2e302] [cursor=pointer]:
                - /url: /tables
        - navigation "Mon compte" [ref=f2e303]:
          - paragraph [ref=f2e304]: Mon compte
          - list [ref=f2e305]:
            - listitem [ref=f2e306]:
              - link "Mes billets" [ref=f2e307] [cursor=pointer]:
                - /url: /tickets
            - listitem [ref=f2e308]:
              - link "Mes commandes" [ref=f2e309] [cursor=pointer]:
                - /url: /orders
            - listitem [ref=f2e310]:
              - link "Notifications" [ref=f2e311] [cursor=pointer]:
                - /url: /notifications
            - listitem [ref=f2e312]:
              - link "Mon profil" [ref=f2e313] [cursor=pointer]:
                - /url: /profile
        - navigation "Event Village" [ref=f2e314]:
          - paragraph [ref=f2e315]: Event Village
          - list [ref=f2e316]:
            - listitem [ref=f2e317]:
              - link "Aide et contact" [ref=f2e318] [cursor=pointer]:
                - /url: /aide
            - listitem [ref=f2e319]:
              - link "Conditions générales" [ref=f2e320] [cursor=pointer]:
                - /url: /conditions
            - listitem [ref=f2e321]:
              - link "Confidentialité" [ref=f2e322] [cursor=pointer]:
                - /url: /confidentialite
            - listitem [ref=f2e323]:
              - link "Mentions légales" [ref=f2e324] [cursor=pointer]:
                - /url: /mentions-legales
            - listitem [ref=f2e325]:
              - link "Vendre mes billets" [ref=f2e326] [cursor=pointer]:
                - /url: /partner/register
      - paragraph [ref=f2e327]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f2e328]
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
      |                                                                                        ^ Error: contrôles responsive de profil-notifications (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```