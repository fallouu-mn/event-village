# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-categories — Administration — catégories d’événement (super-administrateur)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-categories__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core label-content-name-mismatch (serious, 4 nœud(s)) : Elements must have their visible text as part of their accessible name",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=e16]:
        - generic [ref=e17]: Administration
        - link "Tableau de bord" [ref=e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=e29]:
          - paragraph [ref=e30]: Gestion
          - generic [ref=e31]:
            - link "Événements" [ref=e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Catégories" [ref=e36] [cursor=pointer]:
              - /url: /admin/categories
            - link "Partenaires" [ref=e42] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=e48] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=e52] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=e59] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=e65] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=e71] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=e76] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=e81] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=e85] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=e89]:
          - paragraph [ref=e90]: Finances
          - generic [ref=e91]:
            - link "Finance" [ref=e92] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=e96] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=e101] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=e105] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=e110]:
          - paragraph [ref=e111]: Engagement
          - generic [ref=e112]:
            - link "Parrainage" [ref=e113] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=e118] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=e126] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=e131] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=e135]:
          - paragraph [ref=e136]: Système
          - generic [ref=e137]:
            - link "Réglages" [ref=e138] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=e143] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=e149] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=e154] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=e158] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=e165] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=e171] [cursor=pointer]:
          - /url: /
      - generic [ref=e176]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=e177] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e179]: ES
          - generic [ref=e180]:
            - generic [ref=e181]: Elhadji SuperAdmin
            - generic [ref=e182]: Super-administrateur
        - generic [ref=e183]:
          - button "Se déconnecter" [ref=e184] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e189] [cursor=pointer]':
            - generic [ref=e190]: "Mode d'affichage :"
            - generic [ref=e191]: passer en mode clair
    - generic [ref=e197]:
      - banner [ref=e198]:
        - generic [ref=e199]:
          - link "Rechercher un événement…" [ref=e201] [cursor=pointer]:
            - /url: /explore
          - generic [ref=e206]:
            - button "Notifications, 65 non lues" [ref=e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=e212]: "65"
            - button "Elhadji SuperAdmin" [ref=e214] [cursor=pointer]:
              - generic [aria-hidden] [ref=e215]: ES
      - main [ref=e217]:
        - generic [ref=e219]:
          - generic [ref=e220]:
            - link "Accueil" [ref=e222] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e227]:
              - generic [ref=e228]:
                - heading "Catégories" [level=1] [ref=e229]
                - paragraph [ref=e230]: Les types d’événement proposés aux organisateurs, dans l’ordre des ronds de l’accueil.
              - button "Nouvelle catégorie" [ref=e232] [cursor=pointer]
          - region [ref=e236]:
            - generic [ref=e237]:
              - heading "Glissez pour changer l’ordre" [level=2] [ref=e238]
              - status
            - paragraph [ref=e239]
            - list "Catégories, dans l’ordre de l’accueil" [ref=e240]:
              - listitem [ref=e241]:
                - 'button "Déplacer Concerts & Musique, position 1 sur 4 : glissez, ou flèches haut et bas" [ref=e242]'
                - button "Modifier Concerts & Musique" [ref=e250] [cursor=pointer]:
                  - generic [ref=e263]:
                    - generic [ref=e264]: Concerts & Musique
                    - generic [ref=e266]: 6 événements à venir, sur l’accueil
                - generic [ref=e269]:
                  - button "Monter Concerts & Musique" [disabled] [ref=e270]
                  - button "Descendre Concerts & Musique" [ref=e274] [cursor=pointer]
              - listitem [ref=e278]:
                - 'button "Déplacer Festivals, position 2 sur 4 : glissez, ou flèches haut et bas" [ref=e279]'
                - button "Modifier Festivals" [ref=e287] [cursor=pointer]:
                  - generic [ref=e296]:
                    - generic [ref=e297]: Festivals
                    - generic [ref=e299]: 3 événements à venir, sur l’accueil
                - generic [ref=e302]:
                  - button "Monter Festivals" [ref=e303] [cursor=pointer]
                  - button "Descendre Festivals" [ref=e307] [cursor=pointer]
              - listitem [ref=e311]:
                - 'button "Déplacer Gastronomie & Tables, position 3 sur 4 : glissez, ou flèches haut et bas" [ref=e312]'
                - button "Modifier Gastronomie & Tables" [ref=e320] [cursor=pointer]:
                  - generic [ref=e331]:
                    - generic [ref=e332]: Gastronomie & Tables
                    - generic [ref=e334]: 1 événement à venir, sur l’accueil
                - generic [ref=e337]:
                  - button "Monter Gastronomie & Tables" [ref=e338] [cursor=pointer]
                  - button "Descendre Gastronomie & Tables" [ref=e342] [cursor=pointer]
              - listitem [ref=e346]:
                - 'button "Déplacer Salles & Réceptions, position 4 sur 4 : glissez, ou flèches haut et bas" [ref=e347]'
                - button "Modifier Salles & Réceptions" [ref=e355] [cursor=pointer]:
                  - generic [ref=e372]:
                    - generic [ref=e373]: Salles & Réceptions
                    - generic [ref=e375]: 2 événements à venir, sur l’accueil
                - generic [ref=e378]:
                  - button "Monter Salles & Réceptions" [ref=e379] [cursor=pointer]
                  - button "Descendre Salles & Réceptions" [disabled] [ref=e383]
            - paragraph [ref=e387]: Un rond apparaît sur l’accueil dès qu’un événement à venir est publié dans sa catégorie ; sans événement, il se retire tout seul.
  - alert [ref=e388]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de admin-categories__ordinateur__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```