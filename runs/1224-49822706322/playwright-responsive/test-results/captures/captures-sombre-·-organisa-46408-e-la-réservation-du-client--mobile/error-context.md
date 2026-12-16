# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> salles-partenaire-calendrier — Partenaire — calendrier des réservations d’une salle (mois de la réservation du client)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-partenaire-calendrier__mobile__sombre.png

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
- generic [ref=e1]:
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
            - link "Mes salles" [ref=e46] [cursor=pointer]:
              - /url: /partner/halls
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]: Validée
                - heading "Salle des Fromagers" [level=1] [ref=e56]
                - paragraph [ref=e57]: Dakar · 350 personnes
              - link "Modifier" [ref=e59] [cursor=pointer]:
                - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a/edit
          - status [ref=e65]:
            - generic [ref=e71]:
              - paragraph [ref=e72]: Validée
              - generic [ref=e73]: La salle est visible et peut être réservée.
          - generic [ref=e75]:
            - generic [ref=e76]:
              - generic [ref=e78]:
                - img "Photo principale de Salle des Fromagers" [ref=e79]
                - generic [ref=e80]: Photo principale
              - region [ref=e81]:
                - heading "Description" [level=2] [ref=e82]
                - paragraph [ref=e83]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - region [ref=e84]:
                - heading "Équipements" [level=2] [ref=e85]
                - list [ref=e86]:
                  - listitem [ref=e87]: Climatisation
                  - listitem [ref=e88]: Sonorisation
                  - listitem [ref=e89]: Scène
                  - listitem [ref=e90]: Piste de danse
                  - listitem [ref=e91]: Cuisine équipée
                  - listitem [ref=e92]: Parking surveillé
                  - listitem [ref=e93]: Groupe électrogène
                  - listitem [ref=e94]: Terrasse
            - region [ref=e95]:
              - heading "Informations clés" [level=2] [ref=e96]
              - generic [ref=e97]:
                - generic [ref=e98]:
                  - term [ref=e99]: Prix par jour
                  - definition [ref=e100]: 450 000 F CFA
                - generic [ref=e101]:
                  - term [ref=e102]: Prix par heure
                  - definition [ref=e103]: 60 000 F CFA
                - generic [ref=e104]:
                  - term [ref=e105]: Acompte
                  - definition [ref=e106]: 40 % du prix
                - generic [ref=e107]:
                  - term [ref=e108]: Capacité
                  - definition [ref=e109]: 350 personnes
                - generic [ref=e110]:
                  - term [ref=e111]: Règle d’annulation
                  - definition [ref=e112]:
                    - generic [ref=e113]: Modérée
                    - generic [ref=e114]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
                - generic [ref=e115]:
                  - term [ref=e116]: Adresse
                  - definition [ref=e117]:
                    - generic [ref=e118]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - link "Voir les recettes des salles" [ref=e123] [cursor=pointer]:
                - /url: /partner/halls/recettes
          - region [ref=e130]:
            - generic [ref=e131]:
              - heading "Calendrier des réservations" [level=2] [ref=e132]
              - button "Revenir à ce mois-ci" [ref=e133] [cursor=pointer]
            - generic [ref=e135]:
              - button "Mois précédent" [ref=e136] [cursor=pointer]
              - paragraph [ref=e140]: janvier 2027
              - button "Mois suivant" [active] [ref=e141] [cursor=pointer]
            - list "Jours réservés de janvier 2027" [ref=e146]:
              - listitem [ref=e147]:
                - button "sam. 9 janv. · 1 réservation" [ref=e148] [cursor=pointer]
            - list "Légende du calendrier" [ref=e151]:
              - listitem [ref=e152]: Jour réservé
              - listitem [ref=e154]: Réservation annulée seulement
              - listitem [ref=e156]:
                - generic [aria-hidden] [ref=e157]: "12"
                - text: Aujourd’hui
            - generic [ref=e158]:
              - heading "Réservations de janvier 2027" [level=3] [ref=e160]
              - list [ref=e161]:
                - listitem [ref=e162]:
                  - 'link "En attente de paiement n° 2A3B-0A21 Le 9 janvier 2027 Fatou Payé : 0 F CFA sur 472 500 F CFA Voir le détail" [ref=e163] [cursor=pointer]':
                    - /url: /partner/halls/reservations/2a3b0a21-6e7d-49af-9939-2c1f0b4729a3
                    - generic [ref=e164]:
                      - generic [ref=e165]:
                        - generic [ref=e166]: En attente de paiement
                        - generic [ref=e168]: n° 2A3B-0A21
                      - paragraph [ref=e169]: Le 9 janvier 2027
                      - paragraph [ref=e170]:
                        - generic [ref=e171]: Fatou
                        - generic [ref=e175]: "Payé : 0 F CFA sur 472 500 F CFA"
                    - generic [ref=e178]: Voir le détail
    - navigation "Navigation rapide":
      - generic [ref=e179]:
        - link "Accueil" [ref=e180] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e187] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e191] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e199] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e203] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e208]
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
      |                                                                   ^ Error: contrôles bloquants de salles-partenaire-calendrier__mobile__sombre.png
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