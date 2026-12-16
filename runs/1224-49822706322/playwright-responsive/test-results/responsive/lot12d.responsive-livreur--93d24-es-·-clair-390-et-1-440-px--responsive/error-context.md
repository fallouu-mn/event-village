# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12d.responsive.spec.ts >> livreur, administration, fermeture, pause, signalement, allergènes · clair (390 et 1 440 px)
- Location: e2e/lot12d.responsive.spec.ts:287:9

# Error details

```
Error: livraisons du jour (390 px) : défauts bloquants
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AC » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AC » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications" [ref=e34] [cursor=pointer]
            - link "Mon profil (Awa Client)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AC
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e46]:
            - heading "Mes livraisons" [level=1] [ref=e47]
            - paragraph [ref=e48]: Les livraisons qui vous sont confiées aujourd’hui.
          - region [ref=e49]:
            - heading "Invitations à répondre" [level=2] [ref=e50]
            - list [ref=e51]:
              - listitem [ref=e52]:
                - link "Saloum Culture vous invite à livrer" [ref=e53] [cursor=pointer]:
                  - /url: /courier/invitations/9ab47be3-1e1e-4a40-91e9-ec6dc11ce604
          - region [ref=e60]:
            - heading "En route 2" [level=2] [ref=e61]:
              - text: En route
              - generic [ref=e62]: "2"
            - list [ref=e63]:
              - listitem [ref=e64]:
                - link "Livraison CMD-261216-61B319, En route, Le Baobab 88e2ec" [ref=e65] [cursor=pointer]:
                  - /url: /courier/orders/9f84f30f-5466-4250-a7d9-a7d359c34795
                  - generic [ref=e66]:
                    - generic [ref=e67]:
                      - generic [ref=e68]: CMD-261216-61B319
                      - generic [ref=e69]: En route
                    - paragraph [ref=e70]:
                      - generic [ref=e76]: Le Baobab 88e2ec
                    - paragraph [ref=e77]:
                      - generic [ref=e81]: Villa 7, rue 10 Médina, face à la mosquée
                    - paragraph [ref=e82]: Prévue vers 15 h 02
                  - paragraph [ref=e87]:
                    - generic [ref=e88]: À encaisser
                    - generic [ref=e92]: 4 500 F CFA
              - listitem [ref=e95]:
                - link "Livraison CMD-261216-3F55BA, En route, Le Baobab 88e2ec" [ref=e96] [cursor=pointer]:
                  - /url: /courier/orders/5696feae-9881-4221-ac1c-94b30401f5d4
                  - generic [ref=e97]:
                    - generic [ref=e98]:
                      - generic [ref=e99]: CMD-261216-3F55BA
                      - generic [ref=e100]: En route
                    - paragraph [ref=e101]:
                      - generic [ref=e107]: Le Baobab 88e2ec
                    - paragraph [ref=e108]:
                      - generic [ref=e112]: Villa 7, rue 10 Médina, face à la mosquée
                    - paragraph [ref=e113]: Prévue vers 15 h 07
                  - paragraph [ref=e118]:
                    - generic [ref=e119]: À encaisser
                    - generic [ref=e123]: 10 000 F CFA
          - region [ref=e126]:
            - heading "Client absent 2" [level=2] [ref=e127]:
              - text: Client absent
              - generic [ref=e128]: "2"
            - list [ref=e129]:
              - listitem [ref=e130]:
                - link "Livraison CMD-261216-202D0D, Client absent, Le Baobab 88e2ec" [ref=e131] [cursor=pointer]:
                  - /url: /courier/orders/ed8b6378-9a42-4d38-ae34-eee0ee733790
                  - generic [ref=e132]:
                    - generic [ref=e133]:
                      - generic [ref=e134]: CMD-261216-202D0D
                      - generic [ref=e135]: Client absent
                    - paragraph [ref=e136]:
                      - generic [ref=e142]: Le Baobab 88e2ec
                    - paragraph [ref=e143]:
                      - generic [ref=e147]: Villa 7, rue 10 Médina, face à la mosquée
                    - paragraph [ref=e148]: Prévue vers 15 h 12
                  - paragraph [ref=e153]:
                    - generic [ref=e154]: À encaisser
                    - generic [ref=e158]: 4 500 F CFA
              - listitem [ref=e161]:
                - link "Livraison CMD-261216-70C442, Décision de l’équipe, Le Baobab 88e2ec" [ref=e162] [cursor=pointer]:
                  - /url: /courier/orders/e831c09a-663a-4a45-8554-0111188f136a
                  - generic [ref=e163]:
                    - generic [ref=e164]:
                      - generic [ref=e165]: CMD-261216-70C442
                      - generic [ref=e166]: Décision de l’équipe
                    - paragraph [ref=e167]:
                      - generic [ref=e173]: Le Baobab 88e2ec
                    - paragraph [ref=e174]:
                      - generic [ref=e178]: Villa 7, rue 10 Médina, face à la mosquée
                    - paragraph [ref=e179]: Prévue vers 15 h 12
          - region [ref=e186]:
            - heading "Prêtes à partir 1" [level=2] [ref=e187]:
              - text: Prêtes à partir
              - generic [ref=e188]: "1"
            - list [ref=e189]:
              - listitem [ref=e190]:
                - link "Livraison CMD-261216-9624E7, Prête à partir, Le Baobab 88e2ec" [ref=e191] [cursor=pointer]:
                  - /url: /courier/orders/5f2dde5e-c54d-489c-ae9d-4a9415cffce4
                  - generic [ref=e192]:
                    - generic [ref=e193]:
                      - generic [ref=e194]: CMD-261216-9624E7
                      - generic [ref=e195]: Prête à partir
                    - paragraph [ref=e196]:
                      - generic [ref=e202]: Le Baobab 88e2ec
                    - paragraph [ref=e203]:
                      - generic [ref=e207]: "Quartier : Médina – Fass"
                    - paragraph [ref=e208]: Prévue vers 15 h 13
                  - paragraph [ref=e213]:
                    - generic [ref=e214]: À encaisser
                    - generic [ref=e218]: 12 500 F CFA
          - region [ref=e221]:
            - heading "Terminées aujourd’hui 1" [level=2] [ref=e222]:
              - text: Terminées aujourd’hui
              - generic [ref=e223]: "1"
            - list [ref=e224]:
              - listitem [ref=e225]:
                - generic [ref=e226]:
                  - paragraph [ref=e227]: CMD-261216-A08465
                  - paragraph [ref=e228]: Le Baobab 88e2ec · Médina – Fass
                - generic [ref=e229]:
                  - paragraph [ref=e230]: Livrée à 14 h 52
                  - paragraph [ref=e231]: "Reste reçu : 9 000 F CFA"
          - region [ref=e232]:
            - heading "Espèces du jour" [level=2] [ref=e233]
            - generic [ref=e237]:
              - generic [ref=e238]:
                - paragraph [ref=e239]: Total à remettre aux restaurants
                - paragraph [ref=e240]: 9 000 F CFA
              - list "Par restaurant" [ref=e241]:
                - listitem [ref=e242]:
                  - generic [ref=e243]: Le Baobab 88e2ec
                  - generic [ref=e244]:
                    - generic [ref=e245]: "À remettre : 9 000 F CFA"
                    - generic [ref=e246]: "Remis : 0 F CFA"
              - group [ref=e247]:
                - generic "Détail par commande" [ref=e248] [cursor=pointer]
              - paragraph [ref=e249]: "Remettez ces espèces au restaurant : c’est lui qui confirme « Remis au restaurant »."
    - navigation "Navigation rapide":
      - generic [ref=e250]:
        - link "Accueil" [ref=e251] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e256] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e261] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e265] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e269] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e274]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 12d — commandes : espace du livreur (livraisons du jour, livraison prête, saisie du code et reste en espèces, client
  3   |  * absent, invitation), administration des commandes (liste « À décider », fiche, décision après une absence), partenaire
  4   |  * (commandes prévues pendant une fermeture, pause des commandes) et client (signaler un problème, signalement envoyé,
  5   |  * bandeau de pause, allergènes et piment), de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
  6   |  * « …responsive.spec.ts »).
  7   |  *
  8   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : un établissement neuf de la partenaire de
  9   |  * démonstration « organisateur » (session déjà préparée), validé, ouvert 24 h sur 24, qui prend des commandes (livraison, retrait, paiement à la
  10  |  * remise : aucun paiement réel) ; des plats avec allergènes et piment ; un livreur actif (fumee-client), invité aussi par
  11  |  * « organisateur2 » (invitation en attente), qui passe aussi deux commandes à retirer comme client ; des livraisons à chaque étape (prête, en route, client absent en attente,
  12  |  * client absent à décider : horloge avancée par une écriture LOCALE de la base, SUPABASE_DB_URL de .env.e2e, hôte local
  13  |  * vérifié) ; deux commandes en préparation du même compte, client cette fois (dont une signalée) ; une commande prévue demain dans une
  14  |  * fermeture exceptionnelle posée ensuite ; une pause de 60 minutes.
  15  |  * Correctifs après contre-vérification : livraison prête sans adresse ni numéro (quartier seulement), « Je suis devant chez
  16  |  * vous » (bouton, puis client prévenu), espèces du jour du livreur et espèces à recevoir de la partenaire (remise contre le
  17  |  * code avec reste en espèces), page /courier/invitations (redirection vers l'invitation en attente), choix de qui prend en
  18  |  * charge le remboursement (absence à décider payée en ligne : paiement créé et confirmé par les fonctions en base, sans
  19  |  * opérateur), payeur affiché sur la fiche d'une commande annulée par l'équipe, pause proposée (second établissement, commande
  20  |  * qui attend depuis plus de 10 minutes), lien vers les commandes dans /admin/services.
  21  |  *
  22  |  * Interrupteurs : features.orders_enabled par le compteur partagé e2e/support/orders-service.ts (lots 12b et 12c) ;
  23  |  * features.tables_enabled (page des fermetures, sous la garde des tables) par e2e/support/tables-service.ts ; sous le verrou
  24  |  * des services (groupe « services »).
  25  |  *
  26  |  * AUCUNE connexion dans le spec : le quota de 30 connexions par adresse et par heure du job (PASSWORD_LOGIN_PER_IP_HOUR) est
  27  |  * atteint par la préparation des sessions et les autres specs (runs 789 et 793 : 429). Sessions préparées reprises : le client
  28  |  * du seed de test (fumee-client, lu par aucun autre spec du job responsive) est le livreur, et le client de ses deux
  29  |  * commandes à retirer ; organisateur (partenaire) ; fumee-superadmin (administration).
  30  |  * Pour chaque thème (clair, sombre) et chaque largeur (390 et 1 440 px) : contrôle responsive (0 défaut bloquant) et
  31  |  * capture. Captures : .e2e-captures/captures-responsive/l12d-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  32  |  */
  33  | import fs from 'node:fs';
  34  | import path from 'node:path';
  35  | import { randomUUID } from 'node:crypto';
  36  | import { Client } from 'pg';
  37  | import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
  38  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  39  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  40  | import { createClientAccount, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
  41  | import { runResponsiveChecks } from './support/responsive-checks';
  42  | import { requireStorageState } from './support/accounts';
  43  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  44  | import { openTablesService, releaseTablesService } from './support/tables-service';
  45  | import { e2eConfig } from './support/env';
  46  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  47  | 
  48  | test.describe.configure({ mode: 'serial' });
  49  | 
  50  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  51  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  52  | const WIDTHS = [
  53  |     { width: 390, height: 844, phone: true },
  54  |     { width: 1440, height: 900, phone: false },
  55  | ] as const;
  56  | const STAMP = randomUUID().slice(0, 6);
  57  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  58  | const WHO = 'lot12d';
  59  | 
  60  | interface Ref { id: string; number: string }
  61  | interface Seeded {
  62  |     venueId: string;
  63  |     closureId: string;
  64  |     invitationId: string;
  65  |     courier: ControllerAccount;
  66  |     orders: { prete: Ref; route: Ref; absent: Ref; equipe: Ref; prep: Ref; signale: Ref; fermeture: Ref; devant: Ref; especes: Ref; annulee: Ref };
  67  | }
  68  | 
  69  | async function settle(page: Page): Promise<void> {
  70  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  71  |     // Écrans relus toutes les 10 à 15 s : jamais « réseau au repos » ; attente bornée
  72  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  73  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  74  |     await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
  75  | }
  76  | 
  77  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  78  |     fs.mkdirSync(SHOTS, { recursive: true });
  79  |     await page.screenshot({ path: path.join(SHOTS, `l12d-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  80  | }
  81  | 
  82  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  83  |     const r = await runResponsiveChecks(page, { width, phone });
