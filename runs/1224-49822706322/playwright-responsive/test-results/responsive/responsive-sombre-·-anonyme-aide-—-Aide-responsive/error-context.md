# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> aide — Aide
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de aide (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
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
          - button "Notifications" [ref=f2e37] [cursor=pointer]
          - button "Mon compte" [ref=f2e42] [cursor=pointer]
    - main [ref=f2e48]:
      - generic [ref=f2e50]:
        - generic [ref=f2e53]:
          - heading "Aide et contact" [level=1] [ref=f2e54]
          - paragraph [ref=f2e55]: Joindre le support Event Village et réponses aux questions les plus fréquentes.
        - region [ref=f2e56]:
          - heading "Contacter le support" [level=2] [ref=f2e57]
          - status [ref=f2e58]:
            - generic [ref=f2e63]:
              - paragraph [ref=f2e64]: Contact du support pas encore renseigné
              - generic [ref=f2e65]: Le contact du support n’est pas encore publié. Réessayez plus tard.
        - region [ref=f2e66]:
          - heading "Réponses courtes" [level=2] [ref=f2e67]
          - generic [ref=f2e68]:
            - article [ref=f2e69]:
              - heading [level=3] [ref=f2e70]
              - paragraph [ref=f2e74]:
                - text: Vos billets sont dans
                - link "Mes billets" [ref=f2e75] [cursor=pointer]:
                  - /url: /tickets
                - text: ". Ouvrez votre billet avec du réseau avant d’arriver : il reste disponible sans connexion. À l’entrée, si le QR code ne passe pas, donnez le numéro du billet et une pièce d’identité."
            - article [ref=f2e76]:
              - heading [level=3] [ref=f2e77]
              - paragraph [ref=f2e82]: Un événement annulé est remboursé automatiquement sur le compte Wave ou Orange Money qui a payé ; vous êtes prévenu par SMS. S’il est reporté de plus de 24 heures ou déplacé dans une autre ville, vous pouvez demander le remboursement dans Mes billets jusqu’au début. L’argent arrive au plus tard 15 jours après la décision. Un billet acheté au guichet est remboursé par l’organisateur. Le suivi est dans Mes billets, onglet Historique.
            - article [ref=f2e83]:
              - heading [level=3] [ref=f2e84]
              - paragraph [ref=f2e89]:
                - text: Sur la page de connexion, choisissez
                - link "Mot de passe oublié" [ref=f2e90] [cursor=pointer]:
                  - /url: /forgot-password
                - text: ": un code arrive par SMS (ou un lien par email si votre adresse est vérifiée). Si vous recevez un message de changement de mot de passe que vous n’avez pas demandé, faites-le tout de suite."
            - article [ref=f2e91]:
              - heading [level=3] [ref=f2e92]
              - paragraph [ref=f2e96]: "Le motif vous a été envoyé par SMS. Vos billets payés restent valables : avant de vous rendre à un événement, contactez le support avec les moyens ci-dessus. Il vous dit aussi comment comprendre la suspension ou demander la réactivation."
            - article [ref=f2e97]:
              - heading [level=3] [ref=f2e98]
              - paragraph [ref=f2e103]:
                - text: "Votre nom, votre email et votre photo se changent dans votre profil. Pour recevoir une copie de vos données, les faire corriger ou supprimer votre compte, écrivez au support depuis le numéro de votre compte : réponse sous un mois. Tout est expliqué dans la"
                - link "politique de confidentialité" [ref=f2e104] [cursor=pointer]:
                  - /url: /confidentialite
                - text: .
            - article [ref=f2e105]:
              - heading [level=3] [ref=f2e106]
              - paragraph [ref=f2e110]: Une fiche vous semble fausse, illégale ou choquante ? Utilisez le lien « Signaler » en bas de la fiche de l’événement, de la salle, de l’établissement ou du plat. Vous recevez un accusé de réception, et l’équipe regarde chaque signalement.
            - article [ref=f2e111]:
              - heading [level=3] [ref=f2e112]
              - paragraph [ref=f2e119]:
                - text: Créez un compte partenaire depuis
                - link "l’espace professionnel" [ref=f2e120] [cursor=pointer]:
                  - /url: /partner/register
                - text: ", avec vos pièces. Votre demande est examinée sous 48 heures ; vous êtes prévenu par SMS."
        - region [ref=f2e121]:
          - heading [level=2] [ref=f2e122]
          - list [ref=f2e127]:
            - listitem [ref=f2e128]:
              - link "Conditions générales d’utilisation et de vente" [ref=f2e129] [cursor=pointer]:
                - /url: /conditions
            - listitem [ref=f2e130]:
              - link "Politique de confidentialité" [ref=f2e131] [cursor=pointer]:
                - /url: /confidentialite
            - listitem [ref=f2e132]:
              - link "Mentions légales" [ref=f2e133] [cursor=pointer]:
                - /url: /mentions-legales
  - contentinfo [ref=f2e135]:
    - heading "Pied de page" [level=2] [ref=f2e136]
    - generic [ref=f2e137]:
      - generic [ref=f2e138]:
        - paragraph [ref=f2e139]: Event Village
        - paragraph [ref=f2e140]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e141]:
        - paragraph [ref=f2e142]: Sortir
        - list [ref=f2e143]:
          - listitem [ref=f2e144]:
            - link "Explorer" [ref=f2e145] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e146]:
            - link "Ce week-end" [ref=f2e147] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e148]:
            - link "Gratuits" [ref=f2e149] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e150]:
        - paragraph [ref=f2e151]: Réserver
        - list [ref=f2e152]:
          - listitem [ref=f2e153]:
            - link "Salles de fête" [ref=f2e154] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e155]:
            - link "Restaurants et tables" [ref=f2e156] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e157]:
        - paragraph [ref=f2e158]: Professionnels
        - list [ref=f2e159]:
          - listitem [ref=f2e160]:
            - link "Vendre mes billets" [ref=f2e161] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e162]:
            - link "Proposer ma salle" [ref=f2e163] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e164]:
        - paragraph [ref=f2e165]: Aide
        - list [ref=f2e166]:
          - listitem [ref=f2e167]:
            - link "Aide et contact" [ref=f2e168] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e170]:
            - link "Conditions" [ref=f2e171] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e172]:
            - link "Confidentialité" [ref=f2e173] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e174]:
            - link "Mentions légales" [ref=f2e175] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e176]:
      - generic [ref=f2e177]: © Event Village 2026
  - alert [ref=f2e178]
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
      |                                                                                        ^ Error: contrôles responsive de aide (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```