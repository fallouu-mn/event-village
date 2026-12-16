# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-rembourser-billet — Pilotage — Ventes : fiche d’un billet à rembourser
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-rembourser-billet__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes événements" [ref=e46] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
                  - status [ref=e57]: Mis à jour à 15:13
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=e65]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e70]:
                - link "Mettre en avant" [ref=e71] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [selected] [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Ventes" [ref=e109]:
              - generic [ref=e110]:
                - region [ref=e111]:
                  - generic [ref=e113]:
                    - heading "Par catégorie" [level=2] [ref=e114]
                    - paragraph [ref=e115]: Restants = quantité mise en vente de la catégorie moins les ventes, les invitations et les paiements en cours. Une catégorie inactive n’a plus de place en vente. Recettes nettes = billets payés en ligne encore valables, remboursements exclus.
                  - list "Ventes par catégorie de billets" [ref=e117]:
                    - listitem [ref=e118]:
                      - generic [ref=e119]: Prévente(inactive)
                      - generic [ref=e121]:
                        - term [ref=e122]: Prix
                        - definition [ref=e123]: 3 000 F CFA
                        - term [ref=e124]: Vendus
                        - definition [ref=e125]: "22"
                        - term [ref=e126]: En cours de paiement
                        - definition [ref=e127]: "0"
                        - term [ref=e128]: Invitations
                        - definition [ref=e129]: "0"
                        - term [ref=e130]: Restants
                        - definition [ref=e131]: Vente fermée
                        - term [ref=e132]: Recettes nettes
                        - definition [ref=e133]: 66 000 F CFA
                    - listitem [ref=e134]:
                      - generic [ref=e136]:
                        - text: Standard
                        - generic [ref=e137]: En ligne et au guichet
                      - generic [ref=e138]:
                        - term [ref=e139]: Prix
                        - definition [ref=e140]: 5 000 F CFA
                        - term [ref=e141]: Vendus
                        - definition [ref=e142]: "50"
                        - term [ref=e143]: En cours de paiement
                        - definition [ref=e144]: "2"
                        - term [ref=e145]: Invitations
                        - definition [ref=e146]: "0"
                        - term [ref=e147]: Restants
                        - definition [ref=e148]: 128 / 180
                        - term [ref=e149]: Recettes nettes
                        - definition [ref=e150]: 180 000 F CFA
                    - listitem [ref=e151]:
                      - generic [ref=e153]:
                        - text: VIP
                        - generic [ref=e154]: En ligne et au guichet
                      - generic [ref=e155]:
                        - term [ref=e156]: Prix
                        - definition [ref=e157]: 15 000 F CFA
                        - term [ref=e158]: Vendus
                        - definition [ref=e159]: "10"
                        - term [ref=e160]: En cours de paiement
                        - definition [ref=e161]: "0"
                        - term [ref=e162]: Invitations
                        - definition [ref=e163]: "0"
                        - term [ref=e164]: Restants
                        - definition [ref=e165]: 40 / 50
                        - term [ref=e166]: Recettes nettes
                        - definition [ref=e167]: 105 000 F CFA
                    - listitem [ref=e168]:
                      - generic [ref=e170]:
                        - text: Carré presse
                        - generic [ref=e171]: Sur place uniquement
                      - generic [ref=e172]:
                        - term [ref=e173]: Prix
                        - definition [ref=e174]: 10 000 F CFA
                        - term [ref=e175]: Vendus
                        - definition [ref=e176]: "1"
                        - term [ref=e177]: En cours de paiement
                        - definition [ref=e178]: "0"
                        - term [ref=e179]: Invitations
                        - definition [ref=e180]: "0"
                        - term [ref=e181]: Restants
                        - definition [ref=e182]: 9 / 10
                        - term [ref=e183]: Recettes nettes
                        - definition [ref=e184]: 0 F CFA
                    - listitem [ref=e185]:
                      - generic [ref=e187]:
                        - text: Invités de la production
                        - generic [ref=e188]: Invitations seulement
                      - generic [ref=e189]:
                        - term [ref=e190]: Prix
                        - definition [ref=e191]: 0 F CFA
                        - term [ref=e192]: Vendus
                        - definition [ref=e193]: "0"
                        - term [ref=e194]: En cours de paiement
                        - definition [ref=e195]: "0"
                        - term [ref=e196]: Invitations
                        - definition [ref=e197]: "0"
                        - term [ref=e198]: Restants
                        - definition [ref=e199]: 10 / 10
                        - term [ref=e200]: Recettes nettes
                        - definition [ref=e201]: 0 F CFA
                - region [ref=e202]:
                  - generic [ref=e204]:
                    - heading "Par origine" [level=2] [ref=e205]
                    - paragraph [ref=e206]: "Billets valables ou déjà utilisés, comptés par le serveur : vendus en ligne, gratuits pris en ligne, vendus au guichet et invitations."
                  - list "Ventes par origine" [ref=e208]:
                    - listitem [ref=e209]:
                      - generic [ref=e210]: En ligne
                      - generic [ref=e211]:
                        - term [ref=e212]: Billets
                        - definition [ref=e213]: "66"
                        - term [ref=e214]: Montant
                        - definition [ref=e215]: 351 000 F CFA
                    - listitem [ref=e216]:
                      - generic [ref=e217]: En ligne, gratuits
                      - generic [ref=e218]:
                        - term [ref=e219]: Billets
                        - definition [ref=e220]: "0"
                        - term [ref=e221]: Montant
                        - definition [ref=e222]: 0 F CFA
                    - listitem [ref=e223]:
                      - generic [ref=e224]: Au guichet
                      - generic [ref=e225]:
                        - term [ref=e226]: Billets
                        - definition [ref=e227]: "17"
                        - term [ref=e228]: Montant
                        - definition [ref=e229]: 120 000 F CFA
                    - listitem [ref=e230]:
                      - generic [ref=e231]: Invitations
                      - generic [ref=e232]:
                        - term [ref=e233]: Billets
                        - definition [ref=e234]: "0"
                        - term [ref=e235]: Montant
                        - definition [ref=e236]: 0 F CFA
                - region [ref=e237]:
                  - generic [ref=e239]:
                    - heading "Évolution jour par jour" [level=2] [ref=e240]
                    - paragraph [ref=e241]: Billets vendus chaque jour, à l’heure de Dakar.
                  - list "Ventes par jour" [ref=e242]:
                    - listitem [ref=e243]:
                      - generic [ref=e244]:
                        - time [ref=e246]: 4 déc. 2026
                        - generic [ref=e247]: 0 billet
                    - listitem [ref=e249]:
                      - generic [ref=e250]:
                        - time [ref=e252]: 5 déc. 2026
                        - generic [ref=e253]: 0 billet
                    - listitem [ref=e255]:
                      - generic [ref=e256]:
                        - time [ref=e258]: 6 déc. 2026
                        - generic [ref=e259]: 0 billet
                    - listitem [ref=e261]:
                      - generic [ref=e262]:
                        - time [ref=e264]: 7 déc. 2026
                        - generic [ref=e265]: 0 billet
                    - listitem [ref=e267]:
                      - generic [ref=e268]:
                        - time [ref=e270]: 8 déc. 2026
                        - generic [ref=e271]: 11 billets
                    - listitem [ref=e274]:
                      - generic [ref=e275]:
                        - time [ref=e277]: 9 déc. 2026
                        - generic [ref=e278]: 5 billets
                    - listitem [ref=e281]:
                      - generic [ref=e282]:
                        - time [ref=e284]: 10 déc. 2026
                        - generic [ref=e285]: 7 billets
                    - listitem [ref=e288]:
                      - generic [ref=e289]:
                        - time [ref=e291]: 11 déc. 2026
                        - generic [ref=e292]: 4 billets
                    - listitem [ref=e295]:
                      - generic [ref=e296]:
                        - time [ref=e298]: 12 déc. 2026
                        - generic [ref=e299]: 6 billets
                    - listitem [ref=e302]:
                      - generic [ref=e303]:
                        - time [ref=e305]: 13 déc. 2026
                        - generic [ref=e306]: 1 billet
                    - listitem [ref=e309]:
                      - generic [ref=e310]:
                        - time [ref=e312]: 14 déc. 2026
                        - generic [ref=e313]: 7 billets
                    - listitem [ref=e316]:
                      - generic [ref=e317]:
                        - time [ref=e319]: 15 déc. 2026
                        - generic [ref=e320]: 9 billets
                    - listitem [ref=e323]:
                      - generic [ref=e324]:
                        - time [ref=e326]: 16 déc. 2026
                        - generic [ref=e327]: 33 billetsdont 17 en espèces
                - region [ref=e330]:
                  - generic [ref=e332]:
                    - heading "Remboursement d’un billet" [level=2] [ref=e333]
                    - paragraph [ref=e334]: Retrouvez le billet par le numéro imprimé dessus. Rien n’est remboursé avant votre confirmation.
                  - generic [ref=e335]:
                    - generic [ref=e336]:
                      - generic [ref=e337]:
                        - generic [ref=e338]: Numéro du billet
                        - textbox "Numéro du billet" [ref=e340]:
                          - /placeholder: TCK-20261101-XXXXXXXXXX
                          - text: TCK-20261216-0CA4A69B47
                      - button "Rechercher le billet" [ref=e341] [cursor=pointer]
                    - region [ref=e347]:
                      - heading "Billet TCK-20261216-0CA4A69B47" [level=3] [ref=e348]:
                        - text: Billet
                        - generic [ref=e349]: TCK-20261216-0CA4A69B47
                      - generic [ref=e350]:
                        - term [ref=e351]: Catégorie
                        - definition [ref=e352]: Prévente
                        - term [ref=e353]: Porteur
                        - definition [ref=e354]: Moussa S.
                        - term [ref=e355]: Vente
                        - definition [ref=e356]: En ligne
                        - term [ref=e357]: État
                        - definition [ref=e358]: Valable
                        - term [ref=e359]: Prix
                        - definition [ref=e360]: 3 000 F CFA
                        - term [ref=e361]: Frais de service
                        - definition [ref=e362]: 150 F CFA
                      - paragraph [ref=e363]: Event Village verse 3 150 F CFA au client sur le compte qui a payé. Le billet ne donnera plus accès à l’événement.
                      - button "Rembourser ce billet" [active] [ref=e364] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e370]:
        - link "Accueil" [ref=e371] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e378] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e382] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e390] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e394] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e399]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-rembourser-billet__mobile__sombre.png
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