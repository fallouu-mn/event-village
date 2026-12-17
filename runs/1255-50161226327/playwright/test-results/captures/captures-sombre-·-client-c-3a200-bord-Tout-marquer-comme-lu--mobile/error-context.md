# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> cloche-ouverte — Cloche ouverte (non lues d’abord, Tout marquer comme lu)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de cloche-ouverte__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core label-content-name-mismatch (serious, 1 nœud(s)) : Elements must have their visible text as part of their accessible name",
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
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
              - generic [ref=e18]: Event Village
          - generic [ref=e21]:
            - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e27] [cursor=pointer]':
              - generic [ref=e28]: "Mode d'affichage :"
              - generic [ref=e29]: passer en mode clair
            - button "Notifications, 13 non lues" [expanded] [ref=e36] [cursor=pointer]:
              - generic [aria-hidden] [ref=e40]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e42]: FM
      - main [ref=e44]:
        - generic [ref=e46]:
          - generic [ref=e48]:
            - generic [ref=e49]:
              - heading "Mes billets" [level=1] [ref=e50]
              - paragraph [ref=e51]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e52]:
              - link "Mes billets sans réseau" [ref=e53] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e61] [cursor=pointer]
              - link "Réserver un billet" [ref=e68] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e75]:
            - tab "À venir , 3" [selected] [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: À venir
              - generic [ref=e78]:
                - generic [ref=e79]: ","
                - text: "3"
            - tab "Passés" [ref=e80] [cursor=pointer]:
              - generic [aria-hidden] [ref=e82]: "00"
            - tab "Billets reçus, 1 à accepter" [ref=e83] [cursor=pointer]:
              - generic [aria-hidden] [ref=e84]: "1"
              - generic [ref=e85]: Billets reçus
          - status [ref=e86]: 1 billet reçu à accepter dans l’onglet « Billets reçus ».
          - tabpanel "À venir , 3" [ref=e87]:
            - region "Billets à venir" [ref=e88]:
              - generic [ref=e89]:
                - paragraph [ref=e90]: Billet 1 sur 3
                - generic [ref=e91]:
                  - button "Billet précédent" [disabled] [ref=e92]
                  - button "Billet suivant" [ref=e96] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e100]':
                - listitem [ref=e101]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]:
                        - generic [ref=e109]:
                          - paragraph [ref=e110]:
                            - generic [ref=e111]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e112]
                          - paragraph [ref=e113]: Baobab Scène
                        - generic [ref=e114]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e115]': Valable
                          - generic [ref=e118]: Dans 38 min
                      - generic [ref=e125]:
                        - generic [ref=e126]:
                          - generic [ref=e127]:
                            - term [ref=e128]: Date
                            - definition [ref=e129]: 17 DÉC 2026
                          - generic [ref=e130]:
                            - term [ref=e131]: Heure d’accès
                            - definition [ref=e132]: 22:15
                          - generic [ref=e133]:
                            - term [ref=e134]: Lieu
                            - definition [ref=e135]: Esplanade de la Corniche Ouest
                          - generic [ref=e136]:
                            - term [ref=e137]: Prix
                            - definition [ref=e138]: 5 000 F CFA
                          - generic [ref=e139]:
                            - term [ref=e140]: Frais de service
                            - definition [ref=e141]: 250 F CFA
                        - link "Reçu" [ref=e142] [cursor=pointer]:
                          - /url: /recu/1230bf41-b340-4915-a2f8-d4a7f9908431
                        - generic [ref=e143]:
                          - button "Agrandir le QR code en plein écran" [ref=e144] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e145]
                          - paragraph [ref=e148]:
                            - generic [ref=e149]: "Numéro du billet :"
                            - text: TCK-20261217-A919C870E4
                          - paragraph [ref=e150]: Touchez le QR pour l’agrandir.
                          - generic [ref=e151]:
                            - generic [ref=e152]:
                              - generic [ref=e153]: Code renouvelé toutes les 20 s
                              - generic [ref=e155]:
                                - generic [aria-hidden] [ref=e156]: 10 s
                                - generic [ref=e157]: Nouveau code dans 10 secondes
                            - paragraph [ref=e158]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e159]:
                              - generic [ref=e164]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e166]:
                            - generic [ref=e169]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e170]:
                            - generic [ref=e174]: Billet authentique, émis par Event Village
                    - generic [ref=e175]:
                      - button "Transférer" [ref=e176] [cursor=pointer]
                      - 'button "Plus : billet TCK-20261217-A919C870E4" [ref=e183] [cursor=pointer]':
                        - generic [ref=e190]:
                          - text: Plus
                          - generic [ref=e191]: ": billet TCK-20261217-A919C870E4"
                - listitem [ref=e192]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e193]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 18 DÉC 2026 · 17:30 · Place du Gouvernement Numéro du billet : TCK-20261217-2E58645F82 Afficher le billet" [ref=e194] [cursor=pointer]':
                      - generic [ref=e195]:
                        - generic [ref=e196]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e197]: Concert des Lumières de Gorée
                      - generic [ref=e198]: 18 DÉC 2026 · 17:30 · Place du Gouvernement
                      - generic [ref=e199]:
                        - generic [ref=e200]: "Numéro du billet :"
                        - text: TCK-20261217-2E58645F82
                      - generic [ref=e201]: Afficher le billet
                - listitem [ref=e204]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e205]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 29 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261217-89203B026B Afficher le billet" [ref=e206] [cursor=pointer]':
                      - generic [ref=e207]:
                        - generic [ref=e208]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e209]: Festival Jazz sur le Fleuve
                      - generic [ref=e210]: 29 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e211]:
                        - generic [ref=e212]: "Numéro du billet :"
                        - text: TCK-20261217-89203B026B
                      - generic [ref=e213]: Afficher le billet
          - status [ref=e220]
    - navigation "Navigation rapide":
      - generic [ref=e221]:
        - link "Accueil" [ref=e222] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e227] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e232] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e236] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e240] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e246]:
    - heading "Pied de page" [level=2] [ref=e247]
    - navigation "Aide" [ref=e249]:
      - list [ref=e250]:
        - listitem [ref=e251]:
          - link "Aide" [ref=e252] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e254]:
          - link "Conditions" [ref=e255] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e256]:
          - link "Confidentialité" [ref=e257] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e258]:
          - link "Mentions légales" [ref=e259] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e260]:
      - generic [ref=e261]: © Event Village 2026
  - alert [ref=e262]
  - dialog [ref=e263]:
    - generic [ref=e266]:
      - heading "Notifications" [level=2] [ref=e267]
      - button "Fermer les notifications" [active] [ref=e268] [cursor=pointer]
    - button "Tout marquer comme lu" [ref=e276] [cursor=pointer]
    - group "Filtrer les notifications" [ref=e280]:
      - button "Toutes" [pressed] [ref=e281] [cursor=pointer]
      - button "Non lues (13)" [ref=e282] [cursor=pointer]
    - region "Aujourd’hui" [ref=e284]:
      - heading "Aujourd’hui" [level=3] [ref=e285]
      - list [ref=e286]:
        - listitem [ref=e287]:
          - 'button "Non lue : Table réservée Il y a 9 min Réservation de table Votre table chez « Le Petit Jardin » est réservée le jeu. 17 déc. 2026 à 22:00 pour 4 personnes. Elle vous est gardée jusqu’à 22 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table. Consulter" [ref=e288] [cursor=pointer]':
            - generic [ref=e295]:
              - generic [ref=e296]:
                - generic [ref=e297]:
                  - generic [ref=e298]: "Non lue :"
                  - text: Table réservée
                - time [ref=e299]: Il y a 9 min
              - generic [ref=e300]: Réservation de table
              - generic [ref=e303]: Votre table chez « Le Petit Jardin » est réservée le jeu. 17 déc. 2026 à 22:00 pour 4 personnes. Elle vous est gardée jusqu’à 22 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
              - generic [ref=e304]: Consulter
          - 'button "Marquer comme lue : Table réservée" [ref=e307] [cursor=pointer]'
        - listitem [ref=e313]:
          - 'button "Non lue : Réservation demandée Il y a 9 min Réservation de salle Votre demande pour « Salle des Fromagers » le dim. 10 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 21:42 pour garder la date : sans paiement, elle sera libérée. Consulter" [ref=e314] [cursor=pointer]':
            - generic [ref=e320]:
              - generic [ref=e321]:
                - generic [ref=e322]:
                  - generic [ref=e323]: "Non lue :"
                  - text: Réservation demandée
                - time [ref=e324]: Il y a 9 min
              - generic [ref=e325]: Réservation de salle
              - generic [ref=e328]: "Votre demande pour « Salle des Fromagers » le dim. 10 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 21:42 pour garder la date : sans paiement, elle sera libérée."
              - generic [ref=e329]: Consulter
          - 'button "Marquer comme lue : Réservation demandée" [ref=e332] [cursor=pointer]'
        - listitem [ref=e338]:
          - 'button "Non lue : Demande envoyée Il y a 9 min Réservation de table Votre demande de table chez « Le Petit Jardin » le jeu. 17 déc. 2026 à 22:00 pour 4 personnes est envoyée. L’établissement répond avant 22 h : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e339] [cursor=pointer]':
            - generic [ref=e346]:
              - generic [ref=e347]:
                - generic [ref=e348]:
                  - generic [ref=e349]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e350]: Il y a 9 min
              - generic [ref=e351]: Réservation de table
              - generic [ref=e354]: "Votre demande de table chez « Le Petit Jardin » le jeu. 17 déc. 2026 à 22:00 pour 4 personnes est envoyée. L’établissement répond avant 22 h : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e355]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e358] [cursor=pointer]'
        - listitem [ref=e364]:
          - 'button "Non lue : Demande envoyée Il y a 9 min Réservation de table Votre demande de table chez « Le Petit Jardin » le sam. 19 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 23 h 27 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e365] [cursor=pointer]':
            - generic [ref=e372]:
              - generic [ref=e373]:
                - generic [ref=e374]:
                  - generic [ref=e375]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e376]: Il y a 9 min
              - generic [ref=e377]: Réservation de table
              - generic [ref=e380]: "Votre demande de table chez « Le Petit Jardin » le sam. 19 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 23 h 27 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e381]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e384] [cursor=pointer]'
        - listitem [ref=e390]:
          - 'button "Non lue : Événement annulé Il y a 9 min Statut de l’événement « Croisière musicale vers Gorée » du ven. 18 déc. 2026 à 01:30 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours. Consulter" [ref=e391] [cursor=pointer]':
            - generic [ref=e397]:
              - generic [ref=e398]:
                - generic [ref=e399]:
                  - generic [ref=e400]: "Non lue :"
                  - text: Événement annulé
                - time [ref=e401]: Il y a 9 min
              - generic [ref=e402]: Statut de l’événement
              - generic [ref=e405]: « Croisière musicale vers Gorée » du ven. 18 déc. 2026 à 01:30 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
              - generic [ref=e406]: Consulter
          - 'button "Marquer comme lue : Événement annulé" [ref=e409] [cursor=pointer]'
        - listitem [ref=e415]:
          - 'button "Non lue : Bienvenue Il y a 9 min Entrée contrôlée Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e416] [cursor=pointer]':
            - generic [ref=e420]:
              - generic [ref=e421]:
                - generic [ref=e422]:
                  - generic [ref=e423]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e424]: Il y a 9 min
              - generic [ref=e425]: Entrée contrôlée
              - generic [ref=e428]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e429]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e432] [cursor=pointer]'
        - listitem [ref=e438]:
          - 'button "Non lue : Invitation de Baobab Scène Il y a 9 min Contrôle d’accès Baobab Scène vous invite à contrôler l''entrée de « Festival Jazz sur le Fleuve ». Répondez avant le dim. 20 déc. 2026 à 21:27. Consulter" [ref=e439] [cursor=pointer]':
            - generic [ref=e445]:
              - generic [ref=e446]:
                - generic [ref=e447]:
                  - generic [ref=e448]: "Non lue :"
                  - text: Invitation de Baobab Scène
                - time [ref=e449]: Il y a 9 min
              - generic [ref=e450]: Contrôle d’accès
              - generic [ref=e453]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le dim. 20 déc. 2026 à 21:27.
              - generic [ref=e454]: Consulter
          - 'button "Marquer comme lue : Invitation de Baobab Scène" [ref=e457] [cursor=pointer]'
        - listitem [ref=e463]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Concert des Lumières de Gorée » le ven. 18 déc. 2026 à 17:30. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e464] [cursor=pointer]':
            - generic [ref=e468]:
              - generic [ref=e469]:
                - generic [ref=e470]:
                  - generic [ref=e471]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e472]: Il y a 9 min
              - generic [ref=e473]: Billet
              - generic [ref=e476]: "1 billet pour « Concert des Lumières de Gorée » le ven. 18 déc. 2026 à 17:30. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e477]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e480] [cursor=pointer]'
        - listitem [ref=e486]:
          - 'button "Non lue : Un billet vous est transféré Il y a 9 min Transfert de billet Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le sam. 19 déc. 2026 à 21:27. Consulter" [ref=e487] [cursor=pointer]':
            - generic [ref=e492]:
              - generic [ref=e493]:
                - generic [ref=e494]:
                  - generic [ref=e495]: "Non lue :"
                  - text: Un billet vous est transféré
                - time [ref=e496]: Il y a 9 min
              - generic [ref=e497]: Transfert de billet
              - generic [ref=e500]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le sam. 19 déc. 2026 à 21:27.
              - generic [ref=e501]: Consulter
          - 'button "Marquer comme lue : Un billet vous est transféré" [ref=e504] [cursor=pointer]'
        - listitem [ref=e510]:
          - 'button "Non lue : Remboursement versé Il y a 9 min 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ». Consulter" [ref=e511] [cursor=pointer]':
            - generic [ref=e516]:
              - generic [ref=e517]:
                - generic [ref=e518]:
                  - generic [ref=e519]: "Non lue :"
                  - text: Remboursement versé
                - time [ref=e520]: Il y a 9 min
              - generic [ref=e521]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
              - generic [ref=e522]: Consulter
          - 'button "Marquer comme lue : Remboursement versé" [ref=e525] [cursor=pointer]'
        - listitem [ref=e531]:
          - 'button "Non lue : Bienvenue Il y a 9 min Entrée contrôlée Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e532] [cursor=pointer]':
            - generic [ref=e536]:
              - generic [ref=e537]:
                - generic [ref=e538]:
                  - generic [ref=e539]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e540]: Il y a 9 min
              - generic [ref=e541]: Entrée contrôlée
              - generic [ref=e544]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e545]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e548] [cursor=pointer]'
        - listitem [ref=e554]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Festival Jazz sur le Fleuve » le mar. 29 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e555] [cursor=pointer]':
            - generic [ref=e559]:
              - generic [ref=e560]:
                - generic [ref=e561]:
                  - generic [ref=e562]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e563]: Il y a 9 min
              - generic [ref=e564]: Billet
              - generic [ref=e567]: "1 billet pour « Festival Jazz sur le Fleuve » le mar. 29 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e568]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e571] [cursor=pointer]'
        - listitem [ref=e577]:
          - 'button "Non lue : Achat confirmé Il y a 9 min Billet 1 billet pour « Brunch électro des Almadies » le jeu. 17 déc. 2026 à 22:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e578] [cursor=pointer]':
            - generic [ref=e582]:
              - generic [ref=e583]:
                - generic [ref=e584]:
                  - generic [ref=e585]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e586]: Il y a 9 min
              - generic [ref=e587]: Billet
              - generic [ref=e590]: "1 billet pour « Brunch électro des Almadies » le jeu. 17 déc. 2026 à 22:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e591]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e594] [cursor=pointer]'
        - listitem [ref=e600]:
          - 'button "Achat confirmé Il y a 9 min Billet 2 billets pour « Nuit du Sabar — édition d’automne » le jeu. 17 déc. 2026 à 22:15. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e601] [cursor=pointer]':
            - generic [ref=e605]:
              - generic [ref=e606]:
                - generic [ref=e607]: Achat confirmé
                - time [ref=e608]: Il y a 9 min
              - generic [ref=e609]: Billet
              - generic [ref=e612]: "2 billets pour « Nuit du Sabar — édition d’automne » le jeu. 17 déc. 2026 à 22:15. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e613]: Consulter
        - listitem [ref=e616]:
          - 'button "Achat confirmé Il y a 9 min Billet 1 billet pour « Croisière musicale vers Gorée » le ven. 18 déc. 2026 à 01:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e617] [cursor=pointer]':
            - generic [ref=e621]:
              - generic [ref=e622]:
                - generic [ref=e623]: Achat confirmé
                - time [ref=e624]: Il y a 9 min
              - generic [ref=e625]: Billet
              - generic [ref=e628]: "1 billet pour « Croisière musicale vers Gorée » le ven. 18 déc. 2026 à 01:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e629]: Consulter
    - generic [ref=e632]:
      - link "Voir toutes les notifications" [ref=e633] [cursor=pointer]:
        - /url: /notifications
      - link "Préférences" [ref=e634] [cursor=pointer]:
        - /url: /profile/notifications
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
      |                                                                   ^ Error: contrôles bloquants de cloche-ouverte__mobile__sombre.png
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