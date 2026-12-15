# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:99:5

# Error details

```
Error: [l12e2] pastille et plat absents de l’accueil après 3 min
```

# Page snapshot

```yaml
- generic [active] [ref=f22e1]:
  - generic [ref=f22e2]:
    - generic [ref=f22e3]:
      - banner [ref=f22e4]:
        - generic [ref=f22e5]:
          - button "Ouvrir le menu" [ref=f22e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=f22e10] [cursor=pointer]:
            - /url: /
          - 'button "Ville : Sénégal" [ref=f22e13] [cursor=pointer]':
            - generic [ref=f22e14]:
              - text: "Ville :"
              - generic [ref=f22e15]: Sénégal
            - generic [aria-hidden] [ref=f22e19]: Sénégal
          - 'button "Ville : Sénégal" [ref=f22e23] [cursor=pointer]':
            - generic [ref=f22e24]:
              - text: "Ville :"
              - generic [ref=f22e25]: Sénégal
            - generic [aria-hidden] [ref=f22e29]: Sénégal
        - generic [ref=f22e32]:
          - button "Rechercher" [ref=f22e33] [cursor=pointer]
          - button "Notifications" [ref=f22e38] [cursor=pointer]
          - link "Se connecter" [ref=f22e42] [cursor=pointer]:
            - /url: /login
      - main [ref=f22e46]:
        - generic [ref=f22e48]:
          - navigation "Portes d’entrée" [ref=f22e49]:
            - list [ref=f22e50]:
              - listitem [ref=f22e51]:
                - link "Événements Concerts, festivals, soirées" [ref=f22e52] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=f22e53]:
                    - generic [ref=f22e54]: Événements
                    - generic [ref=f22e55]: Concerts, festivals, soirées
              - listitem [ref=f22e56]:
                - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f22e57] [cursor=pointer]:
                  - /url: /halls
                  - generic [ref=f22e58]:
                    - generic [ref=f22e59]: Salles de fête
                    - generic [ref=f22e60]: Mariages, baptêmes, anniversaires
              - listitem [ref=f22e61]:
                - link "Restaurants et tables, 3 plats du jour aujourd’hui" [ref=f22e62] [cursor=pointer]:
                  - /url: /tables?plats=1
                  - generic [aria-hidden]: 3 plats du jour
                  - generic [ref=f22e63]:
                    - generic [ref=f22e64]: Restaurants et tables
                    - generic [ref=f22e65]: Réservez votre table
          - region [ref=f22e66]:
            - heading "Catégories" [level=2] [ref=f22e67]
            - list [ref=f22e68]:
              - listitem [ref=f22e69]:
                - link "Concerts & Musique 24 sorties" [ref=f22e70] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - generic [ref=f22e71]:
                    - generic [ref=f22e72]: Concerts & Musique
                    - generic [ref=f22e73]: 24 sorties
              - listitem [ref=f22e74]:
                - link "Festivals 3 sorties" [ref=f22e75] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - generic [ref=f22e76]:
                    - generic [ref=f22e77]: Festivals
                    - generic [ref=f22e78]: 3 sorties
              - listitem [ref=f22e79]:
                - link "Gastronomie & Tables 1 sortie" [ref=f22e80] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - generic [ref=f22e81]:
                    - generic [ref=f22e82]: Gastronomie & Tables
                    - generic [ref=f22e83]: 1 sortie
              - listitem [ref=f22e84]:
                - link "Salles & Réceptions 2 sorties" [ref=f22e85] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - generic [ref=f22e86]:
                    - generic [ref=f22e87]: Salles & Réceptions
                    - generic [ref=f22e88]: 2 sorties
          - link "Tout explorer" [ref=f22e90] [cursor=pointer]:
            - /url: /explore
          - region [ref=f22e95]:
            - heading "Comment ça marche" [level=2] [ref=f22e96]
            - generic [ref=f22e97]:
              - radiogroup "Que voulez-vous faire ?" [ref=f22e98]:
                - radio "Acheter un billet" [checked] [ref=f22e99] [cursor=pointer]
                - radio "Réserver une salle" [ref=f22e100] [cursor=pointer]
                - radio "Réserver une table" [ref=f22e101] [cursor=pointer]
              - list [ref=f22e102]:
                - listitem [ref=f22e103]:
                  - paragraph [ref=f22e108]:
                    - generic [ref=f22e109]: "Étape 1 :"
                    - text: Choisissez votre événement et vos billets
                - listitem [ref=f22e110]:
                  - paragraph [ref=f22e114]:
                    - generic [ref=f22e115]: "Étape 2 :"
                    - text: Payez par Wave ou Orange Money
                - listitem [ref=f22e116]:
                  - paragraph [ref=f22e124]:
                    - generic [ref=f22e125]: "Étape 3 :"
                    - text: Présentez votre QR à l’entrée (dans Mes billets)
          - generic [ref=f22e126]:
            - region [ref=f22e127]:
              - generic [ref=f22e129]:
                - paragraph [ref=f22e130]: Organisateurs
                - heading "Vous organisez un événement ?" [level=2] [ref=f22e131]
                - paragraph [ref=f22e132]: Vendez vos billets avec Event Village.
                - list [ref=f22e133]:
                  - listitem [ref=f22e134]:
                    - generic [ref=f22e138]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=f22e139]:
                    - generic [ref=f22e143]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=f22e144]:
                    - generic [ref=f22e148]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=f22e150] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=f22e155]:
              - generic [ref=f22e162]:
                - heading "Parrainez vos amis" [level=2] [ref=f22e163]
                - paragraph [ref=f22e164]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=f22e165]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=f22e166]: 12 mois
                  - text: ", et"
                  - strong [ref=f22e167]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=f22e169] [cursor=pointer]:
                - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=f22e174]:
        - link "Accueil" [ref=f22e175] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f22e180] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f22e185] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=f22e189] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=f22e193] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f22e199]:
    - heading "Pied de page" [level=2] [ref=f22e200]
    - generic [ref=f22e201]:
      - generic [ref=f22e202]:
        - paragraph [ref=f22e203]: Event Village
        - paragraph [ref=f22e204]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f22e205]:
        - paragraph [ref=f22e206]: Sortir
        - list [ref=f22e207]:
          - listitem [ref=f22e208]:
            - link "Explorer les événements" [ref=f22e209] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f22e210]:
            - link "Aujourd’hui" [ref=f22e211] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f22e212]:
            - link "Ce week-end" [ref=f22e213] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f22e214]:
            - link "Événements gratuits" [ref=f22e215] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f22e216]:
        - paragraph [ref=f22e217]: Services
        - list [ref=f22e218]:
          - listitem [ref=f22e219]:
            - link "Billetterie" [ref=f22e220] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f22e221]:
            - link "Salles de fête" [ref=f22e222] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f22e223]:
            - link "Restaurants et tables" [ref=f22e224] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f22e225]:
        - paragraph [ref=f22e226]: Mon compte
        - list [ref=f22e227]:
          - listitem [ref=f22e228]:
            - link "Mes billets" [ref=f22e229] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f22e230]:
            - link "Mes commandes" [ref=f22e231] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f22e232]:
            - link "Notifications" [ref=f22e233] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f22e234]:
            - link "Mon profil" [ref=f22e235] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f22e236]:
        - paragraph [ref=f22e237]: Professionnels
        - list [ref=f22e238]:
          - listitem [ref=f22e239]:
            - link "Vendre mes billets" [ref=f22e240] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f22e241]:
            - link "Proposer ma salle ou mon restaurant" [ref=f22e242] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f22e243]:
        - paragraph [ref=f22e244]: Event Village
        - list [ref=f22e245]:
          - listitem [ref=f22e246]:
            - link "Aide et contact" [ref=f22e247] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f22e248]:
            - link "Conditions générales" [ref=f22e249] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f22e250]:
            - link "Confidentialité" [ref=f22e251] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f22e252]:
            - link "Mentions légales" [ref=f22e253] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f22e254]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f22e255]
```

