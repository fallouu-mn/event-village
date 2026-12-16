# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tables-modification — Modification d’un établissement validé
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-modification (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Écrire à mes clients" [ref=f2e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e108]: MN
          - generic [ref=f2e109]:
            - generic [ref=f2e110]: Mariama Ndiaye
            - generic [ref=f2e111]: Partenaire
        - generic [ref=f2e112]:
          - button "Se déconnecter" [ref=f2e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e118] [cursor=pointer]':
            - generic [ref=f2e119]: "Mode d'affichage :"
            - generic [ref=f2e120]: passer en mode clair
    - generic [ref=f2e126]:
      - banner [ref=f2e127]:
        - generic [ref=f2e128]:
          - link "Rechercher un événement…" [ref=f2e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e135]:
            - button "Notifications, 37 non lues" [ref=f2e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e141]: "37"
            - button "Mariama Ndiaye" [ref=f2e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e144]: MN
      - main [ref=f2e146]:
        - generic [ref=f2e148]:
          - generic [ref=f2e149]:
            - link "Retour à l’établissement" [ref=f2e151] [cursor=pointer]:
              - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
            - generic [ref=f2e157]:
              - generic [ref=f2e158]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f2e161]
              - paragraph [ref=f2e162]: La Terrasse du Plateau
          - generic [ref=f2e163]:
            - navigation "Autres réglages de l’établissement" [ref=f2e164]:
              - link "Plan de salle Montré aux clients" [ref=f2e165] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/plan
                - generic [ref=f2e172]:
                  - generic [ref=f2e173]: Plan de salle
                  - generic [ref=f2e174]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f2e177] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/fermetures
                - generic [ref=f2e183]:
                  - generic [ref=f2e184]: Fermetures exceptionnelles
                  - generic [ref=f2e185]: 1 à venir
            - generic [ref=f2e188]:
              - status [ref=f2e189]:
                - generic [ref=f2e194]:
                  - paragraph [ref=f2e195]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f2e196]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f2e197]:
                - generic [ref=f2e199]:
                  - generic [aria-hidden] [ref=f2e200]: "1"
                  - generic [ref=f2e201]:
                    - heading "L’établissement" [level=2] [ref=f2e202]
                    - paragraph [ref=f2e203]: Ce que les clients voient en premier.
                - group "Genre" [ref=f2e204]:
                  - generic [ref=f2e206]:
                    - generic [ref=f2e207] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f2e208]
                      - generic [ref=f2e209]:
                        - generic [ref=f2e210]: Restaurant
                        - generic [ref=f2e217]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f2e218] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f2e219]
                      - generic [ref=f2e220]:
                        - generic [ref=f2e221]: Bar
                        - generic [ref=f2e225]: Lounge, bar, rooftop, club.
                    - generic [ref=f2e226] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f2e227]
                      - generic [ref=f2e228]:
                        - generic [ref=f2e229]: Espace
                        - generic [ref=f2e234]: Terrasse, plage, espace privatisable.
                - generic [ref=f2e235]:
                  - generic [ref=f2e237]:
                    - text: Nom*
                    - generic [ref=f2e238]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f2e239]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f2e240]:
                  - generic [ref=f2e241]:
                    - generic [ref=f2e242]: Description
                    - generic [ref=f2e243]: 180 / 2000
                  - textbox "Description" [ref=f2e244]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f2e245]:
                - generic [ref=f2e247]:
                  - generic [aria-hidden] [ref=f2e248]: "2"
                  - generic [ref=f2e249]:
                    - heading "Adresse et position" [level=2] [ref=f2e250]
                    - paragraph [ref=f2e251]: Pour que les clients vous trouvent.
                - generic [ref=f2e252]:
                  - generic [ref=f2e253]:
                    - generic [ref=f2e255]:
                      - text: Adresse*
                      - generic [ref=f2e256]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f2e257]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f2e258]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f2e259]:
                    - generic [ref=f2e261]:
                      - text: Ville*
                      - generic [ref=f2e262]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f2e264] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f2e265]:
                  - generic [ref=f2e266]:
                    - text: Position sur la carte*
                    - generic [ref=f2e267]: (obligatoire)
                  - paragraph [ref=f2e268]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f2e269]:
                    - search "Rechercher un lieu" [ref=f2e270]:
                      - generic [ref=f2e271]:
                        - generic [ref=f2e272]:
                          - generic [ref=f2e273]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f2e275]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f2e276] [cursor=pointer]
                      - generic [ref=f2e282]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f2e284]:
                      - paragraph [ref=f2e285]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f2e286] [cursor=pointer]
                    - region "Carte du lieu" [ref=f2e293]:
                      - img "Repère de la position du lieu" [ref=f2e294] [cursor=pointer]
                      - generic:
                        - generic [ref=f2e295]:
                          - button "Zoom avant" [ref=f2e296] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f2e297] [cursor=pointer]: −
                        - generic [ref=f2e298]:
                          - text: ©
                          - link "Stadia Maps" [ref=f2e299] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f2e300] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f2e301] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f2e302]:
                      - generic [ref=f2e303]:
                        - generic [ref=f2e304]: Latitude
                        - textbox "Latitude" [ref=f2e306]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f2e307]:
                        - generic [ref=f2e308]: Longitude
                        - textbox "Longitude" [ref=f2e310]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f2e311]:
                      - generic [ref=f2e315]: Position choisie
              - region [ref=f2e316]:
                - generic [ref=f2e318]:
                  - generic [aria-hidden] [ref=f2e319]: "3"
                  - generic [ref=f2e320]:
                    - heading "Photos" [level=2] [ref=f2e321]
                    - paragraph [ref=f2e322]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f2e323]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f2e324]:
                    - listitem [ref=f2e325]:
                      - generic [ref=f2e326]:
                        - img "Photo de couverture de l’établissement" [ref=f2e327]
                        - generic [ref=f2e328]: Couverture
                      - generic [ref=f2e329]:
                        - generic [ref=f2e330]: "1"
                        - generic [ref=f2e331]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f2e332]
                          - button "Placer la photo 1 après" [ref=f2e336] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f2e340] [cursor=pointer]
                    - listitem [ref=f2e345]:
                      - img "Photo 2 de l’établissement" [ref=f2e347]
                      - generic [ref=f2e348]:
                        - generic [ref=f2e349]: "2"
                        - generic [ref=f2e350]:
                          - button "Placer la photo 2 avant" [ref=f2e351] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f2e355]
                          - button "Retirer la photo 2" [ref=f2e359] [cursor=pointer]
                  - paragraph [ref=f2e364]
                  - generic [ref=f2e365]:
                    - generic [ref=f2e366]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f2e367]
                    - generic [ref=f2e368] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f2e375]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f2e376]:
                - generic [ref=f2e378]:
                  - generic [aria-hidden] [ref=f2e379]: "4"
                  - generic [ref=f2e380]:
                    - heading "Horaires" [level=2] [ref=f2e381]
                    - paragraph [ref=f2e382]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f2e385]:
                  - listitem [ref=f2e386]:
                    - generic [ref=f2e388]:
                      - generic [ref=f2e389]:
                        - generic [ref=f2e390] [cursor=pointer]: Lundi
                        - paragraph [ref=f2e391]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e392]:
                        - generic [aria-hidden] [ref=f2e393]: Activé
                        - switch "Lundi" [checked] [ref=f2e394] [cursor=pointer]
                    - generic [ref=f2e396]:
                      - generic [ref=f2e398]:
                        - generic [ref=f2e399]:
                          - generic [ref=f2e400]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e402]: 12:00
                        - generic [ref=f2e403]:
                          - generic [ref=f2e404]: Ferme à
                          - textbox "Ferme à" [ref=f2e406]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f2e407] [cursor=pointer]
                      - generic [ref=f2e413]:
                        - generic [ref=f2e414]:
                          - generic [ref=f2e415]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e417]: 19:00
                        - generic [ref=f2e418]:
                          - generic [ref=f2e419]: Ferme à
                          - textbox "Ferme à" [ref=f2e421]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f2e422] [cursor=pointer]
                      - generic [ref=f2e427]:
                        - button "Ajouter une plage" [ref=f2e428] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f2e432] [cursor=pointer]:
                          - generic [ref=f2e437]: Copier sur tous les jours
                  - listitem [ref=f2e438]:
                    - generic [ref=f2e440]:
                      - generic [ref=f2e441]:
                        - generic [ref=f2e442] [cursor=pointer]: Mardi
                        - paragraph [ref=f2e443]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e444]:
                        - generic [aria-hidden] [ref=f2e445]: Activé
                        - switch "Mardi" [checked] [ref=f2e446] [cursor=pointer]
                    - generic [ref=f2e448]:
                      - generic [ref=f2e450]:
                        - generic [ref=f2e451]:
                          - generic [ref=f2e452]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e454]: 12:00
                        - generic [ref=f2e455]:
                          - generic [ref=f2e456]: Ferme à
                          - textbox "Ferme à" [ref=f2e458]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f2e459] [cursor=pointer]
                      - generic [ref=f2e465]:
                        - generic [ref=f2e466]:
                          - generic [ref=f2e467]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e469]: 19:00
                        - generic [ref=f2e470]:
                          - generic [ref=f2e471]: Ferme à
                          - textbox "Ferme à" [ref=f2e473]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f2e474] [cursor=pointer]
                      - generic [ref=f2e479]:
                        - button "Ajouter une plage" [ref=f2e480] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f2e484] [cursor=pointer]:
                          - generic [ref=f2e489]: Copier sur tous les jours
                  - listitem [ref=f2e490]:
                    - generic [ref=f2e492]:
                      - generic [ref=f2e493]:
                        - generic [ref=f2e494] [cursor=pointer]: Mercredi
                        - paragraph [ref=f2e495]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e496]:
                        - generic [aria-hidden] [ref=f2e497]: Activé
                        - switch "Mercredi" [checked] [ref=f2e498] [cursor=pointer]
                    - generic [ref=f2e500]:
                      - generic [ref=f2e502]:
                        - generic [ref=f2e503]:
                          - generic [ref=f2e504]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e506]: 12:00
                        - generic [ref=f2e507]:
                          - generic [ref=f2e508]: Ferme à
                          - textbox "Ferme à" [ref=f2e510]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f2e511] [cursor=pointer]
                      - generic [ref=f2e517]:
                        - generic [ref=f2e518]:
                          - generic [ref=f2e519]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e521]: 19:00
                        - generic [ref=f2e522]:
                          - generic [ref=f2e523]: Ferme à
                          - textbox "Ferme à" [ref=f2e525]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f2e526] [cursor=pointer]
                      - generic [ref=f2e531]:
                        - button "Ajouter une plage" [ref=f2e532] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f2e536] [cursor=pointer]:
                          - generic [ref=f2e541]: Copier sur tous les jours
                  - listitem [ref=f2e542]:
                    - generic [ref=f2e544]:
                      - generic [ref=f2e545]:
                        - generic [ref=f2e546] [cursor=pointer]: Jeudi
                        - paragraph [ref=f2e547]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e548]:
                        - generic [aria-hidden] [ref=f2e549]: Activé
                        - switch "Jeudi" [checked] [ref=f2e550] [cursor=pointer]
                    - generic [ref=f2e552]:
                      - generic [ref=f2e554]:
                        - generic [ref=f2e555]:
                          - generic [ref=f2e556]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e558]: 12:00
                        - generic [ref=f2e559]:
                          - generic [ref=f2e560]: Ferme à
                          - textbox "Ferme à" [ref=f2e562]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f2e563] [cursor=pointer]
                      - generic [ref=f2e569]:
                        - generic [ref=f2e570]:
                          - generic [ref=f2e571]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e573]: 19:00
                        - generic [ref=f2e574]:
                          - generic [ref=f2e575]: Ferme à
                          - textbox "Ferme à" [ref=f2e577]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f2e578] [cursor=pointer]
                      - generic [ref=f2e583]:
                        - button "Ajouter une plage" [ref=f2e584] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f2e588] [cursor=pointer]:
                          - generic [ref=f2e593]: Copier sur tous les jours
                  - listitem [ref=f2e594]:
                    - generic [ref=f2e596]:
                      - generic [ref=f2e597]:
                        - generic [ref=f2e598] [cursor=pointer]: Vendredi
                        - paragraph [ref=f2e599]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e600]:
                        - generic [aria-hidden] [ref=f2e601]: Activé
                        - switch "Vendredi" [checked] [ref=f2e602] [cursor=pointer]
                    - generic [ref=f2e604]:
                      - generic [ref=f2e606]:
                        - generic [ref=f2e607]:
                          - generic [ref=f2e608]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e610]: 12:00
                        - generic [ref=f2e611]:
                          - generic [ref=f2e612]: Ferme à
                          - textbox "Ferme à" [ref=f2e614]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f2e615] [cursor=pointer]
                      - generic [ref=f2e621]:
                        - generic [ref=f2e622]:
                          - generic [ref=f2e623]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e625]: 19:00
                        - generic [ref=f2e626]:
                          - generic [ref=f2e627]: Ferme à
                          - textbox "Ferme à" [ref=f2e629]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f2e630] [cursor=pointer]
                      - generic [ref=f2e635]:
                        - button "Ajouter une plage" [ref=f2e636] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f2e640] [cursor=pointer]:
                          - generic [ref=f2e645]: Copier sur tous les jours
                  - listitem [ref=f2e646]:
                    - generic [ref=f2e648]:
                      - generic [ref=f2e649]:
                        - generic [ref=f2e650] [cursor=pointer]: Samedi
                        - paragraph [ref=f2e651]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e652]:
                        - generic [aria-hidden] [ref=f2e653]: Activé
                        - switch "Samedi" [checked] [ref=f2e654] [cursor=pointer]
                    - generic [ref=f2e656]:
                      - generic [ref=f2e658]:
                        - generic [ref=f2e659]:
                          - generic [ref=f2e660]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e662]: 12:00
                        - generic [ref=f2e663]:
                          - generic [ref=f2e664]: Ferme à
                          - textbox "Ferme à" [ref=f2e666]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f2e667] [cursor=pointer]
                      - generic [ref=f2e673]:
                        - generic [ref=f2e674]:
                          - generic [ref=f2e675]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e677]: 19:00
                        - generic [ref=f2e678]:
                          - generic [ref=f2e679]: Ferme à
                          - textbox "Ferme à" [ref=f2e681]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f2e682] [cursor=pointer]
                      - generic [ref=f2e687]:
                        - button "Ajouter une plage" [ref=f2e688] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f2e692] [cursor=pointer]:
                          - generic [ref=f2e697]: Copier sur tous les jours
                  - listitem [ref=f2e698]:
                    - generic [ref=f2e700]:
                      - generic [ref=f2e701]:
                        - generic [ref=f2e702] [cursor=pointer]: Dimanche
                        - paragraph [ref=f2e703]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e704]:
                        - generic [aria-hidden] [ref=f2e705]: Activé
                        - switch "Dimanche" [checked] [ref=f2e706] [cursor=pointer]
                    - generic [ref=f2e708]:
                      - generic [ref=f2e710]:
                        - generic [ref=f2e711]:
                          - generic [ref=f2e712]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e714]: 12:00
                        - generic [ref=f2e715]:
                          - generic [ref=f2e716]: Ferme à
                          - textbox "Ferme à" [ref=f2e718]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f2e719] [cursor=pointer]
                      - generic [ref=f2e725]:
                        - generic [ref=f2e726]:
                          - generic [ref=f2e727]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e729]: 19:00
                        - generic [ref=f2e730]:
                          - generic [ref=f2e731]: Ferme à
                          - textbox "Ferme à" [ref=f2e733]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f2e734] [cursor=pointer]
                      - generic [ref=f2e739]:
                        - button "Ajouter une plage" [ref=f2e740] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f2e744] [cursor=pointer]:
                          - generic [ref=f2e749]: Copier sur tous les jours
              - region [ref=f2e750]:
                - generic [ref=f2e752]:
                  - generic [aria-hidden] [ref=f2e753]: "5"
                  - generic [ref=f2e754]:
                    - heading "Réglages des réservations" [level=2] [ref=f2e755]
                    - paragraph [ref=f2e756]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f2e757]:
                  - generic [ref=f2e759]:
                    - generic [ref=f2e760] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f2e761]
                      - generic [ref=f2e762]:
                        - generic [ref=f2e763]: Confirmation immédiate
                        - generic [ref=f2e768]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f2e769] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f2e770]
                      - generic [ref=f2e771]:
                        - generic [ref=f2e772]: J’accepte chaque demande
                        - generic [ref=f2e779]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f2e780]:
                  - generic [ref=f2e781]:
                    - generic [ref=f2e782]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f2e784]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f2e785]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f2e786]:
                    - generic [ref=f2e787]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f2e790] [cursor=pointer]:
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
                    - paragraph [ref=f2e791]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f2e792]:
                  - generic [ref=f2e796]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f2e797]:
                - link "Annuler" [ref=f2e798] [cursor=pointer]:
                  - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                - button "Aucune modification" [disabled] [ref=f2e800]
            - region [ref=f2e807]:
              - generic [ref=f2e809]:
                - generic [aria-hidden] [ref=f2e810]: "6"
                - generic [ref=f2e811]:
                  - heading "Zones et tables" [level=2] [ref=f2e812]
                  - paragraph [ref=f2e813]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f2e814]:
                - generic [ref=f2e815]:
                  - generic [ref=f2e816]:
                    - heading "Zones" [level=3] [ref=f2e817]
                    - paragraph [ref=f2e818]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f2e819]:
                    - listitem [ref=f2e820]:
                      - generic [ref=f2e821]:
                        - generic [ref=f2e822]:
                          - generic [ref=f2e823]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e825]: Salle climatisée
                        - generic [ref=f2e826]:
                          - button "Désactiver la zone Salle climatisée" [ref=f2e827] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f2e834] [cursor=pointer]
                    - listitem [ref=f2e839]:
                      - generic [ref=f2e840]:
                        - generic [ref=f2e841]:
                          - generic [ref=f2e842]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e844]: Terrasse
                        - generic [ref=f2e845]:
                          - button "Désactiver la zone Terrasse" [ref=f2e846] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f2e853] [cursor=pointer]
                  - generic [ref=f2e858]:
                    - generic [ref=f2e859]:
                      - generic [ref=f2e860]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f2e862]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f2e863] [cursor=pointer]
                - generic [ref=f2e867]:
                  - generic [ref=f2e868]:
                    - heading "Tables" [level=3] [ref=f2e869]
                    - paragraph [ref=f2e870]: 8 tables proposées · 36 places
                  - list [ref=f2e876]:
                    - listitem [ref=f2e877]:
                      - generic [ref=f2e878]:
                        - generic [ref=f2e879]:
                          - generic [ref=f2e880]: Numéro
                          - textbox "Numéro" [ref=f2e882]: "1"
                        - generic [ref=f2e883]:
                          - generic [ref=f2e884]: Places
                          - textbox "Places" [ref=f2e886]: "2"
                        - generic [ref=f2e887]:
                          - generic [ref=f2e888]: Minimum
                          - textbox "Minimum" [ref=f2e890]:
                            - /placeholder: "1"
                        - generic [ref=f2e891]:
                          - generic [ref=f2e892]: Zone
                          - combobox "Zone" [ref=f2e895] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e896]:
                          - button "Désactiver la table 1" [ref=f2e897] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f2e904] [cursor=pointer]
                    - listitem [ref=f2e909]:
                      - generic [ref=f2e910]:
                        - generic [ref=f2e911]:
                          - generic [ref=f2e912]: Numéro
                          - textbox "Numéro" [ref=f2e914]: "2"
                        - generic [ref=f2e915]:
                          - generic [ref=f2e916]: Places
                          - textbox "Places" [ref=f2e918]: "2"
                        - generic [ref=f2e919]:
                          - generic [ref=f2e920]: Minimum
                          - textbox "Minimum" [ref=f2e922]:
                            - /placeholder: "1"
                        - generic [ref=f2e923]:
                          - generic [ref=f2e924]: Zone
                          - combobox "Zone" [ref=f2e927] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e928]:
                          - button "Désactiver la table 2" [ref=f2e929] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f2e936] [cursor=pointer]
                    - listitem [ref=f2e941]:
                      - generic [ref=f2e942]:
                        - generic [ref=f2e943]:
                          - generic [ref=f2e944]: Numéro
                          - textbox "Numéro" [ref=f2e946]: "3"
                        - generic [ref=f2e947]:
                          - generic [ref=f2e948]: Places
                          - textbox "Places" [ref=f2e950]: "4"
                        - generic [ref=f2e951]:
                          - generic [ref=f2e952]: Minimum
                          - textbox "Minimum" [ref=f2e954]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e955]:
                          - generic [ref=f2e956]: Zone
                          - combobox "Zone" [ref=f2e959] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e960]:
                          - button "Désactiver la table 3" [ref=f2e961] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f2e968] [cursor=pointer]
                    - listitem [ref=f2e973]:
                      - generic [ref=f2e974]:
                        - generic [ref=f2e975]:
                          - generic [ref=f2e976]: Numéro
                          - textbox "Numéro" [ref=f2e978]: "4"
                        - generic [ref=f2e979]:
                          - generic [ref=f2e980]: Places
                          - textbox "Places" [ref=f2e982]: "4"
                        - generic [ref=f2e983]:
                          - generic [ref=f2e984]: Minimum
                          - textbox "Minimum" [ref=f2e986]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e987]:
                          - generic [ref=f2e988]: Zone
                          - combobox "Zone" [ref=f2e991] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e992]:
                          - button "Désactiver la table 4" [ref=f2e993] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f2e1000] [cursor=pointer]
                    - listitem [ref=f2e1005]:
                      - generic [ref=f2e1006]:
                        - generic [ref=f2e1007]:
                          - generic [ref=f2e1008]: Numéro
                          - textbox "Numéro" [ref=f2e1010]: "5"
                        - generic [ref=f2e1011]:
                          - generic [ref=f2e1012]: Places
                          - textbox "Places" [ref=f2e1014]: "6"
                        - generic [ref=f2e1015]:
                          - generic [ref=f2e1016]: Minimum
                          - textbox "Minimum" [ref=f2e1018]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1019]:
                          - generic [ref=f2e1020]: Zone
                          - combobox "Zone" [ref=f2e1023] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e1024]:
                          - button "Désactiver la table 5" [ref=f2e1025] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f2e1032] [cursor=pointer]
                    - listitem [ref=f2e1037]:
                      - generic [ref=f2e1038]:
                        - generic [ref=f2e1039]:
                          - generic [ref=f2e1040]: Numéro
                          - textbox "Numéro" [ref=f2e1042]: "6"
                        - generic [ref=f2e1043]:
                          - generic [ref=f2e1044]: Places
                          - textbox "Places" [ref=f2e1046]: "4"
                        - generic [ref=f2e1047]:
                          - generic [ref=f2e1048]: Minimum
                          - textbox "Minimum" [ref=f2e1050]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e1051]:
                          - generic [ref=f2e1052]: Zone
                          - combobox "Zone" [ref=f2e1055] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1056]:
                          - button "Désactiver la table 6" [ref=f2e1057] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f2e1064] [cursor=pointer]
                    - listitem [ref=f2e1069]:
                      - generic [ref=f2e1070]:
                        - generic [ref=f2e1071]:
                          - generic [ref=f2e1072]: Numéro
                          - textbox "Numéro" [ref=f2e1074]: "7"
                        - generic [ref=f2e1075]:
                          - generic [ref=f2e1076]: Places
                          - textbox "Places" [ref=f2e1078]: "6"
                        - generic [ref=f2e1079]:
                          - generic [ref=f2e1080]: Minimum
                          - textbox "Minimum" [ref=f2e1082]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1083]:
                          - generic [ref=f2e1084]: Zone
                          - combobox "Zone" [ref=f2e1087] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1088]:
                          - button "Désactiver la table 7" [ref=f2e1089] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f2e1096] [cursor=pointer]
                    - listitem [ref=f2e1101]:
                      - generic [ref=f2e1102]:
                        - generic [ref=f2e1103]:
                          - generic [ref=f2e1104]: Numéro
                          - textbox "Numéro" [ref=f2e1106]: "8"
                        - generic [ref=f2e1107]:
                          - generic [ref=f2e1108]: Places
                          - textbox "Places" [ref=f2e1110]: "8"
                        - generic [ref=f2e1111]:
                          - generic [ref=f2e1112]: Minimum
                          - textbox "Minimum" [ref=f2e1114]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f2e1115]:
                          - generic [ref=f2e1116]: Zone
                          - combobox "Zone" [ref=f2e1119] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1120]:
                          - button "Désactiver la table 8" [ref=f2e1121] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f2e1128] [cursor=pointer]
                  - generic [ref=f2e1133]:
                    - heading "Ajouter une table" [level=4] [ref=f2e1134]
                    - generic [ref=f2e1135]:
                      - generic [ref=f2e1136]:
                        - generic [ref=f2e1137]: Numéro
                        - textbox "Numéro" [ref=f2e1139]:
                          - /placeholder: "9"
                      - generic [ref=f2e1140]:
                        - generic [ref=f2e1141]: Places
                        - textbox "Places" [ref=f2e1143]: "4"
                      - generic [ref=f2e1144]:
                        - generic [ref=f2e1145]: Minimum
                        - textbox "Minimum" [ref=f2e1147]:
                          - /placeholder: "1"
                      - generic [ref=f2e1148]:
                        - generic [ref=f2e1149]: Zone
                        - combobox "Zone" [ref=f2e1152] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f2e1153] [cursor=pointer]
                    - generic [ref=f2e1157]:
                      - paragraph [ref=f2e1158]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f2e1164]:
                        - generic [ref=f2e1165]:
                          - generic [ref=f2e1166]: Tables
                          - textbox "Tables" [ref=f2e1168]: "5"
                        - generic [ref=f2e1169]:
                          - generic [ref=f2e1170]: Places chacune
                          - textbox "Places chacune" [ref=f2e1172]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f2e1173] [cursor=pointer]
                      - paragraph [ref=f2e1177]
  - alert [ref=f2e1178]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-modification (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```