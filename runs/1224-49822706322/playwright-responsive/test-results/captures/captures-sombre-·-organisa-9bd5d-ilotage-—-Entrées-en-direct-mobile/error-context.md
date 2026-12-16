# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-entrees — Pilotage — Entrées en direct
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-entrees__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes événements" [ref=e46] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
                  - status [ref=e57]: Mis à jour à 15:13
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=e65]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e70]:
                - link "Mettre en avant" [ref=e71] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [active] [selected] [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Entrées" [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - paragraph [ref=e114]: Entrées validées
                    - paragraph [ref=e119]: "63"
                    - paragraph [ref=e120]: Scans acceptés, guichet compris
                  - generic [ref=e121]:
                    - paragraph [ref=e123]: Au guichet
                    - paragraph [ref=e130]: "17"
                    - paragraph [ref=e131]: Billets vendus et validés sur place
                  - generic [ref=e132]:
                    - paragraph [ref=e134]: Refus
                    - paragraph [ref=e139]: "10"
                    - paragraph [ref=e140]: Tentatives refusées au contrôle
                  - generic [ref=e141]:
                    - paragraph [ref=e143]: Liste des invités
                    - paragraph [ref=e148]: "0"
                    - paragraph [ref=e149]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=e150]:
                    - paragraph [ref=e152]: Débit
                    - paragraph [ref=e157]: 0,0 par minute
                    - paragraph [ref=e158]: Moyenne des 5 dernières minutes
                  - generic [ref=e159]:
                    - paragraph [ref=e161]: Contrôleurs actifs
                    - paragraph [ref=e168]: 0 sur 3
                    - paragraph [ref=e169]: Un scan dans les 10 dernières minutes
                - paragraph [ref=e170]:
                  - text: Mis à jour à
                  - time [ref=e171]: 15:13
                - region [ref=e172]:
                  - generic [ref=e174]:
                    - heading "Tentatives multiples" [level=2] [ref=e175]
                    - paragraph [ref=e176]: Même billet présenté plusieurs fois en moins de dix minutes, ou billet déjà utilisé.
                  - status [ref=e177]:
                    - generic [ref=e182]:
                      - paragraph [ref=e183]: Billets présentés plusieurs fois
                      - generic [ref=e184]: "Vérifiez ces billets avec vos contrôleurs : il peut s’agir d’une capture d’écran partagée."
                  - list "Billets présentés plusieurs fois" [ref=e186]:
                    - listitem [ref=e187]:
                      - generic [ref=e188]: TCK-20261216-75D5F811F8
                      - generic [ref=e189]:
                        - term [ref=e190]: Catégorie
                        - definition [ref=e191]: Pass soirée
                        - term [ref=e192]: Tentatives
                        - definition [ref=e193]: "2"
                        - term [ref=e194]: Dernier résultat
                        - definition [ref=e195]: Billet d’un autre événement
                        - term [ref=e196]: Dernière tentative
                        - definition [ref=e197]:
                          - time [ref=e198]: 14:13
                    - listitem [ref=e199]:
                      - generic [ref=e200]: TCK-20261216-7D2DEF470E
                      - generic [ref=e201]:
                        - term [ref=e202]: Catégorie
                        - definition [ref=e203]: Prévente
                        - term [ref=e204]: Tentatives
                        - definition [ref=e205]: "2"
                        - term [ref=e206]: Dernier résultat
                        - definition [ref=e207]: Billet déjà utilisé
                        - term [ref=e208]: Dernière tentative
                        - definition [ref=e209]:
                          - time [ref=e210]: 14:08
                    - listitem [ref=e211]:
                      - generic [ref=e212]: TCK-20261216-77C4C443A3
                      - generic [ref=e213]:
                        - term [ref=e214]: Catégorie
                        - definition [ref=e215]: Prévente
                        - term [ref=e216]: Tentatives
                        - definition [ref=e217]: "3"
                        - term [ref=e218]: Dernier résultat
                        - definition [ref=e219]: Billet déjà utilisé
                        - term [ref=e220]: Dernière tentative
                        - definition [ref=e221]:
                          - time [ref=e222]: 14:07
                - region [ref=e223]:
                  - generic [ref=e225]:
                    - heading "Par contrôleur" [level=2] [ref=e226]
                    - paragraph [ref=e227]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - list "Entrées par contrôleur" [ref=e229]:
                    - listitem [ref=e230]:
                      - generic [ref=e231]: Ibrahima Gueye
                      - generic [ref=e232]:
                        - term [ref=e233]: Point d’entrée
                        - definition [ref=e234]: Entrée principale
                        - term [ref=e235]: Entrées
                        - definition [ref=e236]: "32"
                        - term [ref=e237]: Refus
                        - definition [ref=e238]: "5"
                        - term [ref=e239]: Incidents
                        - definition [ref=e240]: "2"
                        - term [ref=e241]: Dernière activité
                        - definition [ref=e242]:
                          - time [ref=e243]: mer. 16 déc. 2026 à 14:40
                    - listitem [ref=e244]:
                      - generic [ref=e245]: Lamine Cissé
                      - generic [ref=e246]:
                        - term [ref=e247]: Point d’entrée
                        - definition [ref=e248]: Entrée principale
                        - term [ref=e249]: Entrées
                        - definition [ref=e250]: "21"
                        - term [ref=e251]: Refus
                        - definition [ref=e252]: "4"
                        - term [ref=e253]: Incidents
                        - definition [ref=e254]: "1"
                        - term [ref=e255]: Dernière activité
                        - definition [ref=e256]:
                          - time [ref=e257]: mer. 16 déc. 2026 à 14:36
                    - listitem [ref=e258]:
                      - generic [ref=e259]: Seynabou Ba
                      - generic [ref=e260]:
                        - term [ref=e261]: Point d’entrée
                        - definition [ref=e262]: Entrée VIP
                        - term [ref=e263]: Entrées
                        - definition [ref=e264]: "10"
                        - term [ref=e265]: Refus
                        - definition [ref=e266]: "1"
                        - term [ref=e267]: Incidents
                        - definition [ref=e268]: "0"
                        - term [ref=e269]: Dernière activité
                        - definition [ref=e270]:
                          - time [ref=e271]: mer. 16 déc. 2026 à 14:32
                - generic [ref=e272]:
                  - region [ref=e273]:
                    - heading "Par point d’entrée" [level=2] [ref=e276]
                    - list "Entrées par point d’entrée" [ref=e278]:
                      - listitem [ref=e279]:
                        - generic [ref=e280]: Entrée principale
                        - generic [ref=e281]:
                          - term [ref=e282]: Entrées
                          - definition [ref=e283]: "53"
                          - term [ref=e284]: Refus
                          - definition [ref=e285]: "9"
                          - term [ref=e286]: Débit
                          - definition [ref=e287]: 0,0 par minute
                          - term [ref=e288]: Contrôleurs
                          - definition [ref=e289]: 0 actif sur 2
                      - listitem [ref=e290]:
                        - generic [ref=e291]: Entrée VIP
                        - generic [ref=e292]:
                          - term [ref=e293]: Entrées
                          - definition [ref=e294]: "10"
                          - term [ref=e295]: Refus
                          - definition [ref=e296]: "1"
                          - term [ref=e297]: Débit
                          - definition [ref=e298]: 0,0 par minute
                          - term [ref=e299]: Contrôleurs
                          - definition [ref=e300]: 0 actif sur 1
                  - generic [ref=e301]:
                    - region [ref=e302]:
                      - heading "Par catégorie" [level=2] [ref=e305]
                      - list "Entrées par catégorie" [ref=e306]:
                        - listitem [ref=e307]:
                          - generic [ref=e308]:
                            - generic [ref=e309]: Prévente
                            - generic [ref=e310]: 14 entrés sur 22
                        - listitem [ref=e313]:
                          - generic [ref=e314]:
                            - generic [ref=e315]: Standard
                            - generic [ref=e316]: 39 entrés sur 50
                        - listitem [ref=e319]:
                          - generic [ref=e320]:
                            - generic [ref=e321]: VIP
                            - generic [ref=e322]: 9 entrés sur 10
                        - listitem [ref=e325]:
                          - generic [ref=e326]:
                            - generic [ref=e327]: Carré presse
                            - generic [ref=e328]: 1 entré sur 1
                        - listitem [ref=e331]:
                          - generic [ref=e332]:
                            - generic [ref=e333]: Invités de la production
                            - generic [ref=e334]: 0 entré sur 0
                    - region [ref=e336]:
                      - heading "Par origine" [level=2] [ref=e339]
                      - list "Entrées par origine" [ref=e340]:
                        - listitem [ref=e341]:
                          - generic [ref=e342]:
                            - generic [ref=e343]: En ligne
                            - generic [ref=e344]: 46 entrés sur 66
                        - listitem [ref=e347]:
                          - generic [ref=e348]:
                            - generic [ref=e349]: Guichet
                            - generic [ref=e350]: 17 entrés sur 17
                        - listitem [ref=e353]:
                          - generic [ref=e354]:
                            - generic [ref=e355]: Gratuit
                            - generic [ref=e356]: 0 entré sur 0
                        - listitem [ref=e358]:
                          - generic [ref=e359]:
                            - generic [ref=e360]: Invitation
                            - generic [ref=e361]: 0 entré sur 0
                    - region [ref=e363]:
                      - generic [ref=e365]:
                        - heading "Flux par quart d’heure" [level=2] [ref=e366]
                        - paragraph [ref=e367]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=e368]:
                        - listitem [ref=e369]:
                          - generic [ref=e370]:
                            - time [ref=e372]: mer. 16 déc. 2026 à 13:00
                            - generic [ref=e373]: 8 entrées
                        - listitem [ref=e376]:
                          - generic [ref=e377]:
                            - time [ref=e379]: mer. 16 déc. 2026 à 13:15
                            - generic [ref=e380]: 12 entrées
                        - listitem [ref=e383]:
                          - generic [ref=e384]:
                            - time [ref=e386]: mer. 16 déc. 2026 à 13:30
                            - generic [ref=e387]: 11 entrées
                        - listitem [ref=e390]:
                          - generic [ref=e391]:
                            - time [ref=e393]: mer. 16 déc. 2026 à 13:45
                            - generic [ref=e394]: 11 entrées
                        - listitem [ref=e397]:
                          - generic [ref=e398]:
                            - time [ref=e400]: mer. 16 déc. 2026 à 14:00
                            - generic [ref=e401]: 4 entrées7 refus
                        - listitem [ref=e404]:
                          - generic [ref=e405]:
                            - time [ref=e407]: mer. 16 déc. 2026 à 14:15
                            - generic [ref=e408]: 8 entrées3 refus
                        - listitem [ref=e411]:
                          - generic [ref=e412]:
                            - time [ref=e414]: mer. 16 déc. 2026 à 14:30
                            - generic [ref=e415]: 9 entrées
                    - region [ref=e418]:
                      - heading "Refus par motif" [level=2] [ref=e421]
                      - list "Refus par motif" [ref=e422]:
                        - listitem [ref=e423]:
                          - generic [ref=e424]:
                            - generic [ref=e425]: Billet déjà utilisé
                            - generic [ref=e426]: 3 refus
                        - listitem [ref=e429]:
                          - generic [ref=e430]:
                            - generic [ref=e431]: QR expiré
                            - generic [ref=e432]: 2 refus
                        - listitem [ref=e435]:
                          - generic [ref=e436]:
                            - generic [ref=e437]: Billet d’un autre événement
                            - generic [ref=e438]: 2 refus
                        - listitem [ref=e441]:
                          - generic [ref=e442]:
                            - generic [ref=e443]: QR dynamique requis
                            - generic [ref=e444]: 1 refus
                        - listitem [ref=e447]:
                          - generic [ref=e448]:
                            - generic [ref=e449]: Billet invalide
                            - generic [ref=e450]: 1 refus
                        - listitem [ref=e453]:
                          - generic [ref=e454]:
                            - generic [ref=e455]: Saisie manuelle refusée
                            - generic [ref=e456]: 1 refus
                  - region [ref=e459]:
                    - generic [ref=e461]:
                      - heading "Validations par la liste des invités" [level=2] [ref=e462]
                      - paragraph [ref=e463]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - paragraph [ref=e464]: Aucune entrée validée par la liste des invités.
                - region [ref=e465]:
                  - generic [ref=e467]:
                    - heading "Débit par minute" [level=2] [ref=e468]
                    - paragraph [ref=e469]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - paragraph [ref=e470]: Aucun passage pour le moment.
                - region [ref=e471]:
                  - generic [ref=e473]:
                    - heading "Incidents techniques" [level=2] [ref=e474]
                    - paragraph [ref=e475]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - list "Incidents techniques par contrôleur" [ref=e477]:
                    - listitem [ref=e478]:
                      - generic [ref=e479]: Ibrahima Gueye
                      - generic [ref=e480]:
                        - term [ref=e481]: Incident
                        - definition [ref=e482]: Coupure réseau
                        - term [ref=e483]: Nombre
                        - definition [ref=e484]: "2"
                        - term [ref=e485]: Dernier
                        - definition [ref=e486]:
                          - time [ref=e487]: 14:11
                    - listitem [ref=e488]:
                      - generic [ref=e489]: Lamine Cissé
                      - generic [ref=e490]:
                        - term [ref=e491]: Incident
                        - definition [ref=e492]: Délai de réponse dépassé
                        - term [ref=e493]: Nombre
                        - definition [ref=e494]: "1"
                        - term [ref=e495]: Dernier
                        - definition [ref=e496]:
                          - time [ref=e497]: 14:04
    - navigation "Navigation rapide":
      - generic [ref=e498]:
        - link "Accueil" [ref=e499] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e506] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e510] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e518] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e522] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e527]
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-entrees__mobile__sombre.png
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