# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e1.responsive.spec.ts >> statistiques des commandes : partenaire et administration · clair (390 et 1 440 px)
- Location: e2e/lot12e1.responsive.spec.ts:266:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  getByTestId('stats-surveiller').getByText('Le Fromager 3cdd06').first()
Expected: visible
Received: hidden
Timeout:  15000ms

Call log:
  - Expect "toBeVisible" getByTestId('stats-surveiller').getByText('Le Fromager 3cdd06').first() with timeout 15000ms
  - waiting for getByTestId('stats-surveiller').getByText('Le Fromager 3cdd06').first()
    33 × locator resolved to <span class="font-semibold text-foreground-strong">Le Fromager 3cdd06</span>
       - unexpected value "hidden"

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 65 non lues": "65"
  - button "Basculer le thème"
  - link "Mon profil (Elhadji SuperAdmin)":
    - /url: /profile
- main:
  - link "Retour aux commandes":
    - /url: /admin/orders
  - heading "Statistiques des commandes" [level=1]
  - paragraph: Toute la plateforme, par partenaire ou par établissement ; ceux qui posent problème en tête.
  - button "Télécharger le relevé"
  - region "Période":
    - heading "Période" [level=2]
    - group "Période":
      - button "Aujourd’hui"
      - button "7 jours"
      - button "30 jours" [pressed]
      - button "Ce mois-ci"
      - button "Dates"
    - text: Partenaire
    - combobox "Partenaire":
      - option "Toutes les partenaires"
      - option "Baobab Scène" [selected]
      - option "Petite-Côte Événements"
      - option "Saloum Culture"
    - text: Établissement
    - combobox "Établissement":
      - option "Tous les établissements" [selected]
      - option "Chez Fatou 3cdd06"
      - option "Le Baobab e0a580"
      - option "Le Fromager 3cdd06"
      - option "Le Fromager e0a580"
    - paragraph: Commandes reçues du 30 octobre au 28 novembre 2026 · Baobab Scène.
  - region "Chiffres clés":
    - heading "Chiffres clés" [level=2]
    - paragraph: Ventes en ligne
    - paragraph: 168 500 F CFA
    - paragraph: 411 % de plus que les 30 jours précédents.
    - paragraph: Après 38 500 F CFA repris pour des remboursements.
    - paragraph: Commandes
    - paragraph: "59"
    - paragraph: 638 % de plus que les 30 jours précédents.
    - paragraph: 41 remises au client.
    - paragraph: Panier moyen
    - paragraph: 6 805 F CFA
    - paragraph: 1 % de plus que les 30 jours précédents.
    - paragraph: Espèces à la remise
    - paragraph: 120 500 F CFA
    - paragraph: 474 % de plus que les 30 jours précédents.
    - paragraph: Hors Event Village.
  - tablist "Statistiques":
    - tab "Vue d’ensemble"
    - tab "À surveiller , 2" [selected]
    - tab "Plats"
    - tab "Heures de pointe"
    - tab "Livreurs"
  - tabpanel "À surveiller , 2":
    - region "Établissements à surveiller":
      - heading "Établissements à surveiller" [level=2]
      - paragraph: 2 établissements posent problème sur 4.
      - list "Établissements, ceux qui posent problème en tête":
        - listitem:
          - text: Le Fromager 3cdd06 · Baobab Scène
          - term: Commandes
          - definition: "6"
          - term: Refus ou annulations
          - definition: 0 · 0 %
          - term: Sans réponse
          - definition: 3 · 50 %
          - term: Clients absents
          - definition: 0 · 0 %
          - term: Signalements
          - definition: 0 · 0 %
          - term: À surveiller
          - definition:
            - list:
              - listitem: Beaucoup de commandes sans réponse
        - listitem:
          - text: Le Baobab e0a580 · Baobab Scène
          - term: Commandes
          - definition: "10"
          - term: Refus ou annulations
          - definition: 0 · 0 %
          - term: Sans réponse
          - definition: 0 · 0 %
          - term: Clients absents
          - definition: 2 · 20 %
          - term: Signalements
          - definition: 1 · 10 %
          - term: À surveiller
          - definition:
            - list:
              - listitem: Beaucoup de clients absents
              - listitem: Beaucoup de signalements
        - listitem:
          - text: Chez Fatou 3cdd06 · Baobab Scène
          - term: Commandes
          - definition: "42"
          - term: Refus ou annulations
          - definition: 3 · 7 %
          - term: Sans réponse
          - definition: 0 · 0 %
          - term: Clients absents
          - definition: 0 · 0 %
          - term: Signalements
          - definition: 0 · 0 %
          - term: À surveiller
          - definition: Rien à signaler
        - listitem:
          - text: Le Fromager e0a580 · Baobab Scène
          - term: Commandes
          - definition: "1"
          - term: Refus ou annulations
          - definition: 0 · 0 %
          - term: Sans réponse
          - definition: 0 · 0 %
          - term: Clients absents
          - definition: 0 · 0 %
          - term: Signalements
          - definition: 0 · 0 %
          - term: À surveiller
          - definition: Rien à signaler
      - paragraph: "Signalé à partir de 5 commandes : refus ou annulations par l’établissement 15 % et plus, sans réponse 10 % et plus, clients absents 10 % et plus, signalements 10 % et plus."
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /admin/dashboard
  - link "Validation":
    - /url: /admin/events
  - link "Comptes":
    - /url: /admin/users
  - link "Finance":
    - /url: /admin/finance
  - link "Audit":
    - /url: /admin/audit
