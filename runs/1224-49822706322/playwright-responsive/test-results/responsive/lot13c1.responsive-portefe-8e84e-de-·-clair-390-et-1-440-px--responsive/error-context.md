# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot13c1.responsive.spec.ts >> portefeuille (deux boutons) et inscription pro avec code · clair (390 et 1 440 px)
- Location: e2e/lot13c1.responsive.spec.ts:99:9

# Error details

```
Error: portefeuille clair (390 px) : défauts bloquants
390 px : 1 cible(s) < 44 px : a « Aide » 30×44
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode sombre
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e47]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e48]
            - paragraph [ref=e49]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e50]:
            - heading "Soldes" [level=2] [ref=e51]
            - generic [ref=e52]:
              - generic [ref=e53]:
                - generic [ref=e54]: Disponible au retrait
                - generic [ref=e55]: Client standard
              - paragraph [ref=e59]: 0 F CFA
              - paragraph [ref=e60]: Commissions validées, retirables dès maintenant.
            - generic [ref=e61]:
              - generic [ref=e62]:
                - paragraph [ref=e63]: En attente
                - paragraph [ref=e67]: 0 F CFA
                - paragraph [ref=e68]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e69]:
                - paragraph [ref=e70]: Retraits en cours
                - paragraph [ref=e74]: 0 F CFA
                - paragraph [ref=e75]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e76]:
                - paragraph [ref=e77]: À compenser
                - paragraph [ref=e81]: 0 F CFA
                - paragraph [ref=e82]: Aucune somme à compenser.
          - region [ref=e83]:
            - generic [ref=e84]:
              - heading "Retirer mes commissions" [level=2] [ref=e85]
              - paragraph [ref=e89]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e90]:
              - listitem [ref=e91]:
                - generic [aria-hidden] [ref=e92]: "1"
                - generic [ref=e93]: Demande
              - listitem [ref=e95]:
                - generic [aria-hidden] [ref=e96]: "2"
                - generic [ref=e97]: Code SMS
              - listitem [ref=e99]:
                - generic [aria-hidden] [ref=e100]: "3"
                - generic [ref=e101]: Suivi
            - generic [ref=e102]:
              - group "Recevoir sur" [ref=e103]:
                - generic [ref=e104]: Recevoir sur *
                - generic [ref=e105]:
                  - generic [ref=e106] [cursor=pointer]:
                    - radio "Wave" [ref=e107]
                    - generic [ref=e108]: Wave
                  - generic [ref=e111] [cursor=pointer]:
                    - radio "Orange Money" [ref=e112]
                    - generic [ref=e113]: Orange Money
              - generic [ref=e116]:
                - generic [ref=e117]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e118]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e119]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte — pas au numéro qui reçoit le retrait.
              - generic [ref=e120]:
                - generic [ref=e121]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e122]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e123]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e124]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=e125]
          - region [ref=e131]:
            - generic [ref=e138]:
              - heading "Inviter et gagner" [level=2] [ref=e139]
              - paragraph [ref=e140]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]:
                  - button "Inviter un client" [ref=e148] [cursor=pointer]
                  - paragraph [ref=e157]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e158] [cursor=pointer]: Copier le lien
                - generic [ref=e162]:
                  - button "Inviter un prestataire" [ref=e169] [cursor=pointer]
                  - paragraph [ref=e178]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e179] [cursor=pointer]: Copier le lien
              - paragraph [ref=e183]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e184]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e188]
                - group "Billets vendus" [ref=e189]:
                  - generic [ref=e191]:
                    - button "50" [ref=e192] [cursor=pointer]
                    - button "100" [pressed] [ref=e193] [cursor=pointer]
                    - button "500" [ref=e194] [cursor=pointer]
                - group "Prix du billet" [ref=e195]:
                  - generic [ref=e197]:
                    - button "2 000 F CFA" [ref=e198] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e199] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e200] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e201] [cursor=pointer]
                - paragraph [ref=e202]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e203]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e204]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e205]:
                - generic [ref=e206]:
                  - heading "Clients invités (1)" [level=3] [ref=e207]:
                    - text: Clients invités
                    - generic [ref=e208]: (1)
                  - list [ref=e209]:
                    - listitem [ref=e210]:
                      - generic [ref=e211]:
                        - generic [aria-hidden] [ref=e212]: A
                        - generic [ref=e213]:
                          - generic [ref=e214]: Awa S.
                          - generic [ref=e215]: Depuis le 16/12/2026 · 5 % pendant 12 mois
                - generic [ref=e216]:
                  - heading "Prestataires invités (1)" [level=3] [ref=e217]:
                    - text: Prestataires invités
                    - generic [ref=e218]: (1)
                  - list [ref=e219]:
                    - listitem [ref=e220]:
                      - generic [ref=e221]:
                        - generic [aria-hidden] [ref=e222]: A
                        - generic [ref=e223]:
                          - generic [ref=e224]: Awa S.
                          - generic [ref=e225]: Depuis le 16/12/2026 · 7 % pendant 24 mois
                      - generic [ref=e226]: Dossier en vérification
          - region [ref=e228]:
            - heading "Mes retraits" [level=2] [ref=e229]
            - generic [ref=e230]:
              - heading "Aucun retrait" [level=3] [ref=e235]
              - paragraph [ref=e236]: Vous n’avez pas encore retiré de commissions.
          - region [ref=e237]:
            - heading "Historique du compte" [level=2] [ref=e238]
            - generic [ref=e239]:
              - heading "Aucune opération" [level=3] [ref=e245]
              - paragraph [ref=e246]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e247]:
        - link "Accueil" [ref=e248] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e253] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e258] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e262] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e266] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e272]:
    - heading "Pied de page" [level=2] [ref=e273]
    - navigation "Aide" [ref=e275]:
      - list [ref=e276]:
        - listitem [ref=e277]:
          - link "Aide" [ref=e278] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e280]:
          - link "Conditions" [ref=e281] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e282]:
          - link "Confidentialité" [ref=e283] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e284]:
          - link "Mentions légales" [ref=e285] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e286]:
      - generic [ref=e287]: © Event Village 2026
  - alert [ref=e288]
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
  60  | /**
  61  |  * Lot « Next 16 » (run 972 : deux #partenaire-code-invitation, sombre) : la page est servie en flux sous app/partner/loading.tsx.
  62  |  * React 19.3 retarde la révélation du segment arrivé (`$RC` → état `$~`, `$RV` groupé jusqu'à 300 ms) ; si l'annonce de la
  63  |  * session arrive dans cette fenêtre, la page est rendue par le navigateur (frontière « en attente » mise à jour :
  64  |  * retrySuspenseComponentWithoutHydrating, sans erreur) et la copie du serveur, CACHÉE dans le segment (`<div hidden
  65  |  * id="S:…">`, section « 4. Invitation » vide), reste dans le DOM jusqu'à `$RV`. Rien de visible pour l'utilisatrice ; le
  66  |  * contrôle strict attend donc la fin du flux (plus aucun segment caché), puis compte les champs comme avant.
  67  |  */
  68  | async function streamRevealed(page: Page): Promise<void> {
  69  |     await page.waitForFunction(() => document.readyState !== 'loading' && !document.querySelector('div[hidden][id^="S:"]'), null, { timeout: 30_000 });
  70  | }
  71  | 
  72  | async function settle(page: Page): Promise<void> {
  73  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  74  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  75  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  76  |     await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
  77  | }
  78  | 
  79  | async function shot(page: Page, name: string, width: number, theme: ThemeKey): Promise<void> {
  80  |     fs.mkdirSync(SHOTS, { recursive: true });
  81  |     await page.screenshot({ path: path.join(SHOTS, `l13c1-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: true });
  82  | }
  83  | 
  84  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  85  |     const r = await runResponsiveChecks(page, { width, phone });
