# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12c.responsive.spec.ts >> commandes · clair : catalogue, réglages, zones, commandes, code, livreurs, administration (390, 768 et 1 440 px)
- Location: e2e/lot12c.responsive.spec.ts:205:9

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Chercher' }) resolved to 2 elements:
    1) <button type="button" data-ev-search="" aria-label="Rechercher" class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground-strong transition-colors duration-fast hover:text-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden">…</button> aka getByRole('button', { name: 'Rechercher' })
    2) <button type="submit" class="inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-5 text-sm rounded-full bg-card text-primary-text hover:bg-primary-s…>…</button> aka getByRole('button', { name: 'Chercher', exact: true })

Call log:
  - waiting for getByRole('button', { name: 'Chercher' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Rechercher" [ref=e14] [cursor=pointer]
          - button "Notifications, 65 non lues" [ref=e19] [cursor=pointer]:
            - generic [aria-hidden] [ref=e23]: "65"
          - link "Mon profil (Elhadji SuperAdmin)" [ref=e24] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e25]: ES
      - main [ref=e27]:
        - generic [ref=e29]:
          - generic [ref=e32]:
            - heading "Produits à vérifier" [level=1] [ref=e33]
            - paragraph [ref=e34]: Un produit dont le nom, la description, la catégorie ou un supplément contient un mot de la liste ne se vend pas en ligne tant que vous n’avez pas décidé. Les produits marqués « réglementé » par leur partenaire, ou mis à vérifier par l’administration, sont aussi listés.
          - tablist "Produits à vérifier" [ref=e36]:
            - tab "À vérifier , 3" [ref=e37] [cursor=pointer]:
              - generic [ref=e38]: À vérifier
              - generic [ref=e39]:
                - generic [ref=e40]: ","
                - text: "3"
            - tab "Mettre à vérifier" [selected] [ref=e41] [cursor=pointer]
            - tab "Historique" [ref=e43] [cursor=pointer]
            - tab "Liste des mots , 36" [ref=e45] [cursor=pointer]:
              - generic [ref=e46]: Liste des mots
              - generic [ref=e47]:
                - generic [ref=e48]: ","
                - text: "36"
          - tabpanel "Mettre à vérifier" [ref=e49]:
            - generic [ref=e50]:
              - generic [ref=e51]:
                - heading "Mettre un produit à vérifier" [level=2] [ref=e52]
                - paragraph [ref=e53]: "Pour un produit qu’aucun mot de la liste ne repère (une marque, un nom détourné) : il ne se commande plus en ligne jusqu’à votre décision."
              - search [ref=e54]:
                - generic [ref=e56]:
                  - generic [ref=e57]: Nom du produit
                  - searchbox "Nom du produit" [active] [ref=e59]: Yassa poulet
                - button "Chercher" [ref=e60] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e66]:
        - link "Accueil" [ref=e67] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e74] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e78] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e85] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e89] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e93]: Produits à vérifier
