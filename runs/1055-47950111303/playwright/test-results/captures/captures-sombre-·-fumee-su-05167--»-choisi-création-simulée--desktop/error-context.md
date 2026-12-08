# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-droits-apres-creation — Administration — après la création d’un administrateur : ses droits, profil « Validation » choisi (création simulée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-droits-apres-creation__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "erreur de console : Failed to load resource: the server responded with a status of 500 (Internal Server Error) (http://localhost:3000/api/admin/partners?status=ALL)",
+   "erreur de console : [AdminUsers] fiches partenaires non lues (HTTP 500) (http://localhost:3000/_next/static/chunks/app/admin/users/page-297b5d0c57546ec7.js)",
+   "requête en échec : 500 GET localhost:3000/api/admin/partners?status=ALL",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
          - generic [ref=e190]:
            - link "Accueil de l’administration" [ref=e192] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e197]:
              - generic [ref=e198]:
                - heading "Comptes et administrateurs" [level=1] [ref=e199]
                - paragraph [ref=e200]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e201]:
                - button "Actualiser" [ref=e202] [cursor=pointer]
                - button "Créer un compte" [ref=e210] [cursor=pointer]
          - generic [ref=e216]:
            - searchbox "Rechercher un compte" [ref=e218]
            - group "Filtrer par rôle" [ref=e219]:
              - button "Tous" [pressed] [ref=e220] [cursor=pointer]:
                - generic [aria-hidden] [ref=e221]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e222] [cursor=pointer]
              - button "Administrateur" [ref=e223] [cursor=pointer]
              - button "Partenaire" [ref=e224] [cursor=pointer]
              - button "Contrôleur" [ref=e225] [cursor=pointer]
              - button "Client" [ref=e226] [cursor=pointer]
          - generic [ref=e227]:
            - heading "Aucun compte" [level=3] [ref=e234]
            - paragraph [ref=e235]: Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi.
  - status [ref=e236]:
    - generic [ref=e241]:
      - paragraph [ref=e242]: C’est fait
      - paragraph [ref=e243]: "Compte Administrateur de Awa Ndiaye créé. Le lien d’activation est parti par SMS (valable 24 heures). Il n’a encore aucun droit : choisissez-les maintenant."
    - button "Fermer le message" [ref=e244] [cursor=pointer]
  - alert [ref=e249]
  - dialog [ref=e252]:
    - generic [ref=e253]:
      - generic [ref=e260]:
        - heading "Droits de Awa Ndiaye" [level=2] [ref=e261]
        - paragraph [ref=e262]: Effet immédiat ; la personne voit ses nouveaux écrans en rechargeant la page. Elle n’est pas prévenue.
      - button "Fermer" [ref=e263] [cursor=pointer]
    - generic [ref=e269]:
      - paragraph [ref=e270]: Partez d’un profil prêt, puis ajustez les cases. Un droit qui modifie amène toujours le droit de voir.
      - generic [ref=e271]:
        - group "Profils prêts" [ref=e272]:
          - button "Validation" [active] [ref=e273] [cursor=pointer]
          - button "Support client" [ref=e275] [cursor=pointer]
          - button "Finance" [ref=e277] [cursor=pointer]
          - button "Lecture seule" [ref=e279] [cursor=pointer]
          - button "Aucun droit" [ref=e281] [cursor=pointer]
        - generic [ref=e283]:
          - group "Événements et partenaires" [ref=e284]:
            - generic [ref=e286] [cursor=pointer]:
              - checkbox "Consulter les événements Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues." [checked] [ref=e287]
              - generic [ref=e288]:
                - generic [ref=e289]: Consulter les événements
                - generic [ref=e290]: Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
            - generic [ref=e291] [cursor=pointer]:
              - checkbox "Gérer les événements Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse." [checked] [ref=e292]
              - generic [ref=e293]:
                - generic [ref=e294]: Gérer les événements
                - generic [ref=e295]: Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
            - generic [ref=e296] [cursor=pointer]:
              - 'checkbox "Consulter les partenaires et leurs contacts Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts." [checked] [ref=e297]'
              - generic [ref=e298]:
                - generic [ref=e299]: Consulter les partenaires et leurs contacts
                - generic [ref=e300]: "Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
            - generic [ref=e301] [cursor=pointer]:
              - checkbox "Valider les partenaires Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu." [checked] [ref=e302]
              - generic [ref=e303]:
                - generic [ref=e304]: Valider les partenaires
                - generic [ref=e305]: Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
            - generic [ref=e306] [cursor=pointer]:
              - 'checkbox "Suspendre les partenaires Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, ce droit ne suffit pas à un administrateur." [ref=e307]'
              - generic [ref=e308]:
                - generic [ref=e309]: Suspendre les partenaires
                - generic [ref=e310]: "Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, ce droit ne suffit pas à un administrateur."
            - generic [ref=e311] [cursor=pointer]:
              - checkbox "Valider les salles et les établissements Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue." [checked] [ref=e312]
              - generic [ref=e313]:
                - generic [ref=e314]: Valider les salles et les établissements
                - generic [ref=e315]: Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
          - group "Comptes et messages" [ref=e316]:
            - generic [ref=e318] [cursor=pointer]:
              - checkbox "Consulter les comptes Voir la liste des comptes et les chercher." [ref=e319]
              - generic [ref=e320]:
                - generic [ref=e321]: Consulter les comptes
                - generic [ref=e322]: Voir la liste des comptes et les chercher.
            - generic [ref=e323] [cursor=pointer]:
              - checkbox "Gérer les comptes Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur." [ref=e324]
              - generic [ref=e325]:
                - generic [ref=e326]: Gérer les comptes
                - generic [ref=e327]: Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
            - generic [ref=e328] [cursor=pointer]:
              - checkbox "Consulter les envois de messages Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes." [ref=e329]
              - generic [ref=e330]:
                - generic [ref=e331]: Consulter les envois de messages
                - generic [ref=e332]: Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
            - generic [ref=e333] [cursor=pointer]:
              - checkbox "Relancer les envois de messages Relancer un envoi en échec." [ref=e334]
              - generic [ref=e335]:
                - generic [ref=e336]: Relancer les envois de messages
                - generic [ref=e337]: Relancer un envoi en échec.
            - generic [ref=e338] [cursor=pointer]:
              - checkbox "Gérer les communications Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur)." [ref=e339]
              - generic [ref=e340]:
                - generic [ref=e341]: Gérer les communications
                - generic [ref=e342]: Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
          - group "Argent" [ref=e343]:
            - generic [ref=e345] [cursor=pointer]:
              - 'checkbox "Consulter les paiements Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances." [ref=e346]'
              - generic [ref=e347]:
                - generic [ref=e348]: Consulter les paiements
                - generic [ref=e349]: "Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
            - generic [ref=e350] [cursor=pointer]:
              - 'checkbox "Gérer les remboursements Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé." [ref=e351]'
              - generic [ref=e352]:
                - generic [ref=e353]: Gérer les remboursements
                - generic [ref=e354]: "Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
            - generic [ref=e355] [cursor=pointer]:
              - checkbox "Gérer le parrainage Voir les taux du parrainage." [ref=e356]
              - generic [ref=e357]:
                - generic [ref=e358]: Gérer le parrainage
                - generic [ref=e359]: Voir les taux du parrainage.
            - generic [ref=e360] [cursor=pointer]:
              - 'checkbox "Consulter les statistiques Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes." [ref=e361]'
              - generic [ref=e362]:
                - generic [ref=e363]: Consulter les statistiques
                - generic [ref=e364]: "Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
          - group "Terrain et réglages" [ref=e365]:
            - generic [ref=e367] [cursor=pointer]:
              - checkbox "Contrôler les entrées et tenir une caisse Contrôler les entrées et tenir une caisse sur un événement." [ref=e368]
              - generic [ref=e369]:
                - generic [ref=e370]: Contrôler les entrées et tenir une caisse
                - generic [ref=e371]: Contrôler les entrées et tenir une caisse sur un événement.
            - generic [ref=e372] [cursor=pointer]:
              - checkbox "Lire les réglages Lire les réglages de la plateforme ; seul le super-administrateur les change." [ref=e373]
              - generic [ref=e374]:
                - generic [ref=e375]: Lire les réglages
                - generic [ref=e376]: Lire les réglages de la plateforme ; seul le super-administrateur les change.
      - generic [ref=e377]:
        - button "Annuler" [ref=e378] [cursor=pointer]
        - button "Enregistrer les droits" [ref=e380] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-droits-apres-creation__ordinateur__sombre.png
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