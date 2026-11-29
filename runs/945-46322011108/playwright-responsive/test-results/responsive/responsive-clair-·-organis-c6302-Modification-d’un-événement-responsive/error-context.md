# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-modification — Modification d’un événement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-modification (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-modification à 360 px : exception sur /partner/events/967ef3b2-e734-4205-bd2f-be3b4947933a/edit : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Scanner les billets" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e81]: MN
          - generic [ref=f5e82]:
            - generic [ref=f5e83]: Mariama Ndiaye
            - generic [ref=f5e84]: Partenaire
        - generic [ref=f5e85]:
          - button "Se déconnecter" [ref=f5e86] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e91] [cursor=pointer]
    - generic [ref=f5e95]:
      - banner [ref=f5e96]:
        - link "Rechercher un événement…" [ref=f5e98] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e103]:
          - button "Notifications, 37 non lues" [ref=f5e105] [cursor=pointer]:
            - generic [ref=f5e109]: "37"
          - button "Mariama Ndiaye" [ref=f5e111] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e112]: MN
      - main [ref=f5e114]:
        - generic [ref=f5e116]:
          - generic [ref=f5e117]:
            - link "Retour à mes événements" [ref=f5e119] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f5e125]:
              - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e127]': Publié
              - heading "Modifier l’événement" [level=1] [ref=f5e130]
              - paragraph [ref=f5e131]: Festival Jazz sur le Fleuve
          - status [ref=f5e132]:
            - generic [ref=f5e137]:
              - paragraph [ref=f5e138]: "Votre événement est validé : ce que vos modifications changent"
              - list [ref=f5e140]:
                - listitem [ref=f5e141]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
                - listitem [ref=f5e142]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
                - listitem [ref=f5e143]: "Titre : les détenteurs de billets sont prévenus dans l’application."
                - listitem [ref=f5e144]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
                - listitem [ref=f5e145]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
                - listitem [ref=f5e146]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
          - navigation "Étapes du formulaire" [ref=f5e147]:
            - paragraph [ref=f5e148]: Étape 1 sur 5 — Informations générales
            - list [ref=f5e149]:
              - listitem [ref=f5e150]:
                - 'button "Étape 1 : Informations générales" [ref=f5e151] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f5e152]: "1"
                  - generic [aria-hidden] [ref=f5e153]: Informations
              - listitem [ref=f5e155]:
                - 'button "Étape 2 : Programme" [ref=f5e156] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f5e157]: "2"
                  - generic [aria-hidden] [ref=f5e158]: Programme
              - listitem [ref=f5e160]:
                - 'button "Étape 3 : Accès et informations pratiques" [ref=f5e161] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f5e162]: "3"
                  - generic [aria-hidden] [ref=f5e163]: Accès
              - listitem [ref=f5e165]:
                - 'button "Étape 4 : Billetterie" [ref=f5e166] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f5e167]: "4"
                  - generic [aria-hidden] [ref=f5e168]: Billets
              - listitem [ref=f5e170]:
                - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=f5e171] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f5e172]: "5"
                  - generic [aria-hidden] [ref=f5e173]: Contrôle
              - listitem [ref=f5e175]:
                - button "Vérifier avant d’envoyer" [ref=f5e176] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f5e181]: Vérifier
          - generic [ref=f5e183]:
            - heading "Informations générales" [level=2] [ref=f5e184]
            - generic [ref=f5e185]:
              - generic [ref=f5e186]:
                - generic [ref=f5e188]:
                  - text: Titre de l’événement*
                  - generic [ref=f5e189]: (obligatoire)
                - textbox "Titre de l’événement (obligatoire)" [ref=f5e190]:
                  - /placeholder: "Par exemple : Nuit du Mbalax"
                  - text: Festival Jazz sur le Fleuve
                - paragraph [ref=f5e191]: Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f5e192]:
                - generic [ref=f5e193]:
                  - text: Type d’événement*
                  - generic [ref=f5e194]: (obligatoire)
                - radiogroup "Type d’événement (obligatoire)" [ref=f5e195]:
                  - radio "Concerts & Musique" [disabled] [ref=f5e196]
                  - radio "Festivals" [checked] [disabled] [ref=f5e198]
                  - radio "Gastronomie & Tables" [disabled] [ref=f5e202]
                  - radio "Salles & Réceptions" [disabled] [ref=f5e204]
                - paragraph [ref=f5e206]: "Verrouillé : des billets ont déjà été vendus ou réservés."
              - generic [ref=f5e210]:
                - generic [ref=f5e211]:
                  - generic [ref=f5e212]: Description
                  - generic [ref=f5e213]: 103 / 5000
                - textbox "Description" [ref=f5e214]:
                  - /placeholder: "Présentez l’événement : artistes, ambiance, public attendu…"
                  - text: "Deux soirées de jazz au bord du fleuve : quartets, big band du conservatoire et jam session de clôture."
              - generic [ref=f5e215]:
                - generic [ref=f5e216]: Affiche de l’événement
                - button "Affiche de l’événement" [ref=f5e217]
                - generic [ref=f5e218]:
                  - 'img "Aperçu : Affiche de l’événement" [ref=f5e219]'
                  - generic [ref=f5e220]:
                    - generic [ref=f5e221]: Aperçu sur les cartes du site
                    - generic [ref=f5e222]:
                      - generic [ref=f5e223] [cursor=pointer]: Remplacer l’image
                      - button "Supprimer l’image sélectionnée" [ref=f5e229] [cursor=pointer]
                - paragraph [ref=f5e234]: "Format conseillé : paysage, 1 600 × 1 000 pixels (proportion des cartes du site), recadré au centre. JPEG, PNG ou WebP, 5 Mo au plus. Obligatoire pour soumettre l’événement à la validation."
              - group "Dates et horaires (heure de Dakar)" [ref=f5e235]:
                - generic [ref=f5e237]:
                  - generic [ref=f5e238]:
                    - generic [ref=f5e240]:
                      - text: Date de début*
                      - generic [ref=f5e241]: (obligatoire)
                    - textbox "Date de début (obligatoire)" [ref=f5e242]: 2026-12-11
                    - paragraph [ref=f5e243]: Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f5e244]:
                    - generic [ref=f5e246]:
                      - text: Heure de début*
                      - generic [ref=f5e247]: (obligatoire)
                    - textbox "Heure de début (obligatoire)" [ref=f5e248]: 18:00
                    - paragraph [ref=f5e249]: Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f5e250]:
                    - generic [ref=f5e251]: Date de fin
                    - textbox "Date de fin" [ref=f5e253]: 2026-12-12
                    - paragraph [ref=f5e254]: Facultative. Pour une soirée qui passe minuit, indiquez la date du lendemain. Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f5e255]:
                    - generic [ref=f5e256]: Heure de fin
                    - textbox "Heure de fin" [ref=f5e258]: 00:00
                    - paragraph [ref=f5e259]: Facultative ; avec une heure de fin, la date de fin est demandée. Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f5e260]:
                - generic [ref=f5e261]:
                  - generic [ref=f5e263]:
                    - text: Lieu*
                    - generic [ref=f5e264]: (obligatoire)
                  - textbox "Lieu (obligatoire)" [ref=f5e265]:
                    - /placeholder: "Par exemple : Grand Théâtre National"
                    - text: Quai des Pêcheurs
                  - paragraph [ref=f5e266]: Les détenteurs de billets seront prévenus de ce changement.
                - generic [ref=f5e267]:
                  - generic [ref=f5e269]:
                    - text: Ville*
                    - generic [ref=f5e270]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f5e272] [cursor=pointer]:
                    - option "Cap Skirring"
                    - option "Dakar"
                    - option "Diamniadio"
                    - option "Diourbel"
                    - option "Fatick"
                    - option "Guédiawaye"
                    - option "Joal-Fadiouth"
                    - option "Kaffrine"
                    - option "Kaolack"
                    - option "Kédougou"
                    - option "Kolda"
                    - option "Louga"
                    - option "Matam"
                    - option "Mbacké"
                    - option "Mbour"
                    - option "Pikine"
                    - option "Richard-Toll"
                    - option "Rufisque"
                    - option "Saint-Louis" [selected]
                    - option "Saly"
                    - option "Sédhiou"
                    - option "Tambacounda"
                    - option "Thiès"
                    - option "Tivaouane"
                    - option "Touba"
                    - option "Ziguinchor"
                    - option "Autre ville"
                  - paragraph [ref=f5e273]: Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f5e274]:
                - generic [ref=f5e275]: Capacité totale (jauge)
                - spinbutton "Capacité totale (jauge)" [ref=f5e281]: "400"
                - paragraph [ref=f5e282]: "Des billets sont vendus ou réservés : la jauge ne peut plus être retirée ni descendre sous 370 places."
            - generic [ref=f5e283]:
              - button "Précédent" [disabled] [ref=f5e284]
              - generic [ref=f5e289]:
                - button "Suivant" [ref=f5e290] [cursor=pointer]
                - button "Enregistrer les modifications" [ref=f5e295] [cursor=pointer]
  - alert [ref=f5e302]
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
      |                                                                                        ^ Error: contrôles responsive de org-modification (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```