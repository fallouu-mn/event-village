# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> billet-hors-ligne-disponible (service worker autorisé) >> billet-hors-ligne-disponible — Mes billets — billet disponible hors ligne (service worker actif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de billet-hors-ligne-disponible__ordinateur__sombre.png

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
- generic [active] [ref=e1]:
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
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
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
                        - generic [ref=e110]: Dans 25 min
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
                              - generic [aria-hidden] [ref=e148]: 5 s
                              - generic [ref=e149]: Nouveau code dans 5 secondes
                          - paragraph [ref=e150]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e151]:
                            - generic [ref=e156]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - generic [ref=e157]:
                          - status [ref=e158]:
                            - generic [ref=e162]: Disponible sans réseau
                          - link "Ouvrir ce billet sans réseau" [ref=e163] [cursor=pointer]:
                            - /url: /billet/hors-ligne?id=ee5aaa31-fbaf-41ed-ab99-87e10e96e74f
                        - paragraph [ref=e171]:
                          - generic [ref=e175]: Billet authentique, émis par Event Village
                  - generic [ref=e176]:
                    - button "Transférer" [ref=e177] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-A919C870E4" [ref=e184] [cursor=pointer]':
                      - generic [ref=e191]:
                        - text: Plus
                        - generic [ref=e192]: ": billet TCK-20261217-A919C870E4"
              - listitem [ref=e193]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e195]:
                  - generic [ref=e196]:
                    - generic [ref=e197]:
                      - generic [ref=e201]:
                        - paragraph [ref=e202]:
                          - generic [ref=e203]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e204]
                        - paragraph [ref=e205]: Baobab Scène
                      - generic [ref=e206]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e207]': Valable
                        - generic [ref=e210]: Dans 19 h 40 min
                    - generic [ref=e217]:
                      - generic [ref=e218]:
                        - generic [ref=e219]:
                          - term [ref=e220]: Date
                          - definition [ref=e221]: 18 DÉC 2026
                        - generic [ref=e222]:
                          - term [ref=e223]: Heure d’accès
                          - definition [ref=e224]: 17:30
                        - generic [ref=e225]:
                          - term [ref=e226]: Lieu
                          - definition [ref=e227]: Place du Gouvernement
                        - generic [ref=e228]:
                          - term [ref=e229]: Prix
                          - definition [ref=e230]: 6 000 F CFA
                        - generic [ref=e231]:
                          - term [ref=e232]: Frais de service
                          - definition [ref=e233]: 300 F CFA
                      - link "Reçu" [ref=e234] [cursor=pointer]:
                        - /url: /recu/29c545b0-e1a8-416a-bddc-a0116e749e16
                      - generic [ref=e235]:
                        - button "Agrandir le QR code en plein écran" [ref=e236] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e237]
                        - paragraph [ref=e240]:
                          - generic [ref=e241]: "Numéro du billet :"
                          - text: TCK-20261217-2E58645F82
                        - paragraph [ref=e242]: Touchez le QR pour l’agrandir.
                        - generic [ref=e243]:
                          - generic [ref=e244]:
                            - generic [ref=e245]: Code renouvelé toutes les 20 s
                            - generic [ref=e247]:
                              - generic [aria-hidden] [ref=e248]: 5 s
                              - generic [ref=e249]: Nouveau code dans 5 secondes
                          - paragraph [ref=e250]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e251]:
                            - generic [ref=e256]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - generic [ref=e257]:
                          - status [ref=e258]:
                            - generic [ref=e262]: Disponible sans réseau
                          - link "Ouvrir ce billet sans réseau" [ref=e263] [cursor=pointer]:
                            - /url: /billet/hors-ligne?id=3a6d0b49-4960-4aeb-bf23-554160db5083
                        - paragraph [ref=e271]:
                          - generic [ref=e275]: Billet authentique, émis par Event Village
                  - generic [ref=e276]:
                    - button "Transférer" [ref=e277] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-2E58645F82" [ref=e284] [cursor=pointer]':
                      - generic [ref=e291]:
                        - text: Plus
                        - generic [ref=e292]: ": billet TCK-20261217-2E58645F82"
              - listitem [ref=e293]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e295]:
                  - generic [ref=e296]:
                    - generic [ref=e297]:
                      - generic [ref=e301]:
                        - paragraph [ref=e302]:
                          - generic [ref=e303]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e304]
                        - paragraph [ref=e305]: Baobab Scène
                      - generic [ref=e306]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e307]': Valable
                        - generic [ref=e310]: Dans 11 jours et 20 h
                    - generic [ref=e317]:
                      - generic [ref=e318]:
                        - generic [ref=e319]:
                          - term [ref=e320]: Date
                          - definition [ref=e321]: 29 DÉC 2026
                        - generic [ref=e322]:
                          - term [ref=e323]: Heure d’accès
                          - definition [ref=e324]: 18:00
                        - generic [ref=e325]:
                          - term [ref=e326]: Lieu
                          - definition [ref=e327]: Quai des Pêcheurs
                        - generic [ref=e328]:
                          - term [ref=e329]: Prix
                          - definition [ref=e330]: 7 500 F CFA
                        - generic [ref=e331]:
                          - term [ref=e332]: Frais de service
                          - definition [ref=e333]: 375 F CFA
                      - link "Reçu" [ref=e334] [cursor=pointer]:
                        - /url: /recu/cab441b9-1361-46d9-aeb0-ed8cc8a89f64
                      - generic [ref=e335]:
                        - button "Agrandir le QR code en plein écran" [ref=e336] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e337]
                        - paragraph [ref=e340]:
                          - generic [ref=e341]: "Numéro du billet :"
                          - text: TCK-20261217-89203B026B
                        - paragraph [ref=e342]: Touchez le QR pour l’agrandir.
                        - generic [ref=e343]:
                          - generic [ref=e344]:
                            - generic [ref=e345]: Code renouvelé toutes les 20 s
                            - generic [ref=e347]:
                              - generic [aria-hidden] [ref=e348]: 5 s
                              - generic [ref=e349]: Nouveau code dans 5 secondes
                          - paragraph [ref=e350]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e351]:
                            - generic [ref=e356]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e358]:
                          - generic [ref=e362]: Disponible sans réseau à partir du lun. 28 déc. 2026 à 18:00
                        - paragraph [ref=e363]:
                          - generic [ref=e367]: Billet authentique, émis par Event Village
                  - generic [ref=e368]:
                    - button "Transférer" [ref=e369] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-89203B026B" [ref=e376] [cursor=pointer]':
                      - generic [ref=e383]:
                        - text: Plus
                        - generic [ref=e384]: ": billet TCK-20261217-89203B026B"
        - status [ref=e385]
  - contentinfo [ref=e387]:
    - heading "Pied de page" [level=2] [ref=e388]
    - generic [ref=e389]:
      - generic [ref=e390]:
        - paragraph [ref=e391]: Event Village
        - paragraph [ref=e392]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e393]:
        - paragraph [ref=e394]: Sortir
        - list [ref=e395]:
          - listitem [ref=e396]:
            - link "Explorer" [ref=e397] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e398]:
            - link "Ce week-end" [ref=e399] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e400]:
            - link "Gratuits" [ref=e401] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e402]:
        - paragraph [ref=e403]: Réserver
        - list [ref=e404]:
          - listitem [ref=e405]:
            - link "Salles de fête" [ref=e406] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e407]:
            - link "Restaurants et tables" [ref=e408] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e409]:
        - paragraph [ref=e410]: Professionnels
        - list [ref=e411]:
          - listitem [ref=e412]:
            - link "Vendre mes billets" [ref=e413] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e414]:
            - link "Proposer ma salle" [ref=e415] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e416]:
        - paragraph [ref=e417]: Aide
        - list [ref=e418]:
          - listitem [ref=e419]:
            - link "Aide et contact" [ref=e420] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e422]:
            - link "Conditions" [ref=e423] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e424]:
            - link "Confidentialité" [ref=e425] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e426]:
            - link "Mentions légales" [ref=e427] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e428]:
      - generic [ref=e429]: © Event Village 2026
  - alert [ref=e430]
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
      |                                                                   ^ Error: contrôles bloquants de billet-hors-ligne-disponible__ordinateur__sombre.png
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