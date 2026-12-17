# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> aide-transfert — Mes billets — aide « Comment marche le transfert ? »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de aide-transfert__mobile__sombre.png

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
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
              - generic [ref=e18]: Event Village
          - generic [ref=e21]:
            - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e27] [cursor=pointer]':
              - generic [ref=e28]: "Mode d'affichage :"
              - generic [ref=e29]: passer en mode clair
            - button "Notifications, 13 non lues" [ref=e36] [cursor=pointer]:
              - generic [aria-hidden] [ref=e40]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e42]: FM
      - main [ref=e44]:
        - generic [ref=e46]:
          - generic [ref=e48]:
            - generic [ref=e49]:
              - heading "Mes billets" [level=1] [ref=e50]
              - paragraph [ref=e51]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e52]:
              - link "Mes billets sans réseau" [ref=e53] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e61] [cursor=pointer]
              - link "Réserver un billet" [ref=e68] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e75]:
            - tab "À venir , 3" [selected] [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: À venir
              - generic [ref=e78]:
                - generic [ref=e79]: ","
                - text: "3"
            - tab "Passés" [ref=e80] [cursor=pointer]:
              - generic [aria-hidden] [ref=e82]: "00"
            - tab "Billets reçus, 1 à accepter" [ref=e83] [cursor=pointer]:
              - generic [aria-hidden] [ref=e84]: "1"
              - generic [ref=e85]: Billets reçus
          - status [ref=e86]: 1 billet reçu à accepter dans l’onglet « Billets reçus ».
          - tabpanel "À venir , 3" [ref=e87]:
            - region "Billets à venir" [ref=e88]:
              - generic [ref=e89]:
                - paragraph [ref=e90]: Billet 1 sur 3
                - generic [ref=e91]:
                  - button "Billet précédent" [disabled] [ref=e92]
                  - button "Billet suivant" [ref=e96] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e100]':
                - listitem [ref=e101]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]:
                        - generic [ref=e109]:
                          - paragraph [ref=e110]:
                            - generic [ref=e111]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e112]
                          - paragraph [ref=e113]: Baobab Scène
                        - generic [ref=e114]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e115]': Valable
                          - generic [ref=e118]: Dans 37 min
                      - generic [ref=e125]:
                        - generic [ref=e126]:
                          - generic [ref=e127]:
                            - term [ref=e128]: Date
                            - definition [ref=e129]: 17 DÉC 2026
                          - generic [ref=e130]:
                            - term [ref=e131]: Heure d’accès
                            - definition [ref=e132]: 22:15
                          - generic [ref=e133]:
                            - term [ref=e134]: Lieu
                            - definition [ref=e135]: Esplanade de la Corniche Ouest
                          - generic [ref=e136]:
                            - term [ref=e137]: Prix
                            - definition [ref=e138]: 5 000 F CFA
                          - generic [ref=e139]:
                            - term [ref=e140]: Frais de service
                            - definition [ref=e141]: 250 F CFA
                        - link "Reçu" [ref=e142] [cursor=pointer]:
                          - /url: /recu/1230bf41-b340-4915-a2f8-d4a7f9908431
                        - generic [ref=e143]:
                          - button "Agrandir le QR code en plein écran" [ref=e144] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e145]
                          - paragraph [ref=e148]:
                            - generic [ref=e149]: "Numéro du billet :"
                            - text: TCK-20261217-A919C870E4
                          - paragraph [ref=e150]: Touchez le QR pour l’agrandir.
                          - generic [ref=e151]:
                            - generic [ref=e152]:
                              - generic [ref=e153]: Code renouvelé toutes les 20 s
                              - generic [ref=e155]:
                                - generic [aria-hidden] [ref=e156]: 16 s
                                - generic [ref=e157]: Nouveau code dans 16 secondes
                            - paragraph [ref=e158]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e159]:
                              - generic [ref=e164]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e166]:
                            - generic [ref=e169]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e170]:
                            - generic [ref=e174]: Billet authentique, émis par Event Village
                    - generic [ref=e175]:
                      - button "Transférer" [ref=e176] [cursor=pointer]
                      - 'button "Plus : billet TCK-20261217-A919C870E4" [ref=e183] [cursor=pointer]':
                        - generic [ref=e190]:
                          - text: Plus
                          - generic [ref=e191]: ": billet TCK-20261217-A919C870E4"
                - listitem [ref=e192]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e193]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 18 DÉC 2026 · 17:30 · Place du Gouvernement Numéro du billet : TCK-20261217-2E58645F82 Afficher le billet" [ref=e194] [cursor=pointer]':
                      - generic [ref=e195]:
                        - generic [ref=e196]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e197]: Concert des Lumières de Gorée
                      - generic [ref=e198]: 18 DÉC 2026 · 17:30 · Place du Gouvernement
                      - generic [ref=e199]:
                        - generic [ref=e200]: "Numéro du billet :"
                        - text: TCK-20261217-2E58645F82
                      - generic [ref=e201]: Afficher le billet
                - listitem [ref=e204]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e205]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 29 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261217-89203B026B Afficher le billet" [ref=e206] [cursor=pointer]':
                      - generic [ref=e207]:
                        - generic [ref=e208]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e209]: Festival Jazz sur le Fleuve
                      - generic [ref=e210]: 29 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e211]:
                        - generic [ref=e212]: "Numéro du billet :"
                        - text: TCK-20261217-89203B026B
                      - generic [ref=e213]: Afficher le billet
          - status [ref=e220]
    - navigation "Navigation rapide":
      - generic [ref=e221]:
        - link "Accueil" [ref=e222] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e227] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e232] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e236] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e240] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e246]:
    - heading "Pied de page" [level=2] [ref=e247]
    - navigation "Aide" [ref=e249]:
      - list [ref=e250]:
        - listitem [ref=e251]:
          - link "Aide" [ref=e252] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e254]:
          - link "Conditions" [ref=e255] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e256]:
          - link "Confidentialité" [ref=e257] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e258]:
          - link "Mentions légales" [ref=e259] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e260]:
      - generic [ref=e261]: © Event Village 2026
  - alert [ref=e262]
  - dialog [ref=e265]:
    - generic [ref=e266]:
      - generic [ref=e272]:
        - heading "Comment marche le transfert ?" [level=2] [ref=e273]
        - paragraph [ref=e274]: Donnez un billet à un proche en trois étapes.
      - button "Fermer" [ref=e275] [cursor=pointer]
    - generic [ref=e283]:
      - region [ref=e284]:
        - heading "Les trois étapes" [level=3] [ref=e285]
        - list [ref=e286]:
          - listitem [ref=e287]:
            - generic [aria-hidden] [ref=e289]: "1"
            - paragraph [ref=e293]:
              - generic [ref=e294]: "Étape 1 :"
              - text: Indiquez le destinataire
            - paragraph [ref=e295]: Saisissez son numéro de téléphone. Le transfert est gratuit.
          - listitem [ref=e296]:
            - generic [aria-hidden] [ref=e298]: "2"
            - paragraph [ref=e303]:
              - generic [ref=e304]: "Étape 2 :"
              - text: Il est prévenu par SMS
            - paragraph [ref=e305]: Votre proche reçoit un SMS. Il se connecte avec ce numéro et accepte le billet dans « Mes billets » sous 48 heures.
          - listitem [ref=e306]:
            - generic [aria-hidden] [ref=e308]: "3"
            - paragraph [ref=e314]:
              - generic [ref=e315]: "Étape 3 :"
              - text: Le billet est à lui
            - paragraph [ref=e316]: Le billet passe sur son compte avec un nouveau code d’entrée. L’ancien code ne fonctionne plus.
      - region [ref=e317]:
        - heading "Pourquoi passer par le transfert" [level=3] [ref=e318]
        - generic [ref=e319]:
          - generic [ref=e320]:
            - paragraph [ref=e321]: "Capture d’écran : refusée"
            - paragraph [ref=e324]: "Le code change toutes les 20 secondes : une capture est refusée à l’entrée."
          - generic [ref=e325]:
            - paragraph [ref=e326]: "Transfert : accepté"
            - paragraph [ref=e330]: Votre proche présente son propre billet, à son nom de compte, depuis son téléphone.
      - region [ref=e331]:
        - heading "Questions fréquentes" [level=3] [ref=e332]
        - generic [ref=e333]:
          - group [ref=e334]:
            - generic "Mon proche doit-il avoir un compte pour recevoir le billet ?" [ref=e335] [cursor=pointer]
          - group [ref=e339]:
            - generic "Pourquoi une capture d’écran ne fonctionne-t-elle pas ?" [ref=e340] [cursor=pointer]
          - group [ref=e344]:
            - generic "Que se passe-t-il si le destinataire n’accepte pas le billet ?" [ref=e345] [cursor=pointer]
          - group [ref=e349]:
            - generic "Puis-je annuler le transfert si je me suis trompé de numéro ?" [ref=e350] [cursor=pointer]
          - group [ref=e354]:
            - generic "Puis-je télécharger le billet en PDF et l’imprimer ?" [ref=e355] [cursor=pointer]
    - button "J’ai compris" [active] [ref=e360] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de aide-transfert__mobile__sombre.png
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