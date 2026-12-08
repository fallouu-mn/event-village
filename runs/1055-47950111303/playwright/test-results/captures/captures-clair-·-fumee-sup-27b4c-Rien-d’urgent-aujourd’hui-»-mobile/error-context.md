# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · fumee-superadmin >> admin-accueil-rien-a-faire — Administration — accueil : « Rien d’urgent aujourd’hui. »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-accueil-rien-a-faire__mobile__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "erreur de console : Failed to load resource: the server responded with a status of 500 (Internal Server Error) (http://localhost:3000/api/admin/partners?status=EN_ATTENTE)",
+   "erreur de console : Failed to load resource: the server responded with a status of 500 (Internal Server Error) (http://localhost:3000/api/admin/partners?status=EN_ATTENTE)",
+   "erreur de console : [admin/dashboard] liste des partenaires en échec Error: Impossible de charger les partenaires pour le moment.
+     at PatchedError (<anonymous>:129:77)
+     at http://localhost:3000/_next/static/chunks/app/admin/dashboard/page-e835fc6ff170c69e.js:1:32633
+     at async Promise.all (index 1)
+     at async (http://localhost:3000/_next/static/chunks/app/admin/dashboard/page-e835fc6ff170c69e.js)",
+   "requête en échec : 500 GET localhost:3000/api/admin/partners?status=EN_ATTENTE",
+   "requête en échec : 500 GET localhost:3000/api/admin/partners?status=EN_ATTENTE",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 65 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "65"
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode sombre
          - link "Mon profil (Elhadji SuperAdmin)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: ES
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e36]:
            - generic [ref=e37]:
              - heading "Tableau de bord" [level=1] [ref=e38]
              - paragraph [ref=e39]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=e40]:
              - status [ref=e41]: Mis à jour à 00:11
              - button "Actualiser" [ref=e43] [cursor=pointer]
          - region [ref=e51]:
            - heading "À faire aujourd’hui" [level=2] [ref=e52]
            - paragraph [ref=e53]: Rien d’urgent aujourd’hui.
            - list "À jour" [ref=e57]:
              - listitem [ref=e58]: "Argent qui attend : aucun versement à reprendre, aucune créance"
              - listitem [ref=e62]: "Événements à valider : aucun"
              - listitem [ref=e66]: "Candidatures de partenaires : aucune"
              - listitem [ref=e70]: "Événements suspendus : aucun"
              - listitem [ref=e74]: "Écarts de caisse à valider : aucun"
              - listitem [ref=e78]: "Envois en échec aujourd’hui : aucun"
              - listitem [ref=e82]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=e87]:
            - heading "Argent qui attend" [level=2] [ref=e88]
            - list [ref=e89]:
              - listitem [ref=e90]:
                - paragraph [ref=e96]: 2 versements à reprendre
                - paragraph [ref=e97]: 17 850 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=e98] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=e103]:
                - paragraph [ref=e112]: 6 remboursements à verser
                - paragraph [ref=e113]: 63 000 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=e114] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
              - listitem [ref=e119]:
                - paragraph [ref=e126]: 3 créances
                - paragraph [ref=e127]: 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains.
                - link "Voir les créances" [ref=e128] [cursor=pointer]:
                  - /url: /admin/finance#creances
          - region [ref=e133]:
            - heading "Indicateurs" [level=2] [ref=e134]
            - generic [ref=e135]:
              - generic [ref=e136]:
                - paragraph [ref=e138]: Gagné par Event Village
                - paragraph [ref=e142]: 59 201,84 F CFA
                - paragraph [ref=e143]: Ce mois-ci, du 1er au 8 décembre 2026. Détail sur la page Finance.
              - generic [ref=e144]:
                - paragraph [ref=e146]: Encaissé ce mois-ci
                - paragraph [ref=e151]: 2 053 875 F CFA
                - paragraph [ref=e152]: Paiements en ligne, frais de service compris.
              - generic [ref=e153]:
                - paragraph [ref=e155]: Partenaires validés
                - paragraph [ref=e161]: "6"
                - paragraph [ref=e162]: sur 6 inscrits
              - generic [ref=e163]:
                - paragraph [ref=e165]: Utilisateurs inscrits
                - paragraph [ref=e172]: "43"
                - paragraph [ref=e173]: 0 ambassadeur(s) actif(s)
          - region [ref=e174]:
            - generic [ref=e175]:
              - heading "Candidatures des partenaires" [level=2] [ref=e176]
              - paragraph [ref=e177]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=e179]:
              - tab "En attente" [selected] [ref=e180] [cursor=pointer]
              - tab "Validés" [ref=e182] [cursor=pointer]
              - tab "Refusés" [ref=e184] [cursor=pointer]
              - tab "Tous" [ref=e186] [cursor=pointer]
            - tabpanel "En attente" [ref=e188]:
              - status "Chargement des partenaires" [ref=e189]
          - region [ref=e193]:
            - heading "Raccourcis" [level=2] [ref=e194]
            - generic [ref=e195]:
              - link "Parrainage et ambassadeurs" [ref=e196] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=e202] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=e207] [cursor=pointer]:
                - /url: /admin/services
    - navigation "Navigation rapide":
      - generic [ref=e214]:
        - link "Accueil" [ref=e216] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e224] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e229] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e237] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e242] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e247]:
    - generic [ref=e253]:
      - paragraph [ref=e254]: Erreur
      - paragraph [ref=e255]: Impossible d'actualiser les données du tableau de bord d'administration.
    - button "Réessayer" [ref=e256] [cursor=pointer]
    - button "Fermer le message" [ref=e257] [cursor=pointer]
  - alert [ref=e262]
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
      |                                                                   ^ Error: contrôles bloquants de admin-accueil-rien-a-faire__mobile__clair.png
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