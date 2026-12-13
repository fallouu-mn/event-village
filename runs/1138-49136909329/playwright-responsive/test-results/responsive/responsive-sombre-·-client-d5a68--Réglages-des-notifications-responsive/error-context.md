# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> profil-notifications — Réglages des notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil-notifications (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
        - button "Notifications, 13 non lues" [ref=f2e26] [cursor=pointer]:
          - generic [ref=f2e30]: "13"
        - button "Fatou Mbaye" [ref=f2e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e33]: FM
    - main [ref=f2e37]:
      - generic [ref=f2e39]:
        - generic [ref=f2e40]:
          - link "Mon profil" [ref=f2e42] [cursor=pointer]:
            - /url: /profile
          - generic [ref=f2e48]:
            - heading "Préférences de notification" [level=1] [ref=f2e49]
            - paragraph [ref=f2e50]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
        - region [ref=f2e51]:
          - heading "Avis facultatifs" [level=2] [ref=f2e52]
          - paragraph [ref=f2e56]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
          - generic [ref=f2e58]:
            - generic [ref=f2e59]: Recevoir les rappels et nouveautés facultatifs
            - generic [ref=f2e61]:
              - generic [aria-hidden] [ref=f2e62]: Activé
              - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=f2e63] [cursor=pointer]
        - region [ref=f2e66]:
          - heading "Sur cet appareil" [level=2] [ref=f2e67]
          - status [ref=f2e70]:
            - generic [ref=f2e76]:
              - paragraph [ref=f2e77]: Refusées dans le navigateur
              - paragraph [ref=f2e78]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
          - paragraph [ref=f2e79]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
        - region [ref=f2e80]:
          - generic [ref=f2e81]:
            - heading "Vous choisissez" [level=2] [ref=f2e82]
            - paragraph [ref=f2e83]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=f2e84]:
            - generic [ref=f2e89]:
              - paragraph [ref=f2e90]: Emails non disponibles
              - generic [ref=f2e91]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=f2e93] [cursor=pointer]:
              - /url: /profile
          - region [ref=f2e95]:
            - generic [ref=f2e102]:
              - heading "Rappels avant l’événement" [level=3] [ref=f2e103]
              - paragraph [ref=f2e104]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=f2e105]:
              - listitem [ref=f2e106]:
                - generic [ref=f2e108]:
                  - generic [ref=f2e109]: Application
                  - generic [ref=f2e111]:
                    - generic [aria-hidden] [ref=f2e112]: Activé
                    - switch "Application" [checked] [ref=f2e113] [cursor=pointer]
              - listitem [ref=f2e116]:
                - generic [ref=f2e118]:
                  - generic [ref=f2e119]: SMS
                  - generic [ref=f2e121]:
                    - generic [aria-hidden] [ref=f2e122]: Désactivé
                    - switch "SMS" [ref=f2e123] [cursor=pointer]
              - listitem [ref=f2e126]:
                - generic [ref=f2e128]:
                  - generic [ref=f2e129]:
                    - generic [ref=f2e130]: Email
                    - paragraph [ref=f2e131]: Adresse email non vérifiée
                  - generic [ref=f2e132]:
                    - generic [aria-hidden] [ref=f2e133]: Désactivé
                    - switch "Email" [disabled] [ref=f2e134]
              - listitem [ref=f2e137]:
                - generic [ref=f2e139]:
                  - generic [ref=f2e140]: Notifications du téléphone
                  - generic [ref=f2e142]:
                    - generic [aria-hidden] [ref=f2e143]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e144] [cursor=pointer]
          - region [ref=f2e147]:
            - generic [ref=f2e152]:
              - heading "Rappels de mes favoris" [level=3] [ref=f2e153]
              - paragraph [ref=f2e154]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
            - list [ref=f2e155]:
              - listitem [ref=f2e156]:
                - generic [ref=f2e158]:
                  - generic [ref=f2e159]: Cloche et notification du téléphone
                  - generic [ref=f2e161]:
                    - generic [aria-hidden] [ref=f2e162]: Activé
                    - switch "Cloche et notification du téléphone" [checked] [ref=f2e163] [cursor=pointer]
          - region [ref=f2e166]:
            - generic [ref=f2e174]:
              - heading "Reprise d’un événement" [level=3] [ref=f2e175]
              - paragraph [ref=f2e176]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=f2e177]:
              - listitem [ref=f2e178]:
                - generic [ref=f2e180]:
                  - generic [ref=f2e181]: Application
                  - generic [ref=f2e183]:
                    - generic [aria-hidden] [ref=f2e184]: Activé
                    - switch "Application" [checked] [ref=f2e185] [cursor=pointer]
              - listitem [ref=f2e188]:
                - generic [ref=f2e190]:
                  - generic [ref=f2e191]: SMS
                  - generic [ref=f2e193]:
                    - generic [aria-hidden] [ref=f2e194]: Activé
                    - switch "SMS" [checked] [ref=f2e195] [cursor=pointer]
              - listitem [ref=f2e198]:
                - generic [ref=f2e200]:
                  - generic [ref=f2e201]:
                    - generic [ref=f2e202]: Email
                    - paragraph [ref=f2e203]: Adresse email non vérifiée
                  - generic [ref=f2e204]:
                    - generic [aria-hidden] [ref=f2e205]: Désactivé
                    - switch "Email" [disabled] [ref=f2e206]
              - listitem [ref=f2e209]:
                - generic [ref=f2e211]:
                  - generic [ref=f2e212]: Notifications du téléphone
                  - generic [ref=f2e214]:
                    - generic [aria-hidden] [ref=f2e215]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e216] [cursor=pointer]
          - region [ref=f2e219]:
            - generic [ref=f2e227]:
              - heading "Après l’événement" [level=3] [ref=f2e228]
              - paragraph [ref=f2e229]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=f2e230]:
              - listitem [ref=f2e231]:
                - generic [ref=f2e233]:
                  - generic [ref=f2e234]: Application
                  - generic [ref=f2e236]:
                    - generic [aria-hidden] [ref=f2e237]: Activé
                    - switch "Application" [checked] [ref=f2e238] [cursor=pointer]
              - listitem [ref=f2e241]:
                - generic [ref=f2e243]:
                  - generic [ref=f2e244]: SMS
                  - generic [ref=f2e246]:
                    - generic [aria-hidden] [ref=f2e247]: Activé
                    - switch "SMS" [checked] [ref=f2e248] [cursor=pointer]
              - listitem [ref=f2e251]:
                - generic [ref=f2e253]:
                  - generic [ref=f2e254]:
                    - generic [ref=f2e255]: Email
                    - paragraph [ref=f2e256]: Adresse email non vérifiée
                  - generic [ref=f2e257]:
                    - generic [aria-hidden] [ref=f2e258]: Désactivé
                    - switch "Email" [disabled] [ref=f2e259]
              - listitem [ref=f2e262]:
                - generic [ref=f2e264]:
                  - generic [ref=f2e265]: Notifications du téléphone
                  - generic [ref=f2e267]:
                    - generic [aria-hidden] [ref=f2e268]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e269] [cursor=pointer]
          - region [ref=f2e272]:
            - generic [ref=f2e278]:
              - heading "Nouveautés d’Event Village" [level=3] [ref=f2e279]
              - paragraph [ref=f2e280]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
            - list [ref=f2e281]:
              - listitem [ref=f2e282]:
                - generic [ref=f2e284]:
                  - generic [ref=f2e285]: Application
                  - generic [ref=f2e287]:
                    - generic [aria-hidden] [ref=f2e288]: Activé
                    - switch "Application" [checked] [ref=f2e289] [cursor=pointer]
              - listitem [ref=f2e292]:
                - generic [ref=f2e294]:
                  - generic [ref=f2e295]: SMS
                  - generic [ref=f2e297]:
                    - generic [aria-hidden] [ref=f2e298]: Activé
                    - switch "SMS" [checked] [ref=f2e299] [cursor=pointer]
              - listitem [ref=f2e302]:
                - generic [ref=f2e304]:
                  - generic [ref=f2e305]:
                    - generic [ref=f2e306]: Email
                    - paragraph [ref=f2e307]: Adresse email non vérifiée
                  - generic [ref=f2e308]:
                    - generic [aria-hidden] [ref=f2e309]: Désactivé
                    - switch "Email" [disabled] [ref=f2e310]
              - listitem [ref=f2e313]:
                - generic [ref=f2e315]:
                  - generic [ref=f2e316]: Notifications du téléphone
                  - generic [ref=f2e318]:
                    - generic [aria-hidden] [ref=f2e319]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e320] [cursor=pointer]
          - region [ref=f2e323]:
            - generic [ref=f2e331]:
              - heading "Messages des organisateurs" [level=3] [ref=f2e332]
              - paragraph [ref=f2e333]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
            - list [ref=f2e334]:
              - listitem [ref=f2e335]:
                - generic [ref=f2e337]:
                  - generic [ref=f2e338]: Application
                  - generic [ref=f2e340]:
                    - generic [aria-hidden] [ref=f2e341]: Activé
                    - switch "Application" [checked] [ref=f2e342] [cursor=pointer]
              - listitem [ref=f2e345]:
                - generic [ref=f2e347]:
                  - generic [ref=f2e348]: SMS
                  - generic [ref=f2e350]:
                    - generic [aria-hidden] [ref=f2e351]: Activé
                    - switch "SMS" [checked] [ref=f2e352] [cursor=pointer]
              - listitem [ref=f2e355]:
                - generic [ref=f2e357]:
                  - generic [ref=f2e358]:
                    - generic [ref=f2e359]: Email
                    - paragraph [ref=f2e360]: Adresse email non vérifiée
                  - generic [ref=f2e361]:
                    - generic [aria-hidden] [ref=f2e362]: Désactivé
                    - switch "Email" [disabled] [ref=f2e363]
              - listitem [ref=f2e366]:
                - generic [ref=f2e368]:
                  - generic [ref=f2e369]: Notifications du téléphone
                  - generic [ref=f2e371]:
                    - generic [aria-hidden] [ref=f2e372]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=f2e373] [cursor=pointer]
        - region [ref=f2e376]:
          - generic [ref=f2e382]:
            - heading "Toujours envoyées" [level=2] [ref=f2e383]
            - paragraph [ref=f2e384]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=f2e385]:
            - listitem [ref=f2e386]: Codes de connexion
            - listitem [ref=f2e390]: Confirmations d’achat et reçus
            - listitem [ref=f2e394]: Billets transférés
            - listitem [ref=f2e398]: Annulations
            - listitem [ref=f2e402]: Remboursements
            - listitem [ref=f2e406]: Sécurité du compte
            - listitem [ref=f2e410]: Changements de date ou de lieu
            - listitem [ref=f2e414]: Suspension d’un événement
  - contentinfo [ref=f2e419]:
    - heading "Pied de page" [level=2] [ref=f2e420]
    - generic [ref=f2e421]:
      - generic [ref=f2e422]:
        - paragraph [ref=f2e423]: Event Village
        - paragraph [ref=f2e424]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e425]:
        - paragraph [ref=f2e426]: Sortir
        - list [ref=f2e427]:
          - listitem [ref=f2e428]:
            - link "Explorer les événements" [ref=f2e429] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e430]:
            - link "Aujourd’hui" [ref=f2e431] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e432]:
            - link "Ce week-end" [ref=f2e433] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e434]:
            - link "Événements gratuits" [ref=f2e435] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e436]:
        - paragraph [ref=f2e437]: Services
        - list [ref=f2e438]:
          - listitem [ref=f2e439]:
            - link "Billetterie" [ref=f2e440] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e441]:
            - link "Salles de fête" [ref=f2e442] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e443]:
            - link "Restaurants et tables" [ref=f2e444] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e445]:
        - paragraph [ref=f2e446]: Mon compte
        - list [ref=f2e447]:
          - listitem [ref=f2e448]:
            - link "Mes billets" [ref=f2e449] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e450]:
            - link "Mes commandes" [ref=f2e451] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e452]:
            - link "Notifications" [ref=f2e453] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e454]:
            - link "Mon profil" [ref=f2e455] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e456]:
        - paragraph [ref=f2e457]: Professionnels
        - list [ref=f2e458]:
          - listitem [ref=f2e459]:
            - link "Vendre mes billets" [ref=f2e460] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e461]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e462] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e463]:
        - paragraph [ref=f2e464]: Event Village
        - list [ref=f2e465]:
          - listitem [ref=f2e466]:
            - link "Aide et contact" [ref=f2e467] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e468]:
            - link "Conditions générales" [ref=f2e469] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e470]:
            - link "Confidentialité" [ref=f2e471] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e472]:
            - link "Mentions légales" [ref=f2e473] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e474]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e475]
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
      |                                                                                        ^ Error: contrôles responsive de profil-notifications (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```