# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-notifications-detail — Administration — détail d’une notification en échec (Relancer)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-notifications-detail__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 40 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "40"
            - link "Mon profil (Aïda Diallo)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AD
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Toutes les notifications" [ref=e46] [cursor=pointer]:
              - /url: /admin/notifications
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]: En échec
                - heading "Confirmation d’achat" [level=1] [ref=e57]
                - paragraph [ref=e58]: SMS · créée le mer. 16 déc. 2026 à 14:43
              - button "Relancer" [ref=e60] [cursor=pointer]
          - region [ref=e66]:
            - heading "Envoi" [level=2] [ref=e67]
            - generic [ref=e68]:
              - generic [ref=e69]:
                - term [ref=e70]: Type
                - definition [ref=e71]: Confirmation d’achat
              - generic [ref=e72]:
                - term [ref=e73]: Canal
                - definition [ref=e74]: SMS
              - generic [ref=e75]:
                - term [ref=e76]: Statut
                - definition [ref=e77]:
                  - generic [ref=e78]: En échec
              - generic [ref=e81]:
                - term [ref=e82]: Motif
                - definition [ref=e83]: Fournisseur SMS indisponible
              - generic [ref=e84]:
                - term [ref=e85]: Précision
                - definition [ref=e86]: refus temporaire 5 (démonstration)
              - generic [ref=e87]:
                - term [ref=e88]: Famille
                - definition [ref=e89]: Indispensable (toujours envoyée)
              - generic [ref=e90]:
                - term [ref=e91]: Origine
                - definition [ref=e92]: Boîte d’envoi
              - generic [ref=e93]:
                - term [ref=e94]: Événement
                - definition [ref=e95]:
                  - generic [ref=e96]:
                    - generic [ref=e97]: Nuit du Sabar — édition d’automne
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e98]': Publié
              - generic [ref=e101]:
                - term [ref=e102]: Créée le
                - definition [ref=e103]:
                  - time [ref=e104]: mer. 16 déc. 2026 à 14:43
              - generic [ref=e105]:
                - term [ref=e106]: Prévue le
                - definition [ref=e107]:
                  - time [ref=e108]: mer. 16 déc. 2026 à 14:43
              - generic [ref=e109]:
                - term [ref=e110]: Envoyée le
                - definition [ref=e111]: —
          - region [ref=e112]:
            - heading "Destinataire" [level=2] [ref=e113]
            - generic [ref=e114]:
              - generic [ref=e115]:
                - term [ref=e116]: Compte
                - definition [ref=e117]: Moussa Sy
              - generic [ref=e118]:
                - term [ref=e119]: Téléphone
                - definition [ref=e120]: "+221700000202"
              - generic [ref=e121]:
                - term [ref=e122]: Email
                - definition [ref=e123]: moussa.sy.02@demo.eventvillage.local
          - region [ref=e124]:
            - heading "Décision" [level=2] [ref=e125]
            - generic [ref=e126]:
              - generic [ref=e127]:
                - term [ref=e128]: Moment
                - definition [ref=e129]:
                  - text: Au moment de l’envoi ·
                  - time [ref=e130]: mer. 16 déc. 2026 à 16:05
              - generic [ref=e131]:
                - term [ref=e132]: Décision
                - definition [ref=e133]: Envoyer
              - generic [ref=e134]:
                - term [ref=e135]: Compte du destinataire
                - definition [ref=e136]: Actif
              - generic [ref=e137]:
                - term [ref=e138]: Préférence
                - definition [ref=e139]: "Message indispensable : aucune préférence ne s’applique"
              - generic [ref=e140]:
                - term [ref=e141]: Événement à ce moment
                - definition [ref=e142]:
                  - generic [ref=e143]:
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e144]': Publié
                    - generic [ref=e147]:
                      - text: "Début :"
                      - time [ref=e148]: mer. 16 déc. 2026 à 15:30
              - generic [ref=e149]:
                - term [ref=e150]: Réponse du fournisseur SMS
                - definition [ref=e151]: Refusé par le fournisseur
              - generic [ref=e152]:
                - term [ref=e153]: Taille du SMS
                - definition [ref=e154]: 1 SMS facturé, alphabet standard
          - region [ref=e155]:
            - heading "Contenu" [level=2] [ref=e156]
            - generic [ref=e157]:
              - paragraph [ref=e158]: "Event Village : achat confirmé, 2 billets pour Nuit du Sabar - é... le 16 déc. à 15:30. Total payé 6 300 F CFA : http://localhost:3000/tickets"
              - paragraph [ref=e159]: Aperçu rendu par le serveur à partir des données de la notification.
          - region [ref=e160]:
            - heading "Tentatives" [level=2] [ref=e161]
            - generic [ref=e162]:
              - generic [ref=e163]:
                - term [ref=e164]: Tentatives
                - definition [ref=e165]: 5 sur 5
              - generic [ref=e166]:
                - term [ref=e167]: Relances manuelles
                - definition [ref=e168]: "0"
              - generic [ref=e169]:
                - term [ref=e170]: Dernière prise en charge
                - definition [ref=e171]:
                  - time [ref=e172]: mer. 16 déc. 2026 à 16:05
              - generic [ref=e173]:
                - term [ref=e174]: Prochain essai
                - definition [ref=e175]: —
              - generic [ref=e176]:
                - term [ref=e177]: Terminée le
                - definition [ref=e178]:
                  - time [ref=e179]: mer. 16 déc. 2026 à 16:05
    - navigation "Navigation rapide":
      - generic [ref=e180]:
        - link "Accueil" [ref=e181] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e188] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e192]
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
      |                                                                   ^ Error: contrôles bloquants de admin-notifications-detail__mobile__sombre.png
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