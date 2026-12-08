# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-changer-role — Administration — comptes : liste remplie, fenêtre « Changer le rôle » (quatre rôles en cartes, qui est prévenu ; aucune écriture)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-changer-role__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "erreur de console : Failed to load resource: the server responded with a status of 500 (Internal Server Error) (http://localhost:3000/api/admin/partners?status=ALL)",
+   "erreur de console : [AdminUsers] fiches partenaires non lues (HTTP 500) (http://localhost:3000/_next/static/chunks/app/admin/users/page-297b5d0c57546ec7.js)",
+   "requête en échec : 500 GET localhost:3000/api/admin/partners?status=ALL",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - link "Comptes" [ref=e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=e69]:
          - paragraph [ref=e70]: Finances
          - generic [ref=e71]:
            - link "Finance" [ref=e72] [cursor=pointer]:
              - /url: /admin/finance
            - link "Abonnements" [ref=e76] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=e80] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=e85]:
          - paragraph [ref=e86]: Engagement
          - generic [ref=e87]:
            - link "Parrainage" [ref=e88] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=e93] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=e98] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=e102]:
          - paragraph [ref=e103]: Système
          - generic [ref=e104]:
            - link "Réglages" [ref=e105] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=e110] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=e116] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=e121] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=e128] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=e136] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=e142] [cursor=pointer]:
          - /url: /
      - generic [ref=e147]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=e148] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e150]: ES
          - generic [ref=e151]:
            - generic [ref=e152]: Elhadji SuperAdmin
            - generic [ref=e153]: Super-administrateur
        - generic [ref=e154]:
          - button "Se déconnecter" [ref=e155] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e160] [cursor=pointer]':
            - generic [ref=e161]: "Mode d'affichage :"
            - generic [ref=e162]: passer en mode clair
    - generic [ref=e168]:
      - banner [ref=e169]:
        - link "Rechercher un événement…" [ref=e171] [cursor=pointer]:
          - /url: /explore
        - generic [ref=e176]:
          - button "Notifications, 65 non lues" [ref=e178] [cursor=pointer]:
            - generic [ref=e182]: "65"
          - button "Elhadji SuperAdmin" [ref=e184] [cursor=pointer]:
            - generic [aria-hidden] [ref=e185]: ES
      - main [ref=e187]:
        - generic [ref=e189]:
          - generic [ref=e190]:
            - link "Accueil de l’administration" [ref=e192] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e197]:
              - generic [ref=e198]:
                - heading "Comptes et administrateurs" [level=1] [ref=e199]
                - paragraph [ref=e200]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e201]:
                - button "Actualiser" [ref=e202] [cursor=pointer]
                - button "Créer un compte" [ref=e210] [cursor=pointer]
          - generic [ref=e216]:
            - searchbox "Rechercher un compte" [ref=e218]
            - group "Filtrer par rôle" [ref=e219]:
              - button "Tous" [pressed] [ref=e220] [cursor=pointer]:
                - generic [aria-hidden] [ref=e221]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e222] [cursor=pointer]
              - button "Administrateur" [ref=e223] [cursor=pointer]
              - button "Partenaire" [ref=e224] [cursor=pointer]
              - button "Contrôleur" [ref=e225] [cursor=pointer]
              - button "Client" [ref=e226] [cursor=pointer]
          - list "Comptes" [ref=e227]:
            - listitem [ref=e228]:
              - generic [ref=e229]:
                - generic [ref=e230]:
                  - paragraph [ref=e231]: Ousmane Faye
                  - generic [ref=e232]: Administrateur
                  - generic [ref=e234]: Actif
                - generic [ref=e236]:
                  - generic [ref=e237]:
                    - generic [ref=e240]: "Téléphone :"
                    - generic [ref=e241]: +221 77 000 00 41
                  - generic [ref=e242]:
                    - generic [ref=e246]: "Email :"
                    - generic [ref=e247]: ousmane.faye@exemple.sn
              - generic [ref=e248]:
                - button "Permissions" [ref=e249] [cursor=pointer]
                - button "Changer le rôle" [ref=e256] [cursor=pointer]
                - button "Changer le numéro" [ref=e271] [cursor=pointer]
                - button "Suspendre" [ref=e273] [cursor=pointer]
                - button "Supprimer" [ref=e275] [cursor=pointer]
            - listitem [ref=e281]:
              - generic [ref=e282]:
                - generic [ref=e283]:
                  - paragraph [ref=e284]: Khadija Sarr
                  - generic [ref=e285]: Contrôleur
                  - generic [ref=e287]: Suspendu
                  - generic [ref=e289]: Activation en attente
                - generic [ref=e291]:
                  - generic [ref=e292]:
                    - generic [ref=e295]: "Téléphone :"
                    - generic [ref=e296]: +221 76 000 00 42
                  - generic [ref=e297]:
                    - generic [ref=e301]: "Email :"
                    - generic [ref=e302]: Non renseigné
              - generic [ref=e303]:
                - button "Changer le rôle" [ref=e304] [cursor=pointer]
                - button "Renvoyer le lien" [ref=e319] [cursor=pointer]
                - button "Réactiver" [ref=e321] [cursor=pointer]
                - button "Supprimer" [ref=e323] [cursor=pointer]
            - listitem [ref=e329]:
              - generic [ref=e330]:
                - generic [ref=e331]:
                  - paragraph [ref=e332]: Mamadou Kébé
                  - generic [ref=e333]: Client
                  - generic [ref=e335]: Actif
                  - generic [ref=e337]: Ambassadeur
                - generic [ref=e339]:
                  - generic [ref=e340]:
                    - generic [ref=e343]: "Téléphone :"
                    - generic [ref=e344]: +221 78 000 00 43
                  - generic [ref=e345]:
                    - generic [ref=e349]: "Email :"
                    - generic [ref=e350]: mamadou.kebe@exemple.sn
              - generic [ref=e351]:
                - button "Changer le rôle" [ref=e352] [cursor=pointer]
                - button "Suspendre" [ref=e367] [cursor=pointer]
                - button "Supprimer" [ref=e369] [cursor=pointer]
  - alert [ref=e375]
  - dialog [ref=e378]:
    - generic [ref=e379]:
      - generic [ref=e394]:
        - heading "Changer le rôle de Ousmane Faye ?" [level=2] [ref=e395]
        - paragraph [ref=e396]: "Rôle actuel : Administrateur."
      - button "Fermer" [ref=e397] [cursor=pointer]
    - generic [ref=e404]:
      - group "Nouveau rôle" [ref=e405]:
        - generic [ref=e407] [cursor=pointer]:
          - radio "Client Achète des billets, sans accès professionnel." [ref=e408]
          - generic [ref=e409]:
            - generic [ref=e410]: Client
            - generic [ref=e412]: Achète des billets, sans accès professionnel.
        - generic [ref=e413]:
          - 'radio "Contrôleur Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur." [disabled] [ref=e414]'
          - generic [ref=e415]:
            - generic [ref=e416]: Contrôleur
            - generic [ref=e418]: "Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur."
        - generic [ref=e419]:
          - radio "Administrateur Rôle actuel Agit selon les droits que vous lui donnez." [disabled] [ref=e420]
          - generic [ref=e421]:
            - generic [ref=e422]:
              - generic [ref=e423]: Administrateur
              - generic [ref=e424]: Rôle actuel
            - generic [ref=e425]: Agit selon les droits que vous lui donnez.
        - generic [ref=e426] [cursor=pointer]:
          - radio "Super-administrateur Tous les droits, dont les réglages et la création d’administrateurs." [checked] [active] [ref=e427]
          - generic [ref=e428]:
            - generic [ref=e429]: Super-administrateur
            - generic [ref=e431]: Tous les droits, dont les réglages et la création d’administrateurs.
      - paragraph [ref=e432]:
        - generic [ref=e435]: Il aura tous les droits, dont les réglages et les rôles. Chaque super-administrateur reçoit un SMS d’alerte.
      - generic [ref=e436]:
        - generic [ref=e438]:
          - text: Motif (obligatoire)*
          - generic [ref=e439]: (obligatoire)
        - textbox "Motif (obligatoire) (obligatoire)" [ref=e440]
        - paragraph [ref=e441]: 3 caractères au moins. Il reste dans le journal.
      - paragraph [ref=e442]: Votre mot de passe et le code administrateur reçu par SMS vous seront demandés.
    - generic [ref=e443]:
      - button "Garder le rôle actuel" [ref=e444] [cursor=pointer]
      - button "Passer en super-administrateur" [disabled] [ref=e446]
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
      |                                                                   ^ Error: contrôles bloquants de admin-changer-role__ordinateur__sombre.png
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