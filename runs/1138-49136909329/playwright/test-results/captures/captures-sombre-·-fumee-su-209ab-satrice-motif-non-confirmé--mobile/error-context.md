# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-especes-rendues — Administration — événement annulé : « Marquer rendu » à la place de l’organisatrice, motif (non confirmé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-especes-rendues__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 65 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - button "Notifications, 65 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "65"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Elhadji SuperAdmin)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: ES
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Mes événements" [ref=e37] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e43]:
              - generic [ref=e44]:
                - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=e45]': Annulé
                - status [ref=e48]: Mis à jour à 17:09
              - heading "Croisière musicale vers Gorée" [level=1] [ref=e50]
              - paragraph [ref=e51]:
                - generic [ref=e52]:
                  - generic [ref=e53]: dim. 13 déc. 2026 à 21:00
                  - generic [ref=e56]: Embarcadère du port de Dakar, Dakar
          - region [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]:
                - heading "Remboursements" [level=2] [ref=e64]
                - paragraph [ref=e65]: Avancement des remboursements des billets payés en ligne après l’annulation.
              - button "Actualiser l’avancement des remboursements" [ref=e66] [cursor=pointer]
            - generic [ref=e73]:
              - status [ref=e74]:
                - generic [ref=e79]:
                  - paragraph [ref=e80]: "Retardé : l’équipe Event Village s’en occupe"
                  - paragraph [ref=e82]: "2 remboursements (40 950 F CFA) : versement retardé, repris par l’équipe Event Village. Rien n’est à faire de votre côté."
              - generic [ref=e83]:
                - generic [ref=e84]:
                  - paragraph [ref=e86]: Versés
                  - paragraph [ref=e91]: 85 050 F CFA
                  - paragraph [ref=e92]: 5 remboursements
                - generic [ref=e93]:
                  - paragraph [ref=e95]: En cours
                  - paragraph [ref=e100]: 31 500 F CFA
                  - paragraph [ref=e101]: 2 remboursements
                - generic [ref=e102]:
                  - paragraph [ref=e104]: En vérification
                  - paragraph [ref=e110]: 40 950 F CFA
                  - paragraph [ref=e111]: "2 remboursements : issue à confirmer auprès de l’opérateur"
                - generic [ref=e112]:
                  - paragraph [ref=e114]: À reprendre
                  - paragraph [ref=e119]: 0 F CFA
                  - paragraph [ref=e120]: 0 remboursements échoués ou bloqués, à reprendre
              - generic [ref=e121]:
                - paragraph [ref=e123]: Espèces du guichet rendues par l’organisateur
                - paragraph [ref=e128]: 0 F CFA sur 18 000 F CFA
                - paragraph [ref=e129]: 0 vente sur 1 cochée « Remboursé » (jamais remboursées par Event Village)
          - region [ref=e130]:
            - generic [ref=e131]:
              - generic [ref=e132]:
                - heading "Espèces à rembourser par l’organisateur" [level=2] [ref=e133]
                - paragraph [ref=e134]: "Ventes au guichet de cet événement annulé. Event Village ne les rembourse jamais : rendez les espèces à chaque acheteur, puis cochez « Remboursé »."
              - button "Actualiser la liste des espèces à rembourser" [ref=e135] [cursor=pointer]
            - generic [ref=e142]:
              - generic [ref=e143]:
                - generic [ref=e144]:
                  - paragraph [ref=e146]: Ventes au guichet
                  - paragraph [ref=e151]: 18 000 F CFA
                  - paragraph [ref=e152]: 1 vente à rendre en espèces
                - generic [ref=e153]:
                  - paragraph [ref=e155]: Déjà remboursé
                  - paragraph [ref=e160]: 0 F CFA
                  - paragraph [ref=e161]: 0 vente cochée « Remboursé » sur 1
              - status [ref=e162]:
                - generic [ref=e167]:
                  - paragraph [ref=e168]: À la place de l’organisatrice
                  - generic [ref=e169]: "Si l’organisatrice ne peut pas le faire, marquez rendues les espèces d’une vente avec un motif : elle en est prévenue."
              - list "Ventes au guichet à rembourser en espèces" [ref=e170]:
                - listitem [ref=e171]:
                  - generic [ref=e172]:
                    - paragraph [ref=e173]:
                      - generic [ref=e174]: Vente 59BF4824
                      - generic [ref=e175]: 18 000 F CFA
                    - paragraph [ref=e176]: 2 billets · *** ** 05
                    - paragraph [ref=e177]:
                      - text: Vendue le
                      - time [ref=e178]: dim. 13 déc. 2026 à 16:56
                      - text: par Lamine Cissé
                  - 'button "Marquer rendu : espèces de la vente 59BF4824, 18 000 F CFA" [ref=e180] [cursor=pointer]':
                    - generic [ref=e181]: Marquer rendu
          - generic [ref=e182]:
            - tablist "Rubriques du pilotage" [ref=e185]:
              - tab "Aperçu" [selected] [ref=e186] [cursor=pointer]
              - tab "Infos" [ref=e188] [cursor=pointer]
              - tab "Ventes" [ref=e190] [cursor=pointer]
              - tab "Invitations" [ref=e192] [cursor=pointer]
              - tab "Entrées" [ref=e194] [cursor=pointer]
              - tab "Équipe" [ref=e196] [cursor=pointer]
              - tab "Caisse" [ref=e198] [cursor=pointer]
              - tab "Clôture" [ref=e200] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e202]:
              - generic [ref=e203]:
                - region [ref=e204]:
                  - generic [ref=e206]:
                    - heading "Billetterie" [level=2] [ref=e207]
                    - paragraph [ref=e208]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e209]:
                    - generic [ref=e210]:
                      - paragraph [ref=e212]: Billets vendus
                      - paragraph [ref=e216]: "2"
                      - paragraph [ref=e217]: Toutes catégories, y compris désactivées
                    - generic [ref=e218]:
                      - paragraph [ref=e220]: Vente
                      - paragraph [ref=e226]: Arrêtée
                      - paragraph [ref=e227]: "Événement annulé : aucune place n’est plus proposée"
                    - generic [ref=e228]:
                      - paragraph [ref=e230]: Invitations
                      - paragraph [ref=e236]: "0"
                      - paragraph [ref=e237]: Places offertes, comptées à part
                - region [ref=e238]:
                  - generic [ref=e240]:
                    - heading "Contrôle d’accès" [level=2] [ref=e241]
                    - paragraph [ref=e242]: Passages validés au scan et au guichet.
                  - generic [ref=e243]:
                    - generic [ref=e244]:
                      - paragraph [ref=e246]: Entrées
                      - paragraph [ref=e251]: "2"
                      - paragraph [ref=e252]: dont 2 au guichet
                    - generic [ref=e253]:
                      - paragraph [ref=e255]: Taux de présence
                      - paragraph [ref=e261]: 100 %
                      - paragraph [ref=e262]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e263]:
                  - generic [ref=e265]:
                    - heading "Recettes" [level=2] [ref=e266]
                    - paragraph [ref=e267]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e268]:
                    - generic [ref=e269]:
                      - paragraph [ref=e271]: Ventes en ligne (brut)
                      - paragraph [ref=e275]:
                        - generic [ref=e276]: 150 000 F CFA
                      - paragraph [ref=e277]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e278]:
                      - paragraph [ref=e280]: Remboursements
                      - paragraph [ref=e285]:
                        - generic [ref=e286]: 150 000 F CFA
                      - paragraph [ref=e287]: Billets payés en ligne puis remboursés
                    - generic [ref=e288]:
                      - paragraph [ref=e290]: Recettes nettes
                      - paragraph [ref=e294]:
                        - generic [ref=e295]: 0 F CFA
                      - paragraph [ref=e296]: Ventes en ligne moins les remboursements.
                    - generic [ref=e297]:
                      - paragraph [ref=e299]: Ventes en espèces
                      - paragraph [ref=e304]:
                        - generic [ref=e305]: 18 000 F CFA
                      - paragraph [ref=e306]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e307]:
                  - text: Chiffres calculés le
                  - time [ref=e308]: dim. 13 déc. 2026 à 17:09
                  - text: .
    - navigation "Navigation rapide":
      - generic [ref=e309]:
        - link "Accueil" [ref=e311] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e317] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e323] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (65 nouvelles notifications)" [ref=e328] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e333]: "65"
          - generic [ref=e334]:
            - text: Notifications
            - generic [ref=e335]: (65 nouvelles notifications)
        - link "Portefeuille" [ref=e336] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e342]
  - alertdialog [ref=e345]:
    - generic [ref=e346]:
      - heading "Marquer ces espèces rendues ?" [level=2] [ref=e349]
      - button "Fermer" [ref=e350] [cursor=pointer]
    - generic [ref=e356]:
      - paragraph [ref=e361]: "Vente 59BF4824 : 18 000 F CFA. Faites-le seulement si l’argent a bien été rendu à l’acheteur. Ce marquage est définitif. L’organisatrice est prévenue (cloche, notification et email), avec votre motif ; l’acheteur ne reçoit aucun message."
      - generic [ref=e362]:
        - term [ref=e363]: Vente
        - definition [ref=e364]: 59BF4824
        - term [ref=e365]: Billets
        - definition [ref=e366]: 2 billets
        - term [ref=e367]: Acheteur
        - definition [ref=e368]: "*** ** 05"
      - generic [ref=e369]:
        - generic [ref=e371]:
          - text: Motif (obligatoire)*
          - generic [ref=e372]: (obligatoire)
        - textbox "Motif (obligatoire) (obligatoire)" [active] [ref=e373]
        - paragraph [ref=e374]: 3 caractères au moins. L’organisatrice le lit dans son avis ; il reste dans le journal.
    - generic [ref=e375]:
      - button "Pas encore" [ref=e376] [cursor=pointer]
      - button "Marquer rendu" [disabled] [ref=e378]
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
      |                                                                   ^ Error: contrôles bloquants de admin-especes-rendues__mobile__sombre.png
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