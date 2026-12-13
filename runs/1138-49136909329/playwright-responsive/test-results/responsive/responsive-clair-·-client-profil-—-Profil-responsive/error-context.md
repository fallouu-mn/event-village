# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> profil — Profil
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de profil (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - generic [ref=f5e30]: "13"
        - button "Fatou Mbaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: FM
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - generic [ref=f5e42]:
          - heading "Mon profil" [level=1] [ref=f5e43]
          - paragraph [ref=f5e44]: Vos coordonnées, vos préférences et la sécurité de votre compte.
        - region [ref=f5e45]:
          - generic [ref=f5e46]:
            - generic [aria-hidden] [ref=f5e47]: FM
            - button "Choisir une photo" [ref=f5e49] [cursor=pointer]
            - paragraph [ref=f5e55]: JPEG, PNG ou WebP, 2 Mo au plus.
          - generic [ref=f5e56]:
            - heading "Fatou Mbaye" [level=2] [ref=f5e57]
            - generic [ref=f5e58]:
              - generic [ref=f5e59]:
                - term [ref=f5e60]:
                  - generic [ref=f5e63]: Téléphone
                - definition [ref=f5e64]: +221 70 000 01 05
              - generic [ref=f5e65]:
                - term [ref=f5e66]:
                  - generic [ref=f5e70]: Email
                - definition [ref=f5e71]: fatou.mbaye@demo.eventvillage.local
              - generic [ref=f5e72]:
                - term [ref=f5e73]:
                  - generic [ref=f5e77]: "Rôle :"
                - definition [ref=f5e78]: Client
              - generic [ref=f5e79]:
                - term [ref=f5e80]:
                  - generic [ref=f5e84]: Statut du compte
                - definition [ref=f5e85]: Compte actif
        - region [ref=f5e86]:
          - heading "Votre année 2026" [level=2] [ref=f5e87]
          - generic [ref=f5e88]:
            - generic [ref=f5e89]:
              - term [ref=f5e90]: Ce mois-ci
              - definition [ref=f5e91]: 40 425 F CFA
              - definition [ref=f5e92]: dépensés
            - generic [ref=f5e93]:
              - term [ref=f5e94]: Cette année
              - definition [ref=f5e95]: 40 425 F CFA
              - definition [ref=f5e96]: dépensés
            - generic [ref=f5e97]:
              - term [ref=f5e98]: Sorties cette année
              - definition [ref=f5e99]: 2 sorties
        - region [ref=f5e100]:
          - heading "Mes informations" [level=2] [ref=f5e101]
          - generic [ref=f5e102]:
            - generic [ref=f5e103]:
              - generic [ref=f5e104]:
                - generic [ref=f5e105]: Prénom
                - textbox "Prénom" [ref=f5e107]: Fatou
              - generic [ref=f5e108]:
                - generic [ref=f5e109]: Nom
                - textbox "Nom" [ref=f5e111]: Mbaye
            - generic [ref=f5e112]:
              - generic [ref=f5e113]: Adresse email
              - textbox "Adresse email" [ref=f5e115]: fatou.mbaye.pro@demo.eventvillage.local
              - paragraph [ref=f5e116]: "Recommandé : recevez vos billets et confirmations par email"
            - status [ref=f5e117]:
              - generic [ref=f5e123]:
                - paragraph [ref=f5e124]: Adresse email non vérifiée
                - generic [ref=f5e125]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
              - button "Recevoir le lien de vérification" [ref=f5e127] [cursor=pointer]
            - button "Enregistrer le profil" [ref=f5e133] [cursor=pointer]
          - generic [ref=f5e140]:
            - generic [ref=f5e141]:
              - paragraph [ref=f5e142]: Numéro de téléphone
              - paragraph [ref=f5e143]: Un code envoyé au nouveau numéro confirme le changement.
            - button "Changer de numéro" [ref=f5e144] [cursor=pointer]
          - generic [ref=f5e146]:
            - generic [ref=f5e147]:
              - paragraph [ref=f5e148]: Mot de passe
              - paragraph [ref=f5e149]: Les autres appareils seront déconnectés.
            - button "Changer de mot de passe" [ref=f5e150] [cursor=pointer]
        - region [ref=f5e152]:
          - heading "Mon activité" [level=2] [ref=f5e153]
          - list [ref=f5e154]:
            - listitem [ref=f5e155]:
              - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=f5e156] [cursor=pointer]:
                - /url: /tickets
                - generic [ref=f5e161]:
                  - generic [ref=f5e162]: Mes billets
                  - generic [ref=f5e163]: Vos billets, leur QR code et vos transferts
            - listitem [ref=f5e166]:
              - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=f5e167] [cursor=pointer]:
                - /url: /profile/favoris
                - generic [ref=f5e172]:
                  - generic [ref=f5e173]: Mes favoris
                  - generic [ref=f5e174]: Les événements que vous avez gardés avec le cœur
            - listitem [ref=f5e177]:
              - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=f5e178] [cursor=pointer]:
                - /url: /profile/payments
                - generic [ref=f5e183]:
                  - generic [ref=f5e184]: Mes paiements
                  - generic [ref=f5e185]: L’historique de vos paiements et de vos remboursements
            - listitem [ref=f5e188]:
              - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=f5e189] [cursor=pointer]:
                - /url: /wallet
                - generic [ref=f5e195]:
                  - generic [ref=f5e196]: Portefeuille de parrainage
                  - generic [ref=f5e197]: Vos gains de parrainage et vos demandes de retrait
        - region [ref=f5e200]:
          - heading "Préférences" [level=2] [ref=f5e201]
          - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=f5e202] [cursor=pointer]:
            - /url: /profile/notifications
            - generic [ref=f5e208]:
              - generic [ref=f5e209]: Préférences de notification
              - generic [ref=f5e210]: Rappels, changements d’événement, SMS et notifications sur cet appareil
          - generic [ref=f5e213]:
            - heading "Affichage" [level=3] [ref=f5e214]
            - group "Affichage" [ref=f5e215]:
              - button "Clair" [pressed] [ref=f5e216] [cursor=pointer]
              - button "Sombre" [ref=f5e224] [cursor=pointer]
              - button "Système" [ref=f5e228] [cursor=pointer]
        - region [ref=f5e232]:
          - generic [ref=f5e238]:
            - heading "Sécurité" [level=2] [ref=f5e239]
            - paragraph [ref=f5e240]: « Se déconnecter » ferme seulement cet appareil.
          - button "Se déconnecter" [ref=f5e241] [cursor=pointer]
          - button "Déconnecter tous mes appareils" [ref=f5e247] [cursor=pointer]
          - button "Supprimer mon compte" [ref=f5e253] [cursor=pointer]
  - contentinfo [ref=f5e260]:
    - heading "Pied de page" [level=2] [ref=f5e261]
    - generic [ref=f5e262]:
      - generic [ref=f5e263]:
        - paragraph [ref=f5e264]: Event Village
        - paragraph [ref=f5e265]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e266]:
        - paragraph [ref=f5e267]: Sortir
        - list [ref=f5e268]:
          - listitem [ref=f5e269]:
            - link "Explorer les événements" [ref=f5e270] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e271]:
            - link "Aujourd’hui" [ref=f5e272] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e273]:
            - link "Ce week-end" [ref=f5e274] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e275]:
            - link "Événements gratuits" [ref=f5e276] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e277]:
        - paragraph [ref=f5e278]: Services
        - list [ref=f5e279]:
          - listitem [ref=f5e280]:
            - link "Billetterie" [ref=f5e281] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e282]:
            - link "Salles de fête" [ref=f5e283] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e284]:
            - link "Restaurants et tables" [ref=f5e285] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e286]:
        - paragraph [ref=f5e287]: Mon compte
        - list [ref=f5e288]:
          - listitem [ref=f5e289]:
            - link "Mes billets" [ref=f5e290] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e291]:
            - link "Mes commandes" [ref=f5e292] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e293]:
            - link "Notifications" [ref=f5e294] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e295]:
            - link "Mon profil" [ref=f5e296] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e297]:
        - paragraph [ref=f5e298]: Professionnels
        - list [ref=f5e299]:
          - listitem [ref=f5e300]:
            - link "Vendre mes billets" [ref=f5e301] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e302]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e303] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e304]:
        - paragraph [ref=f5e305]: Event Village
        - list [ref=f5e306]:
          - listitem [ref=f5e307]:
            - link "Aide et contact" [ref=f5e308] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e309]:
            - link "Conditions générales" [ref=f5e310] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e311]:
            - link "Confidentialité" [ref=f5e312] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e313]:
            - link "Mentions légales" [ref=f5e314] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e315]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e316]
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
      |                                                                                        ^ Error: contrôles responsive de profil (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```