# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> explorer-pastilles-collees — Explorer — rangée unique « Quand ? » et catégories
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de explorer-pastilles-collees__mobile__sombre.png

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
                - button "Toutes" [ref=e64] [cursor=pointer]
                - button "Concerts & Musique" [pressed] [ref=e65] [cursor=pointer]
                - button "Festivals" [ref=e68] [cursor=pointer]
                - button "Gastronomie & Tables" [ref=e69] [cursor=pointer]
                - button "Salles & Réceptions" [ref=e70] [cursor=pointer]
              - link "Prestataires" [ref=e71] [cursor=pointer]:
                - /url: /explore/prestataires
          - region "Liste des événements" [ref=e77]:
            - generic [ref=e78]:
              - heading "12 sur 21 événements" [level=2] [ref=e79]
              - button "Effacer les filtres" [ref=e80] [cursor=pointer]
            - list [ref=e86]:
              - listitem [ref=e87]:
                - article [ref=e88]:
                  - generic [ref=e89]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours ea6ef567" [ref=e90] [cursor=pointer]'
                  - generic [ref=e93]:
                    - paragraph [ref=e94]: Concerts & Musique
                    - heading [level=3] [ref=e95]:
                      - link "Soirée en cours ea6ef567" [ref=e96] [cursor=pointer]:
                        - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                    - paragraph [ref=e97]:
                      - generic [ref=e100]: Aujourd’hui · 14:28
                    - paragraph [ref=e101]: Dakar
                    - paragraph [ref=e102]:
                      - generic [ref=e103]:
                        - generic [ref=e104]: Dès
                        - generic [ref=e105]: 5 000 F CFA
              - listitem [ref=e106]:
                - article [ref=e107]:
                  - generic [ref=e108]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours b8751ee6" [ref=e109] [cursor=pointer]'
                  - generic [ref=e112]:
                    - paragraph [ref=e113]: Concerts & Musique
                    - heading [level=3] [ref=e114]:
                      - link "Soirée en cours b8751ee6" [ref=e115] [cursor=pointer]:
                        - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                    - paragraph [ref=e116]:
                      - generic [ref=e119]: Aujourd’hui · 14:28
                    - paragraph [ref=e120]: Dakar
                    - paragraph [ref=e121]:
                      - generic [ref=e122]:
                        - generic [ref=e123]: Dès
                        - generic [ref=e124]: 5 000 F CFA
              - listitem [ref=e125]:
                - article [ref=e126]:
                  - generic [ref=e127]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 7093cd43" [ref=e128] [cursor=pointer]'
                  - generic [ref=e131]:
                    - paragraph [ref=e132]: Concerts & Musique
                    - heading [level=3] [ref=e133]:
                      - link "Soirée en cours 7093cd43" [ref=e134] [cursor=pointer]:
                        - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                    - paragraph [ref=e135]:
                      - generic [ref=e138]: Aujourd’hui · 14:28
                    - paragraph [ref=e139]: Dakar
                    - paragraph [ref=e140]:
                      - generic [ref=e141]:
                        - generic [ref=e142]: Dès
                        - generic [ref=e143]: 5 000 F CFA
              - listitem [ref=e144]:
                - article [ref=e145]:
                  - generic [ref=e146]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e147] [cursor=pointer]'
                  - generic [ref=e150]:
                    - paragraph [ref=e151]: Concerts & Musique
                    - heading [level=3] [ref=e152]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e153] [cursor=pointer]:
                        - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                    - paragraph [ref=e154]:
                      - generic [ref=e157]: Aujourd’hui · 15:30
                    - paragraph [ref=e158]: Commence dans 21 min
                    - paragraph [ref=e159]: Dakar
                    - paragraph [ref=e160]:
                      - generic [ref=e161]:
                        - generic [ref=e162]: Dès
                        - generic [ref=e163]: 5 000 F CFA
              - listitem [ref=e164]:
                - article [ref=e165]:
                  - generic [ref=e166]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit des tables 2bd082" [ref=e167] [cursor=pointer]'
                  - generic [ref=e170]:
                    - paragraph [ref=e171]: Concerts & Musique
                    - heading [level=3] [ref=e172]:
                      - link "Nuit des tables 2bd082" [ref=e173] [cursor=pointer]:
                        - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                    - paragraph [ref=e174]:
                      - generic [ref=e177]: Aujourd’hui · 15:51
                    - paragraph [ref=e178]: Commence dans 42 min
                    - paragraph [ref=e179]: Dakar
                    - paragraph [ref=e180]:
                      - generic [ref=e181]:
                        - generic [ref=e182]: Dès
                        - generic [ref=e183]: 5 000 F CFA
              - listitem [ref=e184]:
                - article [ref=e185]:
                  - generic [ref=e186]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e187] [cursor=pointer]'
                  - generic [ref=e190]:
                    - paragraph [ref=e191]: Concerts & Musique
                    - heading [level=3] [ref=e192]:
                      - link "Concert des Lumières de Gorée" [ref=e193] [cursor=pointer]:
                        - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                    - paragraph [ref=e194]:
                      - generic [ref=e197]: Demain · 10:45
                    - paragraph [ref=e198]: Commence dans 19 h 36 min
                    - paragraph [ref=e199]: Gorée
                    - paragraph [ref=e200]:
                      - generic [ref=e201]:
                        - generic [ref=e202]: Dès
                        - generic [ref=e203]: 6 000 F CFA
              - listitem [ref=e204]:
                - article [ref=e205]:
                  - generic [ref=e206]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre A 7c6d57" [ref=e207] [cursor=pointer]'
                  - generic [ref=e210]:
                    - paragraph [ref=e211]: Concerts & Musique
                    - heading [level=3] [ref=e212]:
                      - link "Combat de la barre A 7c6d57" [ref=e213] [cursor=pointer]:
                        - /url: /events/866439d6-7baf-4ffe-a57c-e428347fd01f
                    - paragraph [ref=e214]:
                      - generic [ref=e217]: Demain · 16:48
                    - paragraph [ref=e218]: Commence dans 1 j 1 h
                    - paragraph [ref=e219]: Dakar
                    - paragraph [ref=e220]:
                      - generic [ref=e221]:
                        - generic [ref=e222]: Dès
                        - generic [ref=e223]: 15 000 F CFA
              - listitem [ref=e224]:
                - article [ref=e225]:
                  - generic [ref=e226]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre B 7c6d57" [ref=e227] [cursor=pointer]'
                  - generic [ref=e230]:
                    - paragraph [ref=e231]: Concerts & Musique
                    - heading [level=3] [ref=e232]:
                      - link "Combat de la barre B 7c6d57" [ref=e233] [cursor=pointer]:
                        - /url: /events/9c2b234c-be54-4784-8a32-0b6e77807cc1
                    - paragraph [ref=e234]:
                      - generic [ref=e237]: Demain · 16:48
                    - paragraph [ref=e238]: Commence dans 1 j 1 h
                    - paragraph [ref=e239]: Dakar
                    - paragraph [ref=e240]:
                      - generic [ref=e241]:
                        - generic [ref=e242]: Dès
                        - generic [ref=e243]: 15 000 F CFA
              - listitem [ref=e244]:
                - article [ref=e245]:
                  - generic [ref=e246]:
                    - generic: En cours
                    - 'button "Mettre en favori : Combat de la barre C 7c6d57" [ref=e247] [cursor=pointer]'
                  - generic [ref=e250]:
                    - paragraph [ref=e251]: Concerts & Musique
                    - heading [level=3] [ref=e252]:
                      - link "Combat de la barre C 7c6d57" [ref=e253] [cursor=pointer]:
                        - /url: /events/a6c1eea9-4ed7-4122-823b-91e0d03a1dbb
                    - paragraph [ref=e254]:
                      - generic [ref=e257]: Demain · 16:48
                    - paragraph [ref=e258]: Commence dans 1 j 1 h
                    - paragraph [ref=e259]: Dakar
                    - paragraph [ref=e260]:
                      - generic [ref=e261]:
                        - generic [ref=e262]: Dès
                        - generic [ref=e263]: 15 000 F CFA
              - listitem [ref=e264]:
                - article [ref=e265]:
                  - generic [ref=e266]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée des tables 9fba17" [ref=e267] [cursor=pointer]'
                  - generic [ref=e270]:
                    - paragraph [ref=e271]: Concerts & Musique
                    - heading [level=3] [ref=e272]:
                      - link "Soirée des tables 9fba17" [ref=e273] [cursor=pointer]:
                        - /url: /events/418eb1b2-1738-417a-8082-d648637fb75d
                    - paragraph [ref=e274]:
                      - generic [ref=e277]: Demain · 16:51
                    - paragraph [ref=e278]: Commence dans 1 j 1 h
                    - paragraph [ref=e279]: Dakar
                    - paragraph [ref=e280]:
                      - generic [ref=e281]:
                        - generic [ref=e282]: Dès
                        - generic [ref=e283]: 5 000 F CFA
              - listitem [ref=e284]:
                - article [ref=e285]:
                  - generic [ref=e286]:
                    - generic: En cours
                    - 'button "Mettre en favori : Brunch des tables 9fba17" [ref=e287] [cursor=pointer]'
                  - generic [ref=e290]:
                    - paragraph [ref=e291]: Concerts & Musique
                    - heading [level=3] [ref=e292]:
                      - link "Brunch des tables 9fba17" [ref=e293] [cursor=pointer]:
                        - /url: /events/5e5fcbd8-502d-4c04-84b9-ee29a06ae1b5
                    - paragraph [ref=e294]:
                      - generic [ref=e297]: Demain · 16:51
                    - paragraph [ref=e298]: Commence dans 1 j 1 h
                    - paragraph [ref=e299]: Dakar
                    - paragraph [ref=e300]:
                      - generic [ref=e301]:
                        - generic [ref=e302]: Dès
                        - generic [ref=e303]: 3 000 F CFA
              - listitem [ref=e304]:
                - article [ref=e305]:
                  - generic [ref=e306]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e307] [cursor=pointer]'
                  - generic [ref=e310]:
                    - paragraph [ref=e311]: Concerts & Musique
                    - heading [level=3] [ref=e312]:
                      - link "Nuit du slam de Kaolack" [ref=e313] [cursor=pointer]:
                        - /url: /events/f11e23d4-36b7-4c91-b8c2-34a7f75751da
                    - paragraph [ref=e314]:
                      - generic [ref=e317]: Demain · 21:00
                    - paragraph [ref=e318]: Commence dans 1 j 5 h
                    - paragraph [ref=e319]: Kaolack
                    - generic [ref=e320]: Dernières places
                    - paragraph [ref=e323]:
                      - generic [ref=e324]:
                        - generic [ref=e325]: Dès
                        - generic [ref=e326]: 3 000 F CFA
            - link "Voir plus d’événements" [ref=e328] [cursor=pointer]:
              - /url: /explore?categorie=CONCERT&page=2
          - button "Carte" [ref=e330] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e333]:
        - link "Accueil" [ref=e334] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e339] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e344] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e348] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e352] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e358]:
    - heading "Pied de page" [level=2] [ref=e359]
    - navigation "Aide" [ref=e361]:
      - list [ref=e362]:
        - listitem [ref=e363]:
          - link "Aide" [ref=e364] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e366]:
          - link "Conditions" [ref=e367] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e368]:
          - link "Confidentialité" [ref=e369] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e370]:
          - link "Mentions légales" [ref=e371] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e372]:
      - generic [ref=e373]: © Event Village 2026
  - alert [ref=e374]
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
      |                                                                   ^ Error: contrôles bloquants de explorer-pastilles-collees__mobile__sombre.png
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