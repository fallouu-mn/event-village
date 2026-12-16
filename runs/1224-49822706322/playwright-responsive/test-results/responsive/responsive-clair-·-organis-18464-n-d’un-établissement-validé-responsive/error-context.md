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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Écrire à mes clients" [ref=f5e60] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e65] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e73] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e77] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e89] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e93] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e99] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e105]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e106] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e108]: MN
          - generic [ref=f5e109]:
            - generic [ref=f5e110]: Mariama Ndiaye
            - generic [ref=f5e111]: Partenaire
        - generic [ref=f5e112]:
          - button "Se déconnecter" [ref=f5e113] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e118] [cursor=pointer]':
            - generic [ref=f5e119]: "Mode d'affichage :"
            - generic [ref=f5e120]: passer en mode sombre
    - generic [ref=f5e126]:
      - banner [ref=f5e127]:
        - generic [ref=f5e128]:
          - link "Rechercher un événement…" [ref=f5e130] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e135]:
            - button "Notifications, 37 non lues" [ref=f5e137] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e141]: "37"
            - button "Mariama Ndiaye" [ref=f5e143] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e144]: MN
      - main [ref=f5e146]:
        - generic [ref=f5e148]:
          - generic [ref=f5e149]:
            - link "Retour à l’établissement" [ref=f5e151] [cursor=pointer]:
              - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
            - generic [ref=f5e157]:
              - generic [ref=f5e158]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f5e161]
              - paragraph [ref=f5e162]: La Terrasse du Plateau
          - generic [ref=f5e163]:
            - navigation "Autres réglages de l’établissement" [ref=f5e164]:
              - link "Plan de salle Montré aux clients" [ref=f5e165] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/plan
                - generic [ref=f5e172]:
                  - generic [ref=f5e173]: Plan de salle
                  - generic [ref=f5e174]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f5e177] [cursor=pointer]:
                - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2/fermetures
                - generic [ref=f5e183]:
                  - generic [ref=f5e184]: Fermetures exceptionnelles
                  - generic [ref=f5e185]: 1 à venir
            - generic [ref=f5e188]:
              - status [ref=f5e189]:
                - generic [ref=f5e194]:
                  - paragraph [ref=f5e195]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f5e196]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f5e197]:
                - generic [ref=f5e199]:
                  - generic [aria-hidden] [ref=f5e200]: "1"
                  - generic [ref=f5e201]:
                    - heading "L’établissement" [level=2] [ref=f5e202]
                    - paragraph [ref=f5e203]: Ce que les clients voient en premier.
                - group "Genre" [ref=f5e204]:
                  - generic [ref=f5e206]:
                    - generic [ref=f5e207] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f5e208]
                      - generic [ref=f5e209]:
                        - generic [ref=f5e210]: Restaurant
                        - generic [ref=f5e217]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f5e218] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f5e219]
                      - generic [ref=f5e220]:
                        - generic [ref=f5e221]: Bar
                        - generic [ref=f5e225]: Lounge, bar, rooftop, club.
                    - generic [ref=f5e226] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f5e227]
                      - generic [ref=f5e228]:
                        - generic [ref=f5e229]: Espace
                        - generic [ref=f5e234]: Terrasse, plage, espace privatisable.
                - generic [ref=f5e235]:
                  - generic [ref=f5e237]:
                    - text: Nom*
                    - generic [ref=f5e238]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f5e239]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f5e240]:
                  - generic [ref=f5e241]:
                    - generic [ref=f5e242]: Description
                    - generic [ref=f5e243]: 180 / 2000
                  - textbox "Description" [ref=f5e244]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f5e245]:
                - generic [ref=f5e247]:
                  - generic [aria-hidden] [ref=f5e248]: "2"
                  - generic [ref=f5e249]:
                    - heading "Adresse et position" [level=2] [ref=f5e250]
                    - paragraph [ref=f5e251]: Pour que les clients vous trouvent.
                - generic [ref=f5e252]:
                  - generic [ref=f5e253]:
                    - generic [ref=f5e255]:
                      - text: Adresse*
                      - generic [ref=f5e256]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f5e257]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f5e258]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f5e259]:
                    - generic [ref=f5e261]:
                      - text: Ville*
                      - generic [ref=f5e262]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f5e264] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f5e265]:
                  - generic [ref=f5e266]:
                    - text: Position sur la carte*
                    - generic [ref=f5e267]: (obligatoire)
                  - paragraph [ref=f5e268]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f5e269]:
                    - search "Rechercher un lieu" [ref=f5e270]:
                      - generic [ref=f5e271]:
                        - generic [ref=f5e272]:
                          - generic [ref=f5e273]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f5e275]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f5e276] [cursor=pointer]
                      - generic [ref=f5e282]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f5e284]:
                      - paragraph [ref=f5e285]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f5e286] [cursor=pointer]
                    - region "Carte du lieu" [ref=f5e293]:
                      - img "Repère de la position du lieu" [ref=f5e294] [cursor=pointer]
                      - generic:
                        - generic [ref=f5e295]:
                          - button "Zoom avant" [ref=f5e296] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f5e297] [cursor=pointer]: −
                        - generic [ref=f5e298]:
                          - text: ©
                          - link "Stadia Maps" [ref=f5e299] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f5e300] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f5e301] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f5e302]:
                      - generic [ref=f5e303]:
                        - generic [ref=f5e304]: Latitude
                        - textbox "Latitude" [ref=f5e306]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f5e307]:
                        - generic [ref=f5e308]: Longitude
                        - textbox "Longitude" [ref=f5e310]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f5e311]:
                      - generic [ref=f5e315]: Position choisie
              - region [ref=f5e316]:
                - generic [ref=f5e318]:
                  - generic [aria-hidden] [ref=f5e319]: "3"
                  - generic [ref=f5e320]:
                    - heading "Photos" [level=2] [ref=f5e321]
                    - paragraph [ref=f5e322]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f5e323]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f5e324]:
                    - listitem [ref=f5e325]:
                      - generic [ref=f5e326]:
                        - img "Photo de couverture de l’établissement" [ref=f5e327]
                        - generic [ref=f5e328]: Couverture
                      - generic [ref=f5e329]:
                        - generic [ref=f5e330]: "1"
                        - generic [ref=f5e331]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f5e332]
                          - button "Placer la photo 1 après" [ref=f5e336] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f5e340] [cursor=pointer]
                    - listitem [ref=f5e345]:
                      - img "Photo 2 de l’établissement" [ref=f5e347]
                      - generic [ref=f5e348]:
                        - generic [ref=f5e349]: "2"
                        - generic [ref=f5e350]:
                          - button "Placer la photo 2 avant" [ref=f5e351] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f5e355]
                          - button "Retirer la photo 2" [ref=f5e359] [cursor=pointer]
                  - paragraph [ref=f5e364]
                  - generic [ref=f5e365]:
                    - generic [ref=f5e366]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f5e367]
                    - generic [ref=f5e368] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f5e375]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f5e376]:
                - generic [ref=f5e378]:
                  - generic [aria-hidden] [ref=f5e379]: "4"
                  - generic [ref=f5e380]:
                    - heading "Horaires" [level=2] [ref=f5e381]
                    - paragraph [ref=f5e382]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f5e385]:
                  - listitem [ref=f5e386]:
                    - generic [ref=f5e388]:
                      - generic [ref=f5e389]:
                        - generic [ref=f5e390] [cursor=pointer]: Lundi
                        - paragraph [ref=f5e391]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e392]:
                        - generic [aria-hidden] [ref=f5e393]: Activé
                        - switch "Lundi" [checked] [ref=f5e394] [cursor=pointer]
                    - generic [ref=f5e396]:
                      - generic [ref=f5e398]:
                        - generic [ref=f5e399]:
                          - generic [ref=f5e400]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e402]: 12:00
                        - generic [ref=f5e403]:
                          - generic [ref=f5e404]: Ferme à
                          - textbox "Ferme à" [ref=f5e406]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f5e407] [cursor=pointer]
                      - generic [ref=f5e413]:
                        - generic [ref=f5e414]:
                          - generic [ref=f5e415]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e417]: 19:00
                        - generic [ref=f5e418]:
                          - generic [ref=f5e419]: Ferme à
                          - textbox "Ferme à" [ref=f5e421]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f5e422] [cursor=pointer]
                      - generic [ref=f5e427]:
                        - button "Ajouter une plage" [ref=f5e428] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f5e432] [cursor=pointer]:
                          - generic [ref=f5e437]: Copier sur tous les jours
                  - listitem [ref=f5e438]:
                    - generic [ref=f5e440]:
                      - generic [ref=f5e441]:
                        - generic [ref=f5e442] [cursor=pointer]: Mardi
                        - paragraph [ref=f5e443]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e444]:
                        - generic [aria-hidden] [ref=f5e445]: Activé
                        - switch "Mardi" [checked] [ref=f5e446] [cursor=pointer]
                    - generic [ref=f5e448]:
                      - generic [ref=f5e450]:
                        - generic [ref=f5e451]:
                          - generic [ref=f5e452]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e454]: 12:00
                        - generic [ref=f5e455]:
                          - generic [ref=f5e456]: Ferme à
                          - textbox "Ferme à" [ref=f5e458]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f5e459] [cursor=pointer]
                      - generic [ref=f5e465]:
                        - generic [ref=f5e466]:
                          - generic [ref=f5e467]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e469]: 19:00
                        - generic [ref=f5e470]:
                          - generic [ref=f5e471]: Ferme à
                          - textbox "Ferme à" [ref=f5e473]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f5e474] [cursor=pointer]
                      - generic [ref=f5e479]:
                        - button "Ajouter une plage" [ref=f5e480] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f5e484] [cursor=pointer]:
                          - generic [ref=f5e489]: Copier sur tous les jours
                  - listitem [ref=f5e490]:
                    - generic [ref=f5e492]:
                      - generic [ref=f5e493]:
                        - generic [ref=f5e494] [cursor=pointer]: Mercredi
                        - paragraph [ref=f5e495]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e496]:
                        - generic [aria-hidden] [ref=f5e497]: Activé
                        - switch "Mercredi" [checked] [ref=f5e498] [cursor=pointer]
                    - generic [ref=f5e500]:
                      - generic [ref=f5e502]:
                        - generic [ref=f5e503]:
                          - generic [ref=f5e504]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e506]: 12:00
                        - generic [ref=f5e507]:
                          - generic [ref=f5e508]: Ferme à
                          - textbox "Ferme à" [ref=f5e510]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f5e511] [cursor=pointer]
                      - generic [ref=f5e517]:
                        - generic [ref=f5e518]:
                          - generic [ref=f5e519]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e521]: 19:00
                        - generic [ref=f5e522]:
                          - generic [ref=f5e523]: Ferme à
                          - textbox "Ferme à" [ref=f5e525]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f5e526] [cursor=pointer]
                      - generic [ref=f5e531]:
                        - button "Ajouter une plage" [ref=f5e532] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f5e536] [cursor=pointer]:
                          - generic [ref=f5e541]: Copier sur tous les jours
                  - listitem [ref=f5e542]:
                    - generic [ref=f5e544]:
                      - generic [ref=f5e545]:
                        - generic [ref=f5e546] [cursor=pointer]: Jeudi
                        - paragraph [ref=f5e547]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e548]:
                        - generic [aria-hidden] [ref=f5e549]: Activé
                        - switch "Jeudi" [checked] [ref=f5e550] [cursor=pointer]
                    - generic [ref=f5e552]:
                      - generic [ref=f5e554]:
                        - generic [ref=f5e555]:
                          - generic [ref=f5e556]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e558]: 12:00
                        - generic [ref=f5e559]:
                          - generic [ref=f5e560]: Ferme à
                          - textbox "Ferme à" [ref=f5e562]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f5e563] [cursor=pointer]
                      - generic [ref=f5e569]:
                        - generic [ref=f5e570]:
                          - generic [ref=f5e571]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e573]: 19:00
                        - generic [ref=f5e574]:
                          - generic [ref=f5e575]: Ferme à
                          - textbox "Ferme à" [ref=f5e577]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f5e578] [cursor=pointer]
                      - generic [ref=f5e583]:
                        - button "Ajouter une plage" [ref=f5e584] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f5e588] [cursor=pointer]:
                          - generic [ref=f5e593]: Copier sur tous les jours
                  - listitem [ref=f5e594]:
                    - generic [ref=f5e596]:
                      - generic [ref=f5e597]:
                        - generic [ref=f5e598] [cursor=pointer]: Vendredi
                        - paragraph [ref=f5e599]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e600]:
                        - generic [aria-hidden] [ref=f5e601]: Activé
                        - switch "Vendredi" [checked] [ref=f5e602] [cursor=pointer]
                    - generic [ref=f5e604]:
                      - generic [ref=f5e606]:
                        - generic [ref=f5e607]:
                          - generic [ref=f5e608]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e610]: 12:00
                        - generic [ref=f5e611]:
                          - generic [ref=f5e612]: Ferme à
                          - textbox "Ferme à" [ref=f5e614]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f5e615] [cursor=pointer]
                      - generic [ref=f5e621]:
                        - generic [ref=f5e622]:
                          - generic [ref=f5e623]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e625]: 19:00
                        - generic [ref=f5e626]:
                          - generic [ref=f5e627]: Ferme à
                          - textbox "Ferme à" [ref=f5e629]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f5e630] [cursor=pointer]
                      - generic [ref=f5e635]:
                        - button "Ajouter une plage" [ref=f5e636] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f5e640] [cursor=pointer]:
                          - generic [ref=f5e645]: Copier sur tous les jours
                  - listitem [ref=f5e646]:
                    - generic [ref=f5e648]:
                      - generic [ref=f5e649]:
                        - generic [ref=f5e650] [cursor=pointer]: Samedi
                        - paragraph [ref=f5e651]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e652]:
                        - generic [aria-hidden] [ref=f5e653]: Activé
                        - switch "Samedi" [checked] [ref=f5e654] [cursor=pointer]
                    - generic [ref=f5e656]:
                      - generic [ref=f5e658]:
                        - generic [ref=f5e659]:
                          - generic [ref=f5e660]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e662]: 12:00
                        - generic [ref=f5e663]:
                          - generic [ref=f5e664]: Ferme à
                          - textbox "Ferme à" [ref=f5e666]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f5e667] [cursor=pointer]
                      - generic [ref=f5e673]:
                        - generic [ref=f5e674]:
                          - generic [ref=f5e675]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e677]: 19:00
                        - generic [ref=f5e678]:
                          - generic [ref=f5e679]: Ferme à
                          - textbox "Ferme à" [ref=f5e681]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f5e682] [cursor=pointer]
                      - generic [ref=f5e687]:
                        - button "Ajouter une plage" [ref=f5e688] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f5e692] [cursor=pointer]:
                          - generic [ref=f5e697]: Copier sur tous les jours
                  - listitem [ref=f5e698]:
                    - generic [ref=f5e700]:
                      - generic [ref=f5e701]:
                        - generic [ref=f5e702] [cursor=pointer]: Dimanche
                        - paragraph [ref=f5e703]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e704]:
                        - generic [aria-hidden] [ref=f5e705]: Activé
                        - switch "Dimanche" [checked] [ref=f5e706] [cursor=pointer]
                    - generic [ref=f5e708]:
                      - generic [ref=f5e710]:
                        - generic [ref=f5e711]:
                          - generic [ref=f5e712]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e714]: 12:00
                        - generic [ref=f5e715]:
                          - generic [ref=f5e716]: Ferme à
                          - textbox "Ferme à" [ref=f5e718]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f5e719] [cursor=pointer]
                      - generic [ref=f5e725]:
                        - generic [ref=f5e726]:
                          - generic [ref=f5e727]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e729]: 19:00
                        - generic [ref=f5e730]:
                          - generic [ref=f5e731]: Ferme à
                          - textbox "Ferme à" [ref=f5e733]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f5e734] [cursor=pointer]
                      - generic [ref=f5e739]:
                        - button "Ajouter une plage" [ref=f5e740] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f5e744] [cursor=pointer]:
                          - generic [ref=f5e749]: Copier sur tous les jours
              - region [ref=f5e750]:
                - generic [ref=f5e752]:
                  - generic [aria-hidden] [ref=f5e753]: "5"
                  - generic [ref=f5e754]:
                    - heading "Réglages des réservations" [level=2] [ref=f5e755]
                    - paragraph [ref=f5e756]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f5e757]:
                  - generic [ref=f5e759]:
                    - generic [ref=f5e760] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f5e761]
                      - generic [ref=f5e762]:
                        - generic [ref=f5e763]: Confirmation immédiate
                        - generic [ref=f5e768]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f5e769] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f5e770]
                      - generic [ref=f5e771]:
                        - generic [ref=f5e772]: J’accepte chaque demande
                        - generic [ref=f5e779]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f5e780]:
                  - generic [ref=f5e781]:
                    - generic [ref=f5e782]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f5e784]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f5e785]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f5e786]:
                    - generic [ref=f5e787]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f5e790] [cursor=pointer]:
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
                    - paragraph [ref=f5e791]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f5e792]:
                  - generic [ref=f5e796]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f5e797]:
                - link "Annuler" [ref=f5e798] [cursor=pointer]:
                  - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                - button "Aucune modification" [disabled] [ref=f5e800]
            - region [ref=f5e807]:
              - generic [ref=f5e809]:
                - generic [aria-hidden] [ref=f5e810]: "6"
                - generic [ref=f5e811]:
                  - heading "Zones et tables" [level=2] [ref=f5e812]
                  - paragraph [ref=f5e813]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f5e814]:
                - generic [ref=f5e815]:
                  - generic [ref=f5e816]:
                    - heading "Zones" [level=3] [ref=f5e817]
                    - paragraph [ref=f5e818]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f5e819]:
                    - listitem [ref=f5e820]:
                      - generic [ref=f5e821]:
                        - generic [ref=f5e822]:
                          - generic [ref=f5e823]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e825]: Salle climatisée
                        - generic [ref=f5e826]:
                          - button "Désactiver la zone Salle climatisée" [ref=f5e827] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f5e834] [cursor=pointer]
                    - listitem [ref=f5e839]:
                      - generic [ref=f5e840]:
                        - generic [ref=f5e841]:
                          - generic [ref=f5e842]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e844]: Terrasse
                        - generic [ref=f5e845]:
                          - button "Désactiver la zone Terrasse" [ref=f5e846] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f5e853] [cursor=pointer]
                  - generic [ref=f5e858]:
                    - generic [ref=f5e859]:
                      - generic [ref=f5e860]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f5e862]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f5e863] [cursor=pointer]
                - generic [ref=f5e867]:
                  - generic [ref=f5e868]:
                    - heading "Tables" [level=3] [ref=f5e869]
                    - paragraph [ref=f5e870]: 8 tables proposées · 36 places
                  - list [ref=f5e876]:
                    - listitem [ref=f5e877]:
                      - generic [ref=f5e878]:
                        - generic [ref=f5e879]:
                          - generic [ref=f5e880]: Numéro
                          - textbox "Numéro" [ref=f5e882]: "1"
                        - generic [ref=f5e883]:
                          - generic [ref=f5e884]: Places
                          - textbox "Places" [ref=f5e886]: "2"
                        - generic [ref=f5e887]:
                          - generic [ref=f5e888]: Minimum
                          - textbox "Minimum" [ref=f5e890]:
                            - /placeholder: "1"
                        - generic [ref=f5e891]:
                          - generic [ref=f5e892]: Zone
                          - combobox "Zone" [ref=f5e895] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e896]:
                          - button "Désactiver la table 1" [ref=f5e897] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f5e904] [cursor=pointer]
                    - listitem [ref=f5e909]:
                      - generic [ref=f5e910]:
                        - generic [ref=f5e911]:
                          - generic [ref=f5e912]: Numéro
                          - textbox "Numéro" [ref=f5e914]: "2"
                        - generic [ref=f5e915]:
                          - generic [ref=f5e916]: Places
                          - textbox "Places" [ref=f5e918]: "2"
                        - generic [ref=f5e919]:
                          - generic [ref=f5e920]: Minimum
                          - textbox "Minimum" [ref=f5e922]:
                            - /placeholder: "1"
                        - generic [ref=f5e923]:
                          - generic [ref=f5e924]: Zone
                          - combobox "Zone" [ref=f5e927] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e928]:
                          - button "Désactiver la table 2" [ref=f5e929] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f5e936] [cursor=pointer]
                    - listitem [ref=f5e941]:
                      - generic [ref=f5e942]:
                        - generic [ref=f5e943]:
                          - generic [ref=f5e944]: Numéro
                          - textbox "Numéro" [ref=f5e946]: "3"
                        - generic [ref=f5e947]:
                          - generic [ref=f5e948]: Places
                          - textbox "Places" [ref=f5e950]: "4"
                        - generic [ref=f5e951]:
                          - generic [ref=f5e952]: Minimum
                          - textbox "Minimum" [ref=f5e954]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e955]:
                          - generic [ref=f5e956]: Zone
                          - combobox "Zone" [ref=f5e959] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e960]:
                          - button "Désactiver la table 3" [ref=f5e961] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f5e968] [cursor=pointer]
                    - listitem [ref=f5e973]:
                      - generic [ref=f5e974]:
                        - generic [ref=f5e975]:
                          - generic [ref=f5e976]: Numéro
                          - textbox "Numéro" [ref=f5e978]: "4"
                        - generic [ref=f5e979]:
                          - generic [ref=f5e980]: Places
                          - textbox "Places" [ref=f5e982]: "4"
                        - generic [ref=f5e983]:
                          - generic [ref=f5e984]: Minimum
                          - textbox "Minimum" [ref=f5e986]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e987]:
                          - generic [ref=f5e988]: Zone
                          - combobox "Zone" [ref=f5e991] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e992]:
                          - button "Désactiver la table 4" [ref=f5e993] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f5e1000] [cursor=pointer]
                    - listitem [ref=f5e1005]:
                      - generic [ref=f5e1006]:
                        - generic [ref=f5e1007]:
                          - generic [ref=f5e1008]: Numéro
                          - textbox "Numéro" [ref=f5e1010]: "5"
                        - generic [ref=f5e1011]:
                          - generic [ref=f5e1012]: Places
                          - textbox "Places" [ref=f5e1014]: "6"
                        - generic [ref=f5e1015]:
                          - generic [ref=f5e1016]: Minimum
                          - textbox "Minimum" [ref=f5e1018]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1019]:
                          - generic [ref=f5e1020]: Zone
                          - combobox "Zone" [ref=f5e1023] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e1024]:
                          - button "Désactiver la table 5" [ref=f5e1025] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f5e1032] [cursor=pointer]
                    - listitem [ref=f5e1037]:
                      - generic [ref=f5e1038]:
                        - generic [ref=f5e1039]:
                          - generic [ref=f5e1040]: Numéro
                          - textbox "Numéro" [ref=f5e1042]: "6"
                        - generic [ref=f5e1043]:
                          - generic [ref=f5e1044]: Places
                          - textbox "Places" [ref=f5e1046]: "4"
                        - generic [ref=f5e1047]:
                          - generic [ref=f5e1048]: Minimum
                          - textbox "Minimum" [ref=f5e1050]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e1051]:
                          - generic [ref=f5e1052]: Zone
                          - combobox "Zone" [ref=f5e1055] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1056]:
                          - button "Désactiver la table 6" [ref=f5e1057] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f5e1064] [cursor=pointer]
                    - listitem [ref=f5e1069]:
                      - generic [ref=f5e1070]:
                        - generic [ref=f5e1071]:
                          - generic [ref=f5e1072]: Numéro
                          - textbox "Numéro" [ref=f5e1074]: "7"
                        - generic [ref=f5e1075]:
                          - generic [ref=f5e1076]: Places
                          - textbox "Places" [ref=f5e1078]: "6"
                        - generic [ref=f5e1079]:
                          - generic [ref=f5e1080]: Minimum
                          - textbox "Minimum" [ref=f5e1082]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1083]:
                          - generic [ref=f5e1084]: Zone
                          - combobox "Zone" [ref=f5e1087] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1088]:
                          - button "Désactiver la table 7" [ref=f5e1089] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f5e1096] [cursor=pointer]
                    - listitem [ref=f5e1101]:
                      - generic [ref=f5e1102]:
                        - generic [ref=f5e1103]:
                          - generic [ref=f5e1104]: Numéro
                          - textbox "Numéro" [ref=f5e1106]: "8"
                        - generic [ref=f5e1107]:
                          - generic [ref=f5e1108]: Places
                          - textbox "Places" [ref=f5e1110]: "8"
                        - generic [ref=f5e1111]:
                          - generic [ref=f5e1112]: Minimum
                          - textbox "Minimum" [ref=f5e1114]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f5e1115]:
                          - generic [ref=f5e1116]: Zone
                          - combobox "Zone" [ref=f5e1119] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1120]:
                          - button "Désactiver la table 8" [ref=f5e1121] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f5e1128] [cursor=pointer]
                  - generic [ref=f5e1133]:
                    - heading "Ajouter une table" [level=4] [ref=f5e1134]
                    - generic [ref=f5e1135]:
                      - generic [ref=f5e1136]:
                        - generic [ref=f5e1137]: Numéro
                        - textbox "Numéro" [ref=f5e1139]:
                          - /placeholder: "9"
                      - generic [ref=f5e1140]:
                        - generic [ref=f5e1141]: Places
                        - textbox "Places" [ref=f5e1143]: "4"
                      - generic [ref=f5e1144]:
                        - generic [ref=f5e1145]: Minimum
                        - textbox "Minimum" [ref=f5e1147]:
                          - /placeholder: "1"
                      - generic [ref=f5e1148]:
                        - generic [ref=f5e1149]: Zone
                        - combobox "Zone" [ref=f5e1152] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f5e1153] [cursor=pointer]
                    - generic [ref=f5e1157]:
                      - paragraph [ref=f5e1158]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f5e1164]:
                        - generic [ref=f5e1165]:
                          - generic [ref=f5e1166]: Tables
                          - textbox "Tables" [ref=f5e1168]: "5"
                        - generic [ref=f5e1169]:
                          - generic [ref=f5e1170]: Places chacune
                          - textbox "Places chacune" [ref=f5e1172]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f5e1173] [cursor=pointer]
                      - paragraph [ref=f5e1177]
  - alert [ref=f5e1178]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-modification (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```