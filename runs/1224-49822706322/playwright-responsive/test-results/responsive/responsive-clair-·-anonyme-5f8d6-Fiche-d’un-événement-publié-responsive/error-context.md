# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> fiche — Fiche d’un événement publié
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de fiche (clair)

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
        - region [ref=f5e51]:
          - generic [ref=f5e53]:
            - link "Retour aux événements" [ref=f5e54] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f5e57]: Retour aux événements
            - generic [ref=f5e58]:
              - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e59] [cursor=pointer]'
              - button "Partager l’événement" [ref=f5e62] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e69]: Partager
          - generic [ref=f5e70]:
            - img "Affiche de l’événement Festival Jazz sur le Fleuve" [ref=f5e72]
            - generic [ref=f5e73]:
              - generic [ref=f5e74]: Festivals
              - heading "Festival Jazz sur le Fleuve" [level=1] [ref=f5e77]
              - paragraph [ref=f5e78]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f5e79]:
                - listitem [ref=f5e80]:
                  - generic [ref=f5e83]:
                    - generic [ref=f5e84]: Lundi 28 décembre 2026 à 18:00
                    - generic [ref=f5e85]: Jusqu’au mardi 29 décembre à 00:00
                - listitem [ref=f5e86]:
                  - generic [ref=f5e90]:
                    - generic [ref=f5e91]: Quai des Pêcheurs
                    - generic [ref=f5e92]: Quai des Pêcheurs, Saint-Louis · Saint-Louis
        - generic [ref=f5e95]:
          - article [ref=f5e96]:
            - list "Infos de l’événement" [ref=f5e97]:
              - listitem [ref=f5e98]:
                - generic [ref=f5e102]:
                  - paragraph [ref=f5e103]: Billet dans l’application
                  - paragraph [ref=f5e104]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f5e105]:
              - heading "À propos" [level=2] [ref=f5e106]
              - paragraph [ref=f5e107]: "Deux soirées de jazz au bord du fleuve : quartets, big band du conservatoire et jam session de clôture."
            - region [ref=f5e108]:
              - heading "Programme" [level=2] [ref=f5e109]
              - list [ref=f5e110]:
                - listitem [ref=f5e111]:
                  - generic [ref=f5e113]:
                    - paragraph [ref=f5e114]: 18:00
                    - generic [ref=f5e115]: Activité
                  - paragraph [ref=f5e117]: Accueil et marché des créateurs
                - listitem [ref=f5e118]:
                  - generic [ref=f5e120]:
                    - paragraph [ref=f5e121]: 19:30
                    - generic [ref=f5e122]: Artiste
                  - paragraph [ref=f5e124]: Quartet d’ouverture
                  - paragraph [ref=f5e125]: Quartet Langue de Barbarie
                - listitem [ref=f5e126]:
                  - generic [ref=f5e128]:
                    - paragraph [ref=f5e129]: 21:30
                    - generic [ref=f5e130]: Artiste
                  - paragraph [ref=f5e132]: Big band
                  - paragraph [ref=f5e133]: Big band du conservatoire régional
            - region [ref=f5e134]:
              - heading "Lieu et accès" [level=2] [ref=f5e135]
              - generic [ref=f5e136]:
                - paragraph [ref=f5e137]: Quai des Pêcheurs
                - paragraph [ref=f5e138]: Quai des Pêcheurs, Saint-Louis · Saint-Louis
              - generic [ref=f5e139]:
                - img "Festival Jazz sur le Fleuve, Quai des Pêcheurs" [ref=f5e146]:
                  - generic [ref=f5e147]: Festival Jazz sur le Fleuve
                - button "Afficher la carte" [ref=f5e151] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e156] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=16.0179,-16.4896
              - generic [ref=f5e166]:
                - generic [ref=f5e173]:
                  - paragraph [ref=f5e174]: Stationnement
                  - generic [ref=f5e175]: Stationnement surveillé à proximité.
                - generic [ref=f5e181]:
                  - paragraph [ref=f5e182]: Paiement
                  - generic [ref=f5e183]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f5e189]:
                  - paragraph [ref=f5e190]: Règlement et consignes
                  - generic [ref=f5e191]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f5e192]:
              - generic [ref=f5e194]:
                - paragraph [ref=f5e195]: Organisateur
                - paragraph [ref=f5e196]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f5e197] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f5e200]: ": Baobab Scène"
            - paragraph [ref=f5e201]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e202] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5aed0c4-2a7e-4266-b162-c58c9a563be7
          - complementary [ref=f5e203]:
            - generic [ref=f5e204]:
              - generic [ref=f5e206]:
                - heading "Billetterie" [level=2] [ref=f5e207]
                - paragraph [ref=f5e208]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=f5e209]:
                - listitem [ref=f5e210]:
                  - generic [ref=f5e212]:
                    - generic [ref=f5e213]:
                      - heading "Pass soirée" [level=3] [ref=f5e214]
                      - paragraph [ref=f5e215]: 7 500 F CFA
                      - paragraph [ref=f5e216]: Frais de service en plus
                      - paragraph [ref=f5e217]: Disponible
                      - paragraph [ref=f5e218]: Une soirée au choix.
                    - group "Quantité Pass soirée" [ref=f5e219]:
                      - button "Retirer un billet Pass soirée" [disabled] [ref=f5e220]
                      - status [ref=f5e223]: "0"
                      - button "Ajouter un billet Pass soirée" [ref=f5e224] [cursor=pointer]
                - listitem [ref=f5e227]:
                  - generic [ref=f5e229]:
                    - generic [ref=f5e230]:
                      - heading "Pass deux soirs" [level=3] [ref=f5e231]
                      - paragraph [ref=f5e232]: 12 000 F CFA
                      - paragraph [ref=f5e233]: Frais de service en plus
                      - paragraph [ref=f5e234]: Disponible
                      - paragraph [ref=f5e235]: Les deux soirées.
                    - group "Quantité Pass deux soirs" [ref=f5e236]:
                      - button "Retirer un billet Pass deux soirs" [disabled] [ref=f5e237]
                      - status [ref=f5e240]: "0"
                      - button "Ajouter un billet Pass deux soirs" [ref=f5e241] [cursor=pointer]
              - paragraph [ref=f5e244]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=f5e245]:
                - paragraph [ref=f5e246]:
                  - generic [ref=f5e247]: Payer avec
                  - generic [ref=f5e248]: Wave
                  - generic [ref=f5e250]: ou
                  - generic [ref=f5e251]: Orange Money
                - paragraph [ref=f5e253]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f5e257]:
                  - generic [ref=f5e261]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=f5e263]:
    - heading "Pied de page" [level=2] [ref=f5e264]
    - generic [ref=f5e265]:
      - generic [ref=f5e266]:
        - paragraph [ref=f5e267]: Event Village
        - paragraph [ref=f5e268]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e269]:
        - paragraph [ref=f5e270]: Sortir
        - list [ref=f5e271]:
          - listitem [ref=f5e272]:
            - link "Explorer" [ref=f5e273] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e274]:
            - link "Ce week-end" [ref=f5e275] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e276]:
            - link "Gratuits" [ref=f5e277] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e278]:
        - paragraph [ref=f5e279]: Réserver
        - list [ref=f5e280]:
          - listitem [ref=f5e281]:
            - link "Salles de fête" [ref=f5e282] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e283]:
            - link "Restaurants et tables" [ref=f5e284] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e285]:
        - paragraph [ref=f5e286]: Professionnels
        - list [ref=f5e287]:
          - listitem [ref=f5e288]:
            - link "Vendre mes billets" [ref=f5e289] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e290]:
            - link "Proposer ma salle" [ref=f5e291] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e292]:
        - paragraph [ref=f5e293]: Aide
        - list [ref=f5e294]:
          - listitem [ref=f5e295]:
            - link "Aide et contact" [ref=f5e296] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e298]:
            - link "Conditions" [ref=f5e299] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e300]:
            - link "Confidentialité" [ref=f5e301] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e302]:
            - link "Mentions légales" [ref=f5e303] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e304]:
      - generic [ref=f5e305]: © Event Village 2026
  - alert [ref=f5e306]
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
      |                                                                                        ^ Error: contrôles responsive de fiche (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```