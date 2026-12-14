# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> explorer-semaine-gratuits — Explorer — filtres « Cette semaine » et « Gratuit »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de explorer-semaine-gratuits__ordinateur__sombre.png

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
        - button "Notifications" [ref=e26] [cursor=pointer]
        - button "Mon compte" [ref=e31] [cursor=pointer]
    - main [ref=e39]:
      - generic [ref=e41]:
        - region "Recherche et filtres" [ref=e42]:
          - generic [ref=e43]:
            - generic [ref=e45]:
              - generic [ref=e46]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=e48]
            - button "Filtres, 1 actif" [ref=e49] [cursor=pointer]:
              - generic [ref=e52]:
                - text: Filtres
                - generic [aria-hidden] [ref=e53]: "1"
          - generic [ref=e54]:
            - group "Date et prix" [ref=e55]:
              - button "Cette semaine" [pressed] [ref=e56] [cursor=pointer]
            - group "Catégorie" [ref=e61]:
              - button "Toutes" [pressed] [ref=e62] [cursor=pointer]
              - button "Concerts & Musique" [ref=e65] [cursor=pointer]
              - button "Festivals" [ref=e66] [cursor=pointer]
              - button "Gastronomie & Tables" [ref=e67] [cursor=pointer]
              - button "Salles & Réceptions" [ref=e68] [cursor=pointer]
            - link "Prestataires" [ref=e69] [cursor=pointer]:
              - /url: /explore/prestataires
        - region "Liste des événements" [ref=e75]:
          - generic [ref=e76]:
            - heading "Aucun événement" [level=2] [ref=e77]
            - button "Effacer les filtres" [ref=e78] [cursor=pointer]
          - generic [ref=e84]:
            - heading "Aucun événement ne correspond à votre recherche" [level=3] [ref=e85]
            - paragraph [ref=e86]: Modifiez la recherche ou les filtres pour voir plus d’événements.
            - button "Effacer les filtres" [ref=e87] [cursor=pointer]
        - button "Carte" [ref=e89] [cursor=pointer]
  - contentinfo [ref=e93]:
    - heading "Pied de page" [level=2] [ref=e94]
    - generic [ref=e95]:
      - generic [ref=e96]:
        - paragraph [ref=e97]: Event Village
        - paragraph [ref=e98]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e99]:
        - paragraph [ref=e100]: Sortir
        - list [ref=e101]:
          - listitem [ref=e102]:
            - link "Explorer les événements" [ref=e103] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e104]:
            - link "Aujourd’hui" [ref=e105] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e106]:
            - link "Ce week-end" [ref=e107] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e108]:
            - link "Événements gratuits" [ref=e109] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e110]:
        - paragraph [ref=e111]: Services
        - list [ref=e112]:
          - listitem [ref=e113]:
            - link "Billetterie" [ref=e114] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e115]:
            - link "Salles de fête" [ref=e116] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e117]:
            - link "Restaurants et tables" [ref=e118] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e119]:
        - paragraph [ref=e120]: Mon compte
        - list [ref=e121]:
          - listitem [ref=e122]:
            - link "Mes billets" [ref=e123] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e124]:
            - link "Mes commandes" [ref=e125] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e126]:
            - link "Notifications" [ref=e127] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e128]:
            - link "Mon profil" [ref=e129] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e130]:
        - paragraph [ref=e131]: Professionnels
        - list [ref=e132]:
          - listitem [ref=e133]:
            - link "Vendre mes billets" [ref=e134] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e135]:
            - link "Proposer ma salle ou mon restaurant" [ref=e136] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e137]:
        - paragraph [ref=e138]: Event Village
        - list [ref=e139]:
          - listitem [ref=e140]:
            - link "Aide et contact" [ref=e141] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e142]:
            - link "Conditions générales" [ref=e143] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e144]:
            - link "Confidentialité" [ref=e145] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e146]:
            - link "Mentions légales" [ref=e147] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e148]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e149]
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
      |                                                                   ^ Error: contrôles bloquants de explorer-semaine-gratuits__ordinateur__sombre.png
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