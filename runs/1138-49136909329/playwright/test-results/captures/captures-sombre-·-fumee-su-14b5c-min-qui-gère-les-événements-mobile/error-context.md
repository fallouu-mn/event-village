# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-ecart-a-valider — Administration — Pilotage, Caisse : « Valider l’écart » pour un admin qui gère les événements
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-ecart-a-valider__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 65 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
            - link "Mes événements" [ref=e37] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e42]:
              - generic [ref=e43]:
                - generic [ref=e44]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e45]': Publié
                  - status [ref=e48]: Mis à jour à 17:09
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e50]
                - paragraph [ref=e51]:
                  - generic [ref=e52]:
                    - generic [ref=e53]: dim. 13 déc. 2026 à 17:45
                    - generic [ref=e56]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e61]:
                - button "Suspendre" [ref=e62] [cursor=pointer]
                - button "Terminer" [ref=e68] [cursor=pointer]
                - button "Annuler l’événement" [ref=e74] [cursor=pointer]
          - generic [ref=e80]:
            - tablist "Rubriques du pilotage" [ref=e83]:
              - tab "Aperçu" [ref=e84] [cursor=pointer]
              - tab "Infos" [ref=e86] [cursor=pointer]
              - tab "Ventes" [ref=e88] [cursor=pointer]
              - tab "Invitations" [ref=e90] [cursor=pointer]
              - tab "Entrées" [ref=e92] [cursor=pointer]
              - tab "Équipe" [ref=e94] [cursor=pointer]
              - tab "Caisse" [active] [selected] [ref=e96] [cursor=pointer]
              - tab "Clôture" [ref=e98] [cursor=pointer]
            - tabpanel "Caisse" [ref=e100]:
              - generic [ref=e101]:
                - generic [ref=e102]:
                  - generic [ref=e103]:
                    - paragraph [ref=e105]: Espèces encaissées
                    - paragraph [ref=e110]:
                      - generic [ref=e111]: 147 500 F CFA
                    - paragraph [ref=e112]: Ventes au guichet, toutes caisses
                  - generic [ref=e113]:
                    - paragraph [ref=e115]: Caisses ouvertes
                    - paragraph [ref=e120]: "0"
                    - paragraph [ref=e121]: Contrôleurs en service
                  - generic [ref=e122]:
                    - paragraph [ref=e124]: Caisses clôturées
                    - paragraph [ref=e131]: "1"
                    - paragraph [ref=e132]: Caisses fermées
                  - generic [ref=e133]:
                    - paragraph [ref=e135]: Écart cumulé
                    - paragraph [ref=e141]:
                      - generic [ref=e142]: Il manque 2 500 F CFA
                    - paragraph [ref=e143]: Espèces comptées comparées aux espèces attendues, caisses clôturées
                - region [ref=e144]:
                  - generic [ref=e146]:
                    - heading "Code PIN régisseur" [level=2] [ref=e147]
                    - paragraph [ref=e148]: Code de 6 chiffres, exigé à l’ouverture de chaque caisse. Il n’est affiché qu’une fois, à sa génération. Un écart de clôture se valide ici, depuis votre compte, et non plus par le code PIN.
                  - generic [ref=e149]:
                    - paragraph [ref=e150]:
                      - generic [ref=e154]:
                        - text: Un code est en place depuis le
                        - time [ref=e155]: lun. 16 nov. 2026 à 17:30
                        - text: .
                    - button "Régénérer le code PIN" [ref=e156] [cursor=pointer]
                - region [ref=e162]:
                  - heading "Espèces par contrôleur" [level=2] [ref=e165]
                  - generic [ref=e167]:
                    - term [ref=e168]: Moussa Ndiaye · 1 caisse
                    - definition [ref=e169]: 147 500 F CFA
                - region [ref=e170]:
                  - generic [ref=e172]:
                    - heading "Sessions de caisse" [level=2] [ref=e173]
                    - paragraph [ref=e174]: Le récapitulatif détaillé de chaque caisse figure dans l’onglet Clôture.
                  - list "Sessions de caisse de l’événement" [ref=e176]:
                    - listitem [ref=e177]:
                      - generic [ref=e178]: Moussa Ndiaye
                      - generic [ref=e179]:
                        - term [ref=e180]: État
                        - definition [ref=e181]: Clôturée
                        - term [ref=e182]: Ouverte le
                        - definition [ref=e183]:
                          - time [ref=e184]: lun. 16 nov. 2026 à 18:00
                        - term [ref=e185]: Fonds de caisse
                        - definition [ref=e186]: 20 000 F CFA
                        - term [ref=e187]: Encaissé
                        - definition [ref=e188]: 147 500 F CFA
                        - term [ref=e189]: Déclaré
                        - definition [ref=e190]: 165 000 F CFA
                        - term [ref=e191]: Écart
                        - definition [ref=e192]:
                          - generic [ref=e193]:
                            - text: Il manque 2 500 F CFA
                            - generic [ref=e194]: Monnaie rendue en trop à la porte Nord
                        - term [ref=e195]: Action
                        - definition
                - region [ref=e196]:
                  - generic [ref=e198]:
                    - heading "Écarts à valider" [level=2] [ref=e199]
                    - paragraph [ref=e200]: Une caisse fermée avec un écart attend votre validation. Vérifiez la justification du contrôleur avant de valider.
                  - list [ref=e201]:
                    - listitem [ref=e202]:
                      - generic [ref=e203]:
                        - paragraph [ref=e204]: Moussa Ndiaye · Il manque 2 500 F CFA
                        - paragraph [ref=e205]: « Monnaie rendue en trop à la porte Nord »
                        - paragraph [ref=e206]:
                          - text: Fermée le
                          - time [ref=e207]: lun. 16 nov. 2026 à 23:40
                      - button "Valider l’écart de la caisse de Moussa Ndiaye" [ref=e208] [cursor=pointer]:
                        - generic [ref=e213]: Valider l’écart
    - navigation "Navigation rapide":
      - generic [ref=e214]:
        - link "Accueil" [ref=e216] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e222] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e228] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (65 nouvelles notifications)" [ref=e233] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e238]: "65"
          - generic [ref=e239]:
            - text: Notifications
            - generic [ref=e240]: (65 nouvelles notifications)
        - link "Portefeuille" [ref=e241] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e247]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de admin-ecart-a-valider__mobile__sombre.png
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