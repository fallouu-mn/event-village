# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> confirmation-mot-de-passe — Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de confirmation-mot-de-passe__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "3 cible(s) < 44 px : a « Reçu » 34×44 (×3)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - navigation "Rubriques" [ref=e13]:
          - link "Accueil" [ref=e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=e24]:
        - button "Notifications, 13 non lues" [ref=e26] [cursor=pointer]:
          - generic [ref=e30]: "13"
        - button "Fatou Mbaye" [ref=e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=e33]: FM
    - main [ref=e37]:
      - generic [ref=e39]:
        - generic [ref=e41]:
          - generic [ref=e42]:
            - status [ref=e44]: En direct
            - heading "Mes billets" [level=1] [ref=e46]
            - paragraph [ref=e47]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
          - generic [ref=e48]:
            - link "Mes billets sans réseau" [ref=e49] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e57] [cursor=pointer]
            - link "Réserver un billet" [ref=e63] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e70]:
          - tab "À venir" [selected] [ref=e71] [cursor=pointer]
          - tab "Tous mes billets" [ref=e73] [cursor=pointer]
          - tab "Historique" [ref=e75] [cursor=pointer]
          - tab "Reçus , 1" [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: Reçus
            - generic [ref=e79]:
              - generic [ref=e80]: ","
              - text: "1"
        - tabpanel "À venir" [ref=e81]:
          - region "Billets à venir" [ref=e82]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e83]':
              - listitem [ref=e84]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e86]:
                  - generic [ref=e87]:
                    - generic [ref=e88]:
                      - generic [ref=e91]:
                        - paragraph [ref=e92]:
                          - generic [ref=e93]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e94]
                        - paragraph [ref=e95]: Baobab Scène
                      - generic [ref=e96]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e97]': Valable
                        - generic [ref=e100]: Dans 22 min
                    - generic [ref=e107]:
                      - generic [ref=e108]:
                        - generic [ref=e109]:
                          - term [ref=e110]: Date
                          - definition [ref=e111]: 29 NOV 2026
                        - generic [ref=e112]:
                          - term [ref=e113]: Heure d’accès
                          - definition [ref=e114]: 22:45
                        - generic [ref=e115]:
                          - term [ref=e116]: Lieu
                          - definition [ref=e117]: Esplanade de la Corniche Ouest
                        - generic [ref=e118]:
                          - term [ref=e119]: Prix
                          - definition [ref=e120]: 5 000 F CFA
                        - generic [ref=e121]:
                          - term [ref=e122]: Frais de service
                          - definition [ref=e123]: 250 F CFA
                      - link "Reçu" [ref=e124] [cursor=pointer]:
                        - /url: /recu/04c1e135-5794-42e8-b6a3-3bf284e38033
                      - generic [ref=e125]:
                        - button "Agrandir le QR code en plein écran" [ref=e126] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e127]
                        - paragraph [ref=e130]:
                          - generic [ref=e131]: "Numéro du billet :"
                          - text: TCK-20261129-C7638F60C5
                        - paragraph [ref=e132]: Touchez le QR pour l’agrandir.
                        - generic [ref=e133]:
                          - generic [ref=e134]:
                            - generic [ref=e135]: Code renouvelé toutes les 20 s
                            - generic [ref=e137]:
                              - generic [aria-hidden] [ref=e138]: 11 s
                              - generic [ref=e139]: Nouveau code dans 11 secondes
                          - paragraph [ref=e140]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e141]:
                            - generic [ref=e146]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e148]:
                          - generic [ref=e151]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e152]:
                          - generic [ref=e156]: Billet authentique, émis par Event Village
                  - generic [ref=e157]:
                    - button "Transférer" [ref=e158] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e164] [cursor=pointer]:
                      - generic [ref=e168]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e169] [cursor=pointer]:
                      - generic [ref=e177]: Lien
                    - button "Télécharger le billet en PDF" [ref=e178] [cursor=pointer]:
                      - generic [ref=e183]: PDF
                    - group "Ajouter à mon agenda" [ref=e184]:
                      - button "Ajouter à mon agenda" [ref=e185] [cursor=pointer]
                      - button "Google Agenda" [ref=e190] [cursor=pointer]
                    - button "Aide au transfert" [ref=e192] [cursor=pointer]
              - listitem [ref=e198]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e200]:
                  - generic [ref=e201]:
                    - generic [ref=e202]:
                      - generic [ref=e205]:
                        - paragraph [ref=e206]:
                          - generic [ref=e207]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e208]
                        - paragraph [ref=e209]: Baobab Scène
                      - generic [ref=e210]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e211]': Valable
                        - generic [ref=e214]: Dans 19 h 37 min
                    - generic [ref=e221]:
                      - generic [ref=e222]:
                        - generic [ref=e223]:
                          - term [ref=e224]: Date
                          - definition [ref=e225]: 30 NOV 2026
                        - generic [ref=e226]:
                          - term [ref=e227]: Heure d’accès
                          - definition [ref=e228]: 18:00
                        - generic [ref=e229]:
                          - term [ref=e230]: Lieu
                          - definition [ref=e231]: Place du Gouvernement
                        - generic [ref=e232]:
                          - term [ref=e233]: Prix
                          - definition [ref=e234]: 6 000 F CFA
                        - generic [ref=e235]:
                          - term [ref=e236]: Frais de service
                          - definition [ref=e237]: 300 F CFA
                      - link "Reçu" [ref=e238] [cursor=pointer]:
                        - /url: /recu/23103a93-19a1-45f3-9c20-fec6d3d61ae1
                      - generic [ref=e239]:
                        - button "Agrandir le QR code en plein écran" [ref=e240] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e241]
                        - paragraph [ref=e244]:
                          - generic [ref=e245]: "Numéro du billet :"
                          - text: TCK-20261129-9497B58503
                        - paragraph [ref=e246]: Touchez le QR pour l’agrandir.
                        - generic [ref=e247]:
                          - generic [ref=e248]:
                            - generic [ref=e249]: Code renouvelé toutes les 20 s
                            - generic [ref=e251]:
                              - generic [aria-hidden] [ref=e252]: 11 s
                              - generic [ref=e253]: Nouveau code dans 11 secondes
                          - paragraph [ref=e254]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e255]:
                            - generic [ref=e260]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e262]:
                          - generic [ref=e265]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e266]:
                          - generic [ref=e270]: Billet authentique, émis par Event Village
                  - generic [ref=e271]:
                    - button "Transférer" [ref=e272] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e278] [cursor=pointer]:
                      - generic [ref=e282]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e283] [cursor=pointer]:
                      - generic [ref=e291]: Lien
                    - button "Télécharger le billet en PDF" [ref=e292] [cursor=pointer]:
                      - generic [ref=e297]: PDF
                    - group "Ajouter à mon agenda" [ref=e298]:
                      - button "Ajouter à mon agenda" [ref=e299] [cursor=pointer]
                      - button "Google Agenda" [ref=e304] [cursor=pointer]
                    - button "Aide au transfert" [ref=e306] [cursor=pointer]
              - listitem [ref=e312]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e314]:
                  - generic [ref=e315]:
                    - generic [ref=e316]:
                      - generic [ref=e319]:
                        - paragraph [ref=e320]:
                          - generic [ref=e321]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e322]
                        - paragraph [ref=e323]: Baobab Scène
                      - generic [ref=e324]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e325]': Valable
                        - generic [ref=e328]: Dans 11 jours et 19 h
                    - generic [ref=e335]:
                      - generic [ref=e336]:
                        - generic [ref=e337]:
                          - term [ref=e338]: Date
                          - definition [ref=e339]: 11 DÉC 2026
                        - generic [ref=e340]:
                          - term [ref=e341]: Heure d’accès
                          - definition [ref=e342]: 18:00
                        - generic [ref=e343]:
                          - term [ref=e344]: Lieu
                          - definition [ref=e345]: Quai des Pêcheurs
                        - generic [ref=e346]:
                          - term [ref=e347]: Prix
                          - definition [ref=e348]: 7 500 F CFA
                        - generic [ref=e349]:
                          - term [ref=e350]: Frais de service
                          - definition [ref=e351]: 375 F CFA
                      - link "Reçu" [ref=e352] [cursor=pointer]:
                        - /url: /recu/196afc83-cf94-4c55-8e15-8d52018891f5
                      - generic [ref=e353]:
                        - button "Agrandir le QR code en plein écran" [ref=e354] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e355]
                        - paragraph [ref=e358]:
                          - generic [ref=e359]: "Numéro du billet :"
                          - text: TCK-20261129-84CB773720
                        - paragraph [ref=e360]: Touchez le QR pour l’agrandir.
                        - generic [ref=e361]:
                          - generic [ref=e362]:
                            - generic [ref=e363]: Code renouvelé toutes les 20 s
                            - generic [ref=e365]:
                              - generic [aria-hidden] [ref=e366]: 12 s
                              - generic [ref=e367]: Nouveau code dans 12 secondes
                          - paragraph [ref=e368]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e369]:
                            - generic [ref=e374]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e376]:
                          - generic [ref=e380]: Disponible sans réseau à partir du jeu. 10 déc. 2026 à 18:00
                        - paragraph [ref=e381]:
                          - generic [ref=e385]: Billet authentique, émis par Event Village
                  - generic [ref=e386]:
                    - button "Transférer" [ref=e387] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e393] [cursor=pointer]:
                      - generic [ref=e397]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e398] [cursor=pointer]:
                      - generic [ref=e406]: Lien
                    - button "Télécharger le billet en PDF" [ref=e407] [cursor=pointer]:
                      - generic [ref=e412]: PDF
                    - group "Ajouter à mon agenda" [ref=e413]:
                      - button "Ajouter à mon agenda" [ref=e414] [cursor=pointer]
                      - button "Google Agenda" [ref=e419] [cursor=pointer]
                    - button "Aide au transfert" [ref=e421] [cursor=pointer]
        - status [ref=e427]
      - generic [ref=e428]:
        - heading "Pied de page" [level=2] [ref=e429]
        - generic [ref=e430]:
          - navigation "Sortir" [ref=e431]:
            - paragraph [ref=e432]: Sortir
            - list [ref=e433]:
              - listitem [ref=e434]:
                - link "Explorer les événements" [ref=e435] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=e436]:
                - link "Aujourd’hui" [ref=e437] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=e438]:
                - link "Ce week-end" [ref=e439] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=e440]:
                - link "Événements gratuits" [ref=e441] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=e442]:
            - paragraph [ref=e443]: Services
            - list [ref=e444]:
              - listitem [ref=e445]:
                - link "Billetterie" [ref=e446] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=e447]:
                - link "Salles de fête" [ref=e448] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=e449]:
                - link "Restaurants et tables" [ref=e450] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=e451]:
            - paragraph [ref=e452]: Mon compte
            - list [ref=e453]:
              - listitem [ref=e454]:
                - link "Mes billets" [ref=e455] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=e456]:
                - link "Mes commandes" [ref=e457] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=e458]:
                - link "Notifications" [ref=e459] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=e460]:
                - link "Mon profil" [ref=e461] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=e462]:
            - paragraph [ref=e463]: Event Village
            - list [ref=e464]:
              - listitem [ref=e465]:
                - link "Aide et contact" [ref=e466] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=e467]:
                - link "Conditions générales" [ref=e468] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=e469]:
                - link "Confidentialité" [ref=e470] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=e471]:
                - link "Mentions légales" [ref=e472] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=e473]:
                - link "Vendre mes billets" [ref=e474] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=e475]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=e476]
  - dialog [ref=e479]:
    - generic [ref=e480]:
      - generic [ref=e486]:
        - heading "Transférer ce billet" [level=2] [ref=e487]
        - paragraph [ref=e488]: Billet TCK-20261129-C7638F60C5 · Standard
      - button "Fermer" [ref=e489] [cursor=pointer]
    - generic [ref=e495]:
      - generic [ref=e496]:
        - paragraph [ref=e497]: Nuit du Sabar — édition d’automne
        - paragraph [ref=e498]: 29 NOV 2026 à 22:45
        - paragraph [ref=e499]: Esplanade de la Corniche Ouest
        - paragraph [ref=e500]: Transfert gratuit
      - generic [ref=e501]:
        - generic [ref=e503]:
          - text: Numéro de téléphone du destinataire*
          - generic [ref=e504]: (obligatoire)
        - textbox "Numéro de téléphone du destinataire (obligatoire)" [ref=e505]:
          - /placeholder: 77 123 45 67
          - text: "771234567"
        - paragraph [ref=e506]: Le destinataire recevra un SMS. Il devra se connecter avec ce numéro pour accepter le billet sous 48 h.
      - generic [ref=e507]:
        - paragraph [ref=e508]: Ce qui se passe ensuite
        - list [ref=e512]:
          - listitem [ref=e513]: Dès l’acceptation, un nouveau QR code est créé pour votre proche ; le vôtre ne sert plus.
          - listitem [ref=e514]: Sans acceptation sous 48 h, le billet vous revient automatiquement.
          - listitem [ref=e515]: Vous pouvez annuler le transfert tant qu’il n’est pas accepté.
      - button "Comment fonctionne le transfert ?" [ref=e516] [cursor=pointer]
    - generic [ref=e523]:
      - button "Annuler" [ref=e524] [cursor=pointer]
      - button "Envoyer le billet" [ref=e526] [cursor=pointer]
  - dialog [ref=e534]:
    - generic [ref=e535]:
      - generic [ref=e542]:
        - heading "Confirmez votre mot de passe" [level=2] [ref=e543]
        - paragraph [ref=e544]: Par sécurité, cette action demande votre mot de passe.
      - button "Fermer" [ref=e545] [cursor=pointer]
    - generic [ref=e552]:
      - generic [ref=e553]:
        - generic [ref=e554]:
          - text: Mot de passe*
          - generic [ref=e555]: (obligatoire)
        - button "Afficher le mot de passe" [ref=e557] [cursor=pointer]
      - textbox "Mot de passe (obligatoire)" [active] [ref=e562]
      - paragraph [ref=e563]: Le billet sera envoyé juste après.
    - generic [ref=e565]:
      - button "Annuler" [ref=e566] [cursor=pointer]
      - button "Confirmer" [ref=e568] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de confirmation-mot-de-passe__ordinateur__sombre.png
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