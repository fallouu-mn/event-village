# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-mes-reservations — Mes réservations de table — à venir (demande, confirmée, acompte à payer)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-mes-reservations__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Event Village, accueil" [ref=e8] [cursor=pointer]:
            - /url: /
            - generic [ref=e9]: Event Village
          - navigation "Rubriques" [ref=e14]:
            - link "Accueil" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=e17] [cursor=pointer]:
              - /url: /tickets
            - link "Commandes" [ref=e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e25]: "Rechercher :"
          - generic [ref=e26]: Artiste, lieu, salle…
        - generic [ref=e27]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e29] [cursor=pointer]':
            - generic [ref=e30]: "Mode d'affichage :"
            - generic [ref=e31]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=e42]: "13"
          - button "Mon compte" [ref=e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=e45]: FM
    - main [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e50]:
          - link "Réserver une table" [ref=e52] [cursor=pointer]:
            - /url: /tables
          - generic [ref=e57]:
            - generic [ref=e58]:
              - heading "Mes réservations" [level=1] [ref=e59]
              - paragraph [ref=e60]: "Vos tables réservées : jour, heure, état et ce qu’il reste à faire."
            - link "Réserver une table" [ref=e62] [cursor=pointer]:
              - /url: /tables
        - tablist "Mes réservations de table" [ref=e69]:
          - tab "À venir , 3" [selected] [ref=e70] [cursor=pointer]:
            - generic [ref=e71]: À venir
            - generic [ref=e72]:
              - generic [ref=e73]: ","
              - text: "3"
          - tab "Passées et annulées , 0" [ref=e74] [cursor=pointer]:
            - generic [ref=e75]: Passées et annulées
            - generic [ref=e76]:
              - generic [ref=e77]: ","
              - text: "0"
        - tabpanel "À venir , 3" [ref=e78]:
          - list [ref=e79]:
            - listitem [ref=e80]:
              - link "Confirmée Le Petit Jardin Mercredi 16 décembre · 18 h 45 · 4 personnes Table J3 · Dakar Table gardée jusqu’à 19 h 15" [ref=e81] [cursor=pointer]:
                - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
                - generic [ref=e82]:
                  - generic [ref=e83]: Confirmée
                  - heading "Le Petit Jardin" [level=3] [ref=e85]
                  - paragraph [ref=e86]:
                    - generic [ref=e89]: Mercredi 16 décembre · 18 h 45 · 4 personnes
                  - paragraph [ref=e90]: Table J3 · Dakar
                  - paragraph [ref=e91]:
                    - generic [ref=e95]: Table gardée jusqu’à 19 h 15
            - listitem [ref=e98]:
              - link "En attente de la réponse de l’établissement Le Petit Jardin Vendredi 18 décembre · 19 h 30 · 2 personnes Table J1 · Dakar Réponse avant 18 h 44 · reste 3 h 22" [ref=e99] [cursor=pointer]:
                - /url: /tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
                - generic [ref=e100]:
                  - generic [ref=e101]: En attente de la réponse de l’établissement
                  - heading "Le Petit Jardin" [level=3] [ref=e103]
                  - paragraph [ref=e104]:
                    - generic [ref=e107]: Vendredi 18 décembre · 19 h 30 · 2 personnes
                  - paragraph [ref=e108]: Table J1 · Dakar
                  - paragraph [ref=e109]:
                    - generic [ref=e113]: Réponse avant 18 h 44 · reste 3 h 22
            - listitem [ref=e116]:
              - 'link "Acompte à payer pour garder la table La Terrasse du Plateau Samedi 19 décembre · 20 h · 4 personnes Table 3 · Salle climatisée · Dakar Acompte : 20 000 F CFA Il vous reste 3 h 22 pour payer l’acompte" [ref=e117] [cursor=pointer]':
                - /url: /tables/reservations/78ef5a39-7654-458e-9e87-bd796c3a2330
                - generic [ref=e118]:
                  - generic [ref=e119]: Acompte à payer pour garder la table
                  - heading "La Terrasse du Plateau" [level=3] [ref=e121]
                  - paragraph [ref=e122]:
                    - generic [ref=e125]: Samedi 19 décembre · 20 h · 4 personnes
                  - paragraph [ref=e126]: Table 3 · Salle climatisée · Dakar
                  - paragraph [ref=e127]: "Acompte : 20 000 F CFA"
                  - paragraph [ref=e128]:
                    - generic [ref=e136]: Il vous reste 3 h 22 pour payer l’acompte
  - contentinfo [ref=e140]:
    - heading "Pied de page" [level=2] [ref=e141]
    - generic [ref=e142]:
      - generic [ref=e143]:
        - paragraph [ref=e144]: Event Village
        - paragraph [ref=e145]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e146]:
        - paragraph [ref=e147]: Sortir
        - list [ref=e148]:
          - listitem [ref=e149]:
            - link "Explorer" [ref=e150] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e151]:
            - link "Ce week-end" [ref=e152] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e153]:
            - link "Gratuits" [ref=e154] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e155]:
        - paragraph [ref=e156]: Réserver
        - list [ref=e157]:
          - listitem [ref=e158]:
            - link "Salles de fête" [ref=e159] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e160]:
            - link "Restaurants et tables" [ref=e161] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e162]:
        - paragraph [ref=e163]: Professionnels
        - list [ref=e164]:
          - listitem [ref=e165]:
            - link "Vendre mes billets" [ref=e166] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e167]:
            - link "Proposer ma salle" [ref=e168] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e169]:
        - paragraph [ref=e170]: Aide
        - list [ref=e171]:
          - listitem [ref=e172]:
            - link "Aide et contact" [ref=e173] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e175]:
            - link "Conditions" [ref=e176] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e177]:
            - link "Confidentialité" [ref=e178] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e179]:
            - link "Mentions légales" [ref=e180] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e181]:
      - generic [ref=e182]: © Event Village 2026
  - alert [ref=e183]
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
      |                                                                   ^ Error: contrôles bloquants de tables-mes-reservations__ordinateur__sombre.png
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