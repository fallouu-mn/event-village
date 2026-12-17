# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> cloche-ouverte — Cloche ouverte (non lues d’abord, Tout marquer comme lu)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de cloche-ouverte__ordinateur__sombre.png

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
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
          - button "Notifications, 13 non lues" [expanded] [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte Fatou Mbaye" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
            - generic [ref=e45]: Mon compte
            - generic [ref=e46]: Fatou Mbaye
    - main [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e51]:
          - generic [ref=e52]:
            - heading "Mes billets" [level=1] [ref=e53]
            - paragraph [ref=e54]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e55]:
            - link "Mes billets sans réseau" [ref=e56] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e64] [cursor=pointer]
            - link "Réserver un billet" [ref=e71] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e78]:
          - tab "À venir , 3" [selected] [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: À venir
            - generic [ref=e81]:
              - generic [ref=e82]: ","
              - text: "3"
          - tab "Passés" [ref=e83] [cursor=pointer]:
            - generic [aria-hidden] [ref=e85]: "00"
          - tab "Billets reçus, 1 à accepter" [ref=e86] [cursor=pointer]:
            - generic [aria-hidden] [ref=e87]: "1"
            - generic [ref=e88]: Billets reçus
        - status [ref=e89]: 1 billet reçu à accepter dans l’onglet « Billets reçus ».
        - tabpanel "À venir , 3" [ref=e90]:
          - region "Billets à venir" [ref=e91]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e92]':
              - listitem [ref=e93]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e95]:
                  - generic [ref=e96]:
                    - generic [ref=e97]:
                      - generic [ref=e101]:
                        - paragraph [ref=e102]:
                          - generic [ref=e103]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e104]
                        - paragraph [ref=e105]: Baobab Scène
                      - generic [ref=e106]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e107]': Valable
                        - generic [ref=e110]: Dans 25 min
                    - generic [ref=e117]:
                      - generic [ref=e118]:
                        - generic [ref=e119]:
                          - term [ref=e120]: Date
                          - definition [ref=e121]: 17 DÉC 2026
                        - generic [ref=e122]:
                          - term [ref=e123]: Heure d’accès
                          - definition [ref=e124]: 22:15
                        - generic [ref=e125]:
                          - term [ref=e126]: Lieu
                          - definition [ref=e127]: Esplanade de la Corniche Ouest
                        - generic [ref=e128]:
                          - term [ref=e129]: Prix
                          - definition [ref=e130]: 5 000 F CFA
                        - generic [ref=e131]:
                          - term [ref=e132]: Frais de service
                          - definition [ref=e133]: 250 F CFA
                      - link "Reçu" [ref=e134] [cursor=pointer]:
                        - /url: /recu/1230bf41-b340-4915-a2f8-d4a7f9908431
                      - generic [ref=e135]:
                        - button "Agrandir le QR code en plein écran" [ref=e136] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e137]
                        - paragraph [ref=e140]:
                          - generic [ref=e141]: "Numéro du billet :"
                          - text: TCK-20261217-A919C870E4
                        - paragraph [ref=e142]: Touchez le QR pour l’agrandir.
                        - generic [ref=e143]:
                          - generic [ref=e144]:
                            - generic [ref=e145]: Code renouvelé toutes les 20 s
                            - generic [ref=e147]:
                              - generic [aria-hidden] [ref=e148]: 12 s
                              - generic [ref=e149]: Nouveau code dans 12 secondes
                          - paragraph [ref=e150]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e151]:
                            - generic [ref=e156]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e158]:
                          - generic [ref=e161]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e162]:
                          - generic [ref=e166]: Billet authentique, émis par Event Village
                  - generic [ref=e167]:
                    - button "Transférer" [ref=e168] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-A919C870E4" [ref=e175] [cursor=pointer]':
                      - generic [ref=e182]:
                        - text: Plus
                        - generic [ref=e183]: ": billet TCK-20261217-A919C870E4"
              - listitem [ref=e184]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e186]:
                  - generic [ref=e187]:
                    - generic [ref=e188]:
                      - generic [ref=e192]:
                        - paragraph [ref=e193]:
                          - generic [ref=e194]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e195]
                        - paragraph [ref=e196]: Baobab Scène
                      - generic [ref=e197]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e198]': Valable
                        - generic [ref=e201]: Dans 19 h 40 min
                    - generic [ref=e208]:
                      - generic [ref=e209]:
                        - generic [ref=e210]:
                          - term [ref=e211]: Date
                          - definition [ref=e212]: 18 DÉC 2026
                        - generic [ref=e213]:
                          - term [ref=e214]: Heure d’accès
                          - definition [ref=e215]: 17:30
                        - generic [ref=e216]:
                          - term [ref=e217]: Lieu
                          - definition [ref=e218]: Place du Gouvernement
                        - generic [ref=e219]:
                          - term [ref=e220]: Prix
                          - definition [ref=e221]: 6 000 F CFA
                        - generic [ref=e222]:
                          - term [ref=e223]: Frais de service
                          - definition [ref=e224]: 300 F CFA
                      - link "Reçu" [ref=e225] [cursor=pointer]:
                        - /url: /recu/29c545b0-e1a8-416a-bddc-a0116e749e16
                      - generic [ref=e226]:
                        - button "Agrandir le QR code en plein écran" [ref=e227] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e228]
                        - paragraph [ref=e231]:
                          - generic [ref=e232]: "Numéro du billet :"
                          - text: TCK-20261217-2E58645F82
                        - paragraph [ref=e233]: Touchez le QR pour l’agrandir.
                        - generic [ref=e234]:
                          - generic [ref=e235]:
                            - generic [ref=e236]: Code renouvelé toutes les 20 s
                            - generic [ref=e238]:
                              - generic [aria-hidden] [ref=e239]: 12 s
                              - generic [ref=e240]: Nouveau code dans 12 secondes
                          - paragraph [ref=e241]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e242]:
                            - generic [ref=e247]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e249]:
                          - generic [ref=e252]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e253]:
                          - generic [ref=e257]: Billet authentique, émis par Event Village
                  - generic [ref=e258]:
                    - button "Transférer" [ref=e259] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-2E58645F82" [ref=e266] [cursor=pointer]':
                      - generic [ref=e273]:
                        - text: Plus
                        - generic [ref=e274]: ": billet TCK-20261217-2E58645F82"
              - listitem [ref=e275]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e277]:
                  - generic [ref=e278]:
                    - generic [ref=e279]:
                      - generic [ref=e283]:
                        - paragraph [ref=e284]:
                          - generic [ref=e285]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e286]
                        - paragraph [ref=e287]: Baobab Scène
                      - generic [ref=e288]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e289]': Valable
                        - generic [ref=e292]: Dans 11 jours et 20 h
                    - generic [ref=e299]:
                      - generic [ref=e300]:
                        - generic [ref=e301]:
                          - term [ref=e302]: Date
                          - definition [ref=e303]: 29 DÉC 2026
                        - generic [ref=e304]:
                          - term [ref=e305]: Heure d’accès
                          - definition [ref=e306]: 18:00
                        - generic [ref=e307]:
                          - term [ref=e308]: Lieu
                          - definition [ref=e309]: Quai des Pêcheurs
                        - generic [ref=e310]:
                          - term [ref=e311]: Prix
                          - definition [ref=e312]: 7 500 F CFA
                        - generic [ref=e313]:
                          - term [ref=e314]: Frais de service
                          - definition [ref=e315]: 375 F CFA
                      - link "Reçu" [ref=e316] [cursor=pointer]:
                        - /url: /recu/cab441b9-1361-46d9-aeb0-ed8cc8a89f64
                      - generic [ref=e317]:
                        - button "Agrandir le QR code en plein écran" [ref=e318] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e319]
                        - paragraph [ref=e322]:
                          - generic [ref=e323]: "Numéro du billet :"
                          - text: TCK-20261217-89203B026B
                        - paragraph [ref=e324]: Touchez le QR pour l’agrandir.
                        - generic [ref=e325]:
                          - generic [ref=e326]:
                            - generic [ref=e327]: Code renouvelé toutes les 20 s
                            - generic [ref=e329]:
                              - generic [aria-hidden] [ref=e330]: 12 s
                              - generic [ref=e331]: Nouveau code dans 12 secondes
                          - paragraph [ref=e332]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e333]:
                            - generic [ref=e338]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e340]:
                          - generic [ref=e344]: Disponible sans réseau à partir du lun. 28 déc. 2026 à 18:00
                        - paragraph [ref=e345]:
                          - generic [ref=e349]: Billet authentique, émis par Event Village
                  - generic [ref=e350]:
                    - button "Transférer" [ref=e351] [cursor=pointer]
                    - 'button "Plus : billet TCK-20261217-89203B026B" [ref=e358] [cursor=pointer]':
                      - generic [ref=e365]:
                        - text: Plus
                        - generic [ref=e366]: ": billet TCK-20261217-89203B026B"
        - status [ref=e367]
  - contentinfo [ref=e369]:
    - heading "Pied de page" [level=2] [ref=e370]
    - generic [ref=e371]:
      - generic [ref=e372]:
        - paragraph [ref=e373]: Event Village
        - paragraph [ref=e374]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e375]:
        - paragraph [ref=e376]: Sortir
        - list [ref=e377]:
          - listitem [ref=e378]:
            - link "Explorer" [ref=e379] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e380]:
            - link "Ce week-end" [ref=e381] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e382]:
            - link "Gratuits" [ref=e383] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e384]:
        - paragraph [ref=e385]: Réserver
        - list [ref=e386]:
          - listitem [ref=e387]:
            - link "Salles de fête" [ref=e388] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e389]:
            - link "Restaurants et tables" [ref=e390] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e391]:
        - paragraph [ref=e392]: Professionnels
        - list [ref=e393]:
          - listitem [ref=e394]:
            - link "Vendre mes billets" [ref=e395] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e396]:
            - link "Proposer ma salle" [ref=e397] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e398]:
        - paragraph [ref=e399]: Aide
        - list [ref=e400]:
          - listitem [ref=e401]:
            - link "Aide et contact" [ref=e402] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e404]:
            - link "Conditions" [ref=e405] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e406]:
            - link "Confidentialité" [ref=e407] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e408]:
            - link "Mentions légales" [ref=e409] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e410]:
      - generic [ref=e411]: © Event Village 2026
  - alert [ref=e412]
  - dialog [ref=e414]:
    - generic [ref=e415]:
      - heading "Notifications" [level=2] [ref=e416]
      - button "Fermer les notifications" [active] [ref=e417] [cursor=pointer]
    - button "Tout marquer comme lu" [ref=e425] [cursor=pointer]
    - group "Filtrer les notifications" [ref=e429]:
      - button "Toutes" [pressed] [ref=e430] [cursor=pointer]
      - button "Non lues (13)" [ref=e431] [cursor=pointer]
    - region "Aujourd’hui" [ref=e433]:
      - heading "Aujourd’hui" [level=3] [ref=e434]
      - list [ref=e435]:
        - listitem [ref=e436]:
          - 'button "Non lue : Table réservée Il y a 22 min Réservation de table Votre table chez « Le Petit Jardin » est réservée le jeu. 17 déc. 2026 à 22:00 pour 4 personnes. Elle vous est gardée jusqu’à 22 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table. Consulter" [ref=e437] [cursor=pointer]':
            - generic [ref=e444]:
              - generic [ref=e445]:
                - generic [ref=e446]:
                  - generic [ref=e447]: "Non lue :"
                  - text: Table réservée
                - time [ref=e448]: Il y a 22 min
              - generic [ref=e449]: Réservation de table
              - generic [ref=e452]: Votre table chez « Le Petit Jardin » est réservée le jeu. 17 déc. 2026 à 22:00 pour 4 personnes. Elle vous est gardée jusqu’à 22 h 30. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
              - generic [ref=e453]: Consulter
          - 'button "Marquer comme lue : Table réservée" [ref=e456] [cursor=pointer]'
        - listitem [ref=e462]:
          - 'button "Non lue : Réservation demandée Il y a 22 min Réservation de salle Votre demande pour « Salle des Fromagers » le dim. 10 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 21:42 pour garder la date : sans paiement, elle sera libérée. Consulter" [ref=e463] [cursor=pointer]':
            - generic [ref=e469]:
              - generic [ref=e470]:
                - generic [ref=e471]:
                  - generic [ref=e472]: "Non lue :"
                  - text: Réservation demandée
                - time [ref=e473]: Il y a 22 min
              - generic [ref=e474]: Réservation de salle
              - generic [ref=e477]: "Votre demande pour « Salle des Fromagers » le dim. 10 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 21:42 pour garder la date : sans paiement, elle sera libérée."
              - generic [ref=e478]: Consulter
          - 'button "Marquer comme lue : Réservation demandée" [ref=e481] [cursor=pointer]'
        - listitem [ref=e487]:
          - 'button "Non lue : Demande envoyée Il y a 22 min Réservation de table Votre demande de table chez « Le Petit Jardin » le jeu. 17 déc. 2026 à 22:00 pour 4 personnes est envoyée. L’établissement répond avant 22 h : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e488] [cursor=pointer]':
            - generic [ref=e495]:
              - generic [ref=e496]:
                - generic [ref=e497]:
                  - generic [ref=e498]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e499]: Il y a 22 min
              - generic [ref=e500]: Réservation de table
              - generic [ref=e503]: "Votre demande de table chez « Le Petit Jardin » le jeu. 17 déc. 2026 à 22:00 pour 4 personnes est envoyée. L’établissement répond avant 22 h : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e504]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e507] [cursor=pointer]'
        - listitem [ref=e513]:
          - 'button "Non lue : Demande envoyée Il y a 22 min Réservation de table Votre demande de table chez « Le Petit Jardin » le sam. 19 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 23 h 27 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire. Consulter" [ref=e514] [cursor=pointer]':
            - generic [ref=e521]:
              - generic [ref=e522]:
                - generic [ref=e523]:
                  - generic [ref=e524]: "Non lue :"
                  - text: Demande envoyée
                - time [ref=e525]: Il y a 22 min
              - generic [ref=e526]: Réservation de table
              - generic [ref=e529]: "Votre demande de table chez « Le Petit Jardin » le sam. 19 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 23 h 27 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
              - generic [ref=e530]: Consulter
          - 'button "Marquer comme lue : Demande envoyée" [ref=e533] [cursor=pointer]'
        - listitem [ref=e539]:
          - 'button "Non lue : Événement annulé Il y a 22 min Statut de l’événement « Croisière musicale vers Gorée » du ven. 18 déc. 2026 à 01:30 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours. Consulter" [ref=e540] [cursor=pointer]':
            - generic [ref=e546]:
              - generic [ref=e547]:
                - generic [ref=e548]:
                  - generic [ref=e549]: "Non lue :"
                  - text: Événement annulé
                - time [ref=e550]: Il y a 22 min
              - generic [ref=e551]: Statut de l’événement
              - generic [ref=e554]: « Croisière musicale vers Gorée » du ven. 18 déc. 2026 à 01:30 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
              - generic [ref=e555]: Consulter
          - 'button "Marquer comme lue : Événement annulé" [ref=e558] [cursor=pointer]'
        - listitem [ref=e564]:
          - 'button "Non lue : Bienvenue Il y a 22 min Entrée contrôlée Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e565] [cursor=pointer]':
            - generic [ref=e569]:
              - generic [ref=e570]:
                - generic [ref=e571]:
                  - generic [ref=e572]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e573]: Il y a 22 min
              - generic [ref=e574]: Entrée contrôlée
              - generic [ref=e577]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e578]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e581] [cursor=pointer]'
        - listitem [ref=e587]:
          - 'button "Non lue : Invitation de Baobab Scène Il y a 22 min Contrôle d’accès Baobab Scène vous invite à contrôler l''entrée de « Festival Jazz sur le Fleuve ». Répondez avant le dim. 20 déc. 2026 à 21:27. Consulter" [ref=e588] [cursor=pointer]':
            - generic [ref=e594]:
              - generic [ref=e595]:
                - generic [ref=e596]:
                  - generic [ref=e597]: "Non lue :"
                  - text: Invitation de Baobab Scène
                - time [ref=e598]: Il y a 22 min
              - generic [ref=e599]: Contrôle d’accès
              - generic [ref=e602]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le dim. 20 déc. 2026 à 21:27.
              - generic [ref=e603]: Consulter
          - 'button "Marquer comme lue : Invitation de Baobab Scène" [ref=e606] [cursor=pointer]'
        - listitem [ref=e612]:
          - 'button "Non lue : Achat confirmé Il y a 22 min Billet 1 billet pour « Concert des Lumières de Gorée » le ven. 18 déc. 2026 à 17:30. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e613] [cursor=pointer]':
            - generic [ref=e617]:
              - generic [ref=e618]:
                - generic [ref=e619]:
                  - generic [ref=e620]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e621]: Il y a 22 min
              - generic [ref=e622]: Billet
              - generic [ref=e625]: "1 billet pour « Concert des Lumières de Gorée » le ven. 18 déc. 2026 à 17:30. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e626]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e629] [cursor=pointer]'
        - listitem [ref=e635]:
          - 'button "Non lue : Un billet vous est transféré Il y a 22 min Transfert de billet Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le sam. 19 déc. 2026 à 21:27. Consulter" [ref=e636] [cursor=pointer]':
            - generic [ref=e641]:
              - generic [ref=e642]:
                - generic [ref=e643]:
                  - generic [ref=e644]: "Non lue :"
                  - text: Un billet vous est transféré
                - time [ref=e645]: Il y a 22 min
              - generic [ref=e646]: Transfert de billet
              - generic [ref=e649]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le sam. 19 déc. 2026 à 21:27.
              - generic [ref=e650]: Consulter
          - 'button "Marquer comme lue : Un billet vous est transféré" [ref=e653] [cursor=pointer]'
        - listitem [ref=e659]:
          - 'button "Non lue : Remboursement versé Il y a 22 min 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ». Consulter" [ref=e660] [cursor=pointer]':
            - generic [ref=e665]:
              - generic [ref=e666]:
                - generic [ref=e667]:
                  - generic [ref=e668]: "Non lue :"
                  - text: Remboursement versé
                - time [ref=e669]: Il y a 22 min
              - generic [ref=e670]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
              - generic [ref=e671]: Consulter
          - 'button "Marquer comme lue : Remboursement versé" [ref=e674] [cursor=pointer]'
        - listitem [ref=e680]:
          - 'button "Non lue : Bienvenue Il y a 22 min Entrée contrôlée Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée. Consulter" [ref=e681] [cursor=pointer]':
            - generic [ref=e685]:
              - generic [ref=e686]:
                - generic [ref=e687]:
                  - generic [ref=e688]: "Non lue :"
                  - text: Bienvenue
                - time [ref=e689]: Il y a 22 min
              - generic [ref=e690]: Entrée contrôlée
              - generic [ref=e693]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
              - generic [ref=e694]: Consulter
          - 'button "Marquer comme lue : Bienvenue" [ref=e697] [cursor=pointer]'
        - listitem [ref=e703]:
          - 'button "Non lue : Achat confirmé Il y a 22 min Billet 1 billet pour « Festival Jazz sur le Fleuve » le mar. 29 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e704] [cursor=pointer]':
            - generic [ref=e708]:
              - generic [ref=e709]:
                - generic [ref=e710]:
                  - generic [ref=e711]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e712]: Il y a 22 min
              - generic [ref=e713]: Billet
              - generic [ref=e716]: "1 billet pour « Festival Jazz sur le Fleuve » le mar. 29 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e717]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e720] [cursor=pointer]'
        - listitem [ref=e726]:
          - 'button "Non lue : Achat confirmé Il y a 22 min Billet 1 billet pour « Brunch électro des Almadies » le jeu. 17 déc. 2026 à 22:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e727] [cursor=pointer]':
            - generic [ref=e731]:
              - generic [ref=e732]:
                - generic [ref=e733]:
                  - generic [ref=e734]: "Non lue :"
                  - text: Achat confirmé
                - time [ref=e735]: Il y a 22 min
              - generic [ref=e736]: Billet
              - generic [ref=e739]: "1 billet pour « Brunch électro des Almadies » le jeu. 17 déc. 2026 à 22:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e740]: Consulter
          - 'button "Marquer comme lue : Achat confirmé" [ref=e743] [cursor=pointer]'
        - listitem [ref=e749]:
          - 'button "Achat confirmé Il y a 22 min Billet 2 billets pour « Nuit du Sabar — édition d’automne » le jeu. 17 déc. 2026 à 22:15. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e750] [cursor=pointer]':
            - generic [ref=e754]:
              - generic [ref=e755]:
                - generic [ref=e756]: Achat confirmé
                - time [ref=e757]: Il y a 22 min
              - generic [ref=e758]: Billet
              - generic [ref=e761]: "2 billets pour « Nuit du Sabar — édition d’automne » le jeu. 17 déc. 2026 à 22:15. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e762]: Consulter
        - listitem [ref=e765]:
          - 'button "Achat confirmé Il y a 22 min Billet 1 billet pour « Croisière musicale vers Gorée » le ven. 18 déc. 2026 à 01:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets. Consulter" [ref=e766] [cursor=pointer]':
            - generic [ref=e770]:
              - generic [ref=e771]:
                - generic [ref=e772]: Achat confirmé
                - time [ref=e773]: Il y a 22 min
              - generic [ref=e774]: Billet
              - generic [ref=e777]: "1 billet pour « Croisière musicale vers Gorée » le ven. 18 déc. 2026 à 01:30. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
              - generic [ref=e778]: Consulter
    - generic [ref=e781]:
      - link "Voir toutes les notifications" [ref=e782] [cursor=pointer]:
        - /url: /notifications
      - link "Préférences" [ref=e783] [cursor=pointer]:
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
      |                                                                   ^ Error: contrôles bloquants de cloche-ouverte__ordinateur__sombre.png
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