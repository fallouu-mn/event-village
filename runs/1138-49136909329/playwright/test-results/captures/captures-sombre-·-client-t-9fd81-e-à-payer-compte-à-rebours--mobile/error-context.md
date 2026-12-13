# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-ma-reservation — Ma réservation de table (acompte à payer, compte à rebours)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-ma-reservation__mobile__sombre.png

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
            - link "Mes réservations" [ref=e37] [cursor=pointer]:
              - /url: /tables/reservations
            - generic [ref=e43]:
              - generic [ref=e44]: Acompte à payer pour garder la table
              - heading "La Terrasse du Plateau" [level=1] [ref=e47]
              - paragraph [ref=e48]: Mercredi 16 décembre · 20 h · 4 personnes
          - paragraph [ref=e49]:
            - generic [ref=e57]: Il vous reste 3 h 49 pour payer l’acompte
          - generic [ref=e58]:
            - generic [ref=e59]:
              - region "Votre table" [ref=e60]:
                - heading "Votre table" [level=2] [ref=e61]
                - list [ref=e65]:
                  - listitem [ref=e66]:
                    - generic [ref=e70]: Mercredi 16 décembre
                  - listitem [ref=e71]:
                    - generic [ref=e76]:
                      - text: 20 h à 22 h
                      - generic [ref=e77]: Table gardée jusqu’à 20 h 30 en cas de retard
                  - listitem [ref=e78]:
                    - generic [ref=e85]:
                      - text: 4 personnes
                      - generic [ref=e86]: Table 3 · Salle climatisée
                  - listitem [ref=e87]:
                    - generic [ref=e91]:
                      - generic [ref=e92]: Votre demande
                      - text: Table en terrasse si possible.
              - region "L’établissement" [ref=e93]:
                - heading "L’établissement" [level=2] [ref=e94]
                - generic [ref=e101]:
                  - paragraph [ref=e102]: La Terrasse du Plateau
                  - paragraph [ref=e103]: 8, rue Carnot, Dakar-Plateau, Dakar
                  - link "Voir la fiche de l’établissement" [ref=e104] [cursor=pointer]:
                    - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19
              - region "Montants" [ref=e105]:
                - heading "Montants" [level=2] [ref=e106]
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - term [ref=e113]: Acompte (4 personnes)
                    - definition [ref=e114]: 20 000 F CFA
                  - generic [ref=e115]:
                    - term [ref=e116]: Frais de service
                    - definition [ref=e117]: 1 000 F CFA
                  - generic [ref=e118]:
                    - term [ref=e119]: Total
                    - definition [ref=e120]: 21 000 F CFA
                  - generic [ref=e121]:
                    - term [ref=e122]: Déjà payé
                    - definition [ref=e123]: 0 F CFA
              - paragraph [ref=e124]: Réservation faite le dimanche 13 décembre · acompte à payer avant le dimanche 13 décembre à 20 h 56.
            - complementary "Actions" [ref=e125]:
              - button "Payer l’acompte de 20 000 F CFA" [ref=e126] [cursor=pointer]
              - paragraph [ref=e132]: "Total à payer, frais compris : 21 000 F CFA. Paiement par Wave ou Orange Money."
              - button "Annuler la réservation" [ref=e133] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e135]:
        - link "Accueil" [ref=e137] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e143] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e149] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e154] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e159]: "13"
          - generic [ref=e160]:
            - text: Notifications
            - generic [ref=e161]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e162] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e169]:
    - heading "Pied de page" [level=2] [ref=e170]
    - generic [ref=e171]:
      - generic [ref=e172]:
        - paragraph [ref=e173]: Event Village
        - paragraph [ref=e174]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e175]:
        - paragraph [ref=e176]: Sortir
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Explorer les événements" [ref=e179] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e180]:
            - link "Aujourd’hui" [ref=e181] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e182]:
            - link "Ce week-end" [ref=e183] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e184]:
            - link "Événements gratuits" [ref=e185] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e186]:
        - paragraph [ref=e187]: Services
        - list [ref=e188]:
          - listitem [ref=e189]:
            - link "Billetterie" [ref=e190] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e191]:
            - link "Salles de fête" [ref=e192] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e193]:
            - link "Restaurants et tables" [ref=e194] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e195]:
        - paragraph [ref=e196]: Mon compte
        - list [ref=e197]:
          - listitem [ref=e198]:
            - link "Mes billets" [ref=e199] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e200]:
            - link "Mes commandes" [ref=e201] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e202]:
            - link "Notifications" [ref=e203] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e204]:
            - link "Mon profil" [ref=e205] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e206]:
        - paragraph [ref=e207]: Professionnels
        - list [ref=e208]:
          - listitem [ref=e209]:
            - link "Vendre mes billets" [ref=e210] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e211]:
            - link "Proposer ma salle ou mon restaurant" [ref=e212] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e213]:
        - paragraph [ref=e214]: Event Village
        - list [ref=e215]:
          - listitem [ref=e216]:
            - link "Aide et contact" [ref=e217] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e218]:
            - link "Conditions générales" [ref=e219] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e220]:
            - link "Confidentialité" [ref=e221] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e222]:
            - link "Mentions légales" [ref=e223] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e224]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e225]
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
      |                                                                   ^ Error: contrôles bloquants de tables-ma-reservation__mobile__sombre.png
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