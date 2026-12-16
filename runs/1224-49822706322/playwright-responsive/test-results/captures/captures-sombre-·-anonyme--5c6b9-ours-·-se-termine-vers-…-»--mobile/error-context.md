# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> fiche-en-cours — Fiche — événement en cours (« En cours · se termine vers … »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de fiche-en-cours__mobile__sombre.png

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
- generic [active] [ref=f3e1]:
  - generic [ref=f3e3]:
    - banner [ref=f3e4]:
      - generic [ref=f3e5]:
        - generic [ref=f3e6]:
          - button "Ouvrir le menu" [ref=f3e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=f3e15] [cursor=pointer]:
            - /url: /
            - generic [ref=f3e16]: Event Village
        - generic [ref=f3e19]:
          - button "Ouvrir la recherche" [ref=f3e20] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f3e25] [cursor=pointer]':
            - generic [ref=f3e26]: "Mode d'affichage :"
            - generic [ref=f3e27]: passer en mode clair
          - button "Notifications" [ref=f3e34] [cursor=pointer]
          - link "Se connecter" [ref=f3e38] [cursor=pointer]:
            - /url: /login
    - main [ref=f3e43]:
      - generic [ref=f3e45]:
        - region [ref=f3e46]:
          - generic [ref=f3e48]:
            - link "Retour aux événements" [ref=f3e49] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f3e52]: Retour
            - generic [ref=f3e53]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f3e54] [cursor=pointer]'
              - button "Partager l’événement" [ref=f3e57] [cursor=pointer]
          - generic [ref=f3e64]:
            - generic [ref=f3e65]:
              - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f3e66]
              - paragraph:
                - generic: En cours · se termine vers 20:30
            - generic [ref=f3e67]:
              - generic [ref=f3e68]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f3e71]
              - paragraph [ref=f3e72]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f3e73]:
                - listitem [ref=f3e74]:
                  - generic [ref=f3e77]:
                    - generic [ref=f3e78]: Mercredi 16 décembre 2026 à 15:30
                    - generic [ref=f3e79]: Jusqu’à 20:30
                - listitem [ref=f3e80]:
                  - generic [ref=f3e84]:
                    - generic [ref=f3e85]: Esplanade de la Corniche Ouest
                    - generic [ref=f3e86]: Esplanade de la Corniche Ouest, Dakar · Dakar
        - generic [ref=f3e89]:
          - article [ref=f3e90]:
            - list "Infos de l’événement" [ref=f3e91]:
              - listitem [ref=f3e92]:
                - generic [ref=f3e96]:
                  - paragraph [ref=f3e97]: Billet dans l’application
                  - paragraph [ref=f3e98]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f3e99]:
              - heading "À propos" [level=2] [ref=f3e100]
              - paragraph [ref=f3e101]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f3e102]:
              - heading "Programme" [level=2] [ref=f3e103]
              - list [ref=f3e104]:
                - listitem [ref=f3e105]:
                  - generic [ref=f3e107]:
                    - paragraph [ref=f3e108]: 19:30
                    - generic [ref=f3e109]: Activité
                  - paragraph [ref=f3e111]: Ouverture des portes
                - listitem [ref=f3e112]:
                  - generic [ref=f3e114]:
                    - paragraph [ref=f3e115]: 20:30
                    - generic [ref=f3e116]: Artiste
                  - paragraph [ref=f3e118]: Première partie
                  - paragraph [ref=f3e119]: Troupe Kër Gëstu
                - listitem [ref=f3e120]:
                  - generic [ref=f3e122]:
                    - paragraph [ref=f3e123]: 22:00
                    - generic [ref=f3e124]: Artiste
                  - paragraph [ref=f3e126]: Grand cercle de sabar
                  - paragraph [ref=f3e127]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f3e128]:
                  - generic [ref=f3e130]:
                    - paragraph [ref=f3e131]: 23:30
                    - generic [ref=f3e132]: Activité
                  - paragraph [ref=f3e134]: Bœuf final avec le public
            - region [ref=f3e135]:
              - heading "Lieu et accès" [level=2] [ref=f3e136]
              - generic [ref=f3e137]:
                - paragraph [ref=f3e138]: Esplanade de la Corniche Ouest
                - paragraph [ref=f3e139]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f3e140]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f3e147]:
                  - generic [ref=f3e148]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f3e152] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f3e157] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f3e167]:
                - generic [ref=f3e174]:
                  - paragraph [ref=f3e175]: Stationnement
                  - generic [ref=f3e176]: Stationnement surveillé à proximité.
                - generic [ref=f3e182]:
                  - paragraph [ref=f3e183]: Paiement
                  - generic [ref=f3e184]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f3e190]:
                  - paragraph [ref=f3e191]: Règlement et consignes
                  - generic [ref=f3e192]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f3e193]:
              - generic [ref=f3e195]:
                - paragraph [ref=f3e196]: Organisateur
                - paragraph [ref=f3e197]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f3e198] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f3e201]: ": Baobab Scène"
            - paragraph [ref=f3e202]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f3e203] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5b8c873-b157-4218-9c4d-b94745f8e389
          - complementary [ref=f3e204]:
            - generic [ref=f3e205]:
              - generic [ref=f3e207]:
                - heading "Billetterie" [level=2] [ref=f3e208]
                - paragraph [ref=f3e209]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=f3e210]:
                - listitem [ref=f3e211]:
                  - generic [ref=f3e213]:
                    - generic [ref=f3e214]:
                      - heading "VIP" [level=3] [ref=f3e215]
                      - paragraph [ref=f3e216]: 15 000 F CFA
                      - paragraph [ref=f3e217]: Frais de service en plus
                      - paragraph [ref=f3e218]: Disponible
                      - paragraph [ref=f3e219]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f3e220]:
                      - button "Retirer un billet VIP" [disabled] [ref=f3e221]
                      - status [ref=f3e224]: "0"
                      - button "Ajouter un billet VIP" [ref=f3e225] [cursor=pointer]
                - listitem [ref=f3e228]:
                  - generic [ref=f3e230]:
                    - generic [ref=f3e231]:
                      - heading "Standard" [level=3] [ref=f3e232]
                      - paragraph [ref=f3e233]: 5 000 F CFA
                      - paragraph [ref=f3e234]: Frais de service en plus
                      - paragraph [ref=f3e235]: Disponible
                      - paragraph [ref=f3e236]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f3e237]:
                      - button "Retirer un billet Standard" [disabled] [ref=f3e238]
                      - status [ref=f3e241]: "0"
                      - button "Ajouter un billet Standard" [ref=f3e242] [cursor=pointer]
              - paragraph [ref=f3e245]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=f3e246]:
                - paragraph [ref=f3e247]:
                  - generic [ref=f3e248]: Payer avec
                  - generic [ref=f3e249]: Wave
                  - generic [ref=f3e251]: ou
                  - generic [ref=f3e252]: Orange Money
                - paragraph [ref=f3e254]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f3e258]:
                  - generic [ref=f3e262]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
            - region "Achat des billets" [ref=f3e264]:
              - generic [ref=f3e265]:
                - generic [ref=f3e266]:
                  - paragraph [ref=f3e267]: Billetterie
                  - paragraph [ref=f3e268]: Dès 5 000 F CFA · frais en plus
                - button "Choisir mes billets" [ref=f3e269] [cursor=pointer]
  - contentinfo [ref=f3e272]:
    - heading "Pied de page" [level=2] [ref=f3e273]
    - navigation "Aide" [ref=f3e275]:
      - list [ref=f3e276]:
        - listitem [ref=f3e277]:
          - link "Aide" [ref=f3e278] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=f3e280]:
          - link "Conditions" [ref=f3e281] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=f3e282]:
          - link "Confidentialité" [ref=f3e283] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=f3e284]:
          - link "Mentions légales" [ref=f3e285] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=f3e286]:
      - generic [ref=f3e287]: © Event Village 2026
  - alert [ref=f3e288]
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
      |                                                                   ^ Error: contrôles bloquants de fiche-en-cours__mobile__sombre.png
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