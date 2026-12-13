# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-portefeuille — Portefeuille
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-portefeuille (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 37 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 37 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 37 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 37 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
        - button "Notifications, 37 non lues" [ref=f5e26] [cursor=pointer]:
          - generic [ref=f5e30]: "37"
        - button "Mariama Ndiaye" [ref=f5e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f5e33]: MN
    - main [ref=f5e37]:
      - generic [ref=f5e39]:
        - generic [ref=f5e42]:
          - heading "Portefeuille de parrainage" [level=1] [ref=f5e43]
          - paragraph [ref=f5e44]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
        - region [ref=f5e45]:
          - heading "Soldes" [level=2] [ref=f5e46]
          - generic [ref=f5e47]:
            - generic [ref=f5e48]:
              - generic [ref=f5e49]: Disponible au retrait
              - generic [ref=f5e50]: Client standard
            - paragraph [ref=f5e54]: 0 F CFA
            - paragraph [ref=f5e55]: Commissions validées, retirables dès maintenant.
          - generic [ref=f5e56]:
            - generic [ref=f5e57]:
              - paragraph [ref=f5e58]: En attente
              - paragraph [ref=f5e62]: 0 F CFA
              - paragraph [ref=f5e63]: Chaque commission devient disponible après son délai de validation.
            - generic [ref=f5e64]:
              - paragraph [ref=f5e65]: Retraits en cours
              - paragraph [ref=f5e69]: 0 F CFA
              - paragraph [ref=f5e70]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
            - generic [ref=f5e71]:
              - paragraph [ref=f5e72]: À compenser
              - paragraph [ref=f5e76]: 0 F CFA
              - paragraph [ref=f5e77]: Aucune somme à compenser.
        - region [ref=f5e78]:
          - generic [ref=f5e79]:
            - heading "Retirer mes commissions" [level=2] [ref=f5e80]
            - paragraph [ref=f5e84]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
          - list "Étapes du retrait" [ref=f5e85]:
            - listitem [ref=f5e86]:
              - generic [aria-hidden] [ref=f5e87]: "1"
              - generic [ref=f5e88]: Demande
            - listitem [ref=f5e90]:
              - generic [aria-hidden] [ref=f5e91]: "2"
              - generic [ref=f5e92]: Code SMS
            - listitem [ref=f5e94]:
              - generic [aria-hidden] [ref=f5e95]: "3"
              - generic [ref=f5e96]: Suivi
          - generic [ref=f5e97]:
            - group "Recevoir sur" [ref=f5e98]:
              - generic [ref=f5e99]: Recevoir sur *
              - generic [ref=f5e100]:
                - generic [ref=f5e101] [cursor=pointer]:
                  - radio "Wave" [ref=f5e102]
                  - generic [ref=f5e103]: Wave
                - generic [ref=f5e106] [cursor=pointer]:
                  - radio "Orange Money" [ref=f5e107]
                  - generic [ref=f5e108]: Orange Money
            - generic [ref=f5e111]:
              - generic [ref=f5e112]: Numéro Mobile Money qui reçoit le retrait *
              - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=f5e113]:
                - /placeholder: 77 123 45 67
                - text: 70 000 01 01
              - paragraph [ref=f5e114]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
            - generic [ref=f5e115]:
              - generic [ref=f5e116]: Montant à retirer (F CFA) *
              - textbox "Montant à retirer (F CFA)" [ref=f5e117]:
                - /placeholder: "Ex : 10000"
              - paragraph [ref=f5e118]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
            - paragraph [ref=f5e119]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
            - button "Aucun montant disponible au retrait" [disabled] [ref=f5e120]
        - region [ref=f5e126]:
          - generic [ref=f5e133]:
            - heading "Inviter et gagner" [level=2] [ref=f5e134]
            - paragraph [ref=f5e135]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
          - generic [ref=f5e136]:
            - generic [ref=f5e137]:
              - generic [ref=f5e138]:
                - button "Inviter un client" [ref=f5e143] [cursor=pointer]
                - paragraph [ref=f5e152]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                - button "Copier le lien pour inviter un client" [ref=f5e153] [cursor=pointer]: Copier le lien
              - generic [ref=f5e157]:
                - button "Inviter un prestataire" [ref=f5e164] [cursor=pointer]
                - paragraph [ref=f5e173]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                - button "Copier le lien pour inviter un prestataire" [ref=f5e174] [cursor=pointer]: Copier le lien
            - paragraph [ref=f5e178]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
            - generic [ref=f5e179]:
              - heading "Combien rapporte un prestataire ?" [level=3] [ref=f5e183]
              - group "Billets vendus" [ref=f5e184]:
                - generic [ref=f5e186]:
                  - button "50" [ref=f5e187] [cursor=pointer]
                  - button "100" [pressed] [ref=f5e188] [cursor=pointer]
                  - button "500" [ref=f5e189] [cursor=pointer]
              - group "Prix du billet" [ref=f5e190]:
                - generic [ref=f5e192]:
                  - button "2 000 F CFA" [ref=f5e193] [cursor=pointer]
                  - button "5 000 F CFA" [pressed] [ref=f5e194] [cursor=pointer]
                  - button "10 000 F CFA" [ref=f5e195] [cursor=pointer]
                  - button "20 000 F CFA" [ref=f5e196] [cursor=pointer]
              - paragraph [ref=f5e197]:
                - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                - strong [ref=f5e198]: 1 199 F CFA
                - text: .
              - paragraph [ref=f5e199]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
            - generic [ref=f5e200]:
              - generic [ref=f5e201]:
                - heading "Clients invités (0)" [level=3] [ref=f5e202]:
                  - text: Clients invités
                  - generic [ref=f5e203]: (0)
                - paragraph [ref=f5e204]: Aucun client invité pour l’instant.
              - generic [ref=f5e205]:
                - heading "Prestataires invités (0)" [level=3] [ref=f5e206]:
                  - text: Prestataires invités
                  - generic [ref=f5e207]: (0)
                - paragraph [ref=f5e208]: Aucun prestataire invité pour l’instant.
        - region [ref=f5e209]:
          - heading "Mes retraits" [level=2] [ref=f5e210]
          - generic [ref=f5e211]:
            - heading "Aucun retrait" [level=3] [ref=f5e216]
            - paragraph [ref=f5e217]: Vous n’avez pas encore retiré de commissions.
        - region [ref=f5e218]:
          - heading "Historique du compte" [level=2] [ref=f5e219]
          - generic [ref=f5e220]:
            - heading "Aucune opération" [level=3] [ref=f5e226]
            - paragraph [ref=f5e227]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
  - contentinfo [ref=f5e229]:
    - heading "Pied de page" [level=2] [ref=f5e230]
    - generic [ref=f5e231]:
      - generic [ref=f5e232]:
        - paragraph [ref=f5e233]: Event Village
        - paragraph [ref=f5e234]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e235]:
        - paragraph [ref=f5e236]: Sortir
        - list [ref=f5e237]:
          - listitem [ref=f5e238]:
            - link "Explorer les événements" [ref=f5e239] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e240]:
            - link "Aujourd’hui" [ref=f5e241] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e242]:
            - link "Ce week-end" [ref=f5e243] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e244]:
            - link "Événements gratuits" [ref=f5e245] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e246]:
        - paragraph [ref=f5e247]: Services
        - list [ref=f5e248]:
          - listitem [ref=f5e249]:
            - link "Billetterie" [ref=f5e250] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e251]:
            - link "Salles de fête" [ref=f5e252] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e253]:
            - link "Restaurants et tables" [ref=f5e254] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e255]:
        - paragraph [ref=f5e256]: Mon compte
        - list [ref=f5e257]:
          - listitem [ref=f5e258]:
            - link "Mes billets" [ref=f5e259] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e260]:
            - link "Mes commandes" [ref=f5e261] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e262]:
            - link "Notifications" [ref=f5e263] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e264]:
            - link "Mon profil" [ref=f5e265] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e266]:
        - paragraph [ref=f5e267]: Professionnels
        - list [ref=f5e268]:
          - listitem [ref=f5e269]:
            - link "Vendre mes billets" [ref=f5e270] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e271]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e272] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e273]:
        - paragraph [ref=f5e274]: Event Village
        - list [ref=f5e275]:
          - listitem [ref=f5e276]:
            - link "Aide et contact" [ref=f5e277] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e278]:
            - link "Conditions générales" [ref=f5e279] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e280]:
            - link "Confidentialité" [ref=f5e281] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e282]:
            - link "Mentions légales" [ref=f5e283] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e284]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e285]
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
      |                                                                                        ^ Error: contrôles responsive de org-portefeuille (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```