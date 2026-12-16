# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> salles-partenaire-liste — Partenaire — mes salles (validée, en attente, refusée avec son motif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-partenaire-liste__mobile__sombre.png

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
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Mes salles" [level=1] [ref=e47]
              - paragraph [ref=e48]: 6 salles, dont 1 avec des réservations à venir.
            - generic [ref=e49]:
              - link "Recettes" [ref=e50] [cursor=pointer]:
                - /url: /partner/halls/recettes
              - link "Ajouter une salle" [ref=e56] [cursor=pointer]:
                - /url: /partner/halls/new
          - generic [ref=e60]:
            - article [ref=e61]:
              - generic [ref=e62]: Aucune photo
              - generic [ref=e69]:
                - generic [ref=e70]:
                  - generic [ref=e71]: Suspendue
                  - generic [ref=e73]: Retirée de la vente
                - generic [ref=e75]:
                  - heading "Salle B3 c8d97872" [level=2] [ref=e76]
                  - paragraph [ref=e77]: Dakar · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e78]:
                    - generic [ref=e82]: Villa c8d97872, rue des Cocotiers
                - paragraph [ref=e83]: La salle n’est plus visible. Les réservations déjà payées sont maintenues.
                - status [ref=e84]:
                  - generic [ref=e89]:
                    - paragraph [ref=e90]: Motif de l’équipe d’Event Village
                    - generic [ref=e91]: Contrôle du lot Carte B3 c8d97872
                - paragraph [ref=e93]: Aucune réservation à venir
                - generic [ref=e96]:
                  - link "Voir" [ref=e97] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4
                  - link "Modifier" [ref=e103] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4/edit
                  - link "Calendrier" [ref=e109] [cursor=pointer]:
                    - /url: /partner/halls/244ca59d-b413-4c15-ac57-590d6d1454c4#calendrier
                  - button "Remettre en vente" [ref=e114] [cursor=pointer]
                  - button "Supprimer" [ref=e116] [cursor=pointer]
            - article [ref=e122]:
              - generic [ref=e123]: Aucune photo
              - generic [ref=e130]:
                - generic [ref=e131]:
                  - generic [ref=e132]: Validée
                  - generic [ref=e134]: Retirée de la vente
                - generic [ref=e136]:
                  - heading "Salle Les Rails c8d97872" [level=2] [ref=e137]
                  - paragraph [ref=e138]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e139]:
                    - generic [ref=e143]: Avenue de la Gare c8d97872, Thiès
                - paragraph [ref=e144]: La salle est visible et peut être réservée.
                - paragraph [ref=e145]: Aucune réservation à venir
                - generic [ref=e148]:
                  - link "Voir" [ref=e149] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9
                  - link "Modifier" [ref=e155] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9/edit
                  - link "Calendrier" [ref=e161] [cursor=pointer]:
                    - /url: /partner/halls/e673cbcc-5bf1-4946-835d-f5d7878e52d9#calendrier
                  - button "Remettre en vente" [ref=e166] [cursor=pointer]
                  - button "Supprimer" [ref=e168] [cursor=pointer]
            - article [ref=e174]:
              - generic [ref=e175]: Aucune photo
              - generic [ref=e182]:
                - generic [ref=e183]:
                  - generic [ref=e184]: Validée
                  - generic [ref=e186]: Retirée de la vente
                - generic [ref=e188]:
                  - heading "Salle Teranga c8d97872" [level=2] [ref=e189]
                  - paragraph [ref=e190]: Thiès · 250 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e191]:
                    - generic [ref=e195]: Villa c8d97872, quartier Randoulène
                - paragraph [ref=e196]: La salle est visible et peut être réservée.
                - paragraph [ref=e197]: Aucune réservation à venir
                - generic [ref=e200]:
                  - link "Voir" [ref=e201] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05
                  - link "Modifier" [ref=e207] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05/edit
                  - link "Calendrier" [ref=e213] [cursor=pointer]:
                    - /url: /partner/halls/19c10dda-b448-4e0f-a615-f4aedcb0fc05#calendrier
                  - button "Remettre en vente" [ref=e218] [cursor=pointer]
                  - button "Supprimer" [ref=e220] [cursor=pointer]
            - article [ref=e226]:
              - generic [ref=e227]: Aucune photo
              - generic [ref=e234]:
                - generic [ref=e235]: Refusée
                - generic [ref=e238]:
                  - heading "Jardin de Ngor" [level=2] [ref=e239]
                  - paragraph [ref=e240]: Dakar · 120 personnes · 150 000 F CFA par jour
                  - paragraph [ref=e241]:
                    - generic [ref=e245]: Village de Ngor, près de l’embarcadère
                - paragraph [ref=e246]: Corrigez la salle puis renvoyez-la en validation.
                - status [ref=e247]:
                  - generic [ref=e252]:
                    - paragraph [ref=e253]: "Salle refusée : motif de l’équipe d’Event Village"
                    - generic [ref=e254]: Ajoutez au moins une photo de la salle et précisez l’accès des véhicules depuis la route de Ngor.
                - paragraph [ref=e256]: Aucune réservation à venir
                - generic [ref=e259]:
                  - link "Corriger et renvoyer" [ref=e260] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381/edit
                  - link "Voir" [ref=e266] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381
                  - link "Calendrier" [ref=e272] [cursor=pointer]:
                    - /url: /partner/halls/c90091e5-81da-4808-8b87-f8d447eb5381#calendrier
                  - button "Renvoyer sans modifier" [ref=e277] [cursor=pointer]
                  - button "Retirer de la vente" [ref=e283] [cursor=pointer]
                  - button "Supprimer" [ref=e285] [cursor=pointer]
            - article [ref=e291]:
              - generic [ref=e294]:
                - generic [ref=e295]: En attente de validation
                - generic [ref=e298]:
                  - heading "Espace Corniche Ouest" [level=2] [ref=e299]
                  - paragraph [ref=e300]: Dakar · 180 personnes · 280 000 F CFA par jour
                  - paragraph [ref=e301]:
                    - generic [ref=e305]: Route de la Corniche Ouest, Fann
                - paragraph [ref=e306]: L’équipe d’Event Village vérifie la salle avant de la rendre visible.
                - paragraph [ref=e307]: Aucune réservation à venir
                - generic [ref=e310]:
                  - link "Voir" [ref=e311] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df
                  - link "Modifier" [ref=e317] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df/edit
                  - link "Calendrier" [ref=e323] [cursor=pointer]:
                    - /url: /partner/halls/2f0924e8-a1ab-4e37-8537-a17e369265df#calendrier
                  - button "Retirer de la vente" [ref=e328] [cursor=pointer]
                  - button "Supprimer" [ref=e330] [cursor=pointer]
            - article [ref=e336]:
              - generic [ref=e339]:
                - generic [ref=e340]: Validée
                - generic [ref=e343]:
                  - heading "Salle des Fromagers" [level=2] [ref=e344]
                  - paragraph [ref=e345]: Dakar · 350 personnes · 450 000 F CFA par jour
                  - paragraph [ref=e346]:
                    - generic [ref=e350]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                - paragraph [ref=e351]: La salle est visible et peut être réservée.
                - paragraph [ref=e352]: 1 réservation à venir
                - generic [ref=e355]:
                  - link "Voir" [ref=e356] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a
                  - link "Modifier" [ref=e362] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a/edit
                  - link "Calendrier" [ref=e368] [cursor=pointer]:
                    - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a#calendrier
                  - button "Retirer de la vente" [ref=e373] [cursor=pointer]
                  - button "Supprimer" [ref=e375] [cursor=pointer]
            - paragraph [ref=e381]: Les coordonnées d’un client s’affichent dans le détail d’une réservation, une fois l’acompte payé.
    - navigation "Navigation rapide":
      - generic [ref=e387]:
        - link "Accueil" [ref=e388] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e395] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e399] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e407] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e411] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e416]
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
      |                                                                   ^ Error: contrôles bloquants de salles-partenaire-liste__mobile__sombre.png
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