# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot13c1.responsive.spec.ts >> portefeuille (deux boutons) et inscription pro avec code · clair (390 et 1 440 px)
- Location: e2e/lot13c1.responsive.spec.ts:87:9

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator: locator('#partenaire-code-invitation')
Expected: "EV-UK39MK"
Error: strict mode violation: locator('#partenaire-code-invitation') resolved to 2 elements:
    1) <input value="" type="text" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="ex : EV-7KQ2MX" id="partenaire-code-invitation" class="w-full min-h-12 rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 aria-[in…/> aka getByRole('textbox', { name: 'Code d’invitation (facultatif' })
    2) <input value="" type="text" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="ex : EV-7KQ2MX" id="partenaire-code-invitation" class="w-full min-h-12 rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground-strong placeholder:text-muted-foreground transition-colors duration-fast focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70 aria-[in…/> aka getByPlaceholder('ex : EV-7KQ2MX').nth(1)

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
          - button "Basculer le thème" [ref=e20] [cursor=pointer]
          - link "Se connecter" [ref=e24] [cursor=pointer]:
            - /url: /login
      - main [ref=e28]:
        - generic [ref=e30]:
          - link "Event Village, accueil" [ref=e32] [cursor=pointer]:
            - /url: /
            - generic [ref=e33]: Event Village
          - generic [ref=e38]:
            - generic [ref=e39]: Espace professionnel
            - heading "Devenir partenaire Event Village" [level=1] [ref=e46]
            - paragraph [ref=e47]: Publiez vos événements et vendez vos billets en ligne, avec des reversements par SamirPay. Votre dossier est vérifié par notre équipe avant l’ouverture de votre espace.
          - paragraph [ref=e48]: "Étape 1 sur 2 : votre dossier"
          - generic [ref=e49]:
            - region [ref=e50]:
              - heading "Votre invitation" [level=2] [ref=e51]
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - generic [ref=e54]: Code d’invitation (facultatif)
                  - textbox "Code d’invitation (facultatif) Code d’invitation (facultatif)" [ref=e56]:
                    - /placeholder: "ex : EV-7KQ2MX"
                    - text: EV-UK39MK
                - paragraph [ref=e57]:
                  - generic [ref=e58]: Vérification du code…
            - region [ref=e61]:
              - heading "1. Votre structure" [level=2] [ref=e62]
              - generic [ref=e67]:
                - generic [ref=e68]:
                  - generic [ref=e70]:
                    - text: Raison sociale*
                    - generic [ref=e71]: (obligatoire)
                  - textbox "Raison sociale (obligatoire) Raison sociale* (obligatoire)" [ref=e72]:
                    - /placeholder: Nom légal de la société
                - generic [ref=e73]:
                  - generic [ref=e75]:
                    - text: Nom commercial (enseigne)*
                    - generic [ref=e76]: (obligatoire)
                  - textbox "Nom commercial (enseigne) (obligatoire) Nom commercial (enseigne)* (obligatoire)" [ref=e77]:
                    - /placeholder: Nom connu du public
                  - paragraph [ref=e78]: C’est le seul nom que voit le public. La raison sociale n’est jamais affichée.
              - group "Activités proposées (obligatoire)" [ref=e79]:
                - generic [ref=e80]:
                  - text: Activités proposées*
                  - generic [ref=e81]: (obligatoire)
                - paragraph [ref=e82]: Touchez une ou plusieurs activités.
                - generic [ref=e83]:
                  - button "Organisation d’événements et festivals" [pressed] [ref=e84] [cursor=pointer]
                  - button "Prestataire (son, lumière, scène)" [ref=e89] [cursor=pointer]
                  - button "Salle de fête et de réception" [ref=e92] [cursor=pointer]
                  - button "Restaurant" [ref=e95] [cursor=pointer]
                  - button "Traiteur et buffet" [ref=e98] [cursor=pointer]
                  - button "Pâtisserie et desserts" [ref=e101] [cursor=pointer]
                  - button "Établissement alimentaire" [ref=e104] [cursor=pointer]
                  - button "Autre service événementiel" [ref=e107] [cursor=pointer]
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - text: Présentation de votre structure*
                    - generic [ref=e113]: (obligatoire)
                  - generic [ref=e114]: 0 / 2000
                - textbox "Présentation de votre structure (obligatoire) Présentation de votre structure* (obligatoire)" [ref=e115]
                - paragraph [ref=e116]: "10 caractères au moins : capacité d’accueil, prestations, spécialités."
              - generic [ref=e117]:
                - generic [ref=e118]:
                  - generic [ref=e120]:
                    - text: Adresse*
                    - generic [ref=e121]: (obligatoire)
                  - textbox "Adresse (obligatoire) Adresse* (obligatoire)" [ref=e122]:
                    - /placeholder: Boulevard Martin Luther King
                - generic [ref=e123]:
                  - generic [ref=e125]:
                    - text: Ville*
                    - generic [ref=e126]: (obligatoire)
                  - textbox "Ville (obligatoire) Ville* (obligatoire)" [ref=e127]:
                    - /placeholder: Dakar
                    - text: Dakar
              - generic [ref=e128]:
                - generic [ref=e129]:
                  - generic [ref=e130]: NINEA (facultatif)
                  - textbox "NINEA (facultatif) NINEA (facultatif)" [ref=e132]
                - generic [ref=e133]:
                  - generic [ref=e134]: RCCM (facultatif)
                  - textbox "RCCM (facultatif) RCCM (facultatif)" [ref=e136]
            - region [ref=e137]:
              - heading "2. Le gérant et le compte" [level=2] [ref=e138]
              - generic [ref=e142]:
                - generic [ref=e143]:
                  - generic [ref=e145]:
                    - text: Prénom*
                    - generic [ref=e146]: (obligatoire)
                  - textbox "Prénom (obligatoire) Prénom* (obligatoire)" [ref=e147]
                - generic [ref=e148]:
                  - generic [ref=e150]:
                    - text: Nom*
                    - generic [ref=e151]: (obligatoire)
                  - textbox "Nom (obligatoire) Nom* (obligatoire)" [ref=e152]
                - generic [ref=e153]:
                  - generic [ref=e155]:
                    - text: Téléphone professionnel*
                    - generic [ref=e156]: (obligatoire)
                  - textbox "Téléphone professionnel (obligatoire) Téléphone professionnel* (obligatoire)" [ref=e157]:
                    - /placeholder: 77 800 00 00
                  - paragraph [ref=e158]: Le code de vérification est envoyé à ce numéro. Il ne doit pas déjà servir à un compte.
                - generic [ref=e159]:
                  - generic [ref=e160]:
                    - generic [ref=e161]:
                      - text: Email*
                      - generic [ref=e162]: (obligatoire)
                    - generic [ref=e163]: obligatoire
                  - textbox "Email (obligatoire) Email* (obligatoire)" [ref=e164]:
                    - /placeholder: direction@etablissement.sn
                  - paragraph [ref=e165]: Vos confirmations et rapports y arrivent. Un lien de vérification vous est envoyé ; l’adresse ne reçoit rien d’autre tant qu’elle n’est pas vérifiée.
                - generic [ref=e166]:
                  - generic [ref=e168]:
                    - text: Mot de passe*
                    - generic [ref=e169]: (obligatoire)
                  - textbox "Mot de passe (obligatoire) Mot de passe* (obligatoire)" [ref=e170]
                - generic [ref=e171]:
                  - generic [ref=e173]:
                    - text: Confirmer le mot de passe*
                    - generic [ref=e174]: (obligatoire)
                  - textbox "Confirmer le mot de passe (obligatoire) Confirmer le mot de passe* (obligatoire)" [ref=e175]
            - region [ref=e176]:
              - heading "3. Pièces justificatives" [level=2] [ref=e177]
              - paragraph [ref=e180]: Les deux pièces sont obligatoires. Elles sont rangées dans un espace privé, lues seulement par l’équipe qui valide votre dossier. PDF, JPEG, PNG ou WebP, 10 Mo au plus.
              - generic [ref=e181]:
                - generic [ref=e182]:
                  - generic [ref=e183]:
                    - text: Pièce d’identité du gérant*
                    - generic [ref=e184]: (obligatoire)
                  - paragraph [ref=e185]: CNI ou passeport en cours de validité.
                  - button "Pièce d’identité du gérant (obligatoire) Pièce d’identité du gérant* (obligatoire)" [ref=e186]
                - generic [ref=e187]:
                  - generic [ref=e188]:
                    - text: Document de l’entreprise*
                    - generic [ref=e189]: (obligatoire)
                  - paragraph [ref=e190]: Extrait RCCM ou attestation NINEA.
                  - button "Document de l’entreprise (obligatoire) Document de l’entreprise* (obligatoire)" [ref=e191]
            - paragraph [ref=e192]: Un code vous est d’abord envoyé par SMS au téléphone professionnel ; le dossier n’est enregistré qu’une fois ce code saisi.
            - button "Envoyer mon dossier" [ref=e193] [cursor=pointer]
            - generic [ref=e199]:
              - generic [ref=e200]: Déjà partenaire ?
              - link "Se connecter" [ref=e201] [cursor=pointer]:
                - /url: /login
    - navigation "Navigation rapide":
      - generic [ref=e203]:
        - link "Accueil" [ref=e205] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e211] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e217] [cursor=pointer]:
          - /url: /tickets
        - link "Avis" [ref=e222] [cursor=pointer]:
          - /url: /notifications
        - link "Portefeuille" [ref=e228] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e234]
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