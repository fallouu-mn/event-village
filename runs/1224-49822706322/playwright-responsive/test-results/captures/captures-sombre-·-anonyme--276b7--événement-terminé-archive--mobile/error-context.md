# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> evenement-termine — Page publique — événement terminé (archive)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de evenement-termine__mobile__sombre.png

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
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
            - /url: /
            - generic [ref=e16]: Event Village
        - generic [ref=e19]:
          - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
            - generic [ref=e26]: "Mode d'affichage :"
            - generic [ref=e27]: passer en mode clair
          - button "Notifications" [ref=e34] [cursor=pointer]
          - link "Se connecter" [ref=e38] [cursor=pointer]:
            - /url: /login
    - main [ref=e43]:
      - generic [ref=e45]:
        - region [ref=e46]:
          - generic [ref=e48]:
            - link "Retour aux événements" [ref=e49] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e52]: Retour
            - generic [ref=e53]:
              - 'button "Mettre en favori : Brunch électro des Almadies" [ref=e54] [cursor=pointer]'
              - button "Partager l’événement" [ref=e57] [cursor=pointer]
          - generic [ref=e64]:
            - img "Affiche de l’événement Brunch électro des Almadies" [ref=e66]
            - generic [ref=e67]:
              - generic [ref=e68]: Concerts & Musique
              - heading "Brunch électro des Almadies" [level=1] [ref=e71]
              - paragraph [ref=e72]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e73]:
                - listitem [ref=e74]:
                  - generic [ref=e77]:
                    - generic [ref=e78]: Samedi 12 décembre 2026 à 12:00
                    - generic [ref=e79]: Jusqu’à 17:00
                - listitem [ref=e80]:
                  - generic [ref=e84]:
                    - generic [ref=e85]: Rooftop de la Pointe des Almadies
                    - generic [ref=e86]: Rooftop de la Pointe des Almadies, Dakar · Dakar
        - generic [ref=e88]:
          - status [ref=e89]:
            - generic [ref=e94]:
              - paragraph [ref=e95]: Événement terminé
              - paragraph [ref=e97]: Cet événement a eu lieu. La billetterie est fermée.
          - generic [ref=e98]:
            - article [ref=e99]:
              - list "Infos de l’événement" [ref=e100]:
                - listitem [ref=e101]:
                  - generic [ref=e105]:
                    - paragraph [ref=e106]: Billet dans l’application
                    - paragraph [ref=e107]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e108]:
                - heading "À propos" [level=2] [ref=e109]
                - paragraph [ref=e110]: Brunch en terrasse et sets électro de l’après-midi au coucher du soleil.
              - region [ref=e111]:
                - heading "Programme" [level=2] [ref=e112]
                - list [ref=e113]:
                  - listitem [ref=e114]:
                    - generic [ref=e116]:
                      - paragraph [ref=e117]: 12:00
                      - generic [ref=e118]: Activité
                    - paragraph [ref=e120]: Brunch
                  - listitem [ref=e121]:
                    - generic [ref=e123]:
                      - paragraph [ref=e124]: 14:00
                      - generic [ref=e125]: Artiste
                    - paragraph [ref=e127]: Sets électro
                    - paragraph [ref=e128]: Collectif Almadies Sound
              - region [ref=e129]:
                - heading "Lieu et accès" [level=2] [ref=e130]
                - generic [ref=e131]:
                  - paragraph [ref=e132]: Rooftop de la Pointe des Almadies
                  - paragraph [ref=e133]: Rooftop de la Pointe des Almadies, Dakar · Dakar
                - generic [ref=e134]:
                  - img "Brunch électro des Almadies, Rooftop de la Pointe des Almadies" [ref=e141]:
                    - generic [ref=e142]: Brunch électro des Almadies
                  - button "Afficher la carte" [ref=e146] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e151] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.7444,-17.5136
                - generic [ref=e161]:
                  - generic [ref=e168]:
                    - paragraph [ref=e169]: Stationnement
                    - generic [ref=e170]: Stationnement surveillé à proximité.
                  - generic [ref=e176]:
                    - paragraph [ref=e177]: Règlement et consignes
                    - generic [ref=e178]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e179]:
                - generic [ref=e181]:
                  - paragraph [ref=e182]: Organisateur
                  - paragraph [ref=e183]: Baobab Scène
                - 'link "Voir sa page : Baobab Scène" [ref=e184] [cursor=pointer]':
                  - /url: /p/baobab-scene
                  - text: Voir sa page
                  - generic [ref=e187]: ": Baobab Scène"
              - paragraph [ref=e188]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e189] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=a2c9292f-fc2b-4da0-816a-b69899c78f6e
            - complementary [ref=e190]:
              - generic [ref=e191]:
                - generic [ref=e193]:
                  - heading "Billetterie" [level=2] [ref=e194]
                  - paragraph [ref=e195]: La vente de billets est fermée pour cet événement.
                - list "Catégories de billets" [ref=e196]:
                  - listitem [ref=e197]:
                    - generic [ref=e200]:
                      - heading "Brunch" [level=3] [ref=e201]
                      - paragraph [ref=e202]: 15 000 F CFA
                      - paragraph [ref=e203]: Frais de service en plus
                      - paragraph [ref=e204]: Brunch et accès à la terrasse.
                - link "Voir d’autres événements" [ref=e205] [cursor=pointer]:
                  - /url: /explore
  - contentinfo [ref=e212]:
    - heading "Pied de page" [level=2] [ref=e213]
    - navigation "Aide" [ref=e215]:
      - list [ref=e216]:
        - listitem [ref=e217]:
          - link "Aide" [ref=e218] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e220]:
          - link "Conditions" [ref=e221] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e222]:
          - link "Confidentialité" [ref=e223] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e224]:
          - link "Mentions légales" [ref=e225] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e226]:
      - generic [ref=e227]: © Event Village 2026
  - alert [ref=e228]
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
      |                                                                   ^ Error: contrôles bloquants de evenement-termine__mobile__sombre.png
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