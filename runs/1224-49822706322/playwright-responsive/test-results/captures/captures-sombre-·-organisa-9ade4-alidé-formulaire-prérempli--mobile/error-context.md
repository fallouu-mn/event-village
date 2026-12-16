# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> org-tables-modification — Établissement — modification d’un établissement validé (formulaire prérempli)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de org-tables-modification__mobile__sombre.png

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
            - link "Retour à l’établissement" [ref=e46] [cursor=pointer]:
              - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
            - generic [ref=e52]:
              - generic [ref=e53]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=e56]
              - paragraph [ref=e57]: La Terrasse du Plateau
          - generic [ref=e58]:
            - navigation "Autres réglages de l’établissement" [ref=e59]:
              - link "Plan de salle Montré aux clients" [ref=e60] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/plan
                - generic [ref=e67]:
                  - generic [ref=e68]: Plan de salle
                  - generic [ref=e69]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=e72] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/fermetures
                - generic [ref=e78]:
                  - generic [ref=e79]: Fermetures exceptionnelles
                  - generic [ref=e80]: 1 à venir
            - generic [ref=e83]:
              - status [ref=e84]:
                - generic [ref=e89]:
                  - paragraph [ref=e90]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=e91]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=e92]:
                - generic [ref=e94]:
                  - generic [aria-hidden] [ref=e95]: "1"
                  - generic [ref=e96]:
                    - heading "L’établissement" [level=2] [ref=e97]
                    - paragraph [ref=e98]: Ce que les clients voient en premier.
                - group "Genre" [ref=e99]:
                  - generic [ref=e101]:
                    - generic [ref=e102] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=e103]
                      - generic [ref=e104]:
                        - generic [ref=e105]: Restaurant
                        - generic [ref=e112]: Repas assis, déjeuner ou dîner.
                    - generic [ref=e113] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=e114]
                      - generic [ref=e115]:
                        - generic [ref=e116]: Bar
                        - generic [ref=e120]: Lounge, bar, rooftop, club.
                    - generic [ref=e121] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=e122]
                      - generic [ref=e123]:
                        - generic [ref=e124]: Espace
                        - generic [ref=e129]: Terrasse, plage, espace privatisable.
                - generic [ref=e130]:
                  - generic [ref=e132]:
                    - text: Nom*
                    - generic [ref=e133]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=e134]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=e135]:
                  - generic [ref=e136]:
                    - generic [ref=e137]: Description
                    - generic [ref=e138]: 180 / 2000
                  - textbox "Description" [ref=e139]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=e140]:
                - generic [ref=e142]:
                  - generic [aria-hidden] [ref=e143]: "2"
                  - generic [ref=e144]:
                    - heading "Adresse et position" [level=2] [ref=e145]
                    - paragraph [ref=e146]: Pour que les clients vous trouvent.
                - generic [ref=e147]:
                  - generic [ref=e148]:
                    - generic [ref=e150]:
                      - text: Adresse*
                      - generic [ref=e151]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=e152]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=e153]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=e154]:
                    - generic [ref=e156]:
                      - text: Ville*
                      - generic [ref=e157]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=e159] [cursor=pointer]:
                      - option "Choisir la ville" [disabled]
                      - option "Cap Skirring"
                      - option "Dakar" [selected]
                      - option "Diamniadio"
                      - option "Diourbel"
                      - option "Fatick"
                      - option "Guédiawaye"
                      - option "Joal-Fadiouth"
                      - option "Kaffrine"
                      - option "Kaolack"
                      - option "Kédougou"
                      - option "Kolda"
                      - option "Louga"
                      - option "Matam"
                      - option "Mbacké"
                      - option "Mbour"
                      - option "Pikine"
                      - option "Richard-Toll"
                      - option "Rufisque"
                      - option "Saint-Louis"
                      - option "Saly"
                      - option "Sédhiou"
                      - option "Tambacounda"
                      - option "Thiès"
                      - option "Tivaouane"
                      - option "Touba"
                      - option "Ziguinchor"
                      - option "Autre ville"
                - group "Position sur la carte (obligatoire)" [ref=e160]:
                  - generic [ref=e161]:
                    - text: Position sur la carte*
                    - generic [ref=e162]: (obligatoire)
                  - paragraph [ref=e163]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=e164]:
                    - search "Rechercher un lieu" [ref=e165]:
                      - generic [ref=e166]:
                        - generic [ref=e167]:
                          - generic [ref=e168]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=e170]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=e171] [cursor=pointer]
                      - generic [ref=e177]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=e179]:
                      - paragraph [ref=e180]: Touchez la carte pour placer le repère à l’entrée du lieu. Un doigt fait défiler la page ; deux doigts, ou « Déplacer la carte », déplacent la carte.
                      - button "Ma position" [ref=e181] [cursor=pointer]
                    - generic [ref=e187]:
                      - region "Carte du lieu" [ref=e188]:
                        - img "Repère de la position du lieu" [ref=e189] [cursor=pointer]
                        - generic:
                          - generic [ref=e190]:
                            - button "Zoom avant" [ref=e191] [cursor=pointer]: +
                            - button "Zoom arrière" [ref=e192] [cursor=pointer]: −
                          - generic [ref=e193]:
                            - text: ©
                            - link "Stadia Maps" [ref=e194] [cursor=pointer]:
                              - /url: https://stadiamaps.com/
                            - text: ©
                            - link "OpenMapTiles" [ref=e195] [cursor=pointer]:
                              - /url: https://openmaptiles.org/
                            - text: ©
                            - link "contributeurs OpenStreetMap" [ref=e196] [cursor=pointer]:
                              - /url: https://www.openstreetmap.org/copyright
                      - button "Déplacer la carte" [ref=e197] [cursor=pointer]
                    - generic [ref=e205]:
                      - generic [ref=e206]:
                        - generic [ref=e207]: Latitude
                        - textbox "Latitude" [ref=e209]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=e210]:
                        - generic [ref=e211]: Longitude
                        - textbox "Longitude" [ref=e213]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=e214]:
                      - generic [ref=e218]: Position choisie
              - region [ref=e219]:
                - generic [ref=e221]:
                  - generic [aria-hidden] [ref=e222]: "3"
                  - generic [ref=e223]:
                    - heading "Photos" [level=2] [ref=e224]
                    - paragraph [ref=e225]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=e226]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=e227]:
                    - listitem [ref=e228]:
                      - generic [ref=e229]:
                        - img "Photo de couverture de l’établissement" [ref=e230]
                        - generic [ref=e231]: Couverture
                      - generic [ref=e232]:
                        - generic [ref=e233]: "1"
                        - generic [ref=e234]:
                          - button "Placer la photo 1 avant" [disabled] [ref=e235]
                          - button "Placer la photo 1 après" [ref=e239] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=e243] [cursor=pointer]
                    - listitem [ref=e248]:
                      - img "Photo 2 de l’établissement" [ref=e250]
                      - generic [ref=e251]:
                        - generic [ref=e252]: "2"
                        - generic [ref=e253]:
                          - button "Placer la photo 2 avant" [ref=e254] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=e258]
                          - button "Retirer la photo 2" [ref=e262] [cursor=pointer]
                  - paragraph [ref=e267]
                  - generic [ref=e268]:
                    - generic [ref=e269]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=e270]
                    - generic [ref=e271] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=e278]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=e279]:
                - generic [ref=e281]:
                  - generic [aria-hidden] [ref=e282]: "4"
                  - generic [ref=e283]:
                    - heading "Horaires" [level=2] [ref=e284]
                    - paragraph [ref=e285]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=e288]:
                  - listitem [ref=e289]:
                    - generic [ref=e291]:
                      - generic [ref=e292]:
                        - generic [ref=e293] [cursor=pointer]: Lundi
                        - paragraph [ref=e294]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e295]:
                        - generic [aria-hidden] [ref=e296]: Activé
                        - switch "Lundi" [checked] [ref=e297] [cursor=pointer]
                    - generic [ref=e299]:
                      - generic [ref=e301]:
                        - generic [ref=e302]:
                          - generic [ref=e303]: Ouvre à
                          - textbox "Ouvre à" [ref=e305]: 12:00
                        - generic [ref=e306]:
                          - generic [ref=e307]: Ferme à
                          - textbox "Ferme à" [ref=e309]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=e310] [cursor=pointer]
                      - generic [ref=e316]:
                        - generic [ref=e317]:
                          - generic [ref=e318]: Ouvre à
                          - textbox "Ouvre à" [ref=e320]: 19:00
                        - generic [ref=e321]:
                          - generic [ref=e322]: Ferme à
                          - textbox "Ferme à" [ref=e324]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=e325] [cursor=pointer]
                      - generic [ref=e330]:
                        - button "Ajouter une plage" [ref=e331] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=e335] [cursor=pointer]:
                          - generic [ref=e340]: Copier sur tous les jours
                  - listitem [ref=e341]:
                    - generic [ref=e343]:
                      - generic [ref=e344]:
                        - generic [ref=e345] [cursor=pointer]: Mardi
                        - paragraph [ref=e346]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e347]:
                        - generic [aria-hidden] [ref=e348]: Activé
                        - switch "Mardi" [checked] [ref=e349] [cursor=pointer]
                    - generic [ref=e351]:
                      - generic [ref=e353]:
                        - generic [ref=e354]:
                          - generic [ref=e355]: Ouvre à
                          - textbox "Ouvre à" [ref=e357]: 12:00
                        - generic [ref=e358]:
                          - generic [ref=e359]: Ferme à
                          - textbox "Ferme à" [ref=e361]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=e362] [cursor=pointer]
                      - generic [ref=e368]:
                        - generic [ref=e369]:
                          - generic [ref=e370]: Ouvre à
                          - textbox "Ouvre à" [ref=e372]: 19:00
                        - generic [ref=e373]:
                          - generic [ref=e374]: Ferme à
                          - textbox "Ferme à" [ref=e376]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=e377] [cursor=pointer]
                      - generic [ref=e382]:
                        - button "Ajouter une plage" [ref=e383] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=e387] [cursor=pointer]:
                          - generic [ref=e392]: Copier sur tous les jours
                  - listitem [ref=e393]:
                    - generic [ref=e395]:
                      - generic [ref=e396]:
                        - generic [ref=e397] [cursor=pointer]: Mercredi
                        - paragraph [ref=e398]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e399]:
                        - generic [aria-hidden] [ref=e400]: Activé
                        - switch "Mercredi" [checked] [ref=e401] [cursor=pointer]
                    - generic [ref=e403]:
                      - generic [ref=e405]:
                        - generic [ref=e406]:
                          - generic [ref=e407]: Ouvre à
                          - textbox "Ouvre à" [ref=e409]: 12:00
                        - generic [ref=e410]:
                          - generic [ref=e411]: Ferme à
                          - textbox "Ferme à" [ref=e413]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=e414] [cursor=pointer]
                      - generic [ref=e420]:
                        - generic [ref=e421]:
                          - generic [ref=e422]: Ouvre à
                          - textbox "Ouvre à" [ref=e424]: 19:00
                        - generic [ref=e425]:
                          - generic [ref=e426]: Ferme à
                          - textbox "Ferme à" [ref=e428]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=e429] [cursor=pointer]
                      - generic [ref=e434]:
                        - button "Ajouter une plage" [ref=e435] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=e439] [cursor=pointer]:
                          - generic [ref=e444]: Copier sur tous les jours
                  - listitem [ref=e445]:
                    - generic [ref=e447]:
                      - generic [ref=e448]:
                        - generic [ref=e449] [cursor=pointer]: Jeudi
                        - paragraph [ref=e450]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e451]:
                        - generic [aria-hidden] [ref=e452]: Activé
                        - switch "Jeudi" [checked] [ref=e453] [cursor=pointer]
                    - generic [ref=e455]:
                      - generic [ref=e457]:
                        - generic [ref=e458]:
                          - generic [ref=e459]: Ouvre à
                          - textbox "Ouvre à" [ref=e461]: 12:00
                        - generic [ref=e462]:
                          - generic [ref=e463]: Ferme à
                          - textbox "Ferme à" [ref=e465]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=e466] [cursor=pointer]
                      - generic [ref=e472]:
                        - generic [ref=e473]:
                          - generic [ref=e474]: Ouvre à
                          - textbox "Ouvre à" [ref=e476]: 19:00
                        - generic [ref=e477]:
                          - generic [ref=e478]: Ferme à
                          - textbox "Ferme à" [ref=e480]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=e481] [cursor=pointer]
                      - generic [ref=e486]:
                        - button "Ajouter une plage" [ref=e487] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=e491] [cursor=pointer]:
                          - generic [ref=e496]: Copier sur tous les jours
                  - listitem [ref=e497]:
                    - generic [ref=e499]:
                      - generic [ref=e500]:
                        - generic [ref=e501] [cursor=pointer]: Vendredi
                        - paragraph [ref=e502]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e503]:
                        - generic [aria-hidden] [ref=e504]: Activé
                        - switch "Vendredi" [checked] [ref=e505] [cursor=pointer]
                    - generic [ref=e507]:
                      - generic [ref=e509]:
                        - generic [ref=e510]:
                          - generic [ref=e511]: Ouvre à
                          - textbox "Ouvre à" [ref=e513]: 12:00
                        - generic [ref=e514]:
                          - generic [ref=e515]: Ferme à
                          - textbox "Ferme à" [ref=e517]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=e518] [cursor=pointer]
                      - generic [ref=e524]:
                        - generic [ref=e525]:
                          - generic [ref=e526]: Ouvre à
                          - textbox "Ouvre à" [ref=e528]: 19:00
                        - generic [ref=e529]:
                          - generic [ref=e530]: Ferme à
                          - textbox "Ferme à" [ref=e532]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=e533] [cursor=pointer]
                      - generic [ref=e538]:
                        - button "Ajouter une plage" [ref=e539] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=e543] [cursor=pointer]:
                          - generic [ref=e548]: Copier sur tous les jours
                  - listitem [ref=e549]:
                    - generic [ref=e551]:
                      - generic [ref=e552]:
                        - generic [ref=e553] [cursor=pointer]: Samedi
                        - paragraph [ref=e554]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e555]:
                        - generic [aria-hidden] [ref=e556]: Activé
                        - switch "Samedi" [checked] [ref=e557] [cursor=pointer]
                    - generic [ref=e559]:
                      - generic [ref=e561]:
                        - generic [ref=e562]:
                          - generic [ref=e563]: Ouvre à
                          - textbox "Ouvre à" [ref=e565]: 12:00
                        - generic [ref=e566]:
                          - generic [ref=e567]: Ferme à
                          - textbox "Ferme à" [ref=e569]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=e570] [cursor=pointer]
                      - generic [ref=e576]:
                        - generic [ref=e577]:
                          - generic [ref=e578]: Ouvre à
                          - textbox "Ouvre à" [ref=e580]: 19:00
                        - generic [ref=e581]:
                          - generic [ref=e582]: Ferme à
                          - textbox "Ferme à" [ref=e584]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=e585] [cursor=pointer]
                      - generic [ref=e590]:
                        - button "Ajouter une plage" [ref=e591] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=e595] [cursor=pointer]:
                          - generic [ref=e600]: Copier sur tous les jours
                  - listitem [ref=e601]:
                    - generic [ref=e603]:
                      - generic [ref=e604]:
                        - generic [ref=e605] [cursor=pointer]: Dimanche
                        - paragraph [ref=e606]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=e607]:
                        - generic [aria-hidden] [ref=e608]: Activé
                        - switch "Dimanche" [checked] [ref=e609] [cursor=pointer]
                    - generic [ref=e611]:
                      - generic [ref=e613]:
                        - generic [ref=e614]:
                          - generic [ref=e615]: Ouvre à
                          - textbox "Ouvre à" [ref=e617]: 12:00
                        - generic [ref=e618]:
                          - generic [ref=e619]: Ferme à
                          - textbox "Ferme à" [ref=e621]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=e622] [cursor=pointer]
                      - generic [ref=e628]:
                        - generic [ref=e629]:
                          - generic [ref=e630]: Ouvre à
                          - textbox "Ouvre à" [ref=e632]: 19:00
                        - generic [ref=e633]:
                          - generic [ref=e634]: Ferme à
                          - textbox "Ferme à" [ref=e636]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=e637] [cursor=pointer]
                      - generic [ref=e642]:
                        - button "Ajouter une plage" [ref=e643] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=e647] [cursor=pointer]:
                          - generic [ref=e652]: Copier sur tous les jours
              - region [ref=e653]:
                - generic [ref=e655]:
                  - generic [aria-hidden] [ref=e656]: "5"
                  - generic [ref=e657]:
                    - heading "Réglages des réservations" [level=2] [ref=e658]
                    - paragraph [ref=e659]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=e660]:
                  - generic [ref=e662]:
                    - generic [ref=e663] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=e664]
                      - generic [ref=e665]:
                        - generic [ref=e666]: Confirmation immédiate
                        - generic [ref=e671]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=e672] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=e673]
                      - generic [ref=e674]:
                        - generic [ref=e675]: J’accepte chaque demande
                        - generic [ref=e682]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=e683]:
                  - generic [ref=e684]:
                    - generic [ref=e685]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=e687]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=e688]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=e689]:
                    - generic [ref=e690]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=e693] [cursor=pointer]:
                      - 'option "Durée habituelle d’Event Village : 2 h" [selected]'
                      - option "30 min"
                      - option "45 min"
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
                    - paragraph [ref=e694]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=e695]:
                  - generic [ref=e699]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=e700]:
                - link "Annuler" [ref=e701] [cursor=pointer]:
                  - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                - button "Aucune modification" [disabled] [ref=e703]
            - region [ref=e710]:
              - generic [ref=e712]:
                - generic [aria-hidden] [ref=e713]: "6"
                - generic [ref=e714]:
                  - heading "Zones et tables" [level=2] [ref=e715]
                  - paragraph [ref=e716]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=e717]:
                - generic [ref=e718]:
                  - generic [ref=e719]:
                    - heading "Zones" [level=3] [ref=e720]
                    - paragraph [ref=e721]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=e722]:
                    - listitem [ref=e723]:
                      - generic [ref=e724]:
                        - generic [ref=e725]:
                          - generic [ref=e726]: Nom de la zone
                          - textbox "Nom de la zone" [ref=e728]: Salle climatisée
                        - generic [ref=e729]:
                          - button "Désactiver la zone Salle climatisée" [ref=e730] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=e737] [cursor=pointer]
                    - listitem [ref=e742]:
                      - generic [ref=e743]:
                        - generic [ref=e744]:
                          - generic [ref=e745]: Nom de la zone
                          - textbox "Nom de la zone" [ref=e747]: Terrasse
                        - generic [ref=e748]:
                          - button "Désactiver la zone Terrasse" [ref=e749] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=e756] [cursor=pointer]
                  - generic [ref=e761]:
                    - generic [ref=e762]:
                      - generic [ref=e763]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=e765]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=e766] [cursor=pointer]
                - generic [ref=e770]:
                  - generic [ref=e771]:
                    - heading "Tables" [level=3] [ref=e772]
                    - paragraph [ref=e773]: 8 tables proposées · 36 places
                  - list [ref=e779]:
                    - listitem [ref=e780]:
                      - generic [ref=e781]:
                        - generic [ref=e782]:
                          - generic [ref=e783]: Numéro
                          - textbox "Numéro" [ref=e785]: "1"
                        - generic [ref=e786]:
                          - generic [ref=e787]: Places
                          - textbox "Places" [ref=e789]: "2"
                        - generic [ref=e790]:
                          - generic [ref=e791]: Minimum
                          - textbox "Minimum" [ref=e793]:
                            - /placeholder: "1"
                        - generic [ref=e794]:
                          - generic [ref=e795]: Zone
                          - combobox "Zone" [ref=e798] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=e799]:
                          - button "Désactiver la table 1" [ref=e800] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=e807] [cursor=pointer]
                    - listitem [ref=e812]:
                      - generic [ref=e813]:
                        - generic [ref=e814]:
                          - generic [ref=e815]: Numéro
                          - textbox "Numéro" [ref=e817]: "2"
                        - generic [ref=e818]:
                          - generic [ref=e819]: Places
                          - textbox "Places" [ref=e821]: "2"
                        - generic [ref=e822]:
                          - generic [ref=e823]: Minimum
                          - textbox "Minimum" [ref=e825]:
                            - /placeholder: "1"
                        - generic [ref=e826]:
                          - generic [ref=e827]: Zone
                          - combobox "Zone" [ref=e830] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=e831]:
                          - button "Désactiver la table 2" [ref=e832] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=e839] [cursor=pointer]
                    - listitem [ref=e844]:
                      - generic [ref=e845]:
                        - generic [ref=e846]:
                          - generic [ref=e847]: Numéro
                          - textbox "Numéro" [ref=e849]: "3"
                        - generic [ref=e850]:
                          - generic [ref=e851]: Places
                          - textbox "Places" [ref=e853]: "4"
                        - generic [ref=e854]:
                          - generic [ref=e855]: Minimum
                          - textbox "Minimum" [ref=e857]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=e858]:
                          - generic [ref=e859]: Zone
                          - combobox "Zone" [ref=e862] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=e863]:
                          - button "Désactiver la table 3" [ref=e864] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=e871] [cursor=pointer]
                    - listitem [ref=e876]:
                      - generic [ref=e877]:
                        - generic [ref=e878]:
                          - generic [ref=e879]: Numéro
                          - textbox "Numéro" [ref=e881]: "4"
                        - generic [ref=e882]:
                          - generic [ref=e883]: Places
                          - textbox "Places" [ref=e885]: "4"
                        - generic [ref=e886]:
                          - generic [ref=e887]: Minimum
                          - textbox "Minimum" [ref=e889]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=e890]:
                          - generic [ref=e891]: Zone
                          - combobox "Zone" [ref=e894] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=e895]:
                          - button "Désactiver la table 4" [ref=e896] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=e903] [cursor=pointer]
                    - listitem [ref=e908]:
                      - generic [ref=e909]:
                        - generic [ref=e910]:
                          - generic [ref=e911]: Numéro
                          - textbox "Numéro" [ref=e913]: "5"
                        - generic [ref=e914]:
                          - generic [ref=e915]: Places
                          - textbox "Places" [ref=e917]: "6"
                        - generic [ref=e918]:
                          - generic [ref=e919]: Minimum
                          - textbox "Minimum" [ref=e921]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=e922]:
                          - generic [ref=e923]: Zone
                          - combobox "Zone" [ref=e926] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=e927]:
                          - button "Désactiver la table 5" [ref=e928] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=e935] [cursor=pointer]
                    - listitem [ref=e940]:
                      - generic [ref=e941]:
                        - generic [ref=e942]:
                          - generic [ref=e943]: Numéro
                          - textbox "Numéro" [ref=e945]: "6"
                        - generic [ref=e946]:
                          - generic [ref=e947]: Places
                          - textbox "Places" [ref=e949]: "4"
                        - generic [ref=e950]:
                          - generic [ref=e951]: Minimum
                          - textbox "Minimum" [ref=e953]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=e954]:
                          - generic [ref=e955]: Zone
                          - combobox "Zone" [ref=e958] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=e959]:
                          - button "Désactiver la table 6" [ref=e960] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=e967] [cursor=pointer]
                    - listitem [ref=e972]:
                      - generic [ref=e973]:
                        - generic [ref=e974]:
                          - generic [ref=e975]: Numéro
                          - textbox "Numéro" [ref=e977]: "7"
                        - generic [ref=e978]:
                          - generic [ref=e979]: Places
                          - textbox "Places" [ref=e981]: "6"
                        - generic [ref=e982]:
                          - generic [ref=e983]: Minimum
                          - textbox "Minimum" [ref=e985]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=e986]:
                          - generic [ref=e987]: Zone
                          - combobox "Zone" [ref=e990] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=e991]:
                          - button "Désactiver la table 7" [ref=e992] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=e999] [cursor=pointer]
                    - listitem [ref=e1004]:
                      - generic [ref=e1005]:
                        - generic [ref=e1006]:
                          - generic [ref=e1007]: Numéro
                          - textbox "Numéro" [ref=e1009]: "8"
                        - generic [ref=e1010]:
                          - generic [ref=e1011]: Places
                          - textbox "Places" [ref=e1013]: "8"
                        - generic [ref=e1014]:
                          - generic [ref=e1015]: Minimum
                          - textbox "Minimum" [ref=e1017]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=e1018]:
                          - generic [ref=e1019]: Zone
                          - combobox "Zone" [ref=e1022] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=e1023]:
                          - button "Désactiver la table 8" [ref=e1024] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=e1031] [cursor=pointer]
                  - generic [ref=e1036]:
                    - heading "Ajouter une table" [level=4] [ref=e1037]
                    - generic [ref=e1038]:
                      - generic [ref=e1039]:
                        - generic [ref=e1040]: Numéro
                        - textbox "Numéro" [ref=e1042]:
                          - /placeholder: "9"
                      - generic [ref=e1043]:
                        - generic [ref=e1044]: Places
                        - textbox "Places" [ref=e1046]: "4"
                      - generic [ref=e1047]:
                        - generic [ref=e1048]: Minimum
                        - textbox "Minimum" [ref=e1050]:
                          - /placeholder: "1"
                      - generic [ref=e1051]:
                        - generic [ref=e1052]: Zone
                        - combobox "Zone" [ref=e1055] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=e1056] [cursor=pointer]
                    - generic [ref=e1060]:
                      - paragraph [ref=e1061]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=e1067]:
                        - generic [ref=e1068]:
                          - generic [ref=e1069]: Tables
                          - textbox "Tables" [ref=e1071]: "5"
                        - generic [ref=e1072]:
                          - generic [ref=e1073]: Places chacune
                          - textbox "Places chacune" [ref=e1075]: "4"
                        - button "Ajouter 5 tables de 4" [ref=e1076] [cursor=pointer]
                      - paragraph [ref=e1080]
    - navigation "Navigation rapide":
      - generic [ref=e1081]:
        - link "Accueil" [ref=e1082] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e1089] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e1093] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e1101] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e1105] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e1110]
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
      |                                                                   ^ Error: contrôles bloquants de org-tables-modification__mobile__sombre.png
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