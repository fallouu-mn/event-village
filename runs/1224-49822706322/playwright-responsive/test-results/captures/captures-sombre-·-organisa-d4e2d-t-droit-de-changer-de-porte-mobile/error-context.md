# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-equipe-portes — Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-equipe-portes__mobile__sombre.png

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
                  - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=e54]': Validé
                  - status [ref=e57]: Mis à jour à 15:14
                - heading "Grande soirée du Monument de la Renaissance" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: sam. 19 déc. 2026 à 20:00
                    - generic [ref=e65]: Esplanade du Monument de la Renaissance, Dakar
              - generic [ref=e70]:
                - button "Publier" [ref=e71] [cursor=pointer]
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [selected] [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Équipe" [ref=e109]:
              - region [ref=e111]:
                - generic [ref=e112]:
                  - generic [ref=e113]:
                    - heading "Équipe de cet événement" [level=2] [ref=e114]
                    - paragraph [ref=e115]: 1 contrôleur · 1 prêt · 0 en attente
                    - status [ref=e116]: Mis à jour à 15:14
                  - button "Inviter un contrôleur" [ref=e119] [cursor=pointer]
                - status [ref=e125]:
                  - generic [ref=e130]:
                    - paragraph [ref=e131]: Porte sans contrôleur
                    - generic [ref=e132]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
                  - link "Modifier les portes et les couleurs" [ref=e134] [cursor=pointer]:
                    - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit?etape=controle
                - group [ref=e136]:
                  - generic "Portes et couleurs" [ref=e137] [cursor=pointer]
                  - list "Portes et couleurs des événements" [ref=e138]:
                    - listitem [ref=e139]:
                      - generic [ref=e140]:
                        - paragraph [ref=e141]: Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00
                        - link "Modifier les portes et les couleurs" [ref=e142] [cursor=pointer]:
                          - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit?etape=controle
                      - list [ref=e144]:
                        - listitem [ref=e145]:
                          - paragraph [ref=e146]: Porte Nord · Entrée générale
                          - generic [ref=e147]:
                            - generic [ref=e148]: "Laisse entrer :"
                            - generic [ref=e149]:
                              - generic [ref=e151]: SIMPLE
                              - generic [ref=e152]: ", pastille blanc"
                            - generic [ref=e153]:
                              - generic [ref=e155]: VIP
                              - generic [ref=e156]: ", pastille or"
                            - generic [ref=e157]:
                              - generic [ref=e159]: VVIP
                              - generic [ref=e160]: ", pastille violet"
                        - listitem [ref=e161]:
                          - paragraph [ref=e162]: Porte Sud · Entrée générale
                          - generic [ref=e163]:
                            - generic [ref=e164]: "Laisse entrer :"
                            - generic [ref=e165]:
                              - generic [ref=e167]: SIMPLE
                              - generic [ref=e168]: ", pastille blanc"
                            - generic [ref=e169]:
                              - generic [ref=e171]: VIP
                              - generic [ref=e172]: ", pastille or"
                            - generic [ref=e173]:
                              - generic [ref=e175]: VVIP
                              - generic [ref=e176]: ", pastille violet"
                        - listitem [ref=e177]:
                          - paragraph [ref=e178]: Accès carré · Carré VIP
                          - generic [ref=e179]:
                            - generic [ref=e180]: "Laisse entrer :"
                            - generic [ref=e181]:
                              - generic [ref=e183]: VIP
                              - generic [ref=e184]: ", pastille or"
                            - generic [ref=e185]:
                              - generic [ref=e187]: VVIP
                              - generic [ref=e188]: ", pastille violet"
                - generic [ref=e189]:
                  - generic [ref=e190]:
                    - paragraph [ref=e191]: Vous (organisatrice) — toutes les portes
                    - paragraph [ref=e192]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
                  - link "Scanner les billets" [ref=e193] [cursor=pointer]:
                    - /url: /partner/scan
                - list "Contrôleurs de l’équipe" [ref=e196]:
                  - listitem [ref=e197]:
                    - generic [ref=e198]:
                      - generic [ref=e199]:
                        - generic [ref=e200]:
                          - paragraph [ref=e201]: Mamadou Sall
                          - paragraph [ref=e202]: Actif depuis le 16 déc. 2026
                        - generic [ref=e203]: Prêt
                      - generic [ref=e205]:
                        - paragraph [ref=e206]: 70 000 01 10
                        - generic [ref=e207]:
                          - link "Appeler Mamadou Sall" [ref=e208] [cursor=pointer]:
                            - /url: tel:+221700000110
                            - generic [ref=e211]: Appeler
                          - link "Écrire à Mamadou Sall sur WhatsApp" [ref=e212] [cursor=pointer]:
                            - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2019%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=e215]: WhatsApp
                      - list "Événements de Mamadou Sall" [ref=e218]:
                        - listitem [ref=e219]:
                          - paragraph [ref=e220]: "Porte : Porte Nord · Entrée générale"
                          - generic [ref=e221]:
                            - generic [ref=e222]: "Laisse entrer :"
                            - generic [ref=e223]:
                              - generic [ref=e225]: SIMPLE
                              - generic [ref=e226]: ", pastille blanc"
                            - generic [ref=e227]:
                              - generic [ref=e229]: VIP
                              - generic [ref=e230]: ", pastille or"
                            - generic [ref=e231]:
                              - generic [ref=e233]: VVIP
                              - generic [ref=e234]: ", pastille violet"
                          - generic [ref=e235]:
                            - generic [ref=e236]: Sans espèces
                            - generic [ref=e238]: Aucune entrée
                          - generic [ref=e240]:
                            - button "Modifier" [ref=e241] [cursor=pointer]
                            - button "Retirer de cet événement" [ref=e243] [cursor=pointer]
                      - button "Retirer de l’équipe" [ref=e246] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e248]:
        - link "Accueil" [ref=e249] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e256] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e260] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e268] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e272] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e277]
  - dialog [ref=e280]:
    - generic [ref=e281]:
      - generic [ref=e283]:
        - heading "Mamadou Sall · Grande soirée du Monument de la Renaissance" [level=2] [ref=e284]
        - paragraph [ref=e285]: Porte Nord · Entrée générale · Sans espèces
      - button "Fermer" [ref=e286] [cursor=pointer]
    - generic [ref=e292]:
      - generic [ref=e293]:
        - generic [ref=e294]: Porte
        - combobox "Porte" [active] [ref=e297] [cursor=pointer]:
          - option "Aucune porte"
          - option "Porte Nord · Entrée générale" [selected]
          - option "Porte Sud · Entrée générale"
          - option "Accès carré · Carré VIP"
      - generic [ref=e298]:
        - generic [ref=e299]: "Laisse entrer :"
        - generic [ref=e300]:
          - generic [ref=e302]: SIMPLE
          - generic [ref=e303]: ", pastille blanc"
        - generic [ref=e304]:
          - generic [ref=e306]: VIP
          - generic [ref=e307]: ", pastille or"
        - generic [ref=e308]:
          - generic [ref=e310]: VVIP
          - generic [ref=e311]: ", pastille violet"
      - generic [ref=e313]:
        - generic [ref=e314]:
          - generic [ref=e315] [cursor=pointer]: Peut changer de porte
          - paragraph [ref=e316]: Choisit lui-même sa porte dans le scanner.
        - generic [ref=e317]:
          - generic [aria-hidden] [ref=e318]: Désactivé
          - switch "Peut changer de porte" [ref=e319] [cursor=pointer]
      - generic [ref=e322]:
        - generic [ref=e323]:
          - generic [ref=e324] [cursor=pointer]: Encaisser les espèces
          - paragraph [ref=e325]: Vend des billets au guichet de cet événement.
        - generic [ref=e326]:
          - generic [aria-hidden] [ref=e327]: Désactivé
          - switch "Encaisser les espèces" [ref=e328] [cursor=pointer]
    - generic [ref=e330]:
      - button "Fermer" [ref=e331] [cursor=pointer]
      - button "Enregistrer" [ref=e333] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-equipe-portes__mobile__sombre.png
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