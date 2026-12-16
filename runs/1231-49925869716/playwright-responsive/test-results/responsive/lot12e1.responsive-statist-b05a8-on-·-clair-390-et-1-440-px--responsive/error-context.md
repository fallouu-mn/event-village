# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e1.responsive.spec.ts >> statistiques des commandes : partenaire et administration · clair (390 et 1 440 px)
- Location: e2e/lot12e1.responsive.spec.ts:269:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('chiffre-commandes')
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTestId('chiffre-commandes') with timeout 30000ms
  - waiting for getByTestId('chiffre-commandes')

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Ouvrir la recherche"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - button "Notifications"
  - link "Mon profil (Elhadji SuperAdmin)":
    - /url: /profile
- main:
  - link "Retour aux commandes":
    - /url: /admin/orders
  - heading "Statistiques des commandes" [level=1]
  - paragraph: Toute la plateforme, par partenaire ou par établissement ; ceux qui posent problème en tête.
  - button "Télécharger le relevé" [disabled]
  - region "Période":
    - heading "Période" [level=2]
    - group "Période":
      - button "Aujourd’hui"
      - button "7 jours"
      - button "30 jours" [pressed]
      - button "Ce mois-ci"
      - button "Dates"
    - paragraph: Partenaire
    - text: Partenaire choisie
    - button "Toutes les partenaires"
    - text: Établissement
    - combobox "Établissement":
      - option "Tous les établissements" [selected]
  - alert:
    - heading "Statistiques indisponibles" [level=3]
    - paragraph: Par sécurité, saisissez de nouveau votre mot de passe pour continuer dans l’administration.
    - button "Réessayer"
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
- alertdialog "Confirmez votre mot de passe":
  - heading "Confirmez votre mot de passe" [level=2]
  - paragraph: Par sécurité, votre mot de passe est redemandé toutes les 12 heures dans l’administration.
  - button "Fermer"
  - text: Mot de passe (obligatoire)
  - textbox "Mot de passe (obligatoire)"
  - button "Continuer"
  - button "Se déconnecter"
