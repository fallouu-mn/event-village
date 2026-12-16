# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> evenement-publie — Page publique — événement publié (ce soir)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de evenement-publie__mobile__sombre.png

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
- generic [active] [ref=e1]:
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
      - generic [ref=e45]:
        - region [ref=e46]:
          - generic [ref=e48]:
            - link "Retour aux événements" [ref=e49] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=e52]: Retour
            - generic [ref=e53]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e54] [cursor=pointer]'
              - button "Partager l’événement" [ref=e57] [cursor=pointer]
          - generic [ref=e64]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e66]
            - generic [ref=e67]:
              - generic [ref=e68]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e71]
              - paragraph [ref=e72]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e73]:
                - listitem [ref=e74]:
                  - generic [ref=e77]:
                    - generic [ref=e78]: Mercredi 16 décembre 2026 à 15:30
                    - generic [ref=e79]: Jusqu’à 20:30
                - listitem [ref=e80]:
                  - generic [ref=e84]:
                    - generic [ref=e85]: Esplanade de la Corniche Ouest
                    - generic [ref=e86]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=e88]:
                - generic [aria-hidden] [ref=e92]: Commence dans 20 min 06 s
                - generic [ref=e93]: Commence dans 21 minutes
        - generic [ref=e95]:
          - article [ref=e96]:
            - list "Infos de l’événement" [ref=e97]:
              - listitem [ref=e98]:
                - generic [ref=e102]:
                  - paragraph [ref=e103]: Billet dans l’application
                  - paragraph [ref=e104]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=e105]:
              - heading "À propos" [level=2] [ref=e106]
              - paragraph [ref=e107]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=e108]:
              - heading "Programme" [level=2] [ref=e109]
              - list [ref=e110]:
                - listitem [ref=e111]:
                  - generic [ref=e113]:
                    - paragraph [ref=e114]: 19:30
                    - generic [ref=e115]: Activité
                  - paragraph [ref=e117]: Ouverture des portes
                - listitem [ref=e118]:
                  - generic [ref=e120]:
                    - paragraph [ref=e121]: 20:30
                    - generic [ref=e122]: Artiste
                  - paragraph [ref=e124]: Première partie
                  - paragraph [ref=e125]: Troupe Kër Gëstu
                - listitem [ref=e126]:
                  - generic [ref=e128]:
                    - paragraph [ref=e129]: 22:00
                    - generic [ref=e130]: Artiste
                  - paragraph [ref=e132]: Grand cercle de sabar
                  - paragraph [ref=e133]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=e134]:
                  - generic [ref=e136]:
                    - paragraph [ref=e137]: 23:30
                    - generic [ref=e138]: Activité
                  - paragraph [ref=e140]: Bœuf final avec le public
            - region [ref=e141]:
              - heading "Lieu et accès" [level=2] [ref=e142]
              - generic [ref=e143]:
                - paragraph [ref=e144]: Esplanade de la Corniche Ouest
                - paragraph [ref=e145]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=e146]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e153]:
                  - generic [ref=e154]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=e158] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e163] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=e173]:
                - generic [ref=e180]:
                  - paragraph [ref=e181]: Stationnement
                  - generic [ref=e182]: Stationnement surveillé à proximité.
                - generic [ref=e188]:
                  - paragraph [ref=e189]: Paiement
                  - generic [ref=e190]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=e196]:
                  - paragraph [ref=e197]: Règlement et consignes
                  - generic [ref=e198]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=e199]:
              - generic [ref=e201]:
                - paragraph [ref=e202]: Organisateur
                - paragraph [ref=e203]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=e204] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=e207]: ": Baobab Scène"
            - paragraph [ref=e208]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e209] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=d5b8c873-b157-4218-9c4d-b94745f8e389
          - complementary [ref=e210]:
            - generic [ref=e211]:
              - generic [ref=e213]:
                - heading "Billetterie" [level=2] [ref=e214]
                - paragraph [ref=e215]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=e216]:
                - listitem [ref=e217]:
                  - generic [ref=e219]:
                    - generic [ref=e220]:
                      - heading "VIP" [level=3] [ref=e221]
                      - paragraph [ref=e222]: 15 000 F CFA
                      - paragraph [ref=e223]: Frais de service en plus
                      - paragraph [ref=e224]: Disponible
                      - paragraph [ref=e225]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=e226]:
                      - button "Retirer un billet VIP" [disabled] [ref=e227]
                      - status [ref=e230]: "0"
                      - button "Ajouter un billet VIP" [ref=e231] [cursor=pointer]
                - listitem [ref=e234]:
                  - generic [ref=e236]:
                    - generic [ref=e237]:
                      - heading "Standard" [level=3] [ref=e238]
                      - paragraph [ref=e239]: 5 000 F CFA
                      - paragraph [ref=e240]: Frais de service en plus
                      - paragraph [ref=e241]: Disponible
                      - paragraph [ref=e242]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=e243]:
                      - button "Retirer un billet Standard" [disabled] [ref=e244]
                      - status [ref=e247]: "0"
                      - button "Ajouter un billet Standard" [ref=e248] [cursor=pointer]
              - paragraph [ref=e251]: Choisissez au moins un billet avec le bouton « + ».
              - generic [ref=e252]:
                - paragraph [ref=e253]:
                  - generic [ref=e254]: Payer avec
                  - generic [ref=e255]: Wave
                  - generic [ref=e257]: ou
                  - generic [ref=e258]: Orange Money
                - paragraph [ref=e260]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=e264]:
                  - generic [ref=e268]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
            - region "Achat des billets" [ref=e270]:
              - generic [ref=e271]:
                - generic [ref=e272]:
                  - paragraph [ref=e273]: Billetterie
                  - paragraph [ref=e274]: Dès 5 000 F CFA · frais en plus
                - button "Choisir mes billets" [ref=e275] [cursor=pointer]
  - contentinfo [ref=e278]:
    - heading "Pied de page" [level=2] [ref=e279]
    - navigation "Aide" [ref=e281]:
      - list [ref=e282]:
        - listitem [ref=e283]:
          - link "Aide" [ref=e284] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e286]:
          - link "Conditions" [ref=e287] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e288]:
          - link "Confidentialité" [ref=e289] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e290]:
          - link "Mentions légales" [ref=e291] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e292]:
      - generic [ref=e293]: © Event Village 2026
  - alert [ref=e294]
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
      |                                                                   ^ Error: contrôles bloquants de evenement-publie__mobile__sombre.png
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