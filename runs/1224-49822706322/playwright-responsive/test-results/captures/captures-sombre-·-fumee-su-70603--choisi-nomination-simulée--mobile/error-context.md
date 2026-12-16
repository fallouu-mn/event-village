# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-droits-apres-creation — Administration — après la nomination d’un administrateur (« Changer le rôle », adresse vérifiée) : ses droits, profil « Validation » choisi (nomination simulée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-droits-apres-creation__mobile__sombre.png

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
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Accueil de l’administration" [ref=e46] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e51]:
              - generic [ref=e52]:
                - heading "Comptes et administrateurs" [level=1] [ref=e53]
                - paragraph [ref=e54]: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e55]:
                - button "Actualiser" [ref=e56] [cursor=pointer]
                - button "Créer un compte" [ref=e64] [cursor=pointer]
          - generic [ref=e70]:
            - searchbox "Rechercher un compte" [ref=e72]
            - group "Filtrer par rôle" [ref=e73]:
              - button "Tous" [pressed] [ref=e74] [cursor=pointer]
              - button "Super-administrateur" [ref=e77] [cursor=pointer]
              - button "Administrateur" [ref=e78] [cursor=pointer]
              - button "Partenaire" [ref=e79] [cursor=pointer]
              - button "Contrôleur" [ref=e80] [cursor=pointer]
              - button "Client" [ref=e81] [cursor=pointer]
          - list "Comptes" [ref=e82]:
            - listitem [ref=e83]:
              - generic [ref=e84]:
                - generic [ref=e85]:
                  - paragraph [ref=e86]: Ousmane Faye
                  - generic [ref=e87]: Administrateur
                  - generic [ref=e89]: Actif
                - generic [ref=e91]:
                  - generic [ref=e92]:
                    - generic [ref=e95]: "Téléphone :"
                    - generic [ref=e96]: +221 77 000 00 41
                  - generic [ref=e97]:
                    - generic [ref=e101]: "Email :"
                    - generic [ref=e102]: ousmane.faye@exemple.sn
              - generic [ref=e103]:
                - button "Permissions" [ref=e104] [cursor=pointer]
                - button "Changer le rôle" [ref=e111] [cursor=pointer]
                - button "Changer le numéro" [ref=e126] [cursor=pointer]
                - button "Suspendre" [ref=e128] [cursor=pointer]
                - button "Supprimer" [ref=e130] [cursor=pointer]
            - listitem [ref=e136]:
              - generic [ref=e137]:
                - generic [ref=e138]:
                  - paragraph [ref=e139]: Khadija Sarr
                  - generic [ref=e140]: Contrôleur
                  - generic [ref=e142]: Suspendu
                  - generic [ref=e144]: Activation en attente
                - generic [ref=e146]:
                  - generic [ref=e147]:
                    - generic [ref=e150]: "Téléphone :"
                    - generic [ref=e151]: +221 76 000 00 42
                  - generic [ref=e152]:
                    - generic [ref=e156]: "Email :"
                    - generic [ref=e157]: Non renseigné
              - generic [ref=e158]:
                - button "Changer le rôle" [ref=e159] [cursor=pointer]
                - button "Renvoyer le lien" [ref=e174] [cursor=pointer]
                - button "Réactiver" [ref=e176] [cursor=pointer]
                - button "Supprimer" [ref=e178] [cursor=pointer]
            - listitem [ref=e184]:
              - generic [ref=e185]:
                - generic [ref=e186]:
                  - paragraph [ref=e187]: Mamadou Kébé
                  - generic [ref=e188]: Client
                  - generic [ref=e190]: Actif
                  - generic [ref=e192]: Ambassadeur
                - generic [ref=e194]:
                  - generic [ref=e195]:
                    - generic [ref=e198]: "Téléphone :"
                    - generic [ref=e199]: +221 78 000 00 43
                  - generic [ref=e200]:
                    - generic [ref=e204]: "Email :"
                    - generic [ref=e205]: mamadou.kebe@exemple.sn
              - generic [ref=e206]:
                - button "Changer le rôle" [ref=e207] [cursor=pointer]
                - button "Suspendre" [ref=e222] [cursor=pointer]
                - button "Supprimer" [ref=e224] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e230]:
        - link "Accueil" [ref=e231] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e238] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e242] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e249] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e253] [cursor=pointer]:
          - /url: /admin/audit
  - status [ref=e257]:
    - generic [ref=e262]:
      - paragraph [ref=e263]: C’est fait
      - paragraph [ref=e264]: "Rôle changé : Mamadou Kébé est maintenant administrateur."
    - button "Fermer le message" [ref=e265] [cursor=pointer]
  - alert [ref=e270]
  - dialog [ref=e273]:
    - generic [ref=e274]:
      - generic [ref=e281]:
        - heading "Permissions de Mamadou Kébé" [level=2] [ref=e282]
        - paragraph [ref=e283]: Effet immédiat ; la personne voit ses nouveaux écrans en rechargeant la page. Elle n’est pas prévenue.
      - button "Fermer" [ref=e284] [cursor=pointer]
    - generic [ref=e290]:
      - paragraph [ref=e291]: Partez d’un profil prêt, puis ajustez les cases. Une permission qui modifie amène toujours la permission de voir.
      - generic [ref=e292]:
        - group "Profils prêts" [ref=e293]:
          - button "Validation" [active] [ref=e294] [cursor=pointer]
          - button "Support client" [ref=e296] [cursor=pointer]
          - button "Finance" [ref=e298] [cursor=pointer]
          - button "Lecture seule" [ref=e300] [cursor=pointer]
          - button "Aucune permission" [ref=e302] [cursor=pointer]
        - generic [ref=e304]:
          - group "Événements et partenaires" [ref=e305]:
            - generic [ref=e307] [cursor=pointer]:
              - checkbox "Consulter les événements Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues." [checked] [ref=e308]
              - generic [ref=e309]:
                - generic [ref=e310]: Consulter les événements
                - generic [ref=e311]: Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
            - generic [ref=e312] [cursor=pointer]:
              - checkbox "Gérer les événements Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse." [checked] [ref=e313]
              - generic [ref=e314]:
                - generic [ref=e315]: Gérer les événements
                - generic [ref=e316]: Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
            - generic [ref=e317] [cursor=pointer]:
              - 'checkbox "Consulter les partenaires et leurs contacts Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts." [checked] [ref=e318]'
              - generic [ref=e319]:
                - generic [ref=e320]: Consulter les partenaires et leurs contacts
                - generic [ref=e321]: "Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
            - generic [ref=e322] [cursor=pointer]:
              - checkbox "Valider les partenaires Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu." [checked] [ref=e323]
              - generic [ref=e324]:
                - generic [ref=e325]: Valider les partenaires
                - generic [ref=e326]: Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
            - generic [ref=e327] [cursor=pointer]:
              - 'checkbox "Suspendre les partenaires Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur." [ref=e328]'
              - generic [ref=e329]:
                - generic [ref=e330]: Suspendre les partenaires
                - generic [ref=e331]: "Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur."
            - generic [ref=e332] [cursor=pointer]:
              - checkbox "Valider les salles et les établissements Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue." [checked] [ref=e333]
              - generic [ref=e334]:
                - generic [ref=e335]: Valider les salles et les établissements
                - generic [ref=e336]: Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
          - group "Comptes et messages" [ref=e337]:
            - generic [ref=e339] [cursor=pointer]:
              - checkbox "Consulter les comptes Voir la liste des comptes et les chercher." [ref=e340]
              - generic [ref=e341]:
                - generic [ref=e342]: Consulter les comptes
                - generic [ref=e343]: Voir la liste des comptes et les chercher.
            - generic [ref=e344] [cursor=pointer]:
              - checkbox "Gérer les comptes Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur." [ref=e345]
              - generic [ref=e346]:
                - generic [ref=e347]: Gérer les comptes
                - generic [ref=e348]: Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
            - generic [ref=e349] [cursor=pointer]:
              - checkbox "Consulter les envois de messages Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes." [ref=e350]
              - generic [ref=e351]:
                - generic [ref=e352]: Consulter les envois de messages
                - generic [ref=e353]: Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
            - generic [ref=e354] [cursor=pointer]:
              - checkbox "Relancer les envois de messages Relancer un envoi en échec." [ref=e355]
              - generic [ref=e356]:
                - generic [ref=e357]: Relancer les envois de messages
                - generic [ref=e358]: Relancer un envoi en échec.
            - generic [ref=e359] [cursor=pointer]:
              - checkbox "Gérer les communications Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur)." [ref=e360]
              - generic [ref=e361]:
                - generic [ref=e362]: Gérer les communications
                - generic [ref=e363]: Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
          - group "Argent" [ref=e364]:
            - generic [ref=e366] [cursor=pointer]:
              - 'checkbox "Consulter les paiements Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances." [ref=e367]'
              - generic [ref=e368]:
                - generic [ref=e369]: Consulter les paiements
                - generic [ref=e370]: "Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
            - generic [ref=e371] [cursor=pointer]:
              - 'checkbox "Gérer les remboursements Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé." [ref=e372]'
              - generic [ref=e373]:
                - generic [ref=e374]: Gérer les remboursements
                - generic [ref=e375]: "Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
            - generic [ref=e376] [cursor=pointer]:
              - checkbox "Gérer le parrainage Voir les taux du parrainage." [ref=e377]
              - generic [ref=e378]:
                - generic [ref=e379]: Gérer le parrainage
                - generic [ref=e380]: Voir les taux du parrainage.
            - generic [ref=e381] [cursor=pointer]:
              - 'checkbox "Consulter les statistiques Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes." [ref=e382]'
              - generic [ref=e383]:
                - generic [ref=e384]: Consulter les statistiques
                - generic [ref=e385]: "Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
          - group "Terrain et réglages" [ref=e386]:
            - generic [ref=e388] [cursor=pointer]:
              - checkbox "Contrôler les entrées et tenir une caisse Contrôler les entrées et tenir une caisse sur un événement." [ref=e389]
              - generic [ref=e390]:
                - generic [ref=e391]: Contrôler les entrées et tenir une caisse
                - generic [ref=e392]: Contrôler les entrées et tenir une caisse sur un événement.
            - generic [ref=e393] [cursor=pointer]:
              - checkbox "Lire les réglages Lire les réglages de la plateforme ; seul le super-administrateur les change." [ref=e394]
              - generic [ref=e395]:
                - generic [ref=e396]: Lire les réglages
                - generic [ref=e397]: Lire les réglages de la plateforme ; seul le super-administrateur les change.
      - generic [ref=e398]:
        - button "Annuler" [ref=e399] [cursor=pointer]
        - button "Enregistrer les permissions" [ref=e401] [cursor=pointer]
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