- alert
```

# Test source

```ts
  230 |     for (const { id, p } of placed) {
  231 |         const day = new Date(Date.parse(`${today}T00:00:00Z`) - p.days * 86_400_000).toISOString().slice(0, 10);
  232 |         const at = `${day}T${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}:00+00:00`;
  233 |         await localSql([
  234 |             [`UPDATE public.orders SET
  235 |                   received_at = $2::timestamptz, created_at = $2::timestamptz - interval '2 minutes', scheduled_for = $2::timestamptz + interval '35 minutes',
  236 |                   response_due_at = $2::timestamptz + interval '15 minutes',
  237 |                   accepted_at = CASE WHEN accepted_at IS NOT NULL THEN $2::timestamptz + interval '3 minutes' END,
  238 |                   preparing_at = CASE WHEN preparing_at IS NOT NULL THEN $2::timestamptz + interval '5 minutes' END,
  239 |                   ready_at = CASE WHEN ready_at IS NOT NULL THEN $2::timestamptz + interval '24 minutes' END,
  240 |                   en_route_at = CASE WHEN en_route_at IS NOT NULL THEN $2::timestamptz + interval '26 minutes' END,
  241 |                   handed_over_at = CASE WHEN handed_over_at IS NOT NULL THEN $2::timestamptz + CASE WHEN $3 THEN interval '58 minutes' ELSE interval '41 minutes' END END,
  242 |                   onsite_recorded_at = CASE WHEN onsite_recorded_at IS NOT NULL THEN $2::timestamptz + interval '41 minutes' END,
  243 |                   closed_at = CASE WHEN closed_at IS NOT NULL THEN $2::timestamptz + interval '60 minutes' END
  244 |                 WHERE id = $1`, [id, at, p.late === true]],
  245 |             [`UPDATE public.finance_ledger SET created_at = $2::timestamptz + CASE WHEN entry_type = 'VENTE' THEN interval '1 minute' ELSE interval '20 minutes' END
  246 |                 WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
  247 |             [`UPDATE public.refunds SET created_at = $2::timestamptz + interval '20 minutes'
  248 |                 WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
  249 |         ]);
  250 |     }
  251 |     // Espèces de la première livraison payée à la remise : remises au restaurant (heure de la remise + 2 h) ; les autres
  252 |     // restent à remettre (order_cash_remit remet tout d'un livreur d'un coup : écriture locale pour un état mixte)
  253 |     const firstCash = placed.find((x) => x.p.fate === 'livraison-especes');
  254 |     if (firstCash) {
  255 |         await localSql([[`UPDATE public.orders SET cash_remitted_at = handed_over_at + interval '2 hours', cash_remitted_by = $2 WHERE id = $1`, [firstCash.id, owner.userId]]]);
  256 |     }
  257 |     return { venueId, venue2Id, partnerId: String(fiche.id), venueName, venue2Name };
  258 | }
  259 | 
  260 | let seeded: Seeded | null = null;
  261 | let superadmin = '';
  262 | 
  263 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  264 | 
  265 | for (const theme of THEMES) {
  266 |     test(`statistiques des commandes : partenaire et administration · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
  267 |         test.setTimeout(900_000);
  268 |         superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  269 |         const who = `${WHO} (${theme.key})`;
  270 |         await openOrdersService(who, superadmin);
  271 |         try {
  272 |             seeded ??= await seed(superadmin);
  273 |             const d = seeded;
  274 |             const base = `periode=30j&etablissement=${d.venueId}`;
  275 | 
  276 |             // ── Partenaire ─────────────────────────────────────────────────────────────────────────────────────
  277 |             const org = await themedContext(browser, testInfo, theme.scheme, requireStorageState('organisateur'));
  278 |             const op = await org.newPage();
  279 |             for (const w of WIDTHS) {
  280 |                 await op.setViewportSize({ width: w.width, height: w.height });
  281 |                 await op.goto(`/partner/orders/stats?${base}`, { waitUntil: 'load' });
  282 |                 await title(op, 'Statistiques des commandes');
  283 |                 await expect(op.getByTestId('chiffre-ventes')).toBeVisible({ timeout: 30_000 });
  284 |                 await expect(op.getByTestId('stats-courbe')).toBeVisible();
  285 |                 await expect(op.getByTestId('stats-periode-texte')).toContainText(d.venueName);
  286 |                 await expect(op.getByTestId('stats-conseils')).toBeVisible();
  287 |                 await settle(op);
  288 |                 await checkLayout(op, w.width, w.phone, 'vue d’ensemble');
  289 |                 await shot(op, 'partenaire-ensemble', w.width, theme.key);
  290 | 
  291 |                 await op.goto(`/partner/orders/stats?${base}&vue=plats`, { waitUntil: 'load' });
  292 |                 await expect(op.getByTestId('stats-plats')).toBeVisible({ timeout: 30_000 });
  293 |                 await expect(op.getByTestId('stats-plats').getByText('Yassa poulet').first()).toBeVisible();
  294 |                 await expect(op.getByTestId('stats-invendus').getByText('Soupe kandja')).toBeVisible();
  295 |                 await settle(op);
  296 |                 await checkLayout(op, w.width, w.phone, 'plats');
  297 |                 await shot(op, 'partenaire-plats', w.width, theme.key);
  298 | 
  299 |                 await op.goto(`/partner/orders/stats?${base}&vue=heures`, { waitUntil: 'load' });
  300 |                 await expect(op.getByTestId('stats-heures')).toBeVisible({ timeout: 30_000 });
  301 |                 await expect(op.getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2}\sh\.$/)).toBeVisible();
  302 |                 await settle(op);
  303 |                 await checkLayout(op, w.width, w.phone, 'heures de pointe');
  304 |                 await shot(op, 'partenaire-heures', w.width, theme.key);
  305 | 
  306 |                 await op.goto(`/partner/orders/stats?${base}&vue=livreurs`, { waitUntil: 'load' });
  307 |                 await expect(op.getByTestId('stats-livreurs')).toBeVisible({ timeout: 30_000 });
  308 |                 await settle(op);
  309 |                 await checkLayout(op, w.width, w.phone, 'livreurs');
  310 |                 await shot(op, 'partenaire-livreurs', w.width, theme.key);
  311 |             }
  312 |             await org.close();
  313 | 
  314 |             // ── Administration ─────────────────────────────────────────────────────────────────────────────────
  315 |             const adm = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-superadmin'));
  316 |             const ap = await adm.newPage();
  317 |             for (const w of WIDTHS) {
  318 |                 await ap.setViewportSize({ width: w.width, height: w.height });
  319 |                 await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&etablissement=${d.venueId}`, { waitUntil: 'load' });
  320 |                 await title(ap, 'Statistiques des commandes');
  321 |                 await expect(ap.getByTestId('chiffre-commandes')).toBeVisible({ timeout: 30_000 });
  322 |                 await expect(ap.getByTestId('stats-courbe')).toBeVisible();
  323 |                 await settle(ap);
  324 |                 await checkLayout(ap, w.width, w.phone, 'administration, vue d’ensemble');
  325 |                 await shot(ap, 'admin-ensemble', w.width, theme.key);
  326 | 
  327 |                 await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&vue=surveiller`, { waitUntil: 'load' });
  328 |                 const watch = ap.getByTestId('stats-surveiller');
  329 |                 await expect(watch).toBeVisible({ timeout: 30_000 });
> 330 |                 await expect(watch.getByText(d.venue2Name).first()).toBeVisible();
      |                                                                     ^ Error: expect(locator).toBeVisible() failed
  331 |                 await expect(watch.getByText('Beaucoup de commandes sans réponse').first()).toBeVisible();
  332 |                 await settle(ap);
  333 |                 await checkLayout(ap, w.width, w.phone, 'établissements à surveiller');
  334 |                 await shot(ap, 'admin-surveiller', w.width, theme.key);
  335 |             }
  336 |             await adm.close();
  337 |         } finally {
  338 |             await releaseOrdersService(who, superadmin);
  339 |         }
  340 |     });
  341 | }
  342 | 
```