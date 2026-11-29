# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> paiement-encadre — Paiement de billets — encadré avant paiement (pas de rétractation, cases)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de paiement-encadre (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "320 px : textes qui se chevauchent : span « Vous recevrez votre billet, avec son QR code, dans » sur h2.text-base.font-bold « Paiement sécurisé » (136×11 px) ; h2.text-base.font-bold « Paiement sécurisé » sur span « Vous recevrez votre billet, avec son QR code, dans » (11×9 px) ; span « Vous recevrez votre billet, avec son QR code, dans » sur p.mt-0.5.text-sm « Mobile Money, par SamirPay » (11×7 px) ; p.mt-0.5.text-sm « Mobile Money, par SamirPay » sur span « Vous recevrez votre billet, avec son QR code, dans » (60×10 px)",
+   "360 px : textes qui se chevauchent : dt.font-semibold.text-foreground-strong « Total à payer » sur h2.text-base.font-bold « Paiement sécurisé » (51×9 px)",
+   "390 px : textes qui se chevauchent : h2.text-base.font-bold « Paiement sécurisé » sur p.text-sm.font-semibold « Récapitulatif » (51×6 px) ; p.text-sm.font-semibold « Récapitulatif » sur p.mt-0.5.text-sm « Mobile Money, par SamirPay » (51×9 px) ; p.mt-0.5.text-sm « Mobile Money, par SamirPay » sur p.line-clamp-2.text-sm « Nuit du Sabar — édition d’automne (1 × Standard) » (188×8 px)",
+   "768 px : textes qui se chevauchent : h2.text-base.font-bold « Paiement sécurisé » sur span.block.text-sm « Mobile Money » (54×18 px)",
+   "1024 px : textes qui se chevauchent : h2.text-base.font-bold « Paiement sécurisé » sur dt.font-semibold.text-foreground-strong « Total à payer » (51×15 px)",
+   "1440 px : textes qui se chevauchent : p.mt-0.5.text-sm « Mobile Money, par SamirPay » sur p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » (188×17 px)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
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
        - button "Notifications, 13 non lues" [ref=f5e26] [cursor=pointer]:
          - generic [ref=f5e30]: "13"
        - button "Fatou Mbaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: FM
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - region [ref=f5e40]:
          - generic [ref=f5e42]:
            - link "Retour aux événements" [ref=f5e43] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f5e46]: Retour aux événements
            - generic [ref=f5e47]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e48] [cursor=pointer]'
              - button "Partager l’événement" [ref=f5e51] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e58]: Partager
          - generic [ref=f5e59]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f5e61]
            - generic [ref=f5e62]:
              - generic [ref=f5e63]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f5e66]
              - paragraph [ref=f5e67]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f5e68]:
                - listitem [ref=f5e69]:
                  - generic [ref=f5e72]:
                    - generic [ref=f5e73]: Dimanche 29 novembre 2026 à 22:45
                    - generic [ref=f5e74]: Jusqu’au lundi 30 novembre à 03:45
                - listitem [ref=f5e75]:
                  - generic [ref=f5e79]:
                    - generic [ref=f5e80]: Esplanade de la Corniche Ouest
                    - generic [ref=f5e81]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=f5e83]:
                - generic [aria-hidden] [ref=f5e87]: Commence dans 39 min 42 s
                - generic [ref=f5e88]: Commence dans 40 minutes
        - generic [ref=f5e90]:
          - article [ref=f5e91]:
            - list "Infos de l’événement" [ref=f5e92]:
              - listitem [ref=f5e93]:
                - generic [ref=f5e97]:
                  - paragraph [ref=f5e98]: Billet dans l’application
                  - paragraph [ref=f5e99]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f5e100]:
              - heading "À propos" [level=2] [ref=f5e101]
              - paragraph [ref=f5e102]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f5e103]:
              - heading "Programme" [level=2] [ref=f5e104]
              - list [ref=f5e105]:
                - listitem [ref=f5e106]:
                  - generic [ref=f5e108]:
                    - paragraph [ref=f5e109]: 19:30
                    - generic [ref=f5e110]: Activité
                  - paragraph [ref=f5e112]: Ouverture des portes
                - listitem [ref=f5e113]:
                  - generic [ref=f5e115]:
                    - paragraph [ref=f5e116]: 20:30
                    - generic [ref=f5e117]: Artiste
                  - paragraph [ref=f5e119]: Première partie
                  - paragraph [ref=f5e120]: Troupe Kër Gëstu
                - listitem [ref=f5e121]:
                  - generic [ref=f5e123]:
                    - paragraph [ref=f5e124]: 22:00
                    - generic [ref=f5e125]: Artiste
                  - paragraph [ref=f5e127]: Grand cercle de sabar
                  - paragraph [ref=f5e128]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f5e129]:
                  - generic [ref=f5e131]:
                    - paragraph [ref=f5e132]: 23:30
                    - generic [ref=f5e133]: Activité
                  - paragraph [ref=f5e135]: Bœuf final avec le public
            - region [ref=f5e136]:
              - heading "Lieu et accès" [level=2] [ref=f5e137]
              - generic [ref=f5e138]:
                - paragraph [ref=f5e139]: Esplanade de la Corniche Ouest
                - paragraph [ref=f5e140]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f5e141]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f5e148]:
                  - generic [ref=f5e149]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f5e153] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e158] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f5e168]:
                - generic [ref=f5e175]:
                  - paragraph [ref=f5e176]: Stationnement
                  - generic [ref=f5e177]: Stationnement surveillé à proximité.
                - generic [ref=f5e183]:
                  - paragraph [ref=f5e184]: Paiement
                  - generic [ref=f5e185]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                - generic [ref=f5e191]:
                  - paragraph [ref=f5e192]: Règlement et consignes
                  - generic [ref=f5e193]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f5e194]:
              - generic [ref=f5e196]:
                - paragraph [ref=f5e197]: Organisateur
                - paragraph [ref=f5e198]: Baobab Scène
            - paragraph [ref=f5e199]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e200] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=e3d813ae-d23e-44dc-abf5-f70ba465e520
          - complementary [ref=f5e201]:
            - generic [ref=f5e202]:
              - generic [ref=f5e203]:
                - generic [ref=f5e204]:
                  - heading "Billetterie" [level=2] [ref=f5e205]
                  - paragraph [ref=f5e206]: "Choisissez vos billets : places mises à jour en direct."
                - status [ref=f5e207]: En direct
              - list "Catégories de billets" [ref=f5e209]:
                - listitem [ref=f5e210]:
                  - generic [ref=f5e212]:
                    - generic [ref=f5e213]:
                      - heading "VIP" [level=3] [ref=f5e214]
                      - paragraph [ref=f5e215]: 15 000 F CFA
                      - paragraph [ref=f5e216]: Disponible
                      - paragraph [ref=f5e217]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f5e218]:
                      - button "Retirer un billet VIP" [disabled] [ref=f5e219]
                      - status [ref=f5e222]: "0"
                      - button "Ajouter un billet VIP" [ref=f5e223] [cursor=pointer]
                - listitem [ref=f5e226]:
                  - generic [ref=f5e228]:
                    - generic [ref=f5e229]:
                      - heading "Standard" [level=3] [ref=f5e230]
                      - paragraph [ref=f5e231]: 5 000 F CFA
                      - paragraph [ref=f5e232]: Disponible
                      - paragraph [ref=f5e233]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f5e234]:
                      - button "Retirer un billet Standard" [ref=f5e235] [cursor=pointer]
                      - status [ref=f5e238]: "1"
                      - button "Ajouter un billet Standard" [ref=f5e239] [cursor=pointer]
                  - paragraph [ref=f5e242]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=f5e243]:
                - generic [ref=f5e244]:
                  - generic [ref=f5e245]:
                    - term [ref=f5e246]: Billets
                    - definition [ref=f5e247]: 5 000 F CFA
                  - generic [ref=f5e248]:
                    - term [ref=f5e249]: Frais de service
                    - definition [ref=f5e250]: 250 F CFA
                - generic [ref=f5e251]:
                  - generic [ref=f5e252]: Total (1 billet)
                  - generic [ref=f5e253]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=f5e254] [cursor=pointer]
                - paragraph [ref=f5e259]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=f5e260]:
                - paragraph [ref=f5e261]:
                  - generic [ref=f5e262]: Payer avec
                  - generic [ref=f5e263]: Wave
                  - generic [ref=f5e265]: ou
                  - generic [ref=f5e266]: Orange Money
                - paragraph [ref=f5e268]: Billet avec QR code dans Mes billets, dès le paiement
      - generic [ref=f5e272]:
        - heading "Pied de page" [level=2] [ref=f5e273]
        - generic [ref=f5e274]:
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
          - navigation "Event Village" [ref=f5e306]:
            - paragraph [ref=f5e307]: Event Village
            - list [ref=f5e308]:
              - listitem [ref=f5e309]:
                - link "Aide et contact" [ref=f5e310] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f5e311]:
                - link "Conditions générales" [ref=f5e312] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f5e313]:
                - link "Confidentialité" [ref=f5e314] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f5e315]:
                - link "Mentions légales" [ref=f5e316] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f5e317]:
                - link "Vendre mes billets" [ref=f5e318] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f5e319]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f5e320]
  - dialog [ref=f5e323]:
    - generic [ref=f5e324]:
      - generic [ref=f5e330]:
        - heading "Paiement sécurisé" [level=2] [ref=f5e331]
        - paragraph [ref=f5e332]: Mobile Money, par SamirPay
      - button "Fermer" [ref=f5e333] [cursor=pointer]
    - generic [ref=f5e339]:
      - group "Payer avec" [ref=f5e340]:
        - generic [ref=f5e341]: Payer avec *
        - generic [ref=f5e342]:
          - generic [ref=f5e343] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=f5e344]
            - generic [ref=f5e347]:
              - generic [ref=f5e348]: Wave
              - generic [ref=f5e349]: Mobile Money
          - generic [ref=f5e350] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [ref=f5e351]
            - generic [ref=f5e354]:
              - generic [ref=f5e355]: Orange Money
              - generic [ref=f5e356]: Mobile Money
      - generic [ref=f5e357]:
        - generic [ref=f5e358]: Numéro Mobile Money du payeur *
        - generic [ref=f5e359]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Mobile Money du payeur" [ref=f5e360]:
            - /placeholder: 77 123 45 67
            - text: 70 000 01 05
        - paragraph [ref=f5e364]: Numéro de votre profil. Modifiez-le si un autre compte Mobile Money paie.
      - generic [ref=f5e365]:
        - generic [ref=f5e366]:
          - paragraph [ref=f5e367]: Récapitulatif
          - paragraph [ref=f5e368]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=f5e369]:
          - generic [ref=f5e370]:
            - term [ref=f5e371]: Prix des billets
            - definition [ref=f5e372]: 5 000 F CFA
          - generic [ref=f5e373]:
            - term [ref=f5e374]: Frais de service (5 %)
            - definition [ref=f5e375]: 250 F CFA
          - generic [ref=f5e376]:
            - term [ref=f5e377]: Total à payer
            - definition [ref=f5e378]: 5 250 F CFA
      - list [ref=f5e379]:
        - listitem [ref=f5e380]:
          - generic [ref=f5e384]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=f5e385]:
          - generic [ref=f5e388]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=f5e389]:
        - generic [ref=f5e393]:
          - paragraph [ref=f5e394]: Pas de rétractation
          - paragraph [ref=f5e395]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=f5e396]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=f5e397]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=f5e398] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=f5e399] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0)." [ref=f5e400]
          - generic [ref=f5e401]:
            - text: J’accepte les
            - link "conditions générales" [ref=f5e402]:
              - /url: /conditions
            - text: (version 1.0).
        - generic [ref=f5e403] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=f5e404]
          - generic [ref=f5e405]: Je comprends qu’il n’y a pas de droit de rétractation.
      - button "Payer 5 250 F CFA" [disabled] [ref=f5e406]
      - paragraph [ref=f5e408]:
        - generic [ref=f5e412]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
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
      |                                                                                        ^ Error: contrôles responsive de paiement-encadre (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```