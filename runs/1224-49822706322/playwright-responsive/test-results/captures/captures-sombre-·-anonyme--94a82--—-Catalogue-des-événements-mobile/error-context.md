# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> catalogue — Catalogue des événements
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de catalogue__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications" [ref=e34] [cursor=pointer]
            - link "Se connecter" [ref=e38] [cursor=pointer]:
              - /url: /login
      - main [ref=e43]:
        - generic [ref=e45]:
          - heading "Explorer les événements" [level=1] [ref=e46]
          - region "Recherche et filtres" [ref=e47]:
            - generic [ref=e48]:
              - generic [ref=e50]:
                - generic [ref=e51]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=e53]
              - button "Filtres" [ref=e54] [cursor=pointer]
            - generic [ref=e58]:
              - group "Date et prix" [ref=e59]:
                - button "Quand ?" [ref=e60] [cursor=pointer]
              - group "Catégorie" [ref=e63]:
                - button "Toutes" [pressed] [ref=e64] [cursor=pointer]
                - button "Concerts & Musique" [ref=e67] [cursor=pointer]
                - button "Festivals" [ref=e68] [cursor=pointer]
                - button "Gastronomie & Tables" [ref=e69] [cursor=pointer]
                - button "Salles & Réceptions" [ref=e70] [cursor=pointer]
              - link "Prestataires" [ref=e71] [cursor=pointer]:
                - /url: /explore/prestataires
          - region "Liste des événements" [ref=e77]:
            - heading "12 sur 27 événements" [level=2] [ref=e79]
            - list [ref=e80]:
              - listitem [ref=e81]:
                - article [ref=e82]:
                  - generic [ref=e83]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours ea6ef567" [ref=e84] [cursor=pointer]'
                  - generic [ref=e87]:
                    - paragraph [ref=e88]: Concerts & Musique
                    - heading [level=3] [ref=e89]:
                      - link "Soirée en cours ea6ef567" [ref=e90] [cursor=pointer]:
                        - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                    - paragraph [ref=e91]:
                      - generic [ref=e94]: Aujourd’hui · 14:28
                    - paragraph [ref=e95]: Dakar
                    - paragraph [ref=e96]:
                      - generic [ref=e97]:
                        - generic [ref=e98]: Dès
                        - generic [ref=e99]: 5 000 F CFA
              - listitem [ref=e100]:
                - article [ref=e101]:
                  - generic [ref=e102]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours b8751ee6" [ref=e103] [cursor=pointer]'
                  - generic [ref=e106]:
                    - paragraph [ref=e107]: Concerts & Musique
                    - heading [level=3] [ref=e108]:
                      - link "Soirée en cours b8751ee6" [ref=e109] [cursor=pointer]:
                        - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                    - paragraph [ref=e110]:
                      - generic [ref=e113]: Aujourd’hui · 14:28
                    - paragraph [ref=e114]: Dakar
                    - paragraph [ref=e115]:
                      - generic [ref=e116]:
                        - generic [ref=e117]: Dès
                        - generic [ref=e118]: 5 000 F CFA
              - listitem [ref=e119]:
                - article [ref=e120]:
                  - generic [ref=e121]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 7093cd43" [ref=e122] [cursor=pointer]'
                  - generic [ref=e125]:
                    - paragraph [ref=e126]: Concerts & Musique
                    - heading [level=3] [ref=e127]:
                      - link "Soirée en cours 7093cd43" [ref=e128] [cursor=pointer]:
                        - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                    - paragraph [ref=e129]:
                      - generic [ref=e132]: Aujourd’hui · 14:28
                    - paragraph [ref=e133]: Dakar
                    - paragraph [ref=e134]:
                      - generic [ref=e135]:
                        - generic [ref=e136]: Dès
                        - generic [ref=e137]: 5 000 F CFA
              - listitem [ref=e138]:
                - article [ref=e139]:
                  - generic [ref=e140]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e141] [cursor=pointer]'
                  - generic [ref=e144]:
                    - paragraph [ref=e145]: Concerts & Musique
                    - heading [level=3] [ref=e146]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e147] [cursor=pointer]:
                        - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                    - paragraph [ref=e148]:
                      - generic [ref=e151]: Aujourd’hui · 15:30
                    - paragraph [ref=e152]: Commence dans 21 min
                    - paragraph [ref=e153]: Dakar
                    - paragraph [ref=e154]:
                      - generic [ref=e155]:
                        - generic [ref=e156]: Dès
                        - generic [ref=e157]: 5 000 F CFA
              - listitem [ref=e158]:
                - article [ref=e159]:
                  - generic [ref=e160]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit des tables 2bd082" [ref=e161] [cursor=pointer]'
                  - generic [ref=e164]:
                    - paragraph [ref=e165]: Concerts & Musique
                    - heading [level=3] [ref=e166]:
                      - link "Nuit des tables 2bd082" [ref=e167] [cursor=pointer]:
                        - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                    - paragraph [ref=e168]:
                      - generic [ref=e171]: Aujourd’hui · 15:51
                    - paragraph [ref=e172]: Commence dans 42 min
                    - paragraph [ref=e173]: Dakar
                    - paragraph [ref=e174]:
                      - generic [ref=e175]:
                        - generic [ref=e176]: Dès
                        - generic [ref=e177]: 5 000 F CFA
              - listitem [ref=e178]:
                - article [ref=e179]:
                  - generic [ref=e180]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e181] [cursor=pointer]'
                  - generic [ref=e184]:
                    - paragraph [ref=e185]: Concerts & Musique
                    - heading [level=3] [ref=e186]:
                      - link "Concert des Lumières de Gorée" [ref=e187] [cursor=pointer]:
                        - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                    - paragraph [ref=e188]:
                      - generic [ref=e191]: Demain · 10:45
                    - paragraph [ref=e192]: Commence dans 19 h 36 min
                    - paragraph [ref=e193]: Gorée
                    - paragraph [ref=e194]:
                      - generic [ref=e195]:
                        - generic [ref=e196]: Dès
                        - generic [ref=e197]: 6 000 F CFA
              - listitem [ref=e198]:
                - article [ref=e199]:
                  - generic [ref=e200]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre A 7c6d57" [ref=e201] [cursor=pointer]'
                  - generic [ref=e204]:
                    - paragraph [ref=e205]: Concerts & Musique
                    - heading [level=3] [ref=e206]:
                      - link "Combat de la barre A 7c6d57" [ref=e207] [cursor=pointer]:
                        - /url: /events/866439d6-7baf-4ffe-a57c-e428347fd01f
                    - paragraph [ref=e208]:
                      - generic [ref=e211]: Demain · 16:48
                    - paragraph [ref=e212]: Commence dans 1 j 1 h
                    - paragraph [ref=e213]: Dakar
                    - paragraph [ref=e214]:
                      - generic [ref=e215]:
                        - generic [ref=e216]: Dès
                        - generic [ref=e217]: 15 000 F CFA
              - listitem [ref=e218]:
                - article [ref=e219]:
                  - generic [ref=e220]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre B 7c6d57" [ref=e221] [cursor=pointer]'
                  - generic [ref=e224]:
                    - paragraph [ref=e225]: Concerts & Musique
                    - heading [level=3] [ref=e226]:
                      - link "Combat de la barre B 7c6d57" [ref=e227] [cursor=pointer]:
                        - /url: /events/9c2b234c-be54-4784-8a32-0b6e77807cc1
                    - paragraph [ref=e228]:
                      - generic [ref=e231]: Demain · 16:48
                    - paragraph [ref=e232]: Commence dans 1 j 1 h
                    - paragraph [ref=e233]: Dakar
                    - paragraph [ref=e234]:
                      - generic [ref=e235]:
                        - generic [ref=e236]: Dès
                        - generic [ref=e237]: 15 000 F CFA
              - listitem [ref=e238]:
                - article [ref=e239]:
                  - generic [ref=e240]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre C 7c6d57" [ref=e241] [cursor=pointer]'
                  - generic [ref=e244]:
                    - paragraph [ref=e245]: Concerts & Musique
                    - heading [level=3] [ref=e246]:
                      - link "Combat de la barre C 7c6d57" [ref=e247] [cursor=pointer]:
                        - /url: /events/a6c1eea9-4ed7-4122-823b-91e0d03a1dbb
                    - paragraph [ref=e248]:
                      - generic [ref=e251]: Demain · 16:48
                    - paragraph [ref=e252]: Commence dans 1 j 1 h
                    - paragraph [ref=e253]: Dakar
                    - paragraph [ref=e254]:
                      - generic [ref=e255]:
                        - generic [ref=e256]: Dès
                        - generic [ref=e257]: 15 000 F CFA
              - listitem [ref=e258]:
                - article [ref=e259]:
                  - generic [ref=e260]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée des tables 9fba17" [ref=e261] [cursor=pointer]'
                  - generic [ref=e264]:
                    - paragraph [ref=e265]: Concerts & Musique
                    - heading [level=3] [ref=e266]:
                      - link "Soirée des tables 9fba17" [ref=e267] [cursor=pointer]:
                        - /url: /events/418eb1b2-1738-417a-8082-d648637fb75d
                    - paragraph [ref=e268]:
                      - generic [ref=e271]: Demain · 16:51
                    - paragraph [ref=e272]: Commence dans 1 j 1 h
                    - paragraph [ref=e273]: Dakar
                    - paragraph [ref=e274]:
                      - generic [ref=e275]:
                        - generic [ref=e276]: Dès
                        - generic [ref=e277]: 5 000 F CFA
              - listitem [ref=e278]:
                - article [ref=e279]:
                  - generic [ref=e280]:
                    - generic: En cours
                    - 'button "Mettre en favori : Brunch des tables 9fba17" [ref=e281] [cursor=pointer]'
                  - generic [ref=e284]:
                    - paragraph [ref=e285]: Concerts & Musique
                    - heading [level=3] [ref=e286]:
                      - link "Brunch des tables 9fba17" [ref=e287] [cursor=pointer]:
                        - /url: /events/5e5fcbd8-502d-4c04-84b9-ee29a06ae1b5
                    - paragraph [ref=e288]:
                      - generic [ref=e291]: Demain · 16:51
                    - paragraph [ref=e292]: Commence dans 1 j 1 h
                    - paragraph [ref=e293]: Dakar
                    - paragraph [ref=e294]:
                      - generic [ref=e295]:
                        - generic [ref=e296]: Dès
                        - generic [ref=e297]: 3 000 F CFA
              - listitem [ref=e298]:
                - article [ref=e299]:
                  - generic [ref=e300]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e301] [cursor=pointer]'
                  - generic [ref=e304]:
                    - paragraph [ref=e305]: Concerts & Musique
                    - heading [level=3] [ref=e306]:
                      - link "Nuit du slam de Kaolack" [ref=e307] [cursor=pointer]:
                        - /url: /events/f11e23d4-36b7-4c91-b8c2-34a7f75751da
                    - paragraph [ref=e308]:
                      - generic [ref=e311]: Demain · 21:00
                    - paragraph [ref=e312]: Commence dans 1 j 5 h
                    - paragraph [ref=e313]: Kaolack
                    - generic [ref=e314]: Dernières places
                    - paragraph [ref=e317]:
                      - generic [ref=e318]:
                        - generic [ref=e319]: Dès
                        - generic [ref=e320]: 3 000 F CFA
            - link "Voir plus d’événements" [ref=e322] [cursor=pointer]:
              - /url: /explore?page=2
          - button "Carte" [ref=e324] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e327]:
        - link "Accueil" [ref=e328] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e333] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e338] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e342] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e346] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e352]:
    - heading "Pied de page" [level=2] [ref=e353]
    - navigation "Aide" [ref=e355]:
      - list [ref=e356]:
        - listitem [ref=e357]:
          - link "Aide" [ref=e358] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e360]:
          - link "Conditions" [ref=e361] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e362]:
          - link "Confidentialité" [ref=e363] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e364]:
          - link "Mentions légales" [ref=e365] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e366]:
      - generic [ref=e367]: © Event Village 2026
  - alert [ref=e368]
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
      |                                                                   ^ Error: contrôles bloquants de catalogue__mobile__sombre.png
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