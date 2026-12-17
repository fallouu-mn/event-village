# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> aide-transfert — Mes billets — aide « Comment marche le transfert ? »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de aide-transfert__ordinateur__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core label-content-name-mismatch (serious, 1 nœud(s)) : Elements must have their visible text as part of their accessible name",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Event Village, accueil" [ref=e8] [cursor=pointer]:
            - /url: /
            - generic [ref=e9]: Event Village
          - navigation "Rubriques" [ref=e14]:
            - link "Accueil" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte Fatou Mbaye" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
            - generic [ref=e45]: Mon compte
            - generic [ref=e46]: Fatou Mbaye
    - main [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e51]:
          - generic [ref=e52]:
            - heading "Mes billets" [level=1] [ref=e53]
            - paragraph [ref=e54]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e55]:
            - link "Mes billets sans réseau" [ref=e56] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e64] [cursor=pointer]
            - link "Réserver un billet" [ref=e71] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e78]:
          - tab "À venir , 3" [selected] [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: À venir
            - generic [ref=e81]:
              - generic [ref=e82]: ","
              - text: "3"
          - tab "Passés" [ref=e83] [cursor=pointer]:
            - generic [aria-hidden] [ref=e85]: "00"
          - tab "Billets reçus, 1 à accepter" [ref=e86] [cursor=pointer]:
            - generic [aria-hidden] [ref=e87]: "1"
            - generic [ref=e88]: Billets reçus
        - status [ref=e89]: 1 billet reçu à accepter dans l’onglet « Billets reçus ».
        - tabpanel "À venir , 3" [ref=e90]:
          - region "Billets à venir" [ref=e91]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e92]':
              - listitem [ref=e93]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e95]:
                  - generic [ref=e96]:
                    - generic [ref=e97]:
                      - generic [ref=e101]:
                        - paragraph [ref=e102]:
                          - generic [ref=e103]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e104]
                        - paragraph [ref=e105]: Baobab Scène
                      - generic [ref=e106]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e107]': Valable
                        - generic [ref=e110]: Dans 30 min
                    - generic [ref=e117]:
                      - generic [ref=e118]:
                        - generic [ref=e119]:
                          - term [ref=e120]: Date
                          - definition [ref=e121]: 17 DÉC 2026
                        - generic [ref=e122]:
                          - term [ref=e123]: Heure d’accès
                          - definition [ref=e124]: 22:15
                        - generic [ref=e125]:
                          - term [ref=e126]: Lieu
                          - definition [ref=e127]: Esplanade de la Corniche Ouest
                        - generic [ref=e128]:
                          - term [ref=e129]: Prix
                          - definition [ref=e130]: 5 000 F CFA
                        - generic [ref=e131]:
                          - term [ref=e132]: Frais de service
                          - definition [ref=e133]: 250 F CFA
                      - link "Reçu" [ref=e134] [cursor=pointer]:
                        - /url: /recu/1230bf41-b340-4915-a2f8-d4a7f9908431
                      - generic [ref=e135]:
                        - button "Agrandir le QR code en plein écran" [ref=e136] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e137]
                        - paragraph [ref=e140]:
                          - generic [ref=e141]: "Numéro du billet :"
                          - text: TCK-20261217-A919C870E4
                        - paragraph [ref=e142]: Touchez le QR pour l’agrandir.
                        - generic [ref=e143]:
                          - generic [ref=e144]:
                            - generic [ref=e145]: Code renouvelé toutes les 20 s
                            - generic [ref=e147]:
                              - generic [aria-hidden] [ref=e148]: 17 s
                              - generic [ref=e149]: Nouveau code dans 17 secondes
                          - paragraph [ref=e150]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e151]:
                            - generic [ref=e156]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e158]:
                          - generic [ref=e161]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e162]:
                          - generic [ref=e166]: Billet authentique, émis par Event Village
                  - generic [ref=e167]:
                    - button "Transférer" [ref=e168] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-A919C870E4" [ref=e175] [cursor=pointer]':
                      - generic [ref=e182]:
                        - text: Plus
                        - generic [ref=e183]: ": billet TCK-20261217-A919C870E4"
              - listitem [ref=e184]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e186]:
                  - generic [ref=e187]:
                    - generic [ref=e188]:
                      - generic [ref=e192]:
                        - paragraph [ref=e193]:
                          - generic [ref=e194]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e195]
                        - paragraph [ref=e196]: Baobab Scène
                      - generic [ref=e197]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e198]': Valable
                        - generic [ref=e201]: Dans 19 h 45 min
                    - generic [ref=e208]:
                      - generic [ref=e209]:
                        - generic [ref=e210]:
                          - term [ref=e211]: Date
                          - definition [ref=e212]: 18 DÉC 2026
                        - generic [ref=e213]:
                          - term [ref=e214]: Heure d’accès
                          - definition [ref=e215]: 17:30
                        - generic [ref=e216]:
                          - term [ref=e217]: Lieu
                          - definition [ref=e218]: Place du Gouvernement
                        - generic [ref=e219]:
                          - term [ref=e220]: Prix
                          - definition [ref=e221]: 6 000 F CFA
                        - generic [ref=e222]:
                          - term [ref=e223]: Frais de service
                          - definition [ref=e224]: 300 F CFA
                      - link "Reçu" [ref=e225] [cursor=pointer]:
                        - /url: /recu/29c545b0-e1a8-416a-bddc-a0116e749e16
                      - generic [ref=e226]:
                        - button "Agrandir le QR code en plein écran" [ref=e227] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e228]
                        - paragraph [ref=e231]:
                          - generic [ref=e232]: "Numéro du billet :"
                          - text: TCK-20261217-2E58645F82
                        - paragraph [ref=e233]: Touchez le QR pour l’agrandir.
                        - generic [ref=e234]:
                          - generic [ref=e235]:
                            - generic [ref=e236]: Code renouvelé toutes les 20 s
                            - generic [ref=e238]:
                              - generic [aria-hidden] [ref=e239]: 17 s
                              - generic [ref=e240]: Nouveau code dans 17 secondes
                          - paragraph [ref=e241]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e242]:
                            - generic [ref=e247]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e249]:
                          - generic [ref=e252]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e253]:
                          - generic [ref=e257]: Billet authentique, émis par Event Village
                  - generic [ref=e258]:
                    - button "Transférer" [ref=e259] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-2E58645F82" [ref=e266] [cursor=pointer]':
                      - generic [ref=e273]:
                        - text: Plus
                        - generic [ref=e274]: ": billet TCK-20261217-2E58645F82"
              - listitem [ref=e275]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e277]:
                  - generic [ref=e278]:
                    - generic [ref=e279]:
                      - generic [ref=e283]:
                        - paragraph [ref=e284]:
                          - generic [ref=e285]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e286]
                        - paragraph [ref=e287]: Baobab Scène
                      - generic [ref=e288]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e289]': Valable
                        - generic [ref=e292]: Dans 11 jours et 20 h
                    - generic [ref=e299]:
                      - generic [ref=e300]:
                        - generic [ref=e301]:
                          - term [ref=e302]: Date
                          - definition [ref=e303]: 29 DÉC 2026
                        - generic [ref=e304]:
                          - term [ref=e305]: Heure d’accès
                          - definition [ref=e306]: 18:00
                        - generic [ref=e307]:
                          - term [ref=e308]: Lieu
                          - definition [ref=e309]: Quai des Pêcheurs
                        - generic [ref=e310]:
                          - term [ref=e311]: Prix
                          - definition [ref=e312]: 7 500 F CFA
                        - generic [ref=e313]:
                          - term [ref=e314]: Frais de service
                          - definition [ref=e315]: 375 F CFA
                      - link "Reçu" [ref=e316] [cursor=pointer]:
                        - /url: /recu/cab441b9-1361-46d9-aeb0-ed8cc8a89f64
                      - generic [ref=e317]:
                        - button "Agrandir le QR code en plein écran" [ref=e318] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e319]
                        - paragraph [ref=e322]:
                          - generic [ref=e323]: "Numéro du billet :"
                          - text: TCK-20261217-89203B026B
                        - paragraph [ref=e324]: Touchez le QR pour l’agrandir.
                        - generic [ref=e325]:
                          - generic [ref=e326]:
                            - generic [ref=e327]: Code renouvelé toutes les 20 s
                            - generic [ref=e329]:
                              - generic [aria-hidden] [ref=e330]: 17 s
                              - generic [ref=e331]: Nouveau code dans 17 secondes
                          - paragraph [ref=e332]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e333]:
                            - generic [ref=e338]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e340]:
                          - generic [ref=e344]: Disponible sans réseau à partir du lun. 28 déc. 2026 à 18:00
                        - paragraph [ref=e345]:
                          - generic [ref=e349]: Billet authentique, émis par Event Village
                  - generic [ref=e350]:
                    - button "Transférer" [ref=e351] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-89203B026B" [ref=e358] [cursor=pointer]':
                      - generic [ref=e365]:
                        - text: Plus
                        - generic [ref=e366]: ": billet TCK-20261217-89203B026B"
        - status [ref=e367]
  - contentinfo [ref=e369]:
    - heading "Pied de page" [level=2] [ref=e370]
    - generic [ref=e371]:
      - generic [ref=e372]:
        - paragraph [ref=e373]: Event Village
        - paragraph [ref=e374]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e375]:
        - paragraph [ref=e376]: Sortir
        - list [ref=e377]:
          - listitem [ref=e378]:
            - link "Explorer" [ref=e379] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e380]:
            - link "Ce week-end" [ref=e381] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e382]:
            - link "Gratuits" [ref=e383] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e384]:
        - paragraph [ref=e385]: Réserver
        - list [ref=e386]:
          - listitem [ref=e387]:
            - link "Salles de fête" [ref=e388] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e389]:
            - link "Restaurants et tables" [ref=e390] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e391]:
        - paragraph [ref=e392]: Professionnels
        - list [ref=e393]:
          - listitem [ref=e394]:
            - link "Vendre mes billets" [ref=e395] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e396]:
            - link "Proposer ma salle" [ref=e397] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e398]:
        - paragraph [ref=e399]: Aide
        - list [ref=e400]:
          - listitem [ref=e401]:
            - link "Aide et contact" [ref=e402] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e404]:
            - link "Conditions" [ref=e405] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e406]:
            - link "Confidentialité" [ref=e407] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e408]:
            - link "Mentions légales" [ref=e409] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e410]:
      - generic [ref=e411]: © Event Village 2026
  - alert [ref=e412]
  - dialog [ref=e415]:
    - generic [ref=e416]:
      - generic [ref=e422]:
        - heading "Comment marche le transfert ?" [level=2] [ref=e423]
        - paragraph [ref=e424]: Donnez un billet à un proche en trois étapes.
      - button "Fermer" [ref=e425] [cursor=pointer]
    - generic [ref=e433]:
      - region [ref=e434]:
        - heading "Les trois étapes" [level=3] [ref=e435]
        - list [ref=e436]:
          - listitem [ref=e437]:
            - generic [aria-hidden] [ref=e439]: "1"
            - paragraph [ref=e443]:
              - generic [ref=e444]: "Étape 1 :"
              - text: Indiquez le destinataire
            - paragraph [ref=e445]: Saisissez son numéro de téléphone. Le transfert est gratuit.
          - listitem [ref=e446]:
            - generic [aria-hidden] [ref=e448]: "2"
            - paragraph [ref=e453]:
              - generic [ref=e454]: "Étape 2 :"
              - text: Il est prévenu par SMS
            - paragraph [ref=e455]: Votre proche reçoit un SMS. Il se connecte avec ce numéro et accepte le billet dans « Mes billets » sous 48 heures.
          - listitem [ref=e456]:
            - generic [aria-hidden] [ref=e458]: "3"
            - paragraph [ref=e464]:
              - generic [ref=e465]: "Étape 3 :"
              - text: Le billet est à lui
            - paragraph [ref=e466]: Le billet passe sur son compte avec un nouveau code d’entrée. L’ancien code ne fonctionne plus.
      - region [ref=e467]:
        - heading "Pourquoi passer par le transfert" [level=3] [ref=e468]
        - generic [ref=e469]:
          - generic [ref=e470]:
            - paragraph [ref=e471]: "Capture d’écran : refusée"
            - paragraph [ref=e474]: "Le code change toutes les 20 secondes : une capture est refusée à l’entrée."
          - generic [ref=e475]:
            - paragraph [ref=e476]: "Transfert : accepté"
            - paragraph [ref=e480]: Votre proche présente son propre billet, à son nom de compte, depuis son téléphone.
      - region [ref=e481]:
        - heading "Questions fréquentes" [level=3] [ref=e482]
        - generic [ref=e483]:
          - group [ref=e484]:
            - generic "Mon proche doit-il avoir un compte pour recevoir le billet ?" [ref=e485] [cursor=pointer]
          - group [ref=e489]:
            - generic "Pourquoi une capture d’écran ne fonctionne-t-elle pas ?" [ref=e490] [cursor=pointer]
          - group [ref=e494]:
            - generic "Que se passe-t-il si le destinataire n’accepte pas le billet ?" [ref=e495] [cursor=pointer]
          - group [ref=e499]:
            - generic "Puis-je annuler le transfert si je me suis trompé de numéro ?" [ref=e500] [cursor=pointer]
          - group [ref=e504]:
            - generic "Puis-je télécharger le billet en PDF et l’imprimer ?" [ref=e505] [cursor=pointer]
    - button "J’ai compris" [active] [ref=e510] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de aide-transfert__ordinateur__clair.png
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