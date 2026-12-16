# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> tables-fiche-plan — Fiche d’un établissement : créneau choisi, plan de salle et devis
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de tables-fiche-plan (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Commandes" [ref=f5e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=f5e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e25]: "Rechercher :"
          - generic [ref=f5e26]: Artiste, lieu, salle…
        - generic [ref=f5e27]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e29] [cursor=pointer]':
            - generic [ref=f5e30]: "Mode d'affichage :"
            - generic [ref=f5e31]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=f5e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e42]: "13"
          - button "Mon compte" [ref=f5e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e45]: FM
    - main [ref=f5e47]:
      - generic [ref=f5e49]:
        - link "Tous les établissements" [ref=f5e50] [cursor=pointer]:
          - /url: /tables
        - generic [ref=f5e55]:
          - article [ref=f5e56]:
            - region "Photos de La Terrasse du Plateau" [ref=f5e57]:
              - generic [ref=f5e58]:
                - generic [ref=f5e59]:
                  - button "Agrandir la photo 1 sur 2" [ref=f5e60]:
                    - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=f5e61]
                  - button "Agrandir la photo 2 sur 2" [ref=f5e62]
                - button "Photo précédente" [ref=f5e64] [cursor=pointer]
                - button "Photo suivante" [ref=f5e69] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=f5e76] [cursor=pointer]
                - generic [ref=f5e82]: Photo 1 sur 2
              - group "Choisir une photo" [ref=f5e83]:
                - button "Photo 1" [ref=f5e84] [cursor=pointer]
                - button "Photo 2" [ref=f5e85] [cursor=pointer]
            - generic [ref=f5e86]:
              - generic [ref=f5e87]: Restaurant
              - heading "La Terrasse du Plateau" [level=1] [ref=f5e89]
              - paragraph [ref=f5e90]:
                - generic [ref=f5e94]: 8, rue Carnot, Dakar-Plateau, Dakar
              - paragraph [ref=f5e95]:
                - generic [ref=f5e96]: Proposé par
                - link "Baobab Scène" [ref=f5e97] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=f5e98]:
              - listitem [ref=f5e99]:
                - generic [ref=f5e104]:
                  - paragraph [ref=f5e105]: Acompte 5 000 F CFA par personne
                  - paragraph [ref=f5e106]: Payé en ligne pour garder la table, frais de service en plus
              - listitem [ref=f5e107]:
                - generic [ref=f5e111]:
                  - paragraph [ref=f5e112]: Confirmation immédiate
                  - paragraph [ref=f5e113]: Votre table est confirmée tout de suite
              - listitem [ref=f5e114]:
                - generic [ref=f5e121]:
                  - paragraph [ref=f5e122]: De 1 à 8 personnes
                  - paragraph [ref=f5e123]: Selon les tables de l’établissement
              - listitem [ref=f5e124]:
                - generic [ref=f5e129]:
                  - paragraph [ref=f5e130]: Table pour 2 h
                  - paragraph [ref=f5e131]: Durée prévue pour votre repas ou votre soirée
            - region [ref=f5e132]:
              - heading "À propos" [level=2] [ref=f5e133]
              - paragraph [ref=f5e134]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
            - region [ref=f5e135]:
              - heading "Horaires" [level=2] [ref=f5e136]
              - list [ref=f5e137]:
                - listitem [ref=f5e138]:
                  - generic [ref=f5e139]: Lundi
                  - generic [ref=f5e140]:
                    - generic [ref=f5e141]: 12 h à 15 h
                    - generic [ref=f5e142]: 19 h à 23 h 30
                - listitem [ref=f5e143]:
                  - generic [ref=f5e144]: Mardi
                  - generic [ref=f5e145]:
                    - generic [ref=f5e146]: 12 h à 15 h
                    - generic [ref=f5e147]: 19 h à 23 h 30
                - listitem [ref=f5e148]:
                  - generic [ref=f5e149]: Mercredi · aujourd’hui
                  - generic [ref=f5e150]:
                    - generic [ref=f5e151]: 12 h à 15 h
                    - generic [ref=f5e152]: 19 h à 23 h 30
                - listitem [ref=f5e153]:
                  - generic [ref=f5e154]: Jeudi
                  - generic [ref=f5e155]:
                    - generic [ref=f5e156]: 12 h à 15 h
                    - generic [ref=f5e157]: 19 h à 23 h 30
                - listitem [ref=f5e158]:
                  - generic [ref=f5e159]: Vendredi
                  - generic [ref=f5e160]:
                    - generic [ref=f5e161]: 12 h à 15 h
                    - generic [ref=f5e162]: 19 h à 23 h 30
                - listitem [ref=f5e163]:
                  - generic [ref=f5e164]: Samedi
                  - generic [ref=f5e165]:
                    - generic [ref=f5e166]: 12 h à 15 h
                    - generic [ref=f5e167]: 19 h à 23 h 30
                - listitem [ref=f5e168]:
                  - generic [ref=f5e169]: Dimanche
                  - generic [ref=f5e170]:
                    - generic [ref=f5e171]: 12 h à 15 h
                    - generic [ref=f5e172]: 19 h à 23 h 30
              - generic [ref=f5e173]:
                - heading "Fermetures exceptionnelles à venir" [level=3] [ref=f5e174]
                - list [ref=f5e179]:
                  - listitem [ref=f5e180]: Samedi 26 décembre, toute la journée
            - region [ref=f5e181]:
              - heading "Adresse" [level=2] [ref=f5e182]
              - paragraph [ref=f5e183]: 8, rue Carnot, Dakar-Plateau, Dakar
              - generic [ref=f5e184]:
                - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=f5e191]:
                  - generic [ref=f5e192]: La Terrasse du Plateau
                - button "Afficher la carte" [ref=f5e196] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e201] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
            - region [ref=f5e211]:
              - heading "Bon à savoir" [level=2] [ref=f5e212]
              - list [ref=f5e213]:
                - listitem [ref=f5e214]:
                  - generic [ref=f5e219]:
                    - heading "Annulation" [level=3] [ref=f5e220]
                    - paragraph [ref=f5e221]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                - listitem [ref=f5e222]:
                  - generic [ref=f5e227]:
                    - heading "Retard" [level=3] [ref=f5e228]
                    - paragraph [ref=f5e229]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=f5e230]:
                  - generic [ref=f5e235]:
                    - heading "Paiement de l’acompte" [level=3] [ref=f5e236]
                    - paragraph [ref=f5e237]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
            - paragraph [ref=f5e238]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e239] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=fe80228e-1866-40fa-b50e-d1367c9f90d2
          - complementary [ref=f5e240]:
            - generic [ref=f5e241]:
              - generic [ref=f5e242]:
                - heading "Réserver une table" [level=2] [ref=f5e243]
                - list [ref=f5e244]:
                  - listitem [ref=f5e245]: Acompte 5 000 F CFA par personne
                  - listitem [ref=f5e249]: Confirmation immédiate
              - region [ref=f5e252]:
                - heading "Combien de personnes ?" [level=3] [ref=f5e254]:
                  - generic [aria-hidden] [ref=f5e255]: "1"
                  - text: Combien de personnes ?
                - generic [ref=f5e256]:
                  - generic [ref=f5e257]: Personnes
                  - generic [ref=f5e258]:
                    - button "Une personne de moins" [ref=f5e259] [cursor=pointer]
                    - generic [ref=f5e262]:
                      - textbox "Personnes" [ref=f5e263]: "4"
                      - generic [aria-hidden] [ref=f5e264]: personnes
                    - button "Une personne de plus" [ref=f5e265] [cursor=pointer]
                  - paragraph [ref=f5e268]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
              - region [ref=f5e269]:
                - heading "Quel jour ?" [level=3] [ref=f5e271]:
                  - generic [aria-hidden] [ref=f5e272]: "2"
                  - text: Quel jour ?
                - group "Jour" [ref=f5e273]:
                  - radiogroup "Choisir un jour" [ref=f5e275]:
                    - radio "mer. 16 déc. 2026" [ref=f5e276] [cursor=pointer]:
                      - generic [ref=f5e277]: mer.
                      - generic [ref=f5e278]: "16"
                      - generic [ref=f5e279]: déc.
                    - radio "jeu. 17 déc. 2026" [ref=f5e280] [cursor=pointer]:
                      - generic [ref=f5e281]: jeu.
                      - generic [ref=f5e282]: "17"
                      - generic [ref=f5e283]: déc.
                    - radio "ven. 18 déc. 2026" [ref=f5e284] [cursor=pointer]:
                      - generic [ref=f5e285]: ven.
                      - generic [ref=f5e286]: "18"
                      - generic [ref=f5e287]: déc.
                    - radio "sam. 19 déc. 2026" [checked] [ref=f5e288] [cursor=pointer]:
                      - generic [ref=f5e289]: sam.
                      - generic [ref=f5e290]: "19"
                      - generic [ref=f5e291]: déc.
                    - radio "dim. 20 déc. 2026" [ref=f5e292] [cursor=pointer]:
                      - generic [ref=f5e293]: dim.
                      - generic [ref=f5e294]: "20"
                      - generic [ref=f5e295]: déc.
                    - radio "lun. 21 déc. 2026" [ref=f5e296] [cursor=pointer]:
                      - generic [ref=f5e297]: lun.
                      - generic [ref=f5e298]: "21"
                      - generic [ref=f5e299]: déc.
                    - radio "mar. 22 déc. 2026" [ref=f5e300] [cursor=pointer]:
                      - generic [ref=f5e301]: mar.
                      - generic [ref=f5e302]: "22"
                      - generic [ref=f5e303]: déc.
                    - radio "mer. 23 déc. 2026" [ref=f5e304] [cursor=pointer]:
                      - generic [ref=f5e305]: mer.
                      - generic [ref=f5e306]: "23"
                      - generic [ref=f5e307]: déc.
                    - radio "jeu. 24 déc. 2026" [ref=f5e308] [cursor=pointer]:
                      - generic [ref=f5e309]: jeu.
                      - generic [ref=f5e310]: "24"
                      - generic [ref=f5e311]: déc.
                    - radio "ven. 25 déc. 2026" [ref=f5e312] [cursor=pointer]:
                      - generic [ref=f5e313]: ven.
                      - generic [ref=f5e314]: "25"
                      - generic [ref=f5e315]: déc.
                    - radio "sam. 26 déc. 2026" [ref=f5e316] [cursor=pointer]:
                      - generic [ref=f5e317]: sam.
                      - generic [ref=f5e318]: "26"
                      - generic [ref=f5e319]: déc.
                    - radio "dim. 27 déc. 2026" [ref=f5e320] [cursor=pointer]:
                      - generic [ref=f5e321]: dim.
                      - generic [ref=f5e322]: "27"
                      - generic [ref=f5e323]: déc.
                    - radio "lun. 28 déc. 2026" [ref=f5e324] [cursor=pointer]:
                      - generic [ref=f5e325]: lun.
                      - generic [ref=f5e326]: "28"
                      - generic [ref=f5e327]: déc.
                    - radio "mar. 29 déc. 2026" [ref=f5e328] [cursor=pointer]:
                      - generic [ref=f5e329]: mar.
                      - generic [ref=f5e330]: "29"
                      - generic [ref=f5e331]: déc.
                  - generic [ref=f5e332]:
                    - generic [ref=f5e333]: Autre jour…
                    - textbox "Autre jour…" [ref=f5e335]
                    - paragraph [ref=f5e336]: Jusqu’à 90 jours à l’avance.
              - region [ref=f5e337]:
                - generic [ref=f5e338]:
                  - heading "À quelle heure ?" [level=3] [ref=f5e339]:
                    - generic [aria-hidden] [ref=f5e340]: "3"
                    - text: À quelle heure ?
                  - paragraph [ref=f5e341]: Table pour 2 h
                - group "Zone (facultatif)" [ref=f5e342]:
                  - button "Toutes les zones" [pressed] [ref=f5e343] [cursor=pointer]
                  - button "Salle climatisée" [ref=f5e346] [cursor=pointer]
                  - button "Terrasse" [ref=f5e351] [cursor=pointer]
                - status [ref=f5e356]
                - generic [ref=f5e357]:
                  - generic [ref=f5e358]:
                    - heading "Midi" [level=4] [ref=f5e359]
                    - list [ref=f5e360]:
                      - listitem [ref=f5e361]:
                        - button "12 h" [ref=f5e362] [cursor=pointer]
                      - listitem [ref=f5e364]:
                        - button "12 h 30" [ref=f5e365] [cursor=pointer]
                      - listitem [ref=f5e367]:
                        - button "13 h" [ref=f5e368] [cursor=pointer]
                  - generic [ref=f5e370]:
                    - heading "Soir" [level=4] [ref=f5e371]
                    - list [ref=f5e372]:
                      - listitem [ref=f5e373]:
                        - button "19 h" [ref=f5e374] [cursor=pointer]
                      - listitem [ref=f5e376]:
                        - button "19 h 30" [ref=f5e377] [cursor=pointer]
                      - listitem [ref=f5e379]:
                        - button "20 h" [pressed] [ref=f5e380] [cursor=pointer]
                      - listitem [ref=f5e384]:
                        - button "20 h 30" [ref=f5e385] [cursor=pointer]
                      - listitem [ref=f5e387]:
                        - button "21 h" [ref=f5e388] [cursor=pointer]
                      - listitem [ref=f5e390]:
                        - button "21 h 30" [ref=f5e391] [cursor=pointer]
              - region [ref=f5e393]:
                - heading "Votre table (facultatif)" [level=3] [ref=f5e395]:
                  - generic [aria-hidden] [ref=f5e396]: "4"
                  - text: Votre table (facultatif)
                - generic [ref=f5e397]:
                  - paragraph [ref=f5e398]:
                    - generic [ref=f5e404]: Touchez une table libre pour la choisir. Sans choix, l’établissement vous en attribue une qui convient.
                  - generic [ref=f5e405]:
                    - group "Plan de salle de La Terrasse du Plateau à 20 h" [ref=f5e406]:
                      - generic [ref=f5e407]:
                        - generic:
                          - generic "Salle climatisée"
                        - generic:
                          - generic "Terrasse"
                        - button "Table 1, 2 places, ne convient pas au nombre de personnes, Pour 2 personnes" [disabled] [ref=f5e408]:
                          - generic [aria-hidden] [ref=f5e410]:
                            - generic [ref=f5e411]: "1"
                            - generic [ref=f5e412]: "2"
                        - button "Table 2, 2 places, ne convient pas au nombre de personnes, Pour 2 personnes" [disabled] [ref=f5e418]:
                          - generic [aria-hidden] [ref=f5e420]:
                            - generic [ref=f5e421]: "2"
                            - generic [ref=f5e422]: "2"
                        - button "Table 3, 4 places, à partir de 2, déjà prise à cette heure, Déjà réservée à cette heure" [disabled] [ref=f5e428]:
                          - generic [aria-hidden] [ref=f5e430]:
                            - generic [ref=f5e431]: "3"
                            - generic [ref=f5e432]: Prise
                        - button "Table 4, 4 places, à partir de 2, libre, 4 places" [ref=f5e437] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e439]:
                            - generic [ref=f5e440]: "4"
                            - generic [ref=f5e441]: "4"
                        - button "Table 5, 6 places, à partir de 3, libre, 6 places" [ref=f5e447] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e449]:
                            - generic [ref=f5e450]: "5"
                            - generic [ref=f5e451]: "6"
                        - button "Table 6, 4 places, à partir de 2, libre, 4 places" [ref=f5e457] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e459]:
                            - generic [ref=f5e460]: "6"
                            - generic [ref=f5e461]: "4"
                        - button "Table 7, 6 places, à partir de 3, libre, 6 places" [ref=f5e467] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e469]:
                            - generic [ref=f5e470]: "7"
                            - generic [ref=f5e471]: "6"
                        - button "Table 8, 8 places, à partir de 4, libre, 8 places" [ref=f5e477] [cursor=pointer]:
                          - generic [aria-hidden] [ref=f5e479]:
                            - generic [ref=f5e480]: "8"
                            - generic [ref=f5e481]: "8"
                    - paragraph [ref=f5e487]: "Zones du plan : Salle climatisée, Terrasse"
                    - list "Légende du plan" [ref=f5e488]:
                      - listitem [ref=f5e489]:
                        - generic [ref=f5e491]: Libre
                      - listitem [ref=f5e492]:
                        - generic [ref=f5e494]: Votre choix
                      - listitem [ref=f5e495]:
                        - generic [ref=f5e497]: Déjà prise
                      - listitem [ref=f5e498]:
                        - generic [ref=f5e500]: Ne convient pas au groupe
                    - paragraph [ref=f5e501]: "Flèches : déplacer de 1 %. Majuscule et flèches : déplacer de 5 %. Touche R : tourner la table de 15 degrés."
                    - paragraph [ref=f5e502]
                  - paragraph [ref=f5e503]: Aucune table choisie
              - region [ref=f5e504]:
                - heading "Une demande particulière ?" [level=3] [ref=f5e506]:
                  - generic [aria-hidden] [ref=f5e507]: "5"
                  - text: Une demande particulière ?
                - generic [ref=f5e508]:
                  - generic [ref=f5e509]:
                    - generic [ref=f5e510]: Demande particulière (facultatif)
                    - generic [ref=f5e511]: 0 / 500
                  - textbox "Demande particulière (facultatif)" [ref=f5e512]:
                    - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                  - paragraph [ref=f5e513]: Transmise à l’établissement avec votre réservation.
              - generic [ref=f5e514]:
                - paragraph [ref=f5e515]:
                  - generic [ref=f5e520]: Samedi 19 décembre à 20 h · 4 personnes
                - generic [ref=f5e521]:
                  - status [ref=f5e522]: "Total à payer : 21 000 F CFA."
                  - generic [ref=f5e523]:
                    - generic [ref=f5e524]:
                      - term [ref=f5e525]: Acompte (4 personnes)
                      - definition [ref=f5e526]: 20 000 F CFA
                    - generic [ref=f5e527]:
                      - term [ref=f5e528]: Frais de service
                      - definition [ref=f5e529]: 1 000 F CFA
                    - generic [ref=f5e530]:
                      - term [ref=f5e531]: Total à payer
                      - definition [ref=f5e532]: 21 000 F CFA
                - paragraph [ref=f5e533]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement. Cet acompte, frais de service compris, est le seul paiement demandé ici pour réserver."
              - generic [ref=f5e534]:
                - button "Réserver et payer l’acompte" [ref=f5e535] [cursor=pointer]
                - paragraph [ref=f5e537]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
  - contentinfo [ref=f5e539]:
    - heading "Pied de page" [level=2] [ref=f5e540]
    - generic [ref=f5e541]:
      - generic [ref=f5e542]:
        - paragraph [ref=f5e543]: Event Village
        - paragraph [ref=f5e544]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e545]:
        - paragraph [ref=f5e546]: Sortir
        - list [ref=f5e547]:
          - listitem [ref=f5e548]:
            - link "Explorer" [ref=f5e549] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e550]:
            - link "Ce week-end" [ref=f5e551] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e552]:
            - link "Gratuits" [ref=f5e553] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e554]:
        - paragraph [ref=f5e555]: Réserver
        - list [ref=f5e556]:
          - listitem [ref=f5e557]:
            - link "Salles de fête" [ref=f5e558] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e559]:
            - link "Restaurants et tables" [ref=f5e560] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e561]:
        - paragraph [ref=f5e562]: Professionnels
        - list [ref=f5e563]:
          - listitem [ref=f5e564]:
            - link "Vendre mes billets" [ref=f5e565] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e566]:
            - link "Proposer ma salle" [ref=f5e567] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e568]:
        - paragraph [ref=f5e569]: Aide
        - list [ref=f5e570]:
          - listitem [ref=f5e571]:
            - link "Aide et contact" [ref=f5e572] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e574]:
            - link "Conditions" [ref=f5e575] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e576]:
            - link "Confidentialité" [ref=f5e577] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e578]:
            - link "Mentions légales" [ref=f5e579] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e580]:
      - generic [ref=f5e581]: © Event Village 2026
  - alert [ref=f5e582]
