# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · anonyme >> fiche-en-cours — Fiche — événement en cours (« En cours · se termine vers … »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de fiche-en-cours__mobile__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "erreur d'hydratation sur fiche-en-cours (mobile, clair) : exception sur /events/c5434517-0133-487c-86b0-e18cc637f428 : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "exception de page : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e2]:
    - generic [ref=f3e3]:
      - banner [ref=f3e4]:
        - generic [ref=f3e5]:
          - button "Ouvrir le menu" [ref=f3e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=f3e10] [cursor=pointer]:
            - /url: /
        - generic [ref=f3e13]:
          - button "Notifications" [ref=f3e15] [cursor=pointer]
          - button "Basculer le thème" [ref=f3e20] [cursor=pointer]
          - link "Se connecter" [ref=f3e24] [cursor=pointer]:
            - /url: /login
      - main [ref=f3e28]:
        - generic [ref=f3e30]:
          - region [ref=f3e31]:
            - generic [ref=f3e33]:
              - link "Retour aux événements" [ref=f3e34] [cursor=pointer]:
                - /url: /explore
                - generic [aria-hidden] [ref=f3e37]: Retour
              - generic [ref=f3e38]:
                - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f3e39] [cursor=pointer]'
                - button "Partager l’événement" [ref=f3e42] [cursor=pointer]
            - generic [ref=f3e49]:
              - generic [ref=f3e50]:
                - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f3e51]
                - paragraph:
                  - generic: En cours · se termine vers 05:15
              - generic [ref=f3e52]:
                - generic [ref=f3e53]: Concerts & Musique
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f3e56]
                - paragraph [ref=f3e57]: Organisé par Baobab Scène
                - list "Date et lieu" [ref=f3e58]:
                  - listitem [ref=f3e59]:
                    - generic [ref=f3e62]:
                      - generic [ref=f3e63]: Dimanche 29 novembre 2026 à 00:15
                      - generic [ref=f3e64]: Jusqu’à 05:15
                  - listitem [ref=f3e65]:
                    - generic [ref=f3e69]:
                      - generic [ref=f3e70]: Esplanade de la Corniche Ouest
                      - generic [ref=f3e71]: Esplanade de la Corniche Ouest, Dakar · Dakar
          - generic [ref=f3e74]:
            - article [ref=f3e75]:
              - list "Infos de l’événement" [ref=f3e76]:
                - listitem [ref=f3e77]:
                  - generic [ref=f3e81]:
                    - paragraph [ref=f3e82]: Billet dans l’application
                    - paragraph [ref=f3e83]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=f3e84]:
                - heading "À propos" [level=2] [ref=f3e85]
                - paragraph [ref=f3e86]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
              - region [ref=f3e87]:
                - heading "Programme" [level=2] [ref=f3e88]
                - list [ref=f3e89]:
                  - listitem [ref=f3e90]:
                    - generic [ref=f3e92]:
                      - paragraph [ref=f3e93]: 19:30
                      - generic [ref=f3e94]: Activité
                    - paragraph [ref=f3e96]: Ouverture des portes
                  - listitem [ref=f3e97]:
                    - generic [ref=f3e99]:
                      - paragraph [ref=f3e100]: 20:30
                      - generic [ref=f3e101]: Artiste
                    - paragraph [ref=f3e103]: Première partie
                    - paragraph [ref=f3e104]: Troupe Kër Gëstu
                  - listitem [ref=f3e105]:
                    - generic [ref=f3e107]:
                      - paragraph [ref=f3e108]: 22:00
                      - generic [ref=f3e109]: Artiste
                    - paragraph [ref=f3e111]: Grand cercle de sabar
                    - paragraph [ref=f3e112]: Ensemble Ndawrabine des Parcelles
                  - listitem [ref=f3e113]:
                    - generic [ref=f3e115]:
                      - paragraph [ref=f3e116]: 23:30
                      - generic [ref=f3e117]: Activité
                    - paragraph [ref=f3e119]: Bœuf final avec le public
              - region [ref=f3e120]:
                - heading "Lieu et accès" [level=2] [ref=f3e121]
                - generic [ref=f3e122]:
                  - paragraph [ref=f3e123]: Esplanade de la Corniche Ouest
                  - paragraph [ref=f3e124]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - generic [ref=f3e125]:
                  - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f3e132]:
                    - generic [ref=f3e133]: Nuit du Sabar — édition d’a…
                  - button "Afficher la carte" [ref=f3e137] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=f3e142] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
                - generic [ref=f3e152]:
                  - generic [ref=f3e159]:
                    - paragraph [ref=f3e160]: Stationnement
                    - generic [ref=f3e161]: Stationnement surveillé à proximité.
                  - generic [ref=f3e167]:
                    - paragraph [ref=f3e168]: Paiement
                    - generic [ref=f3e169]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                  - generic [ref=f3e175]:
                    - paragraph [ref=f3e176]: Règlement et consignes
                    - generic [ref=f3e177]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=f3e178]:
                - generic [ref=f3e180]:
                  - paragraph [ref=f3e181]: Organisateur
                  - paragraph [ref=f3e182]: Baobab Scène
            - complementary [ref=f3e183]:
              - generic [ref=f3e184]:
                - generic [ref=f3e185]:
                  - generic [ref=f3e186]:
                    - heading "Billetterie" [level=2] [ref=f3e187]
                    - paragraph [ref=f3e188]: "Choisissez vos billets : places mises à jour en direct."
                  - status [ref=f3e189]: En direct
                - list "Catégories de billets" [ref=f3e191]:
                  - listitem [ref=f3e192]:
                    - generic [ref=f3e194]:
                      - generic [ref=f3e195]:
                        - heading "VIP" [level=3] [ref=f3e196]
                        - paragraph [ref=f3e197]: 15 000 F CFA
                        - paragraph [ref=f3e198]: Disponible
                        - paragraph [ref=f3e199]: Carré assis, entrée dédiée, une boisson offerte.
                      - group "Quantité VIP" [ref=f3e200]:
                        - button "Retirer un billet VIP" [disabled] [ref=f3e201]
                        - status [ref=f3e204]: "0"
                        - button "Ajouter un billet VIP" [ref=f3e205] [cursor=pointer]
                  - listitem [ref=f3e208]:
                    - generic [ref=f3e210]:
                      - generic [ref=f3e211]:
                        - heading "Standard" [level=3] [ref=f3e212]
                        - paragraph [ref=f3e213]: 5 000 F CFA
                        - paragraph [ref=f3e214]: Disponible
                        - paragraph [ref=f3e215]: Accès à l’esplanade.
                      - group "Quantité Standard" [ref=f3e216]:
                        - button "Retirer un billet Standard" [disabled] [ref=f3e217]
                        - status [ref=f3e220]: "0"
                        - button "Ajouter un billet Standard" [ref=f3e221] [cursor=pointer]
                - paragraph [ref=f3e224]: Choisissez au moins un billet avec le bouton « + ».
                - generic [ref=f3e225]:
                  - paragraph [ref=f3e226]:
                    - generic [ref=f3e227]: Payer avec
                    - generic [ref=f3e228]: Wave
                    - generic [ref=f3e230]: ou
                    - generic [ref=f3e231]: Orange Money
                  - paragraph [ref=f3e233]: Billet avec QR code dans Mes billets, dès le paiement
              - region "Achat des billets" [ref=f3e238]:
                - generic [ref=f3e239]:
                  - generic [ref=f3e240]:
                    - paragraph [ref=f3e241]: Billetterie
                    - paragraph [ref=f3e242]: Dès 5 000 F CFA
                  - button "Choisir mes billets" [ref=f3e243] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=f3e245]:
        - link "Accueil" [ref=f3e247] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f3e253] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f3e259] [cursor=pointer]:
          - /url: /tickets
        - link "Avis" [ref=f3e264] [cursor=pointer]:
          - /url: /notifications
        - link "Portefeuille" [ref=f3e270] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=f3e276]
