# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-evenements-en-attente — Administration — file de validation
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-evenements-en-attente__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 40 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "40"
            - link "Mon profil (Aïda Diallo)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AD
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e46]:
            - heading "Événements" [level=1] [ref=e47]
            - paragraph [ref=e48]: Examinez les soumissions des organisateurs, puis suivez chaque événement tout au long de son cycle de vie.
          - search "Rechercher un événement" [ref=e49]:
            - generic [ref=e50]:
              - generic [ref=e51]: Rechercher par titre
              - searchbox "Rechercher par titre" [ref=e53]
          - tablist "Statut des événements" [ref=e56]:
            - tab "En attente de validation , 4" [selected] [ref=e57] [cursor=pointer]:
              - generic [ref=e58]: En attente de validation
              - generic [ref=e59]:
                - generic [ref=e60]: ","
                - text: "4"
            - tab "Publié , 27" [ref=e61] [cursor=pointer]:
              - generic [ref=e62]: Publié
              - generic [ref=e63]:
                - generic [ref=e64]: ","
                - text: "27"
            - tab "Validé , 2" [ref=e65] [cursor=pointer]:
              - generic [ref=e66]: Validé
              - generic [ref=e67]:
                - generic [ref=e68]: ","
                - text: "2"
            - tab "Suspendu , 2" [ref=e69] [cursor=pointer]:
              - generic [ref=e70]: Suspendu
              - generic [ref=e71]:
                - generic [ref=e72]: ","
                - text: "2"
            - tab "Brouillon , 3" [ref=e73] [cursor=pointer]:
              - generic [ref=e74]: Brouillon
              - generic [ref=e75]:
                - generic [ref=e76]: ","
                - text: "3"
            - tab "Terminé , 4" [ref=e77] [cursor=pointer]:
              - generic [ref=e78]: Terminé
              - generic [ref=e79]:
                - generic [ref=e80]: ","
                - text: "4"
            - tab "Annulé , 4" [ref=e81] [cursor=pointer]:
              - generic [ref=e82]: Annulé
              - generic [ref=e83]:
                - generic [ref=e84]: ","
                - text: "4"
            - tab "Tous" [ref=e85] [cursor=pointer]
          - tabpanel "En attente de validation , 4" [ref=e87]:
            - paragraph [ref=e88]: Soumis à l’équipe Event Village, qui vérifie la fiche avant validation.
            - 'list "Événements : En attente de validation" [ref=e90]':
              - listitem [ref=e91]:
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - link "Matinée gospel et chorales" [ref=e94] [cursor=pointer]:
                      - /url: /admin/events/b77163b3-a2dd-4d6d-977f-f1152b7661b3
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e95]: En attente de validation
                  - generic [ref=e98]:
                    - generic [ref=e99]:
                      - term [ref=e100]: Organisateur
                      - definition [ref=e101]: Baobab Scène Productions
                    - generic [ref=e102]:
                      - term [ref=e103]:
                        - generic [ref=e106]: Date
                      - definition [ref=e107]: sam. 9 janv. 2027 à 10:00
                    - generic [ref=e108]:
                      - term [ref=e109]:
                        - generic [ref=e113]: Lieu
                      - definition [ref=e114]: Théâtre de verdure de Sicap, Dakar
                    - generic [ref=e115]:
                      - term [ref=e116]: Soumis le
                      - definition [ref=e117]:
                        - time [ref=e118]: mer. 16 déc. 2026 à 14:43
                  - link "Examiner la fiche" [ref=e119] [cursor=pointer]:
                    - /url: /admin/events/b77163b3-a2dd-4d6d-977f-f1152b7661b3
              - listitem [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e123]:
                    - link "Exposition-vente de l’artisanat de Thiès" [ref=e124] [cursor=pointer]:
                      - /url: /admin/events/dd3a09f2-a8ee-4bb4-b8bd-ad968693b504
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e125]: En attente de validation
                  - generic [ref=e128]:
                    - generic [ref=e129]:
                      - term [ref=e130]: Organisateur
                      - definition [ref=e131]: Atelier Petite-Côte
                    - generic [ref=e132]:
                      - term [ref=e133]:
                        - generic [ref=e136]: Date
                      - definition [ref=e137]: lun. 4 janv. 2027 à 09:00
                    - generic [ref=e138]:
                      - term [ref=e139]:
                        - generic [ref=e143]: Lieu
                      - definition [ref=e144]: Halle du Marché Moderne, Thiès
                    - generic [ref=e145]:
                      - term [ref=e146]: Soumis le
                      - definition [ref=e147]:
                        - time [ref=e148]: mer. 16 déc. 2026 à 14:43
                  - link "Examiner la fiche" [ref=e149] [cursor=pointer]:
                    - /url: /admin/events/dd3a09f2-a8ee-4bb4-b8bd-ad968693b504
              - listitem [ref=e151]:
                - generic [ref=e152]:
                  - generic [ref=e153]:
                    - link "Atelier cuisine du thiéboudienne" [ref=e154] [cursor=pointer]:
                      - /url: /admin/events/26144106-6152-4737-aab6-4124b929e570
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e155]: En attente de validation
                  - generic [ref=e158]:
                    - generic [ref=e159]:
                      - term [ref=e160]: Organisateur
                      - definition [ref=e161]: Sine-Saloum Culture & Loisirs
                    - generic [ref=e162]:
                      - term [ref=e163]:
                        - generic [ref=e166]: Date
                      - definition [ref=e167]: ven. 1 janv. 2027 à 10:00
                    - generic [ref=e168]:
                      - term [ref=e169]:
                        - generic [ref=e173]: Lieu
                      - definition [ref=e174]: Maison des Saveurs, Kaolack
                    - generic [ref=e175]:
                      - term [ref=e176]: Soumis le
                      - definition [ref=e177]:
                        - time [ref=e178]: mer. 16 déc. 2026 à 14:43
                  - link "Examiner la fiche" [ref=e179] [cursor=pointer]:
                    - /url: /admin/events/26144106-6152-4737-aab6-4124b929e570
              - listitem [ref=e181]:
                - generic [ref=e182]:
                  - generic [ref=e183]:
                    - link "Festival des musiques du Saloum" [ref=e184] [cursor=pointer]:
                      - /url: /admin/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e185]: En attente de validation
                  - generic [ref=e188]:
                    - generic [ref=e189]:
                      - term [ref=e190]: Organisateur
                      - definition [ref=e191]: Sine-Saloum Culture & Loisirs
                    - generic [ref=e192]:
                      - term [ref=e193]:
                        - generic [ref=e196]: Date
                      - definition [ref=e197]: lun. 18 janv. 2027 à 17:00
                    - generic [ref=e198]:
                      - term [ref=e199]:
                        - generic [ref=e203]: Lieu
                      - definition [ref=e204]: Parc de la Promenade, Kaolack
                    - generic [ref=e205]:
                      - term [ref=e206]: Soumis le
                      - definition [ref=e207]:
                        - time [ref=e208]: mer. 16 déc. 2026 à 14:43
                  - link "Examiner la fiche" [ref=e209] [cursor=pointer]:
                    - /url: /admin/events/f26b2d9e-c292-4fee-aeee-c143f32fbee3
    - navigation "Navigation rapide":
      - generic [ref=e211]:
        - link "Accueil" [ref=e212] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e219] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e223]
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
      |                                                                   ^ Error: contrôles bloquants de admin-evenements-en-attente__mobile__sombre.png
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