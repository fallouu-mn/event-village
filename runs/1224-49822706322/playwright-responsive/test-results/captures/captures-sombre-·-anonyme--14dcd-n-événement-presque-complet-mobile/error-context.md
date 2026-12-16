# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> accueil-dernieres-places — Explorer — badge « Dernières places » d’un événement presque complet
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de accueil-dernieres-places__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - generic [ref=f1e3]:
      - banner [ref=f1e4]:
        - generic [ref=f1e5]:
          - generic [ref=f1e6]:
            - button "Ouvrir le menu" [ref=f1e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=f1e15] [cursor=pointer]:
              - /url: /
              - generic [ref=f1e16]: Event Village
          - generic [ref=f1e19]:
            - button "Ouvrir la recherche" [ref=f1e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=f1e25] [cursor=pointer]':
              - generic [ref=f1e26]: "Mode d'affichage :"
              - generic [ref=f1e27]: passer en mode clair
            - button "Notifications" [ref=f1e34] [cursor=pointer]
            - link "Se connecter" [ref=f1e38] [cursor=pointer]:
              - /url: /login
      - main [ref=f1e43]:
        - generic [ref=f1e45]:
          - heading "Explorer les événements" [level=1] [ref=f1e46]
          - region "Recherche et filtres" [ref=f1e47]:
            - generic [ref=f1e48]:
              - generic [ref=f1e50]:
                - generic [ref=f1e51]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=f1e53]: Nuit du slam de Kaolack
              - button "Filtres" [ref=f1e54] [cursor=pointer]
            - generic [ref=f1e58]:
              - group "Date et prix" [ref=f1e59]:
                - button "Quand ?" [ref=f1e60] [cursor=pointer]
              - group "Catégorie" [ref=f1e63]:
                - button "Toutes" [pressed] [ref=f1e64] [cursor=pointer]
                - button "Concerts & Musique" [ref=f1e67] [cursor=pointer]
                - button "Festivals" [ref=f1e68] [cursor=pointer]
                - button "Gastronomie & Tables" [ref=f1e69] [cursor=pointer]
                - button "Salles & Réceptions" [ref=f1e70] [cursor=pointer]
              - link "Prestataires" [ref=f1e71] [cursor=pointer]:
                - /url: /explore/prestataires
          - region "Liste des événements" [ref=f1e77]:
            - generic [ref=f1e78]:
              - heading "1 événement" [level=2] [ref=f1e79]
              - button "Effacer les filtres" [ref=f1e80] [cursor=pointer]
            - list [ref=f1e86]:
              - listitem [ref=f1e87]:
                - article [ref=f1e88]:
                  - generic [ref=f1e89]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f1e90] [cursor=pointer]'
                  - generic [ref=f1e93]:
                    - paragraph [ref=f1e94]: Concerts & Musique
                    - heading [level=3] [ref=f1e95]:
                      - link "Nuit du slam de Kaolack" [ref=f1e96] [cursor=pointer]:
                        - /url: /events/f11e23d4-36b7-4c91-b8c2-34a7f75751da
                    - paragraph [ref=f1e97]:
                      - generic [ref=f1e100]: Demain · 21:00
                    - paragraph [ref=f1e101]: Commence dans 1 j 5 h
                    - paragraph [ref=f1e102]: Kaolack
                    - generic [ref=f1e103]: Dernières places
                    - paragraph [ref=f1e106]:
                      - generic [ref=f1e107]:
                        - generic [ref=f1e108]: Dès
                        - generic [ref=f1e109]: 3 000 F CFA
          - button "Carte" [ref=f1e110] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=f1e113]:
        - link "Accueil" [ref=f1e114] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=f1e119] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=f1e124] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=f1e128] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=f1e132] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=f1e138]:
    - heading "Pied de page" [level=2] [ref=f1e139]
    - navigation "Aide" [ref=f1e141]:
      - list [ref=f1e142]:
        - listitem [ref=f1e143]:
          - link "Aide" [ref=f1e144] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=f1e146]:
          - link "Conditions" [ref=f1e147] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=f1e148]:
          - link "Confidentialité" [ref=f1e149] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=f1e150]:
          - link "Mentions légales" [ref=f1e151] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=f1e152]:
      - generic [ref=f1e153]: © Event Village 2026
  - alert [ref=f1e154]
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
      |                                                                   ^ Error: contrôles bloquants de accueil-dernieres-places__mobile__sombre.png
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