```

# Test source

```ts
  39  | ];
  40  | 
  41  | interface Size { width: number; height: number; paysage?: boolean }
  42  | 
  43  | function sizesFor(p: ResponsivePage, theme: ThemeKey): Size[] {
  44  |     const base: Size[] = RESPONSIVE_WIDTHS
  45  |         .filter((w) => theme === 'clair' || RESPONSIVE_CAPTURE_WIDTHS.includes(w.width))
  46  |         .map((w) => ({ width: w.width, height: w.height }));
  47  |     const land: Size[] = p.paysage ? RESPONSIVE_LANDSCAPE.map((w) => ({ width: w.width, height: w.height, paysage: true })) : [];
  48  |     return [...base, ...land];
  49  | }
  50  | 
  51  | /** Page stable : polices chargées, réseau au repos (plafond 3 s, noté sinon), deux images d'affichage. */
  52  | async function settle(page: Page, notes: string[], at: string): Promise<void> {
  53  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  54  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => { notes.push(`${at} : réseau jamais au repos en 3 s (attente plafonnée)`); });
  55  |     await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, { timeout: 5_000 })
  56  |         .catch(() => { notes.push(`${at} : images encore en chargement après 5 s`); });
  57  |     await page.evaluate(() => new Promise<void>((resolve) => { requestAnimationFrame(() => requestAnimationFrame(() => resolve())); }));
  58  | }
  59  | 
  60  | interface ResponsiveRecord {
  61  |     page: string;
  62  |     titre: string;
  63  |     groupe: string;
  64  |     role: CaptureRole;
  65  |     theme: ThemeKey;
  66  |     url: string | null;
  67  |     sizes: Array<{ size: string; blocking: string[]; warnings: string[]; capture: string | null }>;
  68  |     notes: string[];
  69  |     error: string | null;
  70  | }
  71  | 
  72  | for (const theme of THEMES) {
  73  |     const roles = Array.from(new Set(RESPONSIVE_PAGES.map((p) => p.role)));
  74  |     for (const role of roles) {
  75  |         test.describe(`${theme.key} · ${role}`, () => {
  76  |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  77  |             for (const p of RESPONSIVE_PAGES.filter((x) => x.role === role)) {
  78  |                 test(`${p.id} — ${p.titre}`, async ({ page, context, guard, servicesLock }) => {
  79  |                     test.setTimeout(240_000);
  80  |                     const record: ResponsiveRecord = { page: p.id, titre: p.titre, groupe: p.groupe, role, theme: theme.key, url: null, sizes: [], notes: [], error: null };
  81  |                     try {
  82  |                         // Lot 10b (lot 11b : salles et tables) : verrou des services avant tout chargement (attente ajoutée au délai du test)
  83  |                         await servicesLock.enter(p.services ? 'services' : 'autres');
  84  |                         if (servicesLock.waitedMs >= 1_000) record.notes.push(`attente du verrou des services : ${Math.round(servicesLock.waitedMs / 1000)} s`);
  85  |                         if (p.services) {
  86  |                             record.notes.push('page des services : interrupteurs features.halls_enabled et features.tables_enabled ouverts le temps du test (e2e/support/services-switch.ts)');
  87  |                             await keepHomeOutOfServicesWindow(page);
  88  |                         }
  89  |                         const demo: DemoIds | null = p.needsIds ? readDemoIds() : null;
  90  |                         record.url = p.path(demo);
  91  |                         guard.configure({ allowFailures: p.allowFailures ?? [], ignoreConsoleErrors: false });
  92  |                         if (p.fakeCamera) await context.addInitScript(installFakeCamera, { mode: fakeScanMode() });
  93  |                         // Lot stabilité (contrôle durable) : erreur d'hydratation de React (n° 418, 423, 425, « did not match ») =
  94  |                         // page en échec, avec son nom et la largeur (les autres erreurs de la page restent notées)
  95  |                         const hydration = watchHydration(page);
  96  |                         let hydrationSeen = 0;
  97  |                         // Sonde de diagnostic (e2e/support/hydration.ts) : endroit de l'écart, imprimé au journal en cas d'erreur
  98  |                         await installHydrationProbe(context);
  99  |                         for (const size of sizesFor(p, theme.key)) {
  100 |                             const at = size.paysage ? `${size.width}×${size.height} px (paysage)` : `${size.width} px`;
  101 |                             await page.setViewportSize({ width: size.width, height: size.height });
  102 |                             const response = await page.goto(record.url, { waitUntil: 'load' });
  103 |                             if (p.expectStatus !== undefined) expect(response?.status(), `statut HTTP de ${record.url}`).toBe(p.expectStatus);
  104 |                             if (p.ready) await p.ready(page);
  105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  106 |                             if (p.actions) await p.actions(page);
  107 |                             await settle(page, record.notes, at);
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH, references: p.references });
  109 |                             const blocking = checks.blocking.map((b) => (size.paysage ? b.replace(`${size.width} px`, at) : b));
  110 |                             // Finition 5 (point 1) : thème demandé vraiment affiché (classe dark et fond lus sur la page), bloquant
  111 |                             const themeIssue = themeProblem(await readTheme(page), theme.key, at);
  112 |                             if (themeIssue) blocking.push(themeIssue);
  113 |                             for (const h of hydration.since(hydrationSeen)) blocking.push(`erreur d'hydratation sur ${p.id} à ${at} : ${h}`);
  114 |                             if (hydration.since(hydrationSeen).length > 0) console.log(`[hydratation] sonde · ${p.id} · ${theme.key} · ${at}
  115 | ${formatProbe(await readProbe(page))}`);
  116 |                             hydrationSeen = hydration.mark();
  117 |                             let capture: string | null = null;
  118 |                             if (size.paysage || RESPONSIVE_CAPTURE_WIDTHS.includes(size.width)) {
  119 |                                 fs.mkdirSync(SHOTS, { recursive: true });
  120 |                                 capture = `${p.id}__${size.paysage ? `${size.width}x${size.height}` : size.width}__${theme.key}.jpg`;
  121 |                                 await page.screenshot({ path: path.join(SHOTS, capture), type: 'jpeg', quality: 80, animations: 'disabled', caret: 'hide', scale: 'css' });
  122 |                             }
  123 |                             record.sizes.push({ size: at, blocking, warnings: checks.warnings, capture });
  124 |                         }
  125 |                         // Erreur d'hydratation arrivée après le relevé de la dernière largeur : rattachée à celle-ci
  126 |                         const late = hydration.since(hydrationSeen);
  127 |                         const last = record.sizes[record.sizes.length - 1];
  128 |                         if (last) for (const h of late) last.blocking.push(`erreur d'hydratation sur ${p.id} (après le relevé de ${last.size}) : ${h}`);
  129 |                     } catch (err) {
  130 |                         record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  131 |                         throw err;
  132 |                     } finally {
  133 |                         // Erreurs de la page (console, requêtes) : notées, déjà bloquantes dans les captures
  134 |                         record.notes.push(...guard.blockingIssues().map((i) => `erreur de la page : ${i}`));
  135 |                         fs.mkdirSync(RESULTS, { recursive: true });
  136 |                         fs.writeFileSync(path.join(RESULTS, `${p.id}__${theme.key}.json`), `${JSON.stringify(record, null, 1)}\n`, 'utf8');
  137 |                     }
  138 |                     const blocking = record.sizes.flatMap((s) => s.blocking);
> 139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
      |                                                                                        ^ Error: contrôles responsive de tables-fiche-plan (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```