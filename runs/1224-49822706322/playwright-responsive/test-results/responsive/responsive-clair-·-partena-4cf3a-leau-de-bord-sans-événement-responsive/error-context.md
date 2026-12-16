# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · partenaire-premiers-pas >> org-premiers-pas — Tableau de bord sans événement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-premiers-pas (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « NG » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « NG » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « NG » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « NG » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Ndèye Gning Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: NG
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Ndèye Gning
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 1 non lue" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "1"
            - button "Ndèye Gning" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: NG
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - generic [ref=f5e139]:
            - generic [ref=f5e140]:
              - generic [ref=f5e141]: Espace partenaire
              - heading "Teranga Découvertes" [level=1] [ref=f5e143]
              - paragraph [ref=f5e144]: Ventes, entrées et solde de vos événements.
            - generic [ref=f5e145]:
              - button "Actualiser" [ref=f5e146] [cursor=pointer]
              - link "Export comptable" [ref=f5e154] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=f5e158] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=f5e167]:
            - generic [ref=f5e173]:
              - paragraph [ref=f5e174]: Période d’essai gratuite en cours
              - generic [ref=f5e175]:
                - text: 90 jours offerts, jusqu’au
                - time [ref=f5e176]: dim. 14 mars 2027
                - text: .
          - region [ref=f5e177]:
            - generic [ref=f5e178]:
              - generic [ref=f5e186]:
                - heading "Publiez votre premier événement" [level=2] [ref=f5e187]
                - paragraph [ref=f5e188]: "Votre compte est validé. Suivez ces étapes : elles se cochent toutes seules à mesure que vous avancez."
                - paragraph [ref=f5e189]: 0 étape franchie sur 8
              - link "Créer un événement" [ref=f5e190] [cursor=pointer]:
                - /url: /partner/events/new
            - list [ref=f5e195]:
              - listitem [ref=f5e196]:
                - generic [ref=f5e200]:
                  - 'link "Compléter votre page publique : étape à faire" [ref=f5e201] [cursor=pointer]':
                    - /url: /partner/profile
                    - text: Compléter votre page publique
                    - generic [ref=f5e202]: ": étape à faire"
                  - paragraph [ref=f5e203]: "Description et logo : ce que vos clients voient de votre organisation. Facultatif."
              - listitem [ref=f5e204]:
                - generic [ref=f5e208]:
                  - 'link "Créer l’événement : étape à faire" [ref=f5e209] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Créer l’événement
                    - generic [ref=f5e210]: ": étape à faire"
                  - paragraph [ref=f5e211]: Il reste en brouillon, visible de vous seul, jusqu’à sa soumission.
              - listitem [ref=f5e212]:
                - generic [ref=f5e216]:
                  - 'link "Ajouter l’affiche : étape à faire" [ref=f5e217] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Ajouter l’affiche
                    - generic [ref=f5e218]: ": étape à faire"
                  - paragraph [ref=f5e219]: Une image est obligatoire pour soumettre l’événement.
              - listitem [ref=f5e220]:
                - generic [ref=f5e224]:
                  - 'link "Ajouter une catégorie de billets : étape à faire" [ref=f5e225] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Ajouter une catégorie de billets
                    - generic [ref=f5e226]: ": étape à faire"
                  - paragraph [ref=f5e227]: Au moins une catégorie active, avec son prix et sa quantité.
              - listitem [ref=f5e228]:
                - generic [ref=f5e232]:
                  - 'link "Soumettre à la validation : étape à faire" [ref=f5e233] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Soumettre à la validation
                    - generic [ref=f5e234]: ": étape à faire"
                  - paragraph [ref=f5e235]: L’équipe Event Village vérifie l’événement avant sa mise en ligne.
              - listitem [ref=f5e236]:
                - generic [ref=f5e240]:
                  - 'link "Validation par Event Village : étape à faire" [ref=f5e241] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Validation par Event Village
                    - generic [ref=f5e242]: ": étape à faire"
                  - paragraph [ref=f5e243]: Vous recevez un SMS et une notification dès que l’événement est validé.
              - listitem [ref=f5e244]:
                - generic [ref=f5e248]:
                  - 'link "Publier l’événement : étape à faire" [ref=f5e249] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Publier l’événement
                    - generic [ref=f5e250]: ": étape à faire"
                  - paragraph [ref=f5e251]: "La billetterie s’ouvre : vos clients peuvent acheter leurs billets."
              - listitem [ref=f5e252]:
                - generic [ref=f5e256]:
                  - 'link "Inviter vos contrôleurs : étape à faire" [ref=f5e257] [cursor=pointer]':
                    - /url: /partner/team
                    - text: Inviter vos contrôleurs
                    - generic [ref=f5e258]: ": étape à faire"
                  - paragraph [ref=f5e259]: Ils scannent les billets à l’entrée le jour de l’événement. Facultatif.
          - region [ref=f5e260]:
            - generic [ref=f5e261]:
              - heading "Toutes mes activités" [level=2] [ref=f5e262]
              - link "Ajouter une activité" [ref=f5e263] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=f5e267]:
              - listitem [ref=f5e268]:
                - link "Événements Ventes du mois 0 F CFA 0 vente" [ref=f5e269] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=f5e270]: Événements
                  - generic [ref=f5e277]:
                    - generic [ref=f5e278]: Ventes du mois
                    - generic [ref=f5e279]: 0 F CFA
                    - generic [ref=f5e280]: 0 vente
            - generic [ref=f5e281]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=f5e282] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=f5e286]:
                  - generic [ref=f5e287]: Solde disponible, commun à toutes vos activités
                  - generic [ref=f5e288]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au dim. 14 mars 2027" [ref=f5e289] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=f5e294]:
                  - generic [ref=f5e295]: Prochaine échéance
                  - generic [ref=f5e296]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=f5e297]: dim. 14 mars 2027
          - region [ref=f5e298]:
            - heading "Indicateurs" [level=2] [ref=f5e299]
            - generic [ref=f5e300]:
              - generic [ref=f5e301]:
                - paragraph [ref=f5e303]: Ventes en ligne (brut)
                - paragraph [ref=f5e308]: 0 F CFA
                - paragraph [ref=f5e309]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=f5e310]:
                - paragraph [ref=f5e312]: Recettes nettes
                - paragraph [ref=f5e317]: 0 F CFA
                - paragraph [ref=f5e318]: Ventes en ligne moins 0 F CFA de remboursements.
              - generic [ref=f5e319]:
                - paragraph [ref=f5e321]: Billets vendus
                - paragraph [ref=f5e325]: "0"
                - paragraph [ref=f5e326]: 0 entrées validées aux portes.
              - generic [ref=f5e327]:
                - paragraph [ref=f5e329]: Disponible au retrait
                - paragraph [ref=f5e334]: 0 F CFA
                - paragraph [ref=f5e335]: "Déjà versé : 0 F CFA."
            - paragraph [ref=f5e336]:
              - text: Les ventes en espèces au guichet (0 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=f5e337] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=f5e339]:
            - generic [ref=f5e340]:
              - generic [ref=f5e341]:
                - heading "Mes événements" [level=2] [ref=f5e342]
                - generic [ref=f5e345]: 0 au total
              - link "Tous mes événements" [ref=f5e347] [cursor=pointer]:
                - /url: /partner/events
            - generic [ref=f5e349]:
              - heading "Aucun événement pour le moment" [level=3] [ref=f5e353]
              - paragraph [ref=f5e354]: "Créez votre premier événement : il restera en brouillon jusqu’à ce que vous le soumettiez à la validation."
              - link "Créer un événement" [ref=f5e355] [cursor=pointer]:
                - /url: /partner/events/new
          - region [ref=f5e358]:
            - heading "Activité récente" [level=2] [ref=f5e359]
            - generic [ref=f5e362]:
              - heading "Aucune opération récente" [level=3] [ref=f5e366]
              - paragraph [ref=f5e367]: Ventes, entrées validées et retraits apparaîtront ici.
  - alert [ref=f5e368]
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
      |                                                                                        ^ Error: contrôles responsive de org-premiers-pas (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```