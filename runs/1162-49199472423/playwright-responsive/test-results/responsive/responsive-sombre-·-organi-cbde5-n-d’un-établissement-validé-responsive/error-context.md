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
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f2e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e134]:
          - button "Notifications, 37 non lues" [ref=f2e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e140]: "37"
          - button "Mariama Ndiaye" [ref=f2e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e143]: MN
      - main [ref=f2e145]:
        - generic [ref=f2e147]:
          - generic [ref=f2e148]:
            - link "Retour à l’établissement" [ref=f2e150] [cursor=pointer]:
              - /url: /partner/tables/3260dea1-78be-4355-b6a2-52d84129ee58
            - generic [ref=f2e156]:
              - generic [ref=f2e157]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f2e160]
              - paragraph [ref=f2e161]: La Terrasse du Plateau
          - generic [ref=f2e162]:
            - navigation "Autres réglages de l’établissement" [ref=f2e163]:
              - link "Plan de salle Montré aux clients" [ref=f2e164] [cursor=pointer]:
                - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/plan
                - generic [ref=f2e171]:
                  - generic [ref=f2e172]: Plan de salle
                  - generic [ref=f2e173]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f2e176] [cursor=pointer]:
                - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/fermetures
                - generic [ref=f2e182]:
                  - generic [ref=f2e183]: Fermetures exceptionnelles
                  - generic [ref=f2e184]: 1 à venir
            - generic [ref=f2e187]:
              - status [ref=f2e188]:
                - generic [ref=f2e193]:
                  - paragraph [ref=f2e194]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f2e195]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f2e196]:
                - generic [ref=f2e198]:
                  - generic [aria-hidden] [ref=f2e199]: "1"
                  - generic [ref=f2e200]:
                    - heading "L’établissement" [level=2] [ref=f2e201]
                    - paragraph [ref=f2e202]: Ce que les clients voient en premier.
                - group "Genre" [ref=f2e203]:
                  - generic [ref=f2e205]:
                    - generic [ref=f2e206] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f2e207]
                      - generic [ref=f2e208]:
                        - generic [ref=f2e209]: Restaurant
                        - generic [ref=f2e216]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f2e217] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f2e218]
                      - generic [ref=f2e219]:
                        - generic [ref=f2e220]: Bar
                        - generic [ref=f2e224]: Lounge, bar, rooftop, club.
                    - generic [ref=f2e225] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f2e226]
                      - generic [ref=f2e227]:
                        - generic [ref=f2e228]: Espace
                        - generic [ref=f2e233]: Terrasse, plage, espace privatisable.
                - generic [ref=f2e234]:
                  - generic [ref=f2e236]:
                    - text: Nom*
                    - generic [ref=f2e237]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f2e238]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f2e239]:
                  - generic [ref=f2e240]:
                    - generic [ref=f2e241]: Description
                    - generic [ref=f2e242]: 180 / 2000
                  - textbox "Description" [ref=f2e243]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f2e244]:
                - generic [ref=f2e246]:
                  - generic [aria-hidden] [ref=f2e247]: "2"
                  - generic [ref=f2e248]:
                    - heading "Adresse et position" [level=2] [ref=f2e249]
                    - paragraph [ref=f2e250]: Pour que les clients vous trouvent.
                - generic [ref=f2e251]:
                  - generic [ref=f2e252]:
                    - generic [ref=f2e254]:
                      - text: Adresse*
                      - generic [ref=f2e255]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f2e256]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f2e257]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f2e258]:
                    - generic [ref=f2e260]:
                      - text: Ville*
                      - generic [ref=f2e261]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f2e263] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f2e264]:
                  - generic [ref=f2e265]:
                    - text: Position sur la carte*
                    - generic [ref=f2e266]: (obligatoire)
                  - paragraph [ref=f2e267]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f2e268]:
                    - search "Rechercher un lieu" [ref=f2e269]:
                      - generic [ref=f2e270]:
                        - generic [ref=f2e271]:
                          - generic [ref=f2e272]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f2e274]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f2e275] [cursor=pointer]
                      - generic [ref=f2e281]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f2e283]:
                      - paragraph [ref=f2e284]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f2e285] [cursor=pointer]
                    - region "Carte du lieu" [ref=f2e292]:
                      - img "Repère de la position du lieu" [ref=f2e293] [cursor=pointer]
                      - generic:
                        - generic [ref=f2e294]:
                          - button "Zoom avant" [ref=f2e295] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f2e296] [cursor=pointer]: −
                        - generic [ref=f2e297]:
                          - text: ©
                          - link "Stadia Maps" [ref=f2e298] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f2e299] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f2e300] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f2e301]:
                      - generic [ref=f2e302]:
                        - generic [ref=f2e303]: Latitude
                        - textbox "Latitude" [ref=f2e305]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f2e306]:
                        - generic [ref=f2e307]: Longitude
                        - textbox "Longitude" [ref=f2e309]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f2e310]:
                      - generic [ref=f2e314]: Position choisie
              - region [ref=f2e315]:
                - generic [ref=f2e317]:
                  - generic [aria-hidden] [ref=f2e318]: "3"
                  - generic [ref=f2e319]:
                    - heading "Photos" [level=2] [ref=f2e320]
                    - paragraph [ref=f2e321]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f2e322]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f2e323]:
                    - listitem [ref=f2e324]:
                      - generic [ref=f2e325]:
                        - img "Photo de couverture de l’établissement" [ref=f2e326]
                        - generic [ref=f2e327]: Couverture
                      - generic [ref=f2e328]:
                        - generic [ref=f2e329]: "1"
                        - generic [ref=f2e330]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f2e331]
                          - button "Placer la photo 1 après" [ref=f2e335] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f2e339] [cursor=pointer]
                    - listitem [ref=f2e344]:
                      - img "Photo 2 de l’établissement" [ref=f2e346]
                      - generic [ref=f2e347]:
                        - generic [ref=f2e348]: "2"
                        - generic [ref=f2e349]:
                          - button "Placer la photo 2 avant" [ref=f2e350] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f2e354]
                          - button "Retirer la photo 2" [ref=f2e358] [cursor=pointer]
                  - paragraph [ref=f2e363]
                  - generic [ref=f2e364]:
                    - generic [ref=f2e365]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f2e366]
                    - generic [ref=f2e367] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f2e374]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f2e375]:
                - generic [ref=f2e377]:
                  - generic [aria-hidden] [ref=f2e378]: "4"
                  - generic [ref=f2e379]:
                    - heading "Horaires" [level=2] [ref=f2e380]
                    - paragraph [ref=f2e381]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f2e384]:
                  - listitem [ref=f2e385]:
                    - generic [ref=f2e387]:
                      - generic [ref=f2e388]:
                        - generic [ref=f2e389] [cursor=pointer]: Lundi
                        - paragraph [ref=f2e390]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e391]:
                        - generic [aria-hidden] [ref=f2e392]: Activé
                        - switch "Lundi" [checked] [ref=f2e393] [cursor=pointer]
                    - generic [ref=f2e395]:
                      - generic [ref=f2e397]:
                        - generic [ref=f2e398]:
                          - generic [ref=f2e399]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e401]: 12:00
                        - generic [ref=f2e402]:
                          - generic [ref=f2e403]: Ferme à
                          - textbox "Ferme à" [ref=f2e405]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f2e406] [cursor=pointer]
                      - generic [ref=f2e412]:
                        - generic [ref=f2e413]:
                          - generic [ref=f2e414]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e416]: 19:00
                        - generic [ref=f2e417]:
                          - generic [ref=f2e418]: Ferme à
                          - textbox "Ferme à" [ref=f2e420]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f2e421] [cursor=pointer]
                      - generic [ref=f2e426]:
                        - button "Ajouter une plage" [ref=f2e427] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f2e431] [cursor=pointer]:
                          - generic [ref=f2e436]: Copier sur tous les jours
                  - listitem [ref=f2e437]:
                    - generic [ref=f2e439]:
                      - generic [ref=f2e440]:
                        - generic [ref=f2e441] [cursor=pointer]: Mardi
                        - paragraph [ref=f2e442]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e443]:
                        - generic [aria-hidden] [ref=f2e444]: Activé
                        - switch "Mardi" [checked] [ref=f2e445] [cursor=pointer]
                    - generic [ref=f2e447]:
                      - generic [ref=f2e449]:
                        - generic [ref=f2e450]:
                          - generic [ref=f2e451]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e453]: 12:00
                        - generic [ref=f2e454]:
                          - generic [ref=f2e455]: Ferme à
                          - textbox "Ferme à" [ref=f2e457]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f2e458] [cursor=pointer]
                      - generic [ref=f2e464]:
                        - generic [ref=f2e465]:
                          - generic [ref=f2e466]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e468]: 19:00
                        - generic [ref=f2e469]:
                          - generic [ref=f2e470]: Ferme à
                          - textbox "Ferme à" [ref=f2e472]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f2e473] [cursor=pointer]
                      - generic [ref=f2e478]:
                        - button "Ajouter une plage" [ref=f2e479] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f2e483] [cursor=pointer]:
                          - generic [ref=f2e488]: Copier sur tous les jours
                  - listitem [ref=f2e489]:
                    - generic [ref=f2e491]:
                      - generic [ref=f2e492]:
                        - generic [ref=f2e493] [cursor=pointer]: Mercredi
                        - paragraph [ref=f2e494]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e495]:
                        - generic [aria-hidden] [ref=f2e496]: Activé
                        - switch "Mercredi" [checked] [ref=f2e497] [cursor=pointer]
                    - generic [ref=f2e499]:
                      - generic [ref=f2e501]:
                        - generic [ref=f2e502]:
                          - generic [ref=f2e503]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e505]: 12:00
                        - generic [ref=f2e506]:
                          - generic [ref=f2e507]: Ferme à
                          - textbox "Ferme à" [ref=f2e509]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f2e510] [cursor=pointer]
                      - generic [ref=f2e516]:
                        - generic [ref=f2e517]:
                          - generic [ref=f2e518]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e520]: 19:00
                        - generic [ref=f2e521]:
                          - generic [ref=f2e522]: Ferme à
                          - textbox "Ferme à" [ref=f2e524]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f2e525] [cursor=pointer]
                      - generic [ref=f2e530]:
                        - button "Ajouter une plage" [ref=f2e531] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f2e535] [cursor=pointer]:
                          - generic [ref=f2e540]: Copier sur tous les jours
                  - listitem [ref=f2e541]:
                    - generic [ref=f2e543]:
                      - generic [ref=f2e544]:
                        - generic [ref=f2e545] [cursor=pointer]: Jeudi
                        - paragraph [ref=f2e546]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e547]:
                        - generic [aria-hidden] [ref=f2e548]: Activé
                        - switch "Jeudi" [checked] [ref=f2e549] [cursor=pointer]
                    - generic [ref=f2e551]:
                      - generic [ref=f2e553]:
                        - generic [ref=f2e554]:
                          - generic [ref=f2e555]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e557]: 12:00
                        - generic [ref=f2e558]:
                          - generic [ref=f2e559]: Ferme à
                          - textbox "Ferme à" [ref=f2e561]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f2e562] [cursor=pointer]
                      - generic [ref=f2e568]:
                        - generic [ref=f2e569]:
                          - generic [ref=f2e570]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e572]: 19:00
                        - generic [ref=f2e573]:
                          - generic [ref=f2e574]: Ferme à
                          - textbox "Ferme à" [ref=f2e576]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f2e577] [cursor=pointer]
                      - generic [ref=f2e582]:
                        - button "Ajouter une plage" [ref=f2e583] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f2e587] [cursor=pointer]:
                          - generic [ref=f2e592]: Copier sur tous les jours
                  - listitem [ref=f2e593]:
                    - generic [ref=f2e595]:
                      - generic [ref=f2e596]:
                        - generic [ref=f2e597] [cursor=pointer]: Vendredi
                        - paragraph [ref=f2e598]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e599]:
                        - generic [aria-hidden] [ref=f2e600]: Activé
                        - switch "Vendredi" [checked] [ref=f2e601] [cursor=pointer]
                    - generic [ref=f2e603]:
                      - generic [ref=f2e605]:
                        - generic [ref=f2e606]:
                          - generic [ref=f2e607]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e609]: 12:00
                        - generic [ref=f2e610]:
                          - generic [ref=f2e611]: Ferme à
                          - textbox "Ferme à" [ref=f2e613]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f2e614] [cursor=pointer]
                      - generic [ref=f2e620]:
                        - generic [ref=f2e621]:
                          - generic [ref=f2e622]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e624]: 19:00
                        - generic [ref=f2e625]:
                          - generic [ref=f2e626]: Ferme à
                          - textbox "Ferme à" [ref=f2e628]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f2e629] [cursor=pointer]
                      - generic [ref=f2e634]:
                        - button "Ajouter une plage" [ref=f2e635] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f2e639] [cursor=pointer]:
                          - generic [ref=f2e644]: Copier sur tous les jours
                  - listitem [ref=f2e645]:
                    - generic [ref=f2e647]:
                      - generic [ref=f2e648]:
                        - generic [ref=f2e649] [cursor=pointer]: Samedi
                        - paragraph [ref=f2e650]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e651]:
                        - generic [aria-hidden] [ref=f2e652]: Activé
                        - switch "Samedi" [checked] [ref=f2e653] [cursor=pointer]
                    - generic [ref=f2e655]:
                      - generic [ref=f2e657]:
                        - generic [ref=f2e658]:
                          - generic [ref=f2e659]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e661]: 12:00
                        - generic [ref=f2e662]:
                          - generic [ref=f2e663]: Ferme à
                          - textbox "Ferme à" [ref=f2e665]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f2e666] [cursor=pointer]
                      - generic [ref=f2e672]:
                        - generic [ref=f2e673]:
                          - generic [ref=f2e674]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e676]: 19:00
                        - generic [ref=f2e677]:
                          - generic [ref=f2e678]: Ferme à
                          - textbox "Ferme à" [ref=f2e680]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f2e681] [cursor=pointer]
                      - generic [ref=f2e686]:
                        - button "Ajouter une plage" [ref=f2e687] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f2e691] [cursor=pointer]:
                          - generic [ref=f2e696]: Copier sur tous les jours
                  - listitem [ref=f2e697]:
                    - generic [ref=f2e699]:
                      - generic [ref=f2e700]:
                        - generic [ref=f2e701] [cursor=pointer]: Dimanche
                        - paragraph [ref=f2e702]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e703]:
                        - generic [aria-hidden] [ref=f2e704]: Activé
                        - switch "Dimanche" [checked] [ref=f2e705] [cursor=pointer]
                    - generic [ref=f2e707]:
                      - generic [ref=f2e709]:
                        - generic [ref=f2e710]:
                          - generic [ref=f2e711]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e713]: 12:00
                        - generic [ref=f2e714]:
                          - generic [ref=f2e715]: Ferme à
                          - textbox "Ferme à" [ref=f2e717]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f2e718] [cursor=pointer]
                      - generic [ref=f2e724]:
                        - generic [ref=f2e725]:
                          - generic [ref=f2e726]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e728]: 19:00
                        - generic [ref=f2e729]:
                          - generic [ref=f2e730]: Ferme à
                          - textbox "Ferme à" [ref=f2e732]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f2e733] [cursor=pointer]
                      - generic [ref=f2e738]:
                        - button "Ajouter une plage" [ref=f2e739] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f2e743] [cursor=pointer]:
                          - generic [ref=f2e748]: Copier sur tous les jours
              - region [ref=f2e749]:
                - generic [ref=f2e751]:
                  - generic [aria-hidden] [ref=f2e752]: "5"
                  - generic [ref=f2e753]:
                    - heading "Réglages des réservations" [level=2] [ref=f2e754]
                    - paragraph [ref=f2e755]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f2e756]:
                  - generic [ref=f2e758]:
                    - generic [ref=f2e759] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f2e760]
                      - generic [ref=f2e761]:
                        - generic [ref=f2e762]: Confirmation immédiate
                        - generic [ref=f2e767]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f2e768] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f2e769]
                      - generic [ref=f2e770]:
                        - generic [ref=f2e771]: J’accepte chaque demande
                        - generic [ref=f2e778]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f2e779]:
                  - generic [ref=f2e780]:
                    - generic [ref=f2e781]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f2e783]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f2e784]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f2e785]:
                    - generic [ref=f2e786]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f2e789] [cursor=pointer]:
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
                    - paragraph [ref=f2e790]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f2e791]:
                  - generic [ref=f2e795]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f2e796]:
                - link "Annuler" [ref=f2e797] [cursor=pointer]:
                  - /url: /partner/tables/3260dea1-78be-4355-b6a2-52d84129ee58
                - button "Aucune modification" [disabled] [ref=f2e799]
            - region [ref=f2e806]:
              - generic [ref=f2e808]:
                - generic [aria-hidden] [ref=f2e809]: "6"
                - generic [ref=f2e810]:
                  - heading "Zones et tables" [level=2] [ref=f2e811]
                  - paragraph [ref=f2e812]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f2e813]:
                - generic [ref=f2e814]:
                  - generic [ref=f2e815]:
                    - heading "Zones" [level=3] [ref=f2e816]
                    - paragraph [ref=f2e817]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f2e818]:
                    - listitem [ref=f2e819]:
                      - generic [ref=f2e820]:
                        - generic [ref=f2e821]:
                          - generic [ref=f2e822]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e824]: Salle climatisée
                        - generic [ref=f2e825]:
                          - button "Désactiver la zone Salle climatisée" [ref=f2e826] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f2e833] [cursor=pointer]
                    - listitem [ref=f2e838]:
                      - generic [ref=f2e839]:
                        - generic [ref=f2e840]:
                          - generic [ref=f2e841]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e843]: Terrasse
                        - generic [ref=f2e844]:
                          - button "Désactiver la zone Terrasse" [ref=f2e845] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f2e852] [cursor=pointer]
                  - generic [ref=f2e857]:
                    - generic [ref=f2e858]:
                      - generic [ref=f2e859]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f2e861]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f2e862] [cursor=pointer]
                - generic [ref=f2e866]:
                  - generic [ref=f2e867]:
                    - heading "Tables" [level=3] [ref=f2e868]
                    - paragraph [ref=f2e869]: 8 tables proposées · 36 places
                  - list [ref=f2e875]:
                    - listitem [ref=f2e876]:
                      - generic [ref=f2e877]:
                        - generic [ref=f2e878]:
                          - generic [ref=f2e879]: Numéro
                          - textbox "Numéro" [ref=f2e881]: "1"
                        - generic [ref=f2e882]:
                          - generic [ref=f2e883]: Places
                          - textbox "Places" [ref=f2e885]: "2"
                        - generic [ref=f2e886]:
                          - generic [ref=f2e887]: Minimum
                          - textbox "Minimum" [ref=f2e889]:
                            - /placeholder: "1"
                        - generic [ref=f2e890]:
                          - generic [ref=f2e891]: Zone
                          - combobox "Zone" [ref=f2e894] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e895]:
                          - button "Désactiver la table 1" [ref=f2e896] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f2e903] [cursor=pointer]
                    - listitem [ref=f2e908]:
                      - generic [ref=f2e909]:
                        - generic [ref=f2e910]:
                          - generic [ref=f2e911]: Numéro
                          - textbox "Numéro" [ref=f2e913]: "2"
                        - generic [ref=f2e914]:
                          - generic [ref=f2e915]: Places
                          - textbox "Places" [ref=f2e917]: "2"
                        - generic [ref=f2e918]:
                          - generic [ref=f2e919]: Minimum
                          - textbox "Minimum" [ref=f2e921]:
                            - /placeholder: "1"
                        - generic [ref=f2e922]:
                          - generic [ref=f2e923]: Zone
                          - combobox "Zone" [ref=f2e926] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e927]:
                          - button "Désactiver la table 2" [ref=f2e928] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f2e935] [cursor=pointer]
                    - listitem [ref=f2e940]:
                      - generic [ref=f2e941]:
                        - generic [ref=f2e942]:
                          - generic [ref=f2e943]: Numéro
                          - textbox "Numéro" [ref=f2e945]: "3"
                        - generic [ref=f2e946]:
                          - generic [ref=f2e947]: Places
                          - textbox "Places" [ref=f2e949]: "4"
                        - generic [ref=f2e950]:
                          - generic [ref=f2e951]: Minimum
                          - textbox "Minimum" [ref=f2e953]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e954]:
                          - generic [ref=f2e955]: Zone
                          - combobox "Zone" [ref=f2e958] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e959]:
                          - button "Désactiver la table 3" [ref=f2e960] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f2e967] [cursor=pointer]
                    - listitem [ref=f2e972]:
                      - generic [ref=f2e973]:
                        - generic [ref=f2e974]:
                          - generic [ref=f2e975]: Numéro
                          - textbox "Numéro" [ref=f2e977]: "4"
                        - generic [ref=f2e978]:
                          - generic [ref=f2e979]: Places
                          - textbox "Places" [ref=f2e981]: "4"
                        - generic [ref=f2e982]:
                          - generic [ref=f2e983]: Minimum
                          - textbox "Minimum" [ref=f2e985]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e986]:
                          - generic [ref=f2e987]: Zone
                          - combobox "Zone" [ref=f2e990] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e991]:
                          - button "Désactiver la table 4" [ref=f2e992] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f2e999] [cursor=pointer]
                    - listitem [ref=f2e1004]:
                      - generic [ref=f2e1005]:
                        - generic [ref=f2e1006]:
                          - generic [ref=f2e1007]: Numéro
                          - textbox "Numéro" [ref=f2e1009]: "5"
                        - generic [ref=f2e1010]:
                          - generic [ref=f2e1011]: Places
                          - textbox "Places" [ref=f2e1013]: "6"
                        - generic [ref=f2e1014]:
                          - generic [ref=f2e1015]: Minimum
                          - textbox "Minimum" [ref=f2e1017]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1018]:
                          - generic [ref=f2e1019]: Zone
                          - combobox "Zone" [ref=f2e1022] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e1023]:
                          - button "Désactiver la table 5" [ref=f2e1024] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f2e1031] [cursor=pointer]
                    - listitem [ref=f2e1036]:
                      - generic [ref=f2e1037]:
                        - generic [ref=f2e1038]:
                          - generic [ref=f2e1039]: Numéro
                          - textbox "Numéro" [ref=f2e1041]: "6"
                        - generic [ref=f2e1042]:
                          - generic [ref=f2e1043]: Places
                          - textbox "Places" [ref=f2e1045]: "4"
                        - generic [ref=f2e1046]:
                          - generic [ref=f2e1047]: Minimum
                          - textbox "Minimum" [ref=f2e1049]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e1050]:
                          - generic [ref=f2e1051]: Zone
                          - combobox "Zone" [ref=f2e1054] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1055]:
                          - button "Désactiver la table 6" [ref=f2e1056] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f2e1063] [cursor=pointer]
                    - listitem [ref=f2e1068]:
                      - generic [ref=f2e1069]:
                        - generic [ref=f2e1070]:
                          - generic [ref=f2e1071]: Numéro
                          - textbox "Numéro" [ref=f2e1073]: "7"
                        - generic [ref=f2e1074]:
                          - generic [ref=f2e1075]: Places
                          - textbox "Places" [ref=f2e1077]: "6"
                        - generic [ref=f2e1078]:
                          - generic [ref=f2e1079]: Minimum
                          - textbox "Minimum" [ref=f2e1081]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1082]:
                          - generic [ref=f2e1083]: Zone
                          - combobox "Zone" [ref=f2e1086] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1087]:
                          - button "Désactiver la table 7" [ref=f2e1088] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f2e1095] [cursor=pointer]
                    - listitem [ref=f2e1100]:
                      - generic [ref=f2e1101]:
                        - generic [ref=f2e1102]:
                          - generic [ref=f2e1103]: Numéro
                          - textbox "Numéro" [ref=f2e1105]: "8"
                        - generic [ref=f2e1106]:
                          - generic [ref=f2e1107]: Places
                          - textbox "Places" [ref=f2e1109]: "8"
                        - generic [ref=f2e1110]:
                          - generic [ref=f2e1111]: Minimum
                          - textbox "Minimum" [ref=f2e1113]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f2e1114]:
                          - generic [ref=f2e1115]: Zone
                          - combobox "Zone" [ref=f2e1118] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1119]:
                          - button "Désactiver la table 8" [ref=f2e1120] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f2e1127] [cursor=pointer]
                  - generic [ref=f2e1132]:
                    - heading "Ajouter une table" [level=4] [ref=f2e1133]
                    - generic [ref=f2e1134]:
                      - generic [ref=f2e1135]:
                        - generic [ref=f2e1136]: Numéro
                        - textbox "Numéro" [ref=f2e1138]:
                          - /placeholder: "9"
                      - generic [ref=f2e1139]:
                        - generic [ref=f2e1140]: Places
                        - textbox "Places" [ref=f2e1142]: "4"
                      - generic [ref=f2e1143]:
                        - generic [ref=f2e1144]: Minimum
                        - textbox "Minimum" [ref=f2e1146]:
                          - /placeholder: "1"
                      - generic [ref=f2e1147]:
                        - generic [ref=f2e1148]: Zone
                        - combobox "Zone" [ref=f2e1151] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f2e1152] [cursor=pointer]
                    - generic [ref=f2e1156]:
                      - paragraph [ref=f2e1157]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f2e1163]:
                        - generic [ref=f2e1164]:
                          - generic [ref=f2e1165]: Tables
                          - textbox "Tables" [ref=f2e1167]: "5"
                        - generic [ref=f2e1168]:
                          - generic [ref=f2e1169]: Places chacune
                          - textbox "Places chacune" [ref=f2e1171]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f2e1172] [cursor=pointer]
                      - paragraph [ref=f2e1176]
  - alert [ref=f2e1177]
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