# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-billets-recus-refuser — Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de mes-billets-recus-refuser__mobile__sombre.png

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
            - tab "À venir , 3" [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: À venir
              - generic [ref=e78]:
                - generic [ref=e79]: ","
                - text: "3"
            - tab "Passés , 3" [ref=e80] [cursor=pointer]:
              - generic [ref=e81]: Passés
              - generic [ref=e82]:
                - generic [ref=e83]: ","
                - text: "3"
            - tab "Billets reçus, 1 à accepter" [selected] [ref=e84] [cursor=pointer]:
              - generic [aria-hidden] [ref=e85]: "1"
              - generic [ref=e86]: Billets reçus
          - status [ref=e87]
          - tabpanel "Billets reçus, 1 à accepter" [ref=e88]:
            - list [ref=e90]:
              - listitem [ref=e91]:
                - article [ref=e92]:
                  - generic [ref=e97]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e98]
                    - paragraph [ref=e99]: Envoyé par Marième N.
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - term [ref=e105]: Date
                      - definition [ref=e106]:
                        - generic [ref=e111]: mar. 29 déc. 2026 à 18:00
                    - generic [ref=e112]:
                      - term [ref=e113]: Lieu
                      - definition [ref=e114]:
                        - generic [ref=e118]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e119]:
                      - term [ref=e120]: Billet
                      - definition [ref=e121]:
                        - generic [ref=e124]: Pass soirée · 7 500 F CFA
                    - generic [ref=e125]:
                      - term [ref=e126]: Délai
                      - definition [ref=e127]:
                        - generic [ref=e131]: À accepter avant le sam. 19 déc. 2026 à 21:27
                  - generic [ref=e132]:
                    - button "Accepter le billet" [ref=e133] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e141] [cursor=pointer]:
                      - generic [ref=e147]: Refuser
          - status [ref=e148]
    - navigation "Navigation rapide":
      - generic [ref=e149]:
        - link "Accueil" [ref=e150] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e155] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e160] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e164] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e168] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e174]:
    - heading "Pied de page" [level=2] [ref=e175]
    - navigation "Aide" [ref=e177]:
      - list [ref=e178]:
        - listitem [ref=e179]:
          - link "Aide" [ref=e180] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e182]:
          - link "Conditions" [ref=e183] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e184]:
          - link "Confidentialité" [ref=e185] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e186]:
          - link "Mentions légales" [ref=e187] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e188]:
      - generic [ref=e189]: © Event Village 2026
  - alert [ref=e190]
  - alertdialog [ref=e193]:
    - generic [ref=e194]:
      - heading "Refuser ce billet ?" [level=2] [ref=e197]
      - button "Fermer" [ref=e198] [cursor=pointer]
    - paragraph [ref=e211]: Le billet pour « Festival Jazz sur le Fleuve » reste à son expéditeur, qui est prévenu. Vous ne pourrez plus l’accepter.
    - generic [ref=e212]:
      - button "Revenir" [active] [ref=e213] [cursor=pointer]
      - button "Refuser le billet" [ref=e215] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de mes-billets-recus-refuser__mobile__sombre.png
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