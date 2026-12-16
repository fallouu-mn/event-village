# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-creation-verifier — Création d’un événement — Vérifier avant d’envoyer (ce qui manque)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-creation-verifier__mobile__sombre.png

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
          - link "Retour à mes événements" [ref=e46] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=e52]:
            - heading "Créer un événement" [level=1] [ref=e53]
            - paragraph [ref=e54]: L’événement est enregistré en brouillon. À la dernière étape, vérifiez-le puis envoyez-le pour validation (ou plus tard, depuis la liste de vos événements).
        - navigation "Étapes du formulaire" [ref=e55]:
          - paragraph [ref=e56]: "Dernière étape : vérifier avant d’envoyer"
          - list [ref=e57]:
            - listitem [ref=e58]:
              - 'button "Étape 1 : Informations générales (terminée)" [ref=e59] [cursor=pointer]'
            - listitem [ref=e64]:
              - 'button "Étape 2 : Programme (terminée)" [ref=e65] [cursor=pointer]'
            - listitem [ref=e70]:
              - 'button "Étape 3 : Accès et informations pratiques (terminée)" [ref=e71] [cursor=pointer]'
            - listitem [ref=e76]:
              - 'button "Étape 4 : Billetterie (terminée)" [ref=e77] [cursor=pointer]'
            - listitem [ref=e82]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif) (terminée)" [ref=e83] [cursor=pointer]'
            - listitem [ref=e88]:
              - button "Vérifier avant d’envoyer" [ref=e89] [cursor=pointer]
        - generic [ref=e95]:
          - heading "Vérifier avant d’envoyer" [active] [level=2] [ref=e96]
          - generic [ref=e97]:
            - status [ref=e98]:
              - paragraph [ref=e99]: 3 points à compléter avant d’envoyer
              - list [ref=e102]:
                - listitem [ref=e103]:
                  - button "Ajoutez une affiche à l'événement. (étape Informations)" [ref=e104] [cursor=pointer]
                - listitem [ref=e105]:
                  - button "Placez votre lieu sur la carte avant d’envoyer. (étape Accès)" [ref=e106] [cursor=pointer]
                - listitem [ref=e107]:
                  - button "Ajoutez au moins une catégorie de billets active. (étape Billets)" [ref=e108] [cursor=pointer]
            - region [ref=e109]:
              - generic [ref=e110]:
                - heading "1. Informations" [level=3] [ref=e111]
                - 'button "Modifier : Informations" [ref=e112] [cursor=pointer]':
                  - generic [ref=e117]: Modifier
              - generic [ref=e118]:
                - term [ref=e119]: Titre
                - definition [ref=e120]: Non précisé
                - term [ref=e121]: Type d’événement
                - definition [ref=e122]: Non choisi
                - term [ref=e123]: Début
                - definition [ref=e124]: Non précisé
                - term [ref=e125]: Fin
                - definition [ref=e126]: Non précisé
                - term [ref=e127]: Lieu
                - definition [ref=e128]: Non précisé, Dakar
                - term [ref=e129]: Jauge
                - definition [ref=e130]: Non précisée
                - term [ref=e131]: Affiche
                - definition [ref=e132]: Aucune affiche
            - region [ref=e133]:
              - generic [ref=e134]:
                - heading "2. Programme" [level=3] [ref=e135]
                - 'button "Modifier : Programme" [ref=e136] [cursor=pointer]':
                  - generic [ref=e141]: Modifier
              - paragraph [ref=e142]: Aucune ligne de programme (facultatif).
            - region [ref=e143]:
              - generic [ref=e144]:
                - heading "3. Accès" [level=3] [ref=e145]
                - 'button "Modifier : Accès" [ref=e146] [cursor=pointer]':
                  - generic [ref=e151]: Modifier
              - generic [ref=e152]:
                - term [ref=e153]: Repère sur la carte
                - definition [ref=e154]: Non placé
                - term [ref=e155]: Adresse précise
                - definition [ref=e156]: Non précisé
                - term [ref=e157]: Téléphone de contact
                - definition [ref=e158]: Non précisé
            - region [ref=e159]:
              - generic [ref=e160]:
                - heading "4. Billets" [level=3] [ref=e161]
                - 'button "Modifier : Billets" [ref=e162] [cursor=pointer]':
                  - generic [ref=e167]: Modifier
              - paragraph [ref=e168]: Aucune catégorie de billets.
            - region [ref=e169]:
              - generic [ref=e170]:
                - heading "5. Contrôle à l’entrée" [level=3] [ref=e171]
                - 'button "Modifier : Contrôle à l’entrée" [ref=e172] [cursor=pointer]':
                  - generic [ref=e177]: Modifier
              - paragraph [ref=e178]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
          - complementary "Mise en avant" [ref=e179]:
            - paragraph [ref=e185]:
              - generic [ref=e186]: Faites-la connaître
              - text: "Mise en avant dès 5 000 F CFA : votre sortie en tête de l’accueil pendant quelques jours. Facultatif."
            - link "Voir les formules" [ref=e187] [cursor=pointer]:
              - /url: /partner/mise-en-avant
          - generic [ref=e189]:
            - button "Envoyer pour validation" [disabled] [ref=e190]
            - button "Précédent" [ref=e196] [cursor=pointer]
            - button "Enregistrer le brouillon" [ref=e202] [cursor=pointer]
  - alert [ref=e209]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-creation-verifier__mobile__sombre.png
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