> 84  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                                ^ Error: livraisons du jour (390 px) : défauts bloquants
  85  | }
  86  | 
  87  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
  88  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  89  |     await context.addInitScript((value: string) => {
  90  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  91  |         document.cookie = `ev-theme=${value}; path=/`;
  92  |     }, scheme);
  93  |     return context;
  94  | }
  95  | 
  96  | async function title(page: Page, name: string | RegExp): Promise<void> {
  97  |     const heading = typeof name === 'string' ? page.getByRole('heading', { level: 1, name, exact: true }) : page.getByRole('heading', { level: 1, name });
  98  |     await expect(heading.first()).toBeVisible({ timeout: 30_000 });
  99  | }
  100 | 
  101 | /** Écriture LOCALE de la base (horloge des tests) : hôte local vérifié, drapeau des fonctions de commande posé. */
  102 | async function localSql(text: string, params: unknown[]): Promise<void> {
  103 |     e2eConfig();
  104 |     const url = process.env.SUPABASE_DB_URL;
  105 |     if (!url) throw new Error('[l12d] SUPABASE_DB_URL absent de .env.e2e : horloge de l’absence impossible à avancer');
  106 |     const host = new URL(url).hostname;
  107 |     if (!['localhost', '127.0.0.1', '::1'].includes(host)) throw new Error(`[l12d] SUPABASE_DB_URL non locale (${host})`);
  108 |     const c = new Client({ connectionString: url, application_name: 'ev-e2e-l12d' });
  109 |     await c.connect();
  110 |     try {
  111 |         await c.query('BEGIN');
  112 |         await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
  113 |         await c.query(text, params);
  114 |         await c.query('COMMIT');
  115 |     } finally {
  116 |         await c.end();
  117 |     }
  118 | }
  119 | 
  120 | /** Compte du seed de test (session préparée) : identifiant, numéro, prénom et nom. */
  121 | async function fixtureAccount(email: string): Promise<ControllerAccount> {
  122 |     const userId = await userIdByEmail(email);
  123 |     const { data, error } = await serviceClient().from('users').select('phone, first_name, last_name').eq('id', userId).single();
  124 |     if (error || !data?.phone) throw new Error(`[l12d] compte ${email} : ${error?.message ?? 'sans numéro'}`);
  125 |     const phone = String(data.phone);
  126 |     return { userId, email, phone, local: phone.replace(/^\+221/, ''), firstName: String(data.first_name ?? ''), lastName: String(data.last_name ?? '') };
  127 | }
  128 | 
  129 | function tomorrow(): string {
  130 |     return new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  131 | }
  132 | 
  133 | async function seed(superadmin: string): Promise<Seeded> {
  134 |     const demo = readDemoIds().accounts;
  135 |     const owner = demo.organisateur;
  136 |     const service = serviceClient();
  137 |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).order('created_at').limit(1).maybeSingle();
  138 |     if (fErr || !fiche || fiche.status !== 'VALIDE') throw new Error(`[l12d] fiche de organisateur : ${fErr?.message ?? String(fiche?.status)}`);
  139 | 
  140 |     const { data: venue, error: vErr } = await service.from('venues').insert({
  141 |         partner_id: fiche.id, kind: 'RESTAURANT', name: `Le Baobab ${STAMP}`, address: 'Rue 10, Médina', city: 'Dakar',
  142 |         latitude: 14.68, longitude: -17.45, confirmation_mode: 'AUTO',
  143 |     }).select('id').single();
  144 |     if (vErr || !venue) throw new Error(`[l12d] établissement : ${vErr?.message}`);
  145 |     const venueId = String(venue.id);
  146 |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  147 |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  148 |     await rpcOk('order_venue_settings_set', {
  149 |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['LIVRAISON', 'RETRAIT'],
  150 |         deposit_allowed: false, deposit_percent: null, pay_on_handover: true, prep_minutes: 20,
  151 |     });
  152 |     const zone = await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Médina – Fass', fee: 1_000, min_order: 0 });
  153 |     const zoneId = String((zone.zone as Record<string, unknown>).id);
  154 |     const save = async (fields: Record<string, unknown>, allergens: string[], spice: number): Promise<string> => {
  155 |         const r = await rpcOk('order_product_save', { actor_id: owner.userId, product_id: null, fields: { venue_id: venueId, ...fields } });
  156 |         const id = String((r.product as Record<string, unknown>).id);
  157 |         await rpcOk('order_product_details_set', { actor_id: owner.userId, product_id: id, allergens, spice_level: spice });
  158 |         return id;
  159 |     };
  160 |     const yassa = await save({ name: 'Yassa poulet', description: 'Poulet mariné au citron et aux oignons, riz blanc.', price: 3_500 }, ['MOUTARDE', 'GLUTEN'], 2);
  161 |     const thieb = await save({ name: 'Thiéboudienne', description: 'Riz au poisson, légumes du marché.', price: 4_500 }, ['POISSON', 'CELERI'], 1);
  162 |     await save({ name: 'Bissap maison', description: 'Fleurs d’hibiscus, menthe fraîche.', price: 1_000 }, [], 0);
  163 |     await save({ name: 'Pastels au thon', description: 'Chaussons frits, sauce très pimentée.', price: 2_000 }, ['POISSON', 'GLUTEN', 'OEUFS'], 3);
  164 | 
  165 |     // Livreur actif ; invitation en attente d'une autre partenaire (organisateur2)
  166 |     const courier = await fixtureAccount(FIXTURE_USERS.CLIENT.email);
  167 |     const inv = await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: courier.phone });
  168 |     await rpcOk('order_courier_respond', { actor_id: courier.userId, invitation_id: inv.invitation_id, accept: true });
  169 |     const other = await rpcOk('order_courier_invite', { actor_id: demo.organisateur2.userId, phone: courier.phone });
  170 | 
  171 |     // Commandes payables à la remise (au plus 3 en cours par compte) ; le livreur est aussi le client de deux retraits
  172 |     const client = courier;
  173 |     const buyers: ControllerAccount[] = [];
  174 |     for (const k of ['a', 'b', 'c', 'd']) buyers.push(await createClientAccount(`l12d-${k}-${STAMP}`));
  175 |     const line = (productId: string, quantity: number) => ({ product_id: productId, quantity, option_ids: [] });
  176 |     const place = async (who: ControllerAccount, body: Record<string, unknown>): Promise<Ref> => {
  177 |         const r = await rpcOk('order_create', { client_id: who.userId, venue_id: venueId, payment: 'DIFFERE', ...body });
  178 |         return { id: String(r.order_id), number: String(r.order_number) };
  179 |     };
  180 |     const act = async (orderId: string, ...actions: Array<Record<string, unknown>>): Promise<void> => {
  181 |         for (const a of actions) await rpcOk('order_partner_action', { order_id: orderId, actor_id: owner.userId, ...a });
  182 |     };
  183 |     const deliver = (who: ControllerAccount) => ({ mode: 'LIVRAISON', zone_id: zoneId, address: 'Villa 7, rue 10 Médina, face à la mosquée', phone: who.local });
  184 |     const leave = async (o: Ref): Promise<void> => {
```