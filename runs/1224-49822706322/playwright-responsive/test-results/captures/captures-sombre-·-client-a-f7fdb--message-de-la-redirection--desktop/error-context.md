# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> accueil-acces-refuse — Accueil après un accès refusé (message de la redirection)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de accueil-acces-refuse__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Event Village, accueil" [ref=e8] [cursor=pointer]:
            - /url: /
            - generic [ref=e9]: Event Village
          - navigation "Rubriques" [ref=e14]:
            - link "Accueil" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e47]:
        - alert [ref=e48]:
          - paragraph [ref=e54]: Cet espace est réservé aux administrateurs.
        - heading "Accueil" [level=1] [ref=e55]
        - generic [ref=e56]:
          - region [ref=e57]:
            - generic [ref=e58]:
              - heading "Trouvez votre prochaine sortie." [level=2] [ref=e59]
              - link "Explorer les sorties" [ref=e60] [cursor=pointer]:
                - /url: /explore
              - link "Mettez votre événement à la une" [ref=e63] [cursor=pointer]:
                - /url: /partner/register
          - region [ref=e64]:
            - heading "Catégories" [level=2] [ref=e65]
            - list [ref=e66]:
              - listitem [ref=e67]:
                - link "Musique 21 événements" [ref=e68] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - generic [ref=e80]:
                    - generic [ref=e81]: Musique
                    - generic [ref=e82]: 21 événements
              - listitem [ref=e83]:
                - link "Festivals 3 événements" [ref=e84] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - generic [ref=e92]:
                    - generic [ref=e93]: Festivals
                    - generic [ref=e94]: 3 événements
              - listitem [ref=e95]:
                - link "Gastronomie 1 événement" [ref=e96] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - generic [ref=e106]:
                    - generic [ref=e107]: Gastronomie
                    - generic [ref=e108]: 1 événement
              - listitem [ref=e109]:
                - link "Réceptions 2 événements" [ref=e110] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - generic [ref=e126]:
                    - generic [ref=e127]: Réceptions
                    - generic [ref=e128]: 2 événements
          - generic [ref=e129]:
            - link "Explorer sur la carte" [ref=e130] [cursor=pointer]:
              - /url: /explore?vue=carte
              - generic [aria-hidden] [ref=e136]: 5 000 F
              - generic [aria-hidden] [ref=e137]: Gratuit
              - generic [aria-hidden] [ref=e138]: 3 000 F
            - link "Toutes les sorties Tout explorer" [ref=e142] [cursor=pointer]:
              - /url: /explore
              - generic [ref=e143]: Toutes les sorties
              - generic [ref=e144]: Tout explorer
          - region [ref=e147]:
            - generic [ref=e148]:
              - heading "Cette semaine" [level=2] [ref=e149]
              - link "Voir tout dans Explorer" [ref=e150] [cursor=pointer]:
                - /url: /explore?quand=semaine
            - list [ref=e151]:
              - listitem [ref=e152]:
                - article [ref=e153]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours ea6ef567 Dès 5 000 F CFA" [ref=e154] [cursor=pointer]:
                    - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                    - generic [ref=e155]:
                      - generic [ref=e156]: Aujourd’hui
                      - generic [aria-hidden] [ref=e158]: Réserver
                    - generic [ref=e159]: mer. 16 déc. · 14:28
                    - generic [ref=e160]: Soirée en cours ea6ef567
                    - generic [ref=e161]: Dès 5 000 F CFA
              - listitem [ref=e162]:
                - article [ref=e163]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours b8751ee6 Dès 5 000 F CFA" [ref=e164] [cursor=pointer]:
                    - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                    - generic [ref=e165]:
                      - generic [ref=e166]: Aujourd’hui
                      - generic [aria-hidden] [ref=e168]: Réserver
                    - generic [ref=e169]: mer. 16 déc. · 14:28
                    - generic [ref=e170]: Soirée en cours b8751ee6
                    - generic [ref=e171]: Dès 5 000 F CFA
              - listitem [ref=e172]:
                - article [ref=e173]:
                  - link "Aujourd’hui mer. 16 déc. · 14:28 Soirée en cours 7093cd43 Dès 5 000 F CFA" [ref=e174] [cursor=pointer]:
                    - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                    - generic [ref=e175]:
                      - generic [ref=e176]: Aujourd’hui
                      - generic [aria-hidden] [ref=e178]: Réserver
                    - generic [ref=e179]: mer. 16 déc. · 14:28
                    - generic [ref=e180]: Soirée en cours 7093cd43
                    - generic [ref=e181]: Dès 5 000 F CFA
              - listitem [ref=e182]:
                - article [ref=e183]:
                  - link "Aujourd’hui mer. 16 déc. · 15:30 Nuit du Sabar — édition d’automne Dès 5 000 F CFA" [ref=e184] [cursor=pointer]:
                    - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                    - generic [ref=e185]:
                      - generic [ref=e187]: Aujourd’hui
                      - generic [aria-hidden] [ref=e189]: Réserver
                    - generic [ref=e190]: mer. 16 déc. · 15:30
                    - generic [ref=e191]: Nuit du Sabar — édition d’automne
                    - generic [ref=e192]: Dès 5 000 F CFA
              - listitem [ref=e193]:
                - article [ref=e194]:
                  - link "Aujourd’hui mer. 16 déc. · 15:51 Nuit des tables 2bd082 Dès 5 000 F CFA" [ref=e195] [cursor=pointer]:
                    - /url: /events/68ae1c35-c3eb-4d0f-9e6a-e69e5bf5227a
                    - generic [ref=e196]:
                      - generic [ref=e197]: Aujourd’hui
                      - generic [aria-hidden] [ref=e199]: Réserver
                    - generic [ref=e200]: mer. 16 déc. · 15:51
                    - generic [ref=e201]: Nuit des tables 2bd082
                    - generic [ref=e202]: Dès 5 000 F CFA
              - listitem [ref=e203]:
                - article [ref=e204]:
                  - link "Demain jeu. 17 déc. · 10:45 Concert des Lumières de Gorée Dès 6 000 F CFA" [ref=e205] [cursor=pointer]:
                    - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                    - generic [ref=e206]:
                      - generic [ref=e208]: Demain
                      - generic [aria-hidden] [ref=e210]: Réserver
                    - generic [ref=e211]: jeu. 17 déc. · 10:45
                    - generic [ref=e212]: Concert des Lumières de Gorée
                    - generic [ref=e213]: Dès 6 000 F CFA
          - generic [ref=e214]:
            - region [ref=e215]:
              - generic [ref=e220]:
                - heading "Vous organisez un événement ?" [level=2] [ref=e221]
                - text: Vendez vos billets, encaissez par Wave ou Orange Money
              - link "Commencer" [ref=e222] [cursor=pointer]:
                - /url: /partner/register
            - region [ref=e223]:
              - generic [ref=e229]:
                - heading "Parrainez vos amis" [level=2] [ref=e230]
                - generic [ref=e231]: Gagnez sur leurs achats
              - link "Partager" [ref=e232] [cursor=pointer]:
                - /url: /wallet
  - contentinfo [ref=e234]:
    - heading "Pied de page" [level=2] [ref=e235]
    - generic [ref=e236]:
      - generic [ref=e237]:
        - paragraph [ref=e238]: Event Village
        - paragraph [ref=e239]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e240]:
        - paragraph [ref=e241]: Sortir
        - list [ref=e242]:
          - listitem [ref=e243]:
            - link "Explorer" [ref=e244] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e245]:
            - link "Ce week-end" [ref=e246] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e247]:
            - link "Gratuits" [ref=e248] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e249]:
        - paragraph [ref=e250]: Réserver
        - list [ref=e251]:
          - listitem [ref=e252]:
            - link "Salles de fête" [ref=e253] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e254]:
            - link "Restaurants et tables" [ref=e255] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e256]:
        - paragraph [ref=e257]: Professionnels
        - list [ref=e258]:
          - listitem [ref=e259]:
            - link "Vendre mes billets" [ref=e260] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e261]:
            - link "Proposer ma salle" [ref=e262] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e263]:
        - paragraph [ref=e264]: Aide
        - list [ref=e265]:
          - listitem [ref=e266]:
            - link "Aide et contact" [ref=e267] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e269]:
            - link "Conditions" [ref=e270] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e271]:
            - link "Confidentialité" [ref=e272] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e273]:
            - link "Mentions légales" [ref=e274] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e275]:
      - generic [ref=e276]: © Event Village 2026
  - alert [ref=e277]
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
      |                                                                   ^ Error: contrôles bloquants de accueil-acces-refuse__ordinateur__sombre.png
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