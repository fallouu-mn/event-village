# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-fiche-plan — Fiche d’un établissement : plan de salle au créneau choisi (table de la démonstration prise)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-fiche-plan__mobile__sombre.png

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
            - region "Photos de La Terrasse du Plateau" [ref=e52]:
              - generic [ref=e53]:
                - generic [ref=e54]:
                  - button "Agrandir la photo 1 sur 2" [ref=e55]:
                    - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=e56]
                  - button "Agrandir la photo 2 sur 2" [ref=e57]
                - button "Photo précédente" [ref=e59] [cursor=pointer]
                - button "Photo suivante" [ref=e64] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=e71] [cursor=pointer]
                - generic [ref=e77]: Photo 1 sur 2
            - generic [ref=e78]:
              - generic [ref=e79]: Restaurant
              - heading "La Terrasse du Plateau" [level=1] [ref=e81]
              - paragraph [ref=e82]:
                - generic [ref=e86]: 8, rue Carnot, Dakar-Plateau, Dakar
              - paragraph [ref=e87]:
                - generic [ref=e88]: Proposé par
                - link "Baobab Scène" [ref=e89] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e90]:
              - listitem [ref=e91]:
                - generic [ref=e96]:
                  - paragraph [ref=e97]: Acompte 5 000 F CFA par personne
                  - paragraph [ref=e98]: Payé en ligne pour garder la table, frais de service en plus
              - listitem [ref=e99]:
                - generic [ref=e103]:
                  - paragraph [ref=e104]: Confirmation immédiate
                  - paragraph [ref=e105]: Votre table est confirmée tout de suite
              - listitem [ref=e106]:
                - generic [ref=e113]:
                  - paragraph [ref=e114]: De 1 à 8 personnes
                  - paragraph [ref=e115]: Selon les tables de l’établissement
              - listitem [ref=e116]:
                - generic [ref=e121]:
                  - paragraph [ref=e122]: Table pour 2 h
                  - paragraph [ref=e123]: Durée prévue pour votre repas ou votre soirée
            - link "Choisir mon heure et réserver" [ref=e124] [cursor=pointer]:
              - /url: "#reserver"
            - region [ref=e126]:
              - heading "À propos" [level=2] [ref=e127]
              - paragraph [ref=e128]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
            - region [ref=e129]:
              - heading "Horaires" [level=2] [ref=e130]
              - list [ref=e131]:
                - listitem [ref=e132]:
                  - generic [ref=e133]: Lundi
                  - generic [ref=e134]:
                    - generic [ref=e135]: 12 h à 15 h
                    - generic [ref=e136]: 19 h à 23 h 30
                - listitem [ref=e137]:
                  - generic [ref=e138]: Mardi
                  - generic [ref=e139]:
                    - generic [ref=e140]: 12 h à 15 h
                    - generic [ref=e141]: 19 h à 23 h 30
                - listitem [ref=e142]:
                  - generic [ref=e143]: Mercredi · aujourd’hui
                  - generic [ref=e144]:
                    - generic [ref=e145]: 12 h à 15 h
                    - generic [ref=e146]: 19 h à 23 h 30
                - listitem [ref=e147]:
                  - generic [ref=e148]: Jeudi
                  - generic [ref=e149]:
                    - generic [ref=e150]: 12 h à 15 h
                    - generic [ref=e151]: 19 h à 23 h 30
                - listitem [ref=e152]:
                  - generic [ref=e153]: Vendredi
                  - generic [ref=e154]:
                    - generic [ref=e155]: 12 h à 15 h
                    - generic [ref=e156]: 19 h à 23 h 30
                - listitem [ref=e157]:
                  - generic [ref=e158]: Samedi
                  - generic [ref=e159]:
                    - generic [ref=e160]: 12 h à 15 h
                    - generic [ref=e161]: 19 h à 23 h 30
                - listitem [ref=e162]:
                  - generic [ref=e163]: Dimanche
                  - generic [ref=e164]:
                    - generic [ref=e165]: 12 h à 15 h
                    - generic [ref=e166]: 19 h à 23 h 30
              - generic [ref=e167]:
                - heading "Fermetures exceptionnelles à venir" [level=3] [ref=e168]
                - list [ref=e173]:
                  - listitem [ref=e174]: Samedi 26 décembre, toute la journée
            - region [ref=e175]:
              - heading "Adresse" [level=2] [ref=e176]
              - paragraph [ref=e177]: 8, rue Carnot, Dakar-Plateau, Dakar
              - generic [ref=e178]:
                - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=e185]:
                  - generic [ref=e186]: La Terrasse du Plateau
                - button "Afficher la carte" [ref=e190] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e195] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
            - region [ref=e205]:
              - heading "Bon à savoir" [level=2] [ref=e206]
              - list [ref=e207]:
                - listitem [ref=e208]:
                  - generic [ref=e213]:
                    - heading "Annulation" [level=3] [ref=e214]
                    - paragraph [ref=e215]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                - listitem [ref=e216]:
                  - generic [ref=e221]:
                    - heading "Retard" [level=3] [ref=e222]
                    - paragraph [ref=e223]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=e224]:
                  - generic [ref=e229]:
                    - heading "Paiement de l’acompte" [level=3] [ref=e230]
                    - paragraph [ref=e231]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
            - paragraph [ref=e232]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e233] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=fe80228e-1866-40fa-b50e-d1367c9f90d2
          - complementary [ref=e234]:
            - generic [ref=e235]:
              - generic [ref=e236]:
                - heading "Réserver une table" [level=2] [ref=e237]
                - list [ref=e238]:
                  - listitem [ref=e239]: Acompte 5 000 F CFA par personne
                  - listitem [ref=e243]: Confirmation immédiate
              - region [ref=e246]:
                - heading "Combien de personnes ?" [level=3] [ref=e248]:
                  - generic [aria-hidden] [ref=e249]: "1"
                  - text: Combien de personnes ?
                - generic [ref=e250]:
                  - generic [ref=e251]: Personnes
                  - generic [ref=e252]:
                    - button "Une personne de moins" [ref=e253] [cursor=pointer]
                    - generic [ref=e256]:
                      - textbox "Personnes" [ref=e257]: "4"
                      - generic [aria-hidden] [ref=e258]: personnes
                    - button "Une personne de plus" [ref=e259] [cursor=pointer]
                  - paragraph [ref=e262]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
              - region [ref=e263]:
                - heading "Quel jour ?" [level=3] [ref=e265]:
                  - generic [aria-hidden] [ref=e266]: "2"
                  - text: Quel jour ?
                - group "Jour" [ref=e267]:
                  - radiogroup "Choisir un jour" [ref=e269]:
                    - radio "mer. 16 déc. 2026" [ref=e270] [cursor=pointer]:
                      - generic [ref=e271]: mer.
                      - generic [ref=e272]: "16"
                      - generic [ref=e273]: déc.
                    - radio "jeu. 17 déc. 2026" [ref=e274] [cursor=pointer]:
                      - generic [ref=e275]: jeu.
                      - generic [ref=e276]: "17"
                      - generic [ref=e277]: déc.
                    - radio "ven. 18 déc. 2026" [ref=e278] [cursor=pointer]:
                      - generic [ref=e279]: ven.
                      - generic [ref=e280]: "18"
                      - generic [ref=e281]: déc.
                    - radio "sam. 19 déc. 2026" [checked] [ref=e282] [cursor=pointer]:
                      - generic [ref=e283]: sam.
                      - generic [ref=e284]: "19"
                      - generic [ref=e285]: déc.
                    - radio "dim. 20 déc. 2026" [ref=e286] [cursor=pointer]:
                      - generic [ref=e287]: dim.
                      - generic [ref=e288]: "20"
                      - generic [ref=e289]: déc.
                    - radio "lun. 21 déc. 2026" [ref=e290] [cursor=pointer]:
                      - generic [ref=e291]: lun.
                      - generic [ref=e292]: "21"
                      - generic [ref=e293]: déc.
                    - radio "mar. 22 déc. 2026" [ref=e294] [cursor=pointer]:
                      - generic [ref=e295]: mar.
                      - generic [ref=e296]: "22"
                      - generic [ref=e297]: déc.
                    - radio "mer. 23 déc. 2026" [ref=e298] [cursor=pointer]:
                      - generic [ref=e299]: mer.
                      - generic [ref=e300]: "23"
                      - generic [ref=e301]: déc.
                    - radio "jeu. 24 déc. 2026" [ref=e302] [cursor=pointer]:
                      - generic [ref=e303]: jeu.
                      - generic [ref=e304]: "24"
                      - generic [ref=e305]: déc.
                    - radio "ven. 25 déc. 2026" [ref=e306] [cursor=pointer]:
                      - generic [ref=e307]: ven.
                      - generic [ref=e308]: "25"
                      - generic [ref=e309]: déc.
                    - radio "sam. 26 déc. 2026" [ref=e310] [cursor=pointer]:
                      - generic [ref=e311]: sam.
                      - generic [ref=e312]: "26"
                      - generic [ref=e313]: déc.
                    - radio "dim. 27 déc. 2026" [ref=e314] [cursor=pointer]:
                      - generic [ref=e315]: dim.
                      - generic [ref=e316]: "27"
                      - generic [ref=e317]: déc.
                    - radio "lun. 28 déc. 2026" [ref=e318] [cursor=pointer]:
                      - generic [ref=e319]: lun.
                      - generic [ref=e320]: "28"
                      - generic [ref=e321]: déc.
                    - radio "mar. 29 déc. 2026" [ref=e322] [cursor=pointer]:
                      - generic [ref=e323]: mar.
                      - generic [ref=e324]: "29"
                      - generic [ref=e325]: déc.
                  - generic [ref=e326]:
                    - generic [ref=e327]: Autre jour…
                    - textbox "Autre jour…" [ref=e329]
                    - paragraph [ref=e330]: Jusqu’à 90 jours à l’avance.
              - region [ref=e331]:
                - generic [ref=e332]:
                  - heading "À quelle heure ?" [level=3] [ref=e333]:
                    - generic [aria-hidden] [ref=e334]: "3"
                    - text: À quelle heure ?
                  - paragraph [ref=e335]: Table pour 2 h
                - group "Zone (facultatif)" [ref=e336]:
                  - button "Toutes les zones" [pressed] [ref=e337] [cursor=pointer]
                  - button "Salle climatisée" [ref=e340] [cursor=pointer]
                  - button "Terrasse" [ref=e345] [cursor=pointer]
                - status [ref=e350]
                - generic [ref=e351]:
                  - generic [ref=e352]:
                    - heading "Midi" [level=4] [ref=e353]
                    - list [ref=e354]:
                      - listitem [ref=e355]:
                        - button "12 h" [ref=e356] [cursor=pointer]
                      - listitem [ref=e358]:
                        - button "12 h 30" [ref=e359] [cursor=pointer]
                      - listitem [ref=e361]:
                        - button "13 h" [ref=e362] [cursor=pointer]
                  - generic [ref=e364]:
                    - heading "Soir" [level=4] [ref=e365]
                    - list [ref=e366]:
                      - listitem [ref=e367]:
                        - button "19 h" [ref=e368] [cursor=pointer]
                      - listitem [ref=e370]:
                        - button "19 h 30" [ref=e371] [cursor=pointer]
                      - listitem [ref=e373]:
                        - button "20 h" [pressed] [ref=e374] [cursor=pointer]
                      - listitem [ref=e378]:
                        - button "20 h 30" [ref=e379] [cursor=pointer]
                      - listitem [ref=e381]:
                        - button "21 h" [ref=e382] [cursor=pointer]
                      - listitem [ref=e384]:
                        - button "21 h 30" [ref=e385] [cursor=pointer]
              - region [ref=e387]:
                - heading "Votre table (facultatif)" [level=3] [ref=e389]:
                  - generic [aria-hidden] [ref=e390]: "4"
                  - text: Votre table (facultatif)
                - generic [ref=e391]:
                  - paragraph [ref=e392]:
                    - generic [ref=e398]: Touchez une table libre pour la choisir. Sans choix, l’établissement vous en attribue une qui convient.
                  - generic [ref=e399]:
                    - group "Plan de salle de La Terrasse du Plateau à 20 h" [ref=e400]:
                      - generic [ref=e401]:
                        - generic:
                          - generic "Salle climatisée"
                        - generic:
                          - generic "Terrasse"
                        - button "Table 1, 2 places, ne convient pas au nombre de personnes, Pour 2 personnes" [disabled] [ref=e402]:
                          - generic [aria-hidden] [ref=e404]:
                            - generic [ref=e405]: "1"
                            - generic [ref=e406]: "2"
                        - button "Table 2, 2 places, ne convient pas au nombre de personnes, Pour 2 personnes" [disabled] [ref=e412]:
                          - generic [aria-hidden] [ref=e414]:
                            - generic [ref=e415]: "2"
                            - generic [ref=e416]: "2"
                        - button "Table 3, 4 places, à partir de 2, déjà prise à cette heure, Déjà réservée à cette heure" [disabled] [ref=e422]:
                          - generic [aria-hidden] [ref=e424]:
                            - generic [ref=e425]: "3"
                            - generic [ref=e426]: Prise
                        - button "Table 4, 4 places, à partir de 2, libre, 4 places" [ref=e431] [cursor=pointer]:
                          - generic [aria-hidden] [ref=e433]:
                            - generic [ref=e434]: "4"
                            - generic [ref=e435]: "4"
                        - button "Table 5, 6 places, à partir de 3, libre, 6 places" [ref=e441] [cursor=pointer]:
                          - generic [aria-hidden] [ref=e443]:
                            - generic [ref=e444]: "5"
                            - generic [ref=e445]: "6"
                        - button "Table 6, 4 places, à partir de 2, libre, 4 places" [ref=e451] [cursor=pointer]:
                          - generic [aria-hidden] [ref=e453]:
                            - generic [ref=e454]: "6"
                            - generic [ref=e455]: "4"
                        - button "Table 7, 6 places, à partir de 3, libre, 6 places" [ref=e461] [cursor=pointer]:
                          - generic [aria-hidden] [ref=e463]:
                            - generic [ref=e464]: "7"
                            - generic [ref=e465]: "6"
                        - button "Table 8, 8 places, à partir de 4, libre, 8 places" [ref=e471] [cursor=pointer]:
                          - generic [aria-hidden] [ref=e473]:
                            - generic [ref=e474]: "8"
                            - generic [ref=e475]: "8"
                    - paragraph [ref=e481]: "Zones du plan : Salle climatisée, Terrasse"
                    - list "Légende du plan" [ref=e482]:
                      - listitem [ref=e483]:
                        - generic [ref=e485]: Libre
                      - listitem [ref=e486]:
                        - generic [ref=e488]: Votre choix
                      - listitem [ref=e489]:
                        - generic [ref=e491]: Déjà prise
                      - listitem [ref=e492]:
                        - generic [ref=e494]: Ne convient pas au groupe
                    - paragraph [ref=e495]: "Flèches : déplacer de 1 %. Majuscule et flèches : déplacer de 5 %. Touche R : tourner la table de 15 degrés."
                    - paragraph [ref=e496]
                  - paragraph [ref=e497]: Aucune table choisie
              - region [ref=e498]:
                - heading "Une demande particulière ?" [level=3] [ref=e500]:
                  - generic [aria-hidden] [ref=e501]: "5"
                  - text: Une demande particulière ?
                - generic [ref=e502]:
                  - generic [ref=e503]:
                    - generic [ref=e504]: Demande particulière (facultatif)
                    - generic [ref=e505]: 0 / 500
                  - textbox "Demande particulière (facultatif)" [ref=e506]:
                    - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                  - paragraph [ref=e507]: Transmise à l’établissement avec votre réservation.
              - generic [ref=e508]:
                - paragraph [ref=e509]:
                  - generic [ref=e514]: Samedi 19 décembre à 20 h · 4 personnes
                - generic [ref=e515]:
                  - status [ref=e516]: "Total à payer : 21 000 F CFA."
                  - generic [ref=e517]:
                    - generic [ref=e518]:
                      - term [ref=e519]: Acompte (4 personnes)
                      - definition [ref=e520]: 20 000 F CFA
                    - generic [ref=e521]:
                      - term [ref=e522]: Frais de service
                      - definition [ref=e523]: 1 000 F CFA
                    - generic [ref=e524]:
                      - term [ref=e525]: Total à payer
                      - definition [ref=e526]: 21 000 F CFA
                - paragraph [ref=e527]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement. Cet acompte, frais de service compris, est le seul paiement demandé ici pour réserver."
              - generic [ref=e528]:
                - button "Réserver et payer l’acompte" [ref=e529] [cursor=pointer]
                - paragraph [ref=e531]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
  - contentinfo [ref=e533]:
    - heading "Pied de page" [level=2] [ref=e534]
    - navigation "Aide" [ref=e536]:
      - list [ref=e537]:
        - listitem [ref=e538]:
          - link "Aide" [ref=e539] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e541]:
          - link "Conditions" [ref=e542] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e543]:
          - link "Confidentialité" [ref=e544] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e545]:
          - link "Mentions légales" [ref=e546] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e547]:
      - generic [ref=e548]: © Event Village 2026
  - alert [ref=e549]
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
      |                                                                   ^ Error: contrôles bloquants de tables-fiche-plan__mobile__sombre.png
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