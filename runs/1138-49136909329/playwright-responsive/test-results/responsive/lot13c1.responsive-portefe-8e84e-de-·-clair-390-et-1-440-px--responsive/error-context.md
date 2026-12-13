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
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode sombre
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e37]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e38]
            - paragraph [ref=e39]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e40]:
            - heading "Soldes" [level=2] [ref=e41]
            - generic [ref=e42]:
              - generic [ref=e43]:
                - generic [ref=e44]: Disponible au retrait
                - generic [ref=e45]: Client standard
              - paragraph [ref=e49]: 0 F CFA
              - paragraph [ref=e50]: Commissions validées, retirables dès maintenant.
            - generic [ref=e51]:
              - generic [ref=e52]:
                - paragraph [ref=e53]: En attente
                - paragraph [ref=e57]: 0 F CFA
                - paragraph [ref=e58]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e59]:
                - paragraph [ref=e60]: Retraits en cours
                - paragraph [ref=e64]: 0 F CFA
                - paragraph [ref=e65]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e66]:
                - paragraph [ref=e67]: À compenser
                - paragraph [ref=e71]: 0 F CFA
                - paragraph [ref=e72]: Aucune somme à compenser.
          - region [ref=e73]:
            - generic [ref=e74]:
              - heading "Retirer mes commissions" [level=2] [ref=e75]
              - paragraph [ref=e79]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e80]:
              - listitem [ref=e81]:
                - generic [aria-hidden] [ref=e82]: "1"
                - generic [ref=e83]: Demande
              - listitem [ref=e85]:
                - generic [aria-hidden] [ref=e86]: "2"
                - generic [ref=e87]: Code SMS
              - listitem [ref=e89]:
                - generic [aria-hidden] [ref=e90]: "3"
                - generic [ref=e91]: Suivi
            - generic [ref=e92]:
              - group "Recevoir sur" [ref=e93]:
                - generic [ref=e94]: Recevoir sur *
                - generic [ref=e95]:
                  - generic [ref=e96] [cursor=pointer]:
                    - radio "Wave" [ref=e97]
                    - generic [ref=e98]: Wave
                  - generic [ref=e101] [cursor=pointer]:
                    - radio "Orange Money" [ref=e102]
                    - generic [ref=e103]: Orange Money
              - generic [ref=e106]:
                - generic [ref=e107]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e108]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e109]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e110]:
                - generic [ref=e111]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e112]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e113]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e114]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=e115]
          - region [ref=e121]:
            - generic [ref=e128]:
              - heading "Inviter et gagner" [level=2] [ref=e129]
              - paragraph [ref=e130]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e131]:
              - generic [ref=e132]:
                - generic [ref=e133]:
                  - button "Inviter un client" [ref=e138] [cursor=pointer]
                  - paragraph [ref=e147]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e148] [cursor=pointer]: Copier le lien
                - generic [ref=e152]:
                  - button "Inviter un prestataire" [ref=e159] [cursor=pointer]
                  - paragraph [ref=e168]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e169] [cursor=pointer]: Copier le lien
              - paragraph [ref=e173]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e174]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e178]
                - group "Billets vendus" [ref=e179]:
                  - generic [ref=e181]:
                    - button "50" [ref=e182] [cursor=pointer]
                    - button "100" [pressed] [ref=e183] [cursor=pointer]
                    - button "500" [ref=e184] [cursor=pointer]
                - group "Prix du billet" [ref=e185]:
                  - generic [ref=e187]:
                    - button "2 000 F CFA" [ref=e188] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e189] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e190] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e191] [cursor=pointer]
                - paragraph [ref=e192]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e193]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e194]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e195]:
                - generic [ref=e196]:
                  - heading "Clients invités (1)" [level=3] [ref=e197]:
                    - text: Clients invités
                    - generic [ref=e198]: (1)
                  - list [ref=e199]:
                    - listitem [ref=e200]:
                      - generic [ref=e201]:
                        - generic [aria-hidden] [ref=e202]: A
                        - generic [ref=e203]:
                          - generic [ref=e204]: Awa S.
                          - generic [ref=e205]: Depuis le 13/12/2026 · 5 % pendant 12 mois
                - generic [ref=e206]:
                  - heading "Prestataires invités (1)" [level=3] [ref=e207]:
                    - text: Prestataires invités
                    - generic [ref=e208]: (1)
                  - list [ref=e209]:
                    - listitem [ref=e210]:
                      - generic [ref=e211]:
                        - generic [aria-hidden] [ref=e212]: A
                        - generic [ref=e213]:
                          - generic [ref=e214]: Awa S.
                          - generic [ref=e215]: Depuis le 13/12/2026 · 7 % pendant 24 mois
                      - generic [ref=e216]: Dossier en vérification
          - region [ref=e218]:
            - heading "Mes retraits" [level=2] [ref=e219]
            - generic [ref=e220]:
              - heading "Aucun retrait" [level=3] [ref=e225]
              - paragraph [ref=e226]: Vous n’avez pas encore retiré de commissions.
          - region [ref=e227]:
            - heading "Historique du compte" [level=2] [ref=e228]
            - generic [ref=e229]:
              - heading "Aucune opération" [level=3] [ref=e235]
              - paragraph [ref=e236]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e237]:
        - link "Accueil" [ref=e239] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e245] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e251] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e256] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e261]: "13"
          - generic [ref=e262]:
            - text: Notifications
            - generic [ref=e263]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e264] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e271]:
    - heading "Pied de page" [level=2] [ref=e272]
    - generic [ref=e273]:
      - generic [ref=e274]:
        - paragraph [ref=e275]: Event Village
        - paragraph [ref=e276]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e277]:
        - paragraph [ref=e278]: Sortir
        - list [ref=e279]:
          - listitem [ref=e280]:
            - link "Explorer les événements" [ref=e281] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e282]:
            - link "Aujourd’hui" [ref=e283] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e284]:
            - link "Ce week-end" [ref=e285] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e286]:
            - link "Événements gratuits" [ref=e287] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e288]:
        - paragraph [ref=e289]: Services
        - list [ref=e290]:
          - listitem [ref=e291]:
            - link "Billetterie" [ref=e292] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e293]:
            - link "Salles de fête" [ref=e294] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e295]:
            - link "Restaurants et tables" [ref=e296] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e297]:
        - paragraph [ref=e298]: Mon compte
        - list [ref=e299]:
          - listitem [ref=e300]:
            - link "Mes billets" [ref=e301] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e302]:
            - link "Mes commandes" [ref=e303] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e304]:
            - link "Notifications" [ref=e305] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e306]:
            - link "Mon profil" [ref=e307] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e308]:
        - paragraph [ref=e309]: Professionnels
        - list [ref=e310]:
          - listitem [ref=e311]:
            - link "Vendre mes billets" [ref=e312] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e313]:
            - link "Proposer ma salle ou mon restaurant" [ref=e314] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e315]:
        - paragraph [ref=e316]: Event Village
        - list [ref=e317]:
          - listitem [ref=e318]:
            - link "Aide et contact" [ref=e319] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e320]:
            - link "Conditions générales" [ref=e321] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e322]:
            - link "Confidentialité" [ref=e323] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e324]:
            - link "Mentions légales" [ref=e325] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e326]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e327]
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