# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-annulation — Modale « Annuler l’événement » (impact, titre à retaper)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-annulation__mobile__sombre.png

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
                - heading "Festival Jazz sur le Fleuve" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: lun. 28 déc. 2026 à 18:00
                    - generic [ref=e65]: Quai des Pêcheurs, Saint-Louis
              - generic [ref=e70]:
                - link "Mettre en avant" [ref=e71] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [selected] [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e109]:
              - generic [ref=e110]:
                - region [ref=e111]:
                  - generic [ref=e113]:
                    - heading "Billetterie" [level=2] [ref=e114]
                    - paragraph [ref=e115]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e116]:
                    - generic [ref=e117]:
                      - paragraph [ref=e119]: Billets vendus
                      - paragraph [ref=e123]: "32"
                      - paragraph [ref=e124]: Toutes catégories, y compris désactivées
                    - generic [ref=e125]:
                      - paragraph [ref=e127]: Places en vente
                      - paragraph [ref=e133]: "370"
                      - paragraph [ref=e134]: Quantités mises en vente des catégories actives
                    - generic [ref=e135]:
                      - paragraph [ref=e137]: Places restantes
                      - paragraph [ref=e142]: "338"
                      - paragraph [ref=e143]: Dans les catégories actives
                    - generic [ref=e144]:
                      - paragraph [ref=e146]: Invitations
                      - paragraph [ref=e152]: "0"
                      - paragraph [ref=e153]: Places offertes, comptées à part
                - region [ref=e154]:
                  - generic [ref=e156]:
                    - heading "Contrôle d’accès" [level=2] [ref=e157]
                    - paragraph [ref=e158]: Passages validés au scan et au guichet.
                  - generic [ref=e159]:
                    - generic [ref=e160]:
                      - paragraph [ref=e162]: Entrées
                      - paragraph [ref=e167]: "0"
                      - paragraph [ref=e168]: dont 0 au guichet
                    - generic [ref=e169]:
                      - paragraph [ref=e171]: Taux de présence
                      - paragraph [ref=e177]: 0 %
                      - paragraph [ref=e178]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e179]:
                  - generic [ref=e181]:
                    - heading "Recettes" [level=2] [ref=e182]
                    - paragraph [ref=e183]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e184]:
                    - generic [ref=e185]:
                      - paragraph [ref=e187]: Ventes en ligne (brut)
                      - paragraph [ref=e191]:
                        - generic [ref=e192]: 276 000 F CFA
                      - paragraph [ref=e193]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e194]:
                      - paragraph [ref=e196]: Remboursements
                      - paragraph [ref=e201]:
                        - generic [ref=e202]: 0 F CFA
                      - paragraph [ref=e203]: Billets payés en ligne puis remboursés
                    - generic [ref=e204]:
                      - paragraph [ref=e206]: Recettes nettes
                      - paragraph [ref=e210]:
                        - generic [ref=e211]: 276 000 F CFA
                      - paragraph [ref=e212]: Ventes en ligne moins les remboursements.
                    - generic [ref=e213]:
                      - paragraph [ref=e215]: Ventes en espèces
                      - paragraph [ref=e220]:
                        - generic [ref=e221]: 0 F CFA
                      - paragraph [ref=e222]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e223]:
                  - text: Chiffres calculés le
                  - time [ref=e224]: mer. 16 déc. 2026 à 15:13
                  - text: .
    - navigation "Navigation rapide":
      - generic [ref=e225]:
        - link "Accueil" [ref=e226] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e233] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e237] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e245] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e249] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e254]
  - alertdialog [ref=e257]:
    - generic [ref=e258]:
      - heading "Annuler l’événement ?" [level=2] [ref=e261]
      - button "Fermer" [ref=e262] [cursor=pointer]
    - generic [ref=e268]:
      - paragraph [ref=e273]: "L’annulation est définitive : la vente s’arrête, les participants sont prévenus et les billets payés en ligne sont remboursés automatiquement."
      - region [ref=e274]:
        - heading "Impact de l’annulation" [level=3] [ref=e275]
        - generic [ref=e276]:
          - generic [ref=e277]:
            - term [ref=e278]: Acheteurs à prévenir
            - definition [ref=e279]: "13"
          - generic [ref=e280]:
            - term [ref=e281]: Billets payés en ligne
            - definition [ref=e282]: "32"
          - generic [ref=e283]:
            - term [ref=e284]: Ventes au guichet
            - definition [ref=e285]: 0 billet, 0 F CFA
          - generic [ref=e286]:
            - term [ref=e287]: Billets gratuits et invitations
            - definition [ref=e288]: "0"
          - generic [ref=e289]:
            - term [ref=e290]: Remboursement en ligne (automatique)
            - definition [ref=e291]: 289 800 F CFA
          - generic [ref=e292]:
            - term [ref=e293]: Espèces à rembourser par l’organisateur (jamais par Event Village)
            - definition [ref=e294]: 0 F CFA
      - generic [ref=e295]:
        - generic [ref=e296]:
          - generic [ref=e297]:
            - text: Avis public aux participants*
            - generic [ref=e298]: (obligatoire)
          - generic [ref=e299]: 0 / 2000
        - textbox "Avis public aux participants (obligatoire)" [active] [ref=e300]
        - paragraph [ref=e301]: Affiché sur la page de l’événement et envoyé aux acheteurs. Expliquez la raison et la suite (remboursement, report éventuel).
      - generic [ref=e302]:
        - generic [ref=e303]:
          - generic [ref=e304]:
            - text: Motif interne*
            - generic [ref=e305]: (obligatoire)
          - generic [ref=e306]: 0 / 2000
        - textbox "Motif interne (obligatoire)" [ref=e307]
        - paragraph [ref=e308]: Visible seulement de l’organisateur et de l’équipe Event Village, jamais publié.
      - generic [ref=e309]:
        - generic [ref=e310]: "Pour confirmer, saisissez le titre exact de l’événement : « Festival Jazz sur le Fleuve »"
        - 'textbox "Pour confirmer, saisissez le titre exact de l’événement : « Festival Jazz sur le Fleuve »" [ref=e312]'
    - generic [ref=e313]:
      - button "Garder l’événement" [ref=e314] [cursor=pointer]
      - button "Confirmer l’annulation" [disabled] [ref=e316]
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-annulation__mobile__sombre.png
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