# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e1.responsive.spec.ts >> statistiques des commandes : partenaire et administration · clair (390 et 1 440 px)
- Location: e2e/lot12e1.responsive.spec.ts:269:9

# Error details

```
Error: vue d’ensemble (390 px) : défauts bloquants
390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode sombre
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux commandes" [ref=e46] [cursor=pointer]:
              - /url: /partner/orders
            - generic [ref=e51]:
              - generic [ref=e52]:
                - heading "Statistiques des commandes" [level=1] [ref=e53]
                - paragraph [ref=e54]: Vos ventes, vos plats et vos heures chargées, en heure de Dakar.
              - button "Télécharger le relevé" [ref=e56] [cursor=pointer]
          - region [ref=e62]:
            - heading "Période" [level=2] [ref=e63]
            - group "Période" [ref=e65]:
              - button "Aujourd’hui" [ref=e66] [cursor=pointer]
              - button "7 jours" [ref=e67] [cursor=pointer]
              - button "30 jours" [pressed] [ref=e68] [cursor=pointer]
              - button "Ce mois-ci" [ref=e71] [cursor=pointer]
              - button "Dates" [ref=e72] [cursor=pointer]
            - generic [ref=e74]:
              - generic [ref=e75]: Établissement
              - combobox "Établissement" [ref=e78] [cursor=pointer]:
                - option "Tous les établissements"
                - option "Chez Fatou 222187" [selected]
                - option "Le Baobab 88e2ec"
                - option "Le Fromager 222187"
                - option "Le Fromager 88e2ec"
            - paragraph [ref=e79]: Commandes reçues du 17 novembre au 16 décembre 2026 · Chez Fatou 222187.
          - region [ref=e80]:
            - heading "Chiffres clés" [level=2] [ref=e81]
            - generic [ref=e82]:
              - generic [ref=e83]:
                - paragraph [ref=e85]: Ventes en ligne
                - paragraph [ref=e86]: 158 500 F CFA
                - paragraph [ref=e87]:
                  - generic [ref=e91]: 380 % de plus que les 30 jours précédents.
                - paragraph [ref=e92]: Après 38 500 F CFA repris pour des remboursements.
              - generic [ref=e93]:
                - paragraph [ref=e95]: Commandes
                - paragraph [ref=e96]: "42"
                - paragraph [ref=e97]:
                  - generic [ref=e101]: 425 % de plus que les 30 jours précédents.
                - paragraph [ref=e102]: 37 remises au client.
              - generic [ref=e103]:
                - paragraph [ref=e105]: Panier moyen
                - paragraph [ref=e106]: 6 892 F CFA
                - paragraph [ref=e107]:
                  - generic [ref=e111]: 2 % de plus que les 30 jours précédents.
              - generic [ref=e112]:
                - paragraph [ref=e114]: Espèces à la remise
                - paragraph [ref=e115]: 96 500 F CFA
                - paragraph [ref=e116]:
                  - generic [ref=e120]: 360 % de plus que les 30 jours précédents.
                - paragraph [ref=e121]: Hors Event Village.
          - tablist "Statistiques" [ref=e123]:
            - tab "Vue d’ensemble" [selected] [ref=e124] [cursor=pointer]
            - tab "Plats" [ref=e126] [cursor=pointer]
            - tab "Heures de pointe" [ref=e128] [cursor=pointer]
            - tab "Livreurs" [ref=e130] [cursor=pointer]
          - tabpanel "Vue d’ensemble" [ref=e132]:
            - region [ref=e133]:
              - generic [ref=e134]:
                - generic [ref=e135]:
                  - heading "Jour par jour" [level=2] [ref=e136]
                  - paragraph [ref=e142]: "Votre meilleur moment : mercredi 25 novembre 2026, 3 commandes."
                - group "Afficher" [ref=e143]:
                  - button "Commandes" [pressed] [ref=e144] [cursor=pointer]
                  - button "Ventes" [ref=e147] [cursor=pointer]
              - figure "Commandes reçues" [ref=e148]:
                - generic [ref=e149]:
                  - paragraph [ref=e150]: mercredi 25 novembre 2026
                  - paragraph [ref=e151]: 3 commandes
                - 'group "Commandes reçues : flèches gauche et droite pour lire chaque valeur" [ref=e152]':
                  - generic [aria-hidden] [ref=e242]:
                    - generic [ref=e243]: 17 nov.
                    - generic [ref=e244]: 23 nov.
                    - generic [ref=e245]: 29 nov.
                    - generic [ref=e246]: 5 déc.
                    - generic [ref=e247]: 11 déc.
                - list [ref=e249]:
                  - listitem [ref=e250]: "mardi 17 novembre 2026 : 0 commande"
                  - listitem [ref=e251]: "mercredi 18 novembre 2026 : 2 commandes"
                  - listitem [ref=e252]: "jeudi 19 novembre 2026 : 1 commande"
                  - listitem [ref=e253]: "vendredi 20 novembre 2026 : 1 commande"
                  - listitem [ref=e254]: "samedi 21 novembre 2026 : 2 commandes"
                  - listitem [ref=e255]: "dimanche 22 novembre 2026 : 1 commande"
                  - listitem [ref=e256]: "lundi 23 novembre 2026 : 1 commande"
                  - listitem [ref=e257]: "mardi 24 novembre 2026 : 1 commande"
                  - listitem [ref=e258]: "mercredi 25 novembre 2026 : 3 commandes"
                  - listitem [ref=e259]: "jeudi 26 novembre 2026 : 1 commande"
                  - listitem [ref=e260]: "vendredi 27 novembre 2026 : 1 commande"
                  - listitem [ref=e261]: "samedi 28 novembre 2026 : 2 commandes"
                  - listitem [ref=e262]: "dimanche 29 novembre 2026 : 1 commande"
                  - listitem [ref=e263]: "lundi 30 novembre 2026 : 1 commande"
                  - listitem [ref=e264]: "mardi 1er décembre 2026 : 1 commande"
                  - listitem [ref=e265]: "mercredi 2 décembre 2026 : 3 commandes"
                  - listitem [ref=e266]: "jeudi 3 décembre 2026 : 1 commande"
                  - listitem [ref=e267]: "vendredi 4 décembre 2026 : 1 commande"
                  - listitem [ref=e268]: "samedi 5 décembre 2026 : 2 commandes"
                  - listitem [ref=e269]: "dimanche 6 décembre 2026 : 1 commande"
                  - listitem [ref=e270]: "lundi 7 décembre 2026 : 1 commande"
                  - listitem [ref=e271]: "mardi 8 décembre 2026 : 3 commandes"
                  - listitem [ref=e272]: "mercredi 9 décembre 2026 : 2 commandes"
                  - listitem [ref=e273]: "jeudi 10 décembre 2026 : 1 commande"
                  - listitem [ref=e274]: "vendredi 11 décembre 2026 : 1 commande"
                  - listitem [ref=e275]: "samedi 12 décembre 2026 : 2 commandes"
                  - listitem [ref=e276]: "dimanche 13 décembre 2026 : 1 commande"
                  - listitem [ref=e277]: "lundi 14 décembre 2026 : 1 commande"
                  - listitem [ref=e278]: "mardi 15 décembre 2026 : 3 commandes"
                  - listitem [ref=e279]: "mercredi 16 décembre 2026 : 0 commande"
            - region [ref=e280]:
              - heading "Nos conseils" [level=2] [ref=e283]
              - list [ref=e288]:
                - listitem [ref=e289]:
                  - paragraph [ref=e290]: "Awa S. a encore 36 500 F CFA en espèces à vous remettre : confirmez la remise dès réception."
                  - link "Voir les livreurs" [ref=e291] [cursor=pointer]:
                    - /url: /partner/orders/livreurs
                - listitem [ref=e293]:
                  - paragraph [ref=e294]: "Vous répondez en 7 min en moyenne : une réponse en moins de 5 minutes rassure les clients."
                - listitem [ref=e295]:
                  - paragraph [ref=e296]: "« Soupe kandja » n’a pas été commandé sur la période : une photo ou une description peut le relancer."
                  - link "Ouvrir le catalogue" [ref=e297] [cursor=pointer]:
                    - /url: /partner/products
            - generic [ref=e299]:
              - region [ref=e300]:
                - generic [ref=e302]:
                  - heading "Issue des commandes" [level=2] [ref=e303]
                  - paragraph [ref=e308]: 88 % des commandes ont été remises au client.
                - generic [ref=e309]:
                  - generic [ref=e310]:
                    - term [ref=e311]: Annulées
                    - definition [ref=e312]:
                      - generic [ref=e313]: "2"
                      - generic [ref=e314]: 5 %
                  - generic [ref=e315]:
                    - term [ref=e316]: Refusées
                    - definition [ref=e317]:
                      - generic [ref=e318]: "3"
                      - generic [ref=e319]: 7 %
                  - generic [ref=e320]:
                    - term [ref=e321]: Sans réponse
                    - definition [ref=e322]:
                      - generic [ref=e323]: "0"
                      - generic [ref=e324]: 0 %
                  - generic [ref=e325]:
                    - term [ref=e326]: Client absent
                    - definition [ref=e327]:
                      - generic [ref=e328]: "0"
                      - generic [ref=e329]: 0 %
                - generic [ref=e330]:
                  - generic [ref=e331]:
                    - term [ref=e332]: Annulées par le client
                    - definition [ref=e333]: "2"
                  - generic [ref=e334]:
                    - term [ref=e335]: Annulées par vous
                    - definition [ref=e336]: "0"
                  - generic [ref=e337]:
                    - term [ref=e338]: Annulées par Event Village
                    - definition [ref=e339]: "0"
                  - generic [ref=e340]:
                    - term [ref=e341]: Encore en cours
                    - definition [ref=e342]: "0"
                  - generic [ref=e343]:
                    - term [ref=e344]: Signalées par un client
                    - definition [ref=e345]: 0 · 0 %
              - region [ref=e346]:
                - generic [ref=e348]:
                  - heading "Répartition" [level=2] [ref=e349]
                  - paragraph [ref=e357]: 48 % de commandes à emporter.
                - list "Livraison, à emporter, sur place" [ref=e363]:
                  - listitem [ref=e364]:
                    - generic [ref=e365]: Livraison
                    - generic [ref=e368]: 14 · 33 %
                  - listitem [ref=e369]:
                    - generic [ref=e370]: À emporter
                    - generic [ref=e373]: 20 · 48 %
                  - listitem [ref=e374]:
                    - generic [ref=e375]: Sur place
                    - generic [ref=e378]: 8 · 19 %
                - list "Paiement en ligne ou en espèces" [ref=e383]:
                  - listitem [ref=e384]:
                    - generic [ref=e385]: Payées en ligne
                    - generic [ref=e388]: 26 · 62 %
                  - listitem [ref=e389]:
                    - generic [ref=e390]: Acompte en ligne, reste en espèces
                    - generic [ref=e393]: 0 · 0 %
                  - listitem [ref=e394]:
                    - generic [ref=e395]: Payées en espèces à la remise
                    - generic [ref=e398]: 16 · 38 %
              - region [ref=e399]:
                - heading "Temps moyens" [level=2] [ref=e402]
                - generic [ref=e408]:
                  - generic [ref=e409]:
                    - term [ref=e410]: Réponse à une commande
                    - definition [ref=e411]: 7 min
                  - generic [ref=e412]:
                    - term [ref=e413]: Préparation
                    - definition [ref=e414]: 19 min
                  - generic [ref=e415]:
                    - term [ref=e416]: Livraison (départ → remise)
                    - definition [ref=e417]: 19 min
                  - generic [ref=e418]:
                    - term [ref=e419]: Remises plus de 10 min après l’heure prévue
                    - definition [ref=e420]: 6 · 16 %
              - region [ref=e421]:
                - heading "Argent" [level=2] [ref=e424]
                - generic [ref=e430]:
                  - generic [ref=e431]:
                    - term [ref=e432]: Ventes en ligne
                    - definition [ref=e433]: 197 000 F CFA
                  - generic [ref=e434]:
                    - term [ref=e435]: Repris pour des remboursements
                    - definition [ref=e436]: 38 500 F CFA
                  - generic [ref=e437]:
                    - term [ref=e438]: Ventes en ligne nettes
                    - definition [ref=e439]: 158 500 F CFA
                  - generic [ref=e440]:
                    - term [ref=e441]:
                      - text: Espèces reçues à la remise
                      - generic [ref=e442]: Hors Event Village
                    - definition [ref=e443]: 96 500 F CFA
                  - generic [ref=e444]:
                    - term [ref=e445]: Remboursés aux clients
                    - definition [ref=e446]: 40 425 F CFA · 5
                  - generic [ref=e447]:
                    - term [ref=e448]: dont repris sur vos ventes
                    - definition [ref=e449]: 38 500 F CFA
                  - generic [ref=e450]:
                    - term [ref=e451]: dont pris en charge par Event Village
                    - definition [ref=e452]: 1 925 F CFA
                - paragraph [ref=e453]: Les montants sont datés du jour où l’argent bouge ; les commandes, du jour où elles sont reçues.
    - navigation "Navigation rapide":
      - generic [ref=e454]:
        - link "Accueil" [ref=e455] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e462] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e466] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e474] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e478] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e483]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 12e-1 — statistiques des commandes, de bout en bout sur le serveur construit (job « responsive » de la CI : nom en
  3   |  * « …responsive.spec.ts ») : partenaire (vue d'ensemble, plats, heures de pointe, livreurs) et administration (vue
  4   |  * d'ensemble filtrée, établissements à surveiller), téléphone (390 px) et ordinateur (1 440 px), clair et sombre.
  5   |  *
  6   |  * Données propres au spec (la graine de démonstration n'est pas touchée) : deux établissements neufs de la partenaire de
  7   |  * démonstration « organisateur » (session déjà préparée), validés, ouverts 24 h sur 24 ; des plats ; un livreur actif
  8   |  * (compte neuf) ; des commandes RÉELLES (fonctions en base : commande, paiement en ligne créé et confirmé sans opérateur,
  9   |  * étapes, remise contre le code, refus, annulation, sans réponse), puis étalées sur les 30 derniers jours (et quelques-unes
  10  |  * sur la période précédente) par une écriture LOCALE de la base (heures des commandes et des écritures du grand livre ;
  11  |  * SUPABASE_DB_URL de .env.e2e, hôte local vérifié). Les écrans sont filtrés sur ces établissements : les commandes des
  12  |  * autres specs de la partenaire de démonstration n'y entrent pas.
  13  |  *
  14  |  * Interrupteur : features.orders_enabled par le compteur partagé e2e/support/orders-service.ts, sous le verrou des
  15  |  * services (groupe « services »).
  16  |  * AUCUNE connexion dans le spec (quota de connexions par adresse du job) : sessions préparées « organisateur » (partenaire)
  17  |  * et « fumee-superadmin » (administration) ; une seule session par compte.
  18  |  * Pour chaque thème et chaque largeur : contrôle responsive (0 défaut bloquant) et capture.
  19  |  * Captures : .e2e-captures/captures-responsive/l12e1-<écran>__<largeur>__<thème>.jpg (publiées sur ci-results).
  20  |  */
  21  | import fs from 'node:fs';
  22  | import path from 'node:path';
  23  | import { randomUUID } from 'node:crypto';
  24  | import { Client } from 'pg';
  25  | import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
  26  | import { test, expect, projectContextOptions, type ThemeKey } from './support/fixtures';
  27  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  28  | import { createClientAccount, rpcOk, serviceClient, userIdByEmail, type ControllerAccount } from './support/service';
  29  | import { runResponsiveChecks } from './support/responsive-checks';
  30  | import { requireStorageState } from './support/accounts';
  31  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  32  | import { e2eConfig } from './support/env';
  33  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  34  | 
  35  | test.describe.configure({ mode: 'serial' });
  36  | 
  37  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  38  | const THEMES: ReadonlyArray<{ key: ThemeKey; scheme: 'light' | 'dark' }> = [{ key: 'clair', scheme: 'light' }, { key: 'sombre', scheme: 'dark' }];
  39  | const WIDTHS = [
  40  |     { width: 390, height: 844, phone: true },
  41  |     { width: 1440, height: 900, phone: false },
  42  | ] as const;
  43  | const STAMP = randomUUID().slice(0, 6);
  44  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  45  | const WHO = 'lot12e1';
  46  | 
  47  | interface Seeded { venueId: string; venue2Id: string; partnerId: string; venueName: string; venue2Name: string }
  48  | 
  49  | async function settle(page: Page): Promise<void> {
  50  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  51  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => undefined);
  52  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  53  |     await page.waitForTimeout(400); // fin des transitions (≤ 300 ms)
  54  | }
  55  | 
  56  | async function shot(page: Page, name: string, width: number, theme: ThemeKey, full = true): Promise<void> {
  57  |     fs.mkdirSync(SHOTS, { recursive: true });
  58  |     await page.screenshot({ path: path.join(SHOTS, `l12e1-${name}__${width}__${theme}.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: full });
  59  | }
  60  | 
  61  | async function checkLayout(page: Page, width: number, phone: boolean, label: string): Promise<void> {
  62  |     const r = await runResponsiveChecks(page, { width, phone });
> 63  |     expect(r.blocking, `${label} (${width} px) : défauts bloquants\n${r.blocking.join('\n')}`).toEqual([]);
      |                                                                                                ^ Error: vue d’ensemble (390 px) : défauts bloquants
  64  | }
  65  | 
  66  | async function themedContext(browser: Browser, testInfo: TestInfo, scheme: 'light' | 'dark', storageState?: string): Promise<BrowserContext> {
  67  |     const context = await browser.newContext({ ...projectContextOptions(testInfo), colorScheme: scheme, ...(storageState ? { storageState } : {}) });
  68  |     await context.addInitScript((value: string) => {
  69  |         try { window.localStorage.setItem('ev-theme', value); } catch { /* document opaque */ }
  70  |         document.cookie = `ev-theme=${value}; path=/`;
  71  |     }, scheme);
  72  |     return context;
  73  | }
  74  | 
  75  | async function title(page: Page, name: string): Promise<void> {
  76  |     await expect(page.getByRole('heading', { level: 1, name, exact: true }).first()).toBeVisible({ timeout: 30_000 });
  77  | }
  78  | 
  79  | /** Écritures LOCALES de la base (horloge des tests), dans une transaction : hôte local vérifié, drapeau des fonctions de commande posé. */
  80  | async function localSql(statements: Array<[string, unknown[]]>): Promise<void> {
  81  |     e2eConfig();
  82  |     const url = process.env.SUPABASE_DB_URL;
  83  |     if (!url) throw new Error('[l12e1] SUPABASE_DB_URL absent de .env.e2e : commandes impossibles à étaler dans le temps');
  84  |     const host = new URL(url).hostname;
  85  |     if (!['localhost', '127.0.0.1', '::1'].includes(host)) throw new Error(`[l12e1] SUPABASE_DB_URL non locale (${host})`);
  86  |     const c = new Client({ connectionString: url, application_name: 'ev-e2e-l12e1' });
  87  |     await c.connect();
  88  |     try {
  89  |         await c.query('BEGIN');
  90  |         await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
  91  |         // Lot « Légal B » (G26, modification signalée au rapport) : grand livre en lecture seule ; l'antidatage des écritures
  92  |         // de démonstration (created_at seulement) passe par ce réglage de la transaction
  93  |         await c.query(`SELECT set_config('event_village.ledger_backdate', 'on', true)`);
  94  |         for (const [text, params] of statements) await c.query(text, params);
  95  |         await c.query('COMMIT');
  96  |     } finally {
  97  |         await c.end();
  98  |     }
  99  | }
  100 | 
  101 | /** Plan d'une commande : jours avant aujourd'hui, heure de réception (Dakar = UTC), et ce qui lui arrive. */
  102 | type Fate = 'retrait' | 'livraison' | 'livraison-especes' | 'sur-place' | 'refus' | 'annulee' | 'sans-reponse';
  103 | interface Planned { days: number; hour: number; minute: number; fate: Fate; items: Array<[string, number]>; late?: boolean }
  104 | 
  105 | async function seed(superadmin: string): Promise<Seeded> {
  106 |     const demo = readDemoIds().accounts;
  107 |     const owner = demo.organisateur;
  108 |     const service = serviceClient();
  109 |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).order('created_at').limit(1).maybeSingle();
  110 |     if (fErr || !fiche || fiche.status !== 'VALIDE') throw new Error(`[l12e1] fiche de organisateur : ${fErr?.message ?? String(fiche?.status)}`);
  111 | 
  112 |     const newVenue = async (name: string, modes: string[]): Promise<string> => {
  113 |         const { data: venue, error } = await service.from('venues').insert({
  114 |             partner_id: fiche.id, kind: 'RESTAURANT', name, address: 'Rue 6, Médina', city: 'Dakar', latitude: 14.68, longitude: -17.45, confirmation_mode: 'AUTO',
  115 |         }).select('id').single();
  116 |         if (error || !venue) throw new Error(`[l12e1] établissement : ${error?.message}`);
  117 |         const id = String(venue.id);
  118 |         await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: id, hours: ALWAYS_OPEN });
  119 |         await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: id, decision: 'VALIDER', reason: null });
  120 |         await rpcOk('order_venue_settings_set', {
  121 |             actor_id: owner.userId, venue_id: id, orders_open: true, modes, deposit_allowed: false, deposit_percent: null, pay_on_handover: true, prep_minutes: 20,
  122 |         });
  123 |         return id;
  124 |     };
  125 |     const venueName = `Chez Fatou ${STAMP}`;
  126 |     const venue2Name = `Le Fromager ${STAMP}`;
  127 |     const venueId = await newVenue(venueName, ['LIVRAISON', 'RETRAIT', 'SUR_PLACE']);
  128 |     const venue2Id = await newVenue(venue2Name, ['RETRAIT', 'SUR_PLACE']);
  129 |     const zone = await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Médina – Fass', fee: 1_000, min_order: 0 });
  130 |     const zoneId = String((zone.zone as Record<string, unknown>).id);
  131 |     const save = async (venue: string, name: string, price: number): Promise<string> => {
  132 |         const r = await rpcOk('order_product_save', { actor_id: owner.userId, product_id: null, fields: { venue_id: venue, name, description: `${name}, fait maison.`, price } });
  133 |         return String((r.product as Record<string, unknown>).id);
  134 |     };
  135 |     const yassa = await save(venueId, 'Yassa poulet', 3_500);
  136 |     const thieb = await save(venueId, 'Thiéboudienne', 4_500);
  137 |     const mafe = await save(venueId, 'Mafé bœuf', 4_000);
  138 |     const bissap = await save(venueId, 'Bissap maison', 1_000);
  139 |     const pastels = await save(venueId, 'Pastels au thon', 2_000);
  140 |     await save(venueId, 'Soupe kandja', 3_000); // jamais commandée
  141 |     const dibi = await save(venue2Id, 'Dibi agneau', 5_000);
  142 | 
  143 |     const courier = await createClientAccount(`l12e1-livreur-${STAMP}`);
  144 |     const inv = await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: courier.phone });
  145 |     await rpcOk('order_courier_respond', { actor_id: courier.userId, invitation_id: inv.invitation_id, accept: true });
  146 |     const buyers: ControllerAccount[] = [];
  147 |     for (const k of ['a', 'b', 'c', 'd', 'e']) buyers.push(await createClientAccount(`l12e1-${k}-${STAMP}`));
  148 | 
  149 |     const line = (productId: string, quantity: number) => ({ product_id: productId, quantity, option_ids: [] });
  150 |     const act = async (orderId: string, action: string, extra: Record<string, unknown> = {}) =>
  151 |         rpcOk('order_partner_action', { order_id: orderId, actor_id: owner.userId, action, ...extra });
  152 |     const pay = async (who: ControllerAccount, orderId: string): Promise<void> => {
  153 |         const suffix = `${Date.now()}-${randomUUID().slice(0, 8)}`;
  154 |         const created = await rpcOk('order_payment_create', {
  155 |             client_id: who.userId, order_id: orderId, operator: 'WAVE', payer_phone: who.local, transaction_id: `TX-EV-${suffix}`, external_order_id: `ORD-EV-${suffix}`,
  156 |         });
  157 |         const { data, error } = await service.rpc('order_payment_confirm', { p_payment_id: created.payment_id, p_source: 'E2E_L12E1' });
  158 |         if (error || (data as Record<string, unknown> | null)?.result !== 'CONFIRMED') throw new Error(`[l12e1] paiement : ${error?.message ?? JSON.stringify(data)}`);
  159 |     };
  160 | 
  161 |     const plan: Planned[] = [];
  162 |     const lunch = [12, 13, 12, 13, 14];
  163 |     const dinner = [20, 20, 21, 19, 20, 21];
```