```

# Test source

```ts
  258 |                     await route.fulfill({ status: stub.status, contentType: 'application/json; charset=utf-8', body: JSON.stringify(stub.body) });
  259 |                 });
  260 |             }
  261 |             for (const hold of screen.holdRequests ?? []) {
  262 |                 record.notes.push(`requête retenue (jamais servie) : ${hold.method ?? 'toute méthode'} ${hold.url}`);
  263 |                 await page.route(hold.url, async (route) => {
  264 |                     if (!methodMatches(hold.method, route.request().method())) {
  265 |                         await route.fallback();
  266 |                         return;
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
  291 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  292 |             record.status = response ? response.status() : null;
  293 |             if (screen.expectStatus !== undefined) {
  294 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  295 |             }
  296 |             if (screen.offline === 'after-load') {
  297 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  298 |                 guard.freeze();
  299 |                 await context.setOffline(true);
  300 |             }
  301 |             const sc = { page, context, guard, ids: demo };
  302 |             if (screen.ready) await screen.ready(sc);
  303 |             await settle(page, guard, record.notes);
  304 |             if (screen.actions) {
  305 |                 await screen.actions(sc);
  306 |                 await settle(page, guard, record.notes);
  307 |             }
  308 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  309 |                 const problem = await markAllOnOneLine(page);
  310 |                 if (problem) record.blocking.push(problem);
  311 |             }
  312 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  313 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  314 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  315 |             // de l'écran (barre d'achat sur page défilée…).
  316 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  317 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  318 |             record.themeLu = await readTheme(page);
  319 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  320 |             if (themeIssue) record.blocking.push(themeIssue);
  321 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  322 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  323 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  324 |             record.blocking.push(...checks.blocking);
  325 |             record.warnings.push(...checks.warnings);
  326 |             record.axeDetails = checks.axeDetails;
  327 |             record.smallTextDetails = checks.smallTextDetails;
  328 |             record.metrics = checks.metrics;
  329 |             const shot = await capture(page, screen, file);
  330 |             record.captured = true;
  331 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  332 |         } catch (err) {
  333 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  334 |             if (!record.captured && !page.isClosed()) {
  335 |                 await capture(page, screen, file).then(
  336 |                     async (shot) => {
  337 |                         record.captured = true;
  338 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  339 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  340 |                     },
  341 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  342 |                 );
  343 |             }
  344 |             throw err;
  345 |         } finally {
  346 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  347 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  348 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  349 |                 console.log(`[hydratation] sonde · ${file}
  350 | ${report}`);
  351 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  352 |             }
  353 |             record.blocking.push(...guard.blockingIssues());
  354 |             record.warnings.push(...guard.nonBlockingIssues());
  355 |             record.durationMs = Date.now() - started;
  356 |             writeCaptureRecord(record);
  357 |         }
> 358 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de fiche-en-cours__mobile__clair.png
  359 |     });
  360 | }
  361 | 
  362 | for (const theme of THEMES) {
  363 |     for (const role of ROLE_ORDER) {
  364 |         const screens = SCREENS.filter((s) => s.role === role);
  365 |         if (screens.length === 0) continue;
  366 |         test.describe(`${theme.key} · ${role}`, () => {
  367 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  368 | 
  369 |             for (const screen of screens) {
  370 |                 if (screen.serviceWorkers === 'allow') {
  371 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  372 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  373 |                         test.use({ serviceWorkers: 'allow' });
  374 |                         defineCapture(screen, theme, role);
  375 |                     });
  376 |                 } else {
  377 |                     defineCapture(screen, theme, role);
  378 |                 }
  379 |             }
  380 |         });
  381 |     }
  382 | }
  383 | 
```