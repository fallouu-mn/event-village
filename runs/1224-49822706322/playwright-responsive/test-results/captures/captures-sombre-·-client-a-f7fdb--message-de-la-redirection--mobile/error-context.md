# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> accueil-acces-refuse — Accueil après un accès refusé (message de la redirection)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de accueil-acces-refuse__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e43]:
          - alert [ref=e44]:
            - paragraph [ref=e50]: Cet espace est réservé aux administrateurs.
          - heading "Accueil" [level=1] [ref=e51]
          - generic [ref=e52]:
            - region [ref=e53]:
              - generic [ref=e54]:
                - heading "Trouvez votre prochaine sortie." [level=2] [ref=e55]
                - link "Explorer les sorties" [ref=e56] [cursor=pointer]:
                  - /url: /explore
                - link "Mettez votre événement à la une" [ref=e59] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=e60]:
              - heading "Catégories" [level=2] [ref=e61]
              - list [ref=e62]:
                - listitem [ref=e63]:
                  - link "Musique 21 événements" [ref=e64] [cursor=pointer]:
                    - /url: /explore?categorie=CONCERT
                    - generic [ref=e76]:
                      - generic [ref=e77]: Musique
                      - generic [ref=e78]: 21 événements
                - listitem [ref=e79]:
                  - link "Festivals 3 événements" [ref=e80] [cursor=pointer]:
                    - /url: /explore?categorie=FESTIVAL
                    - generic [ref=e88]:
                      - generic [ref=e89]: Festivals
                      - generic [ref=e90]: 3 événements
                - listitem [ref=e91]:
                  - link "Gastronomie 1 événement" [ref=e92] [cursor=pointer]:
                    - /url: /explore?categorie=FOOD
                    - generic [ref=e102]:
                      - generic [ref=e103]: Gastronomie
                      - generic [ref=e104]: 1 événement
                - listitem [ref=e105]:
                  - link "Réceptions 2 événements" [ref=e106] [cursor=pointer]:
                    - /url: /explore?categorie=SALLE
                    - generic [ref=e122]:
                      - generic [ref=e123]: Réceptions
                      - generic [ref=e124]: 2 événements
            - generic [ref=e125]:
              - link "Explorer sur la carte" [ref=e126] [cursor=pointer]:
                - /url: /explore?vue=carte
                - generic [aria-hidden] [ref=e132]: 5 000 F
                - generic [aria-hidden] [ref=e133]: Gratuit
                - generic [aria-hidden] [ref=e134]: 3 000 F
              - link "Tout explorer" [ref=e138] [cursor=pointer]:
                - /url: /explore
            - region [ref=e142]:
              - generic [ref=e143]:
                - heading "Cette semaine" [level=2] [ref=e144]
                - link "Voir tout dans Explorer" [ref=e145] [cursor=pointer]:
                  - /url: /explore?quand=semaine
              - list [ref=e146]:
                - listitem [ref=e147]:
                  - article [ref=e148]:
                    - link "Aujourd’hui Soirée en cours ea6ef567 mer. 16 déc. · Esplanade de test" [ref=e149] [cursor=pointer]:
                      - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                      - generic [ref=e150]: Aujourd’hui
                      - generic [ref=e153]: Soirée en cours ea6ef567
                      - generic [ref=e154]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e155]:
                  - article [ref=e156]:
                    - link "Aujourd’hui Soirée en cours b8751ee6 mer. 16 déc. · Esplanade de test" [ref=e157] [cursor=pointer]:
                      - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                      - generic [ref=e158]: Aujourd’hui
                      - generic [ref=e161]: Soirée en cours b8751ee6
                      - generic [ref=e162]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e163]:
                  - article [ref=e164]:
                    - link "Aujourd’hui Soirée en cours 7093cd43 mer. 16 déc. · Esplanade de test" [ref=e165] [cursor=pointer]:
                      - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                      - generic [ref=e166]: Aujourd’hui
                      - generic [ref=e169]: Soirée en cours 7093cd43
                      - generic [ref=e170]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e171]:
                  - article [ref=e172]:
                    - link "Aujourd’hui Nuit du Sabar — édition d’automne mer. 16 déc. · Esplanade de la Corniche Ouest" [ref=e173] [cursor=pointer]:
                      - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                      - generic [ref=e174]: Aujourd’hui
                      - generic [ref=e178]: Nuit du Sabar — édition d’automne
                      - generic [ref=e179]: mer. 16 déc. · Esplanade de la Corniche Ouest
                - listitem [ref=e180]:
                  - article [ref=e181]:
                    - link "Aujourd’hui Nuit des tables 2bd082 mer. 16 déc. · Terrasse de la Corniche" [ref=e182] [cursor=pointer]:
                      - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                      - generic [ref=e183]: Aujourd’hui
                      - generic [ref=e186]: Nuit des tables 2bd082
                      - generic [ref=e187]: mer. 16 déc. · Terrasse de la Corniche
                - listitem [ref=e188]:
                  - article [ref=e189]:
                    - link "Demain Concert des Lumières de Gorée jeu. 17 déc. · Place du Gouvernement" [ref=e190] [cursor=pointer]:
                      - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                      - generic [ref=e191]: Demain
                      - generic [ref=e195]: Concert des Lumières de Gorée
                      - generic [ref=e196]: jeu. 17 déc. · Place du Gouvernement
            - generic [ref=e197]:
              - region [ref=e198]:
                - generic [ref=e203]:
                  - heading "Vous organisez ?" [level=2] [ref=e204]
                  - generic [ref=e205]: Vendez vos billets ici
                - link "Commencer" [ref=e206] [cursor=pointer]:
                  - /url: /partner/register
              - region [ref=e207]:
                - generic [ref=e213]:
                  - heading "Parrainez vos amis" [level=2] [ref=e214]
                  - generic [ref=e215]: Gagnez sur leurs achats
                - link "Partager" [ref=e216] [cursor=pointer]:
                  - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=e217]:
        - link "Accueil" [ref=e218] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e223] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e228] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e232] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e236] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e242]:
    - heading "Pied de page" [level=2] [ref=e243]
    - navigation "Aide" [ref=e245]:
      - list [ref=e246]:
        - listitem [ref=e247]:
          - link "Aide" [ref=e248] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e250]:
          - link "Conditions" [ref=e251] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e252]:
          - link "Confidentialité" [ref=e253] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e254]:
          - link "Mentions légales" [ref=e255] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e256]:
      - generic [ref=e257]: © Event Village 2026
  - alert [ref=e258]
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
      |                                                                   ^ Error: contrôles bloquants de accueil-acces-refuse__mobile__sombre.png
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