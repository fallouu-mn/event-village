# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-pro.responsive.spec.ts >> pouce · sombre · administration >> point 8 — comptes, abonnements, mises en avant, à la une : « Gérer » par ligne, sections repliées
- Location: e2e/pouce-pro.responsive.spec.ts:318:13

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^gérer\s*: / }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /^gérer\s*: / }).first() with timeout 30000ms
  - waiting for getByRole('button', { name: /^gérer\s*: / }).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Ouvrir la recherche"
  - 'button "Mode d''affichage : passer en mode clair"'
  - button "Notifications, 65 non lues"
  - link "Mon profil (Elhadji SuperAdmin)":
    - /url: /profile
- main:
  - link "Accueil de l’administration":
    - /url: /admin/dashboard
  - heading "Comptes et administrateurs" [level=1]
  - paragraph: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
  - button "Actualiser"
  - button "Créer un compte"
  - status:
    - paragraph: 3 comptes d’administration sans adresse e-mail vérifiée
    - text: Un compte d’administration ne réinitialise son mot de passe que par le lien envoyé à son adresse e-mail. Demandez au titulaire d’ajouter et de vérifier son adresse depuis son profil (filtre Administrateur ou Super-administrateur, mention « E-mail non vérifié »).
  - searchbox "Rechercher un compte"
  - group "Filtrer par rôle":
    - button "Tous" [pressed]
    - button "Super-administrateur"
    - button "Administrateur"
    - button "Partenaire"
    - button "Contrôleur"
    - button "Client"
  - list "Comptes":
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221778129834 Email : c1.l13c1-filleul-presta.778129834@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221771676125 Email : c1.l13c1-filleul-client.771676125@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221776903783 Email : c1.l12e1-e-17e879.776903783@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221779256739 Email : c1.l12e1-d-17e879.779256739@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221779646547 Email : c1.l12e1-c-17e879.779646547@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221778204245 Email : c1.l12e1-b-17e879.778204245@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221778428962 Email : c1.l12e1-a-17e879.778428962@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221775195206 Email : c1.l12e1-livreur-17e879.775195206@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221770823965 Email : c1.l12d-d-8d4c8f.770823965@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221771762960 Email : c1.l12d-c-8d4c8f.771762960@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221775165683 Email : c1.l12d-b-8d4c8f.775165683@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221773516347 Email : c1.l12d-a-8d4c8f.773516347@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221779737926 Email : c1.l12c-d-3ed8e6.779737926@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221772941613 Email : c1.l12c-c-3ed8e6.772941613@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221774022372 Email : c1.l12c-b-3ed8e6.774022372@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221778426952 Email : c1.l12c-a-3ed8e6.778426952@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221772948195 Email : c1.l12c-invite-3ed8e6.772948195@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221771687545 Email : c1.l12c-livreur-3ed8e6.771687545@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221779401799 Email : c1.l11cb-c4-b09c17.779401799@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221773648483 Email : c1.l11cb-c3-b09c17.773648483@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221771492578 Email : c1.l11cb-c2-b09c17.771492578@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Ndiaga Diagne
      - text: "Contrôleur Actif Téléphone : +221765069294 Email : k2.l11cc-cfc8e4.765069294@recette.eventvillage.local"
      - 'button "Gérer : Ndiaga Diagne"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221772153268 Email : c1.l11cc-g-cfc8e4.772153268@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221774887114 Email : c1.l11cc-c-cfc8e4.774887114@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221770958584 Email : c1.l11cc-b-cfc8e4.770958584@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221772597045 Email : c1.l11cc-a-cfc8e4.772597045@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221774396871 Email : c1.l11cb-c1-b09c17.774396871@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221774611809 Email : c1.l11cb-p-b09c17.774611809@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221773736539 Email : c1.l11cb-b-b09c17.773736539@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221775441802 Email : c1.l11cb-g-b09c17.775441802@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Awa Sarr
      - text: "Client Actif Téléphone : +221772326452 Email : c1.l11cb-a-b09c17.772326452@recette.eventvillage.local"
      - 'button "Gérer : Awa Sarr"'
    - listitem:
      - paragraph: Assane Badji
      - text: "Client Actif Téléphone : +221700000224 Email : assane.badji.24@demo.eventvillage.local"
      - 'button "Gérer : Assane Badji"'
    - listitem:
      - paragraph: Marième Niang
      - text: "Client Actif Téléphone : +221700000223 Email : marieme.niang.23@demo.eventvillage.local"
      - 'button "Gérer : Marième Niang"'
    - listitem:
      - paragraph: Omar Gaye
      - text: "Client Actif Téléphone : +221700000222 Email : omar.gaye.22@demo.eventvillage.local"
      - 'button "Gérer : Omar Gaye"'
    - listitem:
      - paragraph: Dieynaba Tall
      - text: "Client Actif Téléphone : +221700000221 Email : dieynaba.tall.21@demo.eventvillage.local"
      - 'button "Gérer : Dieynaba Tall"'
    - listitem:
      - paragraph: Saliou Touré
      - text: "Client Actif Téléphone : +221700000220 Email : saliou.toure.20@demo.eventvillage.local"
      - 'button "Gérer : Saliou Touré"'
    - listitem:
      - paragraph: Bineta Kane
      - text: "Client Actif Téléphone : +221700000219 Email : bineta.kane.19@demo.eventvillage.local"
      - 'button "Gérer : Bineta Kane"'
    - listitem:
      - paragraph: Modou Mboup
      - text: "Client Actif Téléphone : +221700000218 Email : modou.mboup.18@demo.eventvillage.local"
      - 'button "Gérer : Modou Mboup"'
    - listitem:
      - paragraph: Yacine Dieng
      - text: "Client Actif Téléphone : +221700000217 Email : yacine.dieng.17@demo.eventvillage.local"
      - 'button "Gérer : Yacine Dieng"'
    - listitem:
      - paragraph: Ibou Mbengue
      - text: "Client Actif Téléphone : +221700000216 Email : ibou.mbengue.16@demo.eventvillage.local"
      - 'button "Gérer : Ibou Mbengue"'
    - listitem:
      - paragraph: Astou Sow
      - text: "Client Actif Téléphone : +221700000215 Email : astou.sow.15@demo.eventvillage.local"
      - 'button "Gérer : Astou Sow"'
    - listitem:
      - paragraph: Mamadou Kébé
      - text: "Client Actif Téléphone : +221700000214 Email : mamadou.kebe.14@demo.eventvillage.local"
      - 'button "Gérer : Mamadou Kébé"'
    - listitem:
      - paragraph: Fatoumata Camara
      - text: "Client Actif Téléphone : +221700000213 Email : fatoumata.camara.13@demo.eventvillage.local"
      - 'button "Gérer : Fatoumata Camara"'
    - listitem:
      - paragraph: Adama Diouf
      - text: "Client Actif Téléphone : +221700000212 Email : adama.diouf.12@demo.eventvillage.local"
      - 'button "Gérer : Adama Diouf"'
    - listitem:
      - paragraph: Rokhaya Ndao
      - text: "Client Actif Téléphone : +221700000211 Email : rokhaya.ndao.11@demo.eventvillage.local"
      - 'button "Gérer : Rokhaya Ndao"'
    - listitem:
      - paragraph: Pape Lo
      - text: "Client Actif Téléphone : +221700000210 Email : pape.lo.10@demo.eventvillage.local"
      - 'button "Gérer : Pape Lo"'
    - listitem:
      - paragraph: Coumba Ka
      - text: "Client Actif Téléphone : +221700000209 Email : coumba.ka.09@demo.eventvillage.local"
      - 'button "Gérer : Coumba Ka"'
    - listitem:
      - paragraph: Alioune Fall
      - text: "Client Actif Téléphone : +221700000208 Email : alioune.fall.08@demo.eventvillage.local"
      - 'button "Gérer : Alioune Fall"'
    - listitem:
      - paragraph: Mame Ndour
      - text: "Client Actif Téléphone : +221700000207 Email : mame.ndour.07@demo.eventvillage.local"
      - 'button "Gérer : Mame Ndour"'
    - listitem:
      - paragraph: Babacar Diagne
      - text: "Client Actif Téléphone : +221700000206 Email : babacar.diagne.06@demo.eventvillage.local"
      - 'button "Gérer : Babacar Diagne"'
    - listitem:
      - paragraph: Ndeye Thiam
      - text: "Client Actif Téléphone : +221700000205 Email : ndeye.thiam.05@demo.eventvillage.local"
      - 'button "Gérer : Ndeye Thiam"'
    - listitem:
      - paragraph: Cheikh Sarr
      - text: "Client Actif Téléphone : +221700000204 Email : cheikh.sarr.04@demo.eventvillage.local"
      - 'button "Gérer : Cheikh Sarr"'
    - listitem:
      - paragraph: Aminata Sène
      - text: "Client Actif Téléphone : +221700000203 Email : aminata.sene.03@demo.eventvillage.local"
      - 'button "Gérer : Aminata Sène"'
    - listitem:
      - paragraph: Moussa Sy
      - text: "Client Actif Téléphone : +221700000202 Email : moussa.sy.02@demo.eventvillage.local"
      - 'button "Gérer : Moussa Sy"'
    - listitem:
      - paragraph: Awa Diop
      - text: "Client Actif Téléphone : +221700000201 Email : awa.diop.01@demo.eventvillage.local"
      - 'button "Gérer : Awa Diop"'
    - listitem:
      - paragraph: Awa Sow
      - text: "Client Actif Téléphone : +221700000111 Email : awa.sow.mesure@demo.eventvillage.local"
      - 'button "Gérer : Awa Sow"'
    - listitem:
      - paragraph: Mamadou Sall
      - text: "Contrôleur Actif Téléphone : +221700000110 Email : mamadou.sall@demo.eventvillage.local"
      - 'button "Gérer : Mamadou Sall"'
    - listitem:
      - paragraph: Ndèye Gning
      - text: "Partenaire Actif Téléphone : +221700000109 Email : ndeye.gning@demo.eventvillage.local"
      - 'button "Gérer : Ndèye Gning"'
    - listitem:
      - paragraph: Lamine Cissé
      - text: "Contrôleur Actif Téléphone : +221700000108 Email : lamine.cisse@demo.eventvillage.local"
      - 'button "Gérer : Lamine Cissé"'
    - listitem:
      - paragraph: Seynabou Ba
      - text: "Contrôleur Actif Téléphone : +221700000107 Email : seynabou.ba@demo.eventvillage.local"
      - 'button "Gérer : Seynabou Ba"'
    - listitem:
      - paragraph: Ibrahima Gueye
      - text: "Contrôleur Actif Téléphone : +221700000106 Email : ibrahima.gueye@demo.eventvillage.local"
      - 'button "Gérer : Ibrahima Gueye"'
    - listitem:
      - paragraph: Fatou Mbaye
      - text: "Client Actif Téléphone : +221700000105 Email : fatou.mbaye@demo.eventvillage.local"
      - 'button "Gérer : Fatou Mbaye"'
    - listitem:
      - paragraph: Aïda Diallo
      - text: "Administrateur Actif E-mail non vérifié Téléphone : +221700000104 Email : aida.diallo@demo.eventvillage.local"
      - 'button "Gérer : Aïda Diallo"'
    - listitem:
      - paragraph: Khady Sarr
      - text: "Partenaire Actif Téléphone : +221700000103 Email : khady.sarr@demo.eventvillage.local"
      - 'button "Gérer : Khady Sarr"'
    - listitem:
      - paragraph: Ousmane Faye
      - text: "Partenaire Actif Téléphone : +221700000102 Email : ousmane.faye@demo.eventvillage.local"
      - 'button "Gérer : Ousmane Faye"'
    - listitem:
      - paragraph: Mariama Ndiaye
      - text: "Partenaire Actif Téléphone : +221700000101 Email : mariama.ndiaye@demo.eventvillage.local"
      - 'button "Gérer : Mariama Ndiaye"'
    - listitem:
      - paragraph: Fatou Suspendue
      - text: "Client Suspendu Téléphone : +221700000008 Email : suspendu@test.eventvillage.local"
      - 'button "Gérer : Fatou Suspendue"'
    - listitem:
      - paragraph: Elhadji SuperAdmin
      - text: "Super-administrateur Actif E-mail non vérifié Téléphone : +221700000007 Email : superadmin@test.eventvillage.local"
      - 'button "Gérer : Elhadji SuperAdmin"'
    - listitem:
      - paragraph: Dior Admin
      - text: "Administrateur Actif E-mail non vérifié Téléphone : +221700000006 Email : admin@test.eventvillage.local"
      - 'button "Gérer : Dior Admin"'
    - listitem:
      - paragraph: Cheikh ControleurA
      - text: "Contrôleur Actif Téléphone : +221700000005 Email : controller-a@test.eventvillage.local"
      - 'button "Gérer : Cheikh ControleurA"'
    - listitem:
      - paragraph: Bassirou OrgaB
      - text: "Partenaire Actif Téléphone : +221700000004 Email : partner-b@test.eventvillage.local"
      - 'button "Gérer : Bassirou OrgaB"'
    - listitem:
      - paragraph: Aïssatou OrgaA
      - text: "Partenaire Actif Téléphone : +221700000003 Email : partner-a@test.eventvillage.local"
      - 'button "Gérer : Aïssatou OrgaA"'
    - listitem:
      - paragraph: Birame ClientBis
      - text: "Client Actif Téléphone : +221700000002 Email : client-bis@test.eventvillage.local"
      - 'button "Gérer : Birame ClientBis"'
    - listitem:
      - paragraph: Awa Client
      - text: "Client Actif Téléphone : +221700000001 Email : client@test.eventvillage.local"
      - 'button "Gérer : Awa Client"'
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
  232 |                     await expect(answer).toBeHidden();
  233 |                 }
  234 |             }
  235 |         });
  236 | 
  237 |         test('point 6 — formulaires longs : « Enregistrer » toujours à l’écran', async ({ page, servicesLock }) => {
  238 |             test.setTimeout(240_000);
  239 |             await servicesLock.enter('services');
  240 |             await keepHomeOutOfServicesWindow(page);
  241 |             const ids = readDemoIds();
  242 |             const forms = [
  243 |                 { what: 'profil', url: '/partner/profile' },
  244 |                 { what: 'page publique', url: '/partner/page-publique' },
  245 |                 { what: 'salle', url: `/partner/halls/${ids.halls.validee.id}/edit` },
  246 |                 { what: 'nouvelle salle', url: '/partner/halls/new' },
  247 |                 { what: 'établissement', url: `/partner/tables/edition/${ids.tables.restaurant.id}` },
  248 |                 { what: 'nouvel établissement', url: '/partner/tables/edition/nouveau' },
  249 |             ];
  250 |             for (const size of sizes) {
  251 |                 await page.setViewportSize(size);
  252 |                 for (const form of forms) {
  253 |                     await page.goto(form.url);
  254 |                     const bar = page.getByRole('region', { name: 'Enregistrement' });
  255 |                     const save = bar.getByRole('button').last();
  256 |                     if (size === PHONE) {
  257 |                         await expectThumb(page, save, `${form.what} : enregistrer`);
  258 |                         await expectOneBar(page, form.what);
  259 |                         await expectBarFits(page, bar, form.what);
  260 |                     } else {
  261 |                         await expect(save, `${form.what} : enregistrer sans défiler`).toBeInViewport({ ratio: 1, timeout: 30_000 });
  262 |                     }
  263 |                     // Encore là au milieu du formulaire
  264 |                     await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
  265 |                     await expect(save, `${form.what} : enregistrer au milieu du formulaire`).toBeInViewport({ ratio: 1 });
  266 |                 }
  267 |             }
  268 |         });
  269 |     });
  270 | 
  271 |     test.describe(`pouce · ${theme.key} · contrôleur`, () => {
  272 |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'controleur' });
  273 | 
  274 |         test('point 5 — scanner : un geste, la caméra prête prend l’écran, le reste sous « Plus »', async ({ page, context, servicesLock }) => {
  275 |             test.setTimeout(180_000);
  276 |             await servicesLock.enter('autres');
  277 |             await context.addInitScript(installFakeCamera, { mode: 'barcode-detector' as const });
  278 |             for (const size of sizes) {
  279 |                 await page.setViewportSize(size);
  280 |                 await page.goto('/controller/scanner');
  281 |                 // Premier passage : « Commencer le contrôle » ; ensuite, le contrôle en cours est repris (« Reprendre »)
  282 |                 const start = page.getByRole('button', { name: /^commencer le contr[ôo]le$/i });
  283 |                 const startOrResume = start.or(page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }));
  284 |                 await expect(startOrResume).toBeVisible({ timeout: 30_000 });
  285 |                 if (size === PHONE) await expectThumb(page, start, 'Commencer le contrôle');
  286 |                 // UN SEUL geste : la caméra lit
  287 |                 await startOrResume.click();
  288 |                 await expectScanMode(page, 'camera', 'contrôleur');
  289 |                 await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2 && !v.paused), null, { timeout: 30_000 });
  290 |                 const box = await page.locator('video').first().evaluate((v) => {
  291 |                     // Cadre visible de la caméra (la vidéo déborde de son cadre arrondi)
  292 |                     let el: HTMLElement | null = v as HTMLElement;
  293 |                     while (el && getComputedStyle(el).overflow === 'visible') el = el.parentElement;
  294 |                     const r = (el ?? (v as HTMLElement)).getBoundingClientRect();
  295 |                     return { width: r.width, height: r.height, bottom: r.bottom };
  296 |                 });
  297 |                 if (size === PHONE) {
  298 |                     expect(box.height, 'la caméra prend plus de la moitié de l’écran').toBeGreaterThanOrEqual(PHONE.height / 2);
  299 |                     expect(box.width, 'la caméra prend la largeur du téléphone').toBeGreaterThanOrEqual(PHONE.width - 40);
  300 |                     await expectThumb(page, page.getByRole('button', { name: /^saisie manuelle$/i }), 'Saisie manuelle');
  301 |                     expect(await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight), 'caméra et actions sans défiler').toBeLessThanOrEqual(1);
  302 |                 }
  303 |                 const sheet = await openMore(page);
  304 |                 for (const row of [/^liste des invités/i, /^guichet/i, /^caisse/i, /^changer d’événement$/i, /^se déconnecter$/i]) {
  305 |                     await expect(moreRow(sheet, row)).toBeVisible();
  306 |                 }
  307 |                 await noBlocking(page, size.width, 'scanner, menu ouvert');
  308 |                 await shot(page, 'scanner-plus', size.width, theme.key);
  309 |                 await closeSheet(page, sheet);
  310 |                 await expectScanMode(page, 'camera', 'après « Plus »');
  311 |             }
  312 |         });
  313 |     });
  314 | 
  315 |     test.describe(`pouce · ${theme.key} · administration`, () => {
  316 |         test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: 'fumee-superadmin' });
  317 | 
  318 |         test('point 8 — comptes, abonnements, mises en avant, à la une : « Gérer » par ligne, sections repliées', async ({ page, servicesLock }) => {
  319 |             test.setTimeout(240_000);
  320 |             await servicesLock.enter('autres');
  321 |             await page.route(/\/api\/admin\/a-la-une(\?.*)?$/, (route) => (route.request().method() === 'GET'
  322 |                 ? route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(A_LA_UNE) })
  323 |                 : route.continue()));
  324 |             for (const size of sizes) {
  325 |                 await page.setViewportSize(size);
  326 | 
  327 |                 // Comptes : un menu par compte, « Créer un compte » à portée du pouce
  328 |                 await page.goto('/admin/users');
  329 |                 const create = page.getByRole('button', { name: /^créer un compte$/i });
  330 |                 if (size === PHONE) await expectThumb(page, create, 'Créer un compte');
  331 |                 else await expect(create).toBeInViewport({ timeout: 30_000 });
> 332 |                 await expect(page.getByRole('button', { name: /^gérer\s*: / }).first()).toBeVisible({ timeout: 30_000 });
      |                                                                                         ^ Error: expect(locator).toBeVisible() failed
  333 |                 await expect(page.getByRole('button', { name: /^(suspendre|réactiver|supprimer|changer le rôle|changer le numéro|permissions)$/i }).filter({ visible: true }), 'aucune de ces actions hors du menu').toHaveCount(0);
  334 |                 let sheet = await openMore(page, { label: 'Gérer' });
  335 |                 await noBlocking(page, size.width, 'comptes, menu ouvert');
  336 |                 await shot(page, 'comptes-gerer', size.width, theme.key);
  337 |                 await closeSheet(page, sheet);
  338 | 
  339 |                 // Abonnements : les offres d'abord, le reste replié
  340 |                 await page.goto('/admin/abonnements');
  341 |                 await expect(page.getByRole('button', { name: /^modifier$/i }).first()).toBeVisible({ timeout: 30_000 });
  342 |                 await expectFolded(page, ['Pour une fiche précise', 'Fins proches et récentes', 'Abonnement obligatoire', 'Essai gratuit', 'Page publique des offres', 'Modifications des offres', 'Périodes offertes']);
  343 |                 await page.locator('summary').filter({ hasText: 'Essai gratuit' }).click();
  344 |                 await expect(page.locator('details[open] summary').filter({ hasText: 'Essai gratuit' })).toBeVisible();
  345 |                 await noBlocking(page, size.width, 'abonnements, section ouverte');
  346 | 
  347 |                 // Mise en avant : « Gérer » par forfait
  348 |                 await page.goto('/admin/mise-en-avant');
  349 |                 sheet = await openMore(page, { label: 'Gérer' });
  350 |                 await expect(moreRow(sheet, /^modifier ce forfait$/i)).toBeVisible();
  351 |                 await expect(moreRow(sheet, /^retirer ce forfait$/i)).toBeVisible();
  352 |                 await noBlocking(page, size.width, 'mise en avant, menu ouvert');
  353 |                 await shot(page, 'forfait-gerer', size.width, theme.key);
  354 |                 await closeSheet(page, sheet);
  355 |                 await expectFolded(page, ['En cours et à venir', 'Offrir une mise en avant', 'Emplacements payants', 'Planning des 30 prochains jours', 'Journal']);
  356 | 
  357 |                 // À la une : l'ordre reste à l'écran, les dates et le retrait sous « Gérer »
  358 |                 await page.goto('/admin/a-la-une');
  359 |                 if (size === PHONE) await expectThumb(page, page.getByRole('button', { name: /^ajouter un événement$/i }), 'Ajouter un événement à la une');
  360 |                 sheet = await openMore(page, { label: 'Gérer', about: A_LA_UNE.active[0].title });
  361 |                 await expect(moreRow(sheet, /^dates d’affichage$/i)).toBeVisible();
  362 |                 await expect(moreRow(sheet, /^retirer de la une$/i)).toBeVisible();
  363 |                 await noBlocking(page, size.width, 'à la une, menu ouvert');
  364 |                 await shot(page, 'a-la-une-gerer', size.width, theme.key);
  365 |                 await closeSheet(page, sheet);
  366 |                 await expectFolded(page, ['Suivi']);
  367 |             }
  368 |         });
  369 |     });
  370 | }
  371 | 
  372 | /** Sections repliées à l'arrivée : leur titre se lit, leur contenu attend un toucher. */
  373 | async function expectFolded(page: Page, titles: string[]): Promise<void> {
  374 |     for (const title of titles) {
  375 |         const fold = page.locator('details').filter({ has: page.locator('summary').getByRole('heading', { name: title, exact: true }) });
  376 |         await expect(fold, `section « ${title} »`).toHaveCount(1, { timeout: 30_000 });
  377 |         await expect(fold, `section « ${title} » repliée`).not.toHaveAttribute('open', '');
  378 |     }
  379 | }
  380 | 
  381 | /** Deux événements à la une (réponse imposée : la démonstration n'en met aucun). */
  382 | const day = (n: number): string => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
  383 | const featured = (n: number, title: string, city: string) => ({
  384 |     id: `00000000-0000-4000-8000-0000000000a${n}`, event_id: `00000000-0000-4000-8000-0000000000b${n}`, sort_order: n, label: 'A_LA_UNE',
  385 |     starts_at: null, ends_at: null, reason: 'Temps fort de la saison', created_at: `${day(-1)}T10:00:00.000Z`, created_by_name: 'Équipe Event Village',
  386 |     title, slug: null, start_date: day(5 + n), start_time: '20:00:00', city, image_url: null, event_status: 'PUBLIE', event_end_at: `${day(6 + n)}T02:00:00.000Z`, display_state: 'LIVE',
  387 | });
  388 | const A_LA_UNE = { active: [featured(1, 'Nuit du Sabar', 'Dakar'), featured(2, 'Festival des pirogues', 'Saint-Louis')], history: [], journal: [] };
  389 | 
```