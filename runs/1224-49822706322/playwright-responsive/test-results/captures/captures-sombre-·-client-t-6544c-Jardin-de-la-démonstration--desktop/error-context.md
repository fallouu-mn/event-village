# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-recherche — Tables — recherche des établissements (restaurant et Petit Jardin de la démonstration)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-recherche__ordinateur__sombre.png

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
        - generic [ref=e51]:
          - generic [ref=e52]:
            - heading "Réserver une table" [level=1] [ref=e53]
            - paragraph [ref=e54]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
          - link "Mes réservations" [ref=e56] [cursor=pointer]:
            - /url: /tables/reservations
        - generic [ref=e62]:
          - search "Rechercher une table" [ref=e63]:
            - group "Aujourd’hui" [ref=e64]:
              - button "Plats du jour 3" [ref=e65] [cursor=pointer]:
                - text: Plats du jour
                - generic [ref=e66]: "3"
            - generic [ref=e67]:
              - generic [ref=e68]:
                - generic [ref=e69]: Jour
                - textbox "Jour" [ref=e71]: 2026-12-16
              - generic [ref=e72]:
                - generic [ref=e73]: Heure
                - combobox "Heure" [ref=e76] [cursor=pointer]:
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
              - generic [ref=e77]:
                - generic [ref=e78]: Personnes
                - spinbutton "Personnes" [ref=e80]
              - generic [ref=e81]:
                - generic [ref=e82]: Ville
                - combobox "Ville" [ref=e85] [cursor=pointer]:
                  - option "Toutes les villes" [selected]
                  - option "Dakar"
              - generic [ref=e86]:
                - generic [ref=e87]:
                  - generic [ref=e88]:
                    - generic [ref=e89]: Nom ou quartier
                    - searchbox "Nom ou quartier" [ref=e91]
                  - group "Genre" [ref=e92]:
                    - generic [ref=e94]:
                      - button "Tous" [pressed] [ref=e95] [cursor=pointer]
                      - button "Restaurant" [ref=e98] [cursor=pointer]
                      - button "Bar" [ref=e99] [cursor=pointer]
                      - button "Espace" [ref=e100] [cursor=pointer]
                - generic [ref=e102]:
                  - generic [ref=e103]:
                    - generic [ref=e104] [cursor=pointer]: Seulement les tables libres
                    - paragraph [ref=e105]: Cache les établissements complets à ce moment-là.
                  - generic [ref=e106]:
                    - generic [aria-hidden] [ref=e107]: Désactivé
                    - switch "Seulement les tables libres" [ref=e108] [cursor=pointer]
              - button "Rechercher" [ref=e111] [cursor=pointer]
          - generic [ref=e117]:
            - status [ref=e118]
            - region [ref=e119]:
              - heading "3 établissements" [level=2] [ref=e120]
              - list [ref=e121]:
                - listitem [ref=e122]:
                  - article [ref=e123]:
                    - generic [ref=e124]: Restaurant
                    - generic [ref=e128]:
                      - generic [ref=e129]:
                        - heading [level=3] [ref=e130]:
                          - link "Chez Fatou 9d31f9" [ref=e131] [cursor=pointer]:
                            - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                        - paragraph [ref=e132]:
                          - generic [ref=e136]: Dakar · Route de la Corniche Ouest
                      - list "Conditions" [ref=e137]:
                        - listitem [ref=e138]: Gratuit
                        - listitem [ref=e142]: Confirmation immédiate
                      - generic [ref=e145]:
                        - paragraph [ref=e146]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=e147]:
                          - listitem [ref=e148]:
                            - link "Réserver à 15 h 30" [ref=e149] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=15%3A30&guests=2
                              - text: 15 h 30
                          - listitem [ref=e150]:
                            - link "Réserver à 16 h" [ref=e151] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A00&guests=2
                              - text: 16 h
                          - listitem [ref=e152]:
                            - link "Réserver à 16 h 30" [ref=e153] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A30&guests=2
                              - text: 16 h 30
                          - listitem [ref=e154]:
                            - link "Réserver à 17 h" [ref=e155] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A00&guests=2
                              - text: 17 h
                          - listitem [ref=e156]:
                            - link "Réserver à 17 h 30" [ref=e157] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A30&guests=2
                              - text: 17 h 30
                          - listitem [ref=e158]:
                            - link "Réserver à 18 h" [ref=e159] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=18%3A00&guests=2
                              - text: 18 h
                          - listitem [ref=e160]:
                            - link "+ 8 autres" [ref=e161] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                - listitem [ref=e162]:
                  - article [ref=e163]:
                    - generic [ref=e164]: Restaurant
                    - generic [ref=e168]:
                      - generic [ref=e169]:
                        - heading [level=3] [ref=e170]:
                          - link "Le Petit Jardin" [ref=e171] [cursor=pointer]:
                            - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                        - paragraph [ref=e172]:
                          - generic [ref=e176]: Dakar · Rue 10, Sicap Liberté 2
                      - list "Conditions" [ref=e177]:
                        - listitem [ref=e178]: Gratuit
                        - listitem [ref=e182]: Sur acceptation
                      - generic [ref=e186]:
                        - paragraph [ref=e187]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=e188]:
                          - listitem [ref=e189]:
                            - link "Réserver à 15 h 30" [ref=e190] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=15%3A30&guests=2
                              - text: 15 h 30
                          - listitem [ref=e191]:
                            - link "Réserver à 16 h" [ref=e192] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A00&guests=2
                              - text: 16 h
                          - listitem [ref=e193]:
                            - link "Réserver à 16 h 30" [ref=e194] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A30&guests=2
                              - text: 16 h 30
                          - listitem [ref=e195]:
                            - link "Réserver à 17 h" [ref=e196] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A00&guests=2
                              - text: 17 h
                          - listitem [ref=e197]:
                            - link "Réserver à 17 h 30" [ref=e198] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A30&guests=2
                              - text: 17 h 30
                          - listitem [ref=e199]:
                            - link "Réserver à 18 h" [ref=e200] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=18%3A00&guests=2
                              - text: 18 h
                          - listitem [ref=e201]:
                            - link "+ 8 autres" [ref=e202] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                - listitem [ref=e203]:
                  - article [ref=e204]:
                    - generic [ref=e205]:
                      - generic [ref=e206]: Restaurant
                      - generic [ref=e209]: 2 photos
                    - generic [ref=e218]:
                      - generic [ref=e219]:
                        - heading [level=3] [ref=e220]:
                          - link "La Terrasse du Plateau" [ref=e221] [cursor=pointer]:
                            - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&guests=2
                        - paragraph [ref=e222]:
                          - generic [ref=e226]: Dakar · 8, rue Carnot, Dakar-Plateau
                      - list "Conditions" [ref=e227]:
                        - listitem [ref=e228]:
                          - generic [ref=e232]: Acompte 5 000 F CFA par personne
                        - listitem [ref=e233]: Confirmation immédiate
                      - generic [ref=e236]:
                        - paragraph [ref=e237]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=e238]:
                          - listitem [ref=e239]:
                            - link "Réserver à 19 h" [ref=e240] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A00&guests=2
                              - text: 19 h
                          - listitem [ref=e241]:
                            - link "Réserver à 19 h 30" [ref=e242] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A30&guests=2
                              - text: 19 h 30
                          - listitem [ref=e243]:
                            - link "Réserver à 20 h" [ref=e244] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A00&guests=2
                              - text: 20 h
                          - listitem [ref=e245]:
                            - link "Réserver à 20 h 30" [ref=e246] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A30&guests=2
                              - text: 20 h 30
                          - listitem [ref=e247]:
                            - link "Réserver à 21 h" [ref=e248] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A00&guests=2
                              - text: 21 h
                          - listitem [ref=e249]:
                            - link "Réserver à 21 h 30" [ref=e250] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A30&guests=2
                              - text: 21 h 30
  - contentinfo [ref=e252]:
    - heading "Pied de page" [level=2] [ref=e253]
    - generic [ref=e254]:
      - generic [ref=e255]:
        - paragraph [ref=e256]: Event Village
        - paragraph [ref=e257]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e258]:
        - paragraph [ref=e259]: Sortir
        - list [ref=e260]:
          - listitem [ref=e261]:
            - link "Explorer" [ref=e262] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e263]:
            - link "Ce week-end" [ref=e264] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e265]:
            - link "Gratuits" [ref=e266] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e267]:
        - paragraph [ref=e268]: Réserver
        - list [ref=e269]:
          - listitem [ref=e270]:
            - link "Salles de fête" [ref=e271] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e272]:
            - link "Restaurants et tables" [ref=e273] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e274]:
        - paragraph [ref=e275]: Professionnels
        - list [ref=e276]:
          - listitem [ref=e277]:
            - link "Vendre mes billets" [ref=e278] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e279]:
            - link "Proposer ma salle" [ref=e280] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e281]:
        - paragraph [ref=e282]: Aide
        - list [ref=e283]:
          - listitem [ref=e284]:
            - link "Aide et contact" [ref=e285] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e287]:
            - link "Conditions" [ref=e288] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e289]:
            - link "Confidentialité" [ref=e290] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e291]:
            - link "Mentions légales" [ref=e292] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e293]:
      - generic [ref=e294]: © Event Village 2026
  - alert [ref=e295]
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
      |                                                                   ^ Error: contrôles bloquants de tables-recherche__ordinateur__sombre.png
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