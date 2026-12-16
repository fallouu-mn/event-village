# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> inscription-code — Inscription — étape 2 : code reçu et profil (envoi du code simulé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de inscription-code__mobile__sombre.png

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
- generic [ref=e1]:
  - generic [ref=e2]:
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
        - generic [ref=e46]:
          - link "Event Village, accueil" [ref=e48] [cursor=pointer]:
            - /url: /
            - generic [ref=e49]: Event Village
          - generic [ref=e54]:
            - generic [ref=e55]: "Étape 2 sur 2 : code et profil"
            - heading "Créer un compte" [level=1] [ref=e57]
            - paragraph [ref=e58]: "Saisissez le code reçu, puis vos informations : votre compte est créé dès que le code est vérifié."
          - generic [ref=e59]:
            - list "Étapes de l’inscription" [ref=e61]:
              - listitem [ref=e62]:
                - generic [ref=e63]: Votre numéro (terminée)
              - listitem [ref=e69]:
                - generic [ref=e70]:
                  - generic [aria-hidden] [ref=e71]: "2"
                  - generic [ref=e72]: Code et profil (étape courante)
            - status [ref=e73]:
              - paragraph [ref=e80]: Code envoyé par SMS au +221771234567.
            - generic [ref=e81]:
              - generic [ref=e82]:
                - paragraph [ref=e83]: "Numéro : +221771234567"
                - button "Modifier le numéro" [ref=e84] [cursor=pointer]
              - group "Code reçu par SMS" [ref=e90]:
                - paragraph [ref=e92]: 6 chiffres, envoyés au +221771234567.
                - group "Code à 6 chiffres" [ref=e93]:
                  - textbox "Chiffre 1 sur 6" [ref=e94]
                  - textbox "Chiffre 2 sur 6" [ref=e95]
                  - textbox "Chiffre 3 sur 6" [ref=e96]
                  - textbox "Chiffre 4 sur 6" [ref=e97]
                  - textbox "Chiffre 5 sur 6" [ref=e98]
                  - textbox "Chiffre 6 sur 6" [ref=e99]
                - button "Nouveau code dans 58 s" [disabled] [ref=e101]
              - generic [ref=e107]:
                - generic [ref=e108]:
                  - generic [ref=e110]:
                    - text: Prénom*
                    - generic [ref=e111]: (obligatoire)
                  - textbox "Prénom (obligatoire)" [active] [ref=e112]:
                    - /placeholder: Moussa
                - generic [ref=e113]:
                  - generic [ref=e115]:
                    - text: Nom*
                    - generic [ref=e116]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=e117]:
                    - /placeholder: Diop
              - generic [ref=e119]:
                - generic [ref=e120]:
                  - generic [ref=e122]:
                    - text: Mot de passe*
                    - generic [ref=e123]: (obligatoire)
                  - textbox "Mot de passe (obligatoire)" [ref=e124]:
                    - /placeholder: 10 caractères au moins
                - button "Afficher le mot de passe" [ref=e125] [cursor=pointer]
              - generic [ref=e130]:
                - generic [ref=e131]: Adresse email (facultative)
                - textbox "Adresse email (facultative)" [ref=e133]:
                  - /placeholder: client@domaine.com
                - paragraph [ref=e134]: "Recommandé : recevez vos billets et confirmations par email"
              - 'button "Plus d’options : code de parrainage" [ref=e136] [cursor=pointer]'
              - group "Conditions de l’inscription" [ref=e140]:
                - generic [ref=e142] [cursor=pointer]:
                  - checkbox "J’accepte les conditions générales et j’ai lu la politique de confidentialité." [ref=e143]
                  - generic [ref=e144]:
                    - text: J’accepte les
                    - link "conditions générales" [ref=e145]:
                      - /url: /conditions
                    - text: et j’ai lu la
                    - link "politique de confidentialité" [ref=e146]:
                      - /url: /confidentialite
                    - text: .
                - generic [ref=e147] [cursor=pointer]:
                  - checkbox "J’ai 18 ans ou plus." [ref=e148]
                  - generic [ref=e149]: J’ai 18 ans ou plus.
              - generic [ref=e150] [cursor=pointer]:
                - checkbox "Recevoir aussi les rappels et nouveautés facultatifs (modifiable à tout moment dans votre profil)." [ref=e151]
                - generic [ref=e152]: Recevoir aussi les rappels et nouveautés facultatifs (modifiable à tout moment dans votre profil).
              - button "Créer mon compte" [disabled] [ref=e153]
            - paragraph [ref=e159]:
              - generic [ref=e160]: Déjà un compte ?
              - link "Se connecter" [ref=e161] [cursor=pointer]:
                - /url: /login
    - navigation "Navigation rapide":
      - generic [ref=e162]:
        - link "Accueil" [ref=e163] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e168] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e173] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e177] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e181] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e187]:
    - heading "Pied de page" [level=2] [ref=e188]
    - navigation "Aide" [ref=e190]:
      - list [ref=e191]:
        - listitem [ref=e192]:
          - link "Aide" [ref=e193] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e195]:
          - link "Conditions" [ref=e196] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e197]:
          - link "Confidentialité" [ref=e198] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e199]:
          - link "Mentions légales" [ref=e200] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e201]:
      - generic [ref=e202]: © Event Village 2026
  - alert [ref=e203]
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
      |                                                                   ^ Error: contrôles bloquants de inscription-code__mobile__sombre.png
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