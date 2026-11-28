# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e1.responsive.spec.ts >> statistiques des commandes : partenaire et administration · clair (390 et 1 440 px)
- Location: e2e/lot12e1.responsive.spec.ts:263:9

# Error details

```
Error: vue d’ensemble (390 px) : défauts bloquants
390 px : textes qui se chevauchent : small.absolute.top-0 « 30 oct. » sur small.absolute.top-0 « 3 nov. » (11×15 px) ; small.absolute.top-0 « 23 nov. » sur small.absolute.top-0 « 27 nov. » (13×15 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "390 px : textes qui se chevauchent : small.absolute.top-0 « 30 oct. » sur small.absolute.top-0 « 3 nov. » (11×15 px) ; small.absolute.top-0 « 23 nov. » sur small.absolute.top-0 « 27 nov. » (13×15 px)",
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
          - button "Notifications, 37 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "37"
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Mariama Ndiaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: MN
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e31]:
            - link "Retour aux commandes" [ref=e33] [cursor=pointer]:
              - /url: /partner/orders
            - generic [ref=e38]:
              - generic [ref=e39]:
                - heading "Statistiques des commandes" [level=1] [ref=e40]
                - paragraph [ref=e41]: Vos ventes, vos plats et vos heures chargées, en heure de Dakar.
              - button "Télécharger le relevé" [ref=e43] [cursor=pointer]
          - region [ref=e49]:
            - heading "Période" [level=2] [ref=e50]
            - group "Période" [ref=e52]:
              - button "Aujourd’hui" [ref=e53] [cursor=pointer]
              - button "7 jours" [ref=e54] [cursor=pointer]
              - button "30 jours" [pressed] [ref=e55] [cursor=pointer]:
                - generic [aria-hidden] [ref=e56]: ✓
                - text: 30 jours
              - button "Ce mois-ci" [ref=e57] [cursor=pointer]
              - button "Dates" [ref=e58] [cursor=pointer]
            - generic [ref=e60]:
              - generic [ref=e61]: Établissement
              - combobox "Établissement" [ref=e64] [cursor=pointer]:
                - option "Tous les établissements"
                - option "Chez Fatou adf3ce" [selected]
                - option "Le Baobab 186da1"
                - option "Le Fromager 186da1"
                - option "Le Fromager adf3ce"
            - paragraph [ref=e65]: Commandes reçues du 30 octobre au 28 novembre 2026 · Chez Fatou adf3ce.
          - region [ref=e66]:
            - heading "Chiffres clés" [level=2] [ref=e67]
            - generic [ref=e68]:
              - generic [ref=e69]:
                - paragraph [ref=e71]: Ventes en ligne
                - paragraph [ref=e76]: 104 000 F CFA
                - paragraph [ref=e77]:
                  - generic [ref=e81]: 215 % de plus que les 30 jours précédents.
                - paragraph [ref=e82]: Après 22 000 F CFA repris pour des remboursements.
              - generic [ref=e83]:
                - paragraph [ref=e85]: Commandes
                - paragraph [ref=e90]: "26"
                - paragraph [ref=e91]:
                  - generic [ref=e95]: 225 % de plus que les 30 jours précédents.
                - paragraph [ref=e96]: 23 remises au client.
              - generic [ref=e97]:
                - paragraph [ref=e99]: Panier moyen
                - paragraph [ref=e106]: 6 978 F CFA
                - paragraph [ref=e107]:
                  - generic [ref=e111]: 3 % de plus que les 30 jours précédents.
              - generic [ref=e112]:
                - paragraph [ref=e114]: Espèces à la remise
                - paragraph [ref=e119]: 56 500 F CFA
                - paragraph [ref=e120]:
                  - generic [ref=e124]: 169 % de plus que les 30 jours précédents.
                - paragraph [ref=e125]: Hors Event Village.
          - tablist "Statistiques" [ref=e127]:
            - tab "Vue d’ensemble" [selected] [ref=e128] [cursor=pointer]
            - tab "Plats" [ref=e130] [cursor=pointer]
            - tab "Heures de pointe" [ref=e132] [cursor=pointer]
            - tab "Livreurs" [ref=e134] [cursor=pointer]
          - tabpanel "Vue d’ensemble" [ref=e136]:
            - region [ref=e137]:
              - generic [ref=e138]:
                - generic [ref=e139]:
                  - heading "Jour par jour" [level=2] [ref=e140]
                  - paragraph [ref=e146]: "Votre meilleur moment : dimanche 1er novembre 2026, 1 commande."
                - group "Afficher" [ref=e147]:
                  - button "Commandes" [pressed] [ref=e148] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e149]: ✓
                    - text: Commandes
                  - button "Ventes" [ref=e150] [cursor=pointer]
              - figure "Commandes reçues" [ref=e151]:
                - generic [ref=e152]:
                  - paragraph [ref=e153]: dimanche 1er novembre 2026
                  - paragraph [ref=e154]: 1 commande
                - 'group "Commandes reçues : flèches gauche et droite pour lire chaque valeur" [ref=e155]':
                  - generic [aria-hidden] [ref=e243]:
                    - generic [ref=e244]: 30 oct.
                    - generic [ref=e245]: 3 nov.
                    - generic [ref=e246]: 7 nov.
                    - generic [ref=e247]: 11 nov.
                    - generic [ref=e248]: 15 nov.
                    - generic [ref=e249]: 19 nov.
                    - generic [ref=e250]: 23 nov.
                    - generic [ref=e251]: 27 nov.
                - list [ref=e253]:
                  - listitem [ref=e254]: "vendredi 30 octobre 2026 : 0 commande"
                  - listitem [ref=e255]: "samedi 31 octobre 2026 : 0 commande"
                  - listitem [ref=e256]: "dimanche 1er novembre 2026 : 1 commande"
                  - listitem [ref=e257]: "lundi 2 novembre 2026 : 1 commande"
                  - listitem [ref=e258]: "mardi 3 novembre 2026 : 1 commande"
                  - listitem [ref=e259]: "mercredi 4 novembre 2026 : 1 commande"
                  - listitem [ref=e260]: "jeudi 5 novembre 2026 : 1 commande"
                  - listitem [ref=e261]: "vendredi 6 novembre 2026 : 1 commande"
                  - listitem [ref=e262]: "samedi 7 novembre 2026 : 0 commande"
                  - listitem [ref=e263]: "dimanche 8 novembre 2026 : 1 commande"
                  - listitem [ref=e264]: "lundi 9 novembre 2026 : 1 commande"
                  - listitem [ref=e265]: "mardi 10 novembre 2026 : 1 commande"
                  - listitem [ref=e266]: "mercredi 11 novembre 2026 : 1 commande"
                  - listitem [ref=e267]: "jeudi 12 novembre 2026 : 1 commande"
                  - listitem [ref=e268]: "vendredi 13 novembre 2026 : 1 commande"
                  - listitem [ref=e269]: "samedi 14 novembre 2026 : 1 commande"
                  - listitem [ref=e270]: "dimanche 15 novembre 2026 : 1 commande"
                  - listitem [ref=e271]: "lundi 16 novembre 2026 : 1 commande"
                  - listitem [ref=e272]: "mardi 17 novembre 2026 : 1 commande"
                  - listitem [ref=e273]: "mercredi 18 novembre 2026 : 1 commande"
                  - listitem [ref=e274]: "jeudi 19 novembre 2026 : 1 commande"
                  - listitem [ref=e275]: "vendredi 20 novembre 2026 : 1 commande"
                  - listitem [ref=e276]: "samedi 21 novembre 2026 : 1 commande"
                  - listitem [ref=e277]: "dimanche 22 novembre 2026 : 1 commande"
                  - listitem [ref=e278]: "lundi 23 novembre 2026 : 1 commande"
                  - listitem [ref=e279]: "mardi 24 novembre 2026 : 1 commande"
                  - listitem [ref=e280]: "mercredi 25 novembre 2026 : 1 commande"
                  - listitem [ref=e281]: "jeudi 26 novembre 2026 : 1 commande"
                  - listitem [ref=e282]: "vendredi 27 novembre 2026 : 1 commande"
                  - listitem [ref=e283]: "samedi 28 novembre 2026 : 0 commande"
            - region [ref=e284]:
              - heading "Nos conseils" [level=2] [ref=e287]
              - list [ref=e292]:
                - listitem [ref=e293]:
                  - paragraph [ref=e294]: "Awa S. a encore 22 500 F CFA en espèces à vous remettre : confirmez la remise dès réception."
                  - link "Voir les livreurs" [ref=e295] [cursor=pointer]:
                    - /url: /partner/orders/livreurs
                - listitem [ref=e297]:
                  - paragraph [ref=e298]: "Vous répondez en 8 min en moyenne : une réponse en moins de 5 minutes rassure les clients."
                - listitem [ref=e299]:
                  - paragraph [ref=e300]: "« Soupe kandja » n’a pas été commandé sur la période : une photo ou une description peut le relancer."
                  - link "Ouvrir le catalogue" [ref=e301] [cursor=pointer]:
                    - /url: /partner/products
            - generic [ref=e303]:
              - region [ref=e304]:
                - generic [ref=e306]:
                  - heading "Issue des commandes" [level=2] [ref=e307]
                  - paragraph [ref=e312]: 88 % des commandes ont été remises au client.
                - generic [ref=e313]:
                  - generic [ref=e314]:
                    - term [ref=e315]: Annulées
                    - definition [ref=e316]:
                      - generic [ref=e317]: "1"
                      - generic [ref=e318]: 4 %
                  - generic [ref=e319]:
                    - term [ref=e320]: Refusées
                    - definition [ref=e321]:
                      - generic [ref=e322]: "2"
                      - generic [ref=e323]: 8 %
                  - generic [ref=e324]:
                    - term [ref=e325]: Sans réponse
                    - definition [ref=e326]:
                      - generic [ref=e327]: "0"
                      - generic [ref=e328]: 0 %
                  - generic [ref=e329]:
                    - term [ref=e330]: Client absent
                    - definition [ref=e331]:
                      - generic [ref=e332]: "0"
                      - generic [ref=e333]: 0 %
                - generic [ref=e334]:
                  - generic [ref=e335]:
                    - term [ref=e336]: Annulées par le client
                    - definition [ref=e337]: "1"
                  - generic [ref=e338]:
                    - term [ref=e339]: Annulées par vous
                    - definition [ref=e340]: "0"
                  - generic [ref=e341]:
                    - term [ref=e342]: Annulées par Event Village
                    - definition [ref=e343]: "0"
                  - generic [ref=e344]:
                    - term [ref=e345]: Encore en cours
                    - definition [ref=e346]: "0"
                  - generic [ref=e347]:
                    - term [ref=e348]: Signalées par un client
                    - definition [ref=e349]: 0 · 0 %
              - region [ref=e350]:
                - generic [ref=e352]:
                  - heading "Répartition" [level=2] [ref=e353]
                  - paragraph [ref=e361]: 46 % de commandes à emporter.
                - list "Livraison, à emporter, sur place" [ref=e367]:
                  - listitem [ref=e368]:
                    - generic [ref=e369]: Livraison
                    - generic [ref=e372]: 9 · 35 %
                  - listitem [ref=e373]:
                    - generic [ref=e374]: À emporter
                    - generic [ref=e377]: 12 · 46 %
                  - listitem [ref=e378]:
                    - generic [ref=e379]: Sur place
                    - generic [ref=e382]: 5 · 19 %
                - list "Paiement en ligne ou en espèces" [ref=e387]:
                  - listitem [ref=e388]:
                    - generic [ref=e389]: Payées en ligne
                    - generic [ref=e392]: 16 · 62 %
                  - listitem [ref=e393]:
                    - generic [ref=e394]: Acompte en ligne, reste en espèces
                    - generic [ref=e397]: 0 · 0 %
                  - listitem [ref=e398]:
                    - generic [ref=e399]: Payées en espèces à la remise
                    - generic [ref=e402]: 10 · 38 %
              - region [ref=e403]:
                - heading "Temps moyens" [level=2] [ref=e406]
                - generic [ref=e412]:
                  - generic [ref=e413]:
                    - term [ref=e414]: Réponse à une commande
                    - definition [ref=e415]: 8 min
                  - generic [ref=e416]:
                    - term [ref=e417]: Préparation
                    - definition [ref=e418]: 19 min
                  - generic [ref=e419]:
                    - term [ref=e420]: Livraison (départ → remise)
                    - definition [ref=e421]: 21 min
                  - generic [ref=e422]:
                    - term [ref=e423]: Remises plus de 10 min après l’heure prévue
                    - definition [ref=e424]: 4 · 17 %
              - region [ref=e425]:
                - heading "Argent" [level=2] [ref=e428]
                - generic [ref=e434]:
                  - generic [ref=e435]:
                    - term [ref=e436]: Ventes en ligne
                    - definition [ref=e437]: 126 000 F CFA
                  - generic [ref=e438]:
                    - term [ref=e439]: Repris pour des remboursements
                    - definition [ref=e440]: 22 000 F CFA
                  - generic [ref=e441]:
                    - term [ref=e442]: Ventes en ligne nettes
                    - definition [ref=e443]: 104 000 F CFA
                  - generic [ref=e444]:
                    - term [ref=e445]:
                      - text: Espèces reçues à la remise
                      - generic [ref=e446]: Hors Event Village
                    - definition [ref=e447]: 56 500 F CFA
                  - generic [ref=e448]:
                    - term [ref=e449]: Remboursés aux clients
                    - definition [ref=e450]: 23 100 F CFA · 3
                  - generic [ref=e451]:
                    - term [ref=e452]: dont repris sur vos ventes
                    - definition [ref=e453]: 22 000 F CFA
                  - generic [ref=e454]:
                    - term [ref=e455]: dont pris en charge par Event Village
                    - definition [ref=e456]: 1 100 F CFA
                - paragraph [ref=e457]: Les montants sont datés du jour où l’argent bouge ; les commandes, du jour où elles sont reçues.
    - navigation "Navigation rapide":
      - generic [ref=e458]:
        - link "Accueil" [ref=e460] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e468] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e473] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e482] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e487] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e493]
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
  91  |         for (const [text, params] of statements) await c.query(text, params);
  92  |         await c.query('COMMIT');
  93  |     } finally {
  94  |         await c.end();
  95  |     }
  96  | }
  97  | 
  98  | /** Plan d'une commande : jours avant aujourd'hui, heure de réception (Dakar = UTC), et ce qui lui arrive. */
  99  | type Fate = 'retrait' | 'livraison' | 'livraison-especes' | 'sur-place' | 'refus' | 'annulee' | 'sans-reponse';
  100 | interface Planned { days: number; hour: number; minute: number; fate: Fate; items: Array<[string, number]>; late?: boolean }
  101 | 
  102 | async function seed(superadmin: string): Promise<Seeded> {
  103 |     const demo = readDemoIds().accounts;
  104 |     const owner = demo.organisateur;
  105 |     const service = serviceClient();
  106 |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).order('created_at').limit(1).maybeSingle();
  107 |     if (fErr || !fiche || fiche.status !== 'VALIDE') throw new Error(`[l12e1] fiche de organisateur : ${fErr?.message ?? String(fiche?.status)}`);
  108 | 
  109 |     const newVenue = async (name: string, modes: string[]): Promise<string> => {
  110 |         const { data: venue, error } = await service.from('venues').insert({
  111 |             partner_id: fiche.id, kind: 'RESTAURANT', name, address: 'Rue 6, Médina', city: 'Dakar', latitude: 14.68, longitude: -17.45, confirmation_mode: 'AUTO',
  112 |         }).select('id').single();
  113 |         if (error || !venue) throw new Error(`[l12e1] établissement : ${error?.message}`);
  114 |         const id = String(venue.id);
  115 |         await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: id, hours: ALWAYS_OPEN });
  116 |         await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: id, decision: 'VALIDER', reason: null });
  117 |         await rpcOk('order_venue_settings_set', {
  118 |             actor_id: owner.userId, venue_id: id, orders_open: true, modes, deposit_allowed: false, deposit_percent: null, pay_on_handover: true, prep_minutes: 20,
  119 |         });
  120 |         return id;
  121 |     };
  122 |     const venueName = `Chez Fatou ${STAMP}`;
  123 |     const venue2Name = `Le Fromager ${STAMP}`;
  124 |     const venueId = await newVenue(venueName, ['LIVRAISON', 'RETRAIT', 'SUR_PLACE']);
  125 |     const venue2Id = await newVenue(venue2Name, ['RETRAIT', 'SUR_PLACE']);
  126 |     const zone = await rpcOk('order_delivery_zone_set', { actor_id: owner.userId, venue_id: venueId, name: 'Médina – Fass', fee: 1_000, min_order: 0 });
  127 |     const zoneId = String((zone.zone as Record<string, unknown>).id);
  128 |     const save = async (venue: string, name: string, price: number): Promise<string> => {
  129 |         const r = await rpcOk('order_product_save', { actor_id: owner.userId, product_id: null, fields: { venue_id: venue, name, description: `${name}, fait maison.`, price } });
  130 |         return String((r.product as Record<string, unknown>).id);
  131 |     };
  132 |     const yassa = await save(venueId, 'Yassa poulet', 3_500);
  133 |     const thieb = await save(venueId, 'Thiéboudienne', 4_500);
  134 |     const mafe = await save(venueId, 'Mafé bœuf', 4_000);
  135 |     const bissap = await save(venueId, 'Bissap maison', 1_000);
  136 |     const pastels = await save(venueId, 'Pastels au thon', 2_000);
  137 |     await save(venueId, 'Soupe kandja', 3_000); // jamais commandée
  138 |     const dibi = await save(venue2Id, 'Dibi agneau', 5_000);
  139 | 
  140 |     const courier = await createClientAccount(`l12e1-livreur-${STAMP}`);
  141 |     const inv = await rpcOk('order_courier_invite', { actor_id: owner.userId, phone: courier.phone });
  142 |     await rpcOk('order_courier_respond', { actor_id: courier.userId, invitation_id: inv.invitation_id, accept: true });
  143 |     const buyers: ControllerAccount[] = [];
  144 |     for (const k of ['a', 'b', 'c', 'd', 'e']) buyers.push(await createClientAccount(`l12e1-${k}-${STAMP}`));
  145 | 
  146 |     const line = (productId: string, quantity: number) => ({ product_id: productId, quantity, option_ids: [] });
  147 |     const act = async (orderId: string, action: string, extra: Record<string, unknown> = {}) =>
  148 |         rpcOk('order_partner_action', { order_id: orderId, actor_id: owner.userId, action, ...extra });
  149 |     const pay = async (who: ControllerAccount, orderId: string): Promise<void> => {
  150 |         const suffix = `${Date.now()}-${randomUUID().slice(0, 8)}`;
  151 |         const created = await rpcOk('order_payment_create', {
  152 |             client_id: who.userId, order_id: orderId, operator: 'WAVE', payer_phone: who.local, transaction_id: `TX-EV-${suffix}`, external_order_id: `ORD-EV-${suffix}`,
  153 |         });
  154 |         const { data, error } = await service.rpc('order_payment_confirm', { p_payment_id: created.payment_id, p_source: 'E2E_L12E1' });
  155 |         if (error || (data as Record<string, unknown> | null)?.result !== 'CONFIRMED') throw new Error(`[l12e1] paiement : ${error?.message ?? JSON.stringify(data)}`);
  156 |     };
  157 | 
  158 |     const plan: Planned[] = [];
  159 |     const lunch = [12, 13, 12, 13, 14];
  160 |     const dinner = [20, 20, 21, 19, 20, 21];
  161 |     const fates: Fate[] = ['retrait', 'livraison-especes', 'sur-place', 'retrait', 'livraison', 'retrait', 'sur-place', 'livraison-especes', 'retrait', 'refus',
  162 |         'livraison', 'retrait', 'sur-place', 'livraison-especes', 'annulee', 'retrait', 'livraison', 'sur-place', 'retrait', 'livraison-especes', 'refus', 'retrait',
  163 |         'sur-place', 'livraison', 'retrait', 'livraison-especes'];
```