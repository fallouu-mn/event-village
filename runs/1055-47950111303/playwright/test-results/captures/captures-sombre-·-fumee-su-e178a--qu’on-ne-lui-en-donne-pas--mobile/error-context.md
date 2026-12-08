# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-creation-administrateur — Administration — créer un compte : rôle « Administrateur » (aucun droit tant qu’on ne lui en donne pas)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-creation-administrateur__mobile__sombre.png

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
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 65 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "65"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Elhadji SuperAdmin)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: ES
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Accueil de l’administration" [ref=e37] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e42]:
              - generic [ref=e43]:
                - heading "Comptes et administrateurs" [level=1] [ref=e44]
                - paragraph [ref=e45]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e46]:
                - button "Actualiser" [ref=e47] [cursor=pointer]
                - button "Créer un compte" [ref=e55] [cursor=pointer]
          - generic [ref=e61]:
            - searchbox "Rechercher un compte" [ref=e63]
            - group "Filtrer par rôle" [ref=e64]:
              - button "Tous" [pressed] [ref=e65] [cursor=pointer]:
                - generic [aria-hidden] [ref=e66]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e67] [cursor=pointer]
              - button "Administrateur" [ref=e68] [cursor=pointer]
              - button "Partenaire" [ref=e69] [cursor=pointer]
              - button "Contrôleur" [ref=e70] [cursor=pointer]
              - button "Client" [ref=e71] [cursor=pointer]
          - generic [ref=e72]:
            - heading "Aucun compte" [level=3] [ref=e79]
            - paragraph [ref=e80]: Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi.
    - navigation "Navigation rapide":
      - generic [ref=e81]:
        - link "Accueil" [ref=e83] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e91] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e96] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e104] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e109] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e114]
  - dialog [ref=e117]:
    - generic [ref=e118]:
      - generic [ref=e124]:
        - heading "Créer un compte" [level=2] [ref=e125]
        - paragraph [ref=e126]: Le compte est actif tout de suite ; le titulaire choisit lui-même son mot de passe.
      - button "Fermer" [ref=e127] [cursor=pointer]
    - generic [ref=e133]:
      - generic [ref=e134]:
        - generic [ref=e135]:
          - generic [ref=e137]:
            - text: Prénom*
            - generic [ref=e138]: (obligatoire)
          - textbox "Prénom (obligatoire)" [ref=e139]:
            - /placeholder: "Ex : Moussa"
        - generic [ref=e140]:
          - generic [ref=e142]:
            - text: Nom*
            - generic [ref=e143]: (obligatoire)
          - textbox "Nom (obligatoire)" [ref=e144]:
            - /placeholder: "Ex : Diop"
      - generic [ref=e145]:
        - generic [ref=e147]:
          - text: Numéro de téléphone (Sénégal)*
          - generic [ref=e148]: (obligatoire)
        - textbox "Numéro de téléphone (Sénégal) (obligatoire)" [ref=e149]:
          - /placeholder: 77 123 45 67
      - generic [ref=e150]:
        - generic [ref=e151]: Email (facultatif)
        - textbox "Email (facultatif)" [ref=e153]:
          - /placeholder: contact@domaine.sn
      - generic [ref=e154]:
        - paragraph [ref=e155]: Mot de passe choisi par le titulaire
        - paragraph [ref=e156]: Le titulaire reçoit par SMS un lien d’activation valable 24 heures pour choisir son mot de passe.
      - group "Rôle" [ref=e157]:
        - generic [ref=e159]:
          - button "Contrôleur Scanne les billets des événements où un partenaire l’affecte." [ref=e160] [cursor=pointer]:
            - generic [ref=e167]:
              - generic [ref=e168]: Contrôleur
              - generic [ref=e169]: Scanne les billets des événements où un partenaire l’affecte.
          - button "Administrateur Agit selon les droits que vous lui donnez." [active] [pressed] [ref=e170] [cursor=pointer]:
            - generic [ref=e175]:
              - generic [ref=e176]: Administrateur
              - generic [ref=e177]: Agit selon les droits que vous lui donnez.
          - button "Client Achète des billets, sans accès professionnel." [ref=e178] [cursor=pointer]:
            - generic [ref=e182]:
              - generic [ref=e183]: Client
              - generic [ref=e184]: Achète des billets, sans accès professionnel.
      - paragraph [ref=e185]: "Pour nommer un super-administrateur : créez un administrateur, puis « Changer le rôle » sur sa ligne."
      - paragraph [ref=e186]:
        - generic [ref=e189]: "Un administrateur n’a aucun droit tant que vous ne lui en donnez pas : vous les choisissez juste après la création."
      - generic [ref=e190]:
        - button "Annuler" [ref=e191] [cursor=pointer]
        - button "Créer le compte Administrateur" [ref=e193] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-creation-administrateur__mobile__sombre.png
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