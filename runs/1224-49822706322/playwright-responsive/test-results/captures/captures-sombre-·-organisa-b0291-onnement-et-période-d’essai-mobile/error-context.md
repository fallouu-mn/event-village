# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-abonnement — Partenaire — abonnement et période d’essai
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-abonnement__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Mon abonnement" [level=1] [ref=e47]
              - paragraph [ref=e48]: Votre offre, sa date de fin, vos paiements et vos reçus.
            - button "Actualiser" [ref=e50] [cursor=pointer]
          - region [ref=e58]:
            - generic [ref=e59]:
              - generic [ref=e60]:
                - heading "Essai gratuit" [level=2] [ref=e61]
                - generic [ref=e62]: Essai gratuit
              - generic [ref=e64]: 60 jours restants
            - paragraph [ref=e66]:
              - text: Votre essai gratuit court jusqu’au
              - strong [ref=e67]:
                - time [ref=e68]: dim. 14 févr. 2027
              - text: .
            - generic [ref=e69]:
              - progressbar "Part de l’essai gratuit écoulée" [ref=e70]
              - paragraph [ref=e72]: 60 % de l’essai écoulé · 150 jours en tout
            - link "Choisir mon offre" [ref=e74] [cursor=pointer]:
              - /url: "#offres"
          - region [ref=e76]:
            - generic [ref=e77]:
              - heading "Nos offres" [level=2] [ref=e78]
              - group "Durée affichée" [ref=e79]:
                - button "Au mois" [pressed] [ref=e80] [cursor=pointer]
                - button "Au trimestre" [ref=e81] [cursor=pointer]
            - list [ref=e82]:
              - listitem [ref=e83]:
                - article [ref=e84]:
                  - heading "Starter" [level=3] [ref=e86]
                  - paragraph [ref=e87]: Pour lancer votre activité et vendre vos premiers billets.
                  - generic [ref=e88]:
                    - paragraph [ref=e89]:
                      - generic [ref=e90]: 2 500 F CFA
                      - generic [ref=e91]: par mois
                    - paragraph [ref=e92]: Sans engagement
                  - list "Ce que comprend l’offre Starter" [ref=e93]:
                    - listitem [ref=e94]:
                      - generic [ref=e98]: Événements en ligne sans limite
                    - listitem [ref=e99]:
                      - generic [ref=e103]: Produits en vente sans limite
                    - listitem [ref=e104]:
                      - generic [ref=e108]: Votre page professionnelle
                    - listitem [ref=e109]:
                      - generic [ref=e113]: Statistiques de vos ventes
                  - generic [ref=e114]:
                    - 'button "Choisir : 2 500 F CFA" [ref=e115] [cursor=pointer]'
                    - paragraph [ref=e117]:
                      - text: Commence le
                      - time [ref=e118]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=e119]:
                - article [ref=e120]:
                  - generic [ref=e121]:
                    - heading "Business" [level=3] [ref=e122]
                    - generic [ref=e123]: Conseillée
                  - paragraph [ref=e128]: Pour les organisateurs et établissements réguliers.
                  - generic [ref=e129]:
                    - paragraph [ref=e130]:
                      - generic [ref=e131]: 5 000 F CFA
                      - generic [ref=e132]: par mois
                    - paragraph [ref=e133]: Sans engagement
                  - list "Ce que comprend l’offre Business" [ref=e134]:
                    - listitem [ref=e135]:
                      - generic [ref=e139]: Événements en ligne sans limite
                    - listitem [ref=e140]:
                      - generic [ref=e144]: Produits en vente sans limite
                    - listitem [ref=e145]:
                      - generic [ref=e149]: Tout ce que propose Starter
                    - listitem [ref=e150]:
                      - generic [ref=e154]: Statistiques détaillées par jour
                  - generic [ref=e155]:
                    - 'button "Choisir : 5 000 F CFA" [ref=e156] [cursor=pointer]'
                    - paragraph [ref=e158]:
                      - text: Commence le
                      - time [ref=e159]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
              - listitem [ref=e160]:
                - article [ref=e161]:
                  - heading "Premium" [level=3] [ref=e163]
                  - paragraph [ref=e164]: Pour les grandes structures et les salles très actives.
                  - generic [ref=e165]:
                    - paragraph [ref=e166]:
                      - generic [ref=e167]: 10 000 F CFA
                      - generic [ref=e168]: par mois
                    - paragraph [ref=e169]: Sans engagement
                  - list "Ce que comprend l’offre Premium" [ref=e170]:
                    - listitem [ref=e171]:
                      - generic [ref=e175]: Événements en ligne sans limite
                    - listitem [ref=e176]:
                      - generic [ref=e180]: Produits en vente sans limite
                    - listitem [ref=e181]:
                      - generic [ref=e185]: Tout ce que propose Business
                    - listitem [ref=e186]:
                      - generic [ref=e190]: Événements et offres en ligne sans limite
                    - listitem [ref=e191]:
                      - generic [ref=e195]: Produits au catalogue sans limite
                    - listitem [ref=e196]:
                      - generic [ref=e200]: Accompagnement prioritaire
                  - generic [ref=e201]:
                    - 'button "Choisir : 10 000 F CFA" [ref=e202] [cursor=pointer]'
                    - paragraph [ref=e204]:
                      - text: Commence le
                      - time [ref=e205]: dim. 14 févr. 2027
                      - text: ", à la suite de votre période actuelle."
            - paragraph [ref=e206]: "Sans renouvellement automatique : l’offre dure la période payée. Pour continuer, renouvelez avant la fin ; pour arrêter, ne renouvelez pas — aucun prélèvement automatique n’aura lieu."
            - paragraph [ref=e207]: Une offre inférieure prend effet à la fin de votre période en cours. Un paiement ne se rembourse pas, sauf s’il est fait en double.
          - region [ref=e208]:
            - heading "Paiements et reçus" [level=2] [ref=e209]
            - paragraph [ref=e210]: Aucun paiement pour le moment.
            - link "Une question ? Écrire au support" [ref=e211] [cursor=pointer]:
              - /url: mailto:support@e2e.eventvillage.local?subject=Mon%20abonnement%20Event%20Village
    - navigation "Navigation rapide":
      - generic [ref=e217]:
        - link "Accueil" [ref=e218] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e225] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e229] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e237] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e241] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e246]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-abonnement__mobile__sombre.png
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