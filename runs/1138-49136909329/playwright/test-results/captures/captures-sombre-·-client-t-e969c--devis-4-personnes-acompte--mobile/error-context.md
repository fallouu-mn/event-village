# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-fiche — Fiche d’un établissement validé : pastilles du jour et devis (4 personnes, acompte)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-fiche__mobile__sombre.png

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
          - link "Tous les établissements" [ref=e35] [cursor=pointer]:
            - /url: /tables
          - generic [ref=e40]:
            - article [ref=e41]:
              - region "Photos de La Terrasse du Plateau" [ref=e42]:
                - group "Faire défiler les photos avec les flèches gauche et droite" [ref=e43]:
                  - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=e45]
                - button "Photo précédente" [ref=e48] [cursor=pointer]
                - button "Photo suivante" [ref=e52] [cursor=pointer]
                - generic:
                  - paragraph: Photo 1 sur 2
              - generic [ref=e56]:
                - generic [ref=e57]: Restaurant
                - heading "La Terrasse du Plateau" [level=1] [ref=e59]
                - paragraph [ref=e60]:
                  - generic [ref=e64]: 8, rue Carnot, Dakar-Plateau, Dakar
                - paragraph [ref=e65]:
                  - generic [ref=e66]: Proposé par
                  - link "Baobab Scène" [ref=e67] [cursor=pointer]:
                    - /url: /p/baobab-scene
              - list "L’essentiel" [ref=e68]:
                - listitem [ref=e69]:
                  - generic [ref=e74]:
                    - paragraph [ref=e75]: Acompte 5 000 F CFA par personne
                    - paragraph [ref=e76]: Payé en ligne pour garder la table, frais de service en plus
                - listitem [ref=e77]:
                  - generic [ref=e81]:
                    - paragraph [ref=e82]: Confirmation immédiate
                    - paragraph [ref=e83]: Votre table est confirmée tout de suite
                - listitem [ref=e84]:
                  - generic [ref=e91]:
                    - paragraph [ref=e92]: De 1 à 8 personnes
                    - paragraph [ref=e93]: Selon les tables de l’établissement
                - listitem [ref=e94]:
                  - generic [ref=e99]:
                    - paragraph [ref=e100]: Table pour 2 h
                    - paragraph [ref=e101]: Durée prévue pour votre repas ou votre soirée
              - link "Choisir mon heure et réserver" [ref=e102] [cursor=pointer]:
                - /url: "#reserver"
              - region [ref=e104]:
                - heading "À propos" [level=2] [ref=e105]
                - paragraph [ref=e106]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=e107]:
                - heading "Horaires" [level=2] [ref=e108]
                - list [ref=e109]:
                  - listitem [ref=e110]:
                    - generic [ref=e111]: Lundi
                    - generic [ref=e112]:
                      - generic [ref=e113]: 12 h à 15 h
                      - generic [ref=e114]: 19 h à 23 h 30
                  - listitem [ref=e115]:
                    - generic [ref=e116]: Mardi
                    - generic [ref=e117]:
                      - generic [ref=e118]: 12 h à 15 h
                      - generic [ref=e119]: 19 h à 23 h 30
                  - listitem [ref=e120]:
                    - generic [ref=e121]: Mercredi
                    - generic [ref=e122]:
                      - generic [ref=e123]: 12 h à 15 h
                      - generic [ref=e124]: 19 h à 23 h 30
                  - listitem [ref=e125]:
                    - generic [ref=e126]: Jeudi
                    - generic [ref=e127]:
                      - generic [ref=e128]: 12 h à 15 h
                      - generic [ref=e129]: 19 h à 23 h 30
                  - listitem [ref=e130]:
                    - generic [ref=e131]: Vendredi
                    - generic [ref=e132]:
                      - generic [ref=e133]: 12 h à 15 h
                      - generic [ref=e134]: 19 h à 23 h 30
                  - listitem [ref=e135]:
                    - generic [ref=e136]: Samedi
                    - generic [ref=e137]:
                      - generic [ref=e138]: 12 h à 15 h
                      - generic [ref=e139]: 19 h à 23 h 30
                  - listitem [ref=e140]:
                    - generic [ref=e141]: Dimanche · aujourd’hui
                    - generic [ref=e142]:
                      - generic [ref=e143]: 12 h à 15 h
                      - generic [ref=e144]: 19 h à 23 h 30
                - generic [ref=e145]:
                  - heading "Fermetures exceptionnelles à venir" [level=3] [ref=e146]
                  - list [ref=e151]:
                    - listitem [ref=e152]: Mercredi 23 décembre, toute la journée
              - region [ref=e153]:
                - heading "Adresse" [level=2] [ref=e154]
                - paragraph [ref=e155]: 8, rue Carnot, Dakar-Plateau, Dakar
                - generic [ref=e156]:
                  - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=e163]:
                    - generic [ref=e164]: La Terrasse du Plateau
                  - button "Afficher la carte" [ref=e168] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e173] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
              - region [ref=e183]:
                - heading "Bon à savoir" [level=2] [ref=e184]
                - list [ref=e185]:
                  - listitem [ref=e186]:
                    - generic [ref=e191]:
                      - heading "Annulation" [level=3] [ref=e192]
                      - paragraph [ref=e193]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                  - listitem [ref=e194]:
                    - generic [ref=e199]:
                      - heading "Retard" [level=3] [ref=e200]
                      - paragraph [ref=e201]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                  - listitem [ref=e202]:
                    - generic [ref=e207]:
                      - heading "Paiement de l’acompte" [level=3] [ref=e208]
                      - paragraph [ref=e209]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
              - paragraph [ref=e210]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e211] [cursor=pointer]:
                  - /url: /signaler?type=VENUE&id=e99c9a62-a046-4d73-ba8a-669bebd6af19
            - complementary [ref=e212]:
              - generic [ref=e213]:
                - generic [ref=e214]:
                  - heading "Réserver une table" [level=2] [ref=e215]
                  - list [ref=e216]:
                    - listitem [ref=e217]: Acompte 5 000 F CFA par personne
                    - listitem [ref=e221]: Confirmation immédiate
                - region [ref=e224]:
                  - heading "Combien de personnes ?" [level=3] [ref=e226]:
                    - generic [aria-hidden] [ref=e227]: "1"
                    - text: Combien de personnes ?
                  - generic [ref=e228]:
                    - generic [ref=e229]: Personnes
                    - generic [ref=e230]:
                      - button "Une personne de moins" [ref=e231] [cursor=pointer]
                      - generic [ref=e234]:
                        - textbox "Personnes" [ref=e235]: "4"
                        - generic [aria-hidden] [ref=e236]: personnes
                      - button "Une personne de plus" [ref=e237] [cursor=pointer]
                    - paragraph [ref=e240]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
                - region [ref=e241]:
                  - heading "Quel jour ?" [level=3] [ref=e243]:
                    - generic [aria-hidden] [ref=e244]: "2"
                    - text: Quel jour ?
                  - group "Jour" [ref=e245]:
                    - generic [ref=e247]:
                      - button "Auj. 13 déc , aujourd’hui, dimanche 13 décembre" [ref=e248] [cursor=pointer]:
                        - generic [ref=e249]: Auj.
                        - generic [ref=e250]: "13"
                        - generic [ref=e251]: déc
                        - generic [ref=e252]: ", aujourd’hui, dimanche 13 décembre"
                      - button "Dem. 14 déc , demain, lundi 14 décembre" [ref=e253] [cursor=pointer]:
                        - generic [ref=e254]: Dem.
                        - generic [ref=e255]: "14"
                        - generic [ref=e256]: déc
                        - generic [ref=e257]: ", demain, lundi 14 décembre"
                      - button "mar 15 déc , mardi 15 décembre" [ref=e258] [cursor=pointer]:
                        - generic [ref=e259]: mar
                        - generic [ref=e260]: "15"
                        - generic [ref=e261]: déc
                        - generic [ref=e262]: ", mardi 15 décembre"
                      - button "mer 16 déc , mercredi 16 décembre" [pressed] [ref=e263] [cursor=pointer]:
                        - generic [ref=e264]: mer
                        - generic [ref=e265]: "16"
                        - generic [ref=e266]: déc
                        - generic [ref=e267]: ", mercredi 16 décembre"
                      - button "jeu 17 déc , jeudi 17 décembre" [ref=e268] [cursor=pointer]:
                        - generic [ref=e269]: jeu
                        - generic [ref=e270]: "17"
                        - generic [ref=e271]: déc
                        - generic [ref=e272]: ", jeudi 17 décembre"
                      - button "ven 18 déc , vendredi 18 décembre" [ref=e273] [cursor=pointer]:
                        - generic [ref=e274]: ven
                        - generic [ref=e275]: "18"
                        - generic [ref=e276]: déc
                        - generic [ref=e277]: ", vendredi 18 décembre"
                      - button "sam 19 déc , samedi 19 décembre" [ref=e278] [cursor=pointer]:
                        - generic [ref=e279]: sam
                        - generic [ref=e280]: "19"
                        - generic [ref=e281]: déc
                        - generic [ref=e282]: ", samedi 19 décembre"
                      - button "dim 20 déc , dimanche 20 décembre" [ref=e283] [cursor=pointer]:
                        - generic [ref=e284]: dim
                        - generic [ref=e285]: "20"
                        - generic [ref=e286]: déc
                        - generic [ref=e287]: ", dimanche 20 décembre"
                      - button "lun 21 déc , lundi 21 décembre" [ref=e288] [cursor=pointer]:
                        - generic [ref=e289]: lun
                        - generic [ref=e290]: "21"
                        - generic [ref=e291]: déc
                        - generic [ref=e292]: ", lundi 21 décembre"
                      - button "mar 22 déc , mardi 22 décembre" [ref=e293] [cursor=pointer]:
                        - generic [ref=e294]: mar
                        - generic [ref=e295]: "22"
                        - generic [ref=e296]: déc
                        - generic [ref=e297]: ", mardi 22 décembre"
                      - button "mer 23 déc , mercredi 23 décembre" [ref=e298] [cursor=pointer]:
                        - generic [ref=e299]: mer
                        - generic [ref=e300]: "23"
                        - generic [ref=e301]: déc
                        - generic [ref=e302]: ", mercredi 23 décembre"
                      - button "jeu 24 déc , jeudi 24 décembre" [ref=e303] [cursor=pointer]:
                        - generic [ref=e304]: jeu
                        - generic [ref=e305]: "24"
                        - generic [ref=e306]: déc
                        - generic [ref=e307]: ", jeudi 24 décembre"
                      - button "ven 25 déc , vendredi 25 décembre" [ref=e308] [cursor=pointer]:
                        - generic [ref=e309]: ven
                        - generic [ref=e310]: "25"
                        - generic [ref=e311]: déc
                        - generic [ref=e312]: ", vendredi 25 décembre"
                      - button "sam 26 déc , samedi 26 décembre" [ref=e313] [cursor=pointer]:
                        - generic [ref=e314]: sam
                        - generic [ref=e315]: "26"
                        - generic [ref=e316]: déc
                        - generic [ref=e317]: ", samedi 26 décembre"
                    - generic [ref=e318]:
                      - generic [ref=e319]: Autre jour
                      - textbox "Autre jour" [ref=e321]
                      - paragraph [ref=e322]: Jusqu’à 90 jours à l’avance.
                - region [ref=e323]:
                  - generic [ref=e324]:
                    - heading "À quelle heure ?" [level=3] [ref=e325]:
                      - generic [aria-hidden] [ref=e326]: "3"
                      - text: À quelle heure ?
                    - paragraph [ref=e327]: Table pour 2 h
                  - group "Zone (facultatif)" [ref=e328]:
                    - button "Toutes les zones" [pressed] [ref=e329] [cursor=pointer]:
                      - generic [aria-hidden] [ref=e330]: ✓
                      - text: Toutes les zones
                    - button "Salle climatisée" [ref=e331] [cursor=pointer]
                    - button "Terrasse" [ref=e336] [cursor=pointer]
                  - status [ref=e341]
                  - generic [ref=e342]:
                    - generic [ref=e343]:
                      - heading "Midi" [level=4] [ref=e344]
                      - list [ref=e345]:
                        - listitem [ref=e346]:
                          - button "12 h" [ref=e347] [cursor=pointer]
                        - listitem [ref=e349]:
                          - button "12 h 30" [ref=e350] [cursor=pointer]
                        - listitem [ref=e352]:
                          - button "13 h" [ref=e353] [cursor=pointer]
                    - generic [ref=e355]:
                      - heading "Soir" [level=4] [ref=e356]
                      - list [ref=e357]:
                        - listitem [ref=e358]:
                          - button "19 h" [ref=e359] [cursor=pointer]
                        - listitem [ref=e361]:
                          - button "19 h 30" [ref=e362] [cursor=pointer]
                        - listitem [ref=e364]:
                          - button "20 h" [ref=e365] [cursor=pointer]
                        - listitem [ref=e367]:
                          - button "20 h 30" [ref=e368] [cursor=pointer]
                        - listitem [ref=e370]:
                          - button "21 h" [ref=e371] [cursor=pointer]
                        - listitem [ref=e373]:
                          - button "21 h 30" [ref=e374] [cursor=pointer]
                - region [ref=e376]:
                  - heading "Une demande particulière ?" [level=3] [ref=e378]:
                    - generic [aria-hidden] [ref=e379]: "4"
                    - text: Une demande particulière ?
                  - generic [ref=e380]:
                    - generic [ref=e381]:
                      - generic [ref=e382]: Demande particulière (facultatif)
                      - generic [ref=e383]: 0 / 500
                    - textbox "Demande particulière (facultatif)" [ref=e384]:
                      - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                    - paragraph [ref=e385]: Transmise à l’établissement avec votre réservation.
                - generic [ref=e386]:
                  - paragraph [ref=e387]:
                    - generic [ref=e392]: Mercredi 16 décembre · 4 personnes · choisissez une heure
                  - generic [ref=e393]:
                    - status [ref=e394]: "Total à payer : 21 000 F CFA."
                    - generic [ref=e395]:
                      - generic [ref=e396]:
                        - term [ref=e397]: Acompte (4 personnes)
                        - definition [ref=e398]: 20 000 F CFA
                      - generic [ref=e399]:
                        - term [ref=e400]: Frais de service
                        - definition [ref=e401]: 1 000 F CFA
                      - generic [ref=e402]:
                        - term [ref=e403]: Total à payer
                        - definition [ref=e404]: 21 000 F CFA
                - generic [ref=e405]:
                  - button "Réserver et payer l’acompte" [disabled] [ref=e406]
                  - paragraph [ref=e408]: Choisissez une heure pour réserver.
                  - paragraph [ref=e409]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
    - navigation "Navigation rapide":
      - generic [ref=e410]:
        - link "Accueil" [ref=e412] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e418] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e424] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e429] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e434]: "13"
          - generic [ref=e435]:
            - text: Notifications
            - generic [ref=e436]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e437] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e444]:
    - heading "Pied de page" [level=2] [ref=e445]
    - generic [ref=e446]:
      - generic [ref=e447]:
        - paragraph [ref=e448]: Event Village
        - paragraph [ref=e449]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e450]:
        - paragraph [ref=e451]: Sortir
        - list [ref=e452]:
          - listitem [ref=e453]:
            - link "Explorer les événements" [ref=e454] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e455]:
            - link "Aujourd’hui" [ref=e456] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e457]:
            - link "Ce week-end" [ref=e458] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e459]:
            - link "Événements gratuits" [ref=e460] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e461]:
        - paragraph [ref=e462]: Services
        - list [ref=e463]:
          - listitem [ref=e464]:
            - link "Billetterie" [ref=e465] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e466]:
            - link "Salles de fête" [ref=e467] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e468]:
            - link "Restaurants et tables" [ref=e469] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e470]:
        - paragraph [ref=e471]: Mon compte
        - list [ref=e472]:
          - listitem [ref=e473]:
            - link "Mes billets" [ref=e474] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e475]:
            - link "Mes commandes" [ref=e476] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e477]:
            - link "Notifications" [ref=e478] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e479]:
            - link "Mon profil" [ref=e480] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e481]:
        - paragraph [ref=e482]: Professionnels
        - list [ref=e483]:
          - listitem [ref=e484]:
            - link "Vendre mes billets" [ref=e485] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e486]:
            - link "Proposer ma salle ou mon restaurant" [ref=e487] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e488]:
        - paragraph [ref=e489]: Event Village
        - list [ref=e490]:
          - listitem [ref=e491]:
            - link "Aide et contact" [ref=e492] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e493]:
            - link "Conditions générales" [ref=e494] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e495]:
            - link "Confidentialité" [ref=e496] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e497]:
            - link "Mentions légales" [ref=e498] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e499]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e500]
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
      |                                                                   ^ Error: contrôles bloquants de tables-fiche__mobile__sombre.png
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