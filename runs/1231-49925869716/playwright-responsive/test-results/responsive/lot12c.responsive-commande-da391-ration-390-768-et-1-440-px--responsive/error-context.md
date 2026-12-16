# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12c.responsive.spec.ts >> commandes · clair : catalogue, réglages, zones, commandes, code, livreurs, administration (390, 768 et 1 440 px)
- Location: e2e/lot12c.responsive.spec.ts:205:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#produit-dd073798-817d-4879-8575-1b58566cbbf5')
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#produit-dd073798-817d-4879-8575-1b58566cbbf5') with timeout 30000ms
  - waiting for locator('#produit-dd073798-817d-4879-8575-1b58566cbbf5')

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
  - heading "Produits à vérifier" [level=1]
  - paragraph: Un produit dont le nom, la description, la catégorie ou un supplément contient un mot de la liste ne se vend pas en ligne tant que vous n’avez pas décidé. Les produits marqués « réglementé » par leur partenaire, ou mis à vérifier par l’administration, sont aussi listés.
  - tablist "Produits à vérifier":
    - tab "À vérifier" [selected]
    - tab "Mettre à vérifier"
    - tab "Historique"
    - tab "Liste des mots"
  - alert:
    - heading "Une erreur est survenue" [level=3]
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
  235 |                 const wrapped = await page.locator('article h3 >> visible=true').evaluateAll((els) => els
  236 |                     .filter((el) => el.getBoundingClientRect().height > parseFloat(getComputedStyle(el).lineHeight) * 1.5)
  237 |                     .map((el) => el.textContent ?? ''));
  238 |                 expect(wrapped, `numéros de commande sur deux lignes (${w.width} px)`).toEqual([]);
  239 |                 await shot(page, 'commandes', w.width, theme.key);
  240 | 
  241 |                 // Contre-vérification du lot 12c (point 10) : mode comptoir, plein écran sans menu, sortie en un geste
  242 |                 await page.getByRole('button', { name: 'Mode comptoir' }).click();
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
> 335 |                 await expect(apage.locator(`#produit-${data.products.biere}`)).toBeVisible({ timeout: 30_000 });
      |                                                                                ^ Error: expect(locator).toBeVisible() failed
  336 |                 await settle(apage);
  337 |                 await checkLayout(apage, w.width, w.phone, 'produits à vérifier');
  338 |                 await shot(apage, 'admin-produits', w.width, theme.key);
  339 | 
  340 |                 // Contre-vérification du lot 12c (T3) : « Mettre à vérifier » un produit qu'aucun mot ne repère
  341 |                 await apage.getByRole('tab', { name: 'Mettre à vérifier' }).click();
  342 |                 await apage.getByRole('searchbox', { name: 'Nom du produit' }).fill('Yassa poulet');
  343 |                 await apage.getByRole('button', { name: 'Chercher' }).click();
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