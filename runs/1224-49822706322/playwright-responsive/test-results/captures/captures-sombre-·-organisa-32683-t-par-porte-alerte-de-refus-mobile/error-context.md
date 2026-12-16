# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-entrees-zones — Pilotage — Entrées par zone et par porte, alerte de refus
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-entrees-zones__mobile__sombre.png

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
                  - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=e54]': Validé
                  - status [ref=e57]: Mis à jour à 15:14
                - heading "Grande soirée du Monument de la Renaissance" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e61]:
                    - generic [ref=e62]: sam. 19 déc. 2026 à 20:00
                    - generic [ref=e65]: Esplanade du Monument de la Renaissance, Dakar
              - generic [ref=e70]:
                - button "Publier" [ref=e71] [cursor=pointer]
                - link "Modifier" [ref=e77] [cursor=pointer]:
                  - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit
                - button "Annuler l’événement" [ref=e83] [cursor=pointer]
          - generic [ref=e89]:
            - tablist "Rubriques du pilotage" [ref=e92]:
              - tab "Aperçu" [ref=e93] [cursor=pointer]
              - tab "Infos" [ref=e95] [cursor=pointer]
              - tab "Ventes" [ref=e97] [cursor=pointer]
              - tab "Invitations" [ref=e99] [cursor=pointer]
              - tab "Entrées" [selected] [ref=e101] [cursor=pointer]
              - tab "Équipe" [ref=e103] [cursor=pointer]
              - tab "Caisse" [ref=e105] [cursor=pointer]
              - tab "Clôture" [ref=e107] [cursor=pointer]
            - tabpanel "Entrées" [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]:
                  - generic [ref=e112]:
                    - paragraph [ref=e114]: Entrées validées
                    - paragraph [ref=e119]: "112"
                    - paragraph [ref=e120]: Scans acceptés, guichet compris
                  - generic [ref=e121]:
                    - paragraph [ref=e123]: Au guichet
                    - paragraph [ref=e130]: "4"
                    - paragraph [ref=e131]: Billets vendus et validés sur place
                  - generic [ref=e132]:
                    - paragraph [ref=e134]: Refus
                    - paragraph [ref=e139]: "17"
                    - paragraph [ref=e140]: Tentatives refusées au contrôle
                  - generic [ref=e141]:
                    - paragraph [ref=e143]: Liste des invités
                    - paragraph [ref=e148]: "1"
                    - paragraph [ref=e149]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=e150]:
                    - paragraph [ref=e152]: Débit
                    - paragraph [ref=e157]: 2,2 par minute
                    - paragraph [ref=e158]: Moyenne des 5 dernières minutes
                  - generic [ref=e159]:
                    - paragraph [ref=e161]: Contrôleurs actifs
                    - paragraph [ref=e168]: 3 sur 4
                    - paragraph [ref=e169]: Un scan dans les 10 dernières minutes
                - paragraph [ref=e170]:
                  - text: Mis à jour à
                  - time [ref=e171]: 15:14
                - alert [ref=e172]:
                  - generic [ref=e177]:
                    - paragraph [ref=e178]: Beaucoup de refus à Porte Sud
                    - generic [ref=e179]: "12 refus dans les 5 dernières minutes. Vérifiez avec le contrôleur : faux billets, mauvaise porte ou billets déjà utilisés."
                - region [ref=e180]:
                  - generic [ref=e182]:
                    - heading "Par contrôleur" [level=2] [ref=e183]
                    - paragraph [ref=e184]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - list "Entrées par contrôleur" [ref=e186]:
                    - listitem [ref=e187]:
                      - generic [ref=e188]: Moussa Ndiaye
                      - generic [ref=e189]:
                        - term [ref=e190]: Porte
                        - definition [ref=e191]: Porte Nord
                        - term [ref=e192]: Entrées
                        - definition [ref=e193]: "64"
                        - term [ref=e194]: Refus
                        - definition [ref=e195]: "2"
                        - term [ref=e196]: Incidents
                        - definition [ref=e197]: "0"
                        - term [ref=e198]: Dernière activité
                        - definition [ref=e199]:
                          - time [ref=e200]: sam. 7 nov. 2026 à 20:58
                    - listitem [ref=e201]:
                      - generic [ref=e202]: Aminata Sow
                      - generic [ref=e203]:
                        - term [ref=e204]: Porte
                        - definition [ref=e205]: Porte Sud
                        - term [ref=e206]: Entrées
                        - definition [ref=e207]: "48"
                        - term [ref=e208]: Refus
                        - definition [ref=e209]: "12"
                        - term [ref=e210]: Incidents
                        - definition [ref=e211]: "0"
                        - term [ref=e212]: Dernière activité
                        - definition [ref=e213]:
                          - time [ref=e214]: sam. 7 nov. 2026 à 20:59
                    - listitem [ref=e215]:
                      - generic [ref=e216]: Khady Diouf
                      - generic [ref=e217]:
                        - term [ref=e218]: Porte
                        - definition [ref=e219]: Accès carré
                        - term [ref=e220]: Entrées
                        - definition [ref=e221]: "0"
                        - term [ref=e222]: Refus
                        - definition [ref=e223]: "3"
                        - term [ref=e224]: Incidents
                        - definition [ref=e225]: "0"
                        - term [ref=e226]: Dernière activité
                        - definition [ref=e227]:
                          - time [ref=e228]: sam. 7 nov. 2026 à 20:57
                    - listitem [ref=e229]:
                      - generic [ref=e230]: Cheikh Fall
                      - generic [ref=e231]:
                        - term [ref=e232]: Porte
                        - definition [ref=e233]: Porte Sud
                        - term [ref=e234]: Entrées
                        - definition [ref=e235]: "0"
                        - term [ref=e236]: Refus
                        - definition [ref=e237]: "0"
                        - term [ref=e238]: Incidents
                        - definition [ref=e239]: "0"
                        - term [ref=e240]: Dernière activité
                        - definition [ref=e241]: Aucune
                - generic [ref=e242]:
                  - region [ref=e243]:
                    - generic [ref=e245]:
                      - heading "Par zone" [level=2] [ref=e246]
                      - paragraph [ref=e247]: "Entrés sur attendus. Les attendus sont les billets des catégories admises dans la zone : une catégorie admise dans deux zones compte dans les deux."
                    - list "Entrées par zone" [ref=e248]:
                      - listitem [ref=e249]:
                        - generic [ref=e250]:
                          - generic [ref=e251]: Entrée générale
                          - generic [ref=e252]: 112 entrés sur 180
                        - paragraph [ref=e255]: 14 refus
                      - listitem [ref=e256]:
                        - generic [ref=e257]:
                          - generic [ref=e258]: Carré VIP (contrôle de zone)
                          - generic [ref=e259]: 21 contrôlés sur 30 entrés
                        - paragraph [ref=e262]: 3 refus
                  - region [ref=e263]:
                    - heading "Par porte" [level=2] [ref=e266]
                    - list "Entrées par porte" [ref=e268]:
                      - listitem [ref=e269]:
                        - generic [ref=e270]: Porte Nord
                        - generic [ref=e271]:
                          - term [ref=e272]: Zone
                          - definition [ref=e273]: Entrée générale
                          - term [ref=e274]: Entrées
                          - definition [ref=e275]: "64"
                          - term [ref=e276]: Refus
                          - definition [ref=e277]: "2"
                          - term [ref=e278]: Débit
                          - definition [ref=e279]: 1,4 par minute
                          - term [ref=e280]: Contrôleurs
                          - definition [ref=e281]: 1 actif sur 1
                      - listitem [ref=e282]:
                        - generic [ref=e283]: Porte Sud
                        - generic [ref=e284]:
                          - term [ref=e285]: Zone
                          - definition [ref=e286]: Entrée générale
                          - term [ref=e287]: Entrées
                          - definition [ref=e288]: "48"
                          - term [ref=e289]: Refus
                          - definition [ref=e290]: "12"
                          - term [ref=e291]: Débit
                          - definition [ref=e292]: 0,8 par minute
                          - term [ref=e293]: Contrôleurs
                          - definition [ref=e294]: 1 actif sur 2
                      - listitem [ref=e295]:
                        - generic [ref=e296]: Accès carré
                        - generic [ref=e297]:
                          - term [ref=e298]: Zone
                          - definition [ref=e299]: Carré VIP
                          - term [ref=e300]: Entrées
                          - definition [ref=e301]: "0"
                          - term [ref=e302]: Refus
                          - definition [ref=e303]: "3"
                          - term [ref=e304]: Débit
                          - definition [ref=e305]: 0,0 par minute
                          - term [ref=e306]: Contrôleurs
                          - definition [ref=e307]: 1 actif sur 1
                  - generic [ref=e308]:
                    - region [ref=e309]:
                      - heading "Par catégorie" [level=2] [ref=e312]
                      - list "Entrées par catégorie" [ref=e313]:
                        - listitem [ref=e314]:
                          - generic [ref=e315]:
                            - generic [ref=e316]: SIMPLE
                            - generic [ref=e317]: 70 entrés sur 120
                        - listitem [ref=e320]:
                          - generic [ref=e321]:
                            - generic [ref=e322]: VIP
                            - generic [ref=e323]: 30 entrés sur 45
                        - listitem [ref=e326]:
                          - generic [ref=e327]:
                            - generic [ref=e328]: VVIP
                            - generic [ref=e329]: 12 entrés sur 15
                    - region [ref=e332]:
                      - heading "Par origine" [level=2] [ref=e335]
                      - list "Entrées par origine" [ref=e336]:
                        - listitem [ref=e337]:
                          - generic [ref=e338]:
                            - generic [ref=e339]: En ligne
                            - generic [ref=e340]: 98 entrés sur 160
                        - listitem [ref=e343]:
                          - generic [ref=e344]:
                            - generic [ref=e345]: Guichet
                            - generic [ref=e346]: 4 entrés sur 6
                        - listitem [ref=e349]:
                          - generic [ref=e350]:
                            - generic [ref=e351]: Gratuit
                            - generic [ref=e352]: 0 entré sur 4
                        - listitem [ref=e354]:
                          - generic [ref=e355]:
                            - generic [ref=e356]: Invitation
                            - generic [ref=e357]: 10 entrés sur 10
                    - region [ref=e360]:
                      - generic [ref=e362]:
                        - heading "Flux par quart d’heure" [level=2] [ref=e363]
                        - paragraph [ref=e364]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=e365]:
                        - listitem [ref=e366]:
                          - generic [ref=e367]:
                            - time [ref=e369]: sam. 7 nov. 2026 à 20:00
                            - generic [ref=e370]: 30 entrées3 refus
                        - listitem [ref=e373]:
                          - generic [ref=e374]:
                            - time [ref=e376]: sam. 7 nov. 2026 à 20:15
                            - generic [ref=e377]: 38 entrées5 refus
                        - listitem [ref=e380]:
                          - generic [ref=e381]:
                            - time [ref=e383]: sam. 7 nov. 2026 à 20:30
                            - generic [ref=e384]: 26 entrées6 refus
                        - listitem [ref=e387]:
                          - generic [ref=e388]:
                            - time [ref=e390]: sam. 7 nov. 2026 à 20:45
                            - generic [ref=e391]: 18 entrées3 refus
                    - region [ref=e394]:
                      - heading "Refus par motif" [level=2] [ref=e397]
                      - list "Refus par motif" [ref=e398]:
                        - listitem [ref=e399]:
                          - generic [ref=e400]:
                            - generic [ref=e401]: Billet invalide
                            - generic [ref=e402]: 8 refus
                        - listitem [ref=e405]:
                          - generic [ref=e406]:
                            - generic [ref=e407]: Billet déjà utilisé
                            - generic [ref=e408]: 4 refus
                        - listitem [ref=e411]:
                          - generic [ref=e412]:
                            - generic [ref=e413]: Mauvaise zone
                            - generic [ref=e414]: 3 refus
                        - listitem [ref=e417]:
                          - generic [ref=e418]:
                            - generic [ref=e419]: Pas encore entré
                            - generic [ref=e420]: 2 refus
                  - region [ref=e423]:
                    - generic [ref=e425]:
                      - heading "Validations par la liste des invités" [level=2] [ref=e426]
                      - paragraph [ref=e427]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - list "Entrées validées par la liste des invités" [ref=e429]:
                      - listitem [ref=e430]:
                        - time [ref=e432]: 20:12
                        - generic [ref=e433]:
                          - term [ref=e434]: Invité
                          - definition [ref=e435]: Awa Diop
                          - term [ref=e436]: Catégorie
                          - definition [ref=e437]: VIP
                          - term [ref=e438]: Porte
                          - definition [ref=e439]: Porte Nord
                          - term [ref=e440]: Contrôleur
                          - definition [ref=e441]: Moussa Ndiaye
                - region [ref=e442]:
                  - generic [ref=e444]:
                    - heading "Débit par minute" [level=2] [ref=e445]
                    - paragraph [ref=e446]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - list "Entrées par minute" [ref=e447]:
                    - listitem [ref=e448]:
                      - generic [ref=e449]:
                        - time [ref=e451]: 20:30
                        - generic [ref=e452]: 0 entrée
                    - listitem [ref=e454]:
                      - generic [ref=e455]:
                        - time [ref=e457]: 20:31
                        - generic [ref=e458]: 3 entrées
                    - listitem [ref=e461]:
                      - generic [ref=e462]:
                        - time [ref=e464]: 20:32
                        - generic [ref=e465]: 1 entrée
                    - listitem [ref=e468]:
                      - generic [ref=e469]:
                        - time [ref=e471]: 20:33
                        - generic [ref=e472]: 4 entrées
                    - listitem [ref=e475]:
                      - generic [ref=e476]:
                        - time [ref=e478]: 20:34
                        - generic [ref=e479]: 2 entrées
                    - listitem [ref=e482]:
                      - generic [ref=e483]:
                        - time [ref=e485]: 20:35
                        - generic [ref=e486]: 0 entrée
                    - listitem [ref=e488]:
                      - generic [ref=e489]:
                        - time [ref=e491]: 20:36
                        - generic [ref=e492]: 3 entrées
                    - listitem [ref=e495]:
                      - generic [ref=e496]:
                        - time [ref=e498]: 20:37
                        - generic [ref=e499]: 1 entrée
                    - listitem [ref=e502]:
                      - generic [ref=e503]:
                        - time [ref=e505]: 20:38
                        - generic [ref=e506]: 4 entrées
                    - listitem [ref=e509]:
                      - generic [ref=e510]:
                        - time [ref=e512]: 20:39
                        - generic [ref=e513]: 2 entrées
                    - listitem [ref=e516]:
                      - generic [ref=e517]:
                        - time [ref=e519]: 20:40
                        - generic [ref=e520]: 0 entrée
                    - listitem [ref=e522]:
                      - generic [ref=e523]:
                        - time [ref=e525]: 20:41
                        - generic [ref=e526]: 3 entrées
                    - listitem [ref=e529]:
                      - generic [ref=e530]:
                        - time [ref=e532]: 20:42
                        - generic [ref=e533]: 1 entrée
                    - listitem [ref=e536]:
                      - generic [ref=e537]:
                        - time [ref=e539]: 20:43
                        - generic [ref=e540]: 4 entrées
                    - listitem [ref=e543]:
                      - generic [ref=e544]:
                        - time [ref=e546]: 20:44
                        - generic [ref=e547]: 2 entrées
                    - listitem [ref=e550]:
                      - generic [ref=e551]:
                        - time [ref=e553]: 20:45
                        - generic [ref=e554]: 0 entrée
                    - listitem [ref=e556]:
                      - generic [ref=e557]:
                        - time [ref=e559]: 20:46
                        - generic [ref=e560]: 3 entrées
                    - listitem [ref=e563]:
                      - generic [ref=e564]:
                        - time [ref=e566]: 20:47
                        - generic [ref=e567]: 1 entrée
                    - listitem [ref=e570]:
                      - generic [ref=e571]:
                        - time [ref=e573]: 20:48
                        - generic [ref=e574]: 4 entrées
                    - listitem [ref=e577]:
                      - generic [ref=e578]:
                        - time [ref=e580]: 20:49
                        - generic [ref=e581]: 2 entrées
                    - listitem [ref=e584]:
                      - generic [ref=e585]:
                        - time [ref=e587]: 20:50
                        - generic [ref=e588]: 0 entrée
                    - listitem [ref=e590]:
                      - generic [ref=e591]:
                        - time [ref=e593]: 20:51
                        - generic [ref=e594]: 3 entrées
                    - listitem [ref=e597]:
                      - generic [ref=e598]:
                        - time [ref=e600]: 20:52
                        - generic [ref=e601]: 1 entrée
                    - listitem [ref=e604]:
                      - generic [ref=e605]:
                        - time [ref=e607]: 20:53
                        - generic [ref=e608]: 4 entrées
                    - listitem [ref=e611]:
                      - generic [ref=e612]:
                        - time [ref=e614]: 20:54
                        - generic [ref=e615]: 2 entrées
                    - listitem [ref=e618]:
                      - generic [ref=e619]:
                        - time [ref=e621]: 20:55
                        - generic [ref=e622]: 2 entrées
                    - listitem [ref=e625]:
                      - generic [ref=e626]:
                        - time [ref=e628]: 20:56
                        - generic [ref=e629]: 3 entrées
                    - listitem [ref=e632]:
                      - generic [ref=e633]:
                        - time [ref=e635]: 20:57
                        - generic [ref=e636]: 2 entrées
                    - listitem [ref=e639]:
                      - generic [ref=e640]:
                        - time [ref=e642]: 20:58
                        - generic [ref=e643]: 2 entrées
                    - listitem [ref=e646]:
                      - generic [ref=e647]:
                        - time [ref=e649]: 20:59
                        - generic [ref=e650]: 2 entrées
                - region [ref=e653]:
                  - generic [ref=e655]:
                    - heading "Incidents techniques" [level=2] [ref=e656]
                    - paragraph [ref=e657]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - paragraph [ref=e658]: Aucun incident technique.
    - navigation "Navigation rapide":
      - generic [ref=e659]:
        - link "Accueil" [ref=e660] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e667] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e671] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e679] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e683] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e688]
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-entrees-zones__mobile__sombre.png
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