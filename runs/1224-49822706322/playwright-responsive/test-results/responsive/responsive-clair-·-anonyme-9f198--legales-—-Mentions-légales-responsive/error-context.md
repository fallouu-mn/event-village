# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> mentions-legales — Mentions légales
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de mentions-legales (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "1024 px : 1 cible(s) < 44 px : button « Mon compte » 38×44",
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
          - button "Notifications" [ref=f5e37] [cursor=pointer]
          - button "Mon compte" [ref=f5e42] [cursor=pointer]
    - main [ref=f5e48]:
      - generic [ref=f5e50]:
        - generic [ref=f5e51]:
          - paragraph [ref=f5e52]: Event Village
          - heading "Mentions légales" [level=1] [ref=f5e53]
          - paragraph [ref=f5e54]: Version 1.0 du 29/11/2026 — version en vigueur.
          - generic [ref=f5e55]:
            - link "Toutes les versions" [ref=f5e56] [cursor=pointer]:
              - /url: /mentions-legales/versions
            - link "Télécharger" [ref=f5e61] [cursor=pointer]:
              - /url: /api/legal/mentions-legales/1.0
        - generic [ref=f5e65]:
          - complementary "Sommaire" [ref=f5e66]:
            - generic [ref=f5e67]:
              - paragraph [ref=f5e68]: Sommaire
              - list [ref=f5e72]:
                - listitem [ref=f5e73]:
                  - link "L'essentiel en 6 points" [ref=f5e74] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f5e75]:
                  - link "L'éditeur" [ref=f5e76] [cursor=pointer]:
                    - /url: "#lediteur"
                - listitem [ref=f5e77]:
                  - link "L'hébergeur" [ref=f5e78] [cursor=pointer]:
                    - /url: "#lhebergeur"
                - listitem [ref=f5e79]:
                  - link "Les paiements" [ref=f5e80] [cursor=pointer]:
                    - /url: "#les-paiements"
                - listitem [ref=f5e81]:
                  - link "Les données personnelles" [ref=f5e82] [cursor=pointer]:
                    - /url: "#les-donnees-personnelles"
                - listitem [ref=f5e83]:
                  - link "Les contenus" [ref=f5e84] [cursor=pointer]:
                    - /url: "#les-contenus"
                - listitem [ref=f5e85]:
                  - link "Les cartes" [ref=f5e86] [cursor=pointer]:
                    - /url: "#les-cartes"
                - listitem [ref=f5e87]:
                  - link "Les conditions" [ref=f5e88] [cursor=pointer]:
                    - /url: "#les-conditions"
          - generic [ref=f5e89]:
            - generic [ref=f5e91]:
              - generic [ref=f5e92]:
                - generic [ref=f5e93]:
                  - generic [ref=f5e94]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f5e95]
                - button "Imprimer" [ref=f5e96] [cursor=pointer]
              - paragraph [ref=f5e102]
            - article [ref=f5e103]:
              - generic [ref=f5e104]:
                - generic [ref=f5e105]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f5e106]
                  - list [ref=f5e107]:
                    - listitem [ref=f5e108]: Event Village est édité par [à compléter], société de droit sénégalais.
                    - listitem [ref=f5e109]: Son siège est à [à compléter].
                    - listitem [ref=f5e110]: Elle est inscrite au RCCM sous le numéro [à compléter], NINEA [à compléter].
                    - listitem [ref=f5e111]: L'application est hébergée par [à compléter].
                    - listitem [ref=f5e112]: Les paiements passent par SamirPay, établissement agréé par la BCEAO, avec Wave et Orange Money.
                    - listitem [ref=f5e113]: "Pour nous joindre : [à compléter], [à compléter]."
                - generic [ref=f5e114]:
                  - heading "L'éditeur" [level=3] [ref=f5e115]
                  - list [ref=f5e116]:
                    - listitem [ref=f5e117]:
                      - strong [ref=f5e118]: Nom
                      - text: ": [à compléter]"
                    - listitem [ref=f5e119]:
                      - strong [ref=f5e120]: Forme
                      - text: ": [à compléter]"
                    - listitem [ref=f5e121]:
                      - strong [ref=f5e122]: Capital
                      - text: ": [à compléter] F CFA"
                    - listitem [ref=f5e123]:
                      - strong [ref=f5e124]: Siège
                      - text: ": [à compléter]"
                    - listitem [ref=f5e125]:
                      - strong [ref=f5e126]: RCCM
                      - text: ": [à compléter], greffe de [à compléter]"
                    - listitem [ref=f5e127]:
                      - strong [ref=f5e128]: NINEA
                      - text: ": [à compléter]"
                    - listitem [ref=f5e129]:
                      - strong [ref=f5e130]: Téléphone
                      - text: ": [à compléter]"
                    - listitem [ref=f5e131]:
                      - strong [ref=f5e132]: Email
                      - text: ": [à compléter]"
                    - listitem [ref=f5e133]:
                      - strong [ref=f5e134]: Représentant légal
                      - text: ": [à compléter]"
                    - listitem [ref=f5e135]:
                      - strong [ref=f5e136]: Directeur de la publication
                      - text: ": [à compléter]"
                - generic [ref=f5e137]:
                  - heading "L'hébergeur" [level=3] [ref=f5e138]
                  - list [ref=f5e139]:
                    - listitem [ref=f5e140]:
                      - strong [ref=f5e141]: Application
                      - text: ": [à compléter], [à compléter], [à compléter] ([à compléter])"
                    - listitem [ref=f5e142]:
                      - strong [ref=f5e143]: Base de données et fichiers
                      - text: ": Supabase, données stockées dans l'Union européenne ([à compléter])"
                - generic [ref=f5e144]:
                  - heading "Les paiements" [level=3] [ref=f5e145]
                  - paragraph [ref=f5e146]:
                    - text: Les paiements sont encaissés par
                    - strong [ref=f5e147]: SamirPay
                    - text: ", établissement de paiement agréé par la BCEAO. Moyens acceptés : Wave et Orange Money."
                - generic [ref=f5e148]:
                  - heading "Les données personnelles" [level=3] [ref=f5e149]
                  - list [ref=f5e150]:
                    - listitem [ref=f5e151]: Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP).
                    - listitem [ref=f5e152]:
                      - text: Pour tout savoir, lisez notre
                      - strong [ref=f5e153]: Politique de confidentialité
                      - text: .
                    - listitem [ref=f5e154]: "Pour exercer vos droits : donnees@eventvillage.sn."
                - generic [ref=f5e155]:
                  - heading "Les contenus" [level=3] [ref=f5e156]
                  - list [ref=f5e157]:
                    - listitem [ref=f5e158]: Les textes, logos, marques et images d'Event Village appartiennent à [à compléter]. Toute copie sans accord est interdite.
                    - listitem [ref=f5e159]: Les fiches des événements, des salles et des restaurants, avec leurs textes et leurs images, sont publiées par les partenaires, sous leur responsabilité.
                    - listitem [ref=f5e160]:
                      - strong [ref=f5e161]: Signaler un contenu illégal
                      - text: ": utilisez le lien « Signaler » de la page, ou écrivez à [à compléter] en indiquant la page. Nous le retirons rapidement s'il est manifestement illégal."
                - generic [ref=f5e162]:
                  - heading "Les cartes" [level=3] [ref=f5e163]
                  - paragraph [ref=f5e164]: "Fonds de carte : © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap. Recherche d'adresse : OpenStreetMap (Nominatim)."
                - generic [ref=f5e165]:
                  - heading "Les conditions" [level=3] [ref=f5e166]
                  - paragraph [ref=f5e167]:
                    - text: L'utilisation d'Event Village est soumise aux
                    - strong [ref=f5e168]: Conditions générales d'utilisation et de vente
                    - text: .
            - paragraph [ref=f5e169]: Version 1.0 du 29/11/2026.
  - contentinfo [ref=f5e171]:
    - heading "Pied de page" [level=2] [ref=f5e172]
    - generic [ref=f5e173]:
      - generic [ref=f5e174]:
        - paragraph [ref=f5e175]: Event Village
        - paragraph [ref=f5e176]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e177]:
        - paragraph [ref=f5e178]: Sortir
        - list [ref=f5e179]:
          - listitem [ref=f5e180]:
            - link "Explorer" [ref=f5e181] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e182]:
            - link "Ce week-end" [ref=f5e183] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e184]:
            - link "Gratuits" [ref=f5e185] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e186]:
        - paragraph [ref=f5e187]: Réserver
        - list [ref=f5e188]:
          - listitem [ref=f5e189]:
            - link "Salles de fête" [ref=f5e190] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e191]:
            - link "Restaurants et tables" [ref=f5e192] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e193]:
        - paragraph [ref=f5e194]: Professionnels
        - list [ref=f5e195]:
          - listitem [ref=f5e196]:
            - link "Vendre mes billets" [ref=f5e197] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e198]:
            - link "Proposer ma salle" [ref=f5e199] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e200]:
        - paragraph [ref=f5e201]: Aide
        - list [ref=f5e202]:
          - listitem [ref=f5e203]:
            - link "Aide et contact" [ref=f5e204] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e206]:
            - link "Conditions" [ref=f5e207] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e208]:
            - link "Confidentialité" [ref=f5e209] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e210]:
            - link "Mentions légales" [ref=f5e211] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e212]:
      - generic [ref=f5e213]: © Event Village 2026
  - alert [ref=f5e214]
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
      |                                                                                        ^ Error: contrôles responsive de mentions-legales (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```