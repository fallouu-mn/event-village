# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-notification — Détail d’une notification
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-notification (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f2e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Finances
          - generic [ref=f2e85]:
            - link "Finance" [ref=f2e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f2e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f2e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f2e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f2e104]:
          - paragraph [ref=f2e105]: Engagement
          - generic [ref=f2e106]:
            - link "Parrainage" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f2e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e129]:
          - paragraph [ref=f2e130]: Système
          - generic [ref=f2e131]:
            - link "Réglages" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f2e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f2e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f2e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e173]: ES
          - generic [ref=f2e174]:
            - generic [ref=f2e175]: Elhadji SuperAdmin
            - generic [ref=f2e176]: Super-administrateur
        - generic [ref=f2e177]:
          - button "Se déconnecter" [ref=f2e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e183] [cursor=pointer]':
            - generic [ref=f2e184]: "Mode d'affichage :"
            - generic [ref=f2e185]: passer en mode clair
    - generic [ref=f2e191]:
      - banner [ref=f2e192]:
        - generic [ref=f2e193]:
          - link "Rechercher un événement…" [ref=f2e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e200]:
            - button "Notifications, 65 non lues" [ref=f2e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f2e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e209]: ES
      - main [ref=f2e211]:
        - generic [ref=f2e213]:
          - generic [ref=f2e214]:
            - link "Toutes les notifications" [ref=f2e216] [cursor=pointer]:
              - /url: /admin/notifications
            - generic [ref=f2e221]:
              - generic [ref=f2e222]:
                - generic [ref=f2e223]: En échec
                - heading "Confirmation d’achat" [level=1] [ref=f2e227]
                - paragraph [ref=f2e228]: SMS · créée le mer. 16 déc. 2026 à 14:43
              - button "Relancer" [ref=f2e230] [cursor=pointer]
          - region [ref=f2e236]:
            - heading "Envoi" [level=2] [ref=f2e237]
            - generic [ref=f2e238]:
              - generic [ref=f2e239]:
                - term [ref=f2e240]: Type
                - definition [ref=f2e241]: Confirmation d’achat
              - generic [ref=f2e242]:
                - term [ref=f2e243]: Canal
                - definition [ref=f2e244]: SMS
              - generic [ref=f2e245]:
                - term [ref=f2e246]: Statut
                - definition [ref=f2e247]:
                  - generic [ref=f2e248]: En échec
              - generic [ref=f2e251]:
                - term [ref=f2e252]: Motif
                - definition [ref=f2e253]: Fournisseur SMS indisponible
              - generic [ref=f2e254]:
                - term [ref=f2e255]: Précision
                - definition [ref=f2e256]: refus temporaire 5 (démonstration)
              - generic [ref=f2e257]:
                - term [ref=f2e258]: Famille
                - definition [ref=f2e259]: Indispensable (toujours envoyée)
              - generic [ref=f2e260]:
                - term [ref=f2e261]: Origine
                - definition [ref=f2e262]: Boîte d’envoi
              - generic [ref=f2e263]:
                - term [ref=f2e264]: Événement
                - definition [ref=f2e265]:
                  - generic [ref=f2e266]:
                    - generic [ref=f2e267]: Nuit du Sabar — édition d’automne
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e268]': Publié
              - generic [ref=f2e271]:
                - term [ref=f2e272]: Créée le
                - definition [ref=f2e273]:
                  - time [ref=f2e274]: mer. 16 déc. 2026 à 14:43
              - generic [ref=f2e275]:
                - term [ref=f2e276]: Prévue le
                - definition [ref=f2e277]:
                  - time [ref=f2e278]: mer. 16 déc. 2026 à 14:43
              - generic [ref=f2e279]:
                - term [ref=f2e280]: Envoyée le
                - definition [ref=f2e281]: —
          - region [ref=f2e282]:
            - heading "Destinataire" [level=2] [ref=f2e283]
            - generic [ref=f2e284]:
              - generic [ref=f2e285]:
                - term [ref=f2e286]: Compte
                - definition [ref=f2e287]: Moussa Sy
              - generic [ref=f2e288]:
                - term [ref=f2e289]: Téléphone
                - definition [ref=f2e290]: "+221700000202"
              - generic [ref=f2e291]:
                - term [ref=f2e292]: Email
                - definition [ref=f2e293]: moussa.sy.02@demo.eventvillage.local
          - region [ref=f2e294]:
            - heading "Décision" [level=2] [ref=f2e295]
            - generic [ref=f2e296]:
              - generic [ref=f2e297]:
                - term [ref=f2e298]: Moment
                - definition [ref=f2e299]:
                  - text: Au moment de l’envoi ·
                  - time [ref=f2e300]: mer. 16 déc. 2026 à 16:05
              - generic [ref=f2e301]:
                - term [ref=f2e302]: Décision
                - definition [ref=f2e303]: Envoyer
              - generic [ref=f2e304]:
                - term [ref=f2e305]: Compte du destinataire
                - definition [ref=f2e306]: Actif
              - generic [ref=f2e307]:
                - term [ref=f2e308]: Préférence
                - definition [ref=f2e309]: "Message indispensable : aucune préférence ne s’applique"
              - generic [ref=f2e310]:
                - term [ref=f2e311]: Événement à ce moment
                - definition [ref=f2e312]:
                  - generic [ref=f2e313]:
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e314]': Publié
                    - generic [ref=f2e317]:
                      - text: "Début :"
                      - time [ref=f2e318]: mer. 16 déc. 2026 à 15:30
              - generic [ref=f2e319]:
                - term [ref=f2e320]: Réponse du fournisseur SMS
                - definition [ref=f2e321]: Refusé par le fournisseur
              - generic [ref=f2e322]:
                - term [ref=f2e323]: Taille du SMS
                - definition [ref=f2e324]: 1 SMS facturé, alphabet standard
          - region [ref=f2e325]:
            - heading "Contenu" [level=2] [ref=f2e326]
            - generic [ref=f2e327]:
              - paragraph [ref=f2e328]: "Event Village : achat confirmé, 2 billets pour Nuit du Sabar - é... le 16 déc. à 15:30. Total payé 6 300 F CFA : http://localhost:3000/tickets"
              - paragraph [ref=f2e329]: Aperçu rendu par le serveur à partir des données de la notification.
          - region [ref=f2e330]:
            - heading "Tentatives" [level=2] [ref=f2e331]
            - generic [ref=f2e332]:
              - generic [ref=f2e333]:
                - term [ref=f2e334]: Tentatives
                - definition [ref=f2e335]: 5 sur 5
              - generic [ref=f2e336]:
                - term [ref=f2e337]: Relances manuelles
                - definition [ref=f2e338]: "0"
              - generic [ref=f2e339]:
                - term [ref=f2e340]: Dernière prise en charge
                - definition [ref=f2e341]:
                  - time [ref=f2e342]: mer. 16 déc. 2026 à 16:05
              - generic [ref=f2e343]:
                - term [ref=f2e344]: Prochain essai
                - definition [ref=f2e345]: —
              - generic [ref=f2e346]:
                - term [ref=f2e347]: Terminée le
                - definition [ref=f2e348]:
                  - time [ref=f2e349]: mer. 16 déc. 2026 à 16:05
  - alert [ref=f2e350]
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
      |                                                                                        ^ Error: contrôles responsive de adm-notification (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```