# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-billets-qr-grand — Mes billets — QR en grand sur fond blanc
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de mes-billets-qr-grand__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e36]:
            - generic [ref=e37]:
              - status [ref=e39]: En direct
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
            - tab "Billets reçus , 1" [ref=e72] [cursor=pointer]:
              - generic [ref=e73]: Billets reçus
              - generic [ref=e74]:
                - generic [ref=e75]: ","
                - text: "1"
          - tabpanel "À venir" [ref=e76]:
            - region "Billets à venir" [ref=e77]:
              - generic [ref=e78]:
                - paragraph [ref=e79]: Billet 1 sur 3
                - generic [ref=e80]:
                  - button "Billet précédent" [disabled] [ref=e81]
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
                          - generic [ref=e106]: Dans 40 min
                      - generic [ref=e113]:
                        - generic [ref=e114]:
                          - generic [ref=e115]:
                            - term [ref=e116]: Date
                            - definition [ref=e117]: 13 DÉC 2026
                          - generic [ref=e118]:
                            - term [ref=e119]: Heure d’accès
                            - definition [ref=e120]: 17:45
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
                          - /url: /recu/e1b84ca4-346d-4b29-9785-e606d74bc4e4
                        - generic [ref=e131]:
                          - button "Agrandir le QR code en plein écran" [ref=e132] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e133]
                          - paragraph [ref=e136]:
                            - generic [ref=e137]: "Numéro du billet :"
                            - text: TCK-20261213-EB5DCFE60C
                          - paragraph [ref=e138]: Touchez le QR pour l’agrandir.
                          - generic [ref=e139]:
                            - generic [ref=e140]:
                              - generic [ref=e141]: Code renouvelé toutes les 20 s
                              - generic [ref=e143]:
                                - generic [aria-hidden] [ref=e144]: 17 s
                                - generic [ref=e145]: Nouveau code dans 17 secondes
                            - paragraph [ref=e146]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e147]:
                              - generic [ref=e152]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e154]:
                            - generic [ref=e157]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e158]:
                            - generic [ref=e162]: Billet authentique, émis par Event Village
                    - generic [ref=e163]:
                      - button "Transférer" [ref=e164] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e170] [cursor=pointer]:
                        - generic [ref=e174]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e175] [cursor=pointer]:
                        - generic [ref=e183]: Lien
                      - button "Télécharger le billet en PDF" [ref=e184] [cursor=pointer]:
                        - generic [ref=e189]: PDF
                      - group "Ajouter à mon agenda" [ref=e190]:
                        - button "Ajouter à mon agenda" [ref=e191] [cursor=pointer]
                        - button "Google Agenda" [ref=e196] [cursor=pointer]
                      - button "Aide au transfert" [ref=e198] [cursor=pointer]
                    - dialog [ref=e204]:
                      - generic [ref=e205]:
                        - generic [ref=e206]:
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e207]
                          - paragraph [ref=e208]: Standard
                        - button "Fermer le QR en grand" [active] [ref=e209] [cursor=pointer]:
                          - img "QR d’entrée en grand" [ref=e210]
                        - generic [ref=e213]:
                          - paragraph [ref=e214]:
                            - generic [ref=e215]: "Numéro du billet :"
                            - text: TCK-20261213-EB5DCFE60C
                          - paragraph [ref=e216]: Nouveau code dans 18 s
                          - paragraph [ref=e217]: Montez la luminosité de votre téléphone pour faciliter le contrôle.
                        - button "Fermer" [ref=e218] [cursor=pointer]
                - listitem [ref=e222]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e223]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 14 DÉC 2026 · 13:00 · Place du Gouvernement Numéro du billet : TCK-20261213-FADB7D4CC2 Afficher le billet" [ref=e224] [cursor=pointer]':
                      - generic [ref=e225]:
                        - generic [ref=e226]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e227]: Concert des Lumières de Gorée
                      - generic [ref=e228]: 14 DÉC 2026 · 13:00 · Place du Gouvernement
                      - generic [ref=e229]:
                        - generic [ref=e230]: "Numéro du billet :"
                        - text: TCK-20261213-FADB7D4CC2
                      - generic [ref=e231]: Afficher le billet
                - listitem [ref=e234]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e235]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 25 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261213-A2AAA3AF85 Afficher le billet" [ref=e236] [cursor=pointer]':
                      - generic [ref=e237]:
                        - generic [ref=e238]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e239]: Festival Jazz sur le Fleuve
                      - generic [ref=e240]: 25 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e241]:
                        - generic [ref=e242]: "Numéro du billet :"
                        - text: TCK-20261213-A2AAA3AF85
                      - generic [ref=e243]: Afficher le billet
          - status [ref=e250]
    - navigation "Navigation rapide":
      - generic [ref=e251]:
        - link "Accueil" [ref=e253] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e259] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e265] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e270] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e275]: "13"
          - generic [ref=e276]:
            - text: Notifications
            - generic [ref=e277]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e278] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e285]:
    - heading "Pied de page" [level=2] [ref=e286]
    - generic [ref=e287]:
      - generic [ref=e288]:
        - paragraph [ref=e289]: Event Village
        - paragraph [ref=e290]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e291]:
        - paragraph [ref=e292]: Sortir
        - list [ref=e293]:
          - listitem [ref=e294]:
            - link "Explorer les événements" [ref=e295] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e296]:
            - link "Aujourd’hui" [ref=e297] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e298]:
            - link "Ce week-end" [ref=e299] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e300]:
            - link "Événements gratuits" [ref=e301] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e302]:
        - paragraph [ref=e303]: Services
        - list [ref=e304]:
          - listitem [ref=e305]:
            - link "Billetterie" [ref=e306] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e307]:
            - link "Salles de fête" [ref=e308] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e309]:
            - link "Restaurants et tables" [ref=e310] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e311]:
        - paragraph [ref=e312]: Mon compte
        - list [ref=e313]:
          - listitem [ref=e314]:
            - link "Mes billets" [ref=e315] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e316]:
            - link "Mes commandes" [ref=e317] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e318]:
            - link "Notifications" [ref=e319] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e320]:
            - link "Mon profil" [ref=e321] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e322]:
        - paragraph [ref=e323]: Professionnels
        - list [ref=e324]:
          - listitem [ref=e325]:
            - link "Vendre mes billets" [ref=e326] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e327]:
            - link "Proposer ma salle ou mon restaurant" [ref=e328] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e329]:
        - paragraph [ref=e330]: Event Village
        - list [ref=e331]:
          - listitem [ref=e332]:
            - link "Aide et contact" [ref=e333] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e334]:
            - link "Conditions générales" [ref=e335] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e336]:
            - link "Confidentialité" [ref=e337] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e338]:
            - link "Mentions légales" [ref=e339] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e340]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e341]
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
      |                                                                   ^ Error: contrôles bloquants de mes-billets-qr-grand__mobile__sombre.png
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