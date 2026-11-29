# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables-modification — Modification d’un établissement validé
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-modification (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-tables-modification à 768 px : exception sur /partner/tables/edition/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7 : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Salles de fête" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/halls
            - link "Tables" [ref=f5e37] [cursor=pointer]:
              - /url: /partner/tables
            - link "Équipe" [ref=f5e42] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e49]:
          - paragraph [ref=f5e50]: Outils
          - generic [ref=f5e51]:
            - link "Finances" [ref=f5e52] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e56] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e68] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e72] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e83] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e89]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e90] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e92]: MN
          - generic [ref=f5e93]:
            - generic [ref=f5e94]: Mariama Ndiaye
            - generic [ref=f5e95]: Partenaire
        - generic [ref=f5e96]:
          - button "Se déconnecter" [ref=f5e97] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e102] [cursor=pointer]
    - generic [ref=f5e106]:
      - banner [ref=f5e107]:
        - link "Rechercher un événement…" [ref=f5e109] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e114]:
          - button "Notifications, 37 non lues" [ref=f5e116] [cursor=pointer]:
            - generic [ref=f5e120]: "37"
          - button "Mariama Ndiaye" [ref=f5e122] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e123]: MN
      - main [ref=f5e125]:
        - generic [ref=f5e127]:
          - generic [ref=f5e128]:
            - link "Retour à l’établissement" [ref=f5e130] [cursor=pointer]:
              - /url: /partner/tables/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
            - generic [ref=f5e136]:
              - generic [ref=f5e137]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f5e140]
              - paragraph [ref=f5e141]: La Terrasse du Plateau
          - generic [ref=f5e142]:
            - navigation "Autres réglages de l’établissement" [ref=f5e143]:
              - link "Plan de salle Montré aux clients" [ref=f5e144] [cursor=pointer]:
                - /url: /partner/tables/edition/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7/plan
                - generic [ref=f5e151]:
                  - generic [ref=f5e152]: Plan de salle
                  - generic [ref=f5e153]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f5e156] [cursor=pointer]:
                - /url: /partner/tables/edition/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7/fermetures
                - generic [ref=f5e162]:
                  - generic [ref=f5e163]: Fermetures exceptionnelles
                  - generic [ref=f5e164]: 1 à venir
            - generic [ref=f5e167]:
              - status [ref=f5e168]:
                - generic [ref=f5e173]:
                  - paragraph [ref=f5e174]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f5e175]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f5e176]:
                - generic [ref=f5e178]:
                  - generic [aria-hidden] [ref=f5e179]: "1"
                  - generic [ref=f5e180]:
                    - heading "L’établissement" [level=2] [ref=f5e181]
                    - paragraph [ref=f5e182]: Ce que les clients voient en premier.
                - group "Genre" [ref=f5e183]:
                  - generic [ref=f5e185]:
                    - generic [ref=f5e186] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f5e187]
                      - generic [ref=f5e188]:
                        - generic [ref=f5e189]: Restaurant
                        - generic [ref=f5e196]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f5e197] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f5e198]
                      - generic [ref=f5e199]:
                        - generic [ref=f5e200]: Bar
                        - generic [ref=f5e204]: Lounge, bar, rooftop, club.
                    - generic [ref=f5e205] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f5e206]
                      - generic [ref=f5e207]:
                        - generic [ref=f5e208]: Espace
                        - generic [ref=f5e213]: Terrasse, plage, espace privatisable.
                - generic [ref=f5e214]:
                  - generic [ref=f5e216]:
                    - text: Nom*
                    - generic [ref=f5e217]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f5e218]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f5e219]:
                  - generic [ref=f5e220]:
                    - generic [ref=f5e221]: Description
                    - generic [ref=f5e222]: 180 / 2000
                  - textbox "Description" [ref=f5e223]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f5e224]:
                - generic [ref=f5e226]:
                  - generic [aria-hidden] [ref=f5e227]: "2"
                  - generic [ref=f5e228]:
                    - heading "Adresse et position" [level=2] [ref=f5e229]
                    - paragraph [ref=f5e230]: Pour que les clients vous trouvent.
                - generic [ref=f5e231]:
                  - generic [ref=f5e232]:
                    - generic [ref=f5e234]:
                      - text: Adresse*
                      - generic [ref=f5e235]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f5e236]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f5e237]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f5e238]:
                    - generic [ref=f5e240]:
                      - text: Ville*
                      - generic [ref=f5e241]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f5e243] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f5e244]:
                  - generic [ref=f5e245]:
                    - text: Position sur la carte*
                    - generic [ref=f5e246]: (obligatoire)
                  - paragraph [ref=f5e247]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f5e248]:
                    - search "Rechercher un lieu" [ref=f5e249]:
                      - generic [ref=f5e250]:
                        - generic [ref=f5e251]:
                          - generic [ref=f5e252]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f5e254]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f5e255] [cursor=pointer]
                      - generic [ref=f5e261]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f5e263]:
                      - paragraph [ref=f5e264]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f5e265] [cursor=pointer]
                    - region "Carte du lieu" [ref=f5e272]:
                      - img "Repère de la position du lieu" [ref=f5e273] [cursor=pointer]
                      - generic:
                        - generic [ref=f5e274]:
                          - button "Zoom avant" [ref=f5e275] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f5e276] [cursor=pointer]: −
                        - generic [ref=f5e277]:
                          - text: ©
                          - link "Stadia Maps" [ref=f5e278] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f5e279] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f5e280] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f5e281]:
                      - generic [ref=f5e282]:
                        - generic [ref=f5e283]: Latitude
                        - textbox "Latitude" [ref=f5e285]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f5e286]:
                        - generic [ref=f5e287]: Longitude
                        - textbox "Longitude" [ref=f5e289]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f5e290]:
                      - generic [ref=f5e294]: Position choisie
              - region [ref=f5e295]:
                - generic [ref=f5e297]:
                  - generic [aria-hidden] [ref=f5e298]: "3"
                  - generic [ref=f5e299]:
                    - heading "Photos" [level=2] [ref=f5e300]
                    - paragraph [ref=f5e301]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f5e302]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f5e303]:
                    - listitem [ref=f5e304]:
                      - generic [ref=f5e305]:
                        - img "Photo de couverture de l’établissement" [ref=f5e306]
                        - generic [ref=f5e307]: Couverture
                      - generic [ref=f5e308]:
                        - generic [ref=f5e309]: "1"
                        - generic [ref=f5e310]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f5e311]
                          - button "Placer la photo 1 après" [ref=f5e315] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f5e319] [cursor=pointer]
                    - listitem [ref=f5e324]:
                      - img "Photo 2 de l’établissement" [ref=f5e326]
                      - generic [ref=f5e327]:
                        - generic [ref=f5e328]: "2"
                        - generic [ref=f5e329]:
                          - button "Placer la photo 2 avant" [ref=f5e330] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f5e334]
                          - button "Retirer la photo 2" [ref=f5e338] [cursor=pointer]
                  - paragraph [ref=f5e343]
                  - generic [ref=f5e344]:
                    - generic [ref=f5e345]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f5e346]
                    - generic [ref=f5e347] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f5e354]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f5e355]:
                - generic [ref=f5e357]:
                  - generic [aria-hidden] [ref=f5e358]: "4"
                  - generic [ref=f5e359]:
                    - heading "Horaires" [level=2] [ref=f5e360]
                    - paragraph [ref=f5e361]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f5e364]:
                  - listitem [ref=f5e365]:
                    - generic [ref=f5e367]:
                      - generic [ref=f5e368]:
                        - generic [ref=f5e369] [cursor=pointer]: Lundi
                        - paragraph [ref=f5e370]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e371]:
                        - generic [aria-hidden] [ref=f5e372]: Activé
                        - switch "Lundi" [checked] [ref=f5e373] [cursor=pointer]
                    - generic [ref=f5e376]:
                      - generic [ref=f5e378]:
                        - generic [ref=f5e379]:
                          - generic [ref=f5e380]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e382]: 12:00
                        - generic [ref=f5e383]:
                          - generic [ref=f5e384]: Ferme à
                          - textbox "Ferme à" [ref=f5e386]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f5e387] [cursor=pointer]
                      - generic [ref=f5e393]:
                        - generic [ref=f5e394]:
                          - generic [ref=f5e395]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e397]: 19:00
                        - generic [ref=f5e398]:
                          - generic [ref=f5e399]: Ferme à
                          - textbox "Ferme à" [ref=f5e401]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f5e402] [cursor=pointer]
                      - generic [ref=f5e407]:
                        - button "Ajouter une plage" [ref=f5e408] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f5e412] [cursor=pointer]:
                          - generic [ref=f5e417]: Copier sur tous les jours
                  - listitem [ref=f5e418]:
                    - generic [ref=f5e420]:
                      - generic [ref=f5e421]:
                        - generic [ref=f5e422] [cursor=pointer]: Mardi
                        - paragraph [ref=f5e423]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e424]:
                        - generic [aria-hidden] [ref=f5e425]: Activé
                        - switch "Mardi" [checked] [ref=f5e426] [cursor=pointer]
                    - generic [ref=f5e429]:
                      - generic [ref=f5e431]:
                        - generic [ref=f5e432]:
                          - generic [ref=f5e433]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e435]: 12:00
                        - generic [ref=f5e436]:
                          - generic [ref=f5e437]: Ferme à
                          - textbox "Ferme à" [ref=f5e439]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f5e440] [cursor=pointer]
                      - generic [ref=f5e446]:
                        - generic [ref=f5e447]:
                          - generic [ref=f5e448]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e450]: 19:00
                        - generic [ref=f5e451]:
                          - generic [ref=f5e452]: Ferme à
                          - textbox "Ferme à" [ref=f5e454]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f5e455] [cursor=pointer]
                      - generic [ref=f5e460]:
                        - button "Ajouter une plage" [ref=f5e461] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f5e465] [cursor=pointer]:
                          - generic [ref=f5e470]: Copier sur tous les jours
                  - listitem [ref=f5e471]:
                    - generic [ref=f5e473]:
                      - generic [ref=f5e474]:
                        - generic [ref=f5e475] [cursor=pointer]: Mercredi
                        - paragraph [ref=f5e476]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e477]:
                        - generic [aria-hidden] [ref=f5e478]: Activé
                        - switch "Mercredi" [checked] [ref=f5e479] [cursor=pointer]
                    - generic [ref=f5e482]:
                      - generic [ref=f5e484]:
                        - generic [ref=f5e485]:
                          - generic [ref=f5e486]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e488]: 12:00
                        - generic [ref=f5e489]:
                          - generic [ref=f5e490]: Ferme à
                          - textbox "Ferme à" [ref=f5e492]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f5e493] [cursor=pointer]
                      - generic [ref=f5e499]:
                        - generic [ref=f5e500]:
                          - generic [ref=f5e501]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e503]: 19:00
                        - generic [ref=f5e504]:
                          - generic [ref=f5e505]: Ferme à
                          - textbox "Ferme à" [ref=f5e507]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f5e508] [cursor=pointer]
                      - generic [ref=f5e513]:
                        - button "Ajouter une plage" [ref=f5e514] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f5e518] [cursor=pointer]:
                          - generic [ref=f5e523]: Copier sur tous les jours
                  - listitem [ref=f5e524]:
                    - generic [ref=f5e526]:
                      - generic [ref=f5e527]:
                        - generic [ref=f5e528] [cursor=pointer]: Jeudi
                        - paragraph [ref=f5e529]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e530]:
                        - generic [aria-hidden] [ref=f5e531]: Activé
                        - switch "Jeudi" [checked] [ref=f5e532] [cursor=pointer]
                    - generic [ref=f5e535]:
                      - generic [ref=f5e537]:
                        - generic [ref=f5e538]:
                          - generic [ref=f5e539]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e541]: 12:00
                        - generic [ref=f5e542]:
                          - generic [ref=f5e543]: Ferme à
                          - textbox "Ferme à" [ref=f5e545]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f5e546] [cursor=pointer]
                      - generic [ref=f5e552]:
                        - generic [ref=f5e553]:
                          - generic [ref=f5e554]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e556]: 19:00
                        - generic [ref=f5e557]:
                          - generic [ref=f5e558]: Ferme à
                          - textbox "Ferme à" [ref=f5e560]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f5e561] [cursor=pointer]
                      - generic [ref=f5e566]:
                        - button "Ajouter une plage" [ref=f5e567] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f5e571] [cursor=pointer]:
                          - generic [ref=f5e576]: Copier sur tous les jours
                  - listitem [ref=f5e577]:
                    - generic [ref=f5e579]:
                      - generic [ref=f5e580]:
                        - generic [ref=f5e581] [cursor=pointer]: Vendredi
                        - paragraph [ref=f5e582]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e583]:
                        - generic [aria-hidden] [ref=f5e584]: Activé
                        - switch "Vendredi" [checked] [ref=f5e585] [cursor=pointer]
                    - generic [ref=f5e588]:
                      - generic [ref=f5e590]:
                        - generic [ref=f5e591]:
                          - generic [ref=f5e592]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e594]: 12:00
                        - generic [ref=f5e595]:
                          - generic [ref=f5e596]: Ferme à
                          - textbox "Ferme à" [ref=f5e598]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f5e599] [cursor=pointer]
                      - generic [ref=f5e605]:
                        - generic [ref=f5e606]:
                          - generic [ref=f5e607]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e609]: 19:00
                        - generic [ref=f5e610]:
                          - generic [ref=f5e611]: Ferme à
                          - textbox "Ferme à" [ref=f5e613]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f5e614] [cursor=pointer]
                      - generic [ref=f5e619]:
                        - button "Ajouter une plage" [ref=f5e620] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f5e624] [cursor=pointer]:
                          - generic [ref=f5e629]: Copier sur tous les jours
                  - listitem [ref=f5e630]:
                    - generic [ref=f5e632]:
                      - generic [ref=f5e633]:
                        - generic [ref=f5e634] [cursor=pointer]: Samedi
                        - paragraph [ref=f5e635]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e636]:
                        - generic [aria-hidden] [ref=f5e637]: Activé
                        - switch "Samedi" [checked] [ref=f5e638] [cursor=pointer]
                    - generic [ref=f5e641]:
                      - generic [ref=f5e643]:
                        - generic [ref=f5e644]:
                          - generic [ref=f5e645]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e647]: 12:00
                        - generic [ref=f5e648]:
                          - generic [ref=f5e649]: Ferme à
                          - textbox "Ferme à" [ref=f5e651]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f5e652] [cursor=pointer]
                      - generic [ref=f5e658]:
                        - generic [ref=f5e659]:
                          - generic [ref=f5e660]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e662]: 19:00
                        - generic [ref=f5e663]:
                          - generic [ref=f5e664]: Ferme à
                          - textbox "Ferme à" [ref=f5e666]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f5e667] [cursor=pointer]
                      - generic [ref=f5e672]:
                        - button "Ajouter une plage" [ref=f5e673] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f5e677] [cursor=pointer]:
                          - generic [ref=f5e682]: Copier sur tous les jours
                  - listitem [ref=f5e683]:
                    - generic [ref=f5e685]:
                      - generic [ref=f5e686]:
                        - generic [ref=f5e687] [cursor=pointer]: Dimanche
                        - paragraph [ref=f5e688]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e689]:
                        - generic [aria-hidden] [ref=f5e690]: Activé
                        - switch "Dimanche" [checked] [ref=f5e691] [cursor=pointer]
                    - generic [ref=f5e694]:
                      - generic [ref=f5e696]:
                        - generic [ref=f5e697]:
                          - generic [ref=f5e698]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e700]: 12:00
                        - generic [ref=f5e701]:
                          - generic [ref=f5e702]: Ferme à
                          - textbox "Ferme à" [ref=f5e704]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f5e705] [cursor=pointer]
                      - generic [ref=f5e711]:
                        - generic [ref=f5e712]:
                          - generic [ref=f5e713]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e715]: 19:00
                        - generic [ref=f5e716]:
                          - generic [ref=f5e717]: Ferme à
                          - textbox "Ferme à" [ref=f5e719]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f5e720] [cursor=pointer]
                      - generic [ref=f5e725]:
                        - button "Ajouter une plage" [ref=f5e726] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f5e730] [cursor=pointer]:
                          - generic [ref=f5e735]: Copier sur tous les jours
              - region [ref=f5e736]:
                - generic [ref=f5e738]:
                  - generic [aria-hidden] [ref=f5e739]: "5"
                  - generic [ref=f5e740]:
                    - heading "Réglages des réservations" [level=2] [ref=f5e741]
                    - paragraph [ref=f5e742]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f5e743]:
                  - generic [ref=f5e745]:
                    - generic [ref=f5e746] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f5e747]
                      - generic [ref=f5e748]:
                        - generic [ref=f5e749]: Confirmation immédiate
                        - generic [ref=f5e754]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f5e755] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f5e756]
                      - generic [ref=f5e757]:
                        - generic [ref=f5e758]: J’accepte chaque demande
                        - generic [ref=f5e765]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f5e766]:
                  - generic [ref=f5e767]:
                    - generic [ref=f5e768]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f5e770]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f5e771]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f5e772]:
                    - generic [ref=f5e773]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f5e776] [cursor=pointer]:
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
                    - paragraph [ref=f5e777]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f5e778]:
                  - generic [ref=f5e782]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f5e783]:
                - link "Annuler" [ref=f5e784] [cursor=pointer]:
                  - /url: /partner/tables/0cdc9a18-33f5-4bfd-887e-c0d7301ccfd7
                - button "Aucune modification" [disabled] [ref=f5e786]
            - region [ref=f5e793]:
              - generic [ref=f5e795]:
                - generic [aria-hidden] [ref=f5e796]: "6"
                - generic [ref=f5e797]:
                  - heading "Zones et tables" [level=2] [ref=f5e798]
                  - paragraph [ref=f5e799]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f5e800]:
                - generic [ref=f5e801]:
                  - generic [ref=f5e802]:
                    - heading "Zones" [level=3] [ref=f5e803]
                    - paragraph [ref=f5e804]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f5e805]:
                    - listitem [ref=f5e806]:
                      - generic [ref=f5e807]:
                        - generic [ref=f5e808]:
                          - generic [ref=f5e809]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e811]: Salle climatisée
                        - generic [ref=f5e812]:
                          - button "Désactiver la zone Salle climatisée" [ref=f5e813] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f5e820] [cursor=pointer]
                    - listitem [ref=f5e825]:
                      - generic [ref=f5e826]:
                        - generic [ref=f5e827]:
                          - generic [ref=f5e828]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e830]: Terrasse
                        - generic [ref=f5e831]:
                          - button "Désactiver la zone Terrasse" [ref=f5e832] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f5e839] [cursor=pointer]
                  - generic [ref=f5e844]:
                    - generic [ref=f5e845]:
                      - generic [ref=f5e846]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f5e848]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f5e849] [cursor=pointer]
                - generic [ref=f5e853]:
                  - generic [ref=f5e854]:
                    - heading "Tables" [level=3] [ref=f5e855]
                    - paragraph [ref=f5e856]: 8 tables proposées · 36 places
                  - list [ref=f5e862]:
                    - listitem [ref=f5e863]:
                      - generic [ref=f5e864]:
                        - generic [ref=f5e865]:
                          - generic [ref=f5e866]: Numéro
                          - textbox "Numéro" [ref=f5e868]: "1"
                        - generic [ref=f5e869]:
                          - generic [ref=f5e870]: Places
                          - textbox "Places" [ref=f5e872]: "2"
                        - generic [ref=f5e873]:
                          - generic [ref=f5e874]: Minimum
                          - textbox "Minimum" [ref=f5e876]:
                            - /placeholder: "1"
                        - generic [ref=f5e877]:
                          - generic [ref=f5e878]: Zone
                          - combobox "Zone" [ref=f5e881] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e882]:
                          - button "Désactiver la table 1" [ref=f5e883] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f5e890] [cursor=pointer]
                    - listitem [ref=f5e895]:
                      - generic [ref=f5e896]:
                        - generic [ref=f5e897]:
                          - generic [ref=f5e898]: Numéro
                          - textbox "Numéro" [ref=f5e900]: "2"
                        - generic [ref=f5e901]:
                          - generic [ref=f5e902]: Places
                          - textbox "Places" [ref=f5e904]: "2"
                        - generic [ref=f5e905]:
                          - generic [ref=f5e906]: Minimum
                          - textbox "Minimum" [ref=f5e908]:
                            - /placeholder: "1"
                        - generic [ref=f5e909]:
                          - generic [ref=f5e910]: Zone
                          - combobox "Zone" [ref=f5e913] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e914]:
                          - button "Désactiver la table 2" [ref=f5e915] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f5e922] [cursor=pointer]
                    - listitem [ref=f5e927]:
                      - generic [ref=f5e928]:
                        - generic [ref=f5e929]:
                          - generic [ref=f5e930]: Numéro
                          - textbox "Numéro" [ref=f5e932]: "3"
                        - generic [ref=f5e933]:
                          - generic [ref=f5e934]: Places
                          - textbox "Places" [ref=f5e936]: "4"
                        - generic [ref=f5e937]:
                          - generic [ref=f5e938]: Minimum
                          - textbox "Minimum" [ref=f5e940]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e941]:
                          - generic [ref=f5e942]: Zone
                          - combobox "Zone" [ref=f5e945] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e946]:
                          - button "Désactiver la table 3" [ref=f5e947] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f5e954] [cursor=pointer]
                    - listitem [ref=f5e959]:
                      - generic [ref=f5e960]:
                        - generic [ref=f5e961]:
                          - generic [ref=f5e962]: Numéro
                          - textbox "Numéro" [ref=f5e964]: "4"
                        - generic [ref=f5e965]:
                          - generic [ref=f5e966]: Places
                          - textbox "Places" [ref=f5e968]: "4"
                        - generic [ref=f5e969]:
                          - generic [ref=f5e970]: Minimum
                          - textbox "Minimum" [ref=f5e972]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e973]:
                          - generic [ref=f5e974]: Zone
                          - combobox "Zone" [ref=f5e977] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e978]:
                          - button "Désactiver la table 4" [ref=f5e979] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f5e986] [cursor=pointer]
                    - listitem [ref=f5e991]:
                      - generic [ref=f5e992]:
                        - generic [ref=f5e993]:
                          - generic [ref=f5e994]: Numéro
                          - textbox "Numéro" [ref=f5e996]: "5"
                        - generic [ref=f5e997]:
                          - generic [ref=f5e998]: Places
                          - textbox "Places" [ref=f5e1000]: "6"
                        - generic [ref=f5e1001]:
                          - generic [ref=f5e1002]: Minimum
                          - textbox "Minimum" [ref=f5e1004]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1005]:
                          - generic [ref=f5e1006]: Zone
                          - combobox "Zone" [ref=f5e1009] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e1010]:
                          - button "Désactiver la table 5" [ref=f5e1011] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f5e1018] [cursor=pointer]
                    - listitem [ref=f5e1023]:
                      - generic [ref=f5e1024]:
                        - generic [ref=f5e1025]:
                          - generic [ref=f5e1026]: Numéro
                          - textbox "Numéro" [ref=f5e1028]: "6"
                        - generic [ref=f5e1029]:
                          - generic [ref=f5e1030]: Places
                          - textbox "Places" [ref=f5e1032]: "4"
                        - generic [ref=f5e1033]:
                          - generic [ref=f5e1034]: Minimum
                          - textbox "Minimum" [ref=f5e1036]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e1037]:
                          - generic [ref=f5e1038]: Zone
                          - combobox "Zone" [ref=f5e1041] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1042]:
                          - button "Désactiver la table 6" [ref=f5e1043] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f5e1050] [cursor=pointer]
                    - listitem [ref=f5e1055]:
                      - generic [ref=f5e1056]:
                        - generic [ref=f5e1057]:
                          - generic [ref=f5e1058]: Numéro
                          - textbox "Numéro" [ref=f5e1060]: "7"
                        - generic [ref=f5e1061]:
                          - generic [ref=f5e1062]: Places
                          - textbox "Places" [ref=f5e1064]: "6"
                        - generic [ref=f5e1065]:
                          - generic [ref=f5e1066]: Minimum
                          - textbox "Minimum" [ref=f5e1068]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1069]:
                          - generic [ref=f5e1070]: Zone
                          - combobox "Zone" [ref=f5e1073] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1074]:
                          - button "Désactiver la table 7" [ref=f5e1075] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f5e1082] [cursor=pointer]
                    - listitem [ref=f5e1087]:
                      - generic [ref=f5e1088]:
                        - generic [ref=f5e1089]:
                          - generic [ref=f5e1090]: Numéro
                          - textbox "Numéro" [ref=f5e1092]: "8"
                        - generic [ref=f5e1093]:
                          - generic [ref=f5e1094]: Places
                          - textbox "Places" [ref=f5e1096]: "8"
                        - generic [ref=f5e1097]:
                          - generic [ref=f5e1098]: Minimum
                          - textbox "Minimum" [ref=f5e1100]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f5e1101]:
                          - generic [ref=f5e1102]: Zone
                          - combobox "Zone" [ref=f5e1105] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1106]:
                          - button "Désactiver la table 8" [ref=f5e1107] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f5e1114] [cursor=pointer]
                  - generic [ref=f5e1119]:
                    - heading "Ajouter une table" [level=4] [ref=f5e1120]
                    - generic [ref=f5e1121]:
                      - generic [ref=f5e1122]:
                        - generic [ref=f5e1123]: Numéro
                        - textbox "Numéro" [ref=f5e1125]:
                          - /placeholder: "9"
                      - generic [ref=f5e1126]:
                        - generic [ref=f5e1127]: Places
                        - textbox "Places" [ref=f5e1129]: "4"
                      - generic [ref=f5e1130]:
                        - generic [ref=f5e1131]: Minimum
                        - textbox "Minimum" [ref=f5e1133]:
                          - /placeholder: "1"
                      - generic [ref=f5e1134]:
                        - generic [ref=f5e1135]: Zone
                        - combobox "Zone" [ref=f5e1138] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f5e1139] [cursor=pointer]
                    - generic [ref=f5e1143]:
                      - paragraph [ref=f5e1144]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f5e1150]:
                        - generic [ref=f5e1151]:
                          - generic [ref=f5e1152]: Tables
                          - textbox "Tables" [ref=f5e1154]: "5"
                        - generic [ref=f5e1155]:
                          - generic [ref=f5e1156]: Places chacune
                          - textbox "Places chacune" [ref=f5e1158]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f5e1159] [cursor=pointer]
                      - paragraph [ref=f5e1163]
  - alert [ref=f5e1164]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-modification (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```