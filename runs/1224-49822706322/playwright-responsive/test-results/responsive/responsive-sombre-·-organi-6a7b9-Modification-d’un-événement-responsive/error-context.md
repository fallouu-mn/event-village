# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-modification — Modification d’un événement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-modification (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e138]:
            - link "Retour à mes événements" [ref=f2e140] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e146]:
              - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e148]': Publié
              - heading "Modifier l’événement" [level=1] [ref=f2e151]
              - paragraph [ref=f2e152]: Festival Jazz sur le Fleuve
          - status [ref=f2e153]:
            - generic [ref=f2e158]:
              - paragraph [ref=f2e159]: "Votre événement est validé : ce que vos modifications changent"
              - list [ref=f2e161]:
                - listitem [ref=f2e162]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
                - listitem [ref=f2e163]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
                - listitem [ref=f2e164]: "Titre : les détenteurs de billets sont prévenus dans l’application."
                - listitem [ref=f2e165]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
                - listitem [ref=f2e166]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
                - listitem [ref=f2e167]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
          - navigation "Étapes du formulaire" [ref=f2e168]:
            - paragraph [ref=f2e169]: Étape 1 sur 5 — Informations générales
            - list [ref=f2e170]:
              - listitem [ref=f2e171]:
                - 'button "Étape 1 : Informations générales" [ref=f2e172] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f2e173]: "1"
                  - generic [aria-hidden] [ref=f2e174]: Informations
              - listitem [ref=f2e176]:
                - 'button "Étape 2 : Programme" [ref=f2e177] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f2e178]: "2"
                  - generic [aria-hidden] [ref=f2e179]: Programme
              - listitem [ref=f2e181]:
                - 'button "Étape 3 : Accès et informations pratiques" [ref=f2e182] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f2e183]: "3"
                  - generic [aria-hidden] [ref=f2e184]: Accès
              - listitem [ref=f2e186]:
                - 'button "Étape 4 : Billetterie" [ref=f2e187] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f2e188]: "4"
                  - generic [aria-hidden] [ref=f2e189]: Billets
              - listitem [ref=f2e191]:
                - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=f2e192] [cursor=pointer]':
                  - generic [aria-hidden] [ref=f2e193]: "5"
                  - generic [aria-hidden] [ref=f2e194]: Contrôle
              - listitem [ref=f2e196]:
                - button "Vérifier avant d’envoyer" [ref=f2e197] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f2e202]: Vérifier
          - generic [ref=f2e204]:
            - heading "Informations générales" [level=2] [ref=f2e205]
            - generic [ref=f2e206]:
              - generic [ref=f2e207]:
                - generic [ref=f2e209]:
                  - text: Titre de l’événement*
                  - generic [ref=f2e210]: (obligatoire)
                - textbox "Titre de l’événement (obligatoire)" [ref=f2e211]:
                  - /placeholder: "Par exemple : Nuit du Mbalax"
                  - text: Festival Jazz sur le Fleuve
                - paragraph [ref=f2e212]: Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f2e213]:
                - generic [ref=f2e214]:
                  - text: Type d’événement*
                  - generic [ref=f2e215]: (obligatoire)
                - radiogroup "Type d’événement (obligatoire)" [ref=f2e216]:
                  - radio "Concerts & Musique" [disabled] [ref=f2e217]
                  - radio "Festivals" [checked] [disabled] [ref=f2e219]
                  - radio "Gastronomie & Tables" [disabled] [ref=f2e223]
                  - radio "Salles & Réceptions" [disabled] [ref=f2e225]
                - paragraph [ref=f2e227]: "Verrouillé : des billets ont déjà été vendus ou réservés."
              - generic [ref=f2e231]:
                - generic [ref=f2e232]:
                  - generic [ref=f2e233]: Description
                  - generic [ref=f2e234]: 103 / 5000
                - textbox "Description" [ref=f2e235]:
                  - /placeholder: "Présentez l’événement : artistes, ambiance, public attendu…"
                  - text: "Deux soirées de jazz au bord du fleuve : quartets, big band du conservatoire et jam session de clôture."
              - generic [ref=f2e236]:
                - generic [ref=f2e237]: Affiche de l’événement
                - button "Affiche de l’événement" [ref=f2e238]
                - generic [ref=f2e239]:
                  - 'img "Aperçu : Affiche de l’événement" [ref=f2e240]'
                  - generic [ref=f2e241]:
                    - generic [ref=f2e242]: Aperçu sur les cartes du site
                    - generic [ref=f2e243]:
                      - generic [ref=f2e244] [cursor=pointer]: Remplacer l’image
                      - button "Supprimer l’image sélectionnée" [ref=f2e250] [cursor=pointer]
                - paragraph [ref=f2e255]: "Format conseillé : paysage, 1 600 × 1 000 pixels (proportion des cartes du site), recadré au centre. JPEG, PNG ou WebP, 5 Mo au plus. Obligatoire pour soumettre l’événement à la validation."
              - group "Dates et horaires (heure de Dakar)" [ref=f2e256]:
                - generic [ref=f2e258]:
                  - generic [ref=f2e259]:
                    - generic [ref=f2e261]:
                      - text: Date de début*
                      - generic [ref=f2e262]: (obligatoire)
                    - textbox "Date de début (obligatoire)" [ref=f2e263]: 2026-12-28
                    - paragraph [ref=f2e264]: Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f2e265]:
                    - generic [ref=f2e267]:
                      - text: Heure de début*
                      - generic [ref=f2e268]: (obligatoire)
                    - textbox "Heure de début (obligatoire)" [ref=f2e269]: 18:00
                    - paragraph [ref=f2e270]: Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f2e271]:
                    - generic [ref=f2e272]: Date de fin
                    - textbox "Date de fin" [ref=f2e274]: 2026-12-29
                    - paragraph [ref=f2e275]: Facultative. Pour une soirée qui passe minuit, indiquez la date du lendemain. Les détenteurs de billets seront prévenus de ce changement.
                  - generic [ref=f2e276]:
                    - generic [ref=f2e277]: Heure de fin
                    - textbox "Heure de fin" [ref=f2e279]: 00:00
                    - paragraph [ref=f2e280]: Facultative ; avec une heure de fin, la date de fin est demandée. Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f2e281]:
                - generic [ref=f2e282]:
                  - generic [ref=f2e284]:
                    - text: Lieu*
                    - generic [ref=f2e285]: (obligatoire)
                  - textbox "Lieu (obligatoire)" [ref=f2e286]:
                    - /placeholder: "Par exemple : Grand Théâtre National"
                    - text: Quai des Pêcheurs
                  - paragraph [ref=f2e287]: Les détenteurs de billets seront prévenus de ce changement.
                - generic [ref=f2e288]:
                  - generic [ref=f2e290]:
                    - text: Ville*
                    - generic [ref=f2e291]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f2e293] [cursor=pointer]:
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
                  - paragraph [ref=f2e294]: Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=f2e295]:
                - generic [ref=f2e296]: Jauge
                - spinbutton "Jauge" [ref=f2e302]: "400"
                - paragraph [ref=f2e303]: "Des billets sont vendus ou réservés : la jauge ne peut plus être retirée ni descendre sous 370 places."
            - generic [ref=f2e304]:
              - button "Précédent" [disabled] [ref=f2e305]
              - generic [ref=f2e310]:
                - button "Suivant" [ref=f2e311] [cursor=pointer]
                - button "Enregistrer les modifications" [ref=f2e316] [cursor=pointer]
  - alert [ref=f2e323]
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
      |                                                                                        ^ Error: contrôles responsive de org-modification (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```