# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-recherche — Tables — recherche des établissements (restaurant et Petit Jardin de la démonstration)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-recherche__mobile__sombre.png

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
          - generic [ref=e36]:
            - generic [ref=e37]:
              - heading "Réserver une table" [level=1] [ref=e38]
              - paragraph [ref=e39]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
            - link "Mes réservations" [ref=e41] [cursor=pointer]:
              - /url: /tables/reservations
          - generic [ref=e47]:
            - search "Rechercher une table" [ref=e48]:
              - generic [ref=e49]:
                - generic [ref=e50]:
                  - generic [ref=e51]: Jour
                  - textbox "Jour" [ref=e53]: 2026-12-13
                - generic [ref=e54]:
                  - generic [ref=e55]: Heure
                  - combobox "Heure" [ref=e58] [cursor=pointer]:
                    - option "Toute la journée" [selected]
                    - option "0 h"
                    - option "0 h 15"
                    - option "0 h 30"
                    - option "0 h 45"
                    - option "1 h"
                    - option "1 h 15"
                    - option "1 h 30"
                    - option "1 h 45"
                    - option "2 h"
                    - option "2 h 15"
                    - option "2 h 30"
                    - option "2 h 45"
                    - option "3 h"
                    - option "3 h 15"
                    - option "3 h 30"
                    - option "3 h 45"
                    - option "4 h"
                    - option "4 h 15"
                    - option "4 h 30"
                    - option "4 h 45"
                    - option "5 h"
                    - option "5 h 15"
                    - option "5 h 30"
                    - option "5 h 45"
                    - option "6 h"
                    - option "6 h 15"
                    - option "6 h 30"
                    - option "6 h 45"
                    - option "7 h"
                    - option "7 h 15"
                    - option "7 h 30"
                    - option "7 h 45"
                    - option "8 h"
                    - option "8 h 15"
                    - option "8 h 30"
                    - option "8 h 45"
                    - option "9 h"
                    - option "9 h 15"
                    - option "9 h 30"
                    - option "9 h 45"
                    - option "10 h"
                    - option "10 h 15"
                    - option "10 h 30"
                    - option "10 h 45"
                    - option "11 h"
                    - option "11 h 15"
                    - option "11 h 30"
                    - option "11 h 45"
                    - option "12 h"
                    - option "12 h 15"
                    - option "12 h 30"
                    - option "12 h 45"
                    - option "13 h"
                    - option "13 h 15"
                    - option "13 h 30"
                    - option "13 h 45"
                    - option "14 h"
                    - option "14 h 15"
                    - option "14 h 30"
                    - option "14 h 45"
                    - option "15 h"
                    - option "15 h 15"
                    - option "15 h 30"
                    - option "15 h 45"
                    - option "16 h"
                    - option "16 h 15"
                    - option "16 h 30"
                    - option "16 h 45"
                    - option "17 h"
                    - option "17 h 15"
                    - option "17 h 30"
                    - option "17 h 45"
                    - option "18 h"
                    - option "18 h 15"
                    - option "18 h 30"
                    - option "18 h 45"
                    - option "19 h"
                    - option "19 h 15"
                    - option "19 h 30"
                    - option "19 h 45"
                    - option "20 h"
                    - option "20 h 15"
                    - option "20 h 30"
                    - option "20 h 45"
                    - option "21 h"
                    - option "21 h 15"
                    - option "21 h 30"
                    - option "21 h 45"
                    - option "22 h"
                    - option "22 h 15"
                    - option "22 h 30"
                    - option "22 h 45"
                    - option "23 h"
                    - option "23 h 15"
                    - option "23 h 30"
                    - option "23 h 45"
                - generic [ref=e59]:
                  - generic [ref=e60]: Personnes
                  - spinbutton "Personnes" [ref=e62]
                - generic [ref=e63]:
                  - generic [ref=e64]: Ville
                  - combobox "Ville" [ref=e67] [cursor=pointer]:
                    - option "Toutes les villes" [selected]
                    - option "Dakar"
                - generic [ref=e68]:
                  - button "Rechercher" [ref=e69] [cursor=pointer]
                  - button "Plus de filtres" [ref=e75] [cursor=pointer]
            - generic [ref=e79]:
              - status [ref=e80]
              - region [ref=e81]:
                - heading "2 établissements" [level=2] [ref=e82]
                - list [ref=e83]:
                  - listitem [ref=e84]:
                    - article [ref=e85]:
                      - generic [ref=e86]: Restaurant
                      - generic [ref=e90]:
                        - generic [ref=e91]:
                          - heading [level=3] [ref=e92]:
                            - link "Le Petit Jardin" [ref=e93] [cursor=pointer]:
                              - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&guests=2
                          - paragraph [ref=e94]:
                            - generic [ref=e98]: Dakar · Rue 10, Sicap Liberté 2
                        - list "Conditions" [ref=e99]:
                          - listitem [ref=e100]: Gratuit
                          - listitem [ref=e104]: Sur acceptation
                        - generic [ref=e108]:
                          - paragraph [ref=e109]: Aujourd’hui, 2 personnes
                          - list "Créneaux aujourd’hui" [ref=e110]:
                            - listitem [ref=e111]:
                              - link "Réserver à 17 h 30" [ref=e112] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=17%3A30&guests=2
                                - text: 17 h 30
                            - listitem [ref=e113]:
                              - link "Réserver à 18 h" [ref=e114] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=18%3A00&guests=2
                                - text: 18 h
                            - listitem [ref=e115]:
                              - link "Réserver à 18 h 30" [ref=e116] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=18%3A30&guests=2
                                - text: 18 h 30
                            - listitem [ref=e117]:
                              - link "Réserver à 19 h" [ref=e118] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=19%3A00&guests=2
                                - text: 19 h
                            - listitem [ref=e119]:
                              - link "Réserver à 19 h 30" [ref=e120] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=19%3A30&guests=2
                                - text: 19 h 30
                            - listitem [ref=e121]:
                              - link "Réserver à 20 h" [ref=e122] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&time=20%3A00&guests=2
                                - text: 20 h
                            - listitem [ref=e123]:
                              - link "+ 4 autres" [ref=e124] [cursor=pointer]:
                                - /url: /tables/7e38f3b1-ff3b-4d5d-9eaa-6acf29fff3fc?date=2026-12-13&guests=2
                  - listitem [ref=e125]:
                    - article [ref=e126]:
                      - generic [ref=e127]:
                        - generic [ref=e128]: Restaurant
                        - generic [ref=e131]: 2 photos
                      - generic [ref=e140]:
                        - generic [ref=e141]:
                          - heading [level=3] [ref=e142]:
                            - link "La Terrasse du Plateau" [ref=e143] [cursor=pointer]:
                              - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&guests=2
                          - paragraph [ref=e144]:
                            - generic [ref=e148]: Dakar · 8, rue Carnot, Dakar-Plateau
                        - list "Conditions" [ref=e149]:
                          - listitem [ref=e150]:
                            - generic [ref=e154]: Acompte 5 000 F CFA par personne
                          - listitem [ref=e155]: Confirmation immédiate
                        - generic [ref=e158]:
                          - paragraph [ref=e159]: Aujourd’hui, 2 personnes
                          - list "Créneaux aujourd’hui" [ref=e160]:
                            - listitem [ref=e161]:
                              - link "Réserver à 19 h" [ref=e162] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=19%3A00&guests=2
                                - text: 19 h
                            - listitem [ref=e163]:
                              - link "Réserver à 19 h 30" [ref=e164] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=19%3A30&guests=2
                                - text: 19 h 30
                            - listitem [ref=e165]:
                              - link "Réserver à 20 h" [ref=e166] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=20%3A00&guests=2
                                - text: 20 h
                            - listitem [ref=e167]:
                              - link "Réserver à 20 h 30" [ref=e168] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=20%3A30&guests=2
                                - text: 20 h 30
                            - listitem [ref=e169]:
                              - link "Réserver à 21 h" [ref=e170] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=21%3A00&guests=2
                                - text: 21 h
                            - listitem [ref=e171]:
                              - link "Réserver à 21 h 30" [ref=e172] [cursor=pointer]:
                                - /url: /tables/e99c9a62-a046-4d73-ba8a-669bebd6af19?date=2026-12-13&time=21%3A30&guests=2
                                - text: 21 h 30
    - navigation "Navigation rapide":
      - generic [ref=e173]:
        - link "Accueil" [ref=e175] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e181] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e187] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e192] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e197]: "13"
          - generic [ref=e198]:
            - text: Notifications
            - generic [ref=e199]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e200] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e207]:
    - heading "Pied de page" [level=2] [ref=e208]
    - generic [ref=e209]:
      - generic [ref=e210]:
        - paragraph [ref=e211]: Event Village
        - paragraph [ref=e212]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e213]:
        - paragraph [ref=e214]: Sortir
        - list [ref=e215]:
          - listitem [ref=e216]:
            - link "Explorer les événements" [ref=e217] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e218]:
            - link "Aujourd’hui" [ref=e219] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e220]:
            - link "Ce week-end" [ref=e221] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e222]:
            - link "Événements gratuits" [ref=e223] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e224]:
        - paragraph [ref=e225]: Services
        - list [ref=e226]:
          - listitem [ref=e227]:
            - link "Billetterie" [ref=e228] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e229]:
            - link "Salles de fête" [ref=e230] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e231]:
            - link "Restaurants et tables" [ref=e232] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e233]:
        - paragraph [ref=e234]: Mon compte
        - list [ref=e235]:
          - listitem [ref=e236]:
            - link "Mes billets" [ref=e237] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e238]:
            - link "Mes commandes" [ref=e239] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e240]:
            - link "Notifications" [ref=e241] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e242]:
            - link "Mon profil" [ref=e243] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e244]:
        - paragraph [ref=e245]: Professionnels
        - list [ref=e246]:
          - listitem [ref=e247]:
            - link "Vendre mes billets" [ref=e248] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e249]:
            - link "Proposer ma salle ou mon restaurant" [ref=e250] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e251]:
        - paragraph [ref=e252]: Event Village
        - list [ref=e253]:
          - listitem [ref=e254]:
            - link "Aide et contact" [ref=e255] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e256]:
            - link "Conditions générales" [ref=e257] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e258]:
            - link "Confidentialité" [ref=e259] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e260]:
            - link "Mentions légales" [ref=e261] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e262]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e263]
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
      |                                                                   ^ Error: contrôles bloquants de tables-recherche__mobile__sombre.png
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