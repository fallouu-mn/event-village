# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-ma-reservation-rappel — Ma réservation de table confirmée, ouverte depuis le rappel (« Votre table vous attend »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-ma-reservation-rappel__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Mes réservations" [ref=e37] [cursor=pointer]:
              - /url: /tables/reservations
            - generic [ref=e43]:
              - generic [ref=e44]: Confirmée
              - heading "Le Petit Jardin" [level=1] [ref=e47]
              - paragraph [ref=e48]: Dimanche 13 décembre · 21 h · 4 personnes
          - region [active] [ref=e49]:
            - generic [ref=e57]:
              - heading "Votre table vous attend à 21 h" [level=2] [ref=e58]
              - paragraph [ref=e59]: Gardée jusqu’à 21 h 30 · table J3 · 4 personnes
            - generic [ref=e60]:
              - button "J’arrive" [ref=e61] [cursor=pointer]
              - button "Annuler" [ref=e66] [cursor=pointer]
            - paragraph [ref=e68]: "Un toucher sur « J’arrive » prévient l’établissement : il vous garde la table."
          - generic [ref=e69]:
            - generic [ref=e70]:
              - region "Votre table" [ref=e71]:
                - heading "Votre table" [level=2] [ref=e72]
                - list [ref=e76]:
                  - listitem [ref=e77]:
                    - generic [ref=e81]: Dimanche 13 décembre
                  - listitem [ref=e82]:
                    - generic [ref=e87]:
                      - text: 21 h à 23 h
                      - generic [ref=e88]: Table gardée jusqu’à 21 h 30 en cas de retard
                  - listitem [ref=e89]:
                    - generic [ref=e96]:
                      - text: 4 personnes
                      - generic [ref=e97]: Table J3
                  - listitem [ref=e98]:
                    - generic [ref=e102]:
                      - generic [ref=e103]: Votre demande
                      - text: "Déjeuner en famille : une chaise haute pour un enfant, merci."
              - region "L’établissement" [ref=e104]:
                - heading "L’établissement" [level=2] [ref=e105]
                - generic [ref=e112]:
                  - paragraph [ref=e113]: Le Petit Jardin
                  - paragraph [ref=e114]: Rue 10, Sicap Liberté 2, Dakar
                  - link "Voir la fiche de l’établissement" [ref=e115] [cursor=pointer]:
                    - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc
              - paragraph [ref=e116]: Réservation faite le dimanche 13 décembre.
            - complementary "Actions" [ref=e117]:
              - button "Annuler la réservation" [ref=e118] [cursor=pointer]
              - link "Réserver une autre heure" [ref=e120] [cursor=pointer]:
                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc
    - navigation "Navigation rapide":
      - generic [ref=e122]:
        - link "Accueil" [ref=e124] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e130] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e136] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e141] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e146]: "13"
          - generic [ref=e147]:
            - text: Notifications
            - generic [ref=e148]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e149] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e156]:
    - heading "Pied de page" [level=2] [ref=e157]
    - generic [ref=e158]:
      - generic [ref=e159]:
        - paragraph [ref=e160]: Event Village
        - paragraph [ref=e161]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e162]:
        - paragraph [ref=e163]: Sortir
        - list [ref=e164]:
          - listitem [ref=e165]:
            - link "Explorer les événements" [ref=e166] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e167]:
            - link "Aujourd’hui" [ref=e168] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e169]:
            - link "Ce week-end" [ref=e170] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e171]:
            - link "Événements gratuits" [ref=e172] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e173]:
        - paragraph [ref=e174]: Services
        - list [ref=e175]:
          - listitem [ref=e176]:
            - link "Billetterie" [ref=e177] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e178]:
            - link "Salles de fête" [ref=e179] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e180]:
            - link "Restaurants et tables" [ref=e181] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e182]:
        - paragraph [ref=e183]: Mon compte
        - list [ref=e184]:
          - listitem [ref=e185]:
            - link "Mes billets" [ref=e186] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e187]:
            - link "Mes commandes" [ref=e188] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e189]:
            - link "Notifications" [ref=e190] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e191]:
            - link "Mon profil" [ref=e192] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e193]:
        - paragraph [ref=e194]: Professionnels
        - list [ref=e195]:
          - listitem [ref=e196]:
            - link "Vendre mes billets" [ref=e197] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e198]:
            - link "Proposer ma salle ou mon restaurant" [ref=e199] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e200]:
        - paragraph [ref=e201]: Event Village
        - list [ref=e202]:
          - listitem [ref=e203]:
            - link "Aide et contact" [ref=e204] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e205]:
            - link "Conditions générales" [ref=e206] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e207]:
            - link "Confidentialité" [ref=e208] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e209]:
            - link "Mentions légales" [ref=e210] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e211]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e212]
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
      |                                                                   ^ Error: contrôles bloquants de tables-ma-reservation-rappel__mobile__sombre.png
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