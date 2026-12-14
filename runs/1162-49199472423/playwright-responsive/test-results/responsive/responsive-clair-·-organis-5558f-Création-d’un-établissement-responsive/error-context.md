# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tables-creation — Création d’un établissement
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tables-creation (clair)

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
            - link "Mes établissements" [ref=f5e150] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f5e156]:
              - heading "Ajouter un établissement" [level=1] [ref=f5e157]
              - paragraph [ref=f5e158]: "Décrivez le lieu, ses horaires et ses tables : vos clients réservent en quelques secondes."
          - generic [ref=f5e159]:
            - status [ref=f5e160]:
              - generic [ref=f5e165]:
                - paragraph [ref=f5e166]: L’établissement sera vérifié par l’équipe d’Event Village avant d’être visible.
                - generic [ref=f5e167]: Vous recevrez un message dès qu’il aura été examiné. Votre saisie est gardée sur cet appareil si vous quittez la page.
            - region [ref=f5e168]:
              - generic [ref=f5e170]:
                - generic [aria-hidden] [ref=f5e171]: "1"
                - generic [ref=f5e172]:
                  - heading "L’établissement" [level=2] [ref=f5e173]
                  - paragraph [ref=f5e174]: Ce que les clients voient en premier.
              - group "Genre" [ref=f5e175]:
                - generic [ref=f5e177]:
                  - generic [ref=f5e178] [cursor=pointer]:
                    - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f5e179]
                    - generic [ref=f5e180]:
                      - generic [ref=f5e181]: Restaurant
                      - generic [ref=f5e188]: Repas assis, déjeuner ou dîner.
                  - generic [ref=f5e189] [cursor=pointer]:
                    - radio "Bar Lounge, bar, rooftop, club." [ref=f5e190]
                    - generic [ref=f5e191]:
                      - generic [ref=f5e192]: Bar
                      - generic [ref=f5e196]: Lounge, bar, rooftop, club.
                  - generic [ref=f5e197] [cursor=pointer]:
                    - radio "Espace Terrasse, plage, espace privatisable." [ref=f5e198]
                    - generic [ref=f5e199]:
                      - generic [ref=f5e200]: Espace
                      - generic [ref=f5e205]: Terrasse, plage, espace privatisable.
              - generic [ref=f5e206]:
                - generic [ref=f5e208]:
                  - text: Nom*
                  - generic [ref=f5e209]: (obligatoire)
                - textbox "Nom (obligatoire)" [ref=f5e210]:
                  - /placeholder: "Par exemple : Le Lagon 1"
              - generic [ref=f5e211]:
                - generic [ref=f5e212]:
                  - generic [ref=f5e213]: Description
                  - generic [ref=f5e214]: 0 / 2000
                - textbox "Description" [ref=f5e215]:
                  - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
            - region [ref=f5e216]:
              - generic [ref=f5e218]:
                - generic [aria-hidden] [ref=f5e219]: "2"
                - generic [ref=f5e220]:
                  - heading "Adresse et position" [level=2] [ref=f5e221]
                  - paragraph [ref=f5e222]: Pour que les clients vous trouvent.
              - generic [ref=f5e223]:
                - generic [ref=f5e224]:
                  - generic [ref=f5e226]:
                    - text: Adresse*
                    - generic [ref=f5e227]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f5e228]:
                    - /placeholder: Rue, quartier, point de repère
                  - paragraph [ref=f5e229]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=f5e230]:
                  - generic [ref=f5e232]:
                    - text: Ville*
                    - generic [ref=f5e233]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f5e235] [cursor=pointer]:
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
              - group "Position sur la carte (obligatoire)" [ref=f5e236]:
                - generic [ref=f5e237]:
                  - text: Position sur la carte*
                  - generic [ref=f5e238]: (obligatoire)
                - paragraph [ref=f5e239]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                - generic [ref=f5e240]:
                  - search "Rechercher un lieu" [ref=f5e241]:
                    - generic [ref=f5e242]:
                      - generic [ref=f5e243]:
                        - generic [ref=f5e244]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=f5e246]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=f5e247] [cursor=pointer]
                    - generic [ref=f5e253]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=f5e255]:
                    - paragraph [ref=f5e256]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                    - button "Ma position" [ref=f5e257] [cursor=pointer]
                  - region "Carte du lieu" [ref=f5e264]:
                    - generic:
                      - generic [ref=f5e265]:
                        - button "Zoom avant" [ref=f5e266] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f5e267] [cursor=pointer]: −
                      - generic [ref=f5e268]:
                        - text: ©
                        - link "Stadia Maps" [ref=f5e269] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f5e270] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f5e271] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - generic [ref=f5e272]:
                    - generic [ref=f5e273]:
                      - generic [ref=f5e274]: Latitude
                      - textbox "Latitude" [ref=f5e276]:
                        - /placeholder: "Par exemple : 14.6937"
                    - generic [ref=f5e277]:
                      - generic [ref=f5e278]: Longitude
                      - textbox "Longitude" [ref=f5e280]:
                        - /placeholder: "Par exemple : -17.4441"
            - region [ref=f5e281]:
              - generic [ref=f5e283]:
                - generic [aria-hidden] [ref=f5e284]: "3"
                - generic [ref=f5e285]:
                  - heading "Photos" [level=2] [ref=f5e286]
                  - paragraph [ref=f5e287]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 0 sur 12."
              - generic [ref=f5e288]:
                - paragraph [ref=f5e289]
                - generic [ref=f5e290]:
                  - generic [ref=f5e291]:
                    - text: Ajouter une photo*
                    - generic [ref=f5e292]: (obligatoire)
                  - button "Ajouter une photo (obligatoire)" [ref=f5e293]
                  - generic [ref=f5e294] [cursor=pointer]: Choisir une image ou la déposer ici
                  - paragraph [ref=f5e301]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
            - region [ref=f5e302]:
              - generic [ref=f5e304]:
                - generic [aria-hidden] [ref=f5e305]: "4"
                - generic [ref=f5e306]:
                  - heading "Horaires" [level=2] [ref=f5e307]
                  - paragraph [ref=f5e308]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
              - list [ref=f5e311]:
                - listitem [ref=f5e312]:
                  - generic [ref=f5e314]:
                    - generic [ref=f5e315]:
                      - generic [ref=f5e316] [cursor=pointer]: Lundi
                      - paragraph [ref=f5e317]: 12 h à 23 h
                    - generic [ref=f5e318]:
                      - generic [aria-hidden] [ref=f5e319]: Activé
                      - switch "Lundi" [checked] [ref=f5e320] [cursor=pointer]
                  - generic [ref=f5e322]:
                    - generic [ref=f5e324]:
                      - generic [ref=f5e325]:
                        - generic [ref=f5e326]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e328]: 12:00
                      - generic [ref=f5e329]:
                        - generic [ref=f5e330]: Ferme à
                        - textbox "Ferme à" [ref=f5e332]: 23:00
                      - button "Retirer la plage 1 du lundi" [ref=f5e333] [cursor=pointer]
                    - generic [ref=f5e338]:
                      - button "Ajouter une plage" [ref=f5e339] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du lundi" [ref=f5e343] [cursor=pointer]:
                        - generic [ref=f5e348]: Copier sur tous les jours
                - listitem [ref=f5e349]:
                  - generic [ref=f5e351]:
                    - generic [ref=f5e352]:
                      - generic [ref=f5e353] [cursor=pointer]: Mardi
                      - paragraph [ref=f5e354]: 12 h à 23 h
                    - generic [ref=f5e355]:
                      - generic [aria-hidden] [ref=f5e356]: Activé
                      - switch "Mardi" [checked] [ref=f5e357] [cursor=pointer]
                  - generic [ref=f5e359]:
                    - generic [ref=f5e361]:
                      - generic [ref=f5e362]:
                        - generic [ref=f5e363]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e365]: 12:00
                      - generic [ref=f5e366]:
                        - generic [ref=f5e367]: Ferme à
                        - textbox "Ferme à" [ref=f5e369]: 23:00
                      - button "Retirer la plage 1 du mardi" [ref=f5e370] [cursor=pointer]
                    - generic [ref=f5e375]:
                      - button "Ajouter une plage" [ref=f5e376] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mardi" [ref=f5e380] [cursor=pointer]:
                        - generic [ref=f5e385]: Copier sur tous les jours
                - listitem [ref=f5e386]:
                  - generic [ref=f5e388]:
                    - generic [ref=f5e389]:
                      - generic [ref=f5e390] [cursor=pointer]: Mercredi
                      - paragraph [ref=f5e391]: 12 h à 23 h
                    - generic [ref=f5e392]:
                      - generic [aria-hidden] [ref=f5e393]: Activé
                      - switch "Mercredi" [checked] [ref=f5e394] [cursor=pointer]
                  - generic [ref=f5e396]:
                    - generic [ref=f5e398]:
                      - generic [ref=f5e399]:
                        - generic [ref=f5e400]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e402]: 12:00
                      - generic [ref=f5e403]:
                        - generic [ref=f5e404]: Ferme à
                        - textbox "Ferme à" [ref=f5e406]: 23:00
                      - button "Retirer la plage 1 du mercredi" [ref=f5e407] [cursor=pointer]
                    - generic [ref=f5e412]:
                      - button "Ajouter une plage" [ref=f5e413] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mercredi" [ref=f5e417] [cursor=pointer]:
                        - generic [ref=f5e422]: Copier sur tous les jours
                - listitem [ref=f5e423]:
                  - generic [ref=f5e425]:
                    - generic [ref=f5e426]:
                      - generic [ref=f5e427] [cursor=pointer]: Jeudi
                      - paragraph [ref=f5e428]: 12 h à 23 h
                    - generic [ref=f5e429]:
                      - generic [aria-hidden] [ref=f5e430]: Activé
                      - switch "Jeudi" [checked] [ref=f5e431] [cursor=pointer]
                  - generic [ref=f5e433]:
                    - generic [ref=f5e435]:
                      - generic [ref=f5e436]:
                        - generic [ref=f5e437]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e439]: 12:00
                      - generic [ref=f5e440]:
                        - generic [ref=f5e441]: Ferme à
                        - textbox "Ferme à" [ref=f5e443]: 23:00
                      - button "Retirer la plage 1 du jeudi" [ref=f5e444] [cursor=pointer]
                    - generic [ref=f5e449]:
                      - button "Ajouter une plage" [ref=f5e450] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du jeudi" [ref=f5e454] [cursor=pointer]:
                        - generic [ref=f5e459]: Copier sur tous les jours
                - listitem [ref=f5e460]:
                  - generic [ref=f5e462]:
                    - generic [ref=f5e463]:
                      - generic [ref=f5e464] [cursor=pointer]: Vendredi
                      - paragraph [ref=f5e465]: 12 h à 23 h
                    - generic [ref=f5e466]:
                      - generic [aria-hidden] [ref=f5e467]: Activé
                      - switch "Vendredi" [checked] [ref=f5e468] [cursor=pointer]
                  - generic [ref=f5e470]:
                    - generic [ref=f5e472]:
                      - generic [ref=f5e473]:
                        - generic [ref=f5e474]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e476]: 12:00
                      - generic [ref=f5e477]:
                        - generic [ref=f5e478]: Ferme à
                        - textbox "Ferme à" [ref=f5e480]: 23:00
                      - button "Retirer la plage 1 du vendredi" [ref=f5e481] [cursor=pointer]
                    - generic [ref=f5e486]:
                      - button "Ajouter une plage" [ref=f5e487] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du vendredi" [ref=f5e491] [cursor=pointer]:
                        - generic [ref=f5e496]: Copier sur tous les jours
                - listitem [ref=f5e497]:
                  - generic [ref=f5e499]:
                    - generic [ref=f5e500]:
                      - generic [ref=f5e501] [cursor=pointer]: Samedi
                      - paragraph [ref=f5e502]: 12 h à 23 h
                    - generic [ref=f5e503]:
                      - generic [aria-hidden] [ref=f5e504]: Activé
                      - switch "Samedi" [checked] [ref=f5e505] [cursor=pointer]
                  - generic [ref=f5e507]:
                    - generic [ref=f5e509]:
                      - generic [ref=f5e510]:
                        - generic [ref=f5e511]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e513]: 12:00
                      - generic [ref=f5e514]:
                        - generic [ref=f5e515]: Ferme à
                        - textbox "Ferme à" [ref=f5e517]: 23:00
                      - button "Retirer la plage 1 du samedi" [ref=f5e518] [cursor=pointer]
                    - generic [ref=f5e523]:
                      - button "Ajouter une plage" [ref=f5e524] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du samedi" [ref=f5e528] [cursor=pointer]:
                        - generic [ref=f5e533]: Copier sur tous les jours
                - listitem [ref=f5e534]:
                  - generic [ref=f5e536]:
                    - generic [ref=f5e537]:
                      - generic [ref=f5e538] [cursor=pointer]: Dimanche
                      - paragraph [ref=f5e539]: 12 h à 23 h
                    - generic [ref=f5e540]:
                      - generic [aria-hidden] [ref=f5e541]: Activé
                      - switch "Dimanche" [checked] [ref=f5e542] [cursor=pointer]
                  - generic [ref=f5e544]:
                    - generic [ref=f5e546]:
                      - generic [ref=f5e547]:
                        - generic [ref=f5e548]: Ouvre à
                        - textbox "Ouvre à" [ref=f5e550]: 12:00
                      - generic [ref=f5e551]:
                        - generic [ref=f5e552]: Ferme à
                        - textbox "Ferme à" [ref=f5e554]: 23:00
                      - button "Retirer la plage 1 du dimanche" [ref=f5e555] [cursor=pointer]
                    - generic [ref=f5e560]:
                      - button "Ajouter une plage" [ref=f5e561] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du dimanche" [ref=f5e565] [cursor=pointer]:
                        - generic [ref=f5e570]: Copier sur tous les jours
            - region [ref=f5e571]:
              - generic [ref=f5e573]:
                - generic [aria-hidden] [ref=f5e574]: "5"
                - generic [ref=f5e575]:
                  - heading "Zones et tables" [level=2] [ref=f5e576]
                  - paragraph [ref=f5e577]: Les tables que vos clients peuvent réserver, avec leur nombre de places.
              - generic [ref=f5e579]:
                - generic [ref=f5e580]:
                  - generic [ref=f5e581]:
                    - heading "Zones (facultatif)" [level=3] [ref=f5e582]
                    - paragraph [ref=f5e583]: "Terrasse, salle, étage, coin VIP : le client peut choisir où s’asseoir."
                  - button "Ajouter une zone" [ref=f5e585] [cursor=pointer]
                - generic [ref=f5e589]:
                  - heading "Ajout rapide" [level=3] [ref=f5e590]
                  - paragraph [ref=f5e596]: Ajoutez plusieurs tables identiques d’un coup, numérotées à la suite.
                  - generic [ref=f5e597]:
                    - generic [ref=f5e598]:
                      - generic [ref=f5e599]: Tables
                      - textbox "Tables" [ref=f5e601]: "5"
                    - generic [ref=f5e602]:
                      - generic [ref=f5e603]: Places chacune
                      - textbox "Places chacune" [ref=f5e605]: "4"
                    - button "Ajouter 5 tables de 4" [ref=f5e606] [cursor=pointer]
                - generic [ref=f5e610]:
                  - generic [ref=f5e611]:
                    - heading "Tables" [level=3] [ref=f5e612]
                    - paragraph [ref=f5e613]: 1 table · 4 places
                  - list [ref=f5e619]:
                    - listitem [ref=f5e620]:
                      - generic [ref=f5e621]:
                        - generic [ref=f5e622]:
                          - generic [ref=f5e623]: Numéro
                          - textbox "Numéro" [ref=f5e625]: "1"
                        - generic [ref=f5e626]:
                          - generic [ref=f5e627]: Places
                          - textbox "Places" [ref=f5e629]: "4"
                        - generic [ref=f5e630]:
                          - generic [ref=f5e631]: Minimum
                          - textbox "Minimum" [ref=f5e633]:
                            - /placeholder: "1"
                        - button "Retirer la table 1" [ref=f5e635] [cursor=pointer]
                  - button "Ajouter une table" [ref=f5e641] [cursor=pointer]
                  - paragraph [ref=f5e645]: "« Minimum » : le plus petit groupe accepté à cette table (laissez vide pour 1). Vous pourrez placer les tables sur un plan de salle après la validation."
                - paragraph [ref=f5e646]
            - region [ref=f5e647]:
              - generic [ref=f5e649]:
                - generic [aria-hidden] [ref=f5e650]: "6"
                - generic [ref=f5e651]:
                  - heading "Réglages des réservations" [level=2] [ref=f5e652]
                  - paragraph [ref=f5e653]: Comment une demande devient une table gardée.
              - group "Confirmation" [ref=f5e654]:
                - generic [ref=f5e656]:
                  - generic [ref=f5e657] [cursor=pointer]:
                    - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f5e658]
                    - generic [ref=f5e659]:
                      - generic [ref=f5e660]: Confirmation immédiate
                      - generic [ref=f5e665]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                  - generic [ref=f5e666] [cursor=pointer]:
                    - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f5e667]
                    - generic [ref=f5e668]:
                      - generic [ref=f5e669]: J’accepte chaque demande
                      - generic [ref=f5e676]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
              - generic [ref=f5e677]:
                - generic [ref=f5e678]:
                  - generic [ref=f5e679]: Acompte par personne (F CFA)
                  - textbox "Acompte par personne (F CFA)" [ref=f5e681]:
                    - /placeholder: Vide = réservation gratuite
                  - paragraph [ref=f5e682]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                - generic [ref=f5e683]:
                  - generic [ref=f5e684]: Durée d’une réservation
                  - combobox "Durée d’une réservation" [ref=f5e687] [cursor=pointer]:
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
                  - paragraph [ref=f5e688]: Le temps pendant lequel la table est gardée pour un groupe.
              - paragraph [ref=f5e689]:
                - generic [ref=f5e693]: "Sans acompte, la réservation est gratuite pour le client. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
            - generic [ref=f5e694]:
              - link "Annuler" [ref=f5e695] [cursor=pointer]:
                - /url: /partner/tables
              - button "Envoyer en validation" [ref=f5e697] [cursor=pointer]
  - alert [ref=f5e703]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-creation (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```