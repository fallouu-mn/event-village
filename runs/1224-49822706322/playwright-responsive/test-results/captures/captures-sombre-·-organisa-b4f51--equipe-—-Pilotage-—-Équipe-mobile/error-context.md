# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-equipe — Pilotage — Équipe
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-equipe__mobile__sombre.png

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
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [active] [selected] [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Équipe" [ref=e109]:
              - region [ref=e111]:
                - generic [ref=e112]:
                  - generic [ref=e113]:
                    - heading "Équipe de cet événement" [level=2] [ref=e114]
                    - paragraph [ref=e115]: 3 contrôleurs · 3 prêts · 0 en attente
                    - status [ref=e116]: Mis à jour à 15:13
                  - button "Inviter un contrôleur" [ref=e119] [cursor=pointer]
                - group [ref=e125]:
                  - generic "Portes et couleurs" [ref=e126] [cursor=pointer]
                  - list "Portes et couleurs des événements" [ref=e127]:
                    - listitem [ref=e128]:
                      - generic [ref=e129]:
                        - paragraph [ref=e130]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                        - link "Modifier les portes et les couleurs" [ref=e131] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit?etape=controle
                      - paragraph [ref=e133]: "Pas de zones : chaque contrôleur laisse entrer toutes les catégories."
                - generic [ref=e134]:
                  - generic [ref=e135]:
                    - paragraph [ref=e136]: Vous (organisatrice) — toutes les portes
                    - paragraph [ref=e137]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
                  - link "Scanner les billets" [ref=e138] [cursor=pointer]:
                    - /url: /partner/scan
                - list "Contrôleurs de l’équipe" [ref=e141]:
                  - listitem [ref=e142]:
                    - generic [ref=e143]:
                      - generic [ref=e144]:
                        - generic [ref=e145]:
                          - paragraph [ref=e146]: Ibrahima Gueye
                          - paragraph [ref=e147]: Actif depuis le 16 déc. 2026
                        - generic [ref=e148]: Prêt
                      - generic [ref=e150]:
                        - paragraph [ref=e151]: 70 000 01 06
                        - generic [ref=e152]:
                          - link "Appeler Ibrahima Gueye" [ref=e153] [cursor=pointer]:
                            - /url: tel:+221700000106
                            - generic [ref=e156]: Appeler
                          - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=e157] [cursor=pointer]:
                            - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=e160]: WhatsApp
                      - list "Événements de Ibrahima Gueye" [ref=e163]:
                        - listitem [ref=e164]:
                          - paragraph [ref=e165]: "Point d’entrée : Entrée principale"
                          - paragraph [ref=e166]: "Laisse entrer : toutes les catégories"
                          - generic [ref=e167]:
                            - generic [ref=e168]: Espèces autorisées
                            - generic [ref=e170]:
                              - button "Caisse ouverte" [ref=e171] [cursor=pointer]
                              - button "32 entrées · dernier scan à 14:40" [ref=e172] [cursor=pointer]
                          - generic [ref=e173]:
                            - button "Modifier" [ref=e174] [cursor=pointer]
                            - button "Retirer de cet événement" [ref=e176] [cursor=pointer]
                      - button "Retirer de l’équipe" [ref=e179] [cursor=pointer]
                  - listitem [ref=e181]:
                    - generic [ref=e182]:
                      - generic [ref=e183]:
                        - generic [ref=e184]:
                          - paragraph [ref=e185]: Lamine Cissé
                          - paragraph [ref=e186]: Actif depuis le 16 déc. 2026
                        - generic [ref=e187]: Prêt
                      - generic [ref=e189]:
                        - paragraph [ref=e190]: 70 000 01 08
                        - generic [ref=e191]:
                          - link "Appeler Lamine Cissé" [ref=e192] [cursor=pointer]:
                            - /url: tel:+221700000108
                            - generic [ref=e195]: Appeler
                          - link "Écrire à Lamine Cissé sur WhatsApp" [ref=e196] [cursor=pointer]:
                            - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=e199]: WhatsApp
                      - list "Événements de Lamine Cissé" [ref=e202]:
                        - listitem [ref=e203]:
                          - paragraph [ref=e204]: "Point d’entrée : Entrée principale"
                          - paragraph [ref=e205]: "Laisse entrer : toutes les catégories"
                          - generic [ref=e206]:
                            - generic [ref=e207]: Espèces autorisées
                            - button "21 entrées · dernier scan à 14:36" [ref=e210] [cursor=pointer]
                          - generic [ref=e211]:
                            - button "Modifier" [ref=e212] [cursor=pointer]
                            - button "Retirer de cet événement" [ref=e214] [cursor=pointer]
                      - button "Retirer de l’équipe" [ref=e217] [cursor=pointer]
                  - listitem [ref=e219]:
                    - generic [ref=e220]:
                      - generic [ref=e221]:
                        - generic [ref=e222]:
                          - paragraph [ref=e223]: Seynabou Ba
                          - paragraph [ref=e224]: Actif depuis le 16 déc. 2026
                        - generic [ref=e225]: Prêt
                      - generic [ref=e227]:
                        - paragraph [ref=e228]: 70 000 01 07
                        - generic [ref=e229]:
                          - link "Appeler Seynabou Ba" [ref=e230] [cursor=pointer]:
                            - /url: tel:+221700000107
                            - generic [ref=e233]: Appeler
                          - link "Écrire à Seynabou Ba sur WhatsApp" [ref=e234] [cursor=pointer]:
                            - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=e237]: WhatsApp
                      - list "Événements de Seynabou Ba" [ref=e240]:
                        - listitem [ref=e241]:
                          - paragraph [ref=e242]: "Point d’entrée : Entrée VIP"
                          - paragraph [ref=e243]: "Laisse entrer : toutes les catégories"
                          - generic [ref=e244]:
                            - generic [ref=e245]: Espèces autorisées
                            - button "10 entrées · dernier scan à 14:32" [ref=e248] [cursor=pointer]
                          - generic [ref=e249]:
                            - button "Modifier" [ref=e250] [cursor=pointer]
                            - button "Retirer de cet événement" [ref=e252] [cursor=pointer]
                      - button "Retirer de l’équipe" [ref=e255] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e257]:
        - link "Accueil" [ref=e258] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e265] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e269] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e277] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e281] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e286]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-equipe__mobile__sombre.png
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