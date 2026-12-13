# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-attente — Paiement — en attente de validation chez l’opérateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-attente__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "valeur technique affichée : 27fe3e20-3082-4a3f-af71-143894b54dad — ex. texte : « 27fe3e20-3082-4a3f-af71-143894b54dad »",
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
      - generic [ref=e39]:
        - region [ref=e40]:
          - generic [ref=e42]:
            - status [ref=e49]:
              - generic [ref=e50]: En attente
              - heading "Validez le paiement" [level=1] [ref=e53]
              - paragraph [ref=e54]: Confirmez le paiement de 10 500 F CFA dans Orange Money. Cette page se met à jour automatiquement.
            - list "Étapes du paiement" [ref=e55]:
              - listitem [ref=e56]:
                - generic [ref=e60]:
                  - text: Demande envoyée
                  - generic [ref=e61]: ": terminé"
              - listitem [ref=e62]:
                - generic [ref=e66]:
                  - text: Validation Orange Money
                  - generic [ref=e67]: ": en cours"
              - listitem [ref=e68]:
                - generic [ref=e72]:
                  - text: Confirmation
                  - generic [ref=e73]: ": à venir"
            - generic [ref=e74]:
              - generic [ref=e75]:
                - generic [ref=e76]: Places gardées encore
                - generic [ref=e80]: 3 h 38 min
              - paragraph [ref=e83]:
                - text: Vos places sont gardées 10 minutes. Validez le paiement sur votre téléphone avant l’échéance. Échéance à
                - time [ref=e84]: 21:00
                - text: .
            - paragraph [ref=e86]:
              - generic [ref=e89]: Validez la demande dans Orange Money, sur le téléphone du payeur.
            - region [ref=e90]:
              - heading "Ce que vous allez recevoir" [level=2] [ref=e91]
              - generic [ref=e92]:
                - generic [ref=e96]:
                  - paragraph [ref=e97]: Gala des entrepreneurs du Saloum
                  - paragraph [ref=e98]:
                    - time [ref=e99]: dim. 3 janv. 2027 à 19:30
                - generic [ref=e103]:
                  - paragraph [ref=e104]: 1 billet, avec son QR code, dans Mes billets
                  - list [ref=e105]:
                    - listitem [ref=e106]: 1 × Entrée individuelle
              - generic [ref=e107]:
                - paragraph [ref=e108]: "Dès la confirmation :"
                - list [ref=e109]:
                  - listitem [ref=e110]:
                    - generic [ref=e113]: Un SMS de confirmation au 70*****05
                  - listitem [ref=e114]:
                    - generic [ref=e118]: Une notification dans Event Village
                  - listitem [ref=e119]:
                    - generic [ref=e122]: Une notification sur votre téléphone, si vous les avez activées
              - paragraph [ref=e123]: "Gardez cette page ouverte pour suivre la confirmation. Si elle se ferme, votre achat est quand même enregistré : vous recevrez un SMS au 70*****05 et vos billets apparaîtront dans Mes billets."
            - generic [ref=e124]:
              - generic [ref=e125]:
                - term [ref=e126]: Prix
                - definition [ref=e127]: 10 000 F CFA
              - generic [ref=e128]:
                - term [ref=e129]: Frais de service
                - definition [ref=e130]: 500 F CFA
              - generic [ref=e131]:
                - term [ref=e132]: Total
                - definition [ref=e133]: 10 500 F CFA
              - generic [ref=e134]:
                - term [ref=e135]: Opérateur
                - definition [ref=e136]: Orange Money
              - generic [ref=e138]:
                - term [ref=e139]: Référence
                - definition [ref=e140]:
                  - code [ref=e141]: 27fe3e20-3082-4a3f-af71-143894b54dad
                  - button "Copier la référence du paiement" [ref=e142] [cursor=pointer]:
                    - generic [ref=e147]: Copier
            - button "Annuler ce paiement" [ref=e149] [cursor=pointer]
        - paragraph [ref=e151]:
          - generic [ref=e155]: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
  - contentinfo [ref=e157]:
    - heading "Pied de page" [level=2] [ref=e158]
    - generic [ref=e159]:
      - generic [ref=e160]:
        - paragraph [ref=e161]: Event Village
        - paragraph [ref=e162]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e163]:
        - paragraph [ref=e164]: Sortir
        - list [ref=e165]:
          - listitem [ref=e166]:
            - link "Explorer les événements" [ref=e167] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e168]:
            - link "Aujourd’hui" [ref=e169] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e170]:
            - link "Ce week-end" [ref=e171] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e172]:
            - link "Événements gratuits" [ref=e173] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e174]:
        - paragraph [ref=e175]: Services
        - list [ref=e176]:
          - listitem [ref=e177]:
            - link "Billetterie" [ref=e178] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e179]:
            - link "Salles de fête" [ref=e180] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e181]:
            - link "Restaurants et tables" [ref=e182] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e183]:
        - paragraph [ref=e184]: Mon compte
        - list [ref=e185]:
          - listitem [ref=e186]:
            - link "Mes billets" [ref=e187] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e188]:
            - link "Mes commandes" [ref=e189] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e190]:
            - link "Notifications" [ref=e191] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e192]:
            - link "Mon profil" [ref=e193] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e194]:
        - paragraph [ref=e195]: Professionnels
        - list [ref=e196]:
          - listitem [ref=e197]:
            - link "Vendre mes billets" [ref=e198] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e199]:
            - link "Proposer ma salle ou mon restaurant" [ref=e200] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e201]:
        - paragraph [ref=e202]: Event Village
        - list [ref=e203]:
          - listitem [ref=e204]:
            - link "Aide et contact" [ref=e205] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e206]:
            - link "Conditions générales" [ref=e207] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e208]:
            - link "Confidentialité" [ref=e209] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e210]:
            - link "Mentions légales" [ref=e211] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e212]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e213]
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
      |                                                                   ^ Error: contrôles bloquants de paiement-attente__ordinateur__sombre.png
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