# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> inscription-partenaire — Inscription de l’organisatrice
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de inscription-partenaire (clair)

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
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Menu principal
          - generic [ref=f5e19]:
            - link "Accueil" [ref=f5e20] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e25] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e30] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e34] [cursor=pointer]:
              - /url: /wallet
        - generic [ref=f5e39]:
          - paragraph [ref=f5e40]: Espaces professionnels
          - link "Devenir partenaire" [ref=f5e42] [cursor=pointer]:
            - /url: /partner/register
      - generic [ref=f5e48]:
        - link "Se connecter" [ref=f5e49] [cursor=pointer]:
          - /url: /login
        - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e55] [cursor=pointer]':
          - generic [ref=f5e56]: "Mode d'affichage :"
          - generic [ref=f5e57]: passer en mode sombre
    - generic [ref=f5e63]:
      - banner [ref=f5e64]:
        - link "Rechercher un événement…" [ref=f5e66] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e71]:
          - button "Notifications" [ref=f5e73] [cursor=pointer]
          - button "Mon compte" [ref=f5e78] [cursor=pointer]
      - main [ref=f5e84]:
        - generic [ref=f5e86]:
          - link "Event Village, accueil" [ref=f5e88] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e89]: Event Village
          - generic [ref=f5e94]:
            - generic [ref=f5e95]: Espace professionnel
            - heading "Devenir partenaire Event Village" [level=1] [ref=f5e102]
            - paragraph [ref=f5e103]: Publiez vos événements et vendez vos billets en ligne, avec des reversements par SamirPay. Votre dossier est vérifié par notre équipe avant l’ouverture de votre espace.
          - paragraph [ref=f5e104]: "Étape 1 sur 2 : votre dossier"
          - generic [ref=f5e105]:
            - region [ref=f5e106]:
              - heading "1. Votre structure" [level=2] [ref=f5e107]
              - generic [ref=f5e112]:
                - generic [ref=f5e113]:
                  - generic [ref=f5e115]:
                    - text: Raison sociale*
                    - generic [ref=f5e116]: (obligatoire)
                  - textbox "Raison sociale (obligatoire)" [ref=f5e117]:
                    - /placeholder: Nom légal de la société
                - generic [ref=f5e118]:
                  - generic [ref=f5e120]:
                    - text: Nom commercial (enseigne)*
                    - generic [ref=f5e121]: (obligatoire)
                  - textbox "Nom commercial (enseigne) (obligatoire)" [ref=f5e122]:
                    - /placeholder: Nom connu du public
                  - paragraph [ref=f5e123]: C’est le seul nom que voit le public. La raison sociale n’est jamais affichée.
              - group "Activités proposées (obligatoire)" [ref=f5e124]:
                - generic [ref=f5e125]:
                  - text: Activités proposées*
                  - generic [ref=f5e126]: (obligatoire)
                - paragraph [ref=f5e127]: Touchez une ou plusieurs activités.
                - generic [ref=f5e128]:
                  - button "Organisation d’événements et festivals" [pressed] [ref=f5e129] [cursor=pointer]
                  - button "Prestataire (son, lumière, scène)" [ref=f5e135] [cursor=pointer]
                  - button "Salle de fête et de réception Service pas encore ouvert" [ref=f5e139] [cursor=pointer]:
                    - generic [ref=f5e140]:
                      - generic [ref=f5e141]: Salle de fête et de réception
                      - generic [ref=f5e142]: Service pas encore ouvert
                  - button "Restaurant Service pas encore ouvert" [ref=f5e144] [cursor=pointer]:
                    - generic [ref=f5e145]:
                      - generic [ref=f5e146]: Restaurant
                      - generic [ref=f5e147]: Service pas encore ouvert
                  - button "Traiteur et buffet Service pas encore ouvert" [ref=f5e149] [cursor=pointer]:
                    - generic [ref=f5e150]:
                      - generic [ref=f5e151]: Traiteur et buffet
                      - generic [ref=f5e152]: Service pas encore ouvert
                  - button "Pâtisserie et desserts Service pas encore ouvert" [ref=f5e154] [cursor=pointer]:
                    - generic [ref=f5e155]:
                      - generic [ref=f5e156]: Pâtisserie et desserts
                      - generic [ref=f5e157]: Service pas encore ouvert
                  - button "Établissement alimentaire Service pas encore ouvert" [ref=f5e159] [cursor=pointer]:
                    - generic [ref=f5e160]:
                      - generic [ref=f5e161]: Établissement alimentaire
                      - generic [ref=f5e162]: Service pas encore ouvert
                  - button "Autre service événementiel" [ref=f5e164] [cursor=pointer]
              - generic [ref=f5e168]:
                - generic [ref=f5e169]:
                  - generic [ref=f5e170]:
                    - text: Présentation de votre structure*
                    - generic [ref=f5e171]: (obligatoire)
                  - generic [ref=f5e172]: 0 / 2000
                - textbox "Présentation de votre structure (obligatoire)" [ref=f5e173]
                - paragraph [ref=f5e174]: "10 caractères au moins : capacité d’accueil, prestations, spécialités."
              - generic [ref=f5e175]:
                - generic [ref=f5e176]:
                  - generic [ref=f5e178]:
                    - text: Adresse*
                    - generic [ref=f5e179]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f5e180]:
                    - /placeholder: Boulevard Martin Luther King
                - generic [ref=f5e181]:
                  - generic [ref=f5e183]:
                    - text: Ville*
                    - generic [ref=f5e184]: (obligatoire)
                  - textbox "Ville (obligatoire)" [ref=f5e185]:
                    - /placeholder: Dakar
                    - text: Dakar
              - generic [ref=f5e186]:
                - generic [ref=f5e187]:
                  - generic [ref=f5e188]: NINEA (facultatif)
                  - textbox "NINEA (facultatif)" [ref=f5e190]
                - generic [ref=f5e191]:
                  - generic [ref=f5e192]: RCCM (facultatif)
                  - textbox "RCCM (facultatif)" [ref=f5e194]
            - region [ref=f5e195]:
              - heading "2. Le gérant et le compte" [level=2] [ref=f5e196]
              - generic [ref=f5e200]:
                - generic [ref=f5e201]:
                  - generic [ref=f5e203]:
                    - text: Prénom*
                    - generic [ref=f5e204]: (obligatoire)
                  - textbox "Prénom (obligatoire)" [ref=f5e205]
                - generic [ref=f5e206]:
                  - generic [ref=f5e208]:
                    - text: Nom*
                    - generic [ref=f5e209]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f5e210]
                - generic [ref=f5e211]:
                  - generic [ref=f5e213]:
                    - text: Téléphone professionnel*
                    - generic [ref=f5e214]: (obligatoire)
                  - textbox "Téléphone professionnel (obligatoire)" [ref=f5e215]:
                    - /placeholder: 77 800 00 00
                  - paragraph [ref=f5e216]: Le code de vérification est envoyé à ce numéro. Il ne doit pas déjà servir à un compte.
                - generic [ref=f5e217]:
                  - generic [ref=f5e218]:
                    - generic [ref=f5e219]:
                      - text: Email*
                      - generic [ref=f5e220]: (obligatoire)
                    - generic [ref=f5e221]: obligatoire
                  - textbox "Email (obligatoire)" [ref=f5e222]:
                    - /placeholder: direction@etablissement.sn
                  - paragraph [ref=f5e223]: Vos confirmations et rapports y arrivent. Un lien de vérification vous est envoyé ; l’adresse ne reçoit rien d’autre tant qu’elle n’est pas vérifiée.
                - generic [ref=f5e224]:
                  - generic [ref=f5e226]:
                    - text: Mot de passe*
                    - generic [ref=f5e227]: (obligatoire)
                  - textbox "Mot de passe (obligatoire)" [ref=f5e228]
                - generic [ref=f5e229]:
                  - generic [ref=f5e231]:
                    - text: Confirmer le mot de passe*
                    - generic [ref=f5e232]: (obligatoire)
                  - textbox "Confirmer le mot de passe (obligatoire)" [ref=f5e233]
            - region [ref=f5e234]:
              - heading "3. Pièces justificatives" [level=2] [ref=f5e235]
              - paragraph [ref=f5e238]: Les deux pièces sont obligatoires. Elles sont rangées dans un espace privé, lues seulement par l’équipe qui valide votre dossier. PDF, JPEG, PNG ou WebP, 10 Mo au plus.
              - generic [ref=f5e239]:
                - generic [ref=f5e240]:
                  - generic [ref=f5e241]:
                    - text: Pièce d’identité du gérant*
                    - generic [ref=f5e242]: (obligatoire)
                  - paragraph [ref=f5e243]: CNI ou passeport en cours de validité.
                  - button "Pièce d’identité du gérant (obligatoire)" [ref=f5e244]
                - generic [ref=f5e245]:
                  - generic [ref=f5e246]:
                    - text: Document de l’entreprise*
                    - generic [ref=f5e247]: (obligatoire)
                  - paragraph [ref=f5e248]: Extrait RCCM ou attestation NINEA.
                  - button "Document de l’entreprise (obligatoire)" [ref=f5e249]
            - region [ref=f5e250]:
              - heading "4. Invitation (facultatif)" [level=2] [ref=f5e251]
              - generic [ref=f5e252]:
                - generic [ref=f5e253]:
                  - generic [ref=f5e254]: Code d’invitation (facultatif)
                  - textbox "Code d’invitation (facultatif)" [ref=f5e256]:
                    - /placeholder: "ex : EV-7KQ2MX"
                - paragraph [ref=f5e257]: Quelqu’un vous a recommandé Event Village ? Saisissez son code d’invitation.
            - group "Conditions" [ref=f5e258]:
              - generic [ref=f5e260] [cursor=pointer]:
                - checkbox "J’accepte les conditions générales (partie 3 pour les partenaires) et j’ai lu la politique de confidentialité." [ref=f5e261]
                - generic [ref=f5e262]:
                  - text: J’accepte les
                  - link "conditions générales" [ref=f5e263]:
                    - /url: /conditions
                  - text: (partie 3 pour les partenaires) et j’ai lu la
                  - link "politique de confidentialité" [ref=f5e264]:
                    - /url: /confidentialite
                  - text: .
              - generic [ref=f5e265] [cursor=pointer]:
                - checkbox "Le gérant a 18 ans ou plus." [ref=f5e266]
                - generic [ref=f5e267]: Le gérant a 18 ans ou plus.
            - generic [ref=f5e268] [cursor=pointer]:
              - 'checkbox "Recevoir aussi les avis facultatifs : premières ventes, catégories complètes, résumé du matin (modifiable à tout moment dans votre profil)." [ref=f5e269]'
              - generic [ref=f5e270]: "Recevoir aussi les avis facultatifs : premières ventes, catégories complètes, résumé du matin (modifiable à tout moment dans votre profil)."
            - paragraph [ref=f5e271]: Un code vous est d’abord envoyé par SMS au téléphone professionnel ; le dossier n’est enregistré qu’une fois ce code saisi.
            - button "Envoyer mon dossier" [ref=f5e272] [cursor=pointer]
            - generic [ref=f5e278]:
              - generic [ref=f5e279]: Déjà partenaire ?
              - link "Se connecter" [ref=f5e280] [cursor=pointer]:
                - /url: /login
  - alert [ref=f5e282]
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
      |                                                                                        ^ Error: contrôles responsive de inscription-partenaire (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```