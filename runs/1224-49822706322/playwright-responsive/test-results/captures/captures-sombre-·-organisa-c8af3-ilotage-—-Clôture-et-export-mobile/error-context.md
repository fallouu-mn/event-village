# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-cloture — Pilotage — Clôture et export
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-cloture__mobile__sombre.png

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
              - tab "Entrées" [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [active] [selected] [ref=e107] [cursor=pointer]
            - tabpanel "Clôture" [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - generic [ref=e113]:
                      - paragraph [ref=e115]: Recettes nettes
                      - paragraph [ref=e119]:
                        - generic [ref=e120]: 351 000 F CFA
                      - paragraph [ref=e121]: Ventes en ligne moins les remboursements.
                    - generic [ref=e122]:
                      - paragraph [ref=e124]: Disponibilité des fonds
                      - paragraph [ref=e130]: ven. 18 déc. 2026 à 20:30
                      - paragraph [ref=e131]: Selon le délai de versement de la plateforme
                    - generic [ref=e132]:
                      - paragraph [ref=e134]: Absents
                      - paragraph [ref=e141]: "20"
                      - paragraph [ref=e142]: Billets valides jamais scannés à l’entrée
                  - region [ref=e143]:
                    - generic [ref=e145]:
                      - heading "Rapport de clôture" [level=2] [ref=e146]
                      - paragraph [ref=e147]: Bilan complet de l’événement.
                    - generic [ref=e148]:
                      - generic [ref=e149]:
                        - generic [ref=e150]:
                          - term [ref=e151]: Billets vendus (hors invitations)
                          - definition [ref=e152]: "83"
                        - generic [ref=e153]:
                          - term [ref=e154]: Invitations
                          - definition [ref=e155]: "0"
                        - generic [ref=e156]:
                          - term [ref=e157]: Quantités mises en vente
                          - definition [ref=e158]: "250"
                        - generic [ref=e159]:
                          - term [ref=e160]: Entrées (dont guichet)
                          - definition [ref=e161]: 63 (17)
                        - generic [ref=e162]:
                          - term [ref=e163]: Refus au contrôle
                          - definition [ref=e164]: "10"
                      - generic [ref=e165]:
                        - generic [ref=e166]:
                          - term [ref=e167]: Ventes en ligne (brut)
                          - definition [ref=e168]: 351 000 F CFA
                        - generic [ref=e169]:
                          - term [ref=e170]: Remboursements
                          - definition [ref=e171]: − 0 F CFA
                        - generic [ref=e172]:
                          - term [ref=e173]: Recettes nettes
                          - definition [ref=e174]: 351 000 F CFA
                        - generic [ref=e175]:
                          - term [ref=e176]: Ventes en espèces (hors solde)
                          - definition [ref=e177]: 120 000 F CFA
                        - generic [ref=e178]:
                          - term [ref=e179]: Frais de service payés par les acheteurs
                          - definition [ref=e180]: 17 550 F CFA
                        - generic [ref=e181]:
                          - term [ref=e182]: Déjà disponible / en attente
                          - definition [ref=e183]: 0 F CFA / 351 000 F CFA
                  - region [ref=e184]:
                    - heading "Entrées" [level=2] [ref=e187]
                    - generic [ref=e188]:
                      - region [ref=e189]:
                        - heading "Par point d’entrée" [level=2] [ref=e192]
                        - list "Entrées par point d’entrée" [ref=e194]:
                          - listitem [ref=e195]:
                            - generic [ref=e196]: Entrée principale
                            - generic [ref=e197]:
                              - term [ref=e198]: Entrées
                              - definition [ref=e199]: "53"
                              - term [ref=e200]: Refus
                              - definition [ref=e201]: "9"
                          - listitem [ref=e202]:
                            - generic [ref=e203]: Entrée VIP
                            - generic [ref=e204]:
                              - term [ref=e205]: Entrées
                              - definition [ref=e206]: "10"
                              - term [ref=e207]: Refus
                              - definition [ref=e208]: "1"
                      - generic [ref=e209]:
                        - region [ref=e210]:
                          - heading "Par catégorie" [level=2] [ref=e213]
                          - list "Entrées par catégorie" [ref=e214]:
                            - listitem [ref=e215]:
                              - generic [ref=e216]:
                                - generic [ref=e217]: Prévente
                                - generic [ref=e218]: 14 entrés sur 22
                            - listitem [ref=e221]:
                              - generic [ref=e222]:
                                - generic [ref=e223]: Standard
                                - generic [ref=e224]: 39 entrés sur 50
                            - listitem [ref=e227]:
                              - generic [ref=e228]:
                                - generic [ref=e229]: VIP
                                - generic [ref=e230]: 9 entrés sur 10
                            - listitem [ref=e233]:
                              - generic [ref=e234]:
                                - generic [ref=e235]: Carré presse
                                - generic [ref=e236]: 1 entré sur 1
                            - listitem [ref=e239]:
                              - generic [ref=e240]:
                                - generic [ref=e241]: Invités de la production
                                - generic [ref=e242]: 0 entré sur 0
                        - region [ref=e244]:
                          - heading "Par origine" [level=2] [ref=e247]
                          - list "Entrées par origine" [ref=e248]:
                            - listitem [ref=e249]:
                              - generic [ref=e250]:
                                - generic [ref=e251]: En ligne
                                - generic [ref=e252]: 46 entrés sur 66
                            - listitem [ref=e255]:
                              - generic [ref=e256]:
                                - generic [ref=e257]: Guichet
                                - generic [ref=e258]: 17 entrés sur 17
                            - listitem [ref=e261]:
                              - generic [ref=e262]:
                                - generic [ref=e263]: Gratuit
                                - generic [ref=e264]: 0 entré sur 0
                            - listitem [ref=e266]:
                              - generic [ref=e267]:
                                - generic [ref=e268]: Invitation
                                - generic [ref=e269]: 0 entré sur 0
                        - region [ref=e271]:
                          - generic [ref=e273]:
                            - heading "Flux par quart d’heure" [level=2] [ref=e274]
                            - paragraph [ref=e275]: Heure de Dakar.
                          - list "Entrées par quart d’heure" [ref=e276]:
                            - listitem [ref=e277]:
                              - generic [ref=e278]:
                                - time [ref=e280]: mer. 16 déc. 2026 à 13:00
                                - generic [ref=e281]: 8 entrées
                            - listitem [ref=e284]:
                              - generic [ref=e285]:
                                - time [ref=e287]: mer. 16 déc. 2026 à 13:15
                                - generic [ref=e288]: 12 entrées
                            - listitem [ref=e291]:
                              - generic [ref=e292]:
                                - time [ref=e294]: mer. 16 déc. 2026 à 13:30
                                - generic [ref=e295]: 11 entrées
                            - listitem [ref=e298]:
                              - generic [ref=e299]:
                                - time [ref=e301]: mer. 16 déc. 2026 à 13:45
                                - generic [ref=e302]: 11 entrées
                            - listitem [ref=e305]:
                              - generic [ref=e306]:
                                - time [ref=e308]: mer. 16 déc. 2026 à 14:00
                                - generic [ref=e309]: 4 entrées7 refus
                            - listitem [ref=e312]:
                              - generic [ref=e313]:
                                - time [ref=e315]: mer. 16 déc. 2026 à 14:15
                                - generic [ref=e316]: 8 entrées3 refus
                            - listitem [ref=e319]:
                              - generic [ref=e320]:
                                - time [ref=e322]: mer. 16 déc. 2026 à 14:30
                                - generic [ref=e323]: 9 entrées
                        - region [ref=e326]:
                          - heading "Refus par motif" [level=2] [ref=e329]
                          - list "Refus par motif" [ref=e330]:
                            - listitem [ref=e331]:
                              - generic [ref=e332]:
                                - generic [ref=e333]: Billet déjà utilisé
                                - generic [ref=e334]: 3 refus
                            - listitem [ref=e337]:
                              - generic [ref=e338]:
                                - generic [ref=e339]: QR expiré
                                - generic [ref=e340]: 2 refus
                            - listitem [ref=e343]:
                              - generic [ref=e344]:
                                - generic [ref=e345]: Billet d’un autre événement
                                - generic [ref=e346]: 2 refus
                            - listitem [ref=e349]:
                              - generic [ref=e350]:
                                - generic [ref=e351]: QR dynamique requis
                                - generic [ref=e352]: 1 refus
                            - listitem [ref=e355]:
                              - generic [ref=e356]:
                                - generic [ref=e357]: Billet invalide
                                - generic [ref=e358]: 1 refus
                            - listitem [ref=e361]:
                              - generic [ref=e362]:
                                - generic [ref=e363]: Saisie manuelle refusée
                                - generic [ref=e364]: 1 refus
                      - region [ref=e367]:
                        - generic [ref=e369]:
                          - heading "Validations par la liste des invités" [level=2] [ref=e370]
                          - paragraph [ref=e371]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                        - paragraph [ref=e372]: Aucune entrée validée par la liste des invités.
                - region [ref=e373]:
                  - generic [ref=e375]:
                    - heading "Récapitulatifs de caisse" [level=2] [ref=e376]
                    - paragraph [ref=e377]: "Un récapitulatif par caisse : fonds, attendu, déclaré hors fonds et écart, détail par source et par catégorie."
                  - list "Récapitulatifs de caisse" [ref=e378]:
                    - listitem [ref=e379]:
                      - generic [ref=e380]:
                        - paragraph [ref=e381]: Ibrahima Gueye
                        - paragraph [ref=e382]: Ouverte
                      - generic [ref=e383]:
                        - generic [ref=e384]:
                          - term [ref=e385]: Fonds de caisse (hors recettes)
                          - definition [ref=e386]: 10 000 F CFA
                        - generic [ref=e387]:
                          - term [ref=e388]: Attendu
                          - definition [ref=e389]: 55 000 F CFA
                        - generic [ref=e390]:
                          - term [ref=e391]: Déclaré hors fonds
                          - definition [ref=e392]: Pas encore
                        - generic [ref=e393]:
                          - term [ref=e394]: Écart
                          - definition [ref=e395]: Caisse ouverte
                        - generic [ref=e396]:
                          - term [ref=e397]: Co-signature par PIN
                          - definition [ref=e398]: Non
                      - generic [ref=e399]:
                        - paragraph [ref=e400]: Par source
                        - generic [ref=e402]:
                          - term [ref=e403]: Vendu au guichet · 6 billets
                          - definition [ref=e404]: 55 000 F CFA
                      - generic [ref=e405]:
                        - paragraph [ref=e406]: Par catégorie
                        - generic [ref=e407]:
                          - generic [ref=e408]:
                            - term [ref=e409]: Carré presse · 1 billet
                            - definition [ref=e410]: 10 000 F CFA
                          - generic [ref=e411]:
                            - term [ref=e412]: Standard · 9 billets
                            - definition [ref=e413]: 45 000 F CFA
                    - listitem [ref=e414]:
                      - generic [ref=e415]:
                        - paragraph [ref=e416]: Seynabou Ba
                        - paragraph [ref=e417]: Clôturée
                      - generic [ref=e418]:
                        - generic [ref=e419]:
                          - term [ref=e420]: Fonds de caisse (hors recettes)
                          - definition [ref=e421]: 5 000 F CFA
                        - generic [ref=e422]:
                          - term [ref=e423]: Attendu
                          - definition [ref=e424]: 50 000 F CFA
                        - generic [ref=e425]:
                          - term [ref=e426]: Déclaré hors fonds
                          - definition [ref=e427]: 48 000 F CFA
                        - generic [ref=e428]:
                          - term [ref=e429]: Écart
                          - definition [ref=e430]: Il manque 2 000 F CFA
                        - generic [ref=e431]:
                          - term [ref=e432]: Co-signature par PIN
                          - definition [ref=e433]: Non
                      - paragraph [ref=e434]: "Justification : Erreur de rendu de monnaie sur une vente VIP, signalée au régisseur en fin de service."
                      - generic [ref=e435]:
                        - paragraph [ref=e436]: Par source
                        - generic [ref=e438]:
                          - term [ref=e439]: Vendu au guichet · 3 billets
                          - definition [ref=e440]: 50 000 F CFA
                      - generic [ref=e441]:
                        - paragraph [ref=e442]: Par catégorie
                        - generic [ref=e443]:
                          - generic [ref=e444]:
                            - term [ref=e445]: Standard · 1 billet
                            - definition [ref=e446]: 5 000 F CFA
                          - generic [ref=e447]:
                            - term [ref=e448]: VIP · 3 billets
                            - definition [ref=e449]: 45 000 F CFA
                      - paragraph [ref=e450]:
                        - text: Clôturée le
                        - time [ref=e451]: mer. 16 déc. 2026 à 14:44
                    - listitem [ref=e452]:
                      - generic [ref=e453]:
                        - paragraph [ref=e454]: Lamine Cissé
                        - paragraph [ref=e455]: Clôturée
                      - generic [ref=e456]:
                        - generic [ref=e457]:
                          - term [ref=e458]: Fonds de caisse (hors recettes)
                          - definition [ref=e459]: 5 000 F CFA
                        - generic [ref=e460]:
                          - term [ref=e461]: Attendu
                          - definition [ref=e462]: 15 000 F CFA
                        - generic [ref=e463]:
                          - term [ref=e464]: Déclaré hors fonds
                          - definition [ref=e465]: 15 000 F CFA
                        - generic [ref=e466]:
                          - term [ref=e467]: Écart
                          - definition [ref=e468]: Aucun écart
                        - generic [ref=e469]:
                          - term [ref=e470]: Co-signature par PIN
                          - definition [ref=e471]: Non
                      - generic [ref=e472]:
                        - paragraph [ref=e473]: Par source
                        - generic [ref=e475]:
                          - term [ref=e476]: Vendu au guichet · 2 billets
                          - definition [ref=e477]: 15 000 F CFA
                      - generic [ref=e478]:
                        - paragraph [ref=e479]: Par catégorie
                        - generic [ref=e481]:
                          - term [ref=e482]: Standard · 3 billets
                          - definition [ref=e483]: 15 000 F CFA
                      - paragraph [ref=e484]:
                        - text: Clôturée le
                        - time [ref=e485]: mer. 16 déc. 2026 à 14:44
                - region [ref=e486]:
                  - generic [ref=e488]:
                    - heading "Absents" [level=2] [ref=e489]
                    - paragraph [ref=e490]: La liste nominative est disponible après la fin de l’événement ; le nombre est tenu à jour en direct.
                  - paragraph [ref=e491]: 20 billets valides pas encore compostés.
                - region [ref=e492]:
                  - generic [ref=e494]:
                    - heading "Export des participants" [level=2] [ref=e495]
                    - paragraph [ref=e496]: "Fichier CSV : nom, catégorie, origine, statut du billet, heure d’entrée, zone et porte. Aucune donnée de paiement ni numéro de billet."
                  - generic [ref=e497]:
                    - generic [ref=e498] [cursor=pointer]:
                      - checkbox "Inclure le téléphone et l’email des participants Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés." [ref=e499]
                      - generic [ref=e500]:
                        - text: Inclure le téléphone et l’email des participants
                        - generic [ref=e501]: Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés.
                    - generic [ref=e502]:
                      - button "Exporter les participants" [ref=e503] [cursor=pointer]
                      - generic [ref=e509]: CSV compatible tableur (UTF-8)
    - navigation "Navigation rapide":
      - generic [ref=e513]:
        - link "Accueil" [ref=e514] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e521] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e525] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e533] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e537] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e542]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-cloture__mobile__sombre.png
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