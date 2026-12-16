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
        - generic [ref=f5e51]:
          - heading "Mon profil" [level=1] [ref=f5e52]
          - paragraph [ref=f5e53]: Vos coordonnées, vos préférences et la sécurité de votre compte.
        - region [ref=f5e54]:
          - generic [ref=f5e55]:
            - generic [aria-hidden] [ref=f5e56]: FM
            - button "Choisir une photo" [ref=f5e58] [cursor=pointer]
            - paragraph [ref=f5e64]: JPEG, PNG ou WebP, 2 Mo au plus.
          - generic [ref=f5e65]:
            - heading "Fatou Mbaye" [level=2] [ref=f5e66]
            - generic [ref=f5e67]:
              - generic [ref=f5e68]:
                - term [ref=f5e69]:
                  - generic [ref=f5e72]: Téléphone
                - definition [ref=f5e73]: +221 70 000 01 05
              - generic [ref=f5e74]:
                - term [ref=f5e75]:
                  - generic [ref=f5e79]: Email
                - definition [ref=f5e80]: fatou.mbaye@demo.eventvillage.local
              - generic [ref=f5e81]:
                - term [ref=f5e82]:
                  - generic [ref=f5e86]: "Rôle :"
                - definition [ref=f5e87]: Client
              - generic [ref=f5e88]:
                - term [ref=f5e89]:
                  - generic [ref=f5e93]: Statut du compte
                - definition [ref=f5e94]: Compte actif
        - region [ref=f5e95]:
          - heading "Votre année 2026" [level=2] [ref=f5e96]
          - generic [ref=f5e97]:
            - generic [ref=f5e98]:
              - term [ref=f5e99]: Ce mois-ci
              - definition [ref=f5e100]: 40 425 F CFA
              - definition [ref=f5e101]: dépensés
            - generic [ref=f5e102]:
              - term [ref=f5e103]: Cette année
              - definition [ref=f5e104]: 40 425 F CFA
              - definition [ref=f5e105]: dépensés
            - generic [ref=f5e106]:
              - term [ref=f5e107]: Sorties cette année
              - definition [ref=f5e108]: 2 sorties
        - region [ref=f5e109]:
          - heading "Mes informations" [level=2] [ref=f5e110]
          - generic [ref=f5e111]:
            - generic [ref=f5e112]:
              - generic [ref=f5e113]:
                - generic [ref=f5e114]: Prénom
                - textbox "Prénom" [ref=f5e116]: Fatou
              - generic [ref=f5e117]:
                - generic [ref=f5e118]: Nom
                - textbox "Nom" [ref=f5e120]: Mbaye
            - generic [ref=f5e121]:
              - generic [ref=f5e122]: Adresse email
              - textbox "Adresse email" [ref=f5e124]: fatou.mbaye.pro@demo.eventvillage.local
              - paragraph [ref=f5e125]: "Recommandé : recevez vos billets et confirmations par email"
            - status [ref=f5e126]:
              - generic [ref=f5e132]:
                - paragraph [ref=f5e133]: Adresse email non vérifiée
                - generic [ref=f5e134]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
              - button "Recevoir le lien de vérification" [ref=f5e136] [cursor=pointer]
            - button "Enregistrer le profil" [ref=f5e142] [cursor=pointer]
          - generic [ref=f5e149]:
            - generic [ref=f5e150]:
              - paragraph [ref=f5e151]: Numéro de téléphone
              - paragraph [ref=f5e152]: Un code envoyé au nouveau numéro confirme le changement.
            - button "Changer de numéro" [ref=f5e153] [cursor=pointer]
          - generic [ref=f5e155]:
            - generic [ref=f5e156]:
              - paragraph [ref=f5e157]: Mot de passe
              - paragraph [ref=f5e158]: Les autres appareils seront déconnectés.
            - button "Changer de mot de passe" [ref=f5e159] [cursor=pointer]
        - region [ref=f5e161]:
          - heading "Mon activité" [level=2] [ref=f5e162]
          - list [ref=f5e163]:
            - listitem [ref=f5e164]:
              - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=f5e165] [cursor=pointer]:
                - /url: /tickets
                - generic [ref=f5e170]:
                  - generic [ref=f5e171]: Mes billets
                  - generic [ref=f5e172]: Vos billets, leur QR code et vos transferts
            - listitem [ref=f5e175]:
              - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=f5e176] [cursor=pointer]:
                - /url: /profile/favoris
                - generic [ref=f5e181]:
                  - generic [ref=f5e182]: Mes favoris
                  - generic [ref=f5e183]: Les événements que vous avez gardés avec le cœur
            - listitem [ref=f5e186]:
              - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=f5e187] [cursor=pointer]:
                - /url: /profile/payments
                - generic [ref=f5e192]:
                  - generic [ref=f5e193]: Mes paiements
                  - generic [ref=f5e194]: L’historique de vos paiements et de vos remboursements
            - listitem [ref=f5e197]:
              - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=f5e198] [cursor=pointer]:
                - /url: /wallet
                - generic [ref=f5e204]:
                  - generic [ref=f5e205]: Portefeuille de parrainage
                  - generic [ref=f5e206]: Vos gains de parrainage et vos demandes de retrait
        - region [ref=f5e209]:
          - heading "Préférences" [level=2] [ref=f5e210]
          - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=f5e211] [cursor=pointer]:
            - /url: /profile/notifications
            - generic [ref=f5e217]:
              - generic [ref=f5e218]: Préférences de notification
              - generic [ref=f5e219]: Rappels, changements d’événement, SMS et notifications sur cet appareil
          - generic [ref=f5e222]:
            - heading "Affichage" [level=3] [ref=f5e223]
            - group "Affichage" [ref=f5e224]:
              - button "Clair" [pressed] [ref=f5e225] [cursor=pointer]
              - button "Sombre" [ref=f5e233] [cursor=pointer]
              - button "Système" [ref=f5e237] [cursor=pointer]
        - region [ref=f5e241]:
          - generic [ref=f5e247]:
            - heading "Sécurité" [level=2] [ref=f5e248]
            - paragraph [ref=f5e249]: « Se déconnecter » ferme seulement cet appareil.
          - button "Se déconnecter" [ref=f5e250] [cursor=pointer]
          - button "Déconnecter tous mes appareils" [ref=f5e256] [cursor=pointer]
          - button "Supprimer mon compte" [ref=f5e262] [cursor=pointer]
  - contentinfo [ref=f5e269]:
    - heading "Pied de page" [level=2] [ref=f5e270]
    - generic [ref=f5e271]:
      - generic [ref=f5e272]:
        - paragraph [ref=f5e273]: Event Village
        - paragraph [ref=f5e274]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e275]:
        - paragraph [ref=f5e276]: Sortir
        - list [ref=f5e277]:
          - listitem [ref=f5e278]:
            - link "Explorer" [ref=f5e279] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e280]:
            - link "Ce week-end" [ref=f5e281] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e282]:
            - link "Gratuits" [ref=f5e283] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e284]:
        - paragraph [ref=f5e285]: Réserver
        - list [ref=f5e286]:
          - listitem [ref=f5e287]:
            - link "Salles de fête" [ref=f5e288] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e289]:
            - link "Restaurants et tables" [ref=f5e290] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e291]:
        - paragraph [ref=f5e292]: Professionnels
        - list [ref=f5e293]:
          - listitem [ref=f5e294]:
            - link "Vendre mes billets" [ref=f5e295] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e296]:
            - link "Proposer ma salle" [ref=f5e297] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e298]:
        - paragraph [ref=f5e299]: Aide
        - list [ref=f5e300]:
          - listitem [ref=f5e301]:
            - link "Aide et contact" [ref=f5e302] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e304]:
            - link "Conditions" [ref=f5e305] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e306]:
            - link "Confidentialité" [ref=f5e307] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e308]:
            - link "Mentions légales" [ref=f5e309] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e310]:
      - generic [ref=f5e311]: © Event Village 2026
  - alert [ref=f5e312]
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
      |                                                                                        ^ Error: contrôles responsive de profil (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```