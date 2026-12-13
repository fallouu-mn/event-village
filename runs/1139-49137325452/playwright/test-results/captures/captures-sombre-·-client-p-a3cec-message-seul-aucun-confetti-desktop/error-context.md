# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-succes-joie-reduit — Paiement — confirmé sous les yeux, « réduire les animations » : message seul, aucun confetti
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-succes-joie-reduit__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "valeur technique affichée : c65095f5-0e02-44b6-914e-c3b558ae6e18 — ex. texte : « c65095f5-0e02-44b6-914e-c3b558ae6e18 »",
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
        - button "Notifications, 13 non lues" [ref=e26] [cursor=pointer]:
          - generic [ref=e30]: "13"
        - button "Fatou Mbaye" [ref=e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=e33]: FM
    - main [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39]:
          - region [ref=e40]:
            - generic [ref=e42]:
              - status [ref=e49]:
                - generic [ref=e50]: Confirmé
                - heading "Paiement confirmé" [level=1] [ref=e53]
                - paragraph [ref=e54]: Vos 2 billets sont disponibles dans Mes billets.
              - list "Étapes du paiement" [ref=e55]:
                - listitem [ref=e56]:
                  - generic [ref=e60]:
                    - text: Demande envoyée
                    - generic [ref=e61]: ": terminé"
                - listitem [ref=e62]:
                  - generic [ref=e67]:
                    - text: Validation Orange Money
                    - generic [ref=e68]: ": terminé"
                - listitem [ref=e69]:
                  - generic [ref=e74]:
                    - text: Confirmation
                    - generic [ref=e75]: ": terminé"
              - generic [ref=e76]:
                - generic [ref=e77]:
                  - term [ref=e78]: Prix
                  - definition [ref=e79]: 10 000 F CFA
                - generic [ref=e80]:
                  - term [ref=e81]: Frais de service
                  - definition [ref=e82]: 500 F CFA
                - generic [ref=e83]:
                  - term [ref=e84]: Total payé
                  - definition [ref=e85]: 10 500 F CFA
                - generic [ref=e86]:
                  - term [ref=e87]: Opérateur
                  - definition [ref=e88]: Orange Money
                - generic [ref=e90]:
                  - term [ref=e91]: Billets émis
                  - definition [ref=e92]: "2"
                - generic [ref=e95]:
                  - term [ref=e96]: Référence
                  - definition [ref=e97]:
                    - code [ref=e98]: c65095f5-0e02-44b6-914e-c3b558ae6e18
                    - button "Copier la référence du paiement" [ref=e99] [cursor=pointer]:
                      - generic [ref=e104]: Copier
              - generic [ref=e105]:
                - link "Voir mes billets" [ref=e106] [cursor=pointer]:
                  - /url: /tickets?tab=a-venir
                - paragraph [ref=e111]:
                  - text: Redirection automatique dans 6 s.
                  - button "Rester sur cette page" [ref=e112] [cursor=pointer]
          - paragraph [ref=e113]:
            - generic [ref=e117]: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
        - generic:
          - status: C’est réservé !
  - contentinfo [ref=e119]:
    - heading "Pied de page" [level=2] [ref=e120]
    - generic [ref=e121]:
      - generic [ref=e122]:
        - paragraph [ref=e123]: Event Village
        - paragraph [ref=e124]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e125]:
        - paragraph [ref=e126]: Sortir
        - list [ref=e127]:
          - listitem [ref=e128]:
            - link "Explorer les événements" [ref=e129] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e130]:
            - link "Aujourd’hui" [ref=e131] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e132]:
            - link "Ce week-end" [ref=e133] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e134]:
            - link "Événements gratuits" [ref=e135] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e136]:
        - paragraph [ref=e137]: Services
        - list [ref=e138]:
          - listitem [ref=e139]:
            - link "Billetterie" [ref=e140] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e141]:
            - link "Salles de fête" [ref=e142] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e143]:
            - link "Restaurants et tables" [ref=e144] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e145]:
        - paragraph [ref=e146]: Mon compte
        - list [ref=e147]:
          - listitem [ref=e148]:
            - link "Mes billets" [ref=e149] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e150]:
            - link "Mes commandes" [ref=e151] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e152]:
            - link "Notifications" [ref=e153] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e154]:
            - link "Mon profil" [ref=e155] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e156]:
        - paragraph [ref=e157]: Professionnels
        - list [ref=e158]:
          - listitem [ref=e159]:
            - link "Vendre mes billets" [ref=e160] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e161]:
            - link "Proposer ma salle ou mon restaurant" [ref=e162] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e163]:
        - paragraph [ref=e164]: Event Village
        - list [ref=e165]:
          - listitem [ref=e166]:
            - link "Aide et contact" [ref=e167] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e168]:
            - link "Conditions générales" [ref=e169] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e170]:
            - link "Confidentialité" [ref=e171] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e172]:
            - link "Mentions légales" [ref=e173] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e174]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e175]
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
      |                                                                   ^ Error: contrôles bloquants de paiement-succes-joie-reduit__ordinateur__sombre.png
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