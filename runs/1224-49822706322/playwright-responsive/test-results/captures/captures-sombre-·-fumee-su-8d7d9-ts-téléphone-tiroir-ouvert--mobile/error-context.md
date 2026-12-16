# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-menu-droits-limites — Administration — menu d’un ADMIN qui ne gère que les événements (téléphone, tiroir ouvert)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-menu-droits-limites__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - dialog "Menu" [ref=e2]:
    - button [aria-hidden] [ref=e3]
    - generic [ref=e4]:
      - generic [ref=e5]:
        - button "Fermer le menu" [ref=e6] [cursor=pointer]
        - generic [ref=e10]: Event Village
      - navigation "Navigation principale" [ref=e11]:
        - paragraph [ref=e12]: Administration
        - link "Tableau de bord" [ref=e16] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=e23]:
          - paragraph [ref=e24]: Gestion
          - generic [ref=e25]:
            - link "Événements" [ref=e26] [cursor=pointer]:
              - /url: /admin/events
            - link "Catalogues et services" [ref=e30] [cursor=pointer]:
              - /url: /admin/services
            - link "Signalements" [ref=e36] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=e40]:
          - paragraph [ref=e41]: Système
          - link "Mes permissions" [ref=e43] [cursor=pointer]:
            - /url: /admin/mes-droits
        - link "Retour au site" [ref=e49] [cursor=pointer]:
          - /url: /
      - generic [ref=e54]:
        - link "Awa Ndiaye Administrateur" [ref=e55] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e56]: AN
          - generic [ref=e57]:
            - generic [ref=e58]: Awa Ndiaye
            - generic [ref=e59]: Administrateur
        - 'button "Mode d''affichage : passer en mode clair" [ref=e60] [cursor=pointer]':
          - generic [ref=e61]: "Mode d'affichage :"
          - generic [ref=e62]: passer en mode clair
        - button "Se déconnecter" [ref=e68] [cursor=pointer]
  - generic [aria-hidden] [ref=e73]:
    - generic [ref=e74]:
      - banner [ref=e75]:
        - generic [ref=e76]:
          - generic [ref=e77]:
            - button [expanded] [ref=e78] [cursor=pointer]
            - link [ref=e86] [cursor=pointer]:
              - /url: /
          - generic [ref=e89]:
            - button [ref=e90] [cursor=pointer]
            - button [ref=e95] [cursor=pointer]:
              - generic [ref=e96]: "Mode d'affichage :"
              - generic [ref=e97]: passer en mode clair
            - button [ref=e104] [cursor=pointer]:
              - generic [aria-hidden] [ref=e108]: "65"
            - link [ref=e109] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e110]: AN
              - generic [ref=e111]: Mon profil (Awa Ndiaye)
      - main [ref=e112]:
        - generic [ref=e114]:
          - generic [ref=e116]:
            - generic [ref=e117]:
              - heading [level=1] [ref=e118]: Tableau de bord
              - paragraph [ref=e119]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=e120]:
              - status [ref=e121]: Mise à jour en cours
              - button [ref=e123] [cursor=pointer]:
                - generic [ref=e130]: Actualiser
          - region [ref=e131]:
            - heading [level=2] [ref=e132]: À faire maintenant
            - list [ref=e133]:
              - listitem [ref=e134]:
                - paragraph [ref=e141]: 3 événements à valider
                - paragraph [ref=e142]: Le plus ancien attend depuis 32 jours.
                - link [ref=e143] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
                  - generic [ref=e144]: Examiner les événements
            - paragraph [ref=e148]:
              - text: Vous ne voyez que ce que vos permissions vous permettent de traiter.
              - link [ref=e149] [cursor=pointer]:
                - /url: /admin/mes-droits
                - text: Voir mes permissions
          - region [ref=e150]:
            - generic [ref=e151]:
              - heading [level=2] [ref=e152]: Indicateurs
              - group [ref=e153]:
                - button [ref=e154] [cursor=pointer]:
                  - generic [ref=e155]: 7 jours
                - button [ref=e156] [cursor=pointer]:
                  - generic [ref=e157]: 30 jours
                - button [pressed] [ref=e158] [cursor=pointer]:
                  - generic [ref=e159]: Ce mois-ci
            - paragraph [ref=e160]: "Action non autorisée : votre compte n’a pas la permission « Consulter les statistiques »."
          - region [ref=e161]:
            - heading [level=2] [ref=e162]: Raccourcis
            - generic [ref=e163]:
              - link [ref=e164] [cursor=pointer]:
                - /url: /admin/referral
                - generic [ref=e169]: Parrainage et ambassadeurs
              - link [ref=e170] [cursor=pointer]:
                - /url: /admin/services
                - generic [ref=e176]: Catalogues et services
    - navigation:
      - generic [ref=e177]:
        - link [ref=e178] [cursor=pointer]:
          - /url: /admin/dashboard
          - generic [ref=e184]: Accueil
        - link [ref=e185] [cursor=pointer]:
          - /url: /admin/events
          - generic [ref=e188]: Validation
  - alert [ref=e189]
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
      |                                                                   ^ Error: contrôles bloquants de admin-menu-droits-limites__mobile__sombre.png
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