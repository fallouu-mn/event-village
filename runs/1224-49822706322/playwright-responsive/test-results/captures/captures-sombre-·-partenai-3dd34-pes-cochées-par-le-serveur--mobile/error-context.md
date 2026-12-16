# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · partenaire-premiers-pas >> partenaire-premiers-pas — Partenaire validé sans événement — première utilisation (étapes cochées par le serveur)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-premiers-pas__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « NG » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 1 non lue" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "1"
            - link "Mon profil (Ndèye Gning)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: NG
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - generic [ref=e47]: Espace partenaire
              - heading "Teranga Découvertes" [level=1] [ref=e49]
              - paragraph [ref=e50]: Ventes, entrées et solde de vos événements.
            - generic [ref=e51]:
              - button "Actualiser" [ref=e52] [cursor=pointer]
              - link "Export comptable" [ref=e60] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=e64] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=e73]:
            - generic [ref=e79]:
              - paragraph [ref=e80]: Période d’essai gratuite en cours
              - generic [ref=e81]:
                - text: 90 jours offerts, jusqu’au
                - time [ref=e82]: dim. 14 mars 2027
                - text: .
          - region [ref=e83]:
            - generic [ref=e84]:
              - generic [ref=e92]:
                - heading "Publiez votre premier événement" [level=2] [ref=e93]
                - paragraph [ref=e94]: "Votre compte est validé. Suivez ces étapes : elles se cochent toutes seules à mesure que vous avancez."
                - paragraph [ref=e95]: 0 étape franchie sur 8
              - link "Créer un événement" [ref=e96] [cursor=pointer]:
                - /url: /partner/events/new
            - list [ref=e101]:
              - listitem [ref=e102]:
                - generic [ref=e106]:
                  - 'link "Compléter votre page publique : étape à faire" [ref=e107] [cursor=pointer]':
                    - /url: /partner/profile
                    - text: Compléter votre page publique
                    - generic [ref=e108]: ": étape à faire"
                  - paragraph [ref=e109]: "Description et logo : ce que vos clients voient de votre organisation. Facultatif."
              - listitem [ref=e110]:
                - generic [ref=e114]:
                  - 'link "Créer l’événement : étape à faire" [ref=e115] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Créer l’événement
                    - generic [ref=e116]: ": étape à faire"
                  - paragraph [ref=e117]: Il reste en brouillon, visible de vous seul, jusqu’à sa soumission.
              - listitem [ref=e118]:
                - generic [ref=e122]:
                  - 'link "Ajouter l’affiche : étape à faire" [ref=e123] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Ajouter l’affiche
                    - generic [ref=e124]: ": étape à faire"
                  - paragraph [ref=e125]: Une image est obligatoire pour soumettre l’événement.
              - listitem [ref=e126]:
                - generic [ref=e130]:
                  - 'link "Ajouter une catégorie de billets : étape à faire" [ref=e131] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Ajouter une catégorie de billets
                    - generic [ref=e132]: ": étape à faire"
                  - paragraph [ref=e133]: Au moins une catégorie active, avec son prix et sa quantité.
              - listitem [ref=e134]:
                - generic [ref=e138]:
                  - 'link "Soumettre à la validation : étape à faire" [ref=e139] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Soumettre à la validation
                    - generic [ref=e140]: ": étape à faire"
                  - paragraph [ref=e141]: L’équipe Event Village vérifie l’événement avant sa mise en ligne.
              - listitem [ref=e142]:
                - generic [ref=e146]:
                  - 'link "Validation par Event Village : étape à faire" [ref=e147] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Validation par Event Village
                    - generic [ref=e148]: ": étape à faire"
                  - paragraph [ref=e149]: Vous recevez un SMS et une notification dès que l’événement est validé.
              - listitem [ref=e150]:
                - generic [ref=e154]:
                  - 'link "Publier l’événement : étape à faire" [ref=e155] [cursor=pointer]':
                    - /url: /partner/events/new
                    - text: Publier l’événement
                    - generic [ref=e156]: ": étape à faire"
                  - paragraph [ref=e157]: "La billetterie s’ouvre : vos clients peuvent acheter leurs billets."
              - listitem [ref=e158]:
                - generic [ref=e162]:
                  - 'link "Inviter vos contrôleurs : étape à faire" [ref=e163] [cursor=pointer]':
                    - /url: /partner/team
                    - text: Inviter vos contrôleurs
                    - generic [ref=e164]: ": étape à faire"
                  - paragraph [ref=e165]: Ils scannent les billets à l’entrée le jour de l’événement. Facultatif.
          - region [ref=e166]:
            - generic [ref=e167]:
              - heading "Toutes mes activités" [level=2] [ref=e168]
              - link "Ajouter une activité" [ref=e169] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=e173]:
              - listitem [ref=e174]:
                - link "Événements Ventes du mois 0 F CFA 0 vente" [ref=e175] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=e176]: Événements
                  - generic [ref=e183]:
                    - generic [ref=e184]: Ventes du mois
                    - generic [ref=e185]: 0 F CFA
                    - generic [ref=e186]: 0 vente
            - generic [ref=e187]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=e188] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=e192]:
                  - generic [ref=e193]: Solde disponible, commun à toutes vos activités
                  - generic [ref=e194]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au dim. 14 mars 2027" [ref=e195] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=e200]:
                  - generic [ref=e201]: Prochaine échéance
                  - generic [ref=e202]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=e203]: dim. 14 mars 2027
          - region [ref=e204]:
            - heading "Indicateurs" [level=2] [ref=e205]
            - generic [ref=e206]:
              - generic [ref=e207]:
                - paragraph [ref=e209]: Ventes en ligne (brut)
                - paragraph [ref=e214]: 0 F CFA
                - paragraph [ref=e215]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=e216]:
                - paragraph [ref=e218]: Recettes nettes
                - paragraph [ref=e223]: 0 F CFA
                - paragraph [ref=e224]: Ventes en ligne moins 0 F CFA de remboursements.
              - generic [ref=e225]:
                - paragraph [ref=e227]: Billets vendus
                - paragraph [ref=e231]: "0"
                - paragraph [ref=e232]: 0 entrées validées aux portes.
              - generic [ref=e233]:
                - paragraph [ref=e235]: Disponible au retrait
                - paragraph [ref=e240]: 0 F CFA
                - paragraph [ref=e241]: "Déjà versé : 0 F CFA."
            - paragraph [ref=e242]:
              - text: Les ventes en espèces au guichet (0 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=e243] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=e245]:
            - generic [ref=e246]:
              - generic [ref=e247]:
                - heading "Mes événements" [level=2] [ref=e248]
                - generic [ref=e251]: 0 au total
              - link "Tous mes événements" [ref=e253] [cursor=pointer]:
                - /url: /partner/events
            - generic [ref=e255]:
              - heading "Aucun événement pour le moment" [level=3] [ref=e259]
              - paragraph [ref=e260]: "Créez votre premier événement : il restera en brouillon jusqu’à ce que vous le soumettiez à la validation."
              - link "Créer un événement" [ref=e261] [cursor=pointer]:
                - /url: /partner/events/new
          - region [ref=e264]:
            - heading "Activité récente" [level=2] [ref=e265]
            - generic [ref=e268]:
              - heading "Aucune opération récente" [level=3] [ref=e272]
              - paragraph [ref=e273]: Ventes, entrées validées et retraits apparaîtront ici.
    - navigation "Navigation rapide":
      - generic [ref=e274]:
        - link "Accueil" [ref=e275] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e282] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e286] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e294] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e298] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e303]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-premiers-pas__mobile__sombre.png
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