# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> evenement-annule — Page publique — événement annulé (avis public, remboursement)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de evenement-annule__mobile__sombre.png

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
              - 'button "Mettre en favori : Croisière musicale vers Gorée" [ref=e54] [cursor=pointer]'
              - button "Partager l’événement" [ref=e57] [cursor=pointer]
          - generic [ref=e64]:
            - img "Affiche de l’événement Croisière musicale vers Gorée" [ref=e66]
            - generic [ref=e67]:
              - generic [ref=e68]: Concerts & Musique
              - heading "Croisière musicale vers Gorée" [level=1] [ref=e71]
              - paragraph [ref=e72]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=e73]:
                - listitem [ref=e74]:
                  - generic [ref=e77]:
                    - generic [ref=e78]: Mercredi 16 décembre 2026 à 18:45
                    - generic [ref=e79]: Jusqu’à 21:45
                - listitem [ref=e80]:
                  - generic [ref=e84]:
                    - generic [ref=e85]: Embarcadère du port de Dakar
                    - generic [ref=e86]: Embarcadère du port de Dakar, Dakar · Dakar
        - generic [ref=e88]:
          - status [ref=e89]:
            - generic [ref=e94]:
              - paragraph [ref=e95]: Événement annulé
              - generic [ref=e96]:
                - paragraph [ref=e97]: Cet événement n’aura pas lieu. Les billets payés en ligne sont remboursés automatiquement.
                - generic [ref=e98]:
                  - paragraph [ref=e99]: Message de l’organisateur
                  - paragraph [ref=e100]: La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part.
                  - paragraph [ref=e101]:
                    - text: Annulé le
                    - time [ref=e102]: mer. 16 déc. 2026 à 14:44
          - generic [ref=e103]:
            - article [ref=e104]:
              - list "Infos de l’événement" [ref=e105]:
                - listitem [ref=e106]:
                  - generic [ref=e110]:
                    - paragraph [ref=e111]: Billet dans l’application
                    - paragraph [ref=e112]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e113]:
                - heading "À propos" [level=2] [ref=e114]
                - paragraph [ref=e115]: Concert sur le pont d’une chaloupe, aller-retour vers l’île au coucher du soleil.
              - region [ref=e116]:
                - heading "Programme" [level=2] [ref=e117]
                - list [ref=e118]:
                  - listitem [ref=e119]:
                    - generic [ref=e121]:
                      - paragraph [ref=e122]: 17:30
                      - generic [ref=e123]: Activité
                    - paragraph [ref=e125]: Embarquement
                  - listitem [ref=e126]:
                    - generic [ref=e128]:
                      - paragraph [ref=e129]: 18:15
                      - generic [ref=e130]: Artiste
                    - paragraph [ref=e132]: Concert au large
                    - paragraph [ref=e133]: Trio Teranga Swing
              - region [ref=e134]:
                - heading "Lieu et accès" [level=2] [ref=e135]
                - generic [ref=e136]:
                  - paragraph [ref=e137]: Embarcadère du port de Dakar
                  - paragraph [ref=e138]: Embarcadère du port de Dakar, Dakar · Dakar
                - generic [ref=e139]:
                  - img "Croisière musicale vers Gorée, Embarcadère du port de Dakar" [ref=e146]:
                    - generic [ref=e147]: Croisière musicale vers Gor…
                  - button "Afficher la carte" [ref=e151] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e156] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.673,-17.4298
                - generic [ref=e166]:
                  - generic [ref=e173]:
                    - paragraph [ref=e174]: Stationnement
                    - generic [ref=e175]: Stationnement surveillé à proximité.
                  - generic [ref=e181]:
                    - paragraph [ref=e182]: Règlement et consignes
                    - generic [ref=e183]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e184]:
                - generic [ref=e186]:
                  - paragraph [ref=e187]: Organisateur
                  - paragraph [ref=e188]: Baobab Scène
                - 'link "Voir sa page : Baobab Scène" [ref=e189] [cursor=pointer]':
                  - /url: /p/baobab-scene
                  - text: Voir sa page
                  - generic [ref=e192]: ": Baobab Scène"
              - paragraph [ref=e193]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e194] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=6dfe8c38-ddae-49d6-961e-706762ebcce3
            - complementary [ref=e195]:
              - generic [ref=e196]:
                - generic [ref=e198]:
                  - heading "Billetterie" [level=2] [ref=e199]
                  - paragraph [ref=e200]: La vente de billets est fermée pour cet événement.
                - list "Catégories de billets" [ref=e201]:
                  - listitem [ref=e202]:
                    - generic [ref=e205]:
                      - heading "Pont inférieur" [level=3] [ref=e206]
                      - paragraph [ref=e207]: 9 000 F CFA
                      - paragraph [ref=e208]: Frais de service en plus
                      - paragraph [ref=e209]: Places abritées.
                  - listitem [ref=e210]:
                    - generic [ref=e213]:
                      - heading "Pont supérieur" [level=3] [ref=e214]
                      - paragraph [ref=e215]: 15 000 F CFA
                      - paragraph [ref=e216]: Frais de service en plus
                      - paragraph [ref=e217]: Places en terrasse.
                - generic [ref=e218]:
                  - paragraph [ref=e219]: Remboursement
                  - paragraph [ref=e223]: Les billets payés en ligne sont remboursés automatiquement sur le compte Mobile Money utilisé pour l’achat, frais de service compris. Les billets réglés en espèces sont remboursés par l’organisateur.
                  - link "Voir mes billets" [ref=e224] [cursor=pointer]:
                    - /url: /tickets
                - link "Voir d’autres événements" [ref=e226] [cursor=pointer]:
                  - /url: /explore
  - contentinfo [ref=e233]:
    - heading "Pied de page" [level=2] [ref=e234]
    - navigation "Aide" [ref=e236]:
      - list [ref=e237]:
        - listitem [ref=e238]:
          - link "Aide" [ref=e239] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e241]:
          - link "Conditions" [ref=e242] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e243]:
          - link "Confidentialité" [ref=e244] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e245]:
          - link "Mentions légales" [ref=e246] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e247]:
      - generic [ref=e248]: © Event Village 2026
  - alert [ref=e249]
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
      |                                                                   ^ Error: contrôles bloquants de evenement-annule__mobile__sombre.png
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