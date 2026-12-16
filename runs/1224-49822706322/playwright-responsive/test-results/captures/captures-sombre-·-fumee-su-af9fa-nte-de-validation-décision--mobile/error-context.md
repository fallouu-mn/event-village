# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> adm-etablissements-fiche — Administration — fiche d’un établissement en attente de validation (décision)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de adm-etablissements-fiche__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux établissements" [ref=e46] [cursor=pointer]:
              - /url: /admin/venues
            - generic [ref=e52]:
              - generic [ref=e53]:
                - generic [ref=e54]: En attente de validation
                - generic [ref=e56]: Bar
              - heading "Le Comptoir de la Médina" [level=1] [ref=e58]
              - paragraph [ref=e59]: Baobab Scène · Dakar
          - region [ref=e60]:
            - heading "Décision" [level=2] [ref=e62]
            - paragraph [ref=e63]:
              - generic [ref=e68]:
                - text: Envoyé en validation le
                - time [ref=e69]: mer. 16 déc. 2026 à 14:44
            - generic [ref=e71]:
              - button "Valider l’établissement" [ref=e72] [cursor=pointer]
              - button "Refuser" [ref=e78] [cursor=pointer]
          - generic [ref=e85]:
            - generic [ref=e86]:
              - region [ref=e87]:
                - heading "Photos" [level=2] [ref=e89]
                - figure "Photo 1 sur 1 Voir en taille réelle" [ref=e91]:
                  - 'img "Le Comptoir de la Médina : photo 1 sur 1" [ref=e93]'
                  - generic [ref=e94]:
                    - generic [ref=e95]: Photo 1 sur 1
                    - link "Voir en taille réelle" [ref=e96] [cursor=pointer]:
                      - /url: http://127.0.0.1:54321/storage/v1/object/public/public-images/venues/a96ce0bc-0831-4086-a9d4-4b6e82a549f1/1797432252942_8bb38538.webp
              - region [ref=e103]:
                - heading "Description" [level=2] [ref=e105]
                - paragraph [ref=e106]: Bar à jus et cocktails sans alcool, musique live le week-end. Tables hautes au comptoir et salon au calme pour les groupes.
              - region [ref=e107]:
                - heading "Réservation des tables" [level=2] [ref=e109]
                - generic [ref=e110]:
                  - generic [ref=e111]:
                    - term [ref=e112]: Acompte
                    - definition [ref=e117]: "Gratuit : aucun acompte demandé"
                  - generic [ref=e118]:
                    - term [ref=e119]: Confirmation
                    - definition [ref=e124]:
                      - text: Confirmation immédiate
                      - generic [ref=e125]: La table est réservée dès que le client valide (et paie l’acompte s’il y en a un).
                  - generic [ref=e126]:
                    - term [ref=e127]: Durée d’un créneau
                    - definition [ref=e132]: 1 h 30
                  - generic [ref=e133]:
                    - term [ref=e134]: Plan de salle
                    - definition [ref=e141]:
                      - text: Non montré aux clients
                      - generic [ref=e142]: Les clients ne choisissent pas leur table sur un plan.
              - region [ref=e143]:
                - heading "Horaires de la semaine" [level=2] [ref=e145]
                - generic [ref=e146]:
                  - generic [ref=e147]:
                    - term [ref=e148]: Lundi
                    - definition [ref=e149]: Fermé
                  - generic [ref=e150]:
                    - term [ref=e151]: Mardi
                    - definition [ref=e152]:
                      - list [ref=e153]:
                        - listitem [ref=e154]: 18 h à 1 h (le lendemain)
                  - generic [ref=e155]:
                    - term [ref=e156]: Mercredi
                    - definition [ref=e157]:
                      - list [ref=e158]:
                        - listitem [ref=e159]: 18 h à 1 h (le lendemain)
                  - generic [ref=e160]:
                    - term [ref=e161]: Jeudi
                    - definition [ref=e162]:
                      - list [ref=e163]:
                        - listitem [ref=e164]: 18 h à 1 h (le lendemain)
                  - generic [ref=e165]:
                    - term [ref=e166]: Vendredi
                    - definition [ref=e167]:
                      - list [ref=e168]:
                        - listitem [ref=e169]: 18 h à 1 h (le lendemain)
                  - generic [ref=e170]:
                    - term [ref=e171]: Samedi
                    - definition [ref=e172]:
                      - list [ref=e173]:
                        - listitem [ref=e174]: 18 h à 1 h (le lendemain)
                  - generic [ref=e175]:
                    - term [ref=e176]: Dimanche
                    - definition [ref=e177]:
                      - list [ref=e178]:
                        - listitem [ref=e179]: 18 h à 1 h (le lendemain)
              - region [ref=e180]:
                - heading "Zones et tables" [level=2] [ref=e182]
                - region "Tables" [ref=e184]:
                  - generic [ref=e185]:
                    - heading "Tables" [level=3] [ref=e186]
                    - generic [ref=e187]: 3 tables
                  - list [ref=e188]:
                    - listitem [ref=e189]:
                      - generic [ref=e194]:
                        - generic [ref=e195]: Table C1
                        - generic [ref=e196]: 2 personnes
                    - listitem [ref=e197]:
                      - generic [ref=e202]:
                        - generic [ref=e203]: Table C2
                        - generic [ref=e204]: 2 personnes
                    - listitem [ref=e205]:
                      - generic [ref=e210]:
                        - generic [ref=e211]: Table S1
                        - generic [ref=e212]: 2 à 6 personnes
              - region [ref=e213]:
                - heading "Adresse" [level=2] [ref=e215]
                - generic [ref=e217]:
                  - term [ref=e218]: Adresse
                  - definition [ref=e223]: 45, avenue Blaise-Diagne, Médina, Dakar
                - 'region "Carte : Le Comptoir de la Médina" [ref=e225]':
                  - generic:
                    - 'img "Emplacement : Le Comptoir de la Médina" [ref=e226] [cursor=pointer]'
                    - generic [ref=e227]:
                      - strong [ref=e230]: Le Comptoir de la Médina
                      - button "Fermer la bulle" [ref=e232] [cursor=pointer]: ×
                  - generic:
                    - generic [ref=e233]:
                      - button "Zoom avant" [ref=e234] [cursor=pointer]: +
                      - button "Zoom arrière" [ref=e235] [cursor=pointer]: −
                    - generic [ref=e236]:
                      - text: ©
                      - link "Stadia Maps" [ref=e237] [cursor=pointer]:
                        - /url: https://stadiamaps.com/
                      - text: ©
                      - link "OpenMapTiles" [ref=e238] [cursor=pointer]:
                        - /url: https://openmaptiles.org/
                      - text: ©
                      - link "contributeurs OpenStreetMap" [ref=e239] [cursor=pointer]:
                        - /url: https://www.openstreetmap.org/copyright
            - generic [ref=e240]:
              - region [ref=e241]:
                - heading "Partenaire" [level=2] [ref=e243]
                - generic [ref=e244]:
                  - generic [ref=e245]:
                    - term [ref=e246]: Nom
                    - definition [ref=e252]:
                      - text: Baobab Scène
                      - generic [ref=e253]: Compte validé
                  - generic [ref=e256]:
                    - term [ref=e257]: Téléphone
                    - definition [ref=e261]:
                      - link "+221700000101" [ref=e262] [cursor=pointer]:
                        - /url: tel:+221700000101
                  - generic [ref=e263]:
                    - term [ref=e264]: Email
                    - definition [ref=e269]:
                      - link "mariama.ndiaye@demo.eventvillage.local" [ref=e270] [cursor=pointer]:
                        - /url: mailto:mariama.ndiaye@demo.eventvillage.local
                  - generic [ref=e271]:
                    - term [ref=e272]: Ville
                    - definition [ref=e277]: Dakar
              - region [ref=e278]:
                - heading "Réservations" [level=2] [ref=e280]
                - generic [ref=e282]:
                  - term [ref=e283]: À venir
                  - definition [ref=e289]: Aucune réservation à venir
              - region [ref=e290]:
                - heading "Historique" [level=2] [ref=e292]
                - generic [ref=e293]:
                  - generic [ref=e294]:
                    - term [ref=e295]: Créé le
                    - definition [ref=e296]:
                      - time [ref=e297]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e298]:
                    - term [ref=e299]: Envoyé en validation le
                    - definition [ref=e300]:
                      - time [ref=e301]: mer. 16 déc. 2026 à 14:44
                - list [ref=e302]:
                  - listitem [ref=e303]:
                    - paragraph [ref=e305]: Horaires modifiés
                    - paragraph [ref=e306]:
                      - time [ref=e307]: mer. 16 déc. 2026 à 14:44
                  - listitem [ref=e308]:
                    - paragraph [ref=e310]: Créé et envoyé en validation
                    - paragraph [ref=e311]:
                      - time [ref=e312]: mer. 16 déc. 2026 à 14:44
    - navigation "Navigation rapide":
      - generic [ref=e313]:
        - link "Accueil" [ref=e314] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e321] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e325] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e332] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e336] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e340]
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
      |                                                                   ^ Error: contrôles bloquants de adm-etablissements-fiche__mobile__sombre.png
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