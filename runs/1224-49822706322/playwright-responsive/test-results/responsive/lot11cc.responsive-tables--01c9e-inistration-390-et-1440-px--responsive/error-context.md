# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot11cc.responsive.spec.ts >> tables d’un événement · clair : organisatrice, porte, scanner, administration (390 et 1440 px)
- Location: e2e/lot11cc.responsive.spec.ts:222:9

# Error details

```
Error: éditeur des tables : défauts bloquants
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « KS » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « KS » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
            - /url: /
        - generic [ref=e18]:
          - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e24] [cursor=pointer]':
            - generic [ref=e25]: "Mode d'affichage :"
            - generic [ref=e26]: passer en mode sombre
          - button "Notifications, 18 non lues" [ref=e33] [cursor=pointer]:
            - generic [aria-hidden] [ref=e37]: "18"
          - link "Mon profil (Khady Sarr)" [ref=e38] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e39]: KS
    - main [ref=e41]:
      - generic [ref=e43]:
        - generic [ref=e44]:
          - link "Retour à mes événements" [ref=e46] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=e52]:
            - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
            - heading "Modifier l’événement" [level=1] [ref=e57]
            - paragraph [ref=e58]: Nuit des tables 2bd082
        - status [ref=e59]:
          - generic [ref=e64]:
            - paragraph [ref=e65]: "Votre événement est validé : ce que vos modifications changent"
            - list [ref=e67]:
              - listitem [ref=e68]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
              - listitem [ref=e69]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
              - listitem [ref=e70]: "Titre : les détenteurs de billets sont prévenus dans l’application."
              - listitem [ref=e71]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
              - listitem [ref=e72]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
              - listitem [ref=e73]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
        - navigation "Étapes du formulaire" [ref=e74]:
          - paragraph [ref=e75]: Étape 4 sur 5 — Billetterie
          - list [ref=e76]:
            - listitem [ref=e77]:
              - 'button "Étape 1 : Informations générales (terminée)" [ref=e78] [cursor=pointer]'
            - listitem [ref=e83]:
              - 'button "Étape 2 : Programme (terminée)" [ref=e84] [cursor=pointer]'
            - listitem [ref=e89]:
              - 'button "Étape 3 : Accès et informations pratiques (terminée)" [ref=e90] [cursor=pointer]'
            - listitem [ref=e95]:
              - 'button "Étape 4 : Billetterie" [ref=e96] [cursor=pointer]':
                - generic [aria-hidden] [ref=e97]: "4"
            - listitem [ref=e99]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e100] [cursor=pointer]':
                - generic [aria-hidden] [ref=e101]: "5"
            - listitem [ref=e103]:
              - button "Vérifier avant d’envoyer" [ref=e104] [cursor=pointer]
        - generic [ref=e110]:
          - heading "Billetterie" [level=2] [ref=e111]
          - tablist "Billets ou tables" [ref=e113]:
            - tab "Billets" [ref=e114] [cursor=pointer]
            - tab "Tables" [active] [selected] [ref=e116] [cursor=pointer]
          - tabpanel "Tables" [ref=e118]:
            - generic [ref=e119]:
              - region "Jauge en places" [ref=e120]:
                - generic [ref=e121]:
                  - heading "Jauge en places" [level=3] [ref=e122]
                  - paragraph [ref=e123]: 48 libres
                - paragraph [ref=e124]: "152 places sur 200 : 80 en billets, 72 en tables"
                - list "Détail de la jauge" [ref=e128]:
                  - listitem [ref=e129]:
                    - text: Billets
                    - generic [ref=e131]: "80"
                  - listitem [ref=e132]:
                    - text: Tables
                    - generic [ref=e134]: "72"
                  - listitem [ref=e135]:
                    - text: Libres
                    - generic [ref=e137]: "48"
              - region [ref=e138]:
                - generic [ref=e139]:
                  - heading "Types de tables" [level=3] [ref=e140]
                  - button "Ajouter un type" [ref=e141] [cursor=pointer]
                - list [ref=e145]:
                  - listitem [ref=e146]:
                    - generic [ref=e147]:
                      - generic [ref=e148]:
                        - paragraph [ref=e149]: Carré VIP
                        - paragraph [ref=e150]: 6 places · 4 tables · 24 places en tout
                      - generic [ref=e151]: En vente
                    - paragraph [ref=e153]:
                      - text: 150 000 F CFA la table,
                      - generic [ref=e154]: soit 25 000 F CFA par personne
                    - generic [ref=e155]:
                      - generic [ref=e156]:
                        - term [ref=e157]: "Compris :"
                        - definition [ref=e158]: Une bouteille et un plateau de fruits
                      - generic [ref=e159]:
                        - term [ref=e160]: "Sur place :"
                        - definition [ref=e161]: 50 000 F de consommations sur place
                    - paragraph [ref=e162]: 1 vendue · 0 en paiement · 3 libres
                    - paragraph [ref=e163]: "Prix et places figés : une table est vendue ou en cours de paiement."
                    - generic [ref=e167]:
                      - button "Modifier" [ref=e168] [cursor=pointer]
                      - button "Arrêter la vente" [ref=e174] [cursor=pointer]
                    - paragraph [ref=e176]: "Des tables de ce type ont déjà été vendues ou mises en paiement : ce type ne se supprime plus, arrêtez plutôt sa vente."
                  - listitem [ref=e177]:
                    - generic [ref=e178]:
                      - generic [ref=e179]:
                        - paragraph [ref=e180]: Table ronde
                        - paragraph [ref=e181]: 8 places · 6 tables · 48 places en tout
                      - generic [ref=e182]: En vente
                    - paragraph [ref=e184]:
                      - text: 120 000 F CFA la table,
                      - generic [ref=e185]: soit 15 000 F CFA par personne
                    - generic [ref=e187]:
                      - term [ref=e188]: "Compris :"
                      - definition [ref=e189]: Softs à volonté
                    - paragraph [ref=e190]: 1 vendue · 1 en paiement · 4 libres
                    - paragraph [ref=e191]: "Prix et places figés : une table est vendue ou en cours de paiement."
                    - generic [ref=e195]:
                      - button "Modifier" [ref=e196] [cursor=pointer]
                      - button "Arrêter la vente" [ref=e202] [cursor=pointer]
                    - paragraph [ref=e204]: "Des tables de ce type ont déjà été vendues ou mises en paiement : ce type ne se supprime plus, arrêtez plutôt sa vente."
              - region [ref=e205]:
                - generic [ref=e206]:
                  - heading "Tables et plan" [level=3] [ref=e207]
                  - paragraph [ref=e208]: 10 tables enregistrées
                - tablist "Vue des tables" [ref=e210]:
                  - tab "Plan" [selected] [ref=e211] [cursor=pointer]
                  - tab "Liste et numéros" [ref=e213] [cursor=pointer]
                - tabpanel "Plan" [ref=e215]:
                  - generic [ref=e216]:
                    - region [ref=e217]:
                      - heading "Gabarits en un geste" [level=4] [ref=e218]
                      - generic [ref=e223]:
                        - generic [ref=e224]:
                          - generic [ref=e225]: Type de table
                          - combobox "Type de table" [ref=e228] [cursor=pointer]:
                            - option "Carré VIP" [selected]
                            - option "Table ronde"
                        - generic [ref=e229]:
                          - generic [ref=e230]: Disposition
                          - combobox "Disposition" [ref=e233] [cursor=pointer]:
                            - option "4 tables en 2 rangées" [selected]
                            - option "Carré de 4 tables"
                            - option "4 tables en cercle"
                            - option "4 tables sur une ligne"
                        - generic [ref=e234]:
                          - generic [ref=e235]: Où
                          - combobox "Où" [ref=e238] [cursor=pointer]:
                            - option "Tout le plan" [selected]
                            - option "Moitié haute"
                            - option "Moitié basse"
                        - button "Disposer" [ref=e239] [cursor=pointer]
                      - generic [ref=e242]:
                        - generic [ref=e243]:
                          - generic [ref=e244] [cursor=pointer]: Aligner sur la grille
                          - paragraph [ref=e245]: "Les tables déplacées se posent sur une grille douce : les rangées restent droites."
                        - generic [ref=e246]:
                          - generic [aria-hidden] [ref=e247]: Activé
                          - switch "Aligner sur la grille" [checked] [ref=e248] [cursor=pointer]
                    - generic [ref=e250]:
                      - generic [ref=e251]:
                        - group "Plan des tables de l’événement" [ref=e252]:
                          - generic [ref=e253]:
                            - button "Table 1, 6 places, forme carrée, Carré VIP" [ref=e254]:
                              - generic [aria-hidden] [ref=e256]:
                                - generic [ref=e257]: "1"
                                - generic [ref=e258]: "6"
                            - button "Table 2, 6 places, forme carrée, Carré VIP" [ref=e264]:
                              - generic [aria-hidden] [ref=e266]:
                                - generic [ref=e267]: "2"
                                - generic [ref=e268]: "6"
                            - button "Table 3, 6 places, forme carrée, Carré VIP" [ref=e274]:
                              - generic [aria-hidden] [ref=e276]:
                                - generic [ref=e277]: "3"
                                - generic [ref=e278]: "6"
                            - button "Table 4, 6 places, forme carrée, Carré VIP" [ref=e284]:
                              - generic [aria-hidden] [ref=e286]:
                                - generic [ref=e287]: "4"
                                - generic [ref=e288]: "6"
                            - button "Table 5, 8 places, forme ronde, Table ronde" [ref=e294]:
                              - generic [aria-hidden] [ref=e296]:
                                - generic [ref=e297]: "5"
                                - generic [ref=e298]: "8"
                            - button "Table 6, 8 places, forme ronde, Table ronde" [ref=e304]:
                              - generic [aria-hidden] [ref=e306]:
                                - generic [ref=e307]: "6"
                                - generic [ref=e308]: "8"
                            - button "Table 7, 8 places, forme ronde, Table ronde" [ref=e314]:
                              - generic [aria-hidden] [ref=e316]:
                                - generic [ref=e317]: "7"
                                - generic [ref=e318]: "8"
                            - button "Table 8, 8 places, forme ronde, Table ronde" [ref=e324]:
                              - generic [aria-hidden] [ref=e326]:
                                - generic [ref=e327]: "8"
                                - generic [ref=e328]: "8"
                            - button "Table 9, 8 places, forme ronde, Table ronde" [ref=e334]:
                              - generic [aria-hidden] [ref=e336]:
                                - generic [ref=e337]: "9"
                                - generic [ref=e338]: "8"
                            - button "Table 10, 8 places, forme ronde, Table ronde" [ref=e344]:
                              - generic [aria-hidden] [ref=e346]:
                                - generic [ref=e347]: "10"
                                - generic [ref=e348]: "8"
                        - paragraph [ref=e354]: "Flèches : déplacer de 1 %. Majuscule et flèches : déplacer de 5 %. Touche R : tourner la table de 15 degrés."
                        - paragraph [ref=e355]
                      - region "Réglages de l’élément choisi" [ref=e357]:
                        - paragraph [ref=e358]: "Touchez une table ou une zone du plan pour la régler : position, forme, rotation, taille."
                    - region "Plan montré aux clients" [ref=e359]:
                      - generic [ref=e361]:
                        - generic [ref=e362]:
                          - generic [ref=e363] [cursor=pointer]: Montrer le plan aux clients
                          - paragraph [ref=e364]: Les clients choisissent leur table sur le plan.
                        - generic [ref=e365]:
                          - generic [aria-hidden] [ref=e366]: Activé
                          - switch "Montrer le plan aux clients" [checked] [ref=e367] [cursor=pointer]
                      - group "Aperçu de la vue client" [ref=e369]:
                        - generic [ref=e370]: "Vue client :"
                        - button "Téléphone" [ref=e371] [cursor=pointer]
                        - button "Ordinateur" [ref=e376] [cursor=pointer]
              - paragraph [ref=e381]: Aucune commission sur les tables. Le client paie la table en entier, plus les frais de service habituels ; chaque invité reçoit son billet.
          - generic [ref=e384]:
            - button "Précédent" [ref=e385] [cursor=pointer]
            - generic [ref=e390]:
              - button "Suivant" [ref=e391] [cursor=pointer]
              - button "Enregistrer les modifications" [ref=e396] [cursor=pointer]
  - alert [ref=e403]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 11c-c — tables d'un événement : écrans de l'organisatrice, de la porte, du scanner et de l'administration, de bout en
  3   |  * bout sur le serveur construit (job « responsive » de la CI : nom en « …responsive.spec.ts »).
  4   |  *
  5   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : un événement publié de la partenaire de
  6   |  * démonstration « organisateur3 » (aucun autre spec ne lit ses chiffres), deux types de tables placées sur le plan
  7   |  * (« Carré VIP » 4 × 6 places, « Table ronde » 6 × 8 places), deux tables vendues par le vrai achat (route du serveur, faux
  8   |  * SamirPay, vrai webhook), une troisième en paiement, une place envoyée et acceptée par une invitée, deux places entrées
  9   |  * (scan manuel du contrôleur affecté). Service des tables ouvert le temps du spec par le compteur partagé avec le spec du 11c-b (e2e/support/tables-service).
  10  |  *
  11  |  * Pour chaque thème (clair, sombre) et chaque largeur (390 et 1440 px) : contrôle responsive (0 défaut bloquant) et
  12  |  * capture de l'éditeur, du plan en édition, de la jauge, de la vue client, d'un type figé, du pilotage, de la porte (table
  13  |  * ouverte, plein écran, impression), de la porte du contrôleur, du badge du scanner et de la fiche de l'administration.
  14  |  * Captures : .e2e-captures/captures-responsive/l11cc-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  15  |  */
  16  | import fs from 'node:fs';
  17  | import path from 'node:path';
  18  | import { createHash, randomUUID } from 'node:crypto';
  19  | import { request as pwRequest, type Browser, type BrowserContext, type Page, type TestInfo } from '@playwright/test';
  20  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  21  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  22  | import { createClientAccount, createControllerAccount, createPublishedEvent, partnerPosterOf, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
  23  | import { fakeServices } from './support/parcours';
  24  | import { runResponsiveChecks } from './support/responsive-checks';
  25  | import { openTablesService, releaseTablesService } from './support/tables-service';
  26  | import { installFakeCamera } from './support/fake-camera';
  27  | import { requireStorageState, TEST_PASSWORD } from './support/accounts';
  28  | import { APP_URL } from './support/env';
  29  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  30  | 
  31  | test.describe.configure({ mode: 'serial' });
  32  | 
  33  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  34  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  35  | const WIDTHS = [{ width: 390, height: 844, phone: true }, { width: 1440, height: 900, phone: false }] as const;
  36  | const STAMP = randomUUID().slice(0, 6);
  37  | 
  38  | interface Seeded { eventId: string; title: string; controller: ControllerAccount; seatNumber: string }
  39  | 
  40  | async function settle(page: Page): Promise<void> {
  41  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  42  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  43  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  44  |     await page.waitForTimeout(350); // fin des transitions (≤ 300 ms)
  45  | }
  46  | 
  47  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  48  |     fs.mkdirSync(SHOTS, { recursive: true });
  49  |     await page.screenshot({ path: path.join(SHOTS, `l11cc-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  50  | }
  51  | 
  52  | /** Contrôle responsive de la page affichée : aucun défaut bloquant (défilement horizontal, texte coupé, chevauchement…). */
  53  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  54  |     const r = await runResponsiveChecks(page, { width, phone });
