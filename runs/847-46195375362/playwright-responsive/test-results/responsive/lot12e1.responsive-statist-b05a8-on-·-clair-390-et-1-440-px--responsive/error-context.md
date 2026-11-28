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

Locator: getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2} h\.$/)
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2} h\.$/) with timeout 15000ms
  - waiting for getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2} h\.$/)

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 37 non lues": "37"
  - button "Basculer le thème"
  - link "Mon profil (Mariama Ndiaye)":
    - /url: /profile
- main:
  - link "Retour aux commandes":
    - /url: /partner/orders
  - heading "Statistiques des commandes" [level=1]
  - paragraph: Vos ventes, vos plats et vos heures chargées, en heure de Dakar.
  - button "Télécharger le relevé"
  - region "Période":
    - heading "Période" [level=2]
    - group "Période":
      - button "Aujourd’hui"
      - button "7 jours"
      - button "30 jours" [pressed]
      - button "Ce mois-ci"
      - button "Dates"
    - text: Établissement
    - combobox "Établissement":
      - option "Tous les établissements"
      - option "Chez Fatou 2f4840" [selected]
      - option "Le Baobab cdeb5d"
      - option "Le Fromager 2f4840"
      - option "Le Fromager cdeb5d"
    - paragraph: Commandes reçues du 30 octobre au 28 novembre 2026 · Chez Fatou 2f4840.
  - region "Chiffres clés":
    - heading "Chiffres clés" [level=2]
    - paragraph: Ventes en ligne
    - paragraph: 158 500 F CFA
    - paragraph: 380 % de plus que les 30 jours précédents.
    - paragraph: Après 38 500 F CFA repris pour des remboursements.
    - paragraph: Commandes
    - paragraph: "42"
    - paragraph: 425 % de plus que les 30 jours précédents.
    - paragraph: 37 remises au client.
    - paragraph: Panier moyen
    - paragraph: 6 892 F CFA
    - paragraph: 2 % de plus que les 30 jours précédents.
    - paragraph: Espèces à la remise
    - paragraph: 96 500 F CFA
    - paragraph: 360 % de plus que les 30 jours précédents.
    - paragraph: Hors Event Village.
  - tablist "Statistiques":
    - tab "Vue d’ensemble"
    - tab "Plats"
    - tab "Heures de pointe" [selected]
    - tab "Livreurs"
  - tabpanel "Heures de pointe":
    - region "Heures de pointe":
      - heading "Heures de pointe" [level=2]
      - paragraph: "Votre heure la plus chargée : mardi 21 h."
      - figure "Commandes reçues par jour et par heure":
        - paragraph: "mardi 21 h : 3 commandes"
        - 'group "Commandes reçues par jour et par heure : flèches pour lire chaque heure"'
        - text: Commandes reçues par jour et par heure
        - list:
          - listitem: "lundi 12 h : 1 commande ; lundi 13 h : 1 commande ; lundi 20 h : 1 commande ; lundi 21 h : 1 commande"
          - listitem: "mardi 12 h : 1 commande ; mardi 13 h : 1 commande ; mardi 19 h : 1 commande ; mardi 20 h : 2 commandes ; mardi 21 h : 3 commandes"
          - listitem: "mercredi 12 h : 1 commande ; mercredi 14 h : 1 commande ; mercredi 19 h : 1 commande ; mercredi 21 h : 1 commande"
          - listitem: "jeudi 14 h : 1 commande ; jeudi 19 h : 1 commande ; jeudi 20 h : 1 commande ; jeudi 21 h : 1 commande"
          - listitem: "vendredi 13 h : 2 commandes ; vendredi 19 h : 1 commande ; vendredi 20 h : 2 commandes ; vendredi 21 h : 3 commandes"
          - listitem: "samedi 12 h : 3 commandes ; samedi 13 h : 1 commande ; samedi 19 h : 2 commandes ; samedi 20 h : 1 commande ; samedi 21 h : 3 commandes"
          - listitem: "dimanche 14 h : 1 commande ; dimanche 19 h : 1 commande ; dimanche 21 h : 2 commandes"
    - region "Par heure":
      - heading "Par heure" [level=2]
      - paragraph: "Le plus chargé : vers 21 h."
      - figure "Commandes reçues par heure":
        - paragraph: de 21 h à 22 h
        - paragraph: 14 commandes
        - 'group "Commandes reçues par heure : flèches gauche et droite pour lire chaque valeur"'
        - text: Commandes reçues par heure
        - list:
          - listitem: "de 0 h à 1 h : 0 commande"
          - listitem: "de 1 h à 2 h : 0 commande"
          - listitem: "de 2 h à 3 h : 0 commande"
          - listitem: "de 3 h à 4 h : 0 commande"
          - listitem: "de 4 h à 5 h : 0 commande"
          - listitem: "de 5 h à 6 h : 0 commande"
          - listitem: "de 6 h à 7 h : 0 commande"
          - listitem: "de 7 h à 8 h : 0 commande"
          - listitem: "de 8 h à 9 h : 0 commande"
          - listitem: "de 9 h à 10 h : 0 commande"
          - listitem: "de 10 h à 11 h : 0 commande"
          - listitem: "de 11 h à 12 h : 0 commande"
          - listitem: "de 12 h à 13 h : 6 commandes"
          - listitem: "de 13 h à 14 h : 5 commandes"
          - listitem: "de 14 h à 15 h : 3 commandes"
          - listitem: "de 15 h à 16 h : 0 commande"
          - listitem: "de 16 h à 17 h : 0 commande"
          - listitem: "de 17 h à 18 h : 0 commande"
          - listitem: "de 18 h à 19 h : 0 commande"
          - listitem: "de 19 h à 20 h : 7 commandes"
          - listitem: "de 20 h à 21 h : 7 commandes"
          - listitem: "de 21 h à 22 h : 14 commandes"
          - listitem: "de 22 h à 23 h : 0 commande"
          - listitem: "de 23 h à 0 h : 0 commande"
    - region "Par jour de la semaine":
      - heading "Par jour de la semaine" [level=2]
      - paragraph: "Le jour le plus chargé : le samedi."
      - figure "Commandes reçues par jour de la semaine":
        - paragraph: samedi
        - paragraph: 10 commandes
        - 'group "Commandes reçues par jour de la semaine : flèches gauche et droite pour lire chaque valeur"'
        - text: Commandes reçues par jour de la semaine
        - list:
          - listitem: "lundi : 4 commandes"
          - listitem: "mardi : 8 commandes"
          - listitem: "mercredi : 4 commandes"
          - listitem: "jeudi : 4 commandes"
          - listitem: "vendredi : 8 commandes"
          - listitem: "samedi : 10 commandes"
          - listitem: "dimanche : 4 commandes"
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /partner/dashboard
  - link "Billetterie":
    - /url: /partner/events
  - link "Scanner":
    - /url: /partner/scan
  - link "Finances":
    - /url: /partner/finance
  - link "Profil":
    - /url: /partner/profile
