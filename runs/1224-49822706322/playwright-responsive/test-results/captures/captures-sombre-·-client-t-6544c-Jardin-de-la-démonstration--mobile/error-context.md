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
          - generic [ref=e46]:
            - generic [ref=e47]:
              - heading "Réserver une table" [level=1] [ref=e48]
              - paragraph [ref=e49]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
            - link "Mes réservations" [ref=e51] [cursor=pointer]:
              - /url: /tables/reservations
          - generic [ref=e57]:
            - search "Rechercher une table" [ref=e58]:
              - group "Aujourd’hui" [ref=e59]:
                - button "Plats du jour 3" [ref=e60] [cursor=pointer]:
                  - text: Plats du jour
                  - generic [ref=e61]: "3"
              - generic [ref=e62]:
                - generic [ref=e63]:
                  - generic [ref=e64]: Jour
                  - textbox "Jour" [ref=e66]: 2026-12-16
                - generic [ref=e67]:
                  - generic [ref=e68]: Heure
                  - combobox "Heure" [ref=e71] [cursor=pointer]:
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
                - generic [ref=e72]:
                  - generic [ref=e73]: Personnes
                  - spinbutton "Personnes" [ref=e75]
                - generic [ref=e76]:
                  - generic [ref=e77]: Ville
                  - combobox "Ville" [ref=e80] [cursor=pointer]:
                    - option "Toutes les villes" [selected]
                    - option "Dakar"
                - generic [ref=e81]:
                  - button "Rechercher" [ref=e82] [cursor=pointer]
                  - button "Plus de filtres" [ref=e88] [cursor=pointer]
            - generic [ref=e92]:
              - status [ref=e93]
              - region [ref=e94]:
                - heading "3 établissements" [level=2] [ref=e95]
                - list [ref=e96]:
                  - listitem [ref=e97]:
                    - article [ref=e98]:
                      - generic [ref=e99]: Restaurant
                      - generic [ref=e103]:
                        - generic [ref=e104]:
                          - heading [level=3] [ref=e105]:
                            - link "Chez Fatou 9d31f9" [ref=e106] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                          - paragraph [ref=e107]:
                            - generic [ref=e111]: Dakar · Route de la Corniche Ouest
                        - list "Conditions" [ref=e112]:
                          - listitem [ref=e113]: Gratuit
                          - listitem [ref=e117]: Confirmation immédiate
                        - generic [ref=e120]:
                          - paragraph [ref=e121]: Aujourd’hui, 2 personnes
                          - list "Créneaux aujourd’hui" [ref=e122]:
                            - listitem [ref=e123]:
                              - link "Réserver à 15 h 30" [ref=e124] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=15%3A30&guests=2
                                - text: 15 h 30
                            - listitem [ref=e125]:
                              - link "Réserver à 16 h" [ref=e126] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A00&guests=2
                                - text: 16 h
                            - listitem [ref=e127]:
                              - link "Réserver à 16 h 30" [ref=e128] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A30&guests=2
                                - text: 16 h 30
                            - listitem [ref=e129]:
                              - link "Réserver à 17 h" [ref=e130] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A00&guests=2
                                - text: 17 h
                            - listitem [ref=e131]:
                              - link "Réserver à 17 h 30" [ref=e132] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A30&guests=2
                                - text: 17 h 30
                            - listitem [ref=e133]:
                              - link "Réserver à 18 h" [ref=e134] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=18%3A00&guests=2
                                - text: 18 h
                            - listitem [ref=e135]:
                              - link "+ 8 autres" [ref=e136] [cursor=pointer]:
                                - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                  - listitem [ref=e137]:
                    - article [ref=e138]:
                      - generic [ref=e139]: Restaurant
                      - generic [ref=e143]:
                        - generic [ref=e144]:
                          - heading [level=3] [ref=e145]:
                            - link "Le Petit Jardin" [ref=e146] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                          - paragraph [ref=e147]:
                            - generic [ref=e151]: Dakar · Rue 10, Sicap Liberté 2
                        - list "Conditions" [ref=e152]:
                          - listitem [ref=e153]: Gratuit
                          - listitem [ref=e157]: Sur acceptation
                        - generic [ref=e161]:
                          - paragraph [ref=e162]: Aujourd’hui, 2 personnes
                          - list "Créneaux aujourd’hui" [ref=e163]:
                            - listitem [ref=e164]:
                              - link "Réserver à 15 h 30" [ref=e165] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=15%3A30&guests=2
                                - text: 15 h 30
                            - listitem [ref=e166]:
                              - link "Réserver à 16 h" [ref=e167] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A00&guests=2
                                - text: 16 h
                            - listitem [ref=e168]:
                              - link "Réserver à 16 h 30" [ref=e169] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A30&guests=2
                                - text: 16 h 30
                            - listitem [ref=e170]:
                              - link "Réserver à 17 h" [ref=e171] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A00&guests=2
                                - text: 17 h
                            - listitem [ref=e172]:
                              - link "Réserver à 17 h 30" [ref=e173] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A30&guests=2
                                - text: 17 h 30
                            - listitem [ref=e174]:
                              - link "Réserver à 18 h" [ref=e175] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=18%3A00&guests=2
                                - text: 18 h
                            - listitem [ref=e176]:
                              - link "+ 8 autres" [ref=e177] [cursor=pointer]:
                                - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                  - listitem [ref=e178]:
                    - article [ref=e179]:
                      - generic [ref=e180]:
                        - generic [ref=e181]: Restaurant
                        - generic [ref=e184]: 2 photos
                      - generic [ref=e193]:
                        - generic [ref=e194]:
                          - heading [level=3] [ref=e195]:
                            - link "La Terrasse du Plateau" [ref=e196] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&guests=2
                          - paragraph [ref=e197]:
                            - generic [ref=e201]: Dakar · 8, rue Carnot, Dakar-Plateau
                        - list "Conditions" [ref=e202]:
                          - listitem [ref=e203]:
                            - generic [ref=e207]: Acompte 5 000 F CFA par personne
                          - listitem [ref=e208]: Confirmation immédiate
                        - generic [ref=e211]:
                          - paragraph [ref=e212]: Aujourd’hui, 2 personnes
                          - list "Créneaux aujourd’hui" [ref=e213]:
                            - listitem [ref=e214]:
                              - link "Réserver à 19 h" [ref=e215] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A00&guests=2
                                - text: 19 h
                            - listitem [ref=e216]:
                              - link "Réserver à 19 h 30" [ref=e217] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A30&guests=2
                                - text: 19 h 30
                            - listitem [ref=e218]:
                              - link "Réserver à 20 h" [ref=e219] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A00&guests=2
                                - text: 20 h
                            - listitem [ref=e220]:
                              - link "Réserver à 20 h 30" [ref=e221] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A30&guests=2
                                - text: 20 h 30
                            - listitem [ref=e222]:
                              - link "Réserver à 21 h" [ref=e223] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A00&guests=2
                                - text: 21 h
                            - listitem [ref=e224]:
                              - link "Réserver à 21 h 30" [ref=e225] [cursor=pointer]:
                                - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A30&guests=2
                                - text: 21 h 30
    - navigation "Navigation rapide":
      - generic [ref=e226]:
        - link "Accueil" [ref=e227] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e232] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e237] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e241] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e245] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e251]:
    - heading "Pied de page" [level=2] [ref=e252]
    - navigation "Aide" [ref=e254]:
      - list [ref=e255]:
        - listitem [ref=e256]:
          - link "Aide" [ref=e257] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e259]:
          - link "Conditions" [ref=e260] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e261]:
          - link "Confidentialité" [ref=e262] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e263]:
          - link "Mentions légales" [ref=e264] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e265]:
      - generic [ref=e266]: © Event Village 2026
  - alert [ref=e267]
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