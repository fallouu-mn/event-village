# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> fiche-en-cours — Fiche d’un événement en cours
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de fiche-en-cours (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "320 px : texte hors de l’écran : small.max-w-full.whitespace-nowrap « Portefeuille » de 255 à 322 px (fenêtre 320 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e24]:
        - button "Notifications" [ref=f5e26] [cursor=pointer]
        - button "Mon compte" [ref=f5e31] [cursor=pointer]
    - main [ref=f5e39]:
      - generic [ref=f5e41]:
        - region [ref=f5e42]:
          - generic [ref=f5e44]:
            - link "Retour aux événements" [ref=f5e45] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f5e48]: Retour aux événements
            - generic [ref=f5e49]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e50] [cursor=pointer]'
              - button "Partager l’événement" [ref=f5e53] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e60]: Partager
          - generic [ref=f5e61]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f5e63]
            - generic [ref=f5e64]:
              - generic [ref=f5e65]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f5e68]
              - paragraph [ref=f5e69]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f5e70]:
                - listitem [ref=f5e71]:
                  - generic [ref=f5e74]:
                    - generic [ref=f5e75]: Lundi 14 décembre 2026 à 02:30
                    - generic [ref=f5e76]: Jusqu’à 07:30
                - listitem [ref=f5e77]:
                  - generic [ref=f5e81]:
                    - generic [ref=f5e82]: Esplanade de la Corniche Ouest
                    - generic [ref=f5e83]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=f5e85]:
                - generic [aria-hidden] [ref=f5e89]: Commence dans 45 min 38 s
                - generic [ref=f5e90]: Commence dans 46 minutes
        - generic [ref=f5e92]:
          - article [ref=f5e93]:
            - list "Infos de l’événement" [ref=f5e94]:
              - listitem [ref=f5e95]:
                - generic [ref=f5e99]:
                  - paragraph [ref=f5e100]: Billet dans l’application
                  - paragraph [ref=f5e101]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f5e102]:
              - heading "À propos" [level=2] [ref=f5e103]
              - paragraph [ref=f5e104]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f5e105]:
              - heading "Programme" [level=2] [ref=f5e106]
              - list [ref=f5e107]:
                - listitem [ref=f5e108]:
                  - generic [ref=f5e110]:
                    - paragraph [ref=f5e111]: 19:30
                    - generic [ref=f5e112]: Activité
                  - paragraph [ref=f5e114]: Ouverture des portes
                - listitem [ref=f5e115]:
                  - generic [ref=f5e117]:
                    - paragraph [ref=f5e118]: 20:30
                    - generic [ref=f5e119]: Artiste
                  - paragraph [ref=f5e121]: Première partie
                  - paragraph [ref=f5e122]: Troupe Kër Gëstu
                - listitem [ref=f5e123]:
                  - generic [ref=f5e125]:
                    - paragraph [ref=f5e126]: 22:00
                    - generic [ref=f5e127]: Artiste
                  - paragraph [ref=f5e129]: Grand cercle de sabar
                  - paragraph [ref=f5e130]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f5e131]:
                  - generic [ref=f5e133]:
                    - paragraph [ref=f5e134]: 23:30
                    - generic [ref=f5e135]: Activité
                  - paragraph [ref=f5e137]: Bœuf final avec le public
            - region [ref=f5e138]:
              - heading "Lieu et accès" [level=2] [ref=f5e139]
              - generic [ref=f5e140]:
                - paragraph [ref=f5e141]: Esplanade de la Corniche Ouest
                - paragraph [ref=f5e142]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f5e143]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f5e150]:
                  - generic [ref=f5e151]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f5e155] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e160] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f5e170]:
                - generic [ref=f5e177]:
                  - paragraph [ref=f5e178]: Stationnement
                  - generic [ref=f5e179]: Stationnement surveillé à proximité.
                - generic [ref=f5e185]:
                  - paragraph [ref=f5e186]: Paiement
                  - generic [ref=f5e187]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f5e193]:
                  - paragraph [ref=f5e194]: Règlement et consignes
                  - generic [ref=f5e195]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f5e196]:
              - generic [ref=f5e198]:
                - paragraph [ref=f5e199]: Organisateur
                - paragraph [ref=f5e200]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f5e201] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f5e204]: ": Baobab Scène"
            - paragraph [ref=f5e205]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e206] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=85188431-2563-4740-86d7-5c01ac19f3b8
          - complementary [ref=f5e207]:
            - generic [ref=f5e208]:
              - generic [ref=f5e209]:
                - generic [ref=f5e210]:
                  - heading "Billetterie" [level=2] [ref=f5e211]
                  - paragraph [ref=f5e212]: "Choisissez vos billets : places mises à jour en direct."
                - status [ref=f5e213]: En direct
              - list "Catégories de billets" [ref=f5e215]:
                - listitem [ref=f5e216]:
                  - generic [ref=f5e218]:
                    - generic [ref=f5e219]:
                      - heading "VIP" [level=3] [ref=f5e220]
                      - paragraph [ref=f5e221]: 15 000 F CFA
                      - paragraph [ref=f5e222]: Frais de service en plus
                      - paragraph [ref=f5e223]: Disponible
                      - paragraph [ref=f5e224]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f5e225]:
                      - button "Retirer un billet VIP" [disabled] [ref=f5e226]
                      - status [ref=f5e229]: "0"
                      - button "Ajouter un billet VIP" [ref=f5e230] [cursor=pointer]
                - listitem [ref=f5e233]:
                  - generic [ref=f5e235]:
                    - generic [ref=f5e236]:
                      - heading "Standard" [level=3] [ref=f5e237]
                      - paragraph [ref=f5e238]: 5 000 F CFA
                      - paragraph [ref=f5e239]: Frais de service en plus
                      - paragraph [ref=f5e240]: Disponible
                      - paragraph [ref=f5e241]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f5e242]:
                      - button "Retirer un billet Standard" [disabled] [ref=f5e243]
                      - status [ref=f5e246]: "0"
                      - button "Ajouter un billet Standard" [ref=f5e247] [cursor=pointer]
              - paragraph [ref=f5e250]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=f5e251]:
                - paragraph [ref=f5e252]:
                  - generic [ref=f5e253]: Payer avec
                  - generic [ref=f5e254]: Wave
                  - generic [ref=f5e256]: ou
                  - generic [ref=f5e257]: Orange Money
                - paragraph [ref=f5e259]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f5e263]:
                  - generic [ref=f5e267]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=f5e269]:
    - heading "Pied de page" [level=2] [ref=f5e270]
    - generic [ref=f5e271]:
      - generic [ref=f5e272]:
        - paragraph [ref=f5e273]: Event Village
        - paragraph [ref=f5e274]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e275]:
        - paragraph [ref=f5e276]: Sortir
        - list [ref=f5e277]:
          - listitem [ref=f5e278]:
            - link "Explorer les événements" [ref=f5e279] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e280]:
            - link "Aujourd’hui" [ref=f5e281] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e282]:
            - link "Ce week-end" [ref=f5e283] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e284]:
            - link "Événements gratuits" [ref=f5e285] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e286]:
        - paragraph [ref=f5e287]: Services
        - list [ref=f5e288]:
          - listitem [ref=f5e289]:
            - link "Billetterie" [ref=f5e290] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e291]:
            - link "Salles de fête" [ref=f5e292] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e293]:
            - link "Restaurants et tables" [ref=f5e294] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e295]:
        - paragraph [ref=f5e296]: Mon compte
        - list [ref=f5e297]:
          - listitem [ref=f5e298]:
            - link "Mes billets" [ref=f5e299] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e300]:
            - link "Mes commandes" [ref=f5e301] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e302]:
            - link "Notifications" [ref=f5e303] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e304]:
            - link "Mon profil" [ref=f5e305] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e306]:
        - paragraph [ref=f5e307]: Professionnels
        - list [ref=f5e308]:
          - listitem [ref=f5e309]:
            - link "Vendre mes billets" [ref=f5e310] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e311]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e312] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e313]:
        - paragraph [ref=f5e314]: Event Village
        - list [ref=f5e315]:
          - listitem [ref=f5e316]:
            - link "Aide et contact" [ref=f5e317] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e318]:
            - link "Conditions générales" [ref=f5e319] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e320]:
            - link "Confidentialité" [ref=f5e321] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e322]:
            - link "Mentions légales" [ref=f5e323] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e324]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e325]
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
      |                                                                                        ^ Error: contrôles responsive de fiche-en-cours (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```