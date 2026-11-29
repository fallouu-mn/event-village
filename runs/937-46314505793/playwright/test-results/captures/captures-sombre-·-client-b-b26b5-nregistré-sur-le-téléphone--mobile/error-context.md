# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> billet-vignette-hors-ligne (service worker autorisé) >> billet-vignette-hors-ligne — Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de billet-vignette-hors-ligne__mobile__sombre.png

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
          - button "Basculer le thème" [pressed] [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e36]:
            - generic [ref=e37]:
              - status "Les chiffres affichés sont ceux du dernier chargement." [ref=e39]: Hors ligne
              - heading "Mes billets" [level=1] [ref=e41]
              - paragraph [ref=e42]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e43]:
              - link "Mes billets sans réseau" [ref=e44] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e52] [cursor=pointer]
              - link "Réserver un billet" [ref=e58] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e65]:
            - tab "À venir" [selected] [ref=e66] [cursor=pointer]
            - tab "Tous mes billets" [ref=e68] [cursor=pointer]
            - tab "Historique" [ref=e70] [cursor=pointer]
            - tab "Reçus , 1" [ref=e72] [cursor=pointer]:
              - generic [ref=e73]: Reçus
              - generic [ref=e74]:
                - generic [ref=e75]: ","
                - text: "1"
          - tabpanel "À venir" [ref=e76]:
            - region "Billets à venir" [ref=e77]:
              - generic [ref=e78]:
                - paragraph [ref=e79]: Billet 2 sur 3
                - generic [ref=e80]:
                  - button "Billet précédent" [ref=e81] [cursor=pointer]
                  - button "Billet suivant" [ref=e85] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e89]':
                - listitem [ref=e90]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e92]:
                    - generic [ref=e93]:
                      - generic [ref=e94]:
                        - generic [ref=e97]:
                          - paragraph [ref=e98]:
                            - generic [ref=e99]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e100]
                          - paragraph [ref=e101]: Baobab Scène
                        - generic [ref=e102]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e103]': Valable
                          - generic [ref=e106]: Dans 39 min
                      - generic [ref=e113]:
                        - generic [ref=e114]:
                          - generic [ref=e115]:
                            - term [ref=e116]: Date
                            - definition [ref=e117]: 29 NOV 2026
                          - generic [ref=e118]:
                            - term [ref=e119]: Heure d’accès
                            - definition [ref=e120]: 22:45
                          - generic [ref=e121]:
                            - term [ref=e122]: Lieu
                            - definition [ref=e123]: Esplanade de la Corniche Ouest
                          - generic [ref=e124]:
                            - term [ref=e125]: Prix
                            - definition [ref=e126]: 5 000 F CFA
                          - generic [ref=e127]:
                            - term [ref=e128]: Frais de service
                            - definition [ref=e129]: 250 F CFA
                        - link "Reçu" [ref=e130] [cursor=pointer]:
                          - /url: /recu/04c1e135-5794-42e8-b6a3-3bf284e38033
                        - generic [ref=e131]:
                          - button "Agrandir le QR code en plein écran" [ref=e132] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e133]
                          - paragraph [ref=e136]:
                            - generic [ref=e137]: "Numéro du billet :"
                            - text: TCK-20261129-C7638F60C5
                          - paragraph [ref=e138]: Touchez le QR pour l’agrandir.
                          - generic [ref=e139]:
                            - generic [ref=e140]:
                              - generic [ref=e141]: Code renouvelé toutes les 20 s
                              - generic [ref=e143]:
                                - generic [aria-hidden] [ref=e144]: 3 s
                                - generic [ref=e145]: Nouveau code dans 3 secondes
                            - paragraph [ref=e146]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e147]:
                              - generic [ref=e152]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e153]:
                            - status [ref=e154]:
                              - generic [ref=e158]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e159] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=900d856a-8ce6-4b9a-8d32-ff42dd0a744f
                          - paragraph [ref=e167]:
                            - generic [ref=e171]: Billet authentique, émis par Event Village
                    - generic [ref=e172]:
                      - button "Transférer" [ref=e173] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e179] [cursor=pointer]:
                        - generic [ref=e183]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e184] [cursor=pointer]:
                        - generic [ref=e192]: Lien
                      - button "Télécharger le billet en PDF" [ref=e193] [cursor=pointer]:
                        - generic [ref=e198]: PDF
                      - group "Ajouter à mon agenda" [ref=e199]:
                        - button "Ajouter à mon agenda" [ref=e200] [cursor=pointer]
                        - button "Google Agenda" [ref=e205] [cursor=pointer]
                      - button "Aide au transfert" [ref=e207] [cursor=pointer]
                - listitem [ref=e213]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e215]:
                    - generic [ref=e216]:
                      - generic [ref=e217]:
                        - generic [ref=e220]:
                          - paragraph [ref=e221]:
                            - generic [ref=e222]: "Catégorie :"
                            - text: Entrée
                          - heading "Concert des Lumières de Gorée" [level=2] [ref=e223]
                          - paragraph [ref=e224]: Baobab Scène
                        - generic [ref=e225]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e226]': Valable
                          - generic [ref=e229]: Dans 19 h 54 min
                      - generic [ref=e236]:
                        - generic [ref=e237]:
                          - generic [ref=e238]:
                            - term [ref=e239]: Date
                            - definition [ref=e240]: 30 NOV 2026
                          - generic [ref=e241]:
                            - term [ref=e242]: Heure d’accès
                            - definition [ref=e243]: 18:00
                          - generic [ref=e244]:
                            - term [ref=e245]: Lieu
                            - definition [ref=e246]: Place du Gouvernement
                          - generic [ref=e247]:
                            - term [ref=e248]: Prix
                            - definition [ref=e249]: 6 000 F CFA
                          - generic [ref=e250]:
                            - term [ref=e251]: Frais de service
                            - definition [ref=e252]: 300 F CFA
                        - link "Reçu" [ref=e253] [cursor=pointer]:
                          - /url: /recu/23103a93-19a1-45f3-9c20-fec6d3d61ae1
                        - generic [ref=e254]:
                          - status [ref=e256]:
                            - paragraph [ref=e264]: Connexion requise pour afficher le code d’entrée.
                          - paragraph [ref=e265]:
                            - generic [ref=e266]: "Numéro du billet :"
                            - text: TCK-20261129-9497B58503
                          - generic [ref=e267]:
                            - generic [ref=e268]: Sans réseau
                            - paragraph [ref=e271]: Le code s’affichera dès le retour du réseau. Une capture d’écran n’est pas acceptée.
                            - paragraph [ref=e272]:
                              - generic [ref=e277]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e278]:
                            - status [ref=e279]:
                              - generic [ref=e283]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e284] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=3dca947f-7db7-4610-a6aa-aa054ccd34dd
                          - paragraph [ref=e292]:
                            - generic [ref=e296]: Billet authentique, émis par Event Village
                    - generic [ref=e297]:
                      - button "Transférer" [ref=e298] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e304] [cursor=pointer]:
                        - generic [ref=e308]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e309] [cursor=pointer]:
                        - generic [ref=e317]: Lien
                      - button "Télécharger le billet en PDF" [ref=e318] [cursor=pointer]:
                        - generic [ref=e323]: PDF
                      - group "Ajouter à mon agenda" [ref=e324]:
                        - button "Ajouter à mon agenda" [ref=e325] [cursor=pointer]
                        - button "Google Agenda" [ref=e330] [cursor=pointer]
                      - button "Aide au transfert" [ref=e332] [cursor=pointer]
                - listitem [ref=e338]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e339]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 11 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261129-84CB773720 Afficher le billet" [ref=e340] [cursor=pointer]':
                      - generic [ref=e341]:
                        - generic [ref=e342]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e343]: Festival Jazz sur le Fleuve
                      - generic [ref=e344]: 11 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e345]:
                        - generic [ref=e346]: "Numéro du billet :"
                        - text: TCK-20261129-84CB773720
                      - generic [ref=e347]: Afficher le billet
          - status [ref=e354]
        - generic [ref=e355]:
          - heading "Pied de page" [level=2] [ref=e356]
          - generic [ref=e357]:
            - navigation "Sortir" [ref=e358]:
              - paragraph [ref=e359]: Sortir
              - list [ref=e360]:
                - listitem [ref=e361]:
                  - link "Explorer les événements" [ref=e362] [cursor=pointer]:
                    - /url: /explore
                - listitem [ref=e363]:
                  - link "Aujourd’hui" [ref=e364] [cursor=pointer]:
                    - /url: /explore?quand=aujourdhui
                - listitem [ref=e365]:
                  - link "Ce week-end" [ref=e366] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                - listitem [ref=e367]:
                  - link "Événements gratuits" [ref=e368] [cursor=pointer]:
                    - /url: /explore?gratuit=1
            - navigation "Services" [ref=e369]:
              - paragraph [ref=e370]: Services
              - list [ref=e371]:
                - listitem [ref=e372]:
                  - link "Billetterie" [ref=e373] [cursor=pointer]:
                    - /url: /explore
                - listitem [ref=e374]:
                  - link "Salles de fête" [ref=e375] [cursor=pointer]:
                    - /url: /halls
                - listitem [ref=e376]:
                  - link "Restaurants et tables" [ref=e377] [cursor=pointer]:
                    - /url: /tables
            - navigation "Mon compte" [ref=e378]:
              - paragraph [ref=e379]: Mon compte
              - list [ref=e380]:
                - listitem [ref=e381]:
                  - link "Mes billets" [ref=e382] [cursor=pointer]:
                    - /url: /tickets
                - listitem [ref=e383]:
                  - link "Mes commandes" [ref=e384] [cursor=pointer]:
                    - /url: /orders
                - listitem [ref=e385]:
                  - link "Notifications" [ref=e386] [cursor=pointer]:
                    - /url: /notifications
                - listitem [ref=e387]:
                  - link "Mon profil" [ref=e388] [cursor=pointer]:
                    - /url: /profile
            - navigation "Event Village" [ref=e389]:
              - paragraph [ref=e390]: Event Village
              - list [ref=e391]:
                - listitem [ref=e392]:
                  - link "Aide et contact" [ref=e393] [cursor=pointer]:
                    - /url: /aide
                - listitem [ref=e394]:
                  - link "Conditions générales" [ref=e395] [cursor=pointer]:
                    - /url: /conditions
                - listitem [ref=e396]:
                  - link "Confidentialité" [ref=e397] [cursor=pointer]:
                    - /url: /confidentialite
                - listitem [ref=e398]:
                  - link "Mentions légales" [ref=e399] [cursor=pointer]:
                    - /url: /mentions-legales
                - listitem [ref=e400]:
                  - link "Vendre mes billets" [ref=e401] [cursor=pointer]:
                    - /url: /partner/register
          - paragraph [ref=e402]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
    - navigation "Navigation rapide":
      - generic [ref=e403]:
        - link "Accueil" [ref=e405] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e411] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e417] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e422] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e428]:
            - text: Avis
            - generic [ref=e429]: (nouvelles notifications)
        - link "Portefeuille" [ref=e430] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e436]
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
      |                                                                   ^ Error: contrôles bloquants de billet-vignette-hors-ligne__mobile__sombre.png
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