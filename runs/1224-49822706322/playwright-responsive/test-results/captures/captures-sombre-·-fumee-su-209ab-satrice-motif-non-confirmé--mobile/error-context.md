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
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes événements" [ref=e46] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e52]:
              - generic [ref=e53]:
                - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=e54]': Annulé
                - status [ref=e57]: Mis à jour à 15:17
              - heading "Croisière musicale vers Gorée" [level=1] [ref=e59]
              - paragraph [ref=e60]:
                - generic [ref=e61]:
                  - generic [ref=e62]: mer. 16 déc. 2026 à 18:45
                  - generic [ref=e65]: Embarcadère du port de Dakar, Dakar
          - region [ref=e70]:
            - generic [ref=e71]:
              - generic [ref=e72]:
                - heading "Remboursements" [level=2] [ref=e73]
                - paragraph [ref=e74]: Avancement des remboursements des billets payés en ligne après l’annulation.
              - button "Actualiser l’avancement des remboursements" [ref=e75] [cursor=pointer]
            - generic [ref=e82]:
              - status [ref=e83]:
                - generic [ref=e88]:
                  - paragraph [ref=e89]: "Retardé : l’équipe Event Village s’en occupe"
                  - paragraph [ref=e91]: "4 remboursements (69 300 F CFA) : versement retardé, repris par l’équipe Event Village. Rien n’est à faire de votre côté."
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - paragraph [ref=e95]: Versés
                  - paragraph [ref=e100]: 88 200 F CFA
                  - paragraph [ref=e101]: 5 remboursements
                - generic [ref=e102]:
                  - paragraph [ref=e104]: En cours
                  - paragraph [ref=e109]: 40 950 F CFA
                  - paragraph [ref=e110]: 2 remboursements
                - generic [ref=e111]:
                  - paragraph [ref=e113]: En vérification
                  - paragraph [ref=e119]: 28 350 F CFA
                  - paragraph [ref=e120]: "2 remboursements : issue à confirmer auprès de l’opérateur"
                - generic [ref=e121]:
                  - paragraph [ref=e123]: À reprendre
                  - paragraph [ref=e128]: 0 F CFA
                  - paragraph [ref=e129]: 0 remboursements échoués ou bloqués, à reprendre
              - generic [ref=e130]:
                - paragraph [ref=e132]: Espèces du guichet rendues par l’organisateur
                - paragraph [ref=e137]: 0 F CFA sur 18 000 F CFA
                - paragraph [ref=e138]: 0 vente sur 1 cochée « Remboursé » (jamais remboursées par Event Village)
          - region [ref=e139]:
            - generic [ref=e140]:
              - generic [ref=e141]:
                - heading "Espèces à rembourser par l’organisateur" [level=2] [ref=e142]
                - paragraph [ref=e143]: "Ventes au guichet de cet événement annulé. Event Village ne les rembourse jamais : rendez les espèces à chaque acheteur, puis cochez « Remboursé »."
              - button "Actualiser la liste des espèces à rembourser" [ref=e144] [cursor=pointer]
            - generic [ref=e151]:
              - generic [ref=e152]:
                - generic [ref=e153]:
                  - paragraph [ref=e155]: Ventes au guichet
                  - paragraph [ref=e160]: 18 000 F CFA
                  - paragraph [ref=e161]: 1 vente à rendre en espèces
                - generic [ref=e162]:
                  - paragraph [ref=e164]: Déjà remboursé
                  - paragraph [ref=e169]: 0 F CFA
                  - paragraph [ref=e170]: 0 vente cochée « Remboursé » sur 1
              - status [ref=e171]:
                - generic [ref=e176]:
                  - paragraph [ref=e177]: À la place de l’organisatrice
                  - generic [ref=e178]: "Si l’organisatrice ne peut pas le faire, marquez rendues les espèces d’une vente avec un motif : elle en est prévenue."
              - list "Ventes au guichet à rembourser en espèces" [ref=e179]:
                - listitem [ref=e180]:
                  - generic [ref=e181]:
                    - paragraph [ref=e182]:
                      - generic [ref=e183]: Vente E9FB5238
                      - generic [ref=e184]: 18 000 F CFA
                    - paragraph [ref=e185]: 2 billets · *** ** 05
                    - paragraph [ref=e186]:
                      - text: Vendue le
                      - time [ref=e187]: mer. 16 déc. 2026 à 14:44
                      - text: par Lamine Cissé
                  - 'button "Marquer rendu : espèces de la vente E9FB5238, 18 000 F CFA" [ref=e189] [cursor=pointer]':
                    - generic [ref=e190]: Marquer rendu
          - generic [ref=e191]:
            - tablist "Rubriques du pilotage" [ref=e194]:
              - tab "Aperçu" [selected] [ref=e195] [cursor=pointer]
              - tab "Infos" [ref=e197] [cursor=pointer]
              - tab "Ventes" [ref=e199] [cursor=pointer]
              - tab "Invitations" [ref=e201] [cursor=pointer]
              - tab "Entrées" [ref=e203] [cursor=pointer]
              - tab "Équipe" [ref=e205] [cursor=pointer]
              - tab "Caisse" [ref=e207] [cursor=pointer]
              - tab "Clôture" [ref=e209] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e211]:
              - generic [ref=e212]:
                - region [ref=e213]:
                  - generic [ref=e215]:
                    - heading "Billetterie" [level=2] [ref=e216]
                    - paragraph [ref=e217]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e218]:
                    - generic [ref=e219]:
                      - paragraph [ref=e221]: Billets vendus
                      - paragraph [ref=e225]: "2"
                      - paragraph [ref=e226]: Toutes catégories, y compris désactivées
                    - generic [ref=e227]:
                      - paragraph [ref=e229]: Vente
                      - paragraph [ref=e235]: Arrêtée
                      - paragraph [ref=e236]: "Événement annulé : aucune place n’est plus proposée"
                    - generic [ref=e237]:
                      - paragraph [ref=e239]: Invitations
                      - paragraph [ref=e245]: "0"
                      - paragraph [ref=e246]: Places offertes, comptées à part
                - region [ref=e247]:
                  - generic [ref=e249]:
                    - heading "Contrôle d’accès" [level=2] [ref=e250]
                    - paragraph [ref=e251]: Passages validés au scan et au guichet.
                  - generic [ref=e252]:
                    - generic [ref=e253]:
                      - paragraph [ref=e255]: Entrées
                      - paragraph [ref=e260]: "2"
                      - paragraph [ref=e261]: dont 2 au guichet
                    - generic [ref=e262]:
                      - paragraph [ref=e264]: Taux de présence
                      - paragraph [ref=e270]: 100 %
                      - paragraph [ref=e271]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e272]:
                  - generic [ref=e274]:
                    - heading "Recettes" [level=2] [ref=e275]
                    - paragraph [ref=e276]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e277]:
                    - generic [ref=e278]:
                      - paragraph [ref=e280]: Ventes en ligne (brut)
                      - paragraph [ref=e284]:
                        - generic [ref=e285]: 150 000 F CFA
                      - paragraph [ref=e286]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e287]:
                      - paragraph [ref=e289]: Remboursements
                      - paragraph [ref=e294]:
                        - generic [ref=e295]: 150 000 F CFA
                      - paragraph [ref=e296]: Billets payés en ligne puis remboursés
                    - generic [ref=e297]:
                      - paragraph [ref=e299]: Recettes nettes
                      - paragraph [ref=e303]:
                        - generic [ref=e304]: 0 F CFA
                      - paragraph [ref=e305]: Ventes en ligne moins les remboursements.
                    - generic [ref=e306]:
                      - paragraph [ref=e308]: Ventes en espèces
                      - paragraph [ref=e313]:
                        - generic [ref=e314]: 18 000 F CFA
                      - paragraph [ref=e315]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e316]:
                  - text: Chiffres calculés le
                  - time [ref=e317]: mer. 16 déc. 2026 à 15:17
                  - text: .
    - navigation "Navigation rapide":
      - generic [ref=e318]:
        - link "Accueil" [ref=e319] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e324] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e329] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e333] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e337] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e342]
  - alertdialog [ref=e345]:
    - generic [ref=e346]:
      - heading "Marquer ces espèces rendues ?" [level=2] [ref=e349]
      - button "Fermer" [ref=e350] [cursor=pointer]
    - generic [ref=e356]:
      - paragraph [ref=e361]: "Vente E9FB5238 : 18 000 F CFA. Faites-le seulement si l’argent a bien été rendu à l’acheteur. Ce marquage est définitif. L’organisatrice est prévenue (cloche, notification et email), avec votre motif ; l’acheteur ne reçoit aucun message."
      - generic [ref=e362]:
        - term [ref=e363]: Vente
        - definition [ref=e364]: E9FB5238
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