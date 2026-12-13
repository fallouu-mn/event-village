# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-ma-reservation — Ma réservation de salle (en attente de paiement de l’acompte)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-ma-reservation__mobile__sombre.png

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
              - /url: /halls/reservations
            - generic [ref=e43]:
              - generic [ref=e44]: À payer pour garder la date
              - heading "Salle des Fromagers" [level=1] [ref=e47]
              - paragraph [ref=e48]: Le 6 janvier 2027
          - status [ref=e49]:
            - generic [ref=e54]:
              - paragraph [ref=e55]: Payez avant 20:56 pour garder la date
              - generic [ref=e56]: Sans paiement à cette heure-là, la date est libérée pour d’autres clients.
          - generic [ref=e57]:
            - generic [ref=e58]:
              - region "La salle" [ref=e59]:
                - heading "La salle" [level=2] [ref=e60]
                - generic [ref=e67]:
                  - paragraph [ref=e68]: Salle des Fromagers
                  - paragraph [ref=e69]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
                  - link "Voir la fiche de la salle" [ref=e70] [cursor=pointer]:
                    - /url: /halls/fe2d4fa1-7b98-417b-b0e1-a29b8b9e9602
                - paragraph [ref=e71]:
                  - generic [ref=e74]:
                    - text: Le 6 janvier 2027
                    - generic [ref=e75]: "Location à la journée : 1 jour"
              - region "Montants" [ref=e76]:
                - heading "Montants" [level=2] [ref=e77]
                - generic [ref=e82]:
                  - generic [ref=e83]:
                    - term [ref=e84]: Prix (1 jour)
                    - definition [ref=e85]: 450 000 F CFA
                  - generic [ref=e86]:
                    - term [ref=e87]: Frais de service
                    - definition [ref=e88]: 22 500 F CFA
                  - generic [ref=e89]:
                    - term [ref=e90]: Total
                    - definition [ref=e91]: 472 500 F CFA
                  - generic [ref=e92]:
                    - term [ref=e93]: Déjà payé
                    - definition [ref=e94]: 0 F CFA
                  - generic [ref=e95]:
                    - term [ref=e96]: Reste à payer
                    - definition [ref=e97]: 472 500 F CFA
                - paragraph [ref=e98]: "Acompte pour garder la date : 189 000 F CFA."
              - region "Conditions d’annulation" [ref=e99]:
                - heading "Conditions d’annulation" [level=2] [ref=e100]
                - paragraph [ref=e105]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
              - paragraph [ref=e106]: Réservation n° 2958-B2C4, faite le 13 décembre 2026.
            - complementary "Actions" [ref=e107]:
              - button "Payer l’acompte (189 000 F CFA)" [ref=e108] [cursor=pointer]
              - button "Payer la totalité (472 500 F CFA)" [ref=e110] [cursor=pointer]
              - paragraph [ref=e112]: Paiement par Wave ou Orange Money.
              - generic [ref=e113]:
                - paragraph [ref=e114]: Droit de rétractation
                - paragraph [ref=e115]: Jusqu’au 21/12/2026 à 16 h 56, vous pouvez annuler et être remboursé en entier (0 F CFA, frais compris).
                - button "Me rétracter" [ref=e116] [cursor=pointer]
              - button "Annuler la réservation" [ref=e118] [cursor=pointer]
              - link "Mes paiements et reçus" [ref=e120] [cursor=pointer]:
                - /url: /profile/payments
    - navigation "Navigation rapide":
      - generic [ref=e121]:
        - link "Accueil" [ref=e123] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e129] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e135] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e140] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e145]: "13"
          - generic [ref=e146]:
            - text: Notifications
            - generic [ref=e147]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e148] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e155]:
    - heading "Pied de page" [level=2] [ref=e156]
    - generic [ref=e157]:
      - generic [ref=e158]:
        - paragraph [ref=e159]: Event Village
        - paragraph [ref=e160]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e161]:
        - paragraph [ref=e162]: Sortir
        - list [ref=e163]:
          - listitem [ref=e164]:
            - link "Explorer les événements" [ref=e165] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e166]:
            - link "Aujourd’hui" [ref=e167] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e168]:
            - link "Ce week-end" [ref=e169] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e170]:
            - link "Événements gratuits" [ref=e171] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e172]:
        - paragraph [ref=e173]: Services
        - list [ref=e174]:
          - listitem [ref=e175]:
            - link "Billetterie" [ref=e176] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e177]:
            - link "Salles de fête" [ref=e178] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e179]:
            - link "Restaurants et tables" [ref=e180] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e181]:
        - paragraph [ref=e182]: Mon compte
        - list [ref=e183]:
          - listitem [ref=e184]:
            - link "Mes billets" [ref=e185] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e186]:
            - link "Mes commandes" [ref=e187] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e188]:
            - link "Notifications" [ref=e189] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e190]:
            - link "Mon profil" [ref=e191] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e192]:
        - paragraph [ref=e193]: Professionnels
        - list [ref=e194]:
          - listitem [ref=e195]:
            - link "Vendre mes billets" [ref=e196] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e197]:
            - link "Proposer ma salle ou mon restaurant" [ref=e198] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e199]:
        - paragraph [ref=e200]: Event Village
        - list [ref=e201]:
          - listitem [ref=e202]:
            - link "Aide et contact" [ref=e203] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e204]:
            - link "Conditions générales" [ref=e205] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e206]:
            - link "Confidentialité" [ref=e207] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e208]:
            - link "Mentions légales" [ref=e209] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e210]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e211]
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
      |                                                                   ^ Error: contrôles bloquants de salles-ma-reservation__mobile__sombre.png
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