# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> salles-partenaire-reservation — Partenaire — détail d’une réservation de salle (en attente de paiement)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-partenaire-reservation__mobile__sombre.png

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
            - link "Calendrier de la salle" [ref=e46] [cursor=pointer]:
              - /url: /partner/halls/cdd93089-b649-4257-b328-1f11fb27f96a#calendrier
            - generic [ref=e52]:
              - generic [ref=e53]: En attente de paiement
              - heading "Salle des Fromagers" [level=1] [ref=e56]
              - paragraph [ref=e57]: Le 9 janvier 2027
          - status [ref=e58]:
            - generic [ref=e63]:
              - paragraph [ref=e64]: Date tenue jusqu’à 18:44 le temps du paiement
              - generic [ref=e65]: Si le client ne paie pas l’acompte d’ici là, la date redevient libre. Ses coordonnées s’affichent une fois l’acompte payé.
          - generic [ref=e66]:
            - region [ref=e67]:
              - heading "Période" [level=2] [ref=e68]
              - generic [ref=e72]:
                - generic [ref=e73]:
                  - term [ref=e74]: Numéro de réservation
                  - definition [ref=e75]: 2A3B-0A21
                - generic [ref=e76]:
                  - term [ref=e77]: Dates
                  - definition [ref=e78]: Le 9 janvier 2027
                - generic [ref=e79]:
                  - term [ref=e80]: Durée
                  - definition [ref=e81]: 1 jour
                - generic [ref=e82]:
                  - term [ref=e83]: Réservée le
                  - definition [ref=e84]: 16 décembre 2026
            - region [ref=e85]:
              - heading "Client" [level=2] [ref=e86]
              - generic [ref=e91]:
                - generic [ref=e92]:
                  - term [ref=e93]: Nom
                  - definition [ref=e94]: Fatou
                - generic [ref=e95]:
                  - term [ref=e96]: Téléphone
                  - definition [ref=e97]: Affiché une fois l’acompte payé
            - region [ref=e98]:
              - heading "Montants" [level=2] [ref=e99]
              - generic [ref=e104]:
                - generic [ref=e105]:
                  - term [ref=e106]: Prix de la salle
                  - definition [ref=e107]: 450 000 F CFA
                - generic [ref=e108]:
                  - term [ref=e109]: Frais de service d’Event Village
                  - definition [ref=e110]: 22 500 F CFA
                - generic [ref=e111]:
                  - term [ref=e112]: Total de la réservation
                  - definition [ref=e113]: 472 500 F CFA
                - generic [ref=e114]:
                  - term [ref=e115]: Déjà payé
                  - definition [ref=e116]: 0 F CFA
                - generic [ref=e117]:
                  - term [ref=e118]: Reste à payer
                  - definition [ref=e119]: 472 500 F CFA
              - paragraph [ref=e120]: Votre recette sur cette réservation est indiquée dans « Recettes », avec sa date de disponibilité.
            - region [ref=e121]:
              - heading "Règle d’annulation de cette réservation" [level=2] [ref=e122]
              - paragraph [ref=e128]: "Règle Modérée : remboursement total si le client annule au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=e129]:
              - heading "Annuler la réservation" [level=2] [ref=e130]
              - paragraph [ref=e131]: Si vous annulez, le client est remboursé en entier de ce qu’il a payé, et la date redevient libre. Le motif lui est envoyé.
              - button "Annuler la réservation" [ref=e132] [cursor=pointer]
            - link "Voir les recettes des salles" [ref=e135] [cursor=pointer]:
              - /url: /partner/halls/recettes
    - navigation "Navigation rapide":
      - generic [ref=e137]:
        - link "Accueil" [ref=e138] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e145] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e149] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e157] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e161] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e166]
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
      |                                                                   ^ Error: contrôles bloquants de salles-partenaire-reservation__mobile__sombre.png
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