# Test source

```ts
  1   | /**
  2   |  * Lot 12e-2 — preuve dans un vrai navigateur : plats du jour sur l'accueil, pastille de la porte « Restaurants »,
  3   |  * recherche par plat (job responsive, services des commandes et des tables ouverts par les compteurs partagés).
  4   |  *  - accueil : pastille « N plats du jour » (nombre = cartes de la rangée), nom de la porte pour les lecteurs d'écran,
  5   |  *    ondes du point en cours à l'apparition puis toutes arrêtées ; mise en page contrôlée à 390 et 1 440 px ;
  6   |  *  - « réduire les animations » (réglage du projet e2e) : aucune onde ; animations permises : ondes puis arrêt ;
  7   |  *  - toucher la porte : liste des restaurants filtrée « Plats du jour » (puce enfoncée), le plat en tête ; toucher le plat :
  8   |  *    carte du restaurant, plat mis en avant ;
  9   |  *  - Explorer : « pizza <repère> » trouve le restaurant, plat nommé dessous.
  10  |  * L'accueil est régénéré au plus toutes les 60 s (cache) : la page est relue jusqu'à voir la pastille (3 min au plus).
  11  |  */
  12  | import fs from 'node:fs';
  13  | import path from 'node:path';
  14  | import { randomUUID } from 'node:crypto';
  15  | import type { Page } from '@playwright/test';
  16  | import { test, expect } from './support/fixtures';
  17  | import { E2E_OUTPUT_DIR, readDemoIds } from './support/demo-ids';
  18  | import { partnerPosterOf, rpcOk, serviceClient, userIdByEmail } from './support/service';
  19  | import { runResponsiveChecks } from './support/responsive-checks';
  20  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  21  | import { openTablesService, releaseTablesService } from './support/tables-service';
  22  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  23  | 
  24  | test.describe.configure({ mode: 'serial' });
  25  | 
  26  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  27  | const STAMP = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  28  | const WHO = 'du lot 12e-2';
  29  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  30  | 
  31  | interface Seeded { venueId: string; venueName: string; dishId: string; dishName: string; pizzaName: string }
  32  | 
  33  | async function seed(superadmin: string): Promise<Seeded> {
  34  |     const owner = readDemoIds().accounts.organisateur3;
  35  |     const service = serviceClient();
  36  |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).maybeSingle();
  37  |     if (fErr || !fiche) throw new Error(`[l12e2] fiche de organisateur3 : ${fErr?.message ?? 'absente'}`);
  38  |     const partnerId = String(fiche.id);
  39  |     const photo = await partnerPosterOf(owner.userId);
  40  |     const venueName = `Le Jardin ${STAMP}`;
  41  |     const { data: venue, error: vErr } = await service.from('venues').insert({
  42  |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Rue Carnot', photos: [photo],
  43  |         latitude: 14.6680, longitude: -17.4330,
  44  |     }).select('id').single();
  45  |     if (vErr || !venue) throw new Error(`[l12e2] établissement : ${vErr?.message}`);
  46  |     const venueId = String(venue.id);
  47  |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  48  |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  49  |     await rpcOk('order_venue_settings_set', {
  50  |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['RETRAIT', 'SUR_PLACE'],
  51  |         deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20,
  52  |     });
  53  |     const dishName = `Yassa du jour ${STAMP}`;
  54  |     const pizzaName = `Pizza Margherita ${STAMP}`;
  55  |     const { data: dish, error: dErr } = await service.from('products').insert({
  56  |         partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
  57  |     }).select('id').single();
  58  |     if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
  59  |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
  60  |     const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
  61  |     if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
  62  |     return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
  63  | }
  64  | 
  65  | async function settle(page: Page): Promise<void> {
  66  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  67  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  68  |     await page.waitForTimeout(350);
  69  | }
  70  | 
  71  | async function shot(page: Page, name: string, width: number): Promise<void> {
  72  |     fs.mkdirSync(SHOTS, { recursive: true });
  73  |     await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
  74  | }
  75  | 
  76  | /** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
  77  | async function waves(page: Page): Promise<string[]> {
  78  |     return page.evaluate(() => document.getAnimations()
  79  |         .filter((a) => (a as CSSAnimation).animationName === 'evDishWave')
  80  |         .map((a) => a.playState));
  81  | }
  82  | 
  83  | /** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs). */
  84  | async function homeWithPill(page: Page): Promise<void> {
  85  |     const t0 = Date.now();
  86  |     for (;;) {
  87  |         await page.goto('/', { waitUntil: 'load' });
  88  |         if (await page.locator('[data-ev-dish-pill]').count() > 0 && await page.getByText(new RegExp(STAMP)).count() > 0) return;
> 89  |         if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille et plat absents de l’accueil après 3 min');
      |                                              ^ Error: [l12e2] pastille et plat absents de l’accueil après 3 min
  90  |         await page.waitForTimeout(8_000);
  91  |     }
  92  | }
  93  | 
  94  | let seeded: Seeded | null = null;
  95  | let superadmin = '';
  96  | 
  97  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  98  | 
  99  | test('accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page }) => {
  100 |     test.setTimeout(600_000);
  101 |     superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  102 |     await openOrdersService(WHO, superadmin);
  103 |     await openTablesService(WHO, superadmin);
  104 |     try {
  105 |         seeded ??= await seed(superadmin);
  106 |         const data = seeded;
  107 | 
  108 |         // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, ondes en cours puis arrêtées
  109 |         await page.setViewportSize({ width: 390, height: 844 });
  110 |         await homeWithPill(page);
  111 |         const pill = page.locator('[data-ev-dish-pill]');
  112 |         const pillText = (await pill.innerText()).trim();
  113 |         expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
  114 |         const count = Number(pillText.split(' ')[0]);
  115 |         const cards = await page.locator('#accueil-plats > li').count();
  116 |         expect(cards).toBe(Math.min(count, 12));
  117 |         // Lot design 2c : la porte s'appelle « Restaurants et tables » (ancienne attente « Restaurants, … », signalée au rapport)
  118 |         const door = page.getByRole('link', { name: `Restaurants et tables, ${pillText} aujourd’hui` });
  119 |         await expect(door).toBeVisible();
  120 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
  121 |         // Projet e2e en « réduire les animations » (playwright.config.ts) : aucune onde
  122 |         expect(await waves(page), 'aucune onde en mouvement réduit').toEqual([]);
  123 |         // Animations permises : ondes à l'apparition, puis toutes arrêtées
  124 |         await page.emulateMedia({ reducedMotion: 'no-preference' });
  125 |         await page.goto('/', { waitUntil: 'domcontentloaded' });
  126 |         await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  127 |         expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
  128 |         await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
  129 |         expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
  130 |         await page.emulateMedia({ reducedMotion: 'reduce' });
  131 |         await settle(page);
  132 |         await shot(page, 'accueil-pastille', 390);
  133 | 
  134 |         // Rangée : carte du plat (photo, nom, restaurant, prix, « Plus que 3 portions »), mise en page à 390 et 1 440 px
  135 |         const card = page.getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) });
  136 |         for (const width of [390, 1440]) {
  137 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  138 |             await card.scrollIntoViewIfNeeded();
  139 |             await expect(card).toContainText(data.venueName);
  140 |             await expect(card).toContainText('Plus que 3 portions');
  141 |             await settle(page);
  142 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
  143 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
  144 |             await shot(page, 'accueil-plats', width);
  145 |         }
  146 | 
  147 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  148 |         await page.setViewportSize({ width: 390, height: 844 });
  149 |         await page.goto('/', { waitUntil: 'load' });
  150 |         await page.getByRole('link', { name: /^Restaurants et tables, \d+ plats? du jour aujourd’hui$/ }).click();
  151 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  152 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  153 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  154 |         await settle(page);
  155 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
  156 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
  157 |         await shot(page, 'liste-plats', 390);
  158 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  159 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  160 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  161 | 
  162 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  163 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  164 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  165 |         const t0 = Date.now();
  166 |         for (;;) {
  167 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  168 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  169 |             await page.waitForTimeout(8_000);
  170 |         }
  171 |         await expect(match).toBeVisible();
  172 |         await expect(match).toContainText(data.pizzaName);
  173 |         await settle(page);
  174 |         await shot(page, 'explorer-plat', 390);
  175 |     } finally {
  176 |         await releaseTablesService(WHO, superadmin);
  177 |         await releaseOrdersService(WHO, superadmin);
  178 |     }
  179 | });
  180 | 
```