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
+ Received  + 4

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e45]:
            - link "Mes réservations" [ref=e47] [cursor=pointer]:
              - /url: /halls/reservations
            - generic [ref=e53]:
              - generic [ref=e54]: À payer pour garder la date
              - heading "Salle des Fromagers" [level=1] [ref=e57]
              - paragraph [ref=e58]: Le 9 janvier 2027
          - status [ref=e59]:
            - generic [ref=e64]:
              - paragraph [ref=e65]: Payez avant 18:44 pour garder la date
              - generic [ref=e66]: Sans paiement à cette heure-là, la date est libérée pour d’autres clients.
          - generic [ref=e67]:
            - generic [ref=e68]:
              - region "La salle" [ref=e69]:
                - heading "La salle" [level=2] [ref=e70]
                - generic [ref=e77]:
                  - paragraph [ref=e78]: Salle des Fromagers
                  - paragraph [ref=e79]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
                  - link "Voir la fiche de la salle" [ref=e80] [cursor=pointer]:
                    - /url: /halls/cdd93089-b649-4257-b328-1f11fb27f96a
                - paragraph [ref=e81]:
                  - generic [ref=e84]:
                    - text: Le 9 janvier 2027
                    - generic [ref=e85]: "Location à la journée : 1 jour"
              - region "Montants" [ref=e86]:
                - heading "Montants" [level=2] [ref=e87]
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - term [ref=e94]: Prix (1 jour)
                    - definition [ref=e95]: 450 000 F CFA
                  - generic [ref=e96]:
                    - term [ref=e97]: Frais de service
                    - definition [ref=e98]: 22 500 F CFA
                  - generic [ref=e99]:
                    - term [ref=e100]: Total
                    - definition [ref=e101]: 472 500 F CFA
                  - generic [ref=e102]:
                    - term [ref=e103]: Déjà payé
                    - definition [ref=e104]: 0 F CFA
                  - generic [ref=e105]:
                    - term [ref=e106]: Reste à payer
                    - definition [ref=e107]: 472 500 F CFA
                - paragraph [ref=e108]: "Acompte pour garder la date : 189 000 F CFA."
              - region "Conditions d’annulation" [ref=e109]:
                - heading "Conditions d’annulation" [level=2] [ref=e110]
                - paragraph [ref=e115]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
              - paragraph [ref=e116]: Réservation n° 2A3B-0A21, faite le 16 décembre 2026.
            - complementary "Actions" [ref=e117]:
              - button "Payer l’acompte (189 000 F CFA)" [ref=e118] [cursor=pointer]
              - button "Payer la totalité (472 500 F CFA)" [ref=e120] [cursor=pointer]
              - paragraph [ref=e122]: Paiement par Wave ou Orange Money.
              - generic [ref=e123]:
                - paragraph [ref=e124]: Droit de rétractation
                - paragraph [ref=e125]: Jusqu’au 24/12/2026 à 14 h 44, vous pouvez annuler et être remboursé en entier (0 F CFA, frais compris).
                - button "Me rétracter" [ref=e126] [cursor=pointer]
              - button "Annuler la réservation" [ref=e128] [cursor=pointer]
              - link "Mes paiements et reçus" [ref=e130] [cursor=pointer]:
                - /url: /profile/payments
    - navigation "Navigation rapide":
      - generic [ref=e131]:
        - link "Accueil" [ref=e132] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e137] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e142] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e146] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e150] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e156]:
    - heading "Pied de page" [level=2] [ref=e157]
    - navigation "Aide" [ref=e159]:
      - list [ref=e160]:
        - listitem [ref=e161]:
          - link "Aide" [ref=e162] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e164]:
          - link "Conditions" [ref=e165] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e166]:
          - link "Confidentialité" [ref=e167] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e168]:
          - link "Mentions légales" [ref=e169] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e170]:
      - generic [ref=e171]: © Event Village 2026
  - alert [ref=e172]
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