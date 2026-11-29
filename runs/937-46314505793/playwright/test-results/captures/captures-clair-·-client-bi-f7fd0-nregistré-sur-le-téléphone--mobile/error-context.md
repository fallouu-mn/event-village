# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> billet-vignette-hors-ligne (service worker autorisé) >> billet-vignette-hors-ligne — Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de billet-vignette-hors-ligne__mobile__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "2 cible(s) < 44 px : a « Reçu » 34×44 (×2)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: FM
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e32]:
            - generic [ref=e33]:
              - status "Les chiffres affichés sont ceux du dernier chargement." [ref=e35]: Hors ligne
              - heading "Mes billets" [level=1] [ref=e37]
              - paragraph [ref=e38]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e39]:
              - link "Mes billets sans réseau" [ref=e40] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e48] [cursor=pointer]
              - link "Réserver un billet" [ref=e54] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e61]:
            - tab "À venir" [selected] [ref=e62] [cursor=pointer]
            - tab "Tous mes billets" [ref=e64] [cursor=pointer]
            - tab "Historique" [ref=e66] [cursor=pointer]
            - tab "Reçus , 1" [ref=e68] [cursor=pointer]:
              - generic [ref=e69]: Reçus
              - generic [ref=e70]:
                - generic [ref=e71]: ","
                - text: "1"
          - tabpanel "À venir" [ref=e72]:
            - region "Billets à venir" [ref=e73]:
              - generic [ref=e74]:
                - paragraph [ref=e75]: Billet 2 sur 3
                - generic [ref=e76]:
                  - button "Billet précédent" [ref=e77] [cursor=pointer]
                  - button "Billet suivant" [ref=e81] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e85]':
                - listitem [ref=e86]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e88]:
                    - generic [ref=e89]:
                      - generic [ref=e90]:
                        - generic [ref=e93]:
                          - paragraph [ref=e94]:
                            - generic [ref=e95]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e96]
                          - paragraph [ref=e97]: Baobab Scène
                        - generic [ref=e98]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e99]': Valable
                          - generic [ref=e102]: Dans 47 min
                      - generic [ref=e109]:
                        - generic [ref=e110]:
                          - generic [ref=e111]:
                            - term [ref=e112]: Date
                            - definition [ref=e113]: 29 NOV 2026
                          - generic [ref=e114]:
                            - term [ref=e115]: Heure d’accès
                            - definition [ref=e116]: 22:45
                          - generic [ref=e117]:
                            - term [ref=e118]: Lieu
                            - definition [ref=e119]: Esplanade de la Corniche Ouest
                          - generic [ref=e120]:
                            - term [ref=e121]: Prix
                            - definition [ref=e122]: 5 000 F CFA
                          - generic [ref=e123]:
                            - term [ref=e124]: Frais de service
                            - definition [ref=e125]: 250 F CFA
                        - link "Reçu" [ref=e126] [cursor=pointer]:
                          - /url: /recu/04c1e135-5794-42e8-b6a3-3bf284e38033
                        - generic [ref=e127]:
                          - button "Agrandir le QR code en plein écran" [ref=e128] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e129]
                          - paragraph [ref=e132]:
                            - generic [ref=e133]: "Numéro du billet :"
                            - text: TCK-20261129-C7638F60C5
                          - paragraph [ref=e134]: Touchez le QR pour l’agrandir.
                          - generic [ref=e135]:
                            - generic [ref=e136]:
                              - generic [ref=e137]: Code renouvelé toutes les 20 s
                              - generic [ref=e139]:
                                - generic [aria-hidden] [ref=e140]: 7 s
                                - generic [ref=e141]: Nouveau code dans 7 secondes
                            - paragraph [ref=e142]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e143]:
                              - generic [ref=e148]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e149]:
                            - status [ref=e150]:
                              - generic [ref=e154]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e155] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=900d856a-8ce6-4b9a-8d32-ff42dd0a744f
                          - paragraph [ref=e163]:
                            - generic [ref=e167]: Billet authentique, émis par Event Village
                    - generic [ref=e168]:
                      - button "Transférer" [ref=e169] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e175] [cursor=pointer]:
                        - generic [ref=e179]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e180] [cursor=pointer]:
                        - generic [ref=e188]: Lien
                      - button "Télécharger le billet en PDF" [ref=e189] [cursor=pointer]:
                        - generic [ref=e194]: PDF
                      - group "Ajouter à mon agenda" [ref=e195]:
                        - button "Ajouter à mon agenda" [ref=e196] [cursor=pointer]
                        - button "Google Agenda" [ref=e201] [cursor=pointer]
                      - button "Aide au transfert" [ref=e203] [cursor=pointer]
                - listitem [ref=e209]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e211]:
                    - generic [ref=e212]:
                      - generic [ref=e213]:
                        - generic [ref=e216]:
                          - paragraph [ref=e217]:
                            - generic [ref=e218]: "Catégorie :"
                            - text: Entrée
                          - heading "Concert des Lumières de Gorée" [level=2] [ref=e219]
                          - paragraph [ref=e220]: Baobab Scène
                        - generic [ref=e221]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e222]': Valable
                          - generic [ref=e225]: Dans 20 h 2 min
                      - generic [ref=e232]:
                        - generic [ref=e233]:
                          - generic [ref=e234]:
                            - term [ref=e235]: Date
                            - definition [ref=e236]: 30 NOV 2026
                          - generic [ref=e237]:
                            - term [ref=e238]: Heure d’accès
                            - definition [ref=e239]: 18:00
                          - generic [ref=e240]:
                            - term [ref=e241]: Lieu
                            - definition [ref=e242]: Place du Gouvernement
                          - generic [ref=e243]:
                            - term [ref=e244]: Prix
                            - definition [ref=e245]: 6 000 F CFA
                          - generic [ref=e246]:
                            - term [ref=e247]: Frais de service
                            - definition [ref=e248]: 300 F CFA
                        - link "Reçu" [ref=e249] [cursor=pointer]:
                          - /url: /recu/23103a93-19a1-45f3-9c20-fec6d3d61ae1
                        - generic [ref=e250]:
                          - status [ref=e252]:
                            - paragraph [ref=e260]: Connexion requise pour afficher le code d’entrée.
                          - paragraph [ref=e261]:
                            - generic [ref=e262]: "Numéro du billet :"
                            - text: TCK-20261129-9497B58503
                          - generic [ref=e263]:
                            - generic [ref=e264]: Sans réseau
                            - paragraph [ref=e267]: Le code s’affichera dès le retour du réseau. Une capture d’écran n’est pas acceptée.
                            - paragraph [ref=e268]:
                              - generic [ref=e273]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e274]:
                            - status [ref=e275]:
                              - generic [ref=e279]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e280] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=3dca947f-7db7-4610-a6aa-aa054ccd34dd
                          - paragraph [ref=e288]:
                            - generic [ref=e292]: Billet authentique, émis par Event Village
                    - generic [ref=e293]:
                      - button "Transférer" [ref=e294] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e300] [cursor=pointer]:
                        - generic [ref=e304]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e305] [cursor=pointer]:
                        - generic [ref=e313]: Lien
                      - button "Télécharger le billet en PDF" [ref=e314] [cursor=pointer]:
                        - generic [ref=e319]: PDF
                      - group "Ajouter à mon agenda" [ref=e320]:
                        - button "Ajouter à mon agenda" [ref=e321] [cursor=pointer]
                        - button "Google Agenda" [ref=e326] [cursor=pointer]
                      - button "Aide au transfert" [ref=e328] [cursor=pointer]
                - listitem [ref=e334]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e335]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 11 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261129-84CB773720 Afficher le billet" [ref=e336] [cursor=pointer]':
                      - generic [ref=e337]:
                        - generic [ref=e338]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e339]: Festival Jazz sur le Fleuve
                      - generic [ref=e340]: 11 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e341]:
                        - generic [ref=e342]: "Numéro du billet :"
                        - text: TCK-20261129-84CB773720
                      - generic [ref=e343]: Afficher le billet
          - status [ref=e350]
        - generic [ref=e351]:
          - heading "Pied de page" [level=2] [ref=e352]
          - generic [ref=e353]:
            - navigation "Sortir" [ref=e354]:
              - paragraph [ref=e355]: Sortir
              - list [ref=e356]:
                - listitem [ref=e357]:
                  - link "Explorer les événements" [ref=e358] [cursor=pointer]:
                    - /url: /explore
                - listitem [ref=e359]:
                  - link "Aujourd’hui" [ref=e360] [cursor=pointer]:
                    - /url: /explore?quand=aujourdhui
                - listitem [ref=e361]:
                  - link "Ce week-end" [ref=e362] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                - listitem [ref=e363]:
                  - link "Événements gratuits" [ref=e364] [cursor=pointer]:
                    - /url: /explore?gratuit=1
            - navigation "Services" [ref=e365]:
              - paragraph [ref=e366]: Services
              - list [ref=e367]:
                - listitem [ref=e368]:
                  - link "Billetterie" [ref=e369] [cursor=pointer]:
                    - /url: /explore
                - listitem [ref=e370]:
                  - link "Salles de fête" [ref=e371] [cursor=pointer]:
                    - /url: /halls
                - listitem [ref=e372]:
                  - link "Restaurants et tables" [ref=e373] [cursor=pointer]:
                    - /url: /tables
            - navigation "Mon compte" [ref=e374]:
              - paragraph [ref=e375]: Mon compte
              - list [ref=e376]:
                - listitem [ref=e377]:
                  - link "Mes billets" [ref=e378] [cursor=pointer]:
                    - /url: /tickets
                - listitem [ref=e379]:
                  - link "Mes commandes" [ref=e380] [cursor=pointer]:
                    - /url: /orders
                - listitem [ref=e381]:
                  - link "Notifications" [ref=e382] [cursor=pointer]:
                    - /url: /notifications
                - listitem [ref=e383]:
                  - link "Mon profil" [ref=e384] [cursor=pointer]:
                    - /url: /profile
            - navigation "Event Village" [ref=e385]:
              - paragraph [ref=e386]: Event Village
              - list [ref=e387]:
                - listitem [ref=e388]:
                  - link "Aide et contact" [ref=e389] [cursor=pointer]:
                    - /url: /aide
                - listitem [ref=e390]:
                  - link "Conditions générales" [ref=e391] [cursor=pointer]:
                    - /url: /conditions
                - listitem [ref=e392]:
                  - link "Confidentialité" [ref=e393] [cursor=pointer]:
                    - /url: /confidentialite
                - listitem [ref=e394]:
                  - link "Mentions légales" [ref=e395] [cursor=pointer]:
                    - /url: /mentions-legales
                - listitem [ref=e396]:
                  - link "Vendre mes billets" [ref=e397] [cursor=pointer]:
                    - /url: /partner/register
          - paragraph [ref=e398]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
    - navigation "Navigation rapide":
      - generic [ref=e399]:
        - link "Accueil" [ref=e401] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e407] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e413] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e418] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e424]:
            - text: Avis
            - generic [ref=e425]: (nouvelles notifications)
        - link "Portefeuille" [ref=e426] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e432]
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
      |                                                                   ^ Error: contrôles bloquants de billet-vignette-hors-ligne__mobile__clair.png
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