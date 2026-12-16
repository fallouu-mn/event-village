# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> salles-admin-fiche — Administration — fiche d’une salle en attente de validation (décision)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-admin-fiche__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux salles" [ref=e46] [cursor=pointer]:
              - /url: /admin/halls
            - generic [ref=e52]:
              - generic [ref=e53]: En attente de validation
              - heading "Espace Corniche Ouest" [level=1] [ref=e56]
              - paragraph [ref=e57]: Baobab Scène · Dakar
          - region [ref=e58]:
            - heading "Décision" [level=2] [ref=e60]
            - paragraph [ref=e61]:
              - generic [ref=e66]:
                - text: Envoyée en validation le
                - time [ref=e67]: mer. 16 déc. 2026 à 14:44
            - generic [ref=e69]:
              - button "Valider la salle" [ref=e70] [cursor=pointer]
              - button "Refuser" [ref=e76] [cursor=pointer]
          - generic [ref=e83]:
            - generic [ref=e84]:
              - region [ref=e85]:
                - heading "Photos" [level=2] [ref=e87]
                - figure "Photo 1 sur 1 Voir en taille réelle" [ref=e89]:
                  - 'img "Espace Corniche Ouest : photo 1 sur 1" [ref=e91]'
                  - generic [ref=e92]:
                    - generic [ref=e93]: Photo 1 sur 1
                    - link "Voir en taille réelle" [ref=e94] [cursor=pointer]:
                      - /url: http://127.0.0.1:54321/storage/v1/object/public/public-images/halls/a96ce0bc-0831-4086-a9d4-4b6e82a549f1/1797432252524_55ea1e63.webp
              - region [ref=e101]:
                - heading "Description" [level=2] [ref=e103]
                - paragraph [ref=e104]: Salle vitrée face à l’océan, pour les réceptions et les cocktails jusqu’à 180 invités. Terrasse sur la mer et salon privé pour les mariés.
              - region [ref=e105]:
                - heading "Capacité, prix et conditions" [level=2] [ref=e107]
                - generic [ref=e108]:
                  - generic [ref=e109]:
                    - term [ref=e110]: Capacité
                    - definition [ref=e117]: 180 personnes
                  - generic [ref=e118]:
                    - term [ref=e119]: Prix par jour
                    - definition [ref=e124]: 280 000 F CFA
                  - generic [ref=e125]:
                    - term [ref=e126]: Prix à l’heure
                    - definition [ref=e131]: Location à l’heure non proposée
                  - generic [ref=e132]:
                    - term [ref=e133]: Acompte
                    - definition [ref=e138]: Montant fixe de 100 000 F CFA (plafonné au prix)
                - generic [ref=e139]:
                  - heading "Règle d’annulation" [level=3] [ref=e140]
                  - paragraph [ref=e141]: "Règle Souple : remboursement total si vous annulez au moins 7 jours avant la date, 50 % ensuite."
              - region [ref=e142]:
                - heading "Équipements" [level=2] [ref=e144]
                - list "Équipements de la salle" [ref=e145]:
                  - listitem [ref=e146]: Vue sur la mer
                  - listitem [ref=e147]: Climatisation
                  - listitem [ref=e148]: Terrasse
                  - listitem [ref=e149]: Salon privé
              - region [ref=e150]:
                - heading "Adresse" [level=2] [ref=e152]
                - generic [ref=e154]:
                  - term [ref=e155]: Adresse
                  - definition [ref=e160]: Route de la Corniche Ouest, Fann, Dakar
                - 'region "Carte : Espace Corniche Ouest" [ref=e162]':
                  - generic:
                    - 'img "Emplacement : Espace Corniche Ouest" [ref=e163] [cursor=pointer]'
                    - generic [ref=e164]:
                      - strong [ref=e167]: Espace Corniche Ouest
                      - button "Fermer la bulle" [ref=e169] [cursor=pointer]: ×
                  - generic:
                    - generic [ref=e170]:
                      - button "Zoom avant" [ref=e171] [cursor=pointer]: +
                      - button "Zoom arrière" [ref=e172] [cursor=pointer]: −
                    - generic [ref=e173]:
                      - text: ©
                      - link "Stadia Maps" [ref=e174] [cursor=pointer]:
                        - /url: https://stadiamaps.com/
                      - text: ©
                      - link "OpenMapTiles" [ref=e175] [cursor=pointer]:
                        - /url: https://openmaptiles.org/
                      - text: ©
                      - link "contributeurs OpenStreetMap" [ref=e176] [cursor=pointer]:
                        - /url: https://www.openstreetmap.org/copyright
            - generic [ref=e177]:
              - region [ref=e178]:
                - heading "Partenaire" [level=2] [ref=e180]
                - generic [ref=e181]:
                  - generic [ref=e182]:
                    - term [ref=e183]: Nom
                    - definition [ref=e189]:
                      - text: Baobab Scène
                      - generic [ref=e190]: Compte validé
                  - generic [ref=e193]:
                    - term [ref=e194]: Téléphone
                    - definition [ref=e198]:
                      - link "+221700000101" [ref=e199] [cursor=pointer]:
                        - /url: tel:+221700000101
                  - generic [ref=e200]:
                    - term [ref=e201]: Email
                    - definition [ref=e206]:
                      - link "mariama.ndiaye@demo.eventvillage.local" [ref=e207] [cursor=pointer]:
                        - /url: mailto:mariama.ndiaye@demo.eventvillage.local
                  - generic [ref=e208]:
                    - term [ref=e209]: Ville
                    - definition [ref=e214]: Dakar
              - region [ref=e215]:
                - heading "Réservations" [level=2] [ref=e217]
                - generic [ref=e219]:
                  - term [ref=e220]: À venir
                  - definition [ref=e226]: Aucune réservation à venir
              - region [ref=e227]:
                - heading "Historique des décisions" [level=2] [ref=e229]
                - generic [ref=e230]:
                  - generic [ref=e231]:
                    - term [ref=e232]: Créée le
                    - definition [ref=e233]:
                      - time [ref=e234]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e235]:
                    - term [ref=e236]: Envoyée en validation le
                    - definition [ref=e237]:
                      - time [ref=e238]: mer. 16 déc. 2026 à 14:44
                - paragraph [ref=e239]: Aucune décision enregistrée pour le moment.
    - navigation "Navigation rapide":
      - generic [ref=e240]:
        - link "Accueil" [ref=e241] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e248] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e252] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e259] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e263] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e267]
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
      |                                                                   ^ Error: contrôles bloquants de salles-admin-fiche__mobile__sombre.png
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