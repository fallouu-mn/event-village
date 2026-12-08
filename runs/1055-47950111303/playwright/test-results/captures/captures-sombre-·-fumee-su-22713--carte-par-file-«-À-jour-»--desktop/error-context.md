# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-accueil-a-faire — Administration — accueil : « À faire aujourd’hui » en tête (une carte par file, « À jour »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-accueil-a-faire__ordinateur__sombre.png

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
    - complementary [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=e16]:
        - generic [ref=e17]: Administration
        - link "Tableau de bord" [ref=e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=e29]:
          - paragraph [ref=e30]: Gestion
          - generic [ref=e31]:
            - link "Événements" [ref=e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=e69]:
          - paragraph [ref=e70]: Finances
          - generic [ref=e71]:
            - link "Finance" [ref=e72] [cursor=pointer]:
              - /url: /admin/finance
            - link "Abonnements" [ref=e76] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=e80] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=e85]:
          - paragraph [ref=e86]: Engagement
          - generic [ref=e87]:
            - link "Parrainage" [ref=e88] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=e93] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=e98] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=e102]:
          - paragraph [ref=e103]: Système
          - generic [ref=e104]:
            - link "Réglages" [ref=e105] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=e110] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=e116] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=e121] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=e128] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=e136] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=e142] [cursor=pointer]:
          - /url: /
      - generic [ref=e147]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=e148] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e150]: ES
          - generic [ref=e151]:
            - generic [ref=e152]: Elhadji SuperAdmin
            - generic [ref=e153]: Super-administrateur
        - generic [ref=e154]:
          - button "Se déconnecter" [ref=e155] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e160] [cursor=pointer]':
            - generic [ref=e161]: "Mode d'affichage :"
            - generic [ref=e162]: passer en mode clair
    - generic [ref=e168]:
      - banner [ref=e169]:
        - link "Rechercher un événement…" [ref=e171] [cursor=pointer]:
          - /url: /explore
        - generic [ref=e176]:
          - button "Notifications, 65 non lues" [ref=e178] [cursor=pointer]:
            - generic [ref=e182]: "65"
          - button "Elhadji SuperAdmin" [ref=e184] [cursor=pointer]:
            - generic [aria-hidden] [ref=e185]: ES
      - main [ref=e187]:
        - generic [ref=e189]:
          - generic [ref=e191]:
            - generic [ref=e192]:
              - heading "Tableau de bord" [level=1] [ref=e193]
              - paragraph [ref=e194]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=e195]:
              - status [ref=e196]: Mis à jour à 00:28
              - button "Actualiser" [ref=e198] [cursor=pointer]
          - region [ref=e206]:
            - heading "À faire aujourd’hui" [level=2] [ref=e207]
            - list [ref=e208]:
              - listitem [ref=e209]:
                - paragraph [ref=e215]: "Argent qui attend : 2 versements à reprendre, 3 créances"
                - paragraph [ref=e216]: 17 850 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes. 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village.
                - link "Voir l’argent qui attend" [ref=e217] [cursor=pointer]:
                  - /url: "#argent-qui-attend"
              - listitem [ref=e222]:
                - paragraph [ref=e229]: 3 événements à valider
                - paragraph [ref=e230]: Le plus ancien attend depuis 23 jours.
                - link "Examiner les événements" [ref=e231] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=e236]:
                - paragraph [ref=e243]: 2 candidatures de partenaires
                - paragraph [ref=e244]: Dont 1 dossier complété après un refus.
                - link "Examiner les candidatures" [ref=e245] [cursor=pointer]:
                  - /url: /admin/dashboard?partenaires=EN_ATTENTE#partenaires
              - listitem [ref=e250]:
                - paragraph [ref=e257]: 2 événements suspendus à décider
                - paragraph [ref=e258]: "1 dont la date est passée : clôturez-le ou annulez-le. 1 à venir : réactivez-le ou annulez-le."
                - link "Voir les événements suspendus" [ref=e259] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=e264]:
                - paragraph [ref=e270]: 1 écart de caisse à valider
                - paragraph [ref=e271]: "Événement : « Soirée Gorée ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=e272] [cursor=pointer]:
                  - /url: /partner/events/00000000-0000-4000-8000-00000000f3b1?tab=caisse
            - list "À jour" [ref=e277]:
              - listitem [ref=e278]: "Envois en échec aujourd’hui : aucun"
              - listitem [ref=e282]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=e287]:
            - heading "Argent qui attend" [level=2] [ref=e288]
            - list [ref=e289]:
              - listitem [ref=e290]:
                - paragraph [ref=e296]: 2 versements à reprendre
                - paragraph [ref=e297]: 17 850 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=e298] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=e303]:
                - paragraph [ref=e312]: 6 remboursements à verser
                - paragraph [ref=e313]: 63 000 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=e314] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
              - listitem [ref=e319]:
                - paragraph [ref=e326]: 3 créances
                - paragraph [ref=e327]: 12 450 F CFA que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains.
                - link "Voir les créances" [ref=e328] [cursor=pointer]:
                  - /url: /admin/finance#creances
          - region [ref=e333]:
            - heading "Indicateurs" [level=2] [ref=e334]
            - generic [ref=e335]:
              - generic [ref=e336]:
                - paragraph [ref=e338]: Gagné par Event Village
                - paragraph [ref=e342]: 59 201,84 F CFA
                - paragraph [ref=e343]: Ce mois-ci, du 1er au 8 décembre 2026. Détail sur la page Finance.
              - generic [ref=e344]:
                - paragraph [ref=e346]: Encaissé ce mois-ci
                - paragraph [ref=e351]: 2 053 875 F CFA
                - paragraph [ref=e352]: Paiements en ligne, frais de service compris.
              - generic [ref=e353]:
                - paragraph [ref=e355]: Partenaires validés
                - paragraph [ref=e361]: "6"
                - paragraph [ref=e362]: sur 6 inscrits
              - generic [ref=e363]:
                - paragraph [ref=e365]: Utilisateurs inscrits
                - paragraph [ref=e372]: "43"
                - paragraph [ref=e373]: 0 ambassadeur(s) actif(s)
          - region [ref=e374]:
            - generic [ref=e375]:
              - heading "Candidatures des partenaires" [level=2] [ref=e376]
              - paragraph [ref=e377]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=e379]:
              - tab "En attente" [selected] [ref=e380] [cursor=pointer]
              - tab "Validés" [ref=e382] [cursor=pointer]
              - tab "Refusés" [ref=e384] [cursor=pointer]
              - tab "Tous" [ref=e386] [cursor=pointer]
            - tabpanel "En attente" [ref=e388]:
              - alert [ref=e389]:
                - heading "Candidatures indisponibles" [level=3] [ref=e393]
                - paragraph [ref=e394]: Impossible de charger les partenaires pour le moment.
                - button "Réessayer" [ref=e395] [cursor=pointer]
          - region [ref=e403]:
            - heading "Raccourcis" [level=2] [ref=e404]
            - generic [ref=e405]:
              - link "Parrainage et ambassadeurs" [ref=e406] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=e412] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=e417] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=e424]:
    - generic [ref=e430]:
      - paragraph [ref=e431]: Erreur
      - paragraph [ref=e432]: Impossible d'actualiser les données du tableau de bord d'administration.
    - button "Réessayer" [ref=e433] [cursor=pointer]
    - button "Fermer le message" [ref=e434] [cursor=pointer]
  - alert [ref=e439]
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
      |                                                                   ^ Error: contrôles bloquants de admin-accueil-a-faire__ordinateur__sombre.png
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