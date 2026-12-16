# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-paiements — Mes paiements (date, événement, montant, opérateur, statut, totaux)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de mes-paiements__ordinateur__sombre.png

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
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - generic [ref=e49]:
          - link "Mon profil" [ref=e51] [cursor=pointer]:
            - /url: /profile
          - heading "Mes paiements" [level=1] [ref=e58]
        - generic [ref=e59]:
          - generic [ref=e60]:
            - paragraph [ref=e62]: Total payé
            - paragraph [ref=e67]: 56 175 F CFA
          - generic [ref=e68]:
            - paragraph [ref=e70]: Total remboursé
            - paragraph [ref=e75]: 15 750 F CFA
        - list "Liste de vos paiements" [ref=e76]:
          - listitem [ref=e77]:
            - link "Festival Jazz sur le Fleuve mer. 16 déc. 2026 à 14:44 Orange Money 7 875 F CFA Échoué" [ref=e78] [cursor=pointer]:
              - /url: /paiement/fe05b5ae-d9a1-460d-8334-891b1769359f
              - generic [ref=e79]:
                - generic [ref=e80]: Festival Jazz sur le Fleuve
                - time [ref=e82]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e83]: Orange Money
              - generic [ref=e84]:
                - generic [ref=e85]: 7 875 F CFA
                - generic [ref=e86]: Échoué
          - listitem [ref=e90]:
            - link "Gala des entrepreneurs du Saloum mer. 16 déc. 2026 à 14:44 Orange Money 10 500 F CFA En attente" [ref=e91] [cursor=pointer]:
              - /url: /paiement/c76bdba3-daed-433b-ab83-723560dff343
              - generic [ref=e92]:
                - generic [ref=e93]: Gala des entrepreneurs du Saloum
                - time [ref=e95]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e96]: Orange Money
              - generic [ref=e97]:
                - generic [ref=e98]: 10 500 F CFA
                - generic [ref=e99]: En attente
          - listitem [ref=e103]:
            - link "Concert des Lumières de Gorée mer. 16 déc. 2026 à 11:45 Orange Money 6 300 F CFA Confirmé" [ref=e104] [cursor=pointer]:
              - /url: /paiement/82f01e27-9034-41d7-ad49-8a7f9605d628
              - generic [ref=e105]:
                - generic [ref=e106]: Concert des Lumières de Gorée
                - time [ref=e108]: mer. 16 déc. 2026 à 11:45
                - generic [ref=e109]: Orange Money
              - generic [ref=e110]:
                - generic [ref=e111]: 6 300 F CFA
                - generic [ref=e112]: Confirmé
            - link "Reçu" [ref=e116] [cursor=pointer]:
              - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
          - listitem [ref=e119]:
            - link "Croisière musicale vers Gorée mar. 15 déc. 2026 à 12:39 Wave 15 750 F CFA Remboursé" [ref=e120] [cursor=pointer]:
              - /url: /paiement/ad2695ab-3365-48b0-b487-c95ee442cdc6
              - generic [ref=e121]:
                - generic [ref=e122]: Croisière musicale vers Gorée
                - time [ref=e124]: mar. 15 déc. 2026 à 12:39
                - generic [ref=e125]: Wave
              - generic [ref=e126]:
                - generic [ref=e127]: 15 750 F CFA
                - generic [ref=e128]: Remboursé
            - link "Reçu" [ref=e132] [cursor=pointer]:
              - /url: /recu/ad2695ab-3365-48b0-b487-c95ee442cdc6
          - listitem [ref=e135]:
            - link "Festival Jazz sur le Fleuve mar. 15 déc. 2026 à 12:05 Wave 7 875 F CFA Confirmé" [ref=e136] [cursor=pointer]:
              - /url: /paiement/f96cd2a9-6b10-46e6-bc64-823735a443b5
              - generic [ref=e137]:
                - generic [ref=e138]: Festival Jazz sur le Fleuve
                - time [ref=e140]: mar. 15 déc. 2026 à 12:05
                - generic [ref=e141]: Wave
              - generic [ref=e142]:
                - generic [ref=e143]: 7 875 F CFA
                - generic [ref=e144]: Confirmé
            - link "Reçu" [ref=e148] [cursor=pointer]:
              - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
          - listitem [ref=e151]:
            - link "Nuit du Sabar — édition d’automne ven. 11 déc. 2026 à 07:05 Orange Money 10 500 F CFA Confirmé" [ref=e152] [cursor=pointer]:
              - /url: /paiement/e11641bd-1eca-48de-8ffc-100bbd1874e8
              - generic [ref=e153]:
                - generic [ref=e154]: Nuit du Sabar — édition d’automne
                - time [ref=e156]: ven. 11 déc. 2026 à 07:05
                - generic [ref=e157]: Orange Money
              - generic [ref=e158]:
                - generic [ref=e159]: 10 500 F CFA
                - generic [ref=e160]: Confirmé
            - link "Reçu" [ref=e164] [cursor=pointer]:
              - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
          - listitem [ref=e167]:
            - link "Brunch électro des Almadies mer. 9 déc. 2026 à 05:35 Wave 15 750 F CFA Confirmé" [ref=e168] [cursor=pointer]:
              - /url: /paiement/a496e3ae-a10d-42fa-8368-b72805b006fc
              - generic [ref=e169]:
                - generic [ref=e170]: Brunch électro des Almadies
                - time [ref=e172]: mer. 9 déc. 2026 à 05:35
                - generic [ref=e173]: Wave
              - generic [ref=e174]:
                - generic [ref=e175]: 15 750 F CFA
                - generic [ref=e176]: Confirmé
            - link "Reçu" [ref=e180] [cursor=pointer]:
              - /url: /recu/a496e3ae-a10d-42fa-8368-b72805b006fc
  - contentinfo [ref=e184]:
    - heading "Pied de page" [level=2] [ref=e185]
    - generic [ref=e186]:
      - generic [ref=e187]:
        - paragraph [ref=e188]: Event Village
        - paragraph [ref=e189]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e190]:
        - paragraph [ref=e191]: Sortir
        - list [ref=e192]:
          - listitem [ref=e193]:
            - link "Explorer" [ref=e194] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e195]:
            - link "Ce week-end" [ref=e196] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e197]:
            - link "Gratuits" [ref=e198] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e199]:
        - paragraph [ref=e200]: Réserver
        - list [ref=e201]:
          - listitem [ref=e202]:
            - link "Salles de fête" [ref=e203] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e204]:
            - link "Restaurants et tables" [ref=e205] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e206]:
        - paragraph [ref=e207]: Professionnels
        - list [ref=e208]:
          - listitem [ref=e209]:
            - link "Vendre mes billets" [ref=e210] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e211]:
            - link "Proposer ma salle" [ref=e212] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e213]:
        - paragraph [ref=e214]: Aide
        - list [ref=e215]:
          - listitem [ref=e216]:
            - link "Aide et contact" [ref=e217] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e219]:
            - link "Conditions" [ref=e220] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e221]:
            - link "Confidentialité" [ref=e222] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e223]:
            - link "Mentions légales" [ref=e224] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e225]:
      - generic [ref=e226]: © Event Village 2026
  - alert [ref=e227]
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
      |                                                                   ^ Error: contrôles bloquants de mes-paiements__ordinateur__sombre.png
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