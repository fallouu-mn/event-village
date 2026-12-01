# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot13c1.responsive.spec.ts >> portefeuille (deux boutons) et inscription pro avec code · sombre (390 et 1 440 px)
- Location: e2e/lot13c1.responsive.spec.ts:87:9

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator: locator('#partenaire-code-invitation')
Expected: "EV-SKDUSK"
Error: strict mode violation: locator('#partenaire-code-invitation') resolved to 2 elements:
    1) <input type="text" value="EV-SKDUSK" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="ex : EV-7KQ2MX" id="partenaire-code-invitation" class="w-full min-h-12 rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70…/> aka getByRole('textbox', { name: 'Code d’invitation (facultatif' })
    2) <input value="" type="text" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="ex : EV-7KQ2MX" id="partenaire-code-invitation" class="w-full min-h-12 rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 aria-[in…/> aka locator('section').filter({ hasText: '4. Invitation (facultatif)' }).getByPlaceholder('ex : EV-7KQ2MX')

Call log:
  - Expect "toHaveValue" locator('#partenaire-code-invitation') with timeout 30000ms
  - waiting for locator('#partenaire-code-invitation')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications" [ref=e15] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=e20] [cursor=pointer]
          - link "Se connecter" [ref=e28] [cursor=pointer]:
            - /url: /login
      - main [ref=e32]:
        - generic [ref=e34]:
          - link "Event Village, accueil" [ref=e36] [cursor=pointer]:
            - /url: /
            - generic [ref=e37]: Event Village
          - generic [ref=e42]:
            - generic [ref=e43]: Espace professionnel
            - heading "Devenir partenaire Event Village" [level=1] [ref=e50]
            - paragraph [ref=e51]: Publiez vos événements et vendez vos billets en ligne, avec des reversements par SamirPay. Votre dossier est vérifié par notre équipe avant l’ouverture de votre espace.
          - paragraph [ref=e52]: "Étape 1 sur 2 : votre dossier"
          - generic [ref=e53]:
            - region [ref=e54]:
              - heading "Votre invitation" [level=2] [ref=e55]
              - generic [ref=e56]:
                - generic [ref=e57]:
                  - generic [ref=e58]: Code d’invitation (facultatif)
                  - textbox "Code d’invitation (facultatif)" [ref=e60]:
                    - /placeholder: "ex : EV-7KQ2MX"
                    - text: EV-SKDUSK
                - paragraph [ref=e61]:
                  - generic [ref=e62]: Vérification du code…
            - region [ref=e65]:
              - heading "1. Votre structure" [level=2] [ref=e66]
              - generic [ref=e71]:
                - generic [ref=e72]:
                  - generic [ref=e74]:
                    - text: Raison sociale*
                    - generic [ref=e75]: (obligatoire)
                  - textbox "Raison sociale (obligatoire)" [ref=e76]:
                    - /placeholder: Nom légal de la société
                - generic [ref=e77]:
                  - generic [ref=e79]:
                    - text: Nom commercial (enseigne)*
                    - generic [ref=e80]: (obligatoire)
                  - textbox "Nom commercial (enseigne) (obligatoire)" [ref=e81]:
                    - /placeholder: Nom connu du public
                  - paragraph [ref=e82]: C’est le seul nom que voit le public. La raison sociale n’est jamais affichée.
              - group "Activités proposées (obligatoire)" [ref=e83]:
                - generic [ref=e84]:
                  - text: Activités proposées*
                  - generic [ref=e85]: (obligatoire)
                - paragraph [ref=e86]: Touchez une ou plusieurs activités.
                - generic [ref=e87]:
                  - button "Organisation d’événements et festivals" [pressed] [ref=e88] [cursor=pointer]
                  - button "Prestataire (son, lumière, scène)" [ref=e93] [cursor=pointer]
                  - button "Salle de fête et de réception" [ref=e96] [cursor=pointer]
                  - button "Restaurant" [ref=e99] [cursor=pointer]
                  - button "Traiteur et buffet" [ref=e102] [cursor=pointer]
                  - button "Pâtisserie et desserts" [ref=e105] [cursor=pointer]
                  - button "Établissement alimentaire" [ref=e108] [cursor=pointer]
                  - button "Autre service événementiel" [ref=e111] [cursor=pointer]
              - generic [ref=e114]:
                - generic [ref=e115]:
                  - generic [ref=e116]:
                    - text: Présentation de votre structure*
                    - generic [ref=e117]: (obligatoire)
                  - generic [ref=e118]: 0 / 2000
                - textbox "Présentation de votre structure (obligatoire)" [ref=e119]
                - paragraph [ref=e120]: "10 caractères au moins : capacité d’accueil, prestations, spécialités."
              - generic [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e124]:
                    - text: Adresse*
                    - generic [ref=e125]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=e126]:
                    - /placeholder: Boulevard Martin Luther King
                - generic [ref=e127]:
                  - generic [ref=e129]:
                    - text: Ville*
                    - generic [ref=e130]: (obligatoire)
                  - textbox "Ville (obligatoire)" [ref=e131]:
                    - /placeholder: Dakar
                    - text: Dakar
              - generic [ref=e132]:
                - generic [ref=e133]:
                  - generic [ref=e134]: NINEA (facultatif)
                  - textbox "NINEA (facultatif)" [ref=e136]
                - generic [ref=e137]:
                  - generic [ref=e138]: RCCM (facultatif)
                  - textbox "RCCM (facultatif)" [ref=e140]
            - region [ref=e141]:
              - heading "2. Le gérant et le compte" [level=2] [ref=e142]
              - generic [ref=e146]:
                - generic [ref=e147]:
                  - generic [ref=e149]:
                    - text: Prénom*
                    - generic [ref=e150]: (obligatoire)
                  - textbox "Prénom (obligatoire)" [ref=e151]
                - generic [ref=e152]:
                  - generic [ref=e154]:
                    - text: Nom*
                    - generic [ref=e155]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=e156]
                - generic [ref=e157]:
                  - generic [ref=e159]:
                    - text: Téléphone professionnel*
                    - generic [ref=e160]: (obligatoire)
                  - textbox "Téléphone professionnel (obligatoire)" [ref=e161]:
                    - /placeholder: 77 800 00 00
                  - paragraph [ref=e162]: Le code de vérification est envoyé à ce numéro. Il ne doit pas déjà servir à un compte.
                - generic [ref=e163]:
                  - generic [ref=e164]:
                    - generic [ref=e165]:
                      - text: Email*
                      - generic [ref=e166]: (obligatoire)
                    - generic [ref=e167]: obligatoire
                  - textbox "Email (obligatoire)" [ref=e168]:
                    - /placeholder: direction@etablissement.sn
                  - paragraph [ref=e169]: Vos confirmations et rapports y arrivent. Un lien de vérification vous est envoyé ; l’adresse ne reçoit rien d’autre tant qu’elle n’est pas vérifiée.
                - generic [ref=e170]:
                  - generic [ref=e172]:
                    - text: Mot de passe*
                    - generic [ref=e173]: (obligatoire)
                  - textbox "Mot de passe (obligatoire)" [ref=e174]
                - generic [ref=e175]:
                  - generic [ref=e177]:
                    - text: Confirmer le mot de passe*
                    - generic [ref=e178]: (obligatoire)
                  - textbox "Confirmer le mot de passe (obligatoire)" [ref=e179]
            - region [ref=e180]:
              - heading "3. Pièces justificatives" [level=2] [ref=e181]
              - paragraph [ref=e184]: Les deux pièces sont obligatoires. Elles sont rangées dans un espace privé, lues seulement par l’équipe qui valide votre dossier. PDF, JPEG, PNG ou WebP, 10 Mo au plus.
              - generic [ref=e185]:
                - generic [ref=e186]:
                  - generic [ref=e187]:
                    - text: Pièce d’identité du gérant*
                    - generic [ref=e188]: (obligatoire)
                  - paragraph [ref=e189]: CNI ou passeport en cours de validité.
                  - button "Pièce d’identité du gérant (obligatoire)" [ref=e190]
                - generic [ref=e191]:
                  - generic [ref=e192]:
                    - text: Document de l’entreprise*
                    - generic [ref=e193]: (obligatoire)
                  - paragraph [ref=e194]: Extrait RCCM ou attestation NINEA.
                  - button "Document de l’entreprise (obligatoire)" [ref=e195]
            - paragraph [ref=e196]: Un code vous est d’abord envoyé par SMS au téléphone professionnel ; le dossier n’est enregistré qu’une fois ce code saisi.
            - button "Envoyer mon dossier" [ref=e197] [cursor=pointer]
            - generic [ref=e203]:
              - generic [ref=e204]: Déjà partenaire ?
              - link "Se connecter" [ref=e205] [cursor=pointer]:
                - /url: /login
    - navigation "Navigation rapide":
      - generic [ref=e207]:
        - link "Accueil" [ref=e209] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e215] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e221] [cursor=pointer]:
          - /url: /tickets
        - link "Avis" [ref=e226] [cursor=pointer]:
          - /url: /notifications
        - link "Portefeuille" [ref=e232] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e238]
