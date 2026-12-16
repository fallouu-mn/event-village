# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> org-tables-planning — Établissement — planning du jour (réservation confirmée du jour, demande à accepter en tête)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de org-tables-planning__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes établissements" [ref=e46] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]: Validé
                - heading "Le Petit Jardin" [level=1] [ref=e56]
                - paragraph [ref=e57]: Restaurant · Dakar
              - generic [ref=e58]:
                - link "Modifier" [ref=e59] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03
                - link "Plan de salle" [ref=e65] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03/plan
                - link "Fermetures" [ref=e73] [cursor=pointer]:
                  - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03/fermetures
                - link "Recettes" [ref=e80] [cursor=pointer]:
                  - /url: /partner/tables/recettes
          - generic [ref=e86]:
            - generic [ref=e87]:
              - generic [ref=e88]:
                - heading "Aujourd’hui" [level=2] [ref=e89]
                - status [ref=e90]: Mis à jour à 15 h 15
              - button "Actualiser le planning" [ref=e92] [cursor=pointer]
            - generic [ref=e99]:
              - list "Choisir le jour du planning" [ref=e100]:
                - listitem [ref=e101]:
                  - button "Hier 15 déc" [ref=e102] [cursor=pointer]:
                    - generic [ref=e103]: Hier
                    - generic [ref=e104]: "15"
                    - generic [ref=e105]: déc
                - listitem [ref=e106]:
                  - button "Aujourd’hui 16 déc" [pressed] [ref=e107] [cursor=pointer]:
                    - generic [ref=e108]: Aujourd’hui
                    - generic [ref=e109]: "16"
                    - generic [ref=e110]: déc
                - listitem [ref=e111]:
                  - button "Demain 17 déc" [ref=e112] [cursor=pointer]:
                    - generic [ref=e113]: Demain
                    - generic [ref=e114]: "17"
                    - generic [ref=e115]: déc
                - listitem [ref=e116]:
                  - button "Ven 18 déc" [ref=e117] [cursor=pointer]:
                    - generic [ref=e118]: Ven
                    - generic [ref=e119]: "18"
                    - generic [ref=e120]: déc
                - listitem [ref=e121]:
                  - button "Sam 19 déc" [ref=e122] [cursor=pointer]:
                    - generic [ref=e123]: Sam
                    - generic [ref=e124]: "19"
                    - generic [ref=e125]: déc
                - listitem [ref=e126]:
                  - button "Dim 20 déc" [ref=e127] [cursor=pointer]:
                    - generic [ref=e128]: Dim
                    - generic [ref=e129]: "20"
                    - generic [ref=e130]: déc
                - listitem [ref=e131]:
                  - button "Lun 21 déc" [ref=e132] [cursor=pointer]:
                    - generic [ref=e133]: Lun
                    - generic [ref=e134]: "21"
                    - generic [ref=e135]: déc
                - listitem [ref=e136]:
                  - button "Mar 22 déc" [ref=e137] [cursor=pointer]:
                    - generic [ref=e138]: Mar
                    - generic [ref=e139]: "22"
                    - generic [ref=e140]: déc
                - listitem [ref=e141]:
                  - button "Mer 23 déc" [ref=e142] [cursor=pointer]:
                    - generic [ref=e143]: Mer
                    - generic [ref=e144]: "23"
                    - generic [ref=e145]: déc
                - listitem [ref=e146]:
                  - button "Jeu 24 déc" [ref=e147] [cursor=pointer]:
                    - generic [ref=e148]: Jeu
                    - generic [ref=e149]: "24"
                    - generic [ref=e150]: déc
                - listitem [ref=e151]:
                  - button "Ven 25 déc" [ref=e152] [cursor=pointer]:
                    - generic [ref=e153]: Ven
                    - generic [ref=e154]: "25"
                    - generic [ref=e155]: déc
                - listitem [ref=e156]:
                  - button "Sam 26 déc" [ref=e157] [cursor=pointer]:
                    - generic [ref=e158]: Sam
                    - generic [ref=e159]: "26"
                    - generic [ref=e160]: déc
                - listitem [ref=e161]:
                  - button "Dim 27 déc" [ref=e162] [cursor=pointer]:
                    - generic [ref=e163]: Dim
                    - generic [ref=e164]: "27"
                    - generic [ref=e165]: déc
                - listitem [ref=e166]:
                  - button "Lun 28 déc" [ref=e167] [cursor=pointer]:
                    - generic [ref=e168]: Lun
                    - generic [ref=e169]: "28"
                    - generic [ref=e170]: déc
                - listitem [ref=e171]:
                  - button "Mar 29 déc" [ref=e172] [cursor=pointer]:
                    - generic [ref=e173]: Mar
                    - generic [ref=e174]: "29"
                    - generic [ref=e175]: déc
              - generic [ref=e176]:
                - generic [ref=e177]: Autre jour
                - textbox "Autre jour" [ref=e180]: 2026-12-16
          - status [ref=e181]
          - generic [ref=e182]:
            - generic [ref=e183]:
              - region [ref=e184]:
                - heading "Une demande à accepter" [level=2] [ref=e185]
                - paragraph [ref=e192]: Sans réponse avant l’heure indiquée, la demande est annulée et le client remboursé.
                - list [ref=e193]:
                  - listitem [ref=e194]:
                    - generic [ref=e195]:
                      - heading "Vendredi 18 décembre 19 h 30 · 2 personnes" [level=3] [ref=e196]:
                        - generic [ref=e197]: Vendredi 18 décembre
                        - text: 19 h 30 · 2 personnes
                      - paragraph [ref=e198]:
                        - generic [ref=e202]:
                          - text: Répondez avant 18 h 44 ·
                          - generic [ref=e203]: ","
                          - text: reste 3 h 29
                    - generic [ref=e204]:
                      - generic [ref=e205]:
                        - term [ref=e206]: "Client :"
                        - definition [ref=e207]: Fatou M.
                      - generic [ref=e208]:
                        - term [ref=e209]: "Place :"
                        - definition [ref=e210]: Table J1
                    - paragraph [ref=e211]:
                      - generic [ref=e215]: "Anniversaire de mariage : une table au calme si possible."
                    - generic [ref=e216]:
                      - button "Accepter" [ref=e217] [cursor=pointer]
                      - button "Refuser" [ref=e222] [cursor=pointer]
                      - link "Appeler +221700000105" [ref=e228] [cursor=pointer]:
                        - /url: tel:+221700000105
                      - link "Détail de la demande de Fatou M., 19 h 30" [ref=e232] [cursor=pointer]:
                        - /url: /partner/tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
                        - text: Détail
                        - generic [ref=e233]: de la demande de Fatou M., 19 h 30
              - region [ref=e236]:
                - generic [ref=e237]:
                  - heading "Réservations du jour" [level=2] [ref=e238]
                  - paragraph [ref=e239]: 1 réservation · 4 personnes
                - list "Réservations du jour, par heure" [ref=e241]:
                  - listitem [aria-hidden] [ref=e242]:
                    - generic [ref=e244]: Maintenant · 15 h 15
                  - listitem [ref=e246]:
                    - heading "18 h 1 réservation" [level=3] [ref=e247]:
                      - generic [ref=e248]: 18 h
                      - generic [ref=e250]: 1 réservation
                    - list [ref=e251]:
                      - listitem [ref=e252]:
                        - generic [ref=e253]:
                          - generic [ref=e254]:
                            - generic [ref=e255]: 18 h 45
                            - generic [ref=e256]: à 20 h 45
                          - generic [ref=e257]:
                            - generic [ref=e258]:
                              - heading "4 personnes , Fatou M." [level=3] [ref=e259]:
                                - generic [ref=e260]: 4 personnes
                                - text: ·
                                - generic [ref=e267]: ","
                                - text: Fatou M.
                              - generic [ref=e268]: Confirmée
                            - paragraph [ref=e270]: Table J3
                            - generic [ref=e271]: Table gardée jusqu’à 19 h 15
                            - paragraph [ref=e278]:
                              - generic [ref=e282]: "Déjeuner en famille : une chaise haute pour un enfant, merci."
                        - generic [ref=e283]:
                          - link "+221700000105" [ref=e284] [cursor=pointer]:
                            - /url: tel:+221700000105
                          - button "Paiement sur place" [ref=e288] [cursor=pointer]
                          - button "Annuler" [ref=e294] [cursor=pointer]
                          - link "Détail de la réservation de Fatou M. à 18 h 45" [ref=e301] [cursor=pointer]:
                            - /url: /partner/tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
                            - text: Détail
                            - generic [ref=e302]: de la réservation de Fatou M. à 18 h 45
            - complementary "Tables et réglages de l’écran" [ref=e305]:
              - region [ref=e306]:
                - generic [ref=e307]:
                  - heading "Les tables maintenant" [level=2] [ref=e308]
                  - paragraph [ref=e314]: 4 libres · 0 attendue · 0 occupée
                - list [ref=e315]:
                  - listitem [ref=e316]:
                    - generic [ref=e317]:
                      - generic [ref=e318]:
                        - generic [ref=e319]: Table J1
                        - generic [ref=e320]: Libre
                      - generic [ref=e321]: aucune autre réservation aujourd’hui
                  - listitem [ref=e322]:
                    - generic [ref=e323]:
                      - generic [ref=e324]:
                        - generic [ref=e325]: Table J2
                        - generic [ref=e326]: Libre
                      - generic [ref=e327]: aucune autre réservation aujourd’hui
                  - listitem [ref=e328]:
                    - button "Table J3 Libre prochaine réservation à 18 h 45" [ref=e329] [cursor=pointer]:
                      - generic [ref=e330]:
                        - generic [ref=e331]: Table J3
                        - generic [ref=e332]: Libre
                      - generic [ref=e333]: prochaine réservation à 18 h 45
                  - listitem [ref=e334]:
                    - generic [ref=e335]:
                      - generic [ref=e336]:
                        - generic [ref=e337]: Table J4
                        - generic [ref=e338]: Libre
                      - generic [ref=e339]: aucune autre réservation aujourd’hui
              - region [ref=e340]:
                - heading "Réglages de l’écran" [level=2] [ref=e341]
                - generic [ref=e343]:
                  - generic [ref=e344]:
                    - generic [ref=e345] [cursor=pointer]: Signal des nouvelles réservations
                    - paragraph [ref=e346]: Un petit bip à chaque nouvelle réservation, dès que vous avez touché la page une fois. Choix gardé sur cet appareil.
                  - generic [ref=e347]:
                    - generic [aria-hidden] [ref=e348]: Activé
                    - switch "Signal des nouvelles réservations" [checked] [ref=e349] [cursor=pointer]
              - paragraph [ref=e352]: "Gardez cette page ouverte pendant le service : elle se met à jour toute seule."
    - navigation "Navigation rapide":
      - generic [ref=e358]:
        - link "Accueil" [ref=e359] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e366] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e370] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e378] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e382] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e387]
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
      |                                                                   ^ Error: contrôles bloquants de org-tables-planning__mobile__sombre.png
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