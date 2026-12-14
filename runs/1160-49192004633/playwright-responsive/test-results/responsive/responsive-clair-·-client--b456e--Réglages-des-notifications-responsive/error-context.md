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
        - button "Notifications, 13 non lues" [ref=f5e26] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e30]: "13"
        - button "Fatou Mbaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: FM
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - generic [ref=f5e40]:
          - link "Mon profil" [ref=f5e42] [cursor=pointer]:
            - /url: /profile
          - generic [ref=f5e48]:
            - heading "Préférences de notification" [level=1] [ref=f5e49]
            - paragraph [ref=f5e50]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
        - region [ref=f5e51]:
          - heading "Avis facultatifs" [level=2] [ref=f5e52]
          - paragraph [ref=f5e56]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
          - generic [ref=f5e58]:
            - generic [ref=f5e59]: Recevoir les rappels et nouveautés facultatifs
            - generic [ref=f5e61]:
              - generic [aria-hidden] [ref=f5e62]: Activé
              - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=f5e63] [cursor=pointer]
        - region [ref=f5e65]:
          - heading "Sur cet appareil" [level=2] [ref=f5e66]
          - status [ref=f5e69]:
            - generic [ref=f5e75]:
              - paragraph [ref=f5e76]: Refusées dans le navigateur
              - paragraph [ref=f5e77]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
          - paragraph [ref=f5e78]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
        - region [ref=f5e79]:
          - generic [ref=f5e80]:
            - heading "Vous choisissez" [level=2] [ref=f5e81]
            - paragraph [ref=f5e82]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=f5e83]:
            - generic [ref=f5e88]:
              - paragraph [ref=f5e89]: Emails non disponibles
              - generic [ref=f5e90]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=f5e92] [cursor=pointer]:
              - /url: /profile
          - region [ref=f5e94]:
            - generic [ref=f5e101]:
              - heading "Rappels avant l’événement" [level=3] [ref=f5e102]
              - paragraph [ref=f5e103]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=f5e104]:
              - listitem [ref=f5e105]:
                - generic [ref=f5e107]:
                  - generic [ref=f5e108]: Application
                  - generic [ref=f5e110]:
                    - generic [aria-hidden] [ref=f5e111]: Activé
                    - switch "Application" [checked] [ref=f5e112] [cursor=pointer]
              - listitem [ref=f5e114]:
                - generic [ref=f5e116]:
                  - generic [ref=f5e117]: SMS
                  - generic [ref=f5e119]:
                    - generic [aria-hidden] [ref=f5e120]: Désactivé
                    - switch "SMS" [ref=f5e121] [cursor=pointer]
              - listitem [ref=f5e123]:
                - generic [ref=f5e125]:
                  - generic [ref=f5e126]:
                    - generic [ref=f5e127]: Email
                    - paragraph [ref=f5e128]: Adresse email non vérifiée
                  - generic [ref=f5e129]:
                    - generic [aria-hidden] [ref=f5e130]: Désactivé
                    - switch "Email" [disabled] [ref=f5e131]
              - listitem [ref=f5e133]:
                - generic [ref=f5e135]:
                  - generic [ref=f5e136]: Notifications du téléphone
                  - generic [ref=f5e138]:
                    - generic [aria-hidden] [ref=f5e139]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e140] [cursor=pointer]
          - region [ref=f5e142]:
            - generic [ref=f5e147]:
              - heading "Rappels de mes favoris" [level=3] [ref=f5e148]
              - paragraph [ref=f5e149]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
            - list [ref=f5e150]:
              - listitem [ref=f5e151]:
                - generic [ref=f5e153]:
                  - generic [ref=f5e154]: Cloche et notification du téléphone
                  - generic [ref=f5e156]:
                    - generic [aria-hidden] [ref=f5e157]: Activé
                    - switch "Cloche et notification du téléphone" [checked] [ref=f5e158] [cursor=pointer]
          - region [ref=f5e160]:
            - generic [ref=f5e168]:
              - heading "Reprise d’un événement" [level=3] [ref=f5e169]
              - paragraph [ref=f5e170]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=f5e171]:
              - listitem [ref=f5e172]:
                - generic [ref=f5e174]:
                  - generic [ref=f5e175]: Application
                  - generic [ref=f5e177]:
                    - generic [aria-hidden] [ref=f5e178]: Activé
                    - switch "Application" [checked] [ref=f5e179] [cursor=pointer]
              - listitem [ref=f5e181]:
                - generic [ref=f5e183]:
                  - generic [ref=f5e184]: SMS
                  - generic [ref=f5e186]:
                    - generic [aria-hidden] [ref=f5e187]: Activé
                    - switch "SMS" [checked] [ref=f5e188] [cursor=pointer]
              - listitem [ref=f5e190]:
                - generic [ref=f5e192]:
                  - generic [ref=f5e193]:
                    - generic [ref=f5e194]: Email
                    - paragraph [ref=f5e195]: Adresse email non vérifiée
                  - generic [ref=f5e196]:
                    - generic [aria-hidden] [ref=f5e197]: Désactivé
                    - switch "Email" [disabled] [ref=f5e198]
              - listitem [ref=f5e200]:
                - generic [ref=f5e202]:
                  - generic [ref=f5e203]: Notifications du téléphone
                  - generic [ref=f5e205]:
                    - generic [aria-hidden] [ref=f5e206]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e207] [cursor=pointer]
          - region [ref=f5e209]:
            - generic [ref=f5e217]:
              - heading "Après l’événement" [level=3] [ref=f5e218]
              - paragraph [ref=f5e219]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=f5e220]:
              - listitem [ref=f5e221]:
                - generic [ref=f5e223]:
                  - generic [ref=f5e224]: Application
                  - generic [ref=f5e226]:
                    - generic [aria-hidden] [ref=f5e227]: Activé
                    - switch "Application" [checked] [ref=f5e228] [cursor=pointer]
              - listitem [ref=f5e230]:
                - generic [ref=f5e232]:
                  - generic [ref=f5e233]: SMS
                  - generic [ref=f5e235]:
                    - generic [aria-hidden] [ref=f5e236]: Activé
                    - switch "SMS" [checked] [ref=f5e237] [cursor=pointer]
              - listitem [ref=f5e239]:
                - generic [ref=f5e241]:
                  - generic [ref=f5e242]:
                    - generic [ref=f5e243]: Email
                    - paragraph [ref=f5e244]: Adresse email non vérifiée
                  - generic [ref=f5e245]:
                    - generic [aria-hidden] [ref=f5e246]: Désactivé
                    - switch "Email" [disabled] [ref=f5e247]
              - listitem [ref=f5e249]:
                - generic [ref=f5e251]:
                  - generic [ref=f5e252]: Notifications du téléphone
                  - generic [ref=f5e254]:
                    - generic [aria-hidden] [ref=f5e255]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e256] [cursor=pointer]
          - region [ref=f5e258]:
            - generic [ref=f5e264]:
              - heading "Nouveautés d’Event Village" [level=3] [ref=f5e265]
              - paragraph [ref=f5e266]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
            - list [ref=f5e267]:
              - listitem [ref=f5e268]:
                - generic [ref=f5e270]:
                  - generic [ref=f5e271]: Application
                  - generic [ref=f5e273]:
                    - generic [aria-hidden] [ref=f5e274]: Activé
                    - switch "Application" [checked] [ref=f5e275] [cursor=pointer]
              - listitem [ref=f5e277]:
                - generic [ref=f5e279]:
                  - generic [ref=f5e280]: SMS
                  - generic [ref=f5e282]:
                    - generic [aria-hidden] [ref=f5e283]: Activé
                    - switch "SMS" [checked] [ref=f5e284] [cursor=pointer]
              - listitem [ref=f5e286]:
                - generic [ref=f5e288]:
                  - generic [ref=f5e289]:
                    - generic [ref=f5e290]: Email
                    - paragraph [ref=f5e291]: Adresse email non vérifiée
                  - generic [ref=f5e292]:
                    - generic [aria-hidden] [ref=f5e293]: Désactivé
                    - switch "Email" [disabled] [ref=f5e294]
              - listitem [ref=f5e296]:
                - generic [ref=f5e298]:
                  - generic [ref=f5e299]: Notifications du téléphone
                  - generic [ref=f5e301]:
                    - generic [aria-hidden] [ref=f5e302]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e303] [cursor=pointer]
          - region [ref=f5e305]:
            - generic [ref=f5e313]:
              - heading "Messages des organisateurs" [level=3] [ref=f5e314]
              - paragraph [ref=f5e315]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
            - list [ref=f5e316]:
              - listitem [ref=f5e317]:
                - generic [ref=f5e319]:
                  - generic [ref=f5e320]: Application
                  - generic [ref=f5e322]:
                    - generic [aria-hidden] [ref=f5e323]: Activé
                    - switch "Application" [checked] [ref=f5e324] [cursor=pointer]
              - listitem [ref=f5e326]:
                - generic [ref=f5e328]:
                  - generic [ref=f5e329]: SMS
                  - generic [ref=f5e331]:
                    - generic [aria-hidden] [ref=f5e332]: Activé
                    - switch "SMS" [checked] [ref=f5e333] [cursor=pointer]
              - listitem [ref=f5e335]:
                - generic [ref=f5e337]:
                  - generic [ref=f5e338]:
                    - generic [ref=f5e339]: Email
                    - paragraph [ref=f5e340]: Adresse email non vérifiée
                  - generic [ref=f5e341]:
                    - generic [aria-hidden] [ref=f5e342]: Désactivé
                    - switch "Email" [disabled] [ref=f5e343]
              - listitem [ref=f5e345]:
                - generic [ref=f5e347]:
                  - generic [ref=f5e348]: Notifications du téléphone
                  - generic [ref=f5e350]:
                    - generic [aria-hidden] [ref=f5e351]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f5e352] [cursor=pointer]
        - region [ref=f5e354]:
          - generic [ref=f5e360]:
            - heading "Toujours envoyées" [level=2] [ref=f5e361]
            - paragraph [ref=f5e362]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=f5e363]:
            - listitem [ref=f5e364]: Codes de connexion
            - listitem [ref=f5e368]: Confirmations d’achat et reçus
            - listitem [ref=f5e372]: Billets transférés
            - listitem [ref=f5e376]: Annulations
            - listitem [ref=f5e380]: Remboursements
            - listitem [ref=f5e384]: Sécurité du compte
            - listitem [ref=f5e388]: Changements de date ou de lieu
            - listitem [ref=f5e392]: Suspension d’un événement
  - contentinfo [ref=f5e397]:
    - heading "Pied de page" [level=2] [ref=f5e398]
    - generic [ref=f5e399]:
      - generic [ref=f5e400]:
        - paragraph [ref=f5e401]: Event Village
        - paragraph [ref=f5e402]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e403]:
        - paragraph [ref=f5e404]: Sortir
        - list [ref=f5e405]:
          - listitem [ref=f5e406]:
            - link "Explorer les événements" [ref=f5e407] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e408]:
            - link "Aujourd’hui" [ref=f5e409] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e410]:
            - link "Ce week-end" [ref=f5e411] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e412]:
            - link "Événements gratuits" [ref=f5e413] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e414]:
        - paragraph [ref=f5e415]: Services
        - list [ref=f5e416]:
          - listitem [ref=f5e417]:
            - link "Billetterie" [ref=f5e418] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e419]:
            - link "Salles de fête" [ref=f5e420] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e421]:
            - link "Restaurants et tables" [ref=f5e422] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e423]:
        - paragraph [ref=f5e424]: Mon compte
        - list [ref=f5e425]:
          - listitem [ref=f5e426]:
            - link "Mes billets" [ref=f5e427] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e428]:
            - link "Mes commandes" [ref=f5e429] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e430]:
            - link "Notifications" [ref=f5e431] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e432]:
            - link "Mon profil" [ref=f5e433] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e434]:
        - paragraph [ref=f5e435]: Professionnels
        - list [ref=f5e436]:
          - listitem [ref=f5e437]:
            - link "Vendre mes billets" [ref=f5e438] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e439]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e440] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e441]:
        - paragraph [ref=f5e442]: Event Village
        - list [ref=f5e443]:
          - listitem [ref=f5e444]:
            - link "Aide et contact" [ref=f5e445] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e446]:
            - link "Conditions générales" [ref=f5e447] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e448]:
            - link "Confidentialité" [ref=f5e449] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e450]:
            - link "Mentions légales" [ref=f5e451] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e452]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e453]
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