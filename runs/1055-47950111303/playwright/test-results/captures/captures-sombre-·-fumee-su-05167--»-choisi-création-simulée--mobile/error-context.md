# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-droits-apres-creation — Administration — après la création d’un administrateur : ses droits, profil « Validation » choisi (création simulée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-droits-apres-creation__mobile__sombre.png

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
          - generic [ref=e35]:
            - link "Accueil de l’administration" [ref=e37] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e42]:
              - generic [ref=e43]:
                - heading "Comptes et administrateurs" [level=1] [ref=e44]
                - paragraph [ref=e45]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e46]:
                - button "Actualiser" [ref=e47] [cursor=pointer]
                - button "Créer un compte" [ref=e55] [cursor=pointer]
          - generic [ref=e61]:
            - searchbox "Rechercher un compte" [ref=e63]
            - group "Filtrer par rôle" [ref=e64]:
              - button "Tous" [pressed] [ref=e65] [cursor=pointer]:
                - generic [aria-hidden] [ref=e66]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e67] [cursor=pointer]
              - button "Administrateur" [ref=e68] [cursor=pointer]
              - button "Partenaire" [ref=e69] [cursor=pointer]
              - button "Contrôleur" [ref=e70] [cursor=pointer]
              - button "Client" [ref=e71] [cursor=pointer]
          - generic [ref=e72]:
            - heading "Aucun compte" [level=3] [ref=e79]
            - paragraph [ref=e80]: Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi.
    - navigation "Navigation rapide":
      - generic [ref=e81]:
        - link "Accueil" [ref=e83] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e91] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e96] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e104] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e109] [cursor=pointer]:
          - /url: /admin/audit
  - status [ref=e114]:
    - generic [ref=e119]:
      - paragraph [ref=e120]: C’est fait
      - paragraph [ref=e121]: "Compte Administrateur de Awa Ndiaye créé. Le lien d’activation est parti par SMS (valable 24 heures). Il n’a encore aucun droit : choisissez-les maintenant."
    - button "Fermer le message" [ref=e122] [cursor=pointer]
  - alert [ref=e127]
  - dialog [ref=e130]:
    - generic [ref=e131]:
      - generic [ref=e138]:
        - heading "Droits de Awa Ndiaye" [level=2] [ref=e139]
        - paragraph [ref=e140]: Effet immédiat ; la personne voit ses nouveaux écrans en rechargeant la page. Elle n’est pas prévenue.
      - button "Fermer" [ref=e141] [cursor=pointer]
    - generic [ref=e147]:
      - paragraph [ref=e148]: Partez d’un profil prêt, puis ajustez les cases. Un droit qui modifie amène toujours le droit de voir.
      - generic [ref=e149]:
        - group "Profils prêts" [ref=e150]:
          - button "Validation" [active] [ref=e151] [cursor=pointer]
          - button "Support client" [ref=e153] [cursor=pointer]
          - button "Finance" [ref=e155] [cursor=pointer]
          - button "Lecture seule" [ref=e157] [cursor=pointer]
          - button "Aucun droit" [ref=e159] [cursor=pointer]
        - generic [ref=e161]:
          - group "Événements et partenaires" [ref=e162]:
            - generic [ref=e164] [cursor=pointer]:
              - checkbox "Consulter les événements Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues." [checked] [ref=e165]
              - generic [ref=e166]:
                - generic [ref=e167]: Consulter les événements
                - generic [ref=e168]: Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
            - generic [ref=e169] [cursor=pointer]:
              - checkbox "Gérer les événements Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse." [checked] [ref=e170]
              - generic [ref=e171]:
                - generic [ref=e172]: Gérer les événements
                - generic [ref=e173]: Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
            - generic [ref=e174] [cursor=pointer]:
              - 'checkbox "Consulter les partenaires et leurs contacts Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts." [checked] [ref=e175]'
              - generic [ref=e176]:
                - generic [ref=e177]: Consulter les partenaires et leurs contacts
                - generic [ref=e178]: "Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
            - generic [ref=e179] [cursor=pointer]:
              - checkbox "Valider les partenaires Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu." [checked] [ref=e180]
              - generic [ref=e181]:
                - generic [ref=e182]: Valider les partenaires
                - generic [ref=e183]: Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
            - generic [ref=e184] [cursor=pointer]:
              - 'checkbox "Suspendre les partenaires Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, ce droit ne suffit pas à un administrateur." [ref=e185]'
              - generic [ref=e186]:
                - generic [ref=e187]: Suspendre les partenaires
                - generic [ref=e188]: "Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, ce droit ne suffit pas à un administrateur."
            - generic [ref=e189] [cursor=pointer]:
              - checkbox "Valider les salles et les établissements Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue." [checked] [ref=e190]
              - generic [ref=e191]:
                - generic [ref=e192]: Valider les salles et les établissements
                - generic [ref=e193]: Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
          - group "Comptes et messages" [ref=e194]:
            - generic [ref=e196] [cursor=pointer]:
              - checkbox "Consulter les comptes Voir la liste des comptes et les chercher." [ref=e197]
              - generic [ref=e198]:
                - generic [ref=e199]: Consulter les comptes
                - generic [ref=e200]: Voir la liste des comptes et les chercher.
            - generic [ref=e201] [cursor=pointer]:
              - checkbox "Gérer les comptes Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur." [ref=e202]
              - generic [ref=e203]:
                - generic [ref=e204]: Gérer les comptes
                - generic [ref=e205]: Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
            - generic [ref=e206] [cursor=pointer]:
              - checkbox "Consulter les envois de messages Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes." [ref=e207]
              - generic [ref=e208]:
                - generic [ref=e209]: Consulter les envois de messages
                - generic [ref=e210]: Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
            - generic [ref=e211] [cursor=pointer]:
              - checkbox "Relancer les envois de messages Relancer un envoi en échec." [ref=e212]
              - generic [ref=e213]:
                - generic [ref=e214]: Relancer les envois de messages
                - generic [ref=e215]: Relancer un envoi en échec.
            - generic [ref=e216] [cursor=pointer]:
              - checkbox "Gérer les communications Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur)." [ref=e217]
              - generic [ref=e218]:
                - generic [ref=e219]: Gérer les communications
                - generic [ref=e220]: Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
          - group "Argent" [ref=e221]:
            - generic [ref=e223] [cursor=pointer]:
              - 'checkbox "Consulter les paiements Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances." [ref=e224]'
              - generic [ref=e225]:
                - generic [ref=e226]: Consulter les paiements
                - generic [ref=e227]: "Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
            - generic [ref=e228] [cursor=pointer]:
              - 'checkbox "Gérer les remboursements Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé." [ref=e229]'
              - generic [ref=e230]:
                - generic [ref=e231]: Gérer les remboursements
                - generic [ref=e232]: "Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
            - generic [ref=e233] [cursor=pointer]:
              - checkbox "Gérer le parrainage Voir les taux du parrainage." [ref=e234]
              - generic [ref=e235]:
                - generic [ref=e236]: Gérer le parrainage
                - generic [ref=e237]: Voir les taux du parrainage.
            - generic [ref=e238] [cursor=pointer]:
              - 'checkbox "Consulter les statistiques Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes." [ref=e239]'
              - generic [ref=e240]:
                - generic [ref=e241]: Consulter les statistiques
                - generic [ref=e242]: "Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
          - group "Terrain et réglages" [ref=e243]:
            - generic [ref=e245] [cursor=pointer]:
              - checkbox "Contrôler les entrées et tenir une caisse Contrôler les entrées et tenir une caisse sur un événement." [ref=e246]
              - generic [ref=e247]:
                - generic [ref=e248]: Contrôler les entrées et tenir une caisse
                - generic [ref=e249]: Contrôler les entrées et tenir une caisse sur un événement.
            - generic [ref=e250] [cursor=pointer]:
              - checkbox "Lire les réglages Lire les réglages de la plateforme ; seul le super-administrateur les change." [ref=e251]
              - generic [ref=e252]:
                - generic [ref=e253]: Lire les réglages
                - generic [ref=e254]: Lire les réglages de la plateforme ; seul le super-administrateur les change.
      - generic [ref=e255]:
        - button "Annuler" [ref=e256] [cursor=pointer]
        - button "Enregistrer les droits" [ref=e258] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-droits-apres-creation__mobile__sombre.png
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