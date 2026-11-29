# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tables-creation — Création d’un établissement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-creation (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables-creation à 1440 px : exception sur /partner/tables/edition/nouveau : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f2e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f2e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e49]:
          - paragraph [ref=f2e50]: Outils
          - generic [ref=f2e51]:
            - link "Finances" [ref=f2e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e68] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e72] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e83] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e89]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e90] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e92]: MN
          - generic [ref=f2e93]:
            - generic [ref=f2e94]: Mariama Ndiaye
            - generic [ref=f2e95]: Partenaire
        - generic [ref=f2e96]:
          - button "Se déconnecter" [ref=f2e97] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e102] [cursor=pointer]
    - generic [ref=f2e110]:
      - banner [ref=f2e111]:
        - link "Rechercher un événement…" [ref=f2e113] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e118]:
          - button "Notifications, 37 non lues" [ref=f2e120] [cursor=pointer]:
            - generic [ref=f2e124]: "37"
          - button "Mariama Ndiaye" [ref=f2e126] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e127]: MN
      - main [ref=f2e129]:
        - generic [ref=f2e131]:
          - generic [ref=f2e132]:
            - link "Mes établissements" [ref=f2e134] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f2e140]:
              - heading "Ajouter un établissement" [level=1] [ref=f2e141]
              - paragraph [ref=f2e142]: "Décrivez le lieu, ses horaires et ses tables : vos clients réservent en quelques secondes."
          - generic [ref=f2e143]:
            - status [ref=f2e144]:
              - generic [ref=f2e149]:
                - paragraph [ref=f2e150]: L’établissement sera vérifié par l’équipe d’Event Village avant d’être visible.
                - generic [ref=f2e151]: Vous recevrez un message dès qu’il aura été examiné. Votre saisie est gardée sur cet appareil si vous quittez la page.
            - region [ref=f2e152]:
              - generic [ref=f2e154]:
                - generic [aria-hidden] [ref=f2e155]: "1"
                - generic [ref=f2e156]:
                  - heading "L’établissement" [level=2] [ref=f2e157]
                  - paragraph [ref=f2e158]: Ce que les clients voient en premier.
              - group "Genre" [ref=f2e159]:
                - generic [ref=f2e161]:
                  - generic [ref=f2e162] [cursor=pointer]:
                    - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f2e163]
                    - generic [ref=f2e164]:
                      - generic [ref=f2e165]: Restaurant
                      - generic [ref=f2e172]: Repas assis, déjeuner ou dîner.
                  - generic [ref=f2e173] [cursor=pointer]:
                    - radio "Bar Lounge, bar, rooftop, club." [ref=f2e174]
                    - generic [ref=f2e175]:
                      - generic [ref=f2e176]: Bar
                      - generic [ref=f2e180]: Lounge, bar, rooftop, club.
                  - generic [ref=f2e181] [cursor=pointer]:
                    - radio "Espace Terrasse, plage, espace privatisable." [ref=f2e182]
                    - generic [ref=f2e183]:
                      - generic [ref=f2e184]: Espace
                      - generic [ref=f2e189]: Terrasse, plage, espace privatisable.
              - generic [ref=f2e190]:
                - generic [ref=f2e192]:
                  - text: Nom*
                  - generic [ref=f2e193]: (obligatoire)
                - textbox "Nom (obligatoire)" [ref=f2e194]:
                  - /placeholder: "Par exemple : Le Lagon 1"
              - generic [ref=f2e195]:
                - generic [ref=f2e196]:
                  - generic [ref=f2e197]: Description
                  - generic [ref=f2e198]: 0 / 2000
                - textbox "Description" [ref=f2e199]:
                  - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
            - region [ref=f2e200]:
              - generic [ref=f2e202]:
                - generic [aria-hidden] [ref=f2e203]: "2"
                - generic [ref=f2e204]:
                  - heading "Adresse et position" [level=2] [ref=f2e205]
                  - paragraph [ref=f2e206]: Pour que les clients vous trouvent.
              - generic [ref=f2e207]:
                - generic [ref=f2e208]:
                  - generic [ref=f2e210]:
                    - text: Adresse*
                    - generic [ref=f2e211]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f2e212]:
                    - /placeholder: Rue, quartier, point de repère
                  - paragraph [ref=f2e213]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=f2e214]:
                  - generic [ref=f2e216]:
                    - text: Ville*
                    - generic [ref=f2e217]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f2e219] [cursor=pointer]:
                    - option "Choisir la ville" [disabled] [selected]
                    - option "Cap Skirring"
                    - option "Dakar"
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
              - group "Position sur la carte (obligatoire)" [ref=f2e220]:
                - generic [ref=f2e221]:
                  - text: Position sur la carte*
                  - generic [ref=f2e222]: (obligatoire)
                - paragraph [ref=f2e223]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                - generic [ref=f2e224]:
                  - search "Rechercher un lieu" [ref=f2e225]:
                    - generic [ref=f2e226]:
                      - generic [ref=f2e227]:
                        - generic [ref=f2e228]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=f2e230]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=f2e231] [cursor=pointer]
                    - generic [ref=f2e237]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=f2e239]:
                    - paragraph [ref=f2e240]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                    - button "Ma position" [ref=f2e241] [cursor=pointer]
                  - region "Carte du lieu" [ref=f2e248]:
                    - generic:
                      - generic [ref=f2e249]:
                        - button "Zoom avant" [ref=f2e250] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e251] [cursor=pointer]: −
                      - generic [ref=f2e252]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e253] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e254] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e255] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - generic [ref=f2e256]:
                    - generic [ref=f2e257]:
                      - generic [ref=f2e258]: Latitude
                      - textbox "Latitude" [ref=f2e260]:
                        - /placeholder: "Par exemple : 14.6937"
                    - generic [ref=f2e261]:
                      - generic [ref=f2e262]: Longitude
                      - textbox "Longitude" [ref=f2e264]:
                        - /placeholder: "Par exemple : -17.4441"
            - region [ref=f2e265]:
              - generic [ref=f2e267]:
                - generic [aria-hidden] [ref=f2e268]: "3"
                - generic [ref=f2e269]:
                  - heading "Photos" [level=2] [ref=f2e270]
                  - paragraph [ref=f2e271]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 0 sur 12."
              - generic [ref=f2e272]:
                - paragraph [ref=f2e273]
                - generic [ref=f2e274]:
                  - generic [ref=f2e275]:
                    - text: Ajouter une photo*
                    - generic [ref=f2e276]: (obligatoire)
                  - button "Ajouter une photo (obligatoire)" [ref=f2e277]
                  - generic [ref=f2e278] [cursor=pointer]: Choisir une image ou la déposer ici
                  - paragraph [ref=f2e285]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
            - region [ref=f2e286]:
              - generic [ref=f2e288]:
                - generic [aria-hidden] [ref=f2e289]: "4"
                - generic [ref=f2e290]:
                  - heading "Horaires" [level=2] [ref=f2e291]
                  - paragraph [ref=f2e292]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
              - list [ref=f2e295]:
                - listitem [ref=f2e296]:
                  - generic [ref=f2e298]:
                    - generic [ref=f2e299]:
                      - generic [ref=f2e300] [cursor=pointer]: Lundi
                      - paragraph [ref=f2e301]: 12 h à 23 h
                    - generic [ref=f2e302]:
                      - generic [aria-hidden] [ref=f2e303]: Activé
                      - switch "Lundi" [checked] [ref=f2e304] [cursor=pointer]
                  - generic [ref=f2e307]:
                    - generic [ref=f2e309]:
                      - generic [ref=f2e310]:
                        - generic [ref=f2e311]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e313]: 12:00
                      - generic [ref=f2e314]:
                        - generic [ref=f2e315]: Ferme à
                        - textbox "Ferme à" [ref=f2e317]: 23:00
                      - button "Retirer la plage 1 du lundi" [ref=f2e318] [cursor=pointer]
                    - generic [ref=f2e323]:
                      - button "Ajouter une plage" [ref=f2e324] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du lundi" [ref=f2e328] [cursor=pointer]:
                        - generic [ref=f2e333]: Copier sur tous les jours
                - listitem [ref=f2e334]:
                  - generic [ref=f2e336]:
                    - generic [ref=f2e337]:
                      - generic [ref=f2e338] [cursor=pointer]: Mardi
                      - paragraph [ref=f2e339]: 12 h à 23 h
                    - generic [ref=f2e340]:
                      - generic [aria-hidden] [ref=f2e341]: Activé
                      - switch "Mardi" [checked] [ref=f2e342] [cursor=pointer]
                  - generic [ref=f2e345]:
                    - generic [ref=f2e347]:
                      - generic [ref=f2e348]:
                        - generic [ref=f2e349]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e351]: 12:00
                      - generic [ref=f2e352]:
                        - generic [ref=f2e353]: Ferme à
                        - textbox "Ferme à" [ref=f2e355]: 23:00
                      - button "Retirer la plage 1 du mardi" [ref=f2e356] [cursor=pointer]
                    - generic [ref=f2e361]:
                      - button "Ajouter une plage" [ref=f2e362] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mardi" [ref=f2e366] [cursor=pointer]:
                        - generic [ref=f2e371]: Copier sur tous les jours
                - listitem [ref=f2e372]:
                  - generic [ref=f2e374]:
                    - generic [ref=f2e375]:
                      - generic [ref=f2e376] [cursor=pointer]: Mercredi
                      - paragraph [ref=f2e377]: 12 h à 23 h
                    - generic [ref=f2e378]:
                      - generic [aria-hidden] [ref=f2e379]: Activé
                      - switch "Mercredi" [checked] [ref=f2e380] [cursor=pointer]
                  - generic [ref=f2e383]:
                    - generic [ref=f2e385]:
                      - generic [ref=f2e386]:
                        - generic [ref=f2e387]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e389]: 12:00
                      - generic [ref=f2e390]:
                        - generic [ref=f2e391]: Ferme à
                        - textbox "Ferme à" [ref=f2e393]: 23:00
                      - button "Retirer la plage 1 du mercredi" [ref=f2e394] [cursor=pointer]
                    - generic [ref=f2e399]:
                      - button "Ajouter une plage" [ref=f2e400] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mercredi" [ref=f2e404] [cursor=pointer]:
                        - generic [ref=f2e409]: Copier sur tous les jours
                - listitem [ref=f2e410]:
                  - generic [ref=f2e412]:
                    - generic [ref=f2e413]:
                      - generic [ref=f2e414] [cursor=pointer]: Jeudi
                      - paragraph [ref=f2e415]: 12 h à 23 h
                    - generic [ref=f2e416]:
                      - generic [aria-hidden] [ref=f2e417]: Activé
                      - switch "Jeudi" [checked] [ref=f2e418] [cursor=pointer]
                  - generic [ref=f2e421]:
                    - generic [ref=f2e423]:
                      - generic [ref=f2e424]:
                        - generic [ref=f2e425]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e427]: 12:00
                      - generic [ref=f2e428]:
                        - generic [ref=f2e429]: Ferme à
                        - textbox "Ferme à" [ref=f2e431]: 23:00
                      - button "Retirer la plage 1 du jeudi" [ref=f2e432] [cursor=pointer]
                    - generic [ref=f2e437]:
                      - button "Ajouter une plage" [ref=f2e438] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du jeudi" [ref=f2e442] [cursor=pointer]:
                        - generic [ref=f2e447]: Copier sur tous les jours
                - listitem [ref=f2e448]:
                  - generic [ref=f2e450]:
                    - generic [ref=f2e451]:
                      - generic [ref=f2e452] [cursor=pointer]: Vendredi
                      - paragraph [ref=f2e453]: 12 h à 23 h
                    - generic [ref=f2e454]:
                      - generic [aria-hidden] [ref=f2e455]: Activé
                      - switch "Vendredi" [checked] [ref=f2e456] [cursor=pointer]
                  - generic [ref=f2e459]:
                    - generic [ref=f2e461]:
                      - generic [ref=f2e462]:
                        - generic [ref=f2e463]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e465]: 12:00
                      - generic [ref=f2e466]:
                        - generic [ref=f2e467]: Ferme à
                        - textbox "Ferme à" [ref=f2e469]: 23:00
                      - button "Retirer la plage 1 du vendredi" [ref=f2e470] [cursor=pointer]
                    - generic [ref=f2e475]:
                      - button "Ajouter une plage" [ref=f2e476] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du vendredi" [ref=f2e480] [cursor=pointer]:
                        - generic [ref=f2e485]: Copier sur tous les jours
                - listitem [ref=f2e486]:
                  - generic [ref=f2e488]:
                    - generic [ref=f2e489]:
                      - generic [ref=f2e490] [cursor=pointer]: Samedi
                      - paragraph [ref=f2e491]: 12 h à 23 h
                    - generic [ref=f2e492]:
                      - generic [aria-hidden] [ref=f2e493]: Activé
                      - switch "Samedi" [checked] [ref=f2e494] [cursor=pointer]
                  - generic [ref=f2e497]:
                    - generic [ref=f2e499]:
                      - generic [ref=f2e500]:
                        - generic [ref=f2e501]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e503]: 12:00
                      - generic [ref=f2e504]:
                        - generic [ref=f2e505]: Ferme à
                        - textbox "Ferme à" [ref=f2e507]: 23:00
                      - button "Retirer la plage 1 du samedi" [ref=f2e508] [cursor=pointer]
                    - generic [ref=f2e513]:
                      - button "Ajouter une plage" [ref=f2e514] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du samedi" [ref=f2e518] [cursor=pointer]:
                        - generic [ref=f2e523]: Copier sur tous les jours
                - listitem [ref=f2e524]:
                  - generic [ref=f2e526]:
                    - generic [ref=f2e527]:
                      - generic [ref=f2e528] [cursor=pointer]: Dimanche
                      - paragraph [ref=f2e529]: 12 h à 23 h
                    - generic [ref=f2e530]:
                      - generic [aria-hidden] [ref=f2e531]: Activé
                      - switch "Dimanche" [checked] [ref=f2e532] [cursor=pointer]
                  - generic [ref=f2e535]:
                    - generic [ref=f2e537]:
                      - generic [ref=f2e538]:
                        - generic [ref=f2e539]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e541]: 12:00
                      - generic [ref=f2e542]:
                        - generic [ref=f2e543]: Ferme à
                        - textbox "Ferme à" [ref=f2e545]: 23:00
                      - button "Retirer la plage 1 du dimanche" [ref=f2e546] [cursor=pointer]
                    - generic [ref=f2e551]:
                      - button "Ajouter une plage" [ref=f2e552] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du dimanche" [ref=f2e556] [cursor=pointer]:
                        - generic [ref=f2e561]: Copier sur tous les jours
            - region [ref=f2e562]:
              - generic [ref=f2e564]:
                - generic [aria-hidden] [ref=f2e565]: "5"
                - generic [ref=f2e566]:
                  - heading "Zones et tables" [level=2] [ref=f2e567]
                  - paragraph [ref=f2e568]: Les tables que vos clients peuvent réserver, avec leur nombre de places.
              - generic [ref=f2e570]:
                - generic [ref=f2e571]:
                  - generic [ref=f2e572]:
                    - heading "Zones (facultatif)" [level=3] [ref=f2e573]
                    - paragraph [ref=f2e574]: "Terrasse, salle, étage, coin VIP : le client peut choisir où s’asseoir."
                  - button "Ajouter une zone" [ref=f2e576] [cursor=pointer]
                - generic [ref=f2e580]:
                  - heading "Ajout rapide" [level=3] [ref=f2e581]
                  - paragraph [ref=f2e587]: Ajoutez plusieurs tables identiques d’un coup, numérotées à la suite.
                  - generic [ref=f2e588]:
                    - generic [ref=f2e589]:
                      - generic [ref=f2e590]: Tables
                      - textbox "Tables" [ref=f2e592]: "5"
                    - generic [ref=f2e593]:
                      - generic [ref=f2e594]: Places chacune
                      - textbox "Places chacune" [ref=f2e596]: "4"
                    - button "Ajouter 5 tables de 4" [ref=f2e597] [cursor=pointer]
                - generic [ref=f2e601]:
                  - generic [ref=f2e602]:
                    - heading "Tables" [level=3] [ref=f2e603]
                    - paragraph [ref=f2e604]: 1 table · 4 places
                  - list [ref=f2e610]:
                    - listitem [ref=f2e611]:
                      - generic [ref=f2e612]:
                        - generic [ref=f2e613]:
                          - generic [ref=f2e614]: Numéro
                          - textbox "Numéro" [ref=f2e616]: "1"
                        - generic [ref=f2e617]:
                          - generic [ref=f2e618]: Places
                          - textbox "Places" [ref=f2e620]: "4"
                        - generic [ref=f2e621]:
                          - generic [ref=f2e622]: Minimum
                          - textbox "Minimum" [ref=f2e624]:
                            - /placeholder: "1"
                        - button "Retirer la table 1" [ref=f2e626] [cursor=pointer]
                  - button "Ajouter une table" [ref=f2e632] [cursor=pointer]
                  - paragraph [ref=f2e636]: "« Minimum » : le plus petit groupe accepté à cette table (laissez vide pour 1). Vous pourrez placer les tables sur un plan de salle après la validation."
                - paragraph [ref=f2e637]
            - region [ref=f2e638]:
              - generic [ref=f2e640]:
                - generic [aria-hidden] [ref=f2e641]: "6"
                - generic [ref=f2e642]:
                  - heading "Réglages des réservations" [level=2] [ref=f2e643]
                  - paragraph [ref=f2e644]: Comment une demande devient une table gardée.
              - group "Confirmation" [ref=f2e645]:
                - generic [ref=f2e647]:
                  - generic [ref=f2e648] [cursor=pointer]:
                    - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f2e649]
                    - generic [ref=f2e650]:
                      - generic [ref=f2e651]: Confirmation immédiate
                      - generic [ref=f2e656]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                  - generic [ref=f2e657] [cursor=pointer]:
                    - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f2e658]
                    - generic [ref=f2e659]:
                      - generic [ref=f2e660]: J’accepte chaque demande
                      - generic [ref=f2e667]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
              - generic [ref=f2e668]:
                - generic [ref=f2e669]:
                  - generic [ref=f2e670]: Acompte par personne (F CFA)
                  - textbox "Acompte par personne (F CFA)" [ref=f2e672]:
                    - /placeholder: Vide = réservation gratuite
                  - paragraph [ref=f2e673]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                - generic [ref=f2e674]:
                  - generic [ref=f2e675]: Durée d’une réservation
                  - combobox "Durée d’une réservation" [ref=f2e678] [cursor=pointer]:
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
                  - paragraph [ref=f2e679]: Le temps pendant lequel la table est gardée pour un groupe.
              - paragraph [ref=f2e680]:
                - generic [ref=f2e684]: "Sans acompte, la réservation est gratuite pour le client. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
            - generic [ref=f2e685]:
              - link "Annuler" [ref=f2e686] [cursor=pointer]:
                - /url: /partner/tables
              - button "Envoyer en validation" [ref=f2e688] [cursor=pointer]
  - alert [ref=f2e694]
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
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH });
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-creation (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```