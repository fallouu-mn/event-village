# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12d.responsive.spec.ts >> livreur, administration, fermeture, pause, signalement, allergènes · clair (390 et 1 440 px)
- Location: e2e/lot12d.responsive.spec.ts:287:9

# Error details

```
Error: allergènes et piment (390 px) : défauts bloquants
390 px : 1 cible(s) < 44 px : a « Signaler ce plat » 104×18

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 cible(s) < 44 px : a « Signaler ce plat » 104×18",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - generic [ref=f2e2]:
    - generic [ref=f2e3]:
      - banner [ref=f2e4]:
        - generic [ref=f2e5]:
          - button "Ouvrir le menu" [ref=f2e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=f2e10] [cursor=pointer]:
            - /url: /
        - generic [ref=f2e13]:
          - button "Notifications" [ref=f2e15] [cursor=pointer]
          - button "Basculer le thème" [ref=f2e20] [cursor=pointer]
          - link "Mon profil (Awa Client)" [ref=f2e24] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=f2e25]: AC
      - main [ref=f2e27]:
        - generic [ref=f2e30]:
          - generic [ref=f2e35]:
            - generic [ref=f2e36]:
              - generic [ref=f2e37]: Restaurant
              - generic [ref=f2e39]: Ouvert maintenant
            - heading "Le Baobab 06ee44" [level=1] [ref=f2e41]
            - list [ref=f2e42]:
              - listitem [ref=f2e43]:
                - generic [ref=f2e47]: Rue 10, Médina, Dakar
              - listitem [ref=f2e48]:
                - generic [ref=f2e52]: Aujourd’hui 0 h – 24 h
              - listitem [ref=f2e53]:
                - generic [ref=f2e57]: Prêt en 20 min environ
            - list "Modes de remise" [ref=f2e58]:
              - listitem [ref=f2e59]: Livraison
              - listitem [ref=f2e60]: À emporter
          - status [ref=f2e61]:
            - generic [ref=f2e66]:
              - paragraph [ref=f2e67]: Ce restaurant reprend les commandes à 1 h 16
              - paragraph [ref=f2e69]: "Il fait une courte pause pour servir les commandes en cours. Vous pouvez préparer votre panier : vous commanderez dès la reprise."
          - group "Filtres de la carte" [ref=f2e70]:
            - button "Sans piment" [ref=f2e71] [cursor=pointer]
          - region [ref=f2e74]:
            - heading "La carte" [level=2] [ref=f2e75]
            - generic [ref=f2e76]:
              - article [ref=f2e77]:
                - button "Voir Bissap maison" [ref=f2e78] [cursor=pointer]:
                  - img "Bissap maison (sans photo)" [ref=f2e80]
                  - generic [ref=f2e84]:
                    - generic [ref=f2e85]: Bissap maison
                    - generic [ref=f2e86]: Fleurs d’hibiscus, menthe fraîche.
                    - generic [ref=f2e87]: 1 000 F CFA
              - article [ref=f2e91]:
                - button "Voir Pastels au thon" [ref=f2e92] [cursor=pointer]:
                  - img "Pastels au thon (sans photo)" [ref=f2e94]
                  - generic [ref=f2e98]:
                    - generic [ref=f2e99]: Pastels au thon
                    - generic [ref=f2e100]: Chaussons frits, sauce très pimentée.
                    - generic [ref=f2e101]: 2 000 F CFA
              - article [ref=f2e105]:
                - button "Voir Thiéboudienne" [ref=f2e106] [cursor=pointer]:
                  - img "Thiéboudienne (sans photo)" [ref=f2e108]
                  - generic [ref=f2e112]:
                    - generic [ref=f2e113]: Thiéboudienne
                    - generic [ref=f2e114]: Riz au poisson, légumes du marché.
                    - generic [ref=f2e115]: 4 500 F CFA
              - article [ref=f2e119]:
                - button "Voir Yassa poulet" [ref=f2e120] [cursor=pointer]:
                  - img "Yassa poulet (sans photo)" [ref=f2e122]
                  - generic [ref=f2e126]:
                    - generic [ref=f2e127]: Yassa poulet
                    - generic [ref=f2e128]: Poulet mariné au citron et aux oignons, riz blanc.
                    - generic [ref=f2e129]: 3 500 F CFA
    - navigation "Navigation rapide":
      - generic [ref=f2e133]:
        - link "Accueil" [ref=f2e135] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f2e141] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f2e147] [cursor=pointer]:
          - /url: /tickets
        - link "Avis" [ref=f2e152] [cursor=pointer]:
          - /url: /notifications
        - link "Portefeuille" [ref=f2e158] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f2e165]:
    - heading "Pied de page" [level=2] [ref=f2e166]
    - generic [ref=f2e167]:
      - navigation "Sortir" [ref=f2e168]:
        - paragraph [ref=f2e169]: Sortir
        - list [ref=f2e170]:
          - listitem [ref=f2e171]:
            - link "Explorer les événements" [ref=f2e172] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e173]:
            - link "Aujourd’hui" [ref=f2e174] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e175]:
            - link "Ce week-end" [ref=f2e176] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e177]:
            - link "Événements gratuits" [ref=f2e178] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e179]:
        - paragraph [ref=f2e180]: Services
        - list [ref=f2e181]:
          - listitem [ref=f2e182]:
            - link "Billetterie" [ref=f2e183] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e184]:
            - link "Salles de fête" [ref=f2e185] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e186]:
            - link "Restaurants et tables" [ref=f2e187] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e188]:
        - paragraph [ref=f2e189]: Mon compte
        - list [ref=f2e190]:
          - listitem [ref=f2e191]:
            - link "Mes billets" [ref=f2e192] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e193]:
            - link "Mes commandes" [ref=f2e194] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e195]:
            - link "Notifications" [ref=f2e196] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e197]:
            - link "Mon profil" [ref=f2e198] [cursor=pointer]:
              - /url: /profile
      - navigation "Event Village" [ref=f2e199]:
        - paragraph [ref=f2e200]: Event Village
        - list [ref=f2e201]:
          - listitem [ref=f2e202]:
            - link "Aide et contact" [ref=f2e203] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e204]:
            - link "Conditions générales" [ref=f2e205] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e206]:
            - link "Confidentialité" [ref=f2e207] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e208]:
            - link "Mentions légales" [ref=f2e209] [cursor=pointer]:
              - /url: /mentions-legales
          - listitem [ref=f2e210]:
            - link "Vendre mes billets" [ref=f2e211] [cursor=pointer]:
              - /url: /partner/register
    - paragraph [ref=f2e212]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f2e213]
  - dialog [ref=f2e216]:
    - generic [ref=f2e217]:
      - heading "Yassa poulet" [level=2] [ref=f2e220]
      - button "Fermer" [ref=f2e221] [cursor=pointer]
    - generic [ref=f2e227]:
      - img "Yassa poulet (sans photo)" [ref=f2e228]
      - generic [ref=f2e232]:
        - paragraph [ref=f2e233]: 3 500 F CFA
        - paragraph [ref=f2e234]: Poulet mariné au citron et aux oignons, riz blanc.
      - generic [ref=f2e235]:
        - paragraph [ref=f2e236]:
          - generic [ref=f2e242]: Pimenté (2/3)
        - generic [ref=f2e243]:
          - paragraph [ref=f2e244]: Allergènes
          - list "Allergènes du plat" [ref=f2e245]:
            - listitem [ref=f2e246]: Gluten
            - listitem [ref=f2e247]: Moutarde
      - paragraph [ref=f2e248]:
        - link "Signaler ce plat" [ref=f2e249] [cursor=pointer]:
          - /url: /signaler?type=PRODUCT&id=154380b6-89f0-43f9-881f-b9de17ae445a
      - generic [ref=f2e250]:
        - generic [ref=f2e251]:
          - generic [ref=f2e252]: Une précision pour la cuisine ?
          - generic [ref=f2e253]: 0 / 200
        - textbox "Une précision pour la cuisine ?" [active] [ref=f2e254]
        - paragraph [ref=f2e255]: "Par exemple : sans piment, bien cuit."
    - generic [ref=f2e257]:
      - group "Quantité" [ref=f2e258]:
        - button "Une portion de moins" [disabled] [ref=f2e259]
        - generic [ref=f2e262]: "1"
        - button "Une portion de plus" [ref=f2e263] [cursor=pointer]
      - button "Ajouter 1 Yassa poulet au panier" [ref=f2e266] [cursor=pointer]:
        - generic [ref=f2e267]: Ajouter·3 500 F CFA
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
      |                                                                                                ^ Error: allergènes et piment (390 px) : défauts bloquants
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