> 86  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                                ^ Error: portefeuille clair (390 px) : défauts bloquants
  87  | }
  88  | 
  89  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
  90  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  91  |     await context.addInitScript((value: string) => {
  92  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  93  |         document.cookie = `ev-theme=${value}; path=/`;
  94  |     }, scheme);
  95  |     return context;
  96  | }
  97  | 
  98  | for (const theme of THEMES) {
  99  |     test(`portefeuille (deux boutons) et inscription pro avec code · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
  100 |         test.setTimeout(300_000);
  101 |         seeded ??= await seed();
  102 |         const d = seeded;
  103 | 
  104 |         // ── Portefeuille ─────────────────────────────────────────────────────────────────────────────────────────────
  105 |         const cli = await themedContext(browser, testInfo, theme.scheme, requireStorageState('client'));
  106 |         const wp = await cli.newPage();
  107 |         for (const w of WIDTHS) {
  108 |             await wp.setViewportSize({ width: w.width, height: w.height });
  109 |             await wp.goto('/wallet');
  110 |             await expect(wp.getByRole('heading', { name: 'Inviter et gagner' })).toBeVisible({ timeout: 30_000 });
  111 |             const client = wp.getByRole('button', { name: 'Inviter un client', exact: true });
  112 |             const provider = wp.getByRole('button', { name: 'Inviter un prestataire', exact: true });
  113 |             await expect(client).toBeVisible();
  114 |             await expect(provider).toBeVisible();
  115 |             const [a, b] = [await client.boundingBox(), await provider.boundingBox()];
  116 |             expect(a && b && Math.abs(a.y - b.y) < 4, 'deux boutons côte à côte (même ligne)').toBeTruthy();
  117 |             await expect(wp.locator('[data-simulateur]')).toContainText('vous gagnez environ');
  118 |             // Filleuls en prénom et initiale (au moins un de chaque, créés par le spec s'il n'y en avait pas)
  119 |             await expect(wp.locator('[data-filleuls="prestataires"] li').first()).toBeVisible();
  120 |             await expect(wp.locator('[data-filleuls="clients"] li').first()).toBeVisible();
  121 |             // Jamais un numéro de filleul à l'écran (neuf chiffres d'un mobile sénégalais, avec ou sans indicatif)
  122 |             await expect(wp.locator('[data-filleuls]').first()).not.toContainText(/(\+?221)?\s?7[05-8](\s?\d){7}/);
  123 |             await settle(wp);
  124 |             await checkLayout(wp, w.width, w.phone, `portefeuille ${theme.key}`);
  125 |             await shot(wp, 'portefeuille', w.width, theme.key);
  126 |         }
  127 |         await cli.close();
  128 | 
  129 |         // ── Inscription pro par le lien « Inviter un prestataire » ──────────────────────────────────────────────────
  130 |         const anon = await themedContext(browser, testInfo, theme.scheme);
  131 |         const rp = await anon.newPage();
  132 |         for (const w of WIDTHS) {
  133 |             await rp.setViewportSize({ width: w.width, height: w.height });
  134 |             await rp.goto(`/partner/register?ref=${encodeURIComponent(d.code)}`);
  135 |             await streamRevealed(rp);
  136 |             await expect(rp.locator('#partenaire-code-invitation')).toHaveValue(d.code, { timeout: 30_000 });
  137 |             await expect(rp.locator('[data-invitee-par]')).toHaveText(`Invitée par ${d.sponsorLabel}`, { timeout: 15_000 });
  138 |             await settle(rp);
  139 |             await checkLayout(rp, w.width, w.phone, `inscription pro ${theme.key}`);
  140 |             await shot(rp, 'inscription-pro-invitee', w.width, theme.key);
  141 |         }
  142 |         await anon.close();
  143 |     });
  144 | }
  145 | 
```