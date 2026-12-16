# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-caisse — Pilotage — Caisse
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-caisse__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes événements" [ref=e46] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
                  - status [ref=e57]: Mis à jour à 15:13
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=e65]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e70]:
                - link "Mettre en avant" [ref=e71] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [active] [selected] [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Caisse" [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - paragraph [ref=e114]: Espèces encaissées
                    - paragraph [ref=e119]:
                      - generic [ref=e120]: 120 000 F CFA
                    - paragraph [ref=e121]: Ventes au guichet, toutes caisses
                  - generic [ref=e122]:
                    - paragraph [ref=e124]: Caisses ouvertes
                    - paragraph [ref=e129]: "1"
                    - paragraph [ref=e130]: Contrôleurs en service
                  - generic [ref=e131]:
                    - paragraph [ref=e133]: Caisses clôturées
                    - paragraph [ref=e140]: "2"
                    - paragraph [ref=e141]: Caisses fermées
                  - generic [ref=e142]:
                    - paragraph [ref=e144]: Écart cumulé
                    - paragraph [ref=e150]:
                      - generic [ref=e151]: Il manque 2 000 F CFA
                    - paragraph [ref=e152]: Espèces comptées comparées aux espèces attendues, caisses clôturées
                - region [ref=e153]:
                  - generic [ref=e155]:
                    - heading "Code PIN régisseur" [level=2] [ref=e156]
                    - paragraph [ref=e157]: Code de 6 chiffres, exigé à l’ouverture de chaque caisse. Il n’est affiché qu’une fois, à sa génération. Un écart de clôture se valide ici, depuis votre compte, et non plus par le code PIN.
                  - generic [ref=e158]:
                    - paragraph [ref=e159]:
                      - generic [ref=e163]:
                        - text: Un code est en place depuis le
                        - time [ref=e164]: mer. 16 déc. 2026 à 14:44
                        - text: .
                    - button "Régénérer le code PIN" [ref=e165] [cursor=pointer]
                - region [ref=e171]:
                  - heading "Espèces par contrôleur" [level=2] [ref=e174]
                  - generic [ref=e175]:
                    - generic [ref=e176]:
                      - term [ref=e177]: Ibrahima Gueye · 1 caisse, dont une ouverte
                      - definition [ref=e178]: 55 000 F CFA
                    - generic [ref=e179]:
                      - term [ref=e180]: Seynabou Ba · 1 caisse
                      - definition [ref=e181]: 50 000 F CFA
                    - generic [ref=e182]:
                      - term [ref=e183]: Lamine Cissé · 1 caisse
                      - definition [ref=e184]: 15 000 F CFA
                - region [ref=e185]:
                  - generic [ref=e187]:
                    - heading "Sessions de caisse" [level=2] [ref=e188]
                    - paragraph [ref=e189]: Le récapitulatif détaillé de chaque caisse figure dans l’onglet Clôture.
                  - list "Sessions de caisse de l’événement" [ref=e191]:
                    - listitem [ref=e192]:
                      - generic [ref=e193]: Ibrahima Gueye
                      - generic [ref=e194]:
                        - term [ref=e195]: État
                        - definition [ref=e196]: Ouverte
                        - term [ref=e197]: Ouverte le
                        - definition [ref=e198]:
                          - time [ref=e199]: mer. 16 déc. 2026 à 14:44
                        - term [ref=e200]: Fonds de caisse
                        - definition [ref=e201]: 10 000 F CFA
                        - term [ref=e202]: Encaissé
                        - definition [ref=e203]: 55 000 F CFA
                        - term [ref=e204]: Déclaré
                        - definition [ref=e205]: Pas encore
                        - term [ref=e206]: Écart
                        - definition [ref=e207]: Caisse ouverte
                        - term [ref=e208]: Action
                        - definition [ref=e209]:
                          - button "Fermer cette caisse (Ibrahima Gueye)" [ref=e210] [cursor=pointer]:
                            - generic [ref=e215]: Fermer cette caisse
                    - listitem [ref=e216]:
                      - generic [ref=e217]: Seynabou Ba
                      - generic [ref=e218]:
                        - term [ref=e219]: État
                        - definition [ref=e220]: Clôturée
                        - term [ref=e221]: Ouverte le
                        - definition [ref=e222]:
                          - time [ref=e223]: mer. 16 déc. 2026 à 14:44
                        - term [ref=e224]: Fonds de caisse
                        - definition [ref=e225]: 5 000 F CFA
                        - term [ref=e226]: Encaissé
                        - definition [ref=e227]: 50 000 F CFA
                        - term [ref=e228]: Déclaré
                        - definition [ref=e229]: 48 000 F CFA
                        - term [ref=e230]: Écart
                        - definition [ref=e231]:
                          - generic [ref=e232]:
                            - text: Il manque 2 000 F CFA
                            - generic [ref=e233]: Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service.
                        - term [ref=e234]: Action
                        - definition
                    - listitem [ref=e235]:
                      - generic [ref=e236]: Lamine Cissé
                      - generic [ref=e237]:
                        - term [ref=e238]: État
                        - definition [ref=e239]: Clôturée
                        - term [ref=e240]: Ouverte le
                        - definition [ref=e241]:
                          - time [ref=e242]: mer. 16 déc. 2026 à 14:44
                        - term [ref=e243]: Fonds de caisse
                        - definition [ref=e244]: 5 000 F CFA
                        - term [ref=e245]: Encaissé
                        - definition [ref=e246]: 15 000 F CFA
                        - term [ref=e247]: Déclaré
                        - definition [ref=e248]: 15 000 F CFA
                        - term [ref=e249]: Écart
                        - definition [ref=e250]: Aucun écart
                        - term [ref=e251]: Action
                        - definition
                - region [ref=e252]:
                  - generic [ref=e254]:
                    - heading "Écarts à valider" [level=2] [ref=e255]
                    - paragraph [ref=e256]: Une caisse fermée avec un écart attend votre validation. Vérifiez la justification du contrôleur avant de valider.
                  - list [ref=e257]:
                    - listitem [ref=e258]:
                      - generic [ref=e259]:
                        - paragraph [ref=e260]: Seynabou Ba · Il manque 2 000 F CFA
                        - paragraph [ref=e261]: « Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service. »
                        - paragraph [ref=e262]:
                          - text: Fermée le
                          - time [ref=e263]: mer. 16 déc. 2026 à 14:44
                      - button "Valider l’écart de la caisse de Seynabou Ba" [ref=e264] [cursor=pointer]:
                        - generic [ref=e269]: Valider l’écart
    - navigation "Navigation rapide":
      - generic [ref=e270]:
        - link "Accueil" [ref=e271] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e278] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e282] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e290] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e294] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e299]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-caisse__mobile__sombre.png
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