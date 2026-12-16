# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-informations-legales — Informations légales
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-informations-legales (clair)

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
            - heading "Informations légales" [level=1] [ref=f5e217]
            - paragraph [ref=f5e218]: Identité de l’exploitant, hébergement, TVA et textes légaux lus par les pages légales et les reçus.
          - status [ref=f5e219]:
            - generic [ref=f5e224]:
              - paragraph [ref=f5e225]: "Mise en ligne refusée tant qu’il manque :"
              - generic [ref=f5e226]: Nom ou raison sociale, Adresse du siège, Email de contact, Téléphone, RCCM ou NINEA, Textes validés par le juriste.
          - generic [ref=f5e227]:
            - heading "Identité de l’exploitant" [level=2] [ref=f5e228]
            - generic [ref=f5e229]:
              - generic [ref=f5e230]:
                - generic [ref=f5e231]:
                  - generic [ref=f5e233]:
                    - text: Nom ou raison sociale*
                    - generic [ref=f5e234]: (obligatoire)
                  - textbox "Nom ou raison sociale (obligatoire)" [ref=f5e235]:
                    - /placeholder: Obligatoire pour la mise en ligne
                - button "Enregistrer" [disabled] [ref=f5e236]
              - generic [ref=f5e243]:
                - generic [ref=f5e244]:
                  - generic [ref=f5e245]: Forme (SARL, SAS, SA…)
                  - textbox "Forme (SARL, SAS, SA…)" [ref=f5e247]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e248]
              - generic [ref=f5e255]:
                - generic [ref=f5e256]:
                  - generic [ref=f5e257]: Capital (F CFA)
                  - textbox "Capital (F CFA)" [ref=f5e259]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e260]
              - generic [ref=f5e267]:
                - generic [ref=f5e268]:
                  - generic [ref=f5e270]:
                    - text: Adresse du siège*
                    - generic [ref=f5e271]: (obligatoire)
                  - textbox "Adresse du siège (obligatoire)" [ref=f5e272]:
                    - /placeholder: Obligatoire pour la mise en ligne
                - button "Enregistrer" [disabled] [ref=f5e273]
              - generic [ref=f5e280]:
                - generic [ref=f5e281]:
                  - generic [ref=f5e282]: Numéro RCCM
                  - textbox "Numéro RCCM" [ref=f5e284]:
                    - /placeholder: "[à compléter]"
                  - paragraph [ref=f5e285]: "RCCM ou NINEA : au moins l’un des deux."
                - button "Enregistrer" [disabled] [ref=f5e286]
              - generic [ref=f5e293]:
                - generic [ref=f5e294]:
                  - generic [ref=f5e295]: Greffe du RCCM
                  - textbox "Greffe du RCCM" [ref=f5e297]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e298]
              - generic [ref=f5e305]:
                - generic [ref=f5e306]:
                  - generic [ref=f5e307]: NINEA
                  - textbox "NINEA" [ref=f5e309]:
                    - /placeholder: "[à compléter]"
                  - paragraph [ref=f5e310]: "RCCM ou NINEA : au moins l’un des deux."
                - button "Enregistrer" [disabled] [ref=f5e311]
              - generic [ref=f5e318]:
                - generic [ref=f5e319]:
                  - generic [ref=f5e320]: Représentant légal
                  - textbox "Représentant légal" [ref=f5e322]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e323]
              - generic [ref=f5e330]:
                - generic [ref=f5e331]:
                  - generic [ref=f5e332]: Directeur de la publication
                  - textbox "Directeur de la publication" [ref=f5e334]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e335]
              - generic [ref=f5e342]:
                - generic [ref=f5e343]:
                  - generic [ref=f5e345]:
                    - text: Email de contact*
                    - generic [ref=f5e346]: (obligatoire)
                  - textbox "Email de contact (obligatoire)" [ref=f5e347]:
                    - /placeholder: Obligatoire pour la mise en ligne
                - button "Enregistrer" [disabled] [ref=f5e348]
              - generic [ref=f5e355]:
                - generic [ref=f5e356]:
                  - generic [ref=f5e358]:
                    - text: Téléphone*
                    - generic [ref=f5e359]: (obligatoire)
                  - textbox "Téléphone (obligatoire)" [ref=f5e360]:
                    - /placeholder: Obligatoire pour la mise en ligne
                - button "Enregistrer" [disabled] [ref=f5e361]
          - generic [ref=f5e368]:
            - heading "Hébergement et données" [level=2] [ref=f5e369]
            - generic [ref=f5e370]:
              - generic [ref=f5e371]:
                - generic [ref=f5e372]:
                  - generic [ref=f5e373]: Hébergeur de l’application
                  - textbox "Hébergeur de l’application" [ref=f5e375]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e376]
              - generic [ref=f5e383]:
                - generic [ref=f5e384]:
                  - generic [ref=f5e385]: Adresse de l’hébergeur
                  - textbox "Adresse de l’hébergeur" [ref=f5e387]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e388]
              - generic [ref=f5e395]:
                - generic [ref=f5e396]:
                  - generic [ref=f5e397]: Téléphone de l’hébergeur
                  - textbox "Téléphone de l’hébergeur" [ref=f5e399]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e400]
              - generic [ref=f5e407]:
                - generic [ref=f5e408]:
                  - generic [ref=f5e409]: Pays de l’hébergeur
                  - textbox "Pays de l’hébergeur" [ref=f5e411]:
                    - /placeholder: "[à compléter]"
                - button "Enregistrer" [disabled] [ref=f5e412]
              - generic [ref=f5e419]:
                - generic [ref=f5e420]:
                  - generic [ref=f5e421]: Région de la base de données
                  - textbox "Région de la base de données" [ref=f5e423]:
                    - /placeholder: "[à compléter]"
                  - paragraph [ref=f5e424]: Une région de l’Union européenne (par exemple « Irlande »).
                - button "Enregistrer" [disabled] [ref=f5e425]
              - generic [ref=f5e432]:
                - generic [ref=f5e433]:
                  - generic [ref=f5e434]: Numéro de récépissé de la CDP
                  - textbox "Numéro de récépissé de la CDP" [ref=f5e436]:
                    - /placeholder: "[à compléter]"
                  - paragraph [ref=f5e437]: "Facultatif : affiché seulement s’il est renseigné."
                - button "Enregistrer" [disabled] [ref=f5e438]
              - generic [ref=f5e445]:
                - generic [ref=f5e446]:
                  - generic [ref=f5e447]: Email pour les données personnelles
                  - textbox "Email pour les données personnelles" [ref=f5e449]:
                    - /placeholder: "[à compléter]"
                    - text: donnees@eventvillage.sn
                - button "Enregistrer" [disabled] [ref=f5e450]
          - generic [ref=f5e457]:
            - heading "TVA" [level=2] [ref=f5e458]
            - generic [ref=f5e459]:
              - generic [ref=f5e461]:
                - generic [ref=f5e462]:
                  - generic [ref=f5e463] [cursor=pointer]: Assujettie à la TVA
                  - paragraph [ref=f5e464]: Si oui, chaque reçu montre la TVA comprise sur les frais de service.
                - generic [ref=f5e465]:
                  - generic [aria-hidden] [ref=f5e466]: Désactivé
                  - switch "Assujettie à la TVA" [ref=f5e467] [cursor=pointer]
              - generic [ref=f5e469]:
                - generic [ref=f5e470]:
                  - generic [ref=f5e471]: Taux de TVA
                  - textbox "Taux de TVA" [ref=f5e473]:
                    - /placeholder: "[à compléter]"
                    - text: "18"
                - button "Enregistrer" [disabled] [ref=f5e474]
          - generic [ref=f5e481]:
            - heading "Textes et fonctions ouvertes" [level=2] [ref=f5e482]
            - generic [ref=f5e483]:
              - generic [ref=f5e485]:
                - generic [ref=f5e486]:
                  - generic [ref=f5e487] [cursor=pointer]: Textes validés par le juriste
                  - paragraph [ref=f5e488]: Exigé pour la mise en ligne.
                - generic [ref=f5e489]:
                  - generic [aria-hidden] [ref=f5e490]: Désactivé
                  - switch "Textes validés par le juriste" [ref=f5e491] [cursor=pointer]
              - generic [ref=f5e494]:
                - generic [ref=f5e495]: Offres payantes ouvertes (texte des abonnements)
                - generic [ref=f5e497]:
                  - generic [aria-hidden] [ref=f5e498]: Désactivé
                  - switch "Offres payantes ouvertes (texte des abonnements)" [ref=f5e499] [cursor=pointer]
              - generic [ref=f5e502]:
                - generic [ref=f5e503]: Mise en avant payante ouverte (texte de la mise en avant)
                - generic [ref=f5e505]:
                  - generic [aria-hidden] [ref=f5e506]: Désactivé
                  - switch "Mise en avant payante ouverte (texte de la mise en avant)" [ref=f5e507] [cursor=pointer]
          - generic [ref=f5e509]:
            - heading "Textes légaux" [level=2] [ref=f5e510]
            - list [ref=f5e514]:
              - listitem [ref=f5e515]:
                - generic [ref=f5e516]:
                  - generic [ref=f5e517]:
                    - paragraph [ref=f5e518]: Politique de confidentialité
                    - paragraph [ref=f5e519]: Version 1.1 en vigueur depuis le dim. 20 déc. 2026 à 12:00
                  - generic [ref=f5e520]:
                    - link "Voir la page" [ref=f5e521] [cursor=pointer]:
                      - /url: /confidentialite
                    - button "Publier une nouvelle version" [ref=f5e522] [cursor=pointer]
              - listitem [ref=f5e524]:
                - generic [ref=f5e525]:
                  - generic [ref=f5e526]:
                    - paragraph [ref=f5e527]: Conditions générales
                    - paragraph [ref=f5e528]: Version 1.0 en vigueur depuis le dim. 29 nov. 2026 à 12:00
                  - generic [ref=f5e529]:
                    - link "Voir la page" [ref=f5e530] [cursor=pointer]:
                      - /url: /conditions
                    - button "Publier une nouvelle version" [ref=f5e531] [cursor=pointer]
              - listitem [ref=f5e533]:
                - generic [ref=f5e534]:
                  - generic [ref=f5e535]:
                    - paragraph [ref=f5e536]: Mentions légales
                    - paragraph [ref=f5e537]: Version 1.0 en vigueur depuis le dim. 29 nov. 2026 à 12:00
                  - generic [ref=f5e538]:
                    - link "Voir la page" [ref=f5e539] [cursor=pointer]:
                      - /url: /mentions-legales
                    - button "Publier une nouvelle version" [ref=f5e540] [cursor=pointer]
          - generic [ref=f5e542]:
            - heading "Derniers changements" [level=2] [ref=f5e543]
            - paragraph [ref=f5e548]: Aucun changement pour le moment.
  - alert [ref=f5e549]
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
      |                                                                                        ^ Error: contrôles responsive de adm-informations-legales (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```