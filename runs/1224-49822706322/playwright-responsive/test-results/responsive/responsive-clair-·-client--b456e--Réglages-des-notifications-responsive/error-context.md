# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> profil-notifications — Réglages des notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil-notifications (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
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
          - button "Notifications, 13 non lues" [ref=f5e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e41]: "13"
          - button "Mon compte" [ref=f5e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e44]: FM
    - main [ref=f5e46]:
      - generic [ref=f5e48]:
        - generic [ref=f5e49]:
          - link "Mon profil" [ref=f5e51] [cursor=pointer]:
            - /url: /profile
          - generic [ref=f5e57]:
            - heading "Préférences de notification" [level=1] [ref=f5e58]
            - paragraph [ref=f5e59]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
        - region [ref=f5e60]:
          - heading "Avis facultatifs" [level=2] [ref=f5e61]
          - paragraph [ref=f5e65]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
          - generic [ref=f5e67]:
            - generic [ref=f5e68]: Recevoir les rappels et nouveautés facultatifs
            - generic [ref=f5e70]:
              - generic [aria-hidden] [ref=f5e71]: Activé
              - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=f5e72] [cursor=pointer]
        - region [ref=f5e74]:
          - heading "Sur cet appareil" [level=2] [ref=f5e75]
          - status [ref=f5e78]:
            - generic [ref=f5e84]:
              - paragraph [ref=f5e85]: Refusées dans le navigateur
              - paragraph [ref=f5e86]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
          - paragraph [ref=f5e87]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
        - region [ref=f5e88]:
          - generic [ref=f5e89]:
            - heading "Vous choisissez" [level=2] [ref=f5e90]
            - paragraph [ref=f5e91]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=f5e92]:
            - generic [ref=f5e97]:
              - paragraph [ref=f5e98]: Emails non disponibles
              - generic [ref=f5e99]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=f5e101] [cursor=pointer]:
              - /url: /profile
          - region [ref=f5e103]:
            - generic [ref=f5e110]:
              - heading "Rappels avant l’événement" [level=3] [ref=f5e111]
              - paragraph [ref=f5e112]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=f5e113]:
              - listitem [ref=f5e114]:
                - generic [ref=f5e116]:
                  - generic [ref=f5e117]: Application
                  - generic [ref=f5e119]:
                    - generic [aria-hidden] [ref=f5e120]: Activé
                    - switch "Application" [checked] [ref=f5e121] [cursor=pointer]
              - listitem [ref=f5e123]:
                - generic [ref=f5e125]:
                  - generic [ref=f5e126]: SMS
                  - generic [ref=f5e128]:
                    - generic [aria-hidden] [ref=f5e129]: Désactivé
                    - switch "SMS" [ref=f5e130] [cursor=pointer]
              - listitem [ref=f5e132]:
                - generic [ref=f5e134]:
                  - generic [ref=f5e135]:
                    - generic [ref=f5e136]: Email
                    - paragraph [ref=f5e137]: Adresse email non vérifiée
                  - generic [ref=f5e138]:
                    - generic [aria-hidden] [ref=f5e139]: Désactivé
                    - switch "Email" [disabled] [ref=f5e140]
              - listitem [ref=f5e142]:
                - generic [ref=f5e144]:
                  - generic [ref=f5e145]: Notifications du téléphone
                  - generic [ref=f5e147]:
                    - generic [aria-hidden] [ref=f5e148]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e149] [cursor=pointer]
          - region [ref=f5e151]:
            - generic [ref=f5e156]:
              - heading "Rappels de mes favoris" [level=3] [ref=f5e157]
              - paragraph [ref=f5e158]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
            - list [ref=f5e159]:
              - listitem [ref=f5e160]:
                - generic [ref=f5e162]:
                  - generic [ref=f5e163]: Cloche et notification du téléphone
                  - generic [ref=f5e165]:
                    - generic [aria-hidden] [ref=f5e166]: Activé
                    - switch "Cloche et notification du téléphone" [checked] [ref=f5e167] [cursor=pointer]
          - region [ref=f5e169]:
            - generic [ref=f5e177]:
              - heading "Reprise d’un événement" [level=3] [ref=f5e178]
              - paragraph [ref=f5e179]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=f5e180]:
              - listitem [ref=f5e181]:
                - generic [ref=f5e183]:
                  - generic [ref=f5e184]: Application
                  - generic [ref=f5e186]:
                    - generic [aria-hidden] [ref=f5e187]: Activé
                    - switch "Application" [checked] [ref=f5e188] [cursor=pointer]
              - listitem [ref=f5e190]:
                - generic [ref=f5e192]:
                  - generic [ref=f5e193]: SMS
                  - generic [ref=f5e195]:
                    - generic [aria-hidden] [ref=f5e196]: Activé
                    - switch "SMS" [checked] [ref=f5e197] [cursor=pointer]
              - listitem [ref=f5e199]:
                - generic [ref=f5e201]:
                  - generic [ref=f5e202]:
                    - generic [ref=f5e203]: Email
                    - paragraph [ref=f5e204]: Adresse email non vérifiée
                  - generic [ref=f5e205]:
                    - generic [aria-hidden] [ref=f5e206]: Désactivé
                    - switch "Email" [disabled] [ref=f5e207]
              - listitem [ref=f5e209]:
                - generic [ref=f5e211]:
                  - generic [ref=f5e212]: Notifications du téléphone
                  - generic [ref=f5e214]:
                    - generic [aria-hidden] [ref=f5e215]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e216] [cursor=pointer]
          - region [ref=f5e218]:
            - generic [ref=f5e226]:
              - heading "Après l’événement" [level=3] [ref=f5e227]
              - paragraph [ref=f5e228]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=f5e229]:
              - listitem [ref=f5e230]:
                - generic [ref=f5e232]:
                  - generic [ref=f5e233]: Application
                  - generic [ref=f5e235]:
                    - generic [aria-hidden] [ref=f5e236]: Activé
                    - switch "Application" [checked] [ref=f5e237] [cursor=pointer]
              - listitem [ref=f5e239]:
                - generic [ref=f5e241]:
                  - generic [ref=f5e242]: SMS
                  - generic [ref=f5e244]:
                    - generic [aria-hidden] [ref=f5e245]: Activé
                    - switch "SMS" [checked] [ref=f5e246] [cursor=pointer]
              - listitem [ref=f5e248]:
                - generic [ref=f5e250]:
                  - generic [ref=f5e251]:
                    - generic [ref=f5e252]: Email
                    - paragraph [ref=f5e253]: Adresse email non vérifiée
                  - generic [ref=f5e254]:
                    - generic [aria-hidden] [ref=f5e255]: Désactivé
                    - switch "Email" [disabled] [ref=f5e256]
              - listitem [ref=f5e258]:
                - generic [ref=f5e260]:
                  - generic [ref=f5e261]: Notifications du téléphone
                  - generic [ref=f5e263]:
                    - generic [aria-hidden] [ref=f5e264]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e265] [cursor=pointer]
          - region [ref=f5e267]:
            - generic [ref=f5e273]:
              - heading "Nouveautés d’Event Village" [level=3] [ref=f5e274]
              - paragraph [ref=f5e275]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
            - list [ref=f5e276]:
              - listitem [ref=f5e277]:
                - generic [ref=f5e279]:
                  - generic [ref=f5e280]: Application
                  - generic [ref=f5e282]:
                    - generic [aria-hidden] [ref=f5e283]: Activé
                    - switch "Application" [checked] [ref=f5e284] [cursor=pointer]
              - listitem [ref=f5e286]:
                - generic [ref=f5e288]:
                  - generic [ref=f5e289]: SMS
                  - generic [ref=f5e291]:
                    - generic [aria-hidden] [ref=f5e292]: Activé
                    - switch "SMS" [checked] [ref=f5e293] [cursor=pointer]
              - listitem [ref=f5e295]:
                - generic [ref=f5e297]:
                  - generic [ref=f5e298]:
                    - generic [ref=f5e299]: Email
                    - paragraph [ref=f5e300]: Adresse email non vérifiée
                  - generic [ref=f5e301]:
                    - generic [aria-hidden] [ref=f5e302]: Désactivé
                    - switch "Email" [disabled] [ref=f5e303]
              - listitem [ref=f5e305]:
                - generic [ref=f5e307]:
                  - generic [ref=f5e308]: Notifications du téléphone
                  - generic [ref=f5e310]:
                    - generic [aria-hidden] [ref=f5e311]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e312] [cursor=pointer]
          - region [ref=f5e314]:
            - generic [ref=f5e322]:
              - heading "Messages des organisateurs" [level=3] [ref=f5e323]
              - paragraph [ref=f5e324]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
            - list [ref=f5e325]:
              - listitem [ref=f5e326]:
                - generic [ref=f5e328]:
                  - generic [ref=f5e329]: Application
                  - generic [ref=f5e331]:
                    - generic [aria-hidden] [ref=f5e332]: Activé
                    - switch "Application" [checked] [ref=f5e333] [cursor=pointer]
              - listitem [ref=f5e335]:
                - generic [ref=f5e337]:
                  - generic [ref=f5e338]: SMS
                  - generic [ref=f5e340]:
                    - generic [aria-hidden] [ref=f5e341]: Activé
                    - switch "SMS" [checked] [ref=f5e342] [cursor=pointer]
              - listitem [ref=f5e344]:
                - generic [ref=f5e346]:
                  - generic [ref=f5e347]:
                    - generic [ref=f5e348]: Email
                    - paragraph [ref=f5e349]: Adresse email non vérifiée
                  - generic [ref=f5e350]:
                    - generic [aria-hidden] [ref=f5e351]: Désactivé
                    - switch "Email" [disabled] [ref=f5e352]
              - listitem [ref=f5e354]:
                - generic [ref=f5e356]:
                  - generic [ref=f5e357]: Notifications du téléphone
                  - generic [ref=f5e359]:
                    - generic [aria-hidden] [ref=f5e360]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e361] [cursor=pointer]
        - region [ref=f5e363]:
          - generic [ref=f5e369]:
            - heading "Toujours envoyées" [level=2] [ref=f5e370]
            - paragraph [ref=f5e371]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=f5e372]:
            - listitem [ref=f5e373]: Codes de connexion
            - listitem [ref=f5e377]: Confirmations d’achat et reçus
            - listitem [ref=f5e381]: Billets transférés
            - listitem [ref=f5e385]: Annulations
            - listitem [ref=f5e389]: Remboursements
            - listitem [ref=f5e393]: Sécurité du compte
            - listitem [ref=f5e397]: Changements de date ou de lieu
            - listitem [ref=f5e401]: Suspension d’un événement
  - contentinfo [ref=f5e406]:
    - heading "Pied de page" [level=2] [ref=f5e407]
    - generic [ref=f5e408]:
      - generic [ref=f5e409]:
        - paragraph [ref=f5e410]: Event Village
        - paragraph [ref=f5e411]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e412]:
        - paragraph [ref=f5e413]: Sortir
        - list [ref=f5e414]:
          - listitem [ref=f5e415]:
            - link "Explorer" [ref=f5e416] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e417]:
            - link "Ce week-end" [ref=f5e418] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e419]:
            - link "Gratuits" [ref=f5e420] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e421]:
        - paragraph [ref=f5e422]: Réserver
        - list [ref=f5e423]:
          - listitem [ref=f5e424]:
            - link "Salles de fête" [ref=f5e425] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e426]:
            - link "Restaurants et tables" [ref=f5e427] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e428]:
        - paragraph [ref=f5e429]: Professionnels
        - list [ref=f5e430]:
          - listitem [ref=f5e431]:
            - link "Vendre mes billets" [ref=f5e432] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e433]:
            - link "Proposer ma salle" [ref=f5e434] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e435]:
        - paragraph [ref=f5e436]: Aide
        - list [ref=f5e437]:
          - listitem [ref=f5e438]:
            - link "Aide et contact" [ref=f5e439] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e441]:
            - link "Conditions" [ref=f5e442] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e443]:
            - link "Confidentialité" [ref=f5e444] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e445]:
            - link "Mentions légales" [ref=f5e446] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e447]:
      - generic [ref=f5e448]: © Event Village 2026
  - alert [ref=f5e449]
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
      |                                                                                        ^ Error: contrôles responsive de profil-notifications (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```