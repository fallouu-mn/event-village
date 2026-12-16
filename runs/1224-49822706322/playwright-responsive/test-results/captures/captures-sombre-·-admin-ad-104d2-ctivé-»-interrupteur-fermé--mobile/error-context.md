# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-services-desactive — Administration — services : mention « Service désactivé » (interrupteur fermé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-services-desactive__mobile__sombre.png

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
          - generic [ref=e44]:
            - link "Tableau de bord" [ref=e46] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e52]:
              - heading "Catalogues et services" [level=1] [ref=e53]
              - paragraph [ref=e54]: Vue d’ensemble, en lecture, des salles, tables et produits des partenaires.
          - status [ref=e55]:
            - generic [ref=e61]:
              - paragraph [ref=e62]: Les commandes des établissements ont leur page
              - generic [ref=e63]: "Suivi, décisions et remboursements des commandes de repas : tout se fait depuis l’écran Commandes."
            - link "Ouvrir les commandes" [ref=e65] [cursor=pointer]:
              - /url: /admin/orders
          - tablist "Catalogues" [ref=e72]:
            - tab "Événements" [ref=e73] [cursor=pointer]
            - tab "Salles de fête" [selected] [ref=e75] [cursor=pointer]
            - tab "Restaurants et tables" [ref=e77] [cursor=pointer]
            - tab "Produits et traiteurs" [ref=e79] [cursor=pointer]
          - tabpanel "Salles de fête" [ref=e81]:
            - generic [ref=e82]:
              - status [ref=e83]:
                - generic [ref=e88]:
                  - paragraph [ref=e89]: Service désactivé
                  - generic [ref=e90]: "Ce service est fermé par son interrupteur : il est masqué au public. Les données restent consultables ici."
              - list "Salles de fête" [ref=e92]:
                - listitem [ref=e93]:
                  - generic [ref=e94]: Salle B3 c8d97872
                  - generic [ref=e95]:
                    - term [ref=e96]: Partenaire
                    - definition [ref=e97]: Baobab Scène Productions
                    - term [ref=e98]: Détail
                    - definition [ref=e99]: 250 personnes
                    - term [ref=e100]: Montant
                    - definition [ref=e101]: 150 000 F CFA par jour
                    - term [ref=e102]: État
                    - definition [ref=e103]:
                      - generic [ref=e104]: Inactif
                    - term [ref=e106]: Créé le
                    - definition [ref=e107]:
                      - time [ref=e108]: 16 déc. 2026
                - listitem [ref=e109]:
                  - generic [ref=e110]: Salle Les Rails c8d97872
                  - generic [ref=e111]:
                    - term [ref=e112]: Partenaire
                    - definition [ref=e113]: Baobab Scène Productions
                    - term [ref=e114]: Détail
                    - definition [ref=e115]: 250 personnes
                    - term [ref=e116]: Montant
                    - definition [ref=e117]: 150 000 F CFA par jour
                    - term [ref=e118]: État
                    - definition [ref=e119]:
                      - generic [ref=e120]: Inactif
                    - term [ref=e122]: Créé le
                    - definition [ref=e123]:
                      - time [ref=e124]: 16 déc. 2026
                - listitem [ref=e125]:
                  - generic [ref=e126]: Salle Teranga c8d97872
                  - generic [ref=e127]:
                    - term [ref=e128]: Partenaire
                    - definition [ref=e129]: Baobab Scène Productions
                    - term [ref=e130]: Détail
                    - definition [ref=e131]: 250 personnes
                    - term [ref=e132]: Montant
                    - definition [ref=e133]: 150 000 F CFA par jour
                    - term [ref=e134]: État
                    - definition [ref=e135]:
                      - generic [ref=e136]: Inactif
                    - term [ref=e138]: Créé le
                    - definition [ref=e139]:
                      - time [ref=e140]: 16 déc. 2026
                - listitem [ref=e141]:
                  - generic [ref=e142]: Jardin de Ngor
                  - generic [ref=e143]:
                    - term [ref=e144]: Partenaire
                    - definition [ref=e145]: Baobab Scène Productions
                    - term [ref=e146]: Détail
                    - definition [ref=e147]: 120 personnes
                    - term [ref=e148]: Montant
                    - definition [ref=e149]: 150 000 F CFA par jour
                    - term [ref=e150]: État
                    - definition [ref=e151]:
                      - generic [ref=e152]: Actif
                    - term [ref=e154]: Créé le
                    - definition [ref=e155]:
                      - time [ref=e156]: 16 déc. 2026
                - listitem [ref=e157]:
                  - generic [ref=e158]: Espace Corniche Ouest
                  - generic [ref=e159]:
                    - term [ref=e160]: Partenaire
                    - definition [ref=e161]: Baobab Scène Productions
                    - term [ref=e162]: Détail
                    - definition [ref=e163]: 180 personnes
                    - term [ref=e164]: Montant
                    - definition [ref=e165]: 280 000 F CFA par jour
                    - term [ref=e166]: État
                    - definition [ref=e167]:
                      - generic [ref=e168]: Actif
                    - term [ref=e170]: Créé le
                    - definition [ref=e171]:
                      - time [ref=e172]: 16 déc. 2026
                - listitem [ref=e173]:
                  - generic [ref=e174]: Salle des Fromagers
                  - generic [ref=e175]:
                    - term [ref=e176]: Partenaire
                    - definition [ref=e177]: Baobab Scène Productions
                    - term [ref=e178]: Détail
                    - definition [ref=e179]: 350 personnes
                    - term [ref=e180]: Montant
                    - definition [ref=e181]: 450 000 F CFA par jour
                    - term [ref=e182]: État
                    - definition [ref=e183]:
                      - generic [ref=e184]: Actif
                    - term [ref=e186]: Créé le
                    - definition [ref=e187]:
                      - time [ref=e188]: 16 déc. 2026
    - navigation "Navigation rapide":
      - generic [ref=e189]:
        - link "Accueil" [ref=e190] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e197] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e201]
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
      |                                                                   ^ Error: contrôles bloquants de admin-services-desactive__mobile__sombre.png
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