# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-abonnements — Abonnements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-abonnements (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f5e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f5e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f5e83]:
          - paragraph [ref=f5e84]: Finances
          - generic [ref=f5e85]:
            - link "Finance" [ref=f5e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f5e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f5e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f5e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f5e104]:
          - paragraph [ref=f5e105]: Engagement
          - generic [ref=f5e106]:
            - link "Parrainage" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f5e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e129]:
          - paragraph [ref=f5e130]: Système
          - generic [ref=f5e131]:
            - link "Réglages" [ref=f5e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f5e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e173]: ES
          - generic [ref=f5e174]:
            - generic [ref=f5e175]: Elhadji SuperAdmin
            - generic [ref=f5e176]: Super-administrateur
        - generic [ref=f5e177]:
          - button "Se déconnecter" [ref=f5e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e183] [cursor=pointer]':
            - generic [ref=f5e184]: "Mode d'affichage :"
            - generic [ref=f5e185]: passer en mode sombre
    - generic [ref=f5e191]:
      - banner [ref=f5e192]:
        - generic [ref=f5e193]:
          - link "Rechercher un événement…" [ref=f5e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e200]:
            - button "Notifications, 65 non lues" [ref=f5e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f5e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e209]: ES
      - main [ref=f5e211]:
        - generic [ref=f5e213]:
          - generic [ref=f5e216]:
            - heading "Abonnements" [level=1] [ref=f5e217]
            - paragraph [ref=f5e218]: Offres, essai gratuit, périodes offertes et abonnements qui arrivent à leur fin.
          - region [ref=f5e219]:
            - heading "Offres" [level=2] [ref=f5e220]
            - list [ref=f5e221]:
              - listitem [ref=f5e222]:
                - generic [ref=f5e223]:
                  - heading "Starter" [level=3] [ref=f5e224]
                  - generic [ref=f5e225]: Visible
                - paragraph [ref=f5e227]: 2 500 F CFA par mois · 7 500 F CFA par trimestre
                - paragraph [ref=f5e228]: Événements sans limite · produits sans limite
                - paragraph [ref=f5e229]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f5e231] [cursor=pointer]
              - listitem [ref=f5e237]:
                - generic [ref=f5e238]:
                  - heading "Business" [level=3] [ref=f5e239]
                  - generic [ref=f5e240]: Conseillée
                  - generic [ref=f5e242]: Visible
                - paragraph [ref=f5e244]: 5 000 F CFA par mois · 15 000 F CFA par trimestre
                - paragraph [ref=f5e245]: Événements sans limite · produits sans limite
                - paragraph [ref=f5e246]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f5e248] [cursor=pointer]
              - listitem [ref=f5e254]:
                - generic [ref=f5e255]:
                  - heading "Premium" [level=3] [ref=f5e256]
                  - generic [ref=f5e257]: Visible
                - paragraph [ref=f5e259]: 10 000 F CFA par mois · 30 000 F CFA par trimestre
                - paragraph [ref=f5e260]: Événements sans limite · produits sans limite
                - paragraph [ref=f5e261]: 0 abonnement(s) en cours
                - button "Modifier" [ref=f5e263] [cursor=pointer]
            - paragraph [ref=f5e269]: "Un changement de prix ne touche jamais un abonnement déjà payé : son prix est figé jusqu’à sa fin."
          - region [ref=f5e270]:
            - heading "Abonnement obligatoire" [level=2] [ref=f5e271]
            - generic [ref=f5e272]:
              - generic [ref=f5e274]:
                - generic [ref=f5e275]: Abonnement obligatoire
                - generic [ref=f5e277]:
                  - generic [aria-hidden] [ref=f5e278]: Désactivé
                  - switch "Abonnement obligatoire" [ref=f5e279] [cursor=pointer]
              - generic [ref=f5e281]:
                - generic [ref=f5e283]:
                  - text: Motif*
                  - generic [ref=f5e284]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f5e285]
              - button "Enregistrer" [disabled] [ref=f5e286]
            - paragraph [ref=f5e288]: "Actuellement facultatif : la fin de l’essai ou d’une offre ne bloque rien. Les rappels invitent doucement à s’abonner et le tableau de bord parle des avantages des offres."
          - region [ref=f5e289]:
            - heading "Essai gratuit" [level=2] [ref=f5e290]
            - generic [ref=f5e291]:
              - generic [ref=f5e292]:
                - generic [ref=f5e294]:
                  - text: Durée par défaut (jours)*
                  - generic [ref=f5e295]: (obligatoire)
                - textbox "Durée par défaut (jours) (obligatoire)" [ref=f5e296]: "60"
              - generic [ref=f5e297]:
                - generic [ref=f5e299]:
                  - text: Motif*
                  - generic [ref=f5e300]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f5e301]
              - button "Enregistrer" [ref=f5e302] [cursor=pointer]
            - paragraph [ref=f5e304]: S’applique aux prochains essais. Une fiche fondatrice (offre Founders) a 90 jours, jamais plus.
          - region [ref=f5e305]:
            - heading "Page publique des offres" [level=2] [ref=f5e306]
            - generic [ref=f5e307]:
              - generic [ref=f5e309]:
                - generic [ref=f5e310]: Page publique des offres visible
                - generic [ref=f5e312]:
                  - generic [aria-hidden] [ref=f5e313]: Activé
                  - switch "Page publique des offres visible" [checked] [ref=f5e314] [cursor=pointer]
              - generic [ref=f5e316]:
                - generic [ref=f5e318]:
                  - text: Motif*
                  - generic [ref=f5e319]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f5e320]
              - button "Enregistrer" [disabled] [ref=f5e321]
            - paragraph [ref=f5e323]: Actuellement visible par tous sur /offres.
          - region [ref=f5e324]:
            - heading "Pour une fiche précise" [level=2] [ref=f5e325]
            - generic [ref=f5e326]:
              - generic [ref=f5e327]:
                - generic [ref=f5e328]: Nom de la fiche
                - textbox "Nom de la fiche" [ref=f5e330]
              - button "Chercher" [ref=f5e331] [cursor=pointer]
          - region [ref=f5e337]:
            - generic [ref=f5e338]:
              - 'heading "Page publique : photos et vidéos par offre" [level=2] [ref=f5e339]'
              - paragraph [ref=f5e345]: "Sans abonnement, un professionnel a les limites de Starter. Une baisse ne retire rien : les éléments en trop ne s’affichent plus."
            - list [ref=f5e346]:
              - listitem [ref=f5e347]:
                - paragraph [ref=f5e348]: Starter
                - generic [ref=f5e349]:
                  - generic [ref=f5e350]: Photos
                  - spinbutton "Photos" [ref=f5e352]: "5"
                - generic [ref=f5e353]:
                  - generic [ref=f5e354]: Vidéos
                  - spinbutton "Vidéos" [ref=f5e356]: "1"
                - button "Enregistrer" [ref=f5e357] [cursor=pointer]
              - listitem [ref=f5e359]:
                - paragraph [ref=f5e360]: Business
                - generic [ref=f5e361]:
                  - generic [ref=f5e362]: Photos
                  - spinbutton "Photos" [ref=f5e364]: "15"
                - generic [ref=f5e365]:
                  - generic [ref=f5e366]: Vidéos
                  - spinbutton "Vidéos" [ref=f5e368]: "3"
                - button "Enregistrer" [ref=f5e369] [cursor=pointer]
              - listitem [ref=f5e371]:
                - paragraph [ref=f5e372]: Premium
                - generic [ref=f5e373]:
                  - generic [ref=f5e374]: Photos
                  - spinbutton "Photos" [ref=f5e376]: "30"
                - generic [ref=f5e377]:
                  - generic [ref=f5e378]: Vidéos
                  - spinbutton "Vidéos" [ref=f5e380]: "10"
                - button "Enregistrer" [ref=f5e381] [cursor=pointer]
            - generic [ref=f5e383]:
              - generic [ref=f5e384]: Motif du changement
              - textbox "Motif du changement" [ref=f5e386]
              - paragraph [ref=f5e387]: Obligatoire, gardé au journal.
          - region [ref=f5e388]:
            - heading "Fins proches et récentes" [level=2] [ref=f5e389]
            - paragraph [ref=f5e390]: Aucun essai ni aucune offre ne se termine dans les 14 prochains jours.
          - region [ref=f5e391]:
            - heading "Historique" [level=2] [ref=f5e392]
            - generic [ref=f5e393]:
              - heading "Modifications des offres" [level=3] [ref=f5e394]
              - list [ref=f5e399]:
                - listitem [ref=f5e400]:
                  - text: BUSINESS · mer. 16 déc. 2026 à 14:43
                  - generic [ref=f5e401]: "Décision du 05/12 : événements en ligne et produits en vente sans limite par défaut."
                - listitem [ref=f5e402]:
                  - text: STARTER · mer. 16 déc. 2026 à 14:43
                  - generic [ref=f5e403]: "Décision du 05/12 : événements en ligne et produits en vente sans limite par défaut."
            - generic [ref=f5e404]:
              - heading "Périodes offertes" [level=3] [ref=f5e405]
              - paragraph [ref=f5e410]: Aucune période offerte pour le moment.
  - alert [ref=f5e411]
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
      |                                                                                        ^ Error: contrôles responsive de adm-abonnements (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```