```

# Test source

```ts
  23  | test.describe.configure({ mode: 'serial' });
  24  | 
  25  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  26  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  27  | const WIDTHS = [
  28  |     { width: 390, height: 844, phone: true },
  29  |     { width: 1440, height: 900, phone: false },
  30  | ] as const;
  31  | 
  32  | interface Seeded { code: string; sponsorLabel: string }
  33  | let seeded: Seeded | null = null;
  34  | 
  35  | async function seed(): Promise<Seeded> {
  36  |     const admin = serviceClient();
  37  |     const sponsorId = await userIdByEmail(roleSpec('client').email());
  38  |     const { data: sponsor, error } = await admin.from('users').select('referral_code, first_name, last_name').eq('id', sponsorId).single();
  39  |     if (error || !sponsor?.referral_code) throw new Error(`[e2e] code du client de démonstration : ${error?.message ?? 'absent'}`);
  40  |     // Deux filleuls du client de démonstration, s'ils n'existent pas encore (spec rejoué)
  41  |     const { data: existing } = await admin.from('referral_relationships').select('referral_type').eq('sponsor_id', sponsorId);
  42  |     const types = new Set((existing ?? []).map((r) => String(r.referral_type)));
  43  |     const link = async (label: string, type: 'CLIENT_TO_CLIENT' | 'CLIENT_TO_PRESTATAIRE', rates: [number, number, number]) => {
  44  |         if (types.has(type)) return;
  45  |         const f = await createClientAccount(label);
  46  |         const expires = new Date(Date.now() + rates[2] * 30 * 24 * 3600_000).toISOString();
  47  |         const { error: relErr } = await admin.from('referral_relationships').insert({
  48  |             sponsor_id: sponsorId, referred_id: f.userId, referral_type: type, sponsor_status_at_creation: 'STANDARD',
  49  |             rate_n1_at_creation: rates[0], rate_n2_at_creation: rates[1], duration_months: rates[2], expires_at: expires, is_active: true,
  50  |         });
  51  |         if (relErr) throw new Error(`[e2e] relation ${type} : ${relErr.message}`);
  52  |     };
  53  |     await link('l13c1-filleul-client', 'CLIENT_TO_CLIENT', [5, 2, 12]);
  54  |     await link('l13c1-filleul-presta', 'CLIENT_TO_PRESTATAIRE', [7, 2, 24]);
  55  |     const first = String(sponsor.first_name ?? '').trim();
  56  |     const last = String(sponsor.last_name ?? '').trim();
  57  |     return { code: String(sponsor.referral_code), sponsorLabel: last ? `${first} ${last.charAt(0).toUpperCase()}.` : first };
  58  | }
  59  | 
  60  | async function settle(page: Page): Promise<void> {
  61  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  62  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  63  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  64  |     await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
  65  | }
  66  | 
  67  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  68  |     fs.mkdirSync(SHOTS, { recursive: true });
  69  |     await page.screenshot({ path: path.join(SHOTS, `l13c1-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: true });
  70  | }
  71  | 
  72  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  73  |     const r = await runResponsiveChecks(page, { width, phone });
  74  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
  75  | }
  76  | 
  77  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
  78  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  79  |     await context.addInitScript((value: string) => {
  80  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  81  |         document.cookie = `ev-theme=${value}; path=/`;
  82  |     }, scheme);
  83  |     return context;
  84  | }
  85  | 
  86  | for (const theme of THEMES) {
  87  |     test(`portefeuille (deux boutons) et inscription pro avec code · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
  88  |         test.setTimeout(300_000);
  89  |         seeded ??= await seed();
  90  |         const d = seeded;
  91  | 
  92  |         // ── Portefeuille ─────────────────────────────────────────────────────────────────────────────────────────────
  93  |         const cli = await themedContext(browser, testInfo, theme.scheme, requireStorageState('client'));
  94  |         const wp = await cli.newPage();
  95  |         for (const w of WIDTHS) {
  96  |             await wp.setViewportSize({ width: w.width, height: w.height });
  97  |             await wp.goto('/wallet');
  98  |             await expect(wp.getByRole('heading', { name: 'Inviter et gagner' })).toBeVisible({ timeout: 30_000 });
  99  |             const client = wp.getByRole('button', { name: 'Inviter un client', exact: true });
  100 |             const provider = wp.getByRole('button', { name: 'Inviter un prestataire', exact: true });
  101 |             await expect(client).toBeVisible();
  102 |             await expect(provider).toBeVisible();
  103 |             const [a, b] = [await client.boundingBox(), await provider.boundingBox()];
  104 |             expect(a && b && Math.abs(a.y - b.y) < 4, 'deux boutons côte à côte (même ligne)').toBeTruthy();
  105 |             await expect(wp.locator('[data-simulateur]')).toContainText('vous gagnez environ');
  106 |             // Filleuls en prénom et initiale (au moins un de chaque, créés par le spec s'il n'y en avait pas)
  107 |             await expect(wp.locator('[data-filleuls="prestataires"] li').first()).toBeVisible();
  108 |             await expect(wp.locator('[data-filleuls="clients"] li').first()).toBeVisible();
  109 |             // Jamais un numéro de filleul à l'écran (neuf chiffres d'un mobile sénégalais, avec ou sans indicatif)
  110 |             await expect(wp.locator('[data-filleuls]').first()).not.toContainText(/(\+?221)?\s?7[05-8](\s?\d){7}/);
  111 |             await settle(wp);
  112 |             await checkLayout(wp, w.width, w.phone, `portefeuille ${theme.key}`);
  113 |             await shot(wp, 'portefeuille', w.width, theme.key);
  114 |         }
  115 |         await cli.close();
  116 | 
  117 |         // ── Inscription pro par le lien « Inviter un prestataire » ──────────────────────────────────────────────────
  118 |         const anon = await themedContext(browser, testInfo, theme.scheme);
  119 |         const rp = await anon.newPage();
  120 |         for (const w of WIDTHS) {
  121 |             await rp.setViewportSize({ width: w.width, height: w.height });
  122 |             await rp.goto(`/partner/register?ref=${encodeURIComponent(d.code)}`);
> 123 |             await expect(rp.locator('#partenaire-code-invitation')).toHaveValue(d.code, { timeout: 30_000 });
      |                                                                     ^ Error: expect(locator).toHaveValue(expected) failed
  124 |             await expect(rp.locator('[data-invitee-par]')).toHaveText(`Invitée par ${d.sponsorLabel}`, { timeout: 15_000 });
  125 |             await settle(rp);
  126 |             await checkLayout(rp, w.width, w.phone, `inscription pro ${theme.key}`);
  127 |             await shot(rp, 'inscription-pro-invitee', w.width, theme.key);
  128 |         }
  129 |         await anon.close();
  130 |     });
  131 | }
  132 | 
```