# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-apercu — Pilotage — Aperçu
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-apercu__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core document-title (serious, 1 nœud(s)) : Documents must have <title> element to aid in navigation",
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
          - button "Notifications, 37 non lues" [ref=e15] [cursor=pointer]:
            - generic [aria-hidden] [ref=e19]: "37"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Mariama Ndiaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: MN
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Mes événements" [ref=e37] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e42]:
              - generic [ref=e43]:
                - generic [ref=e44]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e45]': Publié
                  - status [ref=e48]: Mis à jour à 12:20
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e50]
                - paragraph [ref=e51]:
                  - generic [ref=e52]:
                    - generic [ref=e53]: lun. 14 déc. 2026 à 13:00
                    - generic [ref=e56]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e61]:
                - link "Mettre en avant" [ref=e62] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/28af2a3e-1208-418c-889d-cdbf39681358
                - link "Modifier" [ref=e68] [cursor=pointer]:
                  - /url: /partner/events/28af2a3e-1208-418c-889d-cdbf39681358/edit
                - button "Annuler l’événement" [ref=e74] [cursor=pointer]
          - generic [ref=e80]:
            - tablist "Rubriques du pilotage" [ref=e83]:
              - tab "Aperçu" [active] [selected] [ref=e84] [cursor=pointer]
              - tab "Infos" [ref=e86] [cursor=pointer]
              - tab "Ventes" [ref=e88] [cursor=pointer]
              - tab "Invitations" [ref=e90] [cursor=pointer]
              - tab "Entrées" [ref=e92] [cursor=pointer]
              - tab "Équipe" [ref=e94] [cursor=pointer]
              - tab "Caisse" [ref=e96] [cursor=pointer]
              - tab "Clôture" [ref=e98] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e100]:
              - generic [ref=e101]:
                - region [ref=e102]:
                  - generic [ref=e104]:
                    - heading "Billetterie" [level=2] [ref=e105]
                    - paragraph [ref=e106]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e107]:
                    - generic [ref=e108]:
                      - paragraph [ref=e110]: Billets vendus
                      - paragraph [ref=e114]: "83"
                      - paragraph [ref=e115]: Toutes catégories, y compris désactivées
                    - generic [ref=e116]:
                      - paragraph [ref=e118]: Places en vente
                      - paragraph [ref=e124]: "250"
                      - paragraph [ref=e125]: Quantités mises en vente des catégories actives
                    - generic [ref=e126]:
                      - paragraph [ref=e128]: Places restantes
                      - paragraph [ref=e133]: "187"
                      - paragraph [ref=e134]: Dans les catégories actives, sans compter 2 en cours de paiement
                    - generic [ref=e135]:
                      - paragraph [ref=e137]: Invitations
                      - paragraph [ref=e143]: "0"
                      - paragraph [ref=e144]: Places offertes, comptées à part
                - region [ref=e145]:
                  - generic [ref=e147]:
                    - heading "Contrôle d’accès" [level=2] [ref=e148]
                    - paragraph [ref=e149]: Passages validés au scan et au guichet.
                  - generic [ref=e150]:
                    - generic [ref=e151]:
                      - paragraph [ref=e153]: Entrées
                      - paragraph [ref=e158]: "63"
                      - paragraph [ref=e159]: dont 17 au guichet
                    - generic [ref=e160]:
                      - paragraph [ref=e162]: Taux de présence
                      - paragraph [ref=e168]: 76 %
                      - paragraph [ref=e169]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e170]:
                  - generic [ref=e172]:
                    - heading "Recettes" [level=2] [ref=e173]
                    - paragraph [ref=e174]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e175]:
                    - generic [ref=e176]:
                      - paragraph [ref=e178]: Ventes en ligne (brut)
                      - paragraph [ref=e182]:
                        - generic [ref=e183]: 351 000 F CFA
                      - paragraph [ref=e184]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e185]:
                      - paragraph [ref=e187]: Remboursements
                      - paragraph [ref=e192]:
                        - generic [ref=e193]: 0 F CFA
                      - paragraph [ref=e194]: Billets payés en ligne puis remboursés
                    - generic [ref=e195]:
                      - paragraph [ref=e197]: Recettes nettes
                      - paragraph [ref=e201]:
                        - generic [ref=e202]: 351 000 F CFA
                      - paragraph [ref=e203]: Ventes en ligne moins les remboursements.
                    - generic [ref=e204]:
                      - paragraph [ref=e206]: Ventes en espèces
                      - paragraph [ref=e211]:
                        - generic [ref=e212]: 120 000 F CFA
                      - paragraph [ref=e213]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e214]:
                  - text: Chiffres calculés le
                  - time [ref=e215]: lun. 14 déc. 2026 à 12:20
                  - text: .
    - navigation "Navigation rapide":
      - generic [ref=e216]:
        - link "Accueil" [ref=e217] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e224] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e228] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e236] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e240] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e245]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-apercu__mobile__sombre.png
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