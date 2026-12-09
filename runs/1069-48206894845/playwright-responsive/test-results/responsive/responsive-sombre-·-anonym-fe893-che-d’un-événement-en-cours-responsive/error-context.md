# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> fiche-en-cours — Fiche d’un événement en cours
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de fiche-en-cours (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : texte tronqué sans le texte entier : p.truncate.text-base « Baobab Scène » (points de suspension, texte entier absent)",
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
        - button "Notifications" [ref=f2e26] [cursor=pointer]
        - button "Mon compte" [ref=f2e31] [cursor=pointer]
    - main [ref=f2e39]:
      - generic [ref=f2e41]:
        - region [ref=f2e42]:
          - generic [ref=f2e44]:
            - link "Retour aux événements" [ref=f2e45] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f2e48]: Retour aux événements
            - generic [ref=f2e49]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e50] [cursor=pointer]'
              - button "Partager l’événement" [ref=f2e53] [cursor=pointer]:
                - generic [aria-hidden] [ref=f2e60]: Partager
          - generic [ref=f2e61]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f2e63]
            - generic [ref=f2e64]:
              - generic [ref=f2e65]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e68]
              - paragraph [ref=f2e69]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f2e70]:
                - listitem [ref=f2e71]:
                  - generic [ref=f2e74]:
                    - generic [ref=f2e75]: Mercredi 9 décembre 2026 à 02:30
                    - generic [ref=f2e76]: Jusqu’à 07:30
                - listitem [ref=f2e77]:
                  - generic [ref=f2e81]:
                    - generic [ref=f2e82]: Esplanade de la Corniche Ouest
                    - generic [ref=f2e83]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=f2e85]:
                - generic [aria-hidden] [ref=f2e89]: Commence dans 28 min 48 s
                - generic [ref=f2e90]: Commence dans 29 minutes
        - generic [ref=f2e92]:
          - article [ref=f2e93]:
            - list "Infos de l’événement" [ref=f2e94]:
              - listitem [ref=f2e95]:
                - generic [ref=f2e99]:
                  - paragraph [ref=f2e100]: Billet dans l’application
                  - paragraph [ref=f2e101]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f2e102]:
              - heading "À propos" [level=2] [ref=f2e103]
              - paragraph [ref=f2e104]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f2e105]:
              - heading "Programme" [level=2] [ref=f2e106]
              - list [ref=f2e107]:
                - listitem [ref=f2e108]:
                  - generic [ref=f2e110]:
                    - paragraph [ref=f2e111]: 19:30
                    - generic [ref=f2e112]: Activité
                  - paragraph [ref=f2e114]: Ouverture des portes
                - listitem [ref=f2e115]:
                  - generic [ref=f2e117]:
                    - paragraph [ref=f2e118]: 20:30
                    - generic [ref=f2e119]: Artiste
                  - paragraph [ref=f2e121]: Première partie
                  - paragraph [ref=f2e122]: Troupe Kër Gëstu
                - listitem [ref=f2e123]:
                  - generic [ref=f2e125]:
                    - paragraph [ref=f2e126]: 22:00
                    - generic [ref=f2e127]: Artiste
                  - paragraph [ref=f2e129]: Grand cercle de sabar
                  - paragraph [ref=f2e130]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f2e131]:
                  - generic [ref=f2e133]:
                    - paragraph [ref=f2e134]: 23:30
                    - generic [ref=f2e135]: Activité
                  - paragraph [ref=f2e137]: Bœuf final avec le public
            - region [ref=f2e138]:
              - heading "Lieu et accès" [level=2] [ref=f2e139]
              - generic [ref=f2e140]:
                - paragraph [ref=f2e141]: Esplanade de la Corniche Ouest
                - paragraph [ref=f2e142]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f2e143]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f2e150]:
                  - generic [ref=f2e151]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f2e155] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e160] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f2e170]:
                - generic [ref=f2e177]:
                  - paragraph [ref=f2e178]: Stationnement
                  - generic [ref=f2e179]: Stationnement surveillé à proximité.
                - generic [ref=f2e185]:
                  - paragraph [ref=f2e186]: Paiement
                  - generic [ref=f2e187]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                - generic [ref=f2e193]:
                  - paragraph [ref=f2e194]: Règlement et consignes
                  - generic [ref=f2e195]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f2e196]:
              - generic [ref=f2e198]:
                - paragraph [ref=f2e199]: Proposé par
                - paragraph [ref=f2e200]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f2e201] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f2e204]: ": Baobab Scène"
            - paragraph [ref=f2e205]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e206] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=a5ff0970-2798-439f-bfe6-b181c41a6013
          - complementary [ref=f2e207]:
            - generic [ref=f2e208]:
              - generic [ref=f2e209]:
                - generic [ref=f2e210]:
                  - heading "Billetterie" [level=2] [ref=f2e211]
                  - paragraph [ref=f2e212]: "Choisissez vos billets : places mises à jour en direct."
                - status [ref=f2e213]: En direct
              - list "Catégories de billets" [ref=f2e215]:
                - listitem [ref=f2e216]:
                  - generic [ref=f2e218]:
                    - generic [ref=f2e219]:
                      - heading "VIP" [level=3] [ref=f2e220]
                      - paragraph [ref=f2e221]: 15 000 F CFA
                      - paragraph [ref=f2e222]: Disponible
                      - paragraph [ref=f2e223]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f2e224]:
                      - button "Retirer un billet VIP" [disabled] [ref=f2e225]
                      - status [ref=f2e228]: "0"
                      - button "Ajouter un billet VIP" [ref=f2e229] [cursor=pointer]
                - listitem [ref=f2e232]:
                  - generic [ref=f2e234]:
                    - generic [ref=f2e235]:
                      - heading "Standard" [level=3] [ref=f2e236]
                      - paragraph [ref=f2e237]: 5 000 F CFA
                      - paragraph [ref=f2e238]: Disponible
                      - paragraph [ref=f2e239]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f2e240]:
                      - button "Retirer un billet Standard" [disabled] [ref=f2e241]
                      - status [ref=f2e244]: "0"
                      - button "Ajouter un billet Standard" [ref=f2e245] [cursor=pointer]
              - paragraph [ref=f2e248]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=f2e249]:
                - paragraph [ref=f2e250]:
                  - generic [ref=f2e251]: Payer avec
                  - generic [ref=f2e252]: Wave
                  - generic [ref=f2e254]: ou
                  - generic [ref=f2e255]: Orange Money
                - paragraph [ref=f2e257]: Billet avec QR code dans Mes billets, dès le paiement
  - contentinfo [ref=f2e262]:
    - heading "Pied de page" [level=2] [ref=f2e263]
    - generic [ref=f2e264]:
      - generic [ref=f2e265]:
        - paragraph [ref=f2e266]: Event Village
        - paragraph [ref=f2e267]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e268]:
        - paragraph [ref=f2e269]: Sortir
        - list [ref=f2e270]:
          - listitem [ref=f2e271]:
            - link "Explorer les événements" [ref=f2e272] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e273]:
            - link "Aujourd’hui" [ref=f2e274] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e275]:
            - link "Ce week-end" [ref=f2e276] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e277]:
            - link "Événements gratuits" [ref=f2e278] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e279]:
        - paragraph [ref=f2e280]: Services
        - list [ref=f2e281]:
          - listitem [ref=f2e282]:
            - link "Billetterie" [ref=f2e283] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e284]:
            - link "Salles de fête" [ref=f2e285] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e286]:
            - link "Restaurants et tables" [ref=f2e287] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e288]:
        - paragraph [ref=f2e289]: Mon compte
        - list [ref=f2e290]:
          - listitem [ref=f2e291]:
            - link "Mes billets" [ref=f2e292] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e293]:
            - link "Mes commandes" [ref=f2e294] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e295]:
            - link "Notifications" [ref=f2e296] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e297]:
            - link "Mon profil" [ref=f2e298] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e299]:
        - paragraph [ref=f2e300]: Professionnels
        - list [ref=f2e301]:
          - listitem [ref=f2e302]:
            - link "Vendre mes billets" [ref=f2e303] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e304]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e305] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e306]:
        - paragraph [ref=f2e307]: Event Village
        - list [ref=f2e308]:
          - listitem [ref=f2e309]:
            - link "Aide et contact" [ref=f2e310] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e311]:
            - link "Conditions générales" [ref=f2e312] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e313]:
            - link "Confidentialité" [ref=f2e314] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e315]:
            - link "Mentions légales" [ref=f2e316] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e317]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e318]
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
      |                                                                                        ^ Error: contrôles responsive de fiche-en-cours (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```