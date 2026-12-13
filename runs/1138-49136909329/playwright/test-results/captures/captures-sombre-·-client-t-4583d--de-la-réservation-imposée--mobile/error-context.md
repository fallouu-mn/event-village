# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-confirmation — Fiche d’un établissement : demande envoyée (confirmation, réponse de la réservation imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-confirmation__mobile__sombre.png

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
          - link "Tous les établissements" [ref=e35] [cursor=pointer]:
            - /url: /tables
          - generic [ref=e40]:
            - article [ref=e41]:
              - region "Photos de Le Petit Jardin" [ref=e42]:
                - img "Photo 1 sur 1 de Le Petit Jardin" [ref=e45]
              - generic [ref=e46]:
                - generic [ref=e47]: Restaurant
                - heading "Le Petit Jardin" [level=1] [ref=e49]
                - paragraph [ref=e50]:
                  - generic [ref=e54]: Rue 10, Sicap Liberté 2, Dakar
                - paragraph [ref=e55]:
                  - generic [ref=e56]: Proposé par
                  - link "Baobab Scène" [ref=e57] [cursor=pointer]:
                    - /url: /p/baobab-scene
              - list "L’essentiel" [ref=e58]:
                - listitem [ref=e59]:
                  - generic [ref=e64]:
                    - paragraph [ref=e65]: Réservation gratuite
                    - paragraph [ref=e66]: Aucun paiement pour réserver
                - listitem [ref=e67]:
                  - generic [ref=e72]:
                    - paragraph [ref=e73]: Sur acceptation
                    - paragraph [ref=e74]: L’établissement répond sous 2 h
                - listitem [ref=e75]:
                  - generic [ref=e82]:
                    - paragraph [ref=e83]: De 1 à 6 personnes
                    - paragraph [ref=e84]: Selon les tables de l’établissement
                - listitem [ref=e85]:
                  - generic [ref=e90]:
                    - paragraph [ref=e91]: Table pour 2 h
                    - paragraph [ref=e92]: Durée prévue pour votre repas ou votre soirée
              - link "Choisir mon heure et réserver" [ref=e93] [cursor=pointer]:
                - /url: "#reserver"
              - region [ref=e95]:
                - heading "À propos" [level=2] [ref=e96]
                - paragraph [ref=e97]: "Petite table de quartier sous les manguiers : cuisine maison, jus frais et pâtisseries, du petit-déjeuner au dernier service. Chaque demande est confirmée par l’équipe."
              - region [ref=e98]:
                - heading "Horaires" [level=2] [ref=e99]
                - list [ref=e100]:
                  - listitem [ref=e101]:
                    - generic [ref=e102]: Lundi
                    - generic [ref=e103]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e105]:
                    - generic [ref=e106]: Mardi
                    - generic [ref=e107]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e109]:
                    - generic [ref=e110]: Mercredi
                    - generic [ref=e111]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e113]:
                    - generic [ref=e114]: Jeudi
                    - generic [ref=e115]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e117]:
                    - generic [ref=e118]: Vendredi
                    - generic [ref=e119]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e121]:
                    - generic [ref=e122]: Samedi
                    - generic [ref=e123]: 7 h à 2 h (le lendemain)
                  - listitem [ref=e125]:
                    - generic [ref=e126]: Dimanche · aujourd’hui
                    - generic [ref=e127]: 7 h à 2 h (le lendemain)
              - region [ref=e129]:
                - heading "Adresse" [level=2] [ref=e130]
                - paragraph [ref=e131]: Rue 10, Sicap Liberté 2, Dakar
                - generic [ref=e132]:
                  - img "Le Petit Jardin, Rue 10, Sicap Liberté 2, Dakar" [ref=e139]:
                    - generic [ref=e140]: Le Petit Jardin
                  - button "Afficher la carte" [ref=e144] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e149] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.7167,-17.461
              - region [ref=e159]:
                - heading "Bon à savoir" [level=2] [ref=e160]
                - list [ref=e161]:
                  - listitem [ref=e162]:
                    - generic [ref=e167]:
                      - heading "Annulation" [level=3] [ref=e168]
                      - paragraph [ref=e169]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue, sans frais."
                  - listitem [ref=e170]:
                    - generic [ref=e175]:
                      - heading "Retard" [level=3] [ref=e176]
                      - paragraph [ref=e177]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                  - listitem [ref=e178]:
                    - generic [ref=e183]:
                      - heading "Réponse de l’établissement" [level=3] [ref=e184]
                      - paragraph [ref=e185]: L’établissement accepte ou refuse votre demande sous 2 h. Sans réponse à temps, la demande est annulée.
              - paragraph [ref=e186]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e187] [cursor=pointer]:
                  - /url: /signaler?type=VENUE&id=7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc
            - complementary [ref=e188]:
              - generic [ref=e189]:
                - generic [ref=e190]:
                  - heading "Demande envoyée" [active] [level=2] [ref=e195]
                  - paragraph [ref=e196]: L’établissement doit accepter votre demande. Vous recevez un avis dès qu’il répond.
                - generic [ref=e197]: Réponse avant 20 h 07 · reste 2 h 59
                - list [ref=e202]:
                  - listitem [ref=e203]:
                    - generic [ref=e208]: Le Petit Jardin
                  - listitem [ref=e209]:
                    - generic [ref=e214]: Vendredi 18 décembre
                  - listitem [ref=e215]:
                    - generic [ref=e220]: 12 h à 14 h
                  - listitem [ref=e221]:
                    - generic [ref=e228]: 2 personnes · table J1
                - paragraph [ref=e229]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue."
                - generic [ref=e230]:
                  - link "Voir ma réservation" [ref=e231] [cursor=pointer]:
                    - /url: /tables/reservations/00000000-0000-4000-8000-0000000011b0
                  - link "Mes réservations" [ref=e233] [cursor=pointer]:
                    - /url: /tables/reservations
    - navigation "Navigation rapide":
      - generic [ref=e235]:
        - link "Accueil" [ref=e237] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e243] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e249] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e254] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e259]: "13"
          - generic [ref=e260]:
            - text: Notifications
            - generic [ref=e261]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e262] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e269]:
    - heading "Pied de page" [level=2] [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - paragraph [ref=e273]: Event Village
        - paragraph [ref=e274]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e275]:
        - paragraph [ref=e276]: Sortir
        - list [ref=e277]:
          - listitem [ref=e278]:
            - link "Explorer les événements" [ref=e279] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e280]:
            - link "Aujourd’hui" [ref=e281] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e282]:
            - link "Ce week-end" [ref=e283] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e284]:
            - link "Événements gratuits" [ref=e285] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e286]:
        - paragraph [ref=e287]: Services
        - list [ref=e288]:
          - listitem [ref=e289]:
            - link "Billetterie" [ref=e290] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e291]:
            - link "Salles de fête" [ref=e292] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e293]:
            - link "Restaurants et tables" [ref=e294] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e295]:
        - paragraph [ref=e296]: Mon compte
        - list [ref=e297]:
          - listitem [ref=e298]:
            - link "Mes billets" [ref=e299] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e300]:
            - link "Mes commandes" [ref=e301] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e302]:
            - link "Notifications" [ref=e303] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e304]:
            - link "Mon profil" [ref=e305] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e306]:
        - paragraph [ref=e307]: Professionnels
        - list [ref=e308]:
          - listitem [ref=e309]:
            - link "Vendre mes billets" [ref=e310] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e311]:
            - link "Proposer ma salle ou mon restaurant" [ref=e312] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e313]:
        - paragraph [ref=e314]: Event Village
        - list [ref=e315]:
          - listitem [ref=e316]:
            - link "Aide et contact" [ref=e317] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e318]:
            - link "Conditions générales" [ref=e319] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e320]:
            - link "Confidentialité" [ref=e321] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e322]:
            - link "Mentions légales" [ref=e323] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e324]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e325]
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
      |                                                                   ^ Error: contrôles bloquants de tables-confirmation__mobile__sombre.png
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