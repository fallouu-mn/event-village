# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-mes-droits — Administration — « Mes permissions » d’un ADMIN qui ne gère que les événements (menu filtré à l’ordinateur)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-mes-droits__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Mon profil (Awa Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Accueil" [ref=e46] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e52]:
              - heading "Mes permissions" [level=1] [ref=e53]
              - paragraph [ref=e54]: Voici ce que votre compte peut faire. Pour une permission de plus, demandez-la au super-administrateur.
          - region [ref=e55]:
            - heading "Vous pouvez" [level=2] [ref=e56]
            - list [ref=e57]:
              - listitem [ref=e58]:
                - generic [ref=e62]:
                  - paragraph [ref=e63]: Consulter les événements
                  - paragraph [ref=e64]: Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
              - listitem [ref=e65]:
                - generic [ref=e69]:
                  - paragraph [ref=e70]: Gérer les événements
                  - paragraph [ref=e71]: Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
          - region [ref=e72]:
            - heading "Vous ne pouvez pas" [level=2] [ref=e73]
            - list [ref=e74]:
              - listitem [ref=e75]:
                - generic [ref=e78]:
                  - paragraph [ref=e79]: Consulter les comptes
                  - paragraph [ref=e80]: Voir la liste des comptes et les chercher.
              - listitem [ref=e81]:
                - generic [ref=e84]:
                  - paragraph [ref=e85]: Gérer les comptes
                  - paragraph [ref=e86]: Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
              - listitem [ref=e87]:
                - generic [ref=e90]:
                  - paragraph [ref=e91]: Consulter les partenaires et leurs contacts
                  - paragraph [ref=e92]: "Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
              - listitem [ref=e93]:
                - generic [ref=e96]:
                  - paragraph [ref=e97]: Valider les partenaires
                  - paragraph [ref=e98]: Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
              - listitem [ref=e99]:
                - generic [ref=e102]:
                  - paragraph [ref=e103]: Suspendre les partenaires
                  - paragraph [ref=e104]: "Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur."
              - listitem [ref=e105]:
                - generic [ref=e108]:
                  - paragraph [ref=e109]: Valider les salles et les établissements
                  - paragraph [ref=e110]: Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
              - listitem [ref=e111]:
                - generic [ref=e114]:
                  - paragraph [ref=e115]: Consulter les paiements
                  - paragraph [ref=e116]: "Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
              - listitem [ref=e117]:
                - generic [ref=e120]:
                  - paragraph [ref=e121]: Gérer les remboursements
                  - paragraph [ref=e122]: "Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
              - listitem [ref=e123]:
                - generic [ref=e126]:
                  - paragraph [ref=e127]: Gérer le parrainage
                  - paragraph [ref=e128]: Voir les taux du parrainage.
              - listitem [ref=e129]:
                - generic [ref=e132]:
                  - paragraph [ref=e133]: Gérer les communications
                  - paragraph [ref=e134]: Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
              - listitem [ref=e135]:
                - generic [ref=e138]:
                  - paragraph [ref=e139]: Consulter les statistiques
                  - paragraph [ref=e140]: "Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
              - listitem [ref=e141]:
                - generic [ref=e144]:
                  - paragraph [ref=e145]: Consulter les envois de messages
                  - paragraph [ref=e146]: Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
              - listitem [ref=e147]:
                - generic [ref=e150]:
                  - paragraph [ref=e151]: Relancer les envois de messages
                  - paragraph [ref=e152]: Relancer un envoi en échec.
              - listitem [ref=e153]:
                - generic [ref=e156]:
                  - paragraph [ref=e157]: Contrôler les entrées et tenir une caisse
                  - paragraph [ref=e158]: Contrôler les entrées et tenir une caisse sur un événement.
              - listitem [ref=e159]:
                - generic [ref=e162]:
                  - paragraph [ref=e163]: Lire les réglages
                  - paragraph [ref=e164]: Lire les réglages de la plateforme ; seul le super-administrateur les change.
    - navigation "Navigation rapide":
      - generic [ref=e165]:
        - link "Accueil" [ref=e166] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e173] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e177]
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
      |                                                                   ^ Error: contrôles bloquants de admin-mes-droits__mobile__sombre.png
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