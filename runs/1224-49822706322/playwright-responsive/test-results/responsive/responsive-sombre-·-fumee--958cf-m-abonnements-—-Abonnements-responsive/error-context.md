# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-abonnements — Abonnements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-abonnements (sombre)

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
          - generic [ref=f2e216]:
            - heading "Abonnements" [level=1] [ref=f2e217]
            - paragraph [ref=f2e218]: Offres, essai gratuit, périodes offertes et abonnements qui arrivent à leur fin.
          - region [ref=f2e219]:
            - heading "Offres" [level=2] [ref=f2e220]
            - list [ref=f2e221]:
              - listitem [ref=f2e222]:
                - generic [ref=f2e223]:
                  - heading "Starter" [level=3] [ref=f2e224]
                  - generic [ref=f2e225]: Visible
                - paragraph [ref=f2e227]: 2 500 F CFA par mois · 7 500 F CFA par trimestre
                - paragraph [ref=f2e228]: Événements sans limite · produits sans limite
                - paragraph [ref=f2e229]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f2e231] [cursor=pointer]
              - listitem [ref=f2e237]:
                - generic [ref=f2e238]:
                  - heading "Business" [level=3] [ref=f2e239]
                  - generic [ref=f2e240]: Conseillée
                  - generic [ref=f2e242]: Visible
                - paragraph [ref=f2e244]: 5 000 F CFA par mois · 15 000 F CFA par trimestre
                - paragraph [ref=f2e245]: Événements sans limite · produits sans limite
                - paragraph [ref=f2e246]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f2e248] [cursor=pointer]
              - listitem [ref=f2e254]:
                - generic [ref=f2e255]:
                  - heading "Premium" [level=3] [ref=f2e256]
                  - generic [ref=f2e257]: Visible
                - paragraph [ref=f2e259]: 10 000 F CFA par mois · 30 000 F CFA par trimestre
                - paragraph [ref=f2e260]: Événements sans limite · produits sans limite
                - paragraph [ref=f2e261]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f2e263] [cursor=pointer]
            - paragraph [ref=f2e269]: "Un changement de prix ne touche jamais un abonnement déjà payé : son prix est figé jusqu’à sa fin."
          - region [ref=f2e270]:
            - heading "Abonnement obligatoire" [level=2] [ref=f2e271]
            - generic [ref=f2e272]:
              - generic [ref=f2e274]:
                - generic [ref=f2e275]: Abonnement obligatoire
                - generic [ref=f2e277]:
                  - generic [aria-hidden] [ref=f2e278]: Désactivé
                  - switch "Abonnement obligatoire" [ref=f2e279] [cursor=pointer]
              - generic [ref=f2e281]:
                - generic [ref=f2e283]:
                  - text: Motif*
                  - generic [ref=f2e284]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f2e285]
              - button "Enregistrer" [disabled] [ref=f2e286]
            - paragraph [ref=f2e288]: "Actuellement facultatif : la fin de l’essai ou d’une offre ne bloque rien. Les rappels invitent doucement à s’abonner et le tableau de bord parle des avantages des offres."
          - region [ref=f2e289]:
            - heading "Essai gratuit" [level=2] [ref=f2e290]
            - generic [ref=f2e291]:
              - generic [ref=f2e292]:
                - generic [ref=f2e294]:
                  - text: Durée par défaut (jours)*
                  - generic [ref=f2e295]: (obligatoire)
                - textbox "Durée par défaut (jours) (obligatoire)" [ref=f2e296]: "60"
              - generic [ref=f2e297]:
                - generic [ref=f2e299]:
                  - text: Motif*
                  - generic [ref=f2e300]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f2e301]
              - button "Enregistrer" [ref=f2e302] [cursor=pointer]
            - paragraph [ref=f2e304]: S’applique aux prochains essais. Une fiche fondatrice (offre Founders) a 90 jours, jamais plus.
          - region [ref=f2e305]:
            - heading "Page publique des offres" [level=2] [ref=f2e306]
            - generic [ref=f2e307]:
              - generic [ref=f2e309]:
                - generic [ref=f2e310]: Page publique des offres visible
                - generic [ref=f2e312]:
                  - generic [aria-hidden] [ref=f2e313]: Activé
                  - switch "Page publique des offres visible" [checked] [ref=f2e314] [cursor=pointer]
              - generic [ref=f2e316]:
                - generic [ref=f2e318]:
                  - text: Motif*
                  - generic [ref=f2e319]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f2e320]
              - button "Enregistrer" [disabled] [ref=f2e321]
            - paragraph [ref=f2e323]: Actuellement visible par tous sur /offres.
          - region [ref=f2e324]:
            - heading "Pour une fiche précise" [level=2] [ref=f2e325]
            - generic [ref=f2e326]:
              - generic [ref=f2e327]:
                - generic [ref=f2e328]: Nom de la fiche
                - textbox "Nom de la fiche" [ref=f2e330]
              - button "Chercher" [ref=f2e331] [cursor=pointer]
          - region [ref=f2e337]:
            - generic [ref=f2e338]:
              - 'heading "Page publique : photos et vidéos par offre" [level=2] [ref=f2e339]'
              - paragraph [ref=f2e345]: "Sans abonnement, un professionnel a les limites de Starter. Une baisse ne retire rien : les éléments en trop ne s’affichent plus."
            - list [ref=f2e346]:
              - listitem [ref=f2e347]:
                - paragraph [ref=f2e348]: Starter
                - generic [ref=f2e349]:
                  - generic [ref=f2e350]: Photos
                  - spinbutton "Photos" [ref=f2e352]: "5"
                - generic [ref=f2e353]:
                  - generic [ref=f2e354]: Vidéos
                  - spinbutton "Vidéos" [ref=f2e356]: "1"
                - button "Enregistrer" [ref=f2e357] [cursor=pointer]
              - listitem [ref=f2e359]:
                - paragraph [ref=f2e360]: Business
                - generic [ref=f2e361]:
                  - generic [ref=f2e362]: Photos
                  - spinbutton "Photos" [ref=f2e364]: "15"
                - generic [ref=f2e365]:
                  - generic [ref=f2e366]: Vidéos
                  - spinbutton "Vidéos" [ref=f2e368]: "3"
                - button "Enregistrer" [ref=f2e369] [cursor=pointer]
              - listitem [ref=f2e371]:
                - paragraph [ref=f2e372]: Premium
                - generic [ref=f2e373]:
                  - generic [ref=f2e374]: Photos
                  - spinbutton "Photos" [ref=f2e376]: "30"
                - generic [ref=f2e377]:
                  - generic [ref=f2e378]: Vidéos
                  - spinbutton "Vidéos" [ref=f2e380]: "10"
                - button "Enregistrer" [ref=f2e381] [cursor=pointer]
            - generic [ref=f2e383]:
              - generic [ref=f2e384]: Motif du changement
              - textbox "Motif du changement" [ref=f2e386]
              - paragraph [ref=f2e387]: Obligatoire, gardé au journal.
          - region [ref=f2e388]:
            - heading "Fins proches et récentes" [level=2] [ref=f2e389]
            - paragraph [ref=f2e390]: Aucun essai ni aucune offre ne se termine dans les 14 prochains jours.
          - region [ref=f2e391]:
            - heading "Historique" [level=2] [ref=f2e392]
            - generic [ref=f2e393]:
              - heading "Modifications des offres" [level=3] [ref=f2e394]
              - list [ref=f2e399]:
                - listitem [ref=f2e400]:
                  - text: BUSINESS · mer. 16 déc. 2026 à 14:43
                  - generic [ref=f2e401]: "Décision du 05/12 : événements en ligne et produits en vente sans limite par défaut."
                - listitem [ref=f2e402]:
                  - text: STARTER · mer. 16 déc. 2026 à 14:43
                  - generic [ref=f2e403]: "Décision du 05/12 : événements en ligne et produits en vente sans limite par défaut."
            - generic [ref=f2e404]:
              - heading "Périodes offertes" [level=3] [ref=f2e405]
              - paragraph [ref=f2e410]: Aucune période offerte pour le moment.
  - alert [ref=f2e411]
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
      |                                                                                        ^ Error: contrôles responsive de adm-abonnements (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```