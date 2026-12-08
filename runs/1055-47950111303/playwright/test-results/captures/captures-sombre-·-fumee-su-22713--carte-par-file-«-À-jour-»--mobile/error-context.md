# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-accueil-a-faire — Administration — accueil : « À faire aujourd’hui » en tête (une carte par file, « À jour »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-accueil-a-faire__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 14

- Array []
+ Array [
+   "erreur de console : Failed to load resource: the server responded with a status of 500 (Internal Server Error) (http://localhost:3000/api/admin/partners?status=EN_ATTENTE)",
+   "erreur de console : [admin/dashboard] liste des partenaires en échec Error: Impossible de charger les partenaires pour le moment.
+     at PatchedError (<anonymous>:129:77)
+     at http://localhost:3000/_next/static/chunks/app/admin/dashboard/page-e835fc6ff170c69e.js:1:32633 (http://localhost:3000/_next/static/chunks/app/admin/dashboard/page-e835fc6ff170c69e.js)",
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
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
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
              - status [ref=e41]: Mis à jour à 00:16
              - button "Actualiser" [ref=e43] [cursor=pointer]
          - region [ref=e51]:
            - heading "À faire aujourd’hui" [level=2] [ref=e52]
            - list [ref=e53]:
              - listitem [ref=e54]:
                - paragraph [ref=e60]: "Argent qui attend : 2 versements à reprendre, 3 créances"
                - paragraph [ref=e61]: 17 850 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes. 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village.
                - link "Voir l’argent qui attend" [ref=e62] [cursor=pointer]:
                  - /url: "#argent-qui-attend"
              - listitem [ref=e67]:
                - paragraph [ref=e74]: 3 événements à valider
                - paragraph [ref=e75]: Le plus ancien attend depuis 23 jours.
                - link "Examiner les événements" [ref=e76] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=e81]:
                - paragraph [ref=e88]: 2 candidatures de partenaires
                - paragraph [ref=e89]: Dont 1 dossier complété après un refus.
                - link "Examiner les candidatures" [ref=e90] [cursor=pointer]:
                  - /url: /admin/dashboard?partenaires=EN_ATTENTE#partenaires
              - listitem [ref=e95]:
                - paragraph [ref=e102]: 2 événements suspendus à décider
                - paragraph [ref=e103]: "1 dont la date est passée : clôturez-le ou annulez-le. 1 à venir : réactivez-le ou annulez-le."
                - link "Voir les événements suspendus" [ref=e104] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=e109]:
                - paragraph [ref=e115]: 1 écart de caisse à valider
                - paragraph [ref=e116]: "Événement : « Soirée Gorée ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=e117] [cursor=pointer]:
                  - /url: /partner/events/00000000-0000-4000-8000-00000000f3b1?tab=caisse
            - list "À jour" [ref=e122]:
              - listitem [ref=e123]: "Envois en échec aujourd’hui : aucun"
              - listitem [ref=e127]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=e132]:
            - heading "Argent qui attend" [level=2] [ref=e133]
            - list [ref=e134]:
              - listitem [ref=e135]:
                - paragraph [ref=e141]: 2 versements à reprendre
                - paragraph [ref=e142]: 17 850 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=e143] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=e148]:
                - paragraph [ref=e157]: 6 remboursements à verser
                - paragraph [ref=e158]: 63 000 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=e159] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
              - listitem [ref=e164]:
                - paragraph [ref=e171]: 3 créances
                - paragraph [ref=e172]: 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains.
                - link "Voir les créances" [ref=e173] [cursor=pointer]:
                  - /url: /admin/finance#creances
          - region [ref=e178]:
            - heading "Indicateurs" [level=2] [ref=e179]
            - generic [ref=e180]:
              - generic [ref=e181]:
                - paragraph [ref=e183]: Gagné par Event Village
                - paragraph [ref=e187]: 59 201,84 F CFA
                - paragraph [ref=e188]: Ce mois-ci, du 1er au 8 décembre 2026. Détail sur la page Finance.
              - generic [ref=e189]:
                - paragraph [ref=e191]: Encaissé ce mois-ci
                - paragraph [ref=e196]: 2 053 875 F CFA
                - paragraph [ref=e197]: Paiements en ligne, frais de service compris.
              - generic [ref=e198]:
                - paragraph [ref=e200]: Partenaires validés
                - paragraph [ref=e206]: "6"
                - paragraph [ref=e207]: sur 6 inscrits
              - generic [ref=e208]:
                - paragraph [ref=e210]: Utilisateurs inscrits
                - paragraph [ref=e217]: "43"
                - paragraph [ref=e218]: 0 ambassadeur(s) actif(s)
          - region [ref=e219]:
            - generic [ref=e220]:
              - heading "Candidatures des partenaires" [level=2] [ref=e221]
              - paragraph [ref=e222]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=e224]:
              - tab "En attente" [selected] [ref=e225] [cursor=pointer]
              - tab "Validés" [ref=e227] [cursor=pointer]
              - tab "Refusés" [ref=e229] [cursor=pointer]
              - tab "Tous" [ref=e231] [cursor=pointer]
            - tabpanel "En attente" [ref=e233]:
              - alert [ref=e234]:
                - heading "Candidatures indisponibles" [level=3] [ref=e238]
                - paragraph [ref=e239]: Impossible de charger les partenaires pour le moment.
                - button "Réessayer" [ref=e240] [cursor=pointer]
          - region [ref=e248]:
            - heading "Raccourcis" [level=2] [ref=e249]
            - generic [ref=e250]:
              - link "Parrainage et ambassadeurs" [ref=e251] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=e257] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=e262] [cursor=pointer]:
                - /url: /admin/services
    - navigation "Navigation rapide":
      - generic [ref=e269]:
        - link "Accueil" [ref=e271] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e279] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e284] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e292] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e297] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e302]:
    - generic [ref=e308]:
      - paragraph [ref=e309]: Erreur
      - paragraph [ref=e310]: Impossible d'actualiser les données du tableau de bord d'administration.
    - button "Réessayer" [ref=e311] [cursor=pointer]
    - button "Fermer le message" [ref=e312] [cursor=pointer]
  - alert [ref=e317]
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
      |                                                                   ^ Error: contrôles bloquants de admin-accueil-a-faire__mobile__sombre.png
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