> 55  |     expect(r.blocking, `${label} : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                  ^ Error: éditeur des tables : défauts bloquants
  56  | }
  57  | 
  58  | type SessionState = Awaited<ReturnType<BrowserContext['storageState']>>;
  59  | 
  60  | /**
  61  |  * Une connexion par compte et par spec (runs 722 et 1133 : la route compte les essais par adresse IP, 30 par
  62  |  * heure partagées avec la phase de connexion et les specs lot11cb, lot12c et cvcb ; la seconde connexion de
  63  |  * l'organisatrice ou du contrôleur, au thème sombre, tombait sur LOGIN_RATE_LIMITED). La session ouverte au
  64  |  * premier thème est reprise par le second, thème de chaque contexte toujours posé par themedContext.
  65  |  */
  66  | let ownerSession: SessionState | null = null;
  67  | let controllerSession: SessionState | null = null;
  68  | 
  69  | /** Session seulement : le thème est posé par chaque contexte (cookie et stockage), jamais repris d'un autre. */
  70  | function sessionOnly(state: SessionState): SessionState {
  71  |     return {
  72  |         cookies: state.cookies.filter((c) => c.name !== 'ev-theme'),
  73  |         origins: state.origins.map((o) => ({ ...o, localStorage: o.localStorage.filter((l) => l.name !== 'ev-theme') })),
  74  |     };
  75  | }
  76  | 
  77  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string | SessionState): Promise<BrowserContext> {
  78  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  79  |     await context.addInitScript((value: string) => {
  80  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  81  |         document.cookie = `ev-theme=${value}; path=/`;
  82  |     }, scheme);
  83  |     return context;
  84  | }
  85  | 
  86  | async function login(context: BrowserContext, identifier: string): Promise<void> {
  87  |     const res = await context.request.post(`${APP_URL}/api/auth/login`, { data: { identifier, password: TEST_PASSWORD } });
  88  |     expect(res.status(), `connexion de ${identifier} : ${await res.text()}`).toBe(200);
  89  | }
  90  | 
  91  | function dakar(at: Date): { date: string; time: string } {
  92  |     const iso = at.toISOString();
  93  |     return { date: iso.slice(0, 10), time: `${iso.slice(11, 16)}:00` };
  94  | }
  95  | 
  96  | async function waitFor<T>(label: string, read: () => Promise<T | null>, timeoutMs = 30_000): Promise<T> {
  97  |     const t0 = Date.now();
  98  |     for (;;) {
  99  |         const v = await read();
  100 |         if (v !== null) return v;
  101 |         if (Date.now() - t0 > timeoutMs) throw new Error(`[l11cc] ${label} : rien après ${timeoutMs} ms`);
  102 |         await new Promise((r) => setTimeout(r, 400));
  103 |     }
  104 | }
  105 | 
  106 | /** Achat d'une table par la vraie route ; `complete` : paiement confirmé par le faux SamirPay et le vrai webhook. */
  107 | async function buyTable(eventId: string, buyer: ControllerAccount, typeId: string, tableId: string, complete: boolean): Promise<string | null> {
  108 |     const api = await pwRequest.newContext({ baseURL: APP_URL });
  109 |     try {
  110 |         const log = await api.post('/api/auth/login', { data: { identifier: buyer.email, password: TEST_PASSWORD } });
  111 |         expect(log.status(), `connexion de l’acheteuse : ${await log.text()}`).toBe(200);
  112 |         const res = await api.post(`/api/events/${eventId}/tables/checkout`, {
  113 |             headers: { 'Idempotency-Key': `l11cc-${randomUUID()}` },
  114 |             data: { typeId, tableId, operator: 'WAVE', payerPhone: buyer.local, legal: { conditionsVersion: '1.0', noWithdrawal: true } }, // lot « Légal A »
  115 |         });
  116 |         const body = await res.json() as Record<string, unknown>;
  117 |         expect(res.status(), `achat de la table : ${JSON.stringify(body)}`).toBe(200);
  118 |         const paymentId = String(body.payment_id ?? '');
  119 |         if (!complete) return null;
  120 |         const { data: pay, error } = await serviceClient().from('payments').select('external_transaction_id').eq('id', paymentId).single();
  121 |         if (error || !pay?.external_transaction_id) throw new Error(`[l11cc] transaction du paiement ${paymentId} : ${error?.message ?? 'absente'}`);
  122 |         const done = await fakeServices('/__test/samirpay/complete', { transactionId: pay.external_transaction_id });
  123 |         expect(done.json.webhookStatus, `webhook réel : ${JSON.stringify(done.json)}`).toBe(200);
  124 |         return waitFor('vente de la table', async () => {
  125 |             const { data } = await serviceClient().from('event_table_bookings').select('id').eq('payment_id', paymentId).maybeSingle();
  126 |             return data ? String(data.id) : null;
  127 |         });
  128 |     } finally {
  129 |         await api.dispose();
  130 |     }
  131 | }
  132 | 
  133 | async function seed(superadmin: string): Promise<Seeded> {
  134 |     const owner = readDemoIds().accounts.organisateur3;
  135 |     const service = serviceClient();
  136 |     const start = new Date(Date.now() + 60 * 60_000);
  137 |     const end = new Date(start.getTime() + 4 * 3600_000);
  138 |     const s = dakar(start);
  139 |     const e = dakar(end);
  140 |     const title = `Nuit des tables ${STAMP}`;
  141 |     const eventId = await createPublishedEvent({
  142 |         partnerUserId: owner.userId, superadminId: superadmin, title,
  143 |         description: 'Captures du lot 11c-c (tables d’un événement). Données fictives.',
  144 |         startDate: s.date, startTime: s.time, endDate: e.date, endTime: e.time,
  145 |         location: 'Terrasse de la Corniche', city: 'Dakar', capacity: 200,
  146 |         imageUrl: await partnerPosterOf(owner.userId),
  147 |         categories: [{ name: 'Entrée', price: 5_000, total: 80 }],
  148 |     });
  149 |     const vip = await rpcOk('event_table_type_save', {
  150 |         event_id: eventId, actor_id: owner.userId, count: 4,
  151 |         type: { name: 'Carré VIP', seats: 6, price: 150_000, included_text: 'Une bouteille et un plateau de fruits', onsite_note: '50 000 F de consommations sur place', payment_mode: 'FULL' },
  152 |     });
  153 |     const ronde = await rpcOk('event_table_type_save', {
  154 |         event_id: eventId, actor_id: owner.userId, count: 6,
  155 |         type: { name: 'Table ronde', seats: 8, price: 120_000, included_text: 'Softs à volonté', payment_mode: 'FULL' },
```