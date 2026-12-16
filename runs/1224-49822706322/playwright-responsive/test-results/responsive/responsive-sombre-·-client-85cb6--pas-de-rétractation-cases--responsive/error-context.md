# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> paiement-encadre — Paiement de billets — encadré avant paiement (pas de rétractation, cases)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de paiement-encadre (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f2e1]:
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
          - button "Notifications, 13 non lues" [ref=f2e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e41]: "13"
          - button "Mon compte" [ref=f2e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e44]: FM
    - main [ref=f2e46]:
      - generic [ref=f2e48]:
        - region [ref=f2e49]:
          - generic [ref=f2e51]:
            - link "Retour aux événements" [ref=f2e52] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f2e55]: Retour aux événements
            - generic [ref=f2e56]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e57] [cursor=pointer]'
              - button "Partager l’événement" [ref=f2e60] [cursor=pointer]:
                - generic [aria-hidden] [ref=f2e67]: Partager
          - generic [ref=f2e68]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f2e70]
            - generic [ref=f2e71]:
              - generic [ref=f2e72]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e75]
              - paragraph [ref=f2e76]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f2e77]:
                - listitem [ref=f2e78]:
                  - generic [ref=f2e81]:
                    - generic [ref=f2e82]: Mercredi 16 décembre 2026 à 15:30
                    - generic [ref=f2e83]: Jusqu’à 20:30
                - listitem [ref=f2e84]:
                  - generic [ref=f2e88]:
                    - generic [ref=f2e89]: Esplanade de la Corniche Ouest
                    - generic [ref=f2e90]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=f2e92]:
                - generic [aria-hidden] [ref=f2e96]: Commence dans 26 min 23 s
                - generic [ref=f2e97]: Commence dans 27 minutes
        - generic [ref=f2e99]:
          - article [ref=f2e100]:
            - list "Infos de l’événement" [ref=f2e101]:
              - listitem [ref=f2e102]:
                - generic [ref=f2e106]:
                  - paragraph [ref=f2e107]: Billet dans l’application
                  - paragraph [ref=f2e108]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f2e109]:
              - heading "À propos" [level=2] [ref=f2e110]
              - paragraph [ref=f2e111]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f2e112]:
              - heading "Programme" [level=2] [ref=f2e113]
              - list [ref=f2e114]:
                - listitem [ref=f2e115]:
                  - generic [ref=f2e117]:
                    - paragraph [ref=f2e118]: 19:30
                    - generic [ref=f2e119]: Activité
                  - paragraph [ref=f2e121]: Ouverture des portes
                - listitem [ref=f2e122]:
                  - generic [ref=f2e124]:
                    - paragraph [ref=f2e125]: 20:30
                    - generic [ref=f2e126]: Artiste
                  - paragraph [ref=f2e128]: Première partie
                  - paragraph [ref=f2e129]: Troupe Kër Gëstu
                - listitem [ref=f2e130]:
                  - generic [ref=f2e132]:
                    - paragraph [ref=f2e133]: 22:00
                    - generic [ref=f2e134]: Artiste
                  - paragraph [ref=f2e136]: Grand cercle de sabar
                  - paragraph [ref=f2e137]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f2e138]:
                  - generic [ref=f2e140]:
                    - paragraph [ref=f2e141]: 23:30
                    - generic [ref=f2e142]: Activité
                  - paragraph [ref=f2e144]: Bœuf final avec le public
            - region [ref=f2e145]:
              - heading "Lieu et accès" [level=2] [ref=f2e146]
              - generic [ref=f2e147]:
                - paragraph [ref=f2e148]: Esplanade de la Corniche Ouest
                - paragraph [ref=f2e149]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f2e150]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f2e157]:
                  - generic [ref=f2e158]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f2e162] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e167] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f2e177]:
                - generic [ref=f2e184]:
                  - paragraph [ref=f2e185]: Stationnement
                  - generic [ref=f2e186]: Stationnement surveillé à proximité.
                - generic [ref=f2e192]:
                  - paragraph [ref=f2e193]: Paiement
                  - generic [ref=f2e194]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f2e200]:
                  - paragraph [ref=f2e201]: Règlement et consignes
                  - generic [ref=f2e202]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f2e203]:
              - generic [ref=f2e205]:
                - paragraph [ref=f2e206]: Organisateur
                - paragraph [ref=f2e207]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f2e208] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f2e211]: ": Baobab Scène"
            - paragraph [ref=f2e212]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e213] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5b8c873-b157-4218-9c4d-b94745f8e389
          - complementary [ref=f2e214]:
            - generic [ref=f2e215]:
              - generic [ref=f2e217]:
                - heading "Billetterie" [level=2] [ref=f2e218]
                - paragraph [ref=f2e219]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=f2e220]:
                - listitem [ref=f2e221]:
                  - generic [ref=f2e223]:
                    - generic [ref=f2e224]:
                      - heading "VIP" [level=3] [ref=f2e225]
                      - paragraph [ref=f2e226]: 15 000 F CFA
                      - paragraph [ref=f2e227]: Frais de service en plus
                      - paragraph [ref=f2e228]: Disponible
                      - paragraph [ref=f2e229]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f2e230]:
                      - button "Retirer un billet VIP" [disabled] [ref=f2e231]
                      - status [ref=f2e234]: "0"
                      - button "Ajouter un billet VIP" [ref=f2e235] [cursor=pointer]
                - listitem [ref=f2e238]:
                  - generic [ref=f2e240]:
                    - generic [ref=f2e241]:
                      - heading "Standard" [level=3] [ref=f2e242]
                      - paragraph [ref=f2e243]: 5 000 F CFA
                      - paragraph [ref=f2e244]: Frais de service en plus
                      - paragraph [ref=f2e245]: Disponible
                      - paragraph [ref=f2e246]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f2e247]:
                      - button "Retirer un billet Standard" [ref=f2e248] [cursor=pointer]
                      - status [ref=f2e251]: "1"
                      - button "Ajouter un billet Standard" [ref=f2e252] [cursor=pointer]
                  - paragraph [ref=f2e255]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=f2e256]:
                - generic [ref=f2e257]:
                  - generic [ref=f2e258]:
                    - term [ref=f2e259]: Billets
                    - definition [ref=f2e260]: 5 000 F CFA
                  - generic [ref=f2e261]:
                    - term [ref=f2e262]: Frais de service
                    - definition [ref=f2e263]: 250 F CFA
                - generic [ref=f2e264]:
                  - generic [ref=f2e265]: Total (1 billet)
                  - generic [ref=f2e266]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=f2e267] [cursor=pointer]
                - paragraph [ref=f2e272]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=f2e273]:
                - paragraph [ref=f2e274]:
                  - generic [ref=f2e275]: Payer avec
                  - generic [ref=f2e276]: Wave
                  - generic [ref=f2e278]: ou
                  - generic [ref=f2e279]: Orange Money
                - paragraph [ref=f2e281]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f2e285]:
                  - generic [ref=f2e289]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=f2e291]:
    - heading "Pied de page" [level=2] [ref=f2e292]
    - generic [ref=f2e293]:
      - generic [ref=f2e294]:
        - paragraph [ref=f2e295]: Event Village
        - paragraph [ref=f2e296]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e297]:
        - paragraph [ref=f2e298]: Sortir
        - list [ref=f2e299]:
          - listitem [ref=f2e300]:
            - link "Explorer" [ref=f2e301] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e302]:
            - link "Ce week-end" [ref=f2e303] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e304]:
            - link "Gratuits" [ref=f2e305] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e306]:
        - paragraph [ref=f2e307]: Réserver
        - list [ref=f2e308]:
          - listitem [ref=f2e309]:
            - link "Salles de fête" [ref=f2e310] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e311]:
            - link "Restaurants et tables" [ref=f2e312] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e313]:
        - paragraph [ref=f2e314]: Professionnels
        - list [ref=f2e315]:
          - listitem [ref=f2e316]:
            - link "Vendre mes billets" [ref=f2e317] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e318]:
            - link "Proposer ma salle" [ref=f2e319] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e320]:
        - paragraph [ref=f2e321]: Aide
        - list [ref=f2e322]:
          - listitem [ref=f2e323]:
            - link "Aide et contact" [ref=f2e324] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e326]:
            - link "Conditions" [ref=f2e327] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e328]:
            - link "Confidentialité" [ref=f2e329] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e330]:
            - link "Mentions légales" [ref=f2e331] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e332]:
      - generic [ref=f2e333]: © Event Village 2026
  - alert [ref=f2e334]
  - dialog [ref=f2e337]:
    - generic [ref=f2e338]:
      - generic [ref=f2e344]:
        - heading "Paiement sécurisé" [level=2] [ref=f2e345]
        - paragraph [ref=f2e346]: Mobile Money, par SamirPay
      - button "Fermer" [ref=f2e347] [cursor=pointer]
    - generic [ref=f2e353]:
      - group "Payer avec" [ref=f2e354]:
        - generic [ref=f2e355]: Payer avec *
        - generic [ref=f2e356]:
          - generic [ref=f2e357] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=f2e358]
            - generic [ref=f2e361]:
              - generic [ref=f2e362]: Wave
              - generic [ref=f2e363]: Mobile Money
          - generic [ref=f2e367] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [ref=f2e368]
            - generic [ref=f2e371]:
              - generic [ref=f2e372]: Orange Money
              - generic [ref=f2e373]: Mobile Money
      - generic [ref=f2e377]:
        - generic [ref=f2e378]: Numéro Mobile Money du payeur *
        - generic [ref=f2e379]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Mobile Money du payeur" [ref=f2e380]:
            - /placeholder: 77 123 45 67
            - text: 70 000 01 05
        - paragraph [ref=f2e384]: Numéro de votre profil. Modifiez-le si un autre compte Mobile Money paie.
      - generic [ref=f2e385]:
        - generic [ref=f2e386]:
          - paragraph [ref=f2e387]: Récapitulatif
          - paragraph [ref=f2e388]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=f2e389]:
          - generic [ref=f2e390]:
            - term [ref=f2e391]: Prix des billets
            - definition [ref=f2e392]: 5 000 F CFA
          - generic [ref=f2e393]:
            - term [ref=f2e394]: Frais de service (5 %)
            - definition [ref=f2e395]: 250 F CFA
          - generic [ref=f2e396]:
            - term [ref=f2e397]: Total à payer
            - definition [ref=f2e398]: 5 250 F CFA
      - list [ref=f2e399]:
        - listitem [ref=f2e400]:
          - generic [ref=f2e404]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=f2e405]:
          - generic [ref=f2e408]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - generic [ref=f2e409]:
        - generic [ref=f2e413]:
          - paragraph [ref=f2e414]: Pas de rétractation
          - paragraph [ref=f2e415]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=f2e416]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=f2e417]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=f2e418] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=f2e419] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus)." [ref=f2e420]
          - generic [ref=f2e421]: J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus).
        - generic [ref=f2e422] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=f2e423]
          - generic [ref=f2e424]: Je comprends qu’il n’y a pas de droit de rétractation.
      - paragraph [ref=f2e425]:
        - generic [ref=f2e429]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
      - generic [ref=f2e430]:
        - generic [ref=f2e431]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs" [disabled] [ref=f2e432]
        - button "Confirmer le paiement" [disabled] [ref=f2e435]
        - generic [ref=f2e437]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
        - paragraph [ref=f2e438]:
          - generic [ref=f2e441]: Choisissez Wave ou Orange Money pour payer.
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
      |                                                                                        ^ Error: contrôles responsive de paiement-encadre (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```