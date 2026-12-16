# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · admin >> adm-mes-droits — Mes permissions
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-mes-droits (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Catalogues et services" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/services
            - link "Signalements" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e46]:
          - paragraph [ref=f2e47]: Engagement
          - link "Campagnes" [ref=f2e49] [cursor=pointer]:
            - /url: /admin/communications
        - generic [ref=f2e54]:
          - paragraph [ref=f2e55]: Système
          - generic [ref=f2e56]:
            - link "Réglages" [ref=f2e57] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e62] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Notifications" [ref=f2e68] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Mes permissions" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/mes-droits
        - link "Retour au site" [ref=f2e81] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e86]:
        - link "Aïda Diallo Administrateur" [ref=f2e87] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e89]: AD
          - generic [ref=f2e90]:
            - generic [ref=f2e91]: Aïda Diallo
            - generic [ref=f2e92]: Administrateur
        - generic [ref=f2e93]:
          - button "Se déconnecter" [ref=f2e94] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e99] [cursor=pointer]':
            - generic [ref=f2e100]: "Mode d'affichage :"
            - generic [ref=f2e101]: passer en mode clair
    - generic [ref=f2e107]:
      - banner [ref=f2e108]:
        - generic [ref=f2e109]:
          - link "Rechercher un événement…" [ref=f2e111] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e116]:
            - button "Notifications, 40 non lues" [ref=f2e118] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e122]: "40"
            - button "Aïda Diallo" [ref=f2e124] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e125]: AD
      - main [ref=f2e127]:
        - generic [ref=f2e129]:
          - generic [ref=f2e130]:
            - link "Accueil" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f2e138]:
              - heading "Mes permissions" [level=1] [ref=f2e139]
              - paragraph [ref=f2e140]: Voici ce que votre compte peut faire. Pour une permission de plus, demandez-la au super-administrateur.
          - region [ref=f2e141]:
            - heading "Vous pouvez" [level=2] [ref=f2e142]
            - list [ref=f2e143]:
              - listitem [ref=f2e144]:
                - generic [ref=f2e148]:
                  - paragraph [ref=f2e149]: Consulter les événements
                  - paragraph [ref=f2e150]: Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
              - listitem [ref=f2e151]:
                - generic [ref=f2e155]:
                  - paragraph [ref=f2e156]: Gérer les événements
                  - paragraph [ref=f2e157]: Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
              - listitem [ref=f2e158]:
                - generic [ref=f2e162]:
                  - paragraph [ref=f2e163]: Gérer les communications
                  - paragraph [ref=f2e164]: Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
              - listitem [ref=f2e165]:
                - generic [ref=f2e169]:
                  - paragraph [ref=f2e170]: Consulter les envois de messages
                  - paragraph [ref=f2e171]: Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
              - listitem [ref=f2e172]:
                - generic [ref=f2e176]:
                  - paragraph [ref=f2e177]: Relancer les envois de messages
                  - paragraph [ref=f2e178]: Relancer un envoi en échec.
              - listitem [ref=f2e179]:
                - generic [ref=f2e183]:
                  - paragraph [ref=f2e184]: Lire les réglages
                  - paragraph [ref=f2e185]: Lire les réglages de la plateforme ; seul le super-administrateur les change.
          - region [ref=f2e186]:
            - heading "Vous ne pouvez pas" [level=2] [ref=f2e187]
            - list [ref=f2e188]:
              - listitem [ref=f2e189]:
                - generic [ref=f2e192]:
                  - paragraph [ref=f2e193]: Consulter les comptes
                  - paragraph [ref=f2e194]: Voir la liste des comptes et les chercher.
              - listitem [ref=f2e195]:
                - generic [ref=f2e198]:
                  - paragraph [ref=f2e199]: Gérer les comptes
                  - paragraph [ref=f2e200]: Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
              - listitem [ref=f2e201]:
                - generic [ref=f2e204]:
                  - paragraph [ref=f2e205]: Consulter les partenaires et leurs contacts
                  - paragraph [ref=f2e206]: "Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
              - listitem [ref=f2e207]:
                - generic [ref=f2e210]:
                  - paragraph [ref=f2e211]: Valider les partenaires
                  - paragraph [ref=f2e212]: Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
              - listitem [ref=f2e213]:
                - generic [ref=f2e216]:
                  - paragraph [ref=f2e217]: Suspendre les partenaires
                  - paragraph [ref=f2e218]: "Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur."
              - listitem [ref=f2e219]:
                - generic [ref=f2e222]:
                  - paragraph [ref=f2e223]: Valider les salles et les établissements
                  - paragraph [ref=f2e224]: Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
              - listitem [ref=f2e225]:
                - generic [ref=f2e228]:
                  - paragraph [ref=f2e229]: Consulter les paiements
                  - paragraph [ref=f2e230]: "Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
              - listitem [ref=f2e231]:
                - generic [ref=f2e234]:
                  - paragraph [ref=f2e235]: Gérer les remboursements
                  - paragraph [ref=f2e236]: "Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
              - listitem [ref=f2e237]:
                - generic [ref=f2e240]:
                  - paragraph [ref=f2e241]: Gérer le parrainage
                  - paragraph [ref=f2e242]: Voir les taux du parrainage.
              - listitem [ref=f2e243]:
                - generic [ref=f2e246]:
                  - paragraph [ref=f2e247]: Consulter les statistiques
                  - paragraph [ref=f2e248]: "Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
              - listitem [ref=f2e249]:
                - generic [ref=f2e252]:
                  - paragraph [ref=f2e253]: Contrôler les entrées et tenir une caisse
                  - paragraph [ref=f2e254]: Contrôler les entrées et tenir une caisse sur un événement.
  - alert [ref=f2e255]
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
      |                                                                                        ^ Error: contrôles responsive de adm-mes-droits (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```