# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> fiche — Fiche d’un événement publié
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de fiche (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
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
            - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e24]: "Rechercher :"
          - generic [ref=f2e25]: Artiste, lieu, salle…
        - generic [ref=f2e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e28] [cursor=pointer]':
            - generic [ref=f2e29]: "Mode d'affichage :"
            - generic [ref=f2e30]: passer en mode clair
          - button "Notifications" [ref=f2e37] [cursor=pointer]
          - button "Mon compte" [ref=f2e42] [cursor=pointer]
    - main [ref=f2e48]:
      - generic [ref=f2e50]:
        - region [ref=f2e51]:
          - generic [ref=f2e53]:
            - link "Retour aux événements" [ref=f2e54] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f2e57]: Retour aux événements
            - generic [ref=f2e58]:
              - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f2e59] [cursor=pointer]'
              - button "Partager l’événement" [ref=f2e62] [cursor=pointer]:
                - generic [aria-hidden] [ref=f2e69]: Partager
          - generic [ref=f2e70]:
            - img "Affiche de l’événement Festival Jazz sur le Fleuve" [ref=f2e72]
            - generic [ref=f2e73]:
              - generic [ref=f2e74]: Festivals
              - heading "Festival Jazz sur le Fleuve" [level=1] [ref=f2e77]
              - paragraph [ref=f2e78]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f2e79]:
                - listitem [ref=f2e80]:
                  - generic [ref=f2e83]:
                    - generic [ref=f2e84]: Lundi 28 décembre 2026 à 18:00
                    - generic [ref=f2e85]: Jusqu’au mardi 29 décembre à 00:00
                - listitem [ref=f2e86]:
                  - generic [ref=f2e90]:
                    - generic [ref=f2e91]: Quai des Pêcheurs
                    - generic [ref=f2e92]: Quai des Pêcheurs, Saint-Louis · Saint-Louis
        - generic [ref=f2e95]:
          - article [ref=f2e96]:
            - list "Infos de l’événement" [ref=f2e97]:
              - listitem [ref=f2e98]:
                - generic [ref=f2e102]:
                  - paragraph [ref=f2e103]: Billet dans l’application
                  - paragraph [ref=f2e104]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f2e105]:
              - heading "À propos" [level=2] [ref=f2e106]
              - paragraph [ref=f2e107]: "Deux soirées de jazz au bord du fleuve : quartets, big band du conservatoire et jam session de clôture."
            - region [ref=f2e108]:
              - heading "Programme" [level=2] [ref=f2e109]
              - list [ref=f2e110]:
                - listitem [ref=f2e111]:
                  - generic [ref=f2e113]:
                    - paragraph [ref=f2e114]: 18:00
                    - generic [ref=f2e115]: Activité
                  - paragraph [ref=f2e117]: Accueil et marché des créateurs
                - listitem [ref=f2e118]:
                  - generic [ref=f2e120]:
                    - paragraph [ref=f2e121]: 19:30
                    - generic [ref=f2e122]: Artiste
                  - paragraph [ref=f2e124]: Quartet d’ouverture
                  - paragraph [ref=f2e125]: Quartet Langue de Barbarie
                - listitem [ref=f2e126]:
                  - generic [ref=f2e128]:
                    - paragraph [ref=f2e129]: 21:30
                    - generic [ref=f2e130]: Artiste
                  - paragraph [ref=f2e132]: Big band
                  - paragraph [ref=f2e133]: Big band du conservatoire régional
            - region [ref=f2e134]:
              - heading "Lieu et accès" [level=2] [ref=f2e135]
              - generic [ref=f2e136]:
                - paragraph [ref=f2e137]: Quai des Pêcheurs
                - paragraph [ref=f2e138]: Quai des Pêcheurs, Saint-Louis · Saint-Louis
              - generic [ref=f2e139]:
                - img "Festival Jazz sur le Fleuve, Quai des Pêcheurs" [ref=f2e146]:
                  - generic [ref=f2e147]: Festival Jazz sur le Fleuve
                - button "Afficher la carte" [ref=f2e151] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e156] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=16.0179,-16.4896
              - generic [ref=f2e166]:
                - generic [ref=f2e173]:
                  - paragraph [ref=f2e174]: Stationnement
                  - generic [ref=f2e175]: Stationnement surveillé à proximité.
                - generic [ref=f2e181]:
                  - paragraph [ref=f2e182]: Paiement
                  - generic [ref=f2e183]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f2e189]:
                  - paragraph [ref=f2e190]: Règlement et consignes
                  - generic [ref=f2e191]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f2e192]:
              - generic [ref=f2e194]:
                - paragraph [ref=f2e195]: Organisateur
                - paragraph [ref=f2e196]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f2e197] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f2e200]: ": Baobab Scène"
            - paragraph [ref=f2e201]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e202] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5aed0c4-2a7e-4266-b162-c58c9a563be7
          - complementary [ref=f2e203]:
            - generic [ref=f2e204]:
              - generic [ref=f2e206]:
                - heading "Billetterie" [level=2] [ref=f2e207]
                - paragraph [ref=f2e208]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=f2e209]:
                - listitem [ref=f2e210]:
                  - generic [ref=f2e212]:
                    - generic [ref=f2e213]:
                      - heading "Pass soirée" [level=3] [ref=f2e214]
                      - paragraph [ref=f2e215]: 7 500 F CFA
                      - paragraph [ref=f2e216]: Frais de service en plus
                      - paragraph [ref=f2e217]: Disponible
                      - paragraph [ref=f2e218]: Une soirée au choix.
                    - group "Quantité Pass soirée" [ref=f2e219]:
                      - button "Retirer un billet Pass soirée" [disabled] [ref=f2e220]
                      - status [ref=f2e223]: "0"
                      - button "Ajouter un billet Pass soirée" [ref=f2e224] [cursor=pointer]
                - listitem [ref=f2e227]:
                  - generic [ref=f2e229]:
                    - generic [ref=f2e230]:
                      - heading "Pass deux soirs" [level=3] [ref=f2e231]
                      - paragraph [ref=f2e232]: 12 000 F CFA
                      - paragraph [ref=f2e233]: Frais de service en plus
                      - paragraph [ref=f2e234]: Disponible
                      - paragraph [ref=f2e235]: Les deux soirées.
                    - group "Quantité Pass deux soirs" [ref=f2e236]:
                      - button "Retirer un billet Pass deux soirs" [disabled] [ref=f2e237]
                      - status [ref=f2e240]: "0"
                      - button "Ajouter un billet Pass deux soirs" [ref=f2e241] [cursor=pointer]
              - paragraph [ref=f2e244]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=f2e245]:
                - paragraph [ref=f2e246]:
                  - generic [ref=f2e247]: Payer avec
                  - generic [ref=f2e248]: Wave
                  - generic [ref=f2e250]: ou
                  - generic [ref=f2e251]: Orange Money
                - paragraph [ref=f2e253]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f2e257]:
                  - generic [ref=f2e261]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=f2e263]:
    - heading "Pied de page" [level=2] [ref=f2e264]
    - generic [ref=f2e265]:
      - generic [ref=f2e266]:
        - paragraph [ref=f2e267]: Event Village
        - paragraph [ref=f2e268]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e269]:
        - paragraph [ref=f2e270]: Sortir
        - list [ref=f2e271]:
          - listitem [ref=f2e272]:
            - link "Explorer" [ref=f2e273] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e274]:
            - link "Ce week-end" [ref=f2e275] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e276]:
            - link "Gratuits" [ref=f2e277] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e278]:
        - paragraph [ref=f2e279]: Réserver
        - list [ref=f2e280]:
          - listitem [ref=f2e281]:
            - link "Salles de fête" [ref=f2e282] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e283]:
            - link "Restaurants et tables" [ref=f2e284] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e285]:
        - paragraph [ref=f2e286]: Professionnels
        - list [ref=f2e287]:
          - listitem [ref=f2e288]:
            - link "Vendre mes billets" [ref=f2e289] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e290]:
            - link "Proposer ma salle" [ref=f2e291] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e292]:
        - paragraph [ref=f2e293]: Aide
        - list [ref=f2e294]:
          - listitem [ref=f2e295]:
            - link "Aide et contact" [ref=f2e296] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e298]:
            - link "Conditions" [ref=f2e299] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e300]:
            - link "Confidentialité" [ref=f2e301] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e302]:
            - link "Mentions légales" [ref=f2e303] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e304]:
      - generic [ref=f2e305]: © Event Village 2026
  - alert [ref=f2e306]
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
      |                                                                                        ^ Error: contrôles responsive de fiche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```