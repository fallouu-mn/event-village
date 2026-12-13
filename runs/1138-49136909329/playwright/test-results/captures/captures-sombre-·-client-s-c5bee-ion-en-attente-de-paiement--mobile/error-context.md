# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-mes-reservations — Mes réservations de salle — à venir (réservation en attente de paiement)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-mes-reservations__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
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
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - link "Salles de fête" [ref=e37] [cursor=pointer]:
              - /url: /halls
            - generic [ref=e42]:
              - generic [ref=e43]:
                - heading "Mes réservations" [level=1] [ref=e44]
                - paragraph [ref=e45]: "Vos salles de fête réservées : dates, paiements et solde à régler."
              - link "Trouver une salle" [ref=e47] [cursor=pointer]:
                - /url: /halls
          - tablist "Mes réservations de salle" [ref=e54]:
            - tab "À venir , 1" [selected] [ref=e55] [cursor=pointer]:
              - generic [ref=e56]: À venir
              - generic [ref=e57]:
                - generic [ref=e58]: ","
                - text: "1"
            - tab "Passées et annulées , 0" [ref=e59] [cursor=pointer]:
              - generic [ref=e60]: Passées et annulées
              - generic [ref=e61]:
                - generic [ref=e62]: ","
                - text: "0"
          - tabpanel "À venir , 1" [ref=e63]:
            - list [ref=e64]:
              - listitem [ref=e65]:
                - 'link "À payer pour garder la date Salle des Fromagers Le 6 janvier 2027 Payé : 0 F CFA sur 472 500 F CFA À payer avant 20:56 pour garder la date" [ref=e66] [cursor=pointer]':
                  - /url: /halls/reservations/2958b2c4-d02a-4c90-b7f9-ae1da3e3aeb6
                  - generic [ref=e67]:
                    - generic [ref=e68]: À payer pour garder la date
                    - heading "Salle des Fromagers" [level=3] [ref=e71]
                    - paragraph [ref=e72]:
                      - generic [ref=e75]: Le 6 janvier 2027
                    - paragraph [ref=e76]: "Payé : 0 F CFA sur 472 500 F CFA"
                    - paragraph [ref=e77]:
                      - generic [ref=e85]: À payer avant 20:56 pour garder la date
    - navigation "Navigation rapide":
      - generic [ref=e88]:
        - link "Accueil" [ref=e90] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e96] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e102] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e107] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e112]: "13"
          - generic [ref=e113]:
            - text: Notifications
            - generic [ref=e114]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e115] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e122]:
    - heading "Pied de page" [level=2] [ref=e123]
    - generic [ref=e124]:
      - generic [ref=e125]:
        - paragraph [ref=e126]: Event Village
        - paragraph [ref=e127]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e128]:
        - paragraph [ref=e129]: Sortir
        - list [ref=e130]:
          - listitem [ref=e131]:
            - link "Explorer les événements" [ref=e132] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e133]:
            - link "Aujourd’hui" [ref=e134] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e135]:
            - link "Ce week-end" [ref=e136] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e137]:
            - link "Événements gratuits" [ref=e138] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e139]:
        - paragraph [ref=e140]: Services
        - list [ref=e141]:
          - listitem [ref=e142]:
            - link "Billetterie" [ref=e143] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e144]:
            - link "Salles de fête" [ref=e145] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e146]:
            - link "Restaurants et tables" [ref=e147] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e148]:
        - paragraph [ref=e149]: Mon compte
        - list [ref=e150]:
          - listitem [ref=e151]:
            - link "Mes billets" [ref=e152] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e153]:
            - link "Mes commandes" [ref=e154] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e155]:
            - link "Notifications" [ref=e156] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e157]:
            - link "Mon profil" [ref=e158] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e159]:
        - paragraph [ref=e160]: Professionnels
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link "Vendre mes billets" [ref=e163] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e164]:
            - link "Proposer ma salle ou mon restaurant" [ref=e165] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e166]:
        - paragraph [ref=e167]: Event Village
        - list [ref=e168]:
          - listitem [ref=e169]:
            - link "Aide et contact" [ref=e170] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e171]:
            - link "Conditions générales" [ref=e172] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e173]:
            - link "Confidentialité" [ref=e174] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e175]:
            - link "Mentions légales" [ref=e176] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e177]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e178]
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
      |                                                                   ^ Error: contrôles bloquants de salles-mes-reservations__mobile__sombre.png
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