```

# Test source

```ts
  224 |             await localSql([[`UPDATE public.orders SET response_due_at = now() - interval '1 minute' WHERE id = $1`, [id]]]);
  225 |         }
  226 |         placed.push({ id, p, venue: venue2Id });
  227 |     }
  228 |     const tick = await service.rpc('order_tick');
  229 |     if (tick.error) throw new Error(`[l12e1] order_tick : ${tick.error.message}`);
  230 | 
  231 |     // Étalement dans le temps : heures des commandes, des écritures du grand livre et des remboursements
  232 |     const today = new Date().toISOString().slice(0, 10);
  233 |     for (const { id, p } of placed) {
  234 |         const day = new Date(Date.parse(`${today}T00:00:00Z`) - p.days * 86_400_000).toISOString().slice(0, 10);
  235 |         const at = `${day}T${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}:00+00:00`;
  236 |         await localSql([
  237 |             [`UPDATE public.orders SET
  238 |                   received_at = $2::timestamptz, created_at = $2::timestamptz - interval '2 minutes', scheduled_for = $2::timestamptz + interval '35 minutes',
  239 |                   response_due_at = $2::timestamptz + interval '15 minutes',
  240 |                   accepted_at = CASE WHEN accepted_at IS NOT NULL THEN $2::timestamptz + interval '3 minutes' END,
  241 |                   preparing_at = CASE WHEN preparing_at IS NOT NULL THEN $2::timestamptz + interval '5 minutes' END,
  242 |                   ready_at = CASE WHEN ready_at IS NOT NULL THEN $2::timestamptz + interval '24 minutes' END,
  243 |                   en_route_at = CASE WHEN en_route_at IS NOT NULL THEN $2::timestamptz + interval '26 minutes' END,
  244 |                   handed_over_at = CASE WHEN handed_over_at IS NOT NULL THEN $2::timestamptz + CASE WHEN $3 THEN interval '58 minutes' ELSE interval '41 minutes' END END,
  245 |                   onsite_recorded_at = CASE WHEN onsite_recorded_at IS NOT NULL THEN $2::timestamptz + interval '41 minutes' END,
  246 |                   closed_at = CASE WHEN closed_at IS NOT NULL THEN $2::timestamptz + interval '60 minutes' END
  247 |                 WHERE id = $1`, [id, at, p.late === true]],
  248 |             [`UPDATE public.finance_ledger SET created_at = $2::timestamptz + CASE WHEN entry_type = 'VENTE' THEN interval '1 minute' ELSE interval '20 minutes' END
  249 |                 WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
  250 |             [`UPDATE public.refunds SET created_at = $2::timestamptz + interval '20 minutes'
  251 |                 WHERE payment_id IN (SELECT py.id FROM public.payments py WHERE py.order_id = $1)`, [id, at]],
  252 |         ]);
  253 |     }
  254 |     // Espèces de la première livraison payée à la remise : remises au restaurant (heure de la remise + 2 h) ; les autres
  255 |     // restent à remettre (order_cash_remit remet tout d'un livreur d'un coup : écriture locale pour un état mixte)
  256 |     const firstCash = placed.find((x) => x.p.fate === 'livraison-especes');
  257 |     if (firstCash) {
  258 |         await localSql([[`UPDATE public.orders SET cash_remitted_at = handed_over_at + interval '2 hours', cash_remitted_by = $2 WHERE id = $1`, [firstCash.id, owner.userId]]]);
  259 |     }
  260 |     return { venueId, venue2Id, partnerId: String(fiche.id), venueName, venue2Name };
  261 | }
  262 | 
  263 | let seeded: Seeded | null = null;
  264 | let superadmin = '';
  265 | 
  266 | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  267 | 
  268 | for (const theme of THEMES) {
  269 |     test(`statistiques des commandes : partenaire et administration · ${theme.key} (390 et 1 440 px)`, async ({ browser }, testInfo) => {
  270 |         test.setTimeout(900_000);
  271 |         superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  272 |         const who = `${WHO} (${theme.key})`;
  273 |         await openOrdersService(who, superadmin);
  274 |         try {
  275 |             seeded ??= await seed(superadmin);
  276 |             const d = seeded;
  277 |             const base = `periode=30j&etablissement=${d.venueId}`;
  278 | 
  279 |             // ── Partenaire ─────────────────────────────────────────────────────────────────────────────────────
  280 |             const org = await themedContext(browser, testInfo, theme.scheme, requireStorageState('organisateur'));
  281 |             const op = await org.newPage();
  282 |             for (const w of WIDTHS) {
  283 |                 await op.setViewportSize({ width: w.width, height: w.height });
  284 |                 await op.goto(`/partner/orders/stats?${base}`, { waitUntil: 'load' });
  285 |                 await title(op, 'Statistiques des commandes');
  286 |                 await expect(op.getByTestId('chiffre-ventes')).toBeVisible({ timeout: 30_000 });
  287 |                 await expect(op.getByTestId('stats-courbe')).toBeVisible();
  288 |                 await expect(op.getByTestId('stats-periode-texte')).toContainText(d.venueName);
  289 |                 await expect(op.getByTestId('stats-conseils')).toBeVisible();
  290 |                 await settle(op);
  291 |                 await checkLayout(op, w.width, w.phone, 'vue d’ensemble');
  292 |                 await shot(op, 'partenaire-ensemble', w.width, theme.key);
  293 | 
  294 |                 await op.goto(`/partner/orders/stats?${base}&vue=plats`, { waitUntil: 'load' });
  295 |                 await expect(op.getByTestId('stats-plats')).toBeVisible({ timeout: 30_000 });
  296 |                 await expect(op.getByTestId('stats-plats').getByText('Yassa poulet').first()).toBeVisible();
  297 |                 await expect(op.getByTestId('stats-invendus').getByText('Soupe kandja')).toBeVisible();
  298 |                 await settle(op);
  299 |                 await checkLayout(op, w.width, w.phone, 'plats');
  300 |                 await shot(op, 'partenaire-plats', w.width, theme.key);
  301 | 
  302 |                 await op.goto(`/partner/orders/stats?${base}&vue=heures`, { waitUntil: 'load' });
  303 |                 await expect(op.getByTestId('stats-heures')).toBeVisible({ timeout: 30_000 });
  304 |                 await expect(op.getByTestId('stats-heures').getByText(/^Votre heure la plus chargée : \S+ \d{1,2}\sh\.$/)).toBeVisible();
  305 |                 await settle(op);
  306 |                 await checkLayout(op, w.width, w.phone, 'heures de pointe');
  307 |                 await shot(op, 'partenaire-heures', w.width, theme.key);
  308 | 
  309 |                 await op.goto(`/partner/orders/stats?${base}&vue=livreurs`, { waitUntil: 'load' });
  310 |                 await expect(op.getByTestId('stats-livreurs')).toBeVisible({ timeout: 30_000 });
  311 |                 await settle(op);
  312 |                 await checkLayout(op, w.width, w.phone, 'livreurs');
  313 |                 await shot(op, 'partenaire-livreurs', w.width, theme.key);
  314 |             }
  315 |             await org.close();
  316 | 
  317 |             // ── Administration ─────────────────────────────────────────────────────────────────────────────────
  318 |             const adm = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-superadmin'));
  319 |             const ap = await adm.newPage();
  320 |             for (const w of WIDTHS) {
  321 |                 await ap.setViewportSize({ width: w.width, height: w.height });
  322 |                 await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&etablissement=${d.venueId}`, { waitUntil: 'load' });
  323 |                 await title(ap, 'Statistiques des commandes');
> 324 |                 await expect(ap.getByTestId('chiffre-commandes')).toBeVisible({ timeout: 30_000 });
      |                                                                   ^ Error: expect(locator).toBeVisible() failed
  325 |                 await expect(ap.getByTestId('stats-courbe')).toBeVisible();
  326 |                 await settle(ap);
  327 |                 await checkLayout(ap, w.width, w.phone, 'administration, vue d’ensemble');
  328 |                 await shot(ap, 'admin-ensemble', w.width, theme.key);
  329 | 
  330 |                 await ap.goto(`/admin/orders/stats?periode=30j&partenaire=${d.partnerId}&vue=surveiller`, { waitUntil: 'load' });
  331 |                 const watch = ap.getByTestId('stats-surveiller');
  332 |                 await expect(watch).toBeVisible({ timeout: 30_000 });
  333 |                 // Tableau à partir de 1 280 px, cartes en dessous (DataList) : seul l'élément affiché compte
  334 |                 await expect(ap.locator(`[data-testid="stats-surveiller"] :text("${d.venue2Name}") >> visible=true`).first()).toBeVisible();
  335 |                 await expect(ap.locator('[data-testid="stats-surveiller"] :text("Beaucoup de commandes sans réponse") >> visible=true').first()).toBeVisible();
  336 |                 await settle(ap);
  337 |                 await checkLayout(ap, w.width, w.phone, 'établissements à surveiller');
  338 |                 await shot(ap, 'admin-surveiller', w.width, theme.key);
  339 |             }
  340 |             await adm.close();
  341 |         } finally {
  342 |             await releaseOrdersService(who, superadmin);
  343 |         }
  344 |     });
  345 | }
  346 | 
```