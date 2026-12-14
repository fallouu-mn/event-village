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
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f5e129] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e134]:
          - button "Notifications, 37 non lues" [ref=f5e136] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e140]: "37"
          - button "Mariama Ndiaye" [ref=f5e142] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e143]: MN
      - main [ref=f5e145]:
        - generic [ref=f5e147]:
          - generic [ref=f5e148]:
            - link "Retour à l’établissement" [ref=f5e150] [cursor=pointer]:
              - /url: /partner/tables/3260dea1-78be-4355-b6a2-52d84129ee58
            - generic [ref=f5e156]:
              - generic [ref=f5e157]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f5e160]
              - paragraph [ref=f5e161]: La Terrasse du Plateau
          - generic [ref=f5e162]:
            - navigation "Autres réglages de l’établissement" [ref=f5e163]:
              - link "Plan de salle Montré aux clients" [ref=f5e164] [cursor=pointer]:
                - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/plan
                - generic [ref=f5e171]:
                  - generic [ref=f5e172]: Plan de salle
                  - generic [ref=f5e173]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f5e176] [cursor=pointer]:
                - /url: /partner/tables/edition/3260dea1-78be-4355-b6a2-52d84129ee58/fermetures
                - generic [ref=f5e182]:
                  - generic [ref=f5e183]: Fermetures exceptionnelles
                  - generic [ref=f5e184]: 1 à venir
            - generic [ref=f5e187]:
              - status [ref=f5e188]:
                - generic [ref=f5e193]:
                  - paragraph [ref=f5e194]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f5e195]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f5e196]:
                - generic [ref=f5e198]:
                  - generic [aria-hidden] [ref=f5e199]: "1"
                  - generic [ref=f5e200]:
                    - heading "L’établissement" [level=2] [ref=f5e201]
                    - paragraph [ref=f5e202]: Ce que les clients voient en premier.
                - group "Genre" [ref=f5e203]:
                  - generic [ref=f5e205]:
                    - generic [ref=f5e206] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f5e207]
                      - generic [ref=f5e208]:
                        - generic [ref=f5e209]: Restaurant
                        - generic [ref=f5e216]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f5e217] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f5e218]
                      - generic [ref=f5e219]:
                        - generic [ref=f5e220]: Bar
                        - generic [ref=f5e224]: Lounge, bar, rooftop, club.
                    - generic [ref=f5e225] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f5e226]
                      - generic [ref=f5e227]:
                        - generic [ref=f5e228]: Espace
                        - generic [ref=f5e233]: Terrasse, plage, espace privatisable.
                - generic [ref=f5e234]:
                  - generic [ref=f5e236]:
                    - text: Nom*
                    - generic [ref=f5e237]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f5e238]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f5e239]:
                  - generic [ref=f5e240]:
                    - generic [ref=f5e241]: Description
                    - generic [ref=f5e242]: 180 / 2000
                  - textbox "Description" [ref=f5e243]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f5e244]:
                - generic [ref=f5e246]:
                  - generic [aria-hidden] [ref=f5e247]: "2"
                  - generic [ref=f5e248]:
                    - heading "Adresse et position" [level=2] [ref=f5e249]
                    - paragraph [ref=f5e250]: Pour que les clients vous trouvent.
                - generic [ref=f5e251]:
                  - generic [ref=f5e252]:
                    - generic [ref=f5e254]:
                      - text: Adresse*
                      - generic [ref=f5e255]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f5e256]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f5e257]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f5e258]:
                    - generic [ref=f5e260]:
                      - text: Ville*
                      - generic [ref=f5e261]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f5e263] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f5e264]:
                  - generic [ref=f5e265]:
                    - text: Position sur la carte*
                    - generic [ref=f5e266]: (obligatoire)
                  - paragraph [ref=f5e267]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f5e268]:
                    - search "Rechercher un lieu" [ref=f5e269]:
                      - generic [ref=f5e270]:
                        - generic [ref=f5e271]:
                          - generic [ref=f5e272]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f5e274]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f5e275] [cursor=pointer]
                      - generic [ref=f5e281]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f5e283]:
                      - paragraph [ref=f5e284]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f5e285] [cursor=pointer]
                    - region "Carte du lieu" [ref=f5e292]:
                      - img "Repère de la position du lieu" [ref=f5e293] [cursor=pointer]
                      - generic:
                        - generic [ref=f5e294]:
                          - button "Zoom avant" [ref=f5e295] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f5e296] [cursor=pointer]: −
                        - generic [ref=f5e297]:
                          - text: ©
                          - link "Stadia Maps" [ref=f5e298] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f5e299] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f5e300] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f5e301]:
                      - generic [ref=f5e302]:
                        - generic [ref=f5e303]: Latitude
                        - textbox "Latitude" [ref=f5e305]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f5e306]:
                        - generic [ref=f5e307]: Longitude
                        - textbox "Longitude" [ref=f5e309]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f5e310]:
                      - generic [ref=f5e314]: Position choisie
              - region [ref=f5e315]:
                - generic [ref=f5e317]:
                  - generic [aria-hidden] [ref=f5e318]: "3"
                  - generic [ref=f5e319]:
                    - heading "Photos" [level=2] [ref=f5e320]
                    - paragraph [ref=f5e321]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f5e322]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f5e323]:
                    - listitem [ref=f5e324]:
                      - generic [ref=f5e325]:
                        - img "Photo de couverture de l’établissement" [ref=f5e326]
                        - generic [ref=f5e327]: Couverture
                      - generic [ref=f5e328]:
                        - generic [ref=f5e329]: "1"
                        - generic [ref=f5e330]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f5e331]
                          - button "Placer la photo 1 après" [ref=f5e335] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f5e339] [cursor=pointer]
                    - listitem [ref=f5e344]:
                      - img "Photo 2 de l’établissement" [ref=f5e346]
                      - generic [ref=f5e347]:
                        - generic [ref=f5e348]: "2"
                        - generic [ref=f5e349]:
                          - button "Placer la photo 2 avant" [ref=f5e350] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f5e354]
                          - button "Retirer la photo 2" [ref=f5e358] [cursor=pointer]
                  - paragraph [ref=f5e363]
                  - generic [ref=f5e364]:
                    - generic [ref=f5e365]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f5e366]
                    - generic [ref=f5e367] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f5e374]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f5e375]:
                - generic [ref=f5e377]:
                  - generic [aria-hidden] [ref=f5e378]: "4"
                  - generic [ref=f5e379]:
                    - heading "Horaires" [level=2] [ref=f5e380]
                    - paragraph [ref=f5e381]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f5e384]:
                  - listitem [ref=f5e385]:
                    - generic [ref=f5e387]:
                      - generic [ref=f5e388]:
                        - generic [ref=f5e389] [cursor=pointer]: Lundi
                        - paragraph [ref=f5e390]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e391]:
                        - generic [aria-hidden] [ref=f5e392]: Activé
                        - switch "Lundi" [checked] [ref=f5e393] [cursor=pointer]
                    - generic [ref=f5e395]:
                      - generic [ref=f5e397]:
                        - generic [ref=f5e398]:
                          - generic [ref=f5e399]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e401]: 12:00
                        - generic [ref=f5e402]:
                          - generic [ref=f5e403]: Ferme à
                          - textbox "Ferme à" [ref=f5e405]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f5e406] [cursor=pointer]
                      - generic [ref=f5e412]:
                        - generic [ref=f5e413]:
                          - generic [ref=f5e414]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e416]: 19:00
                        - generic [ref=f5e417]:
                          - generic [ref=f5e418]: Ferme à
                          - textbox "Ferme à" [ref=f5e420]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f5e421] [cursor=pointer]
                      - generic [ref=f5e426]:
                        - button "Ajouter une plage" [ref=f5e427] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f5e431] [cursor=pointer]:
                          - generic [ref=f5e436]: Copier sur tous les jours
                  - listitem [ref=f5e437]:
                    - generic [ref=f5e439]:
                      - generic [ref=f5e440]:
                        - generic [ref=f5e441] [cursor=pointer]: Mardi
                        - paragraph [ref=f5e442]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e443]:
                        - generic [aria-hidden] [ref=f5e444]: Activé
                        - switch "Mardi" [checked] [ref=f5e445] [cursor=pointer]
                    - generic [ref=f5e447]:
                      - generic [ref=f5e449]:
                        - generic [ref=f5e450]:
                          - generic [ref=f5e451]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e453]: 12:00
                        - generic [ref=f5e454]:
                          - generic [ref=f5e455]: Ferme à
                          - textbox "Ferme à" [ref=f5e457]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f5e458] [cursor=pointer]
                      - generic [ref=f5e464]:
                        - generic [ref=f5e465]:
                          - generic [ref=f5e466]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e468]: 19:00
                        - generic [ref=f5e469]:
                          - generic [ref=f5e470]: Ferme à
                          - textbox "Ferme à" [ref=f5e472]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f5e473] [cursor=pointer]
                      - generic [ref=f5e478]:
                        - button "Ajouter une plage" [ref=f5e479] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f5e483] [cursor=pointer]:
                          - generic [ref=f5e488]: Copier sur tous les jours
                  - listitem [ref=f5e489]:
                    - generic [ref=f5e491]:
                      - generic [ref=f5e492]:
                        - generic [ref=f5e493] [cursor=pointer]: Mercredi
                        - paragraph [ref=f5e494]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e495]:
                        - generic [aria-hidden] [ref=f5e496]: Activé
                        - switch "Mercredi" [checked] [ref=f5e497] [cursor=pointer]
                    - generic [ref=f5e499]:
                      - generic [ref=f5e501]:
                        - generic [ref=f5e502]:
                          - generic [ref=f5e503]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e505]: 12:00
                        - generic [ref=f5e506]:
                          - generic [ref=f5e507]: Ferme à
                          - textbox "Ferme à" [ref=f5e509]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f5e510] [cursor=pointer]
                      - generic [ref=f5e516]:
                        - generic [ref=f5e517]:
                          - generic [ref=f5e518]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e520]: 19:00
                        - generic [ref=f5e521]:
                          - generic [ref=f5e522]: Ferme à
                          - textbox "Ferme à" [ref=f5e524]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f5e525] [cursor=pointer]
                      - generic [ref=f5e530]:
                        - button "Ajouter une plage" [ref=f5e531] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f5e535] [cursor=pointer]:
                          - generic [ref=f5e540]: Copier sur tous les jours
                  - listitem [ref=f5e541]:
                    - generic [ref=f5e543]:
                      - generic [ref=f5e544]:
                        - generic [ref=f5e545] [cursor=pointer]: Jeudi
                        - paragraph [ref=f5e546]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e547]:
                        - generic [aria-hidden] [ref=f5e548]: Activé
                        - switch "Jeudi" [checked] [ref=f5e549] [cursor=pointer]
                    - generic [ref=f5e551]:
                      - generic [ref=f5e553]:
                        - generic [ref=f5e554]:
                          - generic [ref=f5e555]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e557]: 12:00
                        - generic [ref=f5e558]:
                          - generic [ref=f5e559]: Ferme à
                          - textbox "Ferme à" [ref=f5e561]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f5e562] [cursor=pointer]
                      - generic [ref=f5e568]:
                        - generic [ref=f5e569]:
                          - generic [ref=f5e570]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e572]: 19:00
                        - generic [ref=f5e573]:
                          - generic [ref=f5e574]: Ferme à
                          - textbox "Ferme à" [ref=f5e576]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f5e577] [cursor=pointer]
                      - generic [ref=f5e582]:
                        - button "Ajouter une plage" [ref=f5e583] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f5e587] [cursor=pointer]:
                          - generic [ref=f5e592]: Copier sur tous les jours
                  - listitem [ref=f5e593]:
                    - generic [ref=f5e595]:
                      - generic [ref=f5e596]:
                        - generic [ref=f5e597] [cursor=pointer]: Vendredi
                        - paragraph [ref=f5e598]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e599]:
                        - generic [aria-hidden] [ref=f5e600]: Activé
                        - switch "Vendredi" [checked] [ref=f5e601] [cursor=pointer]
                    - generic [ref=f5e603]:
                      - generic [ref=f5e605]:
                        - generic [ref=f5e606]:
                          - generic [ref=f5e607]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e609]: 12:00
                        - generic [ref=f5e610]:
                          - generic [ref=f5e611]: Ferme à
                          - textbox "Ferme à" [ref=f5e613]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f5e614] [cursor=pointer]
                      - generic [ref=f5e620]:
                        - generic [ref=f5e621]:
                          - generic [ref=f5e622]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e624]: 19:00
                        - generic [ref=f5e625]:
                          - generic [ref=f5e626]: Ferme à
                          - textbox "Ferme à" [ref=f5e628]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f5e629] [cursor=pointer]
                      - generic [ref=f5e634]:
                        - button "Ajouter une plage" [ref=f5e635] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f5e639] [cursor=pointer]:
                          - generic [ref=f5e644]: Copier sur tous les jours
                  - listitem [ref=f5e645]:
                    - generic [ref=f5e647]:
                      - generic [ref=f5e648]:
                        - generic [ref=f5e649] [cursor=pointer]: Samedi
                        - paragraph [ref=f5e650]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e651]:
                        - generic [aria-hidden] [ref=f5e652]: Activé
                        - switch "Samedi" [checked] [ref=f5e653] [cursor=pointer]
                    - generic [ref=f5e655]:
                      - generic [ref=f5e657]:
                        - generic [ref=f5e658]:
                          - generic [ref=f5e659]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e661]: 12:00
                        - generic [ref=f5e662]:
                          - generic [ref=f5e663]: Ferme à
                          - textbox "Ferme à" [ref=f5e665]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f5e666] [cursor=pointer]
                      - generic [ref=f5e672]:
                        - generic [ref=f5e673]:
                          - generic [ref=f5e674]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e676]: 19:00
                        - generic [ref=f5e677]:
                          - generic [ref=f5e678]: Ferme à
                          - textbox "Ferme à" [ref=f5e680]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f5e681] [cursor=pointer]
                      - generic [ref=f5e686]:
                        - button "Ajouter une plage" [ref=f5e687] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f5e691] [cursor=pointer]:
                          - generic [ref=f5e696]: Copier sur tous les jours
                  - listitem [ref=f5e697]:
                    - generic [ref=f5e699]:
                      - generic [ref=f5e700]:
                        - generic [ref=f5e701] [cursor=pointer]: Dimanche
                        - paragraph [ref=f5e702]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f5e703]:
                        - generic [aria-hidden] [ref=f5e704]: Activé
                        - switch "Dimanche" [checked] [ref=f5e705] [cursor=pointer]
                    - generic [ref=f5e707]:
                      - generic [ref=f5e709]:
                        - generic [ref=f5e710]:
                          - generic [ref=f5e711]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e713]: 12:00
                        - generic [ref=f5e714]:
                          - generic [ref=f5e715]: Ferme à
                          - textbox "Ferme à" [ref=f5e717]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f5e718] [cursor=pointer]
                      - generic [ref=f5e724]:
                        - generic [ref=f5e725]:
                          - generic [ref=f5e726]: Ouvre à
                          - textbox "Ouvre à" [ref=f5e728]: 19:00
                        - generic [ref=f5e729]:
                          - generic [ref=f5e730]: Ferme à
                          - textbox "Ferme à" [ref=f5e732]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f5e733] [cursor=pointer]
                      - generic [ref=f5e738]:
                        - button "Ajouter une plage" [ref=f5e739] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f5e743] [cursor=pointer]:
                          - generic [ref=f5e748]: Copier sur tous les jours
              - region [ref=f5e749]:
                - generic [ref=f5e751]:
                  - generic [aria-hidden] [ref=f5e752]: "5"
                  - generic [ref=f5e753]:
                    - heading "Réglages des réservations" [level=2] [ref=f5e754]
                    - paragraph [ref=f5e755]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f5e756]:
                  - generic [ref=f5e758]:
                    - generic [ref=f5e759] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f5e760]
                      - generic [ref=f5e761]:
                        - generic [ref=f5e762]: Confirmation immédiate
                        - generic [ref=f5e767]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f5e768] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f5e769]
                      - generic [ref=f5e770]:
                        - generic [ref=f5e771]: J’accepte chaque demande
                        - generic [ref=f5e778]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f5e779]:
                  - generic [ref=f5e780]:
                    - generic [ref=f5e781]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f5e783]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f5e784]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f5e785]:
                    - generic [ref=f5e786]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f5e789] [cursor=pointer]:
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
                    - paragraph [ref=f5e790]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f5e791]:
                  - generic [ref=f5e795]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f5e796]:
                - link "Annuler" [ref=f5e797] [cursor=pointer]:
                  - /url: /partner/tables/3260dea1-78be-4355-b6a2-52d84129ee58
                - button "Aucune modification" [disabled] [ref=f5e799]
            - region [ref=f5e806]:
              - generic [ref=f5e808]:
                - generic [aria-hidden] [ref=f5e809]: "6"
                - generic [ref=f5e810]:
                  - heading "Zones et tables" [level=2] [ref=f5e811]
                  - paragraph [ref=f5e812]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f5e813]:
                - generic [ref=f5e814]:
                  - generic [ref=f5e815]:
                    - heading "Zones" [level=3] [ref=f5e816]
                    - paragraph [ref=f5e817]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f5e818]:
                    - listitem [ref=f5e819]:
                      - generic [ref=f5e820]:
                        - generic [ref=f5e821]:
                          - generic [ref=f5e822]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e824]: Salle climatisée
                        - generic [ref=f5e825]:
                          - button "Désactiver la zone Salle climatisée" [ref=f5e826] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f5e833] [cursor=pointer]
                    - listitem [ref=f5e838]:
                      - generic [ref=f5e839]:
                        - generic [ref=f5e840]:
                          - generic [ref=f5e841]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f5e843]: Terrasse
                        - generic [ref=f5e844]:
                          - button "Désactiver la zone Terrasse" [ref=f5e845] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f5e852] [cursor=pointer]
                  - generic [ref=f5e857]:
                    - generic [ref=f5e858]:
                      - generic [ref=f5e859]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f5e861]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f5e862] [cursor=pointer]
                - generic [ref=f5e866]:
                  - generic [ref=f5e867]:
                    - heading "Tables" [level=3] [ref=f5e868]
                    - paragraph [ref=f5e869]: 8 tables proposées · 36 places
                  - list [ref=f5e875]:
                    - listitem [ref=f5e876]:
                      - generic [ref=f5e877]:
                        - generic [ref=f5e878]:
                          - generic [ref=f5e879]: Numéro
                          - textbox "Numéro" [ref=f5e881]: "1"
                        - generic [ref=f5e882]:
                          - generic [ref=f5e883]: Places
                          - textbox "Places" [ref=f5e885]: "2"
                        - generic [ref=f5e886]:
                          - generic [ref=f5e887]: Minimum
                          - textbox "Minimum" [ref=f5e889]:
                            - /placeholder: "1"
                        - generic [ref=f5e890]:
                          - generic [ref=f5e891]: Zone
                          - combobox "Zone" [ref=f5e894] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e895]:
                          - button "Désactiver la table 1" [ref=f5e896] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f5e903] [cursor=pointer]
                    - listitem [ref=f5e908]:
                      - generic [ref=f5e909]:
                        - generic [ref=f5e910]:
                          - generic [ref=f5e911]: Numéro
                          - textbox "Numéro" [ref=f5e913]: "2"
                        - generic [ref=f5e914]:
                          - generic [ref=f5e915]: Places
                          - textbox "Places" [ref=f5e917]: "2"
                        - generic [ref=f5e918]:
                          - generic [ref=f5e919]: Minimum
                          - textbox "Minimum" [ref=f5e921]:
                            - /placeholder: "1"
                        - generic [ref=f5e922]:
                          - generic [ref=f5e923]: Zone
                          - combobox "Zone" [ref=f5e926] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e927]:
                          - button "Désactiver la table 2" [ref=f5e928] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f5e935] [cursor=pointer]
                    - listitem [ref=f5e940]:
                      - generic [ref=f5e941]:
                        - generic [ref=f5e942]:
                          - generic [ref=f5e943]: Numéro
                          - textbox "Numéro" [ref=f5e945]: "3"
                        - generic [ref=f5e946]:
                          - generic [ref=f5e947]: Places
                          - textbox "Places" [ref=f5e949]: "4"
                        - generic [ref=f5e950]:
                          - generic [ref=f5e951]: Minimum
                          - textbox "Minimum" [ref=f5e953]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e954]:
                          - generic [ref=f5e955]: Zone
                          - combobox "Zone" [ref=f5e958] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e959]:
                          - button "Désactiver la table 3" [ref=f5e960] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f5e967] [cursor=pointer]
                    - listitem [ref=f5e972]:
                      - generic [ref=f5e973]:
                        - generic [ref=f5e974]:
                          - generic [ref=f5e975]: Numéro
                          - textbox "Numéro" [ref=f5e977]: "4"
                        - generic [ref=f5e978]:
                          - generic [ref=f5e979]: Places
                          - textbox "Places" [ref=f5e981]: "4"
                        - generic [ref=f5e982]:
                          - generic [ref=f5e983]: Minimum
                          - textbox "Minimum" [ref=f5e985]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e986]:
                          - generic [ref=f5e987]: Zone
                          - combobox "Zone" [ref=f5e990] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e991]:
                          - button "Désactiver la table 4" [ref=f5e992] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f5e999] [cursor=pointer]
                    - listitem [ref=f5e1004]:
                      - generic [ref=f5e1005]:
                        - generic [ref=f5e1006]:
                          - generic [ref=f5e1007]: Numéro
                          - textbox "Numéro" [ref=f5e1009]: "5"
                        - generic [ref=f5e1010]:
                          - generic [ref=f5e1011]: Places
                          - textbox "Places" [ref=f5e1013]: "6"
                        - generic [ref=f5e1014]:
                          - generic [ref=f5e1015]: Minimum
                          - textbox "Minimum" [ref=f5e1017]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1018]:
                          - generic [ref=f5e1019]: Zone
                          - combobox "Zone" [ref=f5e1022] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f5e1023]:
                          - button "Désactiver la table 5" [ref=f5e1024] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f5e1031] [cursor=pointer]
                    - listitem [ref=f5e1036]:
                      - generic [ref=f5e1037]:
                        - generic [ref=f5e1038]:
                          - generic [ref=f5e1039]: Numéro
                          - textbox "Numéro" [ref=f5e1041]: "6"
                        - generic [ref=f5e1042]:
                          - generic [ref=f5e1043]: Places
                          - textbox "Places" [ref=f5e1045]: "4"
                        - generic [ref=f5e1046]:
                          - generic [ref=f5e1047]: Minimum
                          - textbox "Minimum" [ref=f5e1049]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f5e1050]:
                          - generic [ref=f5e1051]: Zone
                          - combobox "Zone" [ref=f5e1054] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1055]:
                          - button "Désactiver la table 6" [ref=f5e1056] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f5e1063] [cursor=pointer]
                    - listitem [ref=f5e1068]:
                      - generic [ref=f5e1069]:
                        - generic [ref=f5e1070]:
                          - generic [ref=f5e1071]: Numéro
                          - textbox "Numéro" [ref=f5e1073]: "7"
                        - generic [ref=f5e1074]:
                          - generic [ref=f5e1075]: Places
                          - textbox "Places" [ref=f5e1077]: "6"
                        - generic [ref=f5e1078]:
                          - generic [ref=f5e1079]: Minimum
                          - textbox "Minimum" [ref=f5e1081]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f5e1082]:
                          - generic [ref=f5e1083]: Zone
                          - combobox "Zone" [ref=f5e1086] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1087]:
                          - button "Désactiver la table 7" [ref=f5e1088] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f5e1095] [cursor=pointer]
                    - listitem [ref=f5e1100]:
                      - generic [ref=f5e1101]:
                        - generic [ref=f5e1102]:
                          - generic [ref=f5e1103]: Numéro
                          - textbox "Numéro" [ref=f5e1105]: "8"
                        - generic [ref=f5e1106]:
                          - generic [ref=f5e1107]: Places
                          - textbox "Places" [ref=f5e1109]: "8"
                        - generic [ref=f5e1110]:
                          - generic [ref=f5e1111]: Minimum
                          - textbox "Minimum" [ref=f5e1113]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f5e1114]:
                          - generic [ref=f5e1115]: Zone
                          - combobox "Zone" [ref=f5e1118] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f5e1119]:
                          - button "Désactiver la table 8" [ref=f5e1120] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f5e1127] [cursor=pointer]
                  - generic [ref=f5e1132]:
                    - heading "Ajouter une table" [level=4] [ref=f5e1133]
                    - generic [ref=f5e1134]:
                      - generic [ref=f5e1135]:
                        - generic [ref=f5e1136]: Numéro
                        - textbox "Numéro" [ref=f5e1138]:
                          - /placeholder: "9"
                      - generic [ref=f5e1139]:
                        - generic [ref=f5e1140]: Places
                        - textbox "Places" [ref=f5e1142]: "4"
                      - generic [ref=f5e1143]:
                        - generic [ref=f5e1144]: Minimum
                        - textbox "Minimum" [ref=f5e1146]:
                          - /placeholder: "1"
                      - generic [ref=f5e1147]:
                        - generic [ref=f5e1148]: Zone
                        - combobox "Zone" [ref=f5e1151] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f5e1152] [cursor=pointer]
                    - generic [ref=f5e1156]:
                      - paragraph [ref=f5e1157]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f5e1163]:
                        - generic [ref=f5e1164]:
                          - generic [ref=f5e1165]: Tables
                          - textbox "Tables" [ref=f5e1167]: "5"
                        - generic [ref=f5e1168]:
                          - generic [ref=f5e1169]: Places chacune
                          - textbox "Places chacune" [ref=f5e1171]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f5e1172] [cursor=pointer]
                      - paragraph [ref=f5e1176]
  - alert [ref=f5e1177]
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