- alert
```

# Test source

```ts
  201 |                 const left = await rpcOk('order_courier_action', { order_id: id, actor_id: courier.userId, action: 'EN_ROUTE', minutes: 15 });
  202 |                 await rpcOk('order_courier_action', { order_id: id, actor_id: courier.userId, action: 'REMETTRE', code: left.handover_code, balance_received: !online });
  203 |             } else if (p.fate === 'sur-place') {
  204 |                 await act(id, 'REMETTRE', { balance_received: true });
  205 |             } else {
  206 |                 await act(id, 'REMETTRE', { code: ready.handover_code, balance_received: !online });
  207 |             }
  208 |         }
  209 |         placed.push({ id, p, venue: venueId });
  210 |     }
  211 |     // Second établissement : 6 commandes, dont 3 sans réponse (signalé « à surveiller »)
  212 |     for (let i = 0; i < 6; i += 1) {
  213 |         const who = buyers[i % buyers.length];
  214 |         const r = await rpcOk('order_create', { client_id: who.userId, venue_id: venue2Id, payment: 'DIFFERE', mode: 'SUR_PLACE', onsite_label: 'Comptoir', phone: who.local, items: [line(dibi, 1)] });
  215 |         const id = String(r.order_id);
  216 |         const p: Planned = { days: 2 + i * 3, hour: 19 + (i % 3), minute: 5, fate: i < 3 ? 'sans-reponse' : 'sur-place', items: [] };
  217 |         if (i >= 3) {
  218 |             for (const a of ['ACCEPTER', 'PREPARER', 'PRETE']) await act(id, a);
  219 |             await act(id, 'REMETTRE', { balance_received: true });
  220 |         } else {
  221 |             await localSql([[`UPDATE public.orders SET response_due_at = now() - interval '1 minute' WHERE id = $1`, [id]]]);
  222 |         }
  223 |         placed.push({ id, p, venue: venue2Id });
  224 |     }
  225 |     const tick = await service.rpc('order_tick');
  226 |     if (tick.error) throw new Error(`[l12e1] order_tick : ${tick.error.message}`);
  227 | 
  228 |     // Étalement dans le temps : heures des commandes, des écritures du grand livre et des remboursements
  229 |     const today = new Date().toISOString().slice(0, 10);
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
> 301 |                 await expect(op.getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2} h\.$/)).toBeVisible();
      |                                                                                                                           ^ Error: expect(locator).toBeVisible() failed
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
  330 |                 await expect(watch.getByText(d.venue2Name).first()).toBeVisible();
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