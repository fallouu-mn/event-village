# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-accueil-argent-qui-attend — Administration — accueil : l’argent qui attend dans « À faire maintenant » (lien vers la page Finance, lot 13g-1)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-accueil-argent-qui-attend__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Tableau de bord" [level=1] [ref=e47]
              - paragraph [ref=e48]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=e49]:
              - status [ref=e50]: Mis à jour à 15:16
              - button "Actualiser" [ref=e52] [cursor=pointer]
          - region [ref=e60]:
            - heading "À faire maintenant" [level=2] [ref=e61]
            - list [ref=e62]:
              - listitem [ref=e63]:
                - paragraph [ref=e69]: "Argent qui attend : 2 versements à reprendre, 3 créances"
                - paragraph [ref=e70]: 17 850 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes. 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village.
                - link "Voir les versements à reprendre" [ref=e71] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=e76]:
                - paragraph [ref=e83]: 3 événements à valider
                - paragraph [ref=e84]: Le plus ancien attend depuis 32 jours.
                - link "Examiner les événements" [ref=e85] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=e90]:
                - paragraph [ref=e97]: 2 candidatures de partenaires
                - paragraph [ref=e98]: Dont 1 dossier complété après un refus.
                - link "Examiner les candidatures" [ref=e99] [cursor=pointer]:
                  - /url: /admin/partners?partenaires=EN_ATTENTE
              - listitem [ref=e104]:
                - paragraph [ref=e111]: 2 événements suspendus à décider
                - paragraph [ref=e112]: "1 dont la date est passée : clôturez-le ou annulez-le. 1 à venir : réactivez-le ou annulez-le."
                - link "Voir les événements suspendus" [ref=e113] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=e118]:
                - paragraph [ref=e124]: 1 écart de caisse à valider
                - paragraph [ref=e125]: "Événement : « Soirée Gorée ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=e126] [cursor=pointer]:
                  - /url: /partner/events/00000000-0000-4000-8000-00000000f3b1?tab=caisse
          - region [ref=e131]:
            - generic [ref=e132]:
              - heading "Indicateurs" [level=2] [ref=e133]
              - group "Période des indicateurs" [ref=e134]:
                - button "7 jours" [ref=e135] [cursor=pointer]
                - button "30 jours" [ref=e137] [cursor=pointer]
                - button "Ce mois-ci" [pressed] [ref=e139] [cursor=pointer]
            - paragraph [ref=e141]: Ce mois-ci — du 1er au 16 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 16 novembre 2026).
            - generic [ref=e142]:
              - generic [ref=e147]:
                - paragraph [ref=e148]: Frais encaissés
                - paragraph [ref=e149]: 88 565,64 F CFA
                - paragraph [ref=e150]: 0 sur la période précédente.
              - generic [ref=e155]:
                - paragraph [ref=e156]: Billets vendus
                - paragraph [ref=e157]: "300"
                - paragraph [ref=e158]: 0 sur la période précédente.
              - generic [ref=e166]:
                - paragraph [ref=e167]: Nouveaux comptes
                - paragraph [ref=e168]: "71"
                - paragraph [ref=e169]: 0 sur la période précédente.
              - generic [ref=e176]:
                - paragraph [ref=e177]: Nouveaux partenaires
                - paragraph [ref=e178]: "6"
                - paragraph [ref=e179]: 0 sur la période précédente.
            - generic [ref=e180]:
              - region [ref=e181]:
                - generic [ref=e182]:
                  - heading "Ventes par jour" [level=3] [ref=e183]
                  - paragraph [ref=e184]: Billets créés chaque jour de la période (heure de Dakar).
                - 'img "Ventes par jour : 300 billets du 2026-12-01 au 2026-12-16" [ref=e185]':
                  - 'generic "2026-12-01 : 2 billet(s)" [ref=e186]'
                  - 'generic "2026-12-02 : 0 billet(s)" [ref=e187]'
                  - 'generic "2026-12-03 : 3 billet(s)" [ref=e188]'
                  - 'generic "2026-12-04 : 2 billet(s)" [ref=e189]'
                  - 'generic "2026-12-05 : 2 billet(s)" [ref=e190]'
                  - 'generic "2026-12-06 : 0 billet(s)" [ref=e191]'
                  - 'generic "2026-12-07 : 6 billet(s)" [ref=e192]'
                  - 'generic "2026-12-08 : 17 billet(s)" [ref=e193]'
                  - 'generic "2026-12-09 : 18 billet(s)" [ref=e194]'
                  - 'generic "2026-12-10 : 11 billet(s)" [ref=e195]'
                  - 'generic "2026-12-11 : 19 billet(s)" [ref=e196]'
                  - 'generic "2026-12-12 : 16 billet(s)" [ref=e197]'
                  - 'generic "2026-12-13 : 15 billet(s)" [ref=e198]'
                  - 'generic "2026-12-14 : 11 billet(s)" [ref=e199]'
                  - 'generic "2026-12-15 : 25 billet(s)" [ref=e200]'
                  - 'generic "2026-12-16 : 153 billet(s)" [ref=e201]'
                - generic [ref=e202]:
                  - generic [ref=e203]: 2026-12-01
                  - generic [ref=e204]: 300 billet(s)
                  - generic [ref=e205]: 2026-12-16
              - region [ref=e206]:
                - heading "Activité récente" [level=3] [ref=e207]
                - list [ref=e208]:
                  - listitem [ref=e209]:
                    - generic [ref=e211]:
                      - text: Événement soumis à validation
                      - time [ref=e212]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=e213]:
                    - generic [ref=e215]:
                      - text: Événement soumis à validation
                      - time [ref=e216]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=e217]:
                    - generic [ref=e219]:
                      - text: Événement soumis à validation
                      - time [ref=e220]: mer. 16 déc. 2026 à 14:51
                  - listitem [ref=e221]:
                    - generic [ref=e223]:
                      - text: Événement soumis à validation
                      - time [ref=e224]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e225]:
                    - generic [ref=e227]:
                      - text: Événement soumis à validation
                      - time [ref=e228]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e229]:
                    - generic [ref=e231]:
                      - text: Événement soumis à validation
                      - time [ref=e232]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e233]:
                    - generic [ref=e235]:
                      - text: Événement soumis à validation
                      - time [ref=e236]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e237]:
                    - generic [ref=e239]:
                      - text: Événement soumis à validation
                      - time [ref=e240]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e241]:
                    - generic [ref=e243]:
                      - text: Événement soumis à validation
                      - time [ref=e244]: mer. 16 déc. 2026 à 14:48
                  - listitem [ref=e245]:
                    - generic [ref=e247]:
                      - text: Événement soumis à validation
                      - time [ref=e248]: mer. 16 déc. 2026 à 14:46
          - region [ref=e249]:
            - heading "Raccourcis" [level=2] [ref=e250]
            - generic [ref=e251]:
              - link "Parrainage et ambassadeurs" [ref=e252] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=e258] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=e263] [cursor=pointer]:
                - /url: /admin/services
    - navigation "Navigation rapide":
      - generic [ref=e270]:
        - link "Accueil" [ref=e271] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e278] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e282] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e289] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e293] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e297]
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
      |                                                                   ^ Error: contrôles bloquants de admin-accueil-argent-qui-attend__mobile__sombre.png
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