```

# Test source

```ts
  243 |                 const counter = page.getByRole('dialog', { name: 'Mode comptoir' });
  244 |                 await expect(counter).toBeVisible({ timeout: 10_000 });
  245 |                 await expect(counter.getByRole('button', { name: 'Quitter le mode comptoir' })).toBeVisible();
  246 |                 await expect(counter.locator(`[aria-label="Ouvrir la commande ${data.orders.recue.number}"] >> visible=true`).first()).toBeVisible({ timeout: 30_000 });
  247 |                 await settle(page);
  248 |                 await checkLayout(page, w.width, w.phone, 'mode comptoir');
  249 |                 await shot(page, 'comptoir', w.width, theme.key, false);
  250 |                 await counter.getByRole('button', { name: 'Quitter le mode comptoir' }).click();
  251 |                 await expect(counter).toBeHidden({ timeout: 10_000 });
  252 | 
  253 |                 // Fiche d'une commande reçue : compte à rebours et « Accepter »
  254 |                 await page.goto(`/partner/orders/${data.orders.recue.id}`, { waitUntil: 'load' });
  255 |                 await title(page, /^Commande /);
  256 |                 await expect(page.getByRole('button', { name: /^Accepter/ }).first()).toBeVisible({ timeout: 30_000 });
  257 |                 await settle(page);
  258 |                 await checkLayout(page, w.width, w.phone, 'fiche d’une commande reçue');
  259 |                 await shot(page, 'commande-recue', w.width, theme.key);
  260 | 
  261 |                 // Saisie du code de remise : retrait prêt, reste à payer
  262 |                 await page.goto(`/partner/orders/${data.orders.prete.id}`, { waitUntil: 'load' });
  263 |                 await title(page, /^Commande /);
  264 |                 const codeGroup = page.getByRole('group', { name: 'Code de remise à 4 chiffres' });
  265 |                 await expect(codeGroup).toBeVisible({ timeout: 30_000 });
  266 |                 await codeGroup.scrollIntoViewIfNeeded();
  267 |                 await settle(page);
  268 |                 await checkLayout(page, w.width, w.phone, 'saisie du code de remise');
  269 |                 await shot(page, 'saisie-code', w.width, theme.key);
  270 | 
  271 |                 await page.goto('/partner/orders/livreurs', { waitUntil: 'load' });
  272 |                 await title(page, 'Livreurs');
  273 |                 await settle(page);
  274 |                 await checkLayout(page, w.width, w.phone, 'livreurs');
  275 |                 await shot(page, 'livreurs', w.width, theme.key);
  276 | 
  277 |                 // Catalogue, produit, produit en vérification, nouveau produit
  278 |                 await page.goto(`/partner/products?etablissement=${data.venueId}`, { waitUntil: 'load' });
  279 |                 await title(page, 'Ma carte');
  280 |                 await expect(page.getByText('Yassa poulet', { exact: true }).first()).toBeVisible({ timeout: 30_000 });
  281 |                 await expect(page.getByRole('heading', { name: /^Produits archivés/ })).toBeVisible();
  282 |                 await expect(page.getByRole('button', { name: 'Remettre en vente' }).first()).toBeVisible();
  283 |                 await settle(page);
  284 |                 await checkLayout(page, w.width, w.phone, 'catalogue');
  285 |                 await shot(page, 'catalogue', w.width, theme.key);
  286 | 
  287 |                 await page.goto(`/partner/products/${data.products.yassa}`, { waitUntil: 'load' });
  288 |                 await title(page, 'Yassa poulet');
  289 |                 await settle(page);
  290 |                 await checkLayout(page, w.width, w.phone, 'fiche d’un produit');
  291 |                 await shot(page, 'produit', w.width, theme.key);
  292 | 
  293 |                 await page.goto(`/partner/products/${data.products.biere}`, { waitUntil: 'load' });
  294 |                 await title(page, 'Bière Gazelle 65 cl');
  295 |                 await expect(page.getByText('En vérification par Event Village').first()).toBeVisible({ timeout: 30_000 });
  296 |                 await settle(page);
  297 |                 await checkLayout(page, w.width, w.phone, 'produit en vérification');
  298 |                 await shot(page, 'produit-verification', w.width, theme.key);
  299 | 
  300 |                 await page.goto(`/partner/products/new?etablissement=${data.venueId}`, { waitUntil: 'load' });
  301 |                 await title(page, 'Nouveau produit');
  302 |                 await settle(page);
  303 |                 await checkLayout(page, w.width, w.phone, 'nouveau produit');
  304 |                 await shot(page, 'nouveau-produit', w.width, theme.key);
  305 | 
  306 |                 // Réglages de vente et zones de livraison
  307 |                 await page.goto(`/partner/products/vente?etablissement=${data.venueId}`, { waitUntil: 'load' });
  308 |                 await title(page, 'Réglages de vente');
  309 |                 const zones = page.getByRole('heading', { name: /^zones de livraison/i }).first();
  310 |                 await expect(zones).toBeVisible({ timeout: 30_000 });
  311 |                 await expect(page.getByText('Almadies', { exact: true }).first()).toBeVisible();
  312 |                 await settle(page);
  313 |                 await checkLayout(page, w.width, w.phone, 'réglages de vente');
  314 |                 await shot(page, 'reglages', w.width, theme.key);
  315 |                 await zones.scrollIntoViewIfNeeded();
  316 |                 await settle(page);
  317 |                 await shot(page, 'zones', w.width, theme.key, false);
  318 | 
  319 |                 // Tableau de bord : carte des commandes lue par les routes serveur
  320 |                 await page.goto('/partner/dashboard', { waitUntil: 'load' });
  321 |                 await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  322 |                 await settle(page);
  323 |                 await checkLayout(page, w.width, w.phone, 'tableau de bord');
  324 |                 await shot(page, 'tableau-de-bord', w.width, theme.key);
  325 |             }
  326 |             await org.close();
  327 | 
  328 |             // Administration : produits à vérifier (la bière de la carte, mot trouvé surligné)
  329 |             const adm = await themedContext(browser, testInfo, theme.scheme, requireStorageState('fumee-superadmin'));
  330 |             const apage = await adm.newPage();
  331 |             for (const w of WIDTHS) {
  332 |                 await apage.setViewportSize({ width: w.width, height: w.height });
  333 |                 await apage.goto(`/admin/products?produit=${data.products.biere}`, { waitUntil: 'load' });
  334 |                 await title(apage, 'Produits à vérifier');
  335 |                 await expect(apage.locator(`#produit-${data.products.biere}`)).toBeVisible({ timeout: 30_000 });
  336 |                 await settle(apage);
  337 |                 await checkLayout(apage, w.width, w.phone, 'produits à vérifier');
  338 |                 await shot(apage, 'admin-produits', w.width, theme.key);
  339 | 
  340 |                 // Contre-vérification du lot 12c (T3) : « Mettre à vérifier » un produit qu'aucun mot ne repère
  341 |                 await apage.getByRole('tab', { name: 'Mettre à vérifier' }).click();
  342 |                 await apage.getByRole('searchbox', { name: 'Nom du produit' }).fill('Yassa poulet');
> 343 |                 await apage.getByRole('button', { name: 'Chercher' }).click();
      |                                                                       ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Chercher' }) resolved to 2 elements:
  344 |                 await expect(apage.getByRole('list', { name: 'Produits trouvés' }).getByText('Yassa poulet', { exact: true }).first()).toBeVisible({ timeout: 30_000 });
  345 |                 await settle(apage);
  346 |                 await checkLayout(apage, w.width, w.phone, 'mettre à vérifier');
  347 |                 await shot(apage, 'admin-signaler', w.width, theme.key, false);
  348 |             }
  349 |             await adm.close();
  350 |         } finally {
  351 |             await releaseOrdersService(`${WHO} (${theme.key})`, superadmin);
  352 |         }
  353 |     });
  354 | }
  355 | 
```