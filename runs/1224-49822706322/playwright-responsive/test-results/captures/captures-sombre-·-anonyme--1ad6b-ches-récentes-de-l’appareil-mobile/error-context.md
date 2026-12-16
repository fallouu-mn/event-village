# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> recherche-recentes — Recherche instantanée — recherches récentes de l’appareil
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de recherche-recentes__mobile__sombre.png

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
        - generic [ref=e44]:
          - heading "Accueil" [level=1] [ref=e45]
          - generic [ref=e46]:
            - region [ref=e47]:
              - generic [ref=e48]:
                - heading "Trouvez votre prochaine sortie." [level=2] [ref=e49]
                - link "Explorer les sorties" [ref=e50] [cursor=pointer]:
                  - /url: /explore
                - link "Mettez votre événement à la une" [ref=e53] [cursor=pointer]:
                  - /url: /partner/register
            - region [ref=e54]:
              - heading "Catégories" [level=2] [ref=e55]
              - list [ref=e56]:
                - listitem [ref=e57]:
                  - link "Musique 21 événements" [ref=e58] [cursor=pointer]:
                    - /url: /explore?categorie=CONCERT
                    - generic [ref=e70]:
                      - generic [ref=e71]: Musique
                      - generic [ref=e72]: 21 événements
                - listitem [ref=e73]:
                  - link "Festivals 3 événements" [ref=e74] [cursor=pointer]:
                    - /url: /explore?categorie=FESTIVAL
                    - generic [ref=e82]:
                      - generic [ref=e83]: Festivals
                      - generic [ref=e84]: 3 événements
                - listitem [ref=e85]:
                  - link "Gastronomie 1 événement" [ref=e86] [cursor=pointer]:
                    - /url: /explore?categorie=FOOD
                    - generic [ref=e96]:
                      - generic [ref=e97]: Gastronomie
                      - generic [ref=e98]: 1 événement
                - listitem [ref=e99]:
                  - link "Réceptions 2 événements" [ref=e100] [cursor=pointer]:
                    - /url: /explore?categorie=SALLE
                    - generic [ref=e116]:
                      - generic [ref=e117]: Réceptions
                      - generic [ref=e118]: 2 événements
            - generic [ref=e119]:
              - link "Explorer sur la carte" [ref=e120] [cursor=pointer]:
                - /url: /explore?vue=carte
                - generic [aria-hidden] [ref=e126]: 5 000 F
                - generic [aria-hidden] [ref=e127]: Gratuit
                - generic [aria-hidden] [ref=e128]: 3 000 F
              - link "Tout explorer" [ref=e132] [cursor=pointer]:
                - /url: /explore
            - region [ref=e136]:
              - generic [ref=e137]:
                - heading "Cette semaine" [level=2] [ref=e138]
                - link "Voir tout dans Explorer" [ref=e139] [cursor=pointer]:
                  - /url: /explore?quand=semaine
              - list [ref=e140]:
                - listitem [ref=e141]:
                  - article [ref=e142]:
                    - link "Aujourd’hui Soirée en cours ea6ef567 mer. 16 déc. · Esplanade de test" [ref=e143] [cursor=pointer]:
                      - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                      - generic [ref=e144]: Aujourd’hui
                      - generic [ref=e147]: Soirée en cours ea6ef567
                      - generic [ref=e148]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e149]:
                  - article [ref=e150]:
                    - link "Aujourd’hui Soirée en cours b8751ee6 mer. 16 déc. · Esplanade de test" [ref=e151] [cursor=pointer]:
                      - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                      - generic [ref=e152]: Aujourd’hui
                      - generic [ref=e155]: Soirée en cours b8751ee6
                      - generic [ref=e156]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e157]:
                  - article [ref=e158]:
                    - link "Aujourd’hui Soirée en cours 7093cd43 mer. 16 déc. · Esplanade de test" [ref=e159] [cursor=pointer]:
                      - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                      - generic [ref=e160]: Aujourd’hui
                      - generic [ref=e163]: Soirée en cours 7093cd43
                      - generic [ref=e164]: mer. 16 déc. · Esplanade de test
                - listitem [ref=e165]:
                  - article [ref=e166]:
                    - link "Aujourd’hui Nuit du Sabar — édition d’automne mer. 16 déc. · Esplanade de la Corniche Ouest" [ref=e167] [cursor=pointer]:
                      - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                      - generic [ref=e168]: Aujourd’hui
                      - generic [ref=e172]: Nuit du Sabar — édition d’automne
                      - generic [ref=e173]: mer. 16 déc. · Esplanade de la Corniche Ouest
                - listitem [ref=e174]:
                  - article [ref=e175]:
                    - link "Aujourd’hui Nuit des tables 2bd082 mer. 16 déc. · Terrasse de la Corniche" [ref=e176] [cursor=pointer]:
                      - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                      - generic [ref=e177]: Aujourd’hui
                      - generic [ref=e180]: Nuit des tables 2bd082
                      - generic [ref=e181]: mer. 16 déc. · Terrasse de la Corniche
                - listitem [ref=e182]:
                  - article [ref=e183]:
                    - link "Demain Concert des Lumières de Gorée jeu. 17 déc. · Place du Gouvernement" [ref=e184] [cursor=pointer]:
                      - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                      - generic [ref=e185]: Demain
                      - generic [ref=e189]: Concert des Lumières de Gorée
                      - generic [ref=e190]: jeu. 17 déc. · Place du Gouvernement
            - generic [ref=e191]:
              - region [ref=e192]:
                - generic [ref=e197]:
                  - heading "Vous organisez ?" [level=2] [ref=e198]
                  - generic [ref=e199]: Vendez vos billets ici
                - link "Commencer" [ref=e200] [cursor=pointer]:
                  - /url: /partner/register
              - region [ref=e201]:
                - generic [ref=e207]:
                  - heading "Parrainez vos amis" [level=2] [ref=e208]
                  - generic [ref=e209]: Gagnez sur leurs achats
                - link "Partager" [ref=e210] [cursor=pointer]:
                  - /url: /wallet
    - navigation "Navigation rapide":
      - generic [ref=e211]:
        - link "Accueil" [ref=e212] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e217] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e222] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e226] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e230] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e236]:
    - heading "Pied de page" [level=2] [ref=e237]
    - navigation "Aide" [ref=e239]:
      - list [ref=e240]:
        - listitem [ref=e241]:
          - link "Aide" [ref=e242] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e244]:
          - link "Conditions" [ref=e245] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e246]:
          - link "Confidentialité" [ref=e247] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e248]:
          - link "Mentions légales" [ref=e249] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e250]:
      - generic [ref=e251]: © Event Village 2026
  - alert [ref=e252]
  - dialog "Rechercher un événement" [ref=e255]:
    - generic [ref=e256]:
      - generic [ref=e257]:
        - button "Retour" [ref=e258] [cursor=pointer]
        - search [ref=e262]:
          - generic [ref=e263]: Rechercher un événement
          - searchbox "Rechercher un événement" [active] [ref=e264]
      - status [ref=e265]
      - generic [ref=e267]:
        - region [ref=e268]:
          - generic [ref=e269]:
            - heading "Recherches récentes" [level=3] [ref=e270]
            - button "Effacer" [ref=e271] [cursor=pointer]
          - list [ref=e273]:
            - listitem [ref=e274]:
              - button "sabar" [ref=e275] [cursor=pointer]
              - button "Retirer « sabar » des recherches récentes" [ref=e280] [cursor=pointer]
            - listitem [ref=e285]:
              - button "jazz" [ref=e286] [cursor=pointer]
              - button "Retirer « jazz » des recherches récentes" [ref=e291] [cursor=pointer]
            - listitem [ref=e296]:
              - button "Gorée" [ref=e297] [cursor=pointer]
              - button "Retirer « Gorée » des recherches récentes" [ref=e302] [cursor=pointer]
        - region [ref=e307]:
          - heading "Catégories" [level=3] [ref=e308]
          - generic [ref=e309]:
            - link "Concerts & Musique" [ref=e310] [cursor=pointer]:
              - /url: /explore?categorie=CONCERT
            - link "Festivals" [ref=e311] [cursor=pointer]:
              - /url: /explore?categorie=FESTIVAL
            - link "Gastronomie & Tables" [ref=e312] [cursor=pointer]:
              - /url: /explore?categorie=FOOD
            - link "Salles & Réceptions" [ref=e313] [cursor=pointer]:
              - /url: /explore?categorie=SALLE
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
      |                                                                   ^ Error: contrôles bloquants de recherche-recentes__mobile__sombre.png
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