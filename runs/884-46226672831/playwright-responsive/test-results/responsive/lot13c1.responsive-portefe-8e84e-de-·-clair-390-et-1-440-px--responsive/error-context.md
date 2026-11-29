# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot13c1.responsive.spec.ts >> portefeuille (deux boutons) et inscription pro avec code · clair (390 et 1 440 px)
- Location: e2e/lot13c1.responsive.spec.ts:87:9

# Error details

```
Error: portefeuille clair (390 px) : défauts bloquants
390 px : 1 cible(s) < 44 px : button « 50 » 42×44

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : button « 50 » 42×44",
+ ]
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
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: FM
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e33]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e34]
            - paragraph [ref=e35]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e36]:
            - heading "Soldes" [level=2] [ref=e37]
            - generic [ref=e38]:
              - generic [ref=e39]:
                - generic [ref=e40]: Disponible au retrait
                - generic [ref=e41]: Client standard
              - paragraph [ref=e45]: 0 F CFA
              - paragraph [ref=e46]: Commissions validées, retirables dès maintenant.
            - generic [ref=e47]:
              - generic [ref=e48]:
                - paragraph [ref=e49]: En attente
                - paragraph [ref=e53]: 0 F CFA
                - paragraph [ref=e54]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e55]:
                - paragraph [ref=e56]: Retraits en cours
                - paragraph [ref=e60]: 0 F CFA
                - paragraph [ref=e61]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e62]:
                - paragraph [ref=e63]: À compenser
                - paragraph [ref=e67]: 0 F CFA
                - paragraph [ref=e68]: Aucune somme à compenser.
          - region [ref=e69]:
            - generic [ref=e70]:
              - heading "Retirer mes commissions" [level=2] [ref=e71]
              - paragraph [ref=e75]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e76]:
              - listitem [ref=e77]:
                - generic [aria-hidden] [ref=e78]: "1"
                - generic [ref=e79]: Demande
              - listitem [ref=e81]:
                - generic [aria-hidden] [ref=e82]: "2"
                - generic [ref=e83]: Code SMS
              - listitem [ref=e85]:
                - generic [aria-hidden] [ref=e86]: "3"
                - generic [ref=e87]: Suivi
            - generic [ref=e88]:
              - group "Recevoir sur" [ref=e89]:
                - generic [ref=e90]: Recevoir sur *
                - generic [ref=e91]:
                  - generic [ref=e92] [cursor=pointer]:
                    - radio "Wave" [ref=e93]
                    - generic [ref=e94]: Wave
                  - generic [ref=e97] [cursor=pointer]:
                    - radio "Orange Money" [ref=e98]
                    - generic [ref=e99]: Orange Money
              - generic [ref=e102]:
                - generic [ref=e103]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e104]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e105]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e106]:
                - generic [ref=e107]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e108]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e109]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e110]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=e111]
          - region [ref=e117]:
            - generic [ref=e124]:
              - heading "Inviter et gagner" [level=2] [ref=e125]
              - paragraph [ref=e126]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e127]:
              - generic [ref=e128]:
                - generic [ref=e129]:
                  - button "Inviter un client" [ref=e134] [cursor=pointer]
                  - paragraph [ref=e143]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e144] [cursor=pointer]: Copier le lien
                - generic [ref=e148]:
                  - button "Inviter un prestataire" [ref=e155] [cursor=pointer]
                  - paragraph [ref=e164]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e165] [cursor=pointer]: Copier le lien
              - paragraph [ref=e169]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e170]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e174]
                - group "Billets vendus" [ref=e175]:
                  - generic [ref=e177]:
                    - button "50" [ref=e178] [cursor=pointer]
                    - button "100" [pressed] [ref=e179] [cursor=pointer]
                    - button "500" [ref=e180] [cursor=pointer]
                - group "Prix du billet" [ref=e181]:
                  - generic [ref=e183]:
                    - button "2 000 F CFA" [ref=e184] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e185] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e186] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e187] [cursor=pointer]
                - paragraph [ref=e188]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e189]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e190]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e191]:
                - generic [ref=e192]:
                  - heading "Clients invités (1)" [level=3] [ref=e193]:
                    - text: Clients invités
                    - generic [ref=e194]: (1)
                  - list [ref=e195]:
                    - listitem [ref=e196]:
                      - generic [ref=e197]:
                        - generic [aria-hidden] [ref=e198]: A
                        - generic [ref=e199]:
                          - generic [ref=e200]: Awa S.
                          - generic [ref=e201]: Depuis le 29/11/2026 · 5 % pendant 12 mois
                - generic [ref=e202]:
                  - heading "Prestataires invités (1)" [level=3] [ref=e203]:
                    - text: Prestataires invités
                    - generic [ref=e204]: (1)
                  - list [ref=e205]:
                    - listitem [ref=e206]:
                      - generic [ref=e207]:
                        - generic [aria-hidden] [ref=e208]: A
                        - generic [ref=e209]:
                          - generic [ref=e210]: Awa S.
                          - generic [ref=e211]: Depuis le 29/11/2026 · 7 % pendant 24 mois
                      - generic [ref=e212]: Dossier en vérification
          - region [ref=e214]:
            - heading "Mes retraits" [level=2] [ref=e215]
            - generic [ref=e216]:
              - heading "Aucun retrait" [level=3] [ref=e221]
              - paragraph [ref=e222]: Vous n’avez pas encore retiré de commissions.
          - region [ref=e223]:
            - heading "Historique du compte" [level=2] [ref=e224]
            - generic [ref=e225]:
              - heading "Aucune opération" [level=3] [ref=e231]
              - paragraph [ref=e232]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e233]:
        - link "Accueil" [ref=e235] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e241] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e247] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e252] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e258]:
            - text: Avis
            - generic [ref=e259]: (nouvelles notifications)
        - link "Portefeuille" [ref=e260] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e266]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 13c-1 — parrainage des prestataires, de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
  3   |  * « …responsive.spec.ts »).
  4   |  *  - portefeuille du client de démonstration (session déjà préparée) : carte « Inviter et gagner » avec les deux boutons
  5   |  *    côte à côte, simulateur, filleuls clients et prestataires (prénom et initiale) ;
  6   |  *  - inscription pro ouverte par le lien « Inviter un prestataire » (?ref=<code du client>) : code prérempli et bandeau
  7   |  *    « Invitée par Awa C. » (prénom et initiale du client de démonstration).
  8   |  * Données propres au spec : deux filleuls du client de démonstration (un client, un prestataire), créés par le rôle de
  9   |  * service ; la graine de démonstration n'est pas modifiée autrement.
  10  |  * AUCUNE connexion dans le spec (quota de connexions par adresse du job) : session préparée « client », inscription pro sans
  11  |  * session. Pour chaque thème (clair, sombre) et chaque largeur (390 et 1 440 px) : contrôle responsive (0 défaut bloquant)
  12  |  * et capture. Captures : .e2e-captures/captures-responsive/l13c1-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  13  |  */
  14  | import fs from 'node:fs';
  15  | import path from 'node:path';
  16  | import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
  17  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  18  | import { E2E_OUTPUT_DIR } from './support/demo-ids';
  19  | import { createClientAccount, serviceClient, userIdByEmail } from './support/service';
  20  | import { runResponsiveChecks } from './support/responsive-checks';
  21  | import { requireStorageState, roleSpec } from './support/accounts';
  22  | 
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
> 74  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                                ^ Error: portefeuille clair (390 px) : défauts bloquants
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
  123 |             await expect(rp.locator('#partenaire-code-invitation')).toHaveValue(d.code, { timeout: 30_000 });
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