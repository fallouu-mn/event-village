# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-confirmation — Fiche d’un établissement : demande envoyée (confirmation, réponse de la réservation imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-confirmation__mobile__sombre.png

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
- generic [ref=e1]:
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
        - link "Tous les établissements" [ref=e45] [cursor=pointer]:
          - /url: /tables
        - generic [ref=e50]:
          - article [ref=e51]:
            - region "Photos de Le Petit Jardin" [ref=e52]:
              - generic [ref=e53]:
                - button "Agrandir la photo 1 sur 1" [ref=e55]:
                  - img "Photo de Le Petit Jardin" [ref=e56]
                - button "Voir les photos en plein écran" [ref=e57] [cursor=pointer]
                - generic [ref=e63]: Photo 1 sur 1
            - generic [ref=e64]:
              - generic [ref=e65]: Restaurant
              - heading "Le Petit Jardin" [level=1] [ref=e67]
              - paragraph [ref=e68]:
                - generic [ref=e72]: Rue 10, Sicap Liberté 2, Dakar
              - paragraph [ref=e73]:
                - generic [ref=e74]: Proposé par
                - link "Baobab Scène" [ref=e75] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e76]:
              - listitem [ref=e77]:
                - generic [ref=e82]:
                  - paragraph [ref=e83]: Réservation gratuite
                  - paragraph [ref=e84]: Aucun paiement pour réserver
              - listitem [ref=e85]:
                - generic [ref=e90]:
                  - paragraph [ref=e91]: Sur acceptation
                  - paragraph [ref=e92]: L’établissement répond sous 2 h
              - listitem [ref=e93]:
                - generic [ref=e100]:
                  - paragraph [ref=e101]: De 1 à 6 personnes
                  - paragraph [ref=e102]: Selon les tables de l’établissement
              - listitem [ref=e103]:
                - generic [ref=e108]:
                  - paragraph [ref=e109]: Table pour 2 h
                  - paragraph [ref=e110]: Durée prévue pour votre repas ou votre soirée
            - link "Choisir mon heure et réserver" [ref=e111] [cursor=pointer]:
              - /url: "#reserver"
            - region [ref=e113]:
              - heading "À propos" [level=2] [ref=e114]
              - paragraph [ref=e115]: "Petite table de quartier sous les manguiers : cuisine maison, jus frais et pâtisseries, du petit-déjeuner au dernier service. Chaque demande est confirmée par l’équipe."
            - region [ref=e116]:
              - heading "Horaires" [level=2] [ref=e117]
              - list [ref=e118]:
                - listitem [ref=e119]:
                  - generic [ref=e120]: Lundi
                  - generic [ref=e121]: 7 h à 2 h (le lendemain)
                - listitem [ref=e123]:
                  - generic [ref=e124]: Mardi
                  - generic [ref=e125]: 7 h à 2 h (le lendemain)
                - listitem [ref=e127]:
                  - generic [ref=e128]: Mercredi · aujourd’hui
                  - generic [ref=e129]: 7 h à 2 h (le lendemain)
                - listitem [ref=e131]:
                  - generic [ref=e132]: Jeudi
                  - generic [ref=e133]: 7 h à 2 h (le lendemain)
                - listitem [ref=e135]:
                  - generic [ref=e136]: Vendredi
                  - generic [ref=e137]: 7 h à 2 h (le lendemain)
                - listitem [ref=e139]:
                  - generic [ref=e140]: Samedi
                  - generic [ref=e141]: 7 h à 2 h (le lendemain)
                - listitem [ref=e143]:
                  - generic [ref=e144]: Dimanche
                  - generic [ref=e145]: 7 h à 2 h (le lendemain)
            - region [ref=e147]:
              - heading "Adresse" [level=2] [ref=e148]
              - paragraph [ref=e149]: Rue 10, Sicap Liberté 2, Dakar
              - generic [ref=e150]:
                - img "Le Petit Jardin, Rue 10, Sicap Liberté 2, Dakar" [ref=e157]:
                  - generic [ref=e158]: Le Petit Jardin
                - button "Afficher la carte" [ref=e162] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e167] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.7167,-17.461
            - region [ref=e177]:
              - heading "Bon à savoir" [level=2] [ref=e178]
              - list [ref=e179]:
                - listitem [ref=e180]:
                  - generic [ref=e185]:
                    - heading "Annulation" [level=3] [ref=e186]
                    - paragraph [ref=e187]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue, sans frais."
                - listitem [ref=e188]:
                  - generic [ref=e193]:
                    - heading "Retard" [level=3] [ref=e194]
                    - paragraph [ref=e195]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=e196]:
                  - generic [ref=e201]:
                    - heading "Réponse de l’établissement" [level=3] [ref=e202]
                    - paragraph [ref=e203]: L’établissement accepte ou refuse votre demande sous 2 h. Sans réponse à temps, la demande est annulée.
            - paragraph [ref=e204]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e205] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=3267d559-fe75-4799-8c39-2cde0f97fd03
          - complementary [ref=e206]:
            - generic [ref=e207]:
              - generic [ref=e208]:
                - heading "Demande envoyée" [active] [level=2] [ref=e213]
                - paragraph [ref=e214]: L’établissement doit accepter votre demande. Vous recevez un avis dès qu’il répond.
              - generic [ref=e215]: Réponse avant 18 h 12 · reste 2 h 59
              - list [ref=e220]:
                - listitem [ref=e221]:
                  - generic [ref=e226]: Le Petit Jardin
                - listitem [ref=e227]:
                  - generic [ref=e232]: Lundi 21 décembre
                - listitem [ref=e233]:
                  - generic [ref=e238]: 12 h à 14 h
                - listitem [ref=e239]:
                  - generic [ref=e246]: 2 personnes · table J1
              - paragraph [ref=e247]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue."
              - generic [ref=e248]:
                - link "Voir ma réservation" [ref=e249] [cursor=pointer]:
                  - /url: /tables/reservations/00000000-0000-4000-8000-0000000011b0
                - link "Mes réservations" [ref=e251] [cursor=pointer]:
                  - /url: /tables/reservations
  - contentinfo [ref=e254]:
    - heading "Pied de page" [level=2] [ref=e255]
    - navigation "Aide" [ref=e257]:
      - list [ref=e258]:
        - listitem [ref=e259]:
          - link "Aide" [ref=e260] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e262]:
          - link "Conditions" [ref=e263] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e264]:
          - link "Confidentialité" [ref=e265] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e266]:
          - link "Mentions légales" [ref=e267] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e268]:
      - generic [ref=e269]: © Event Village 2026
  - alert [ref=e270]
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
      |                                                                   ^ Error: contrôles bloquants de tables-confirmation__mobile__sombre.png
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