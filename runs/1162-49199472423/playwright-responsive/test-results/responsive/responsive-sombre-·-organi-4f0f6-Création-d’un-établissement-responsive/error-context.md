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
            - link "Mes établissements" [ref=f2e150] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=f2e156]:
              - heading "Ajouter un établissement" [level=1] [ref=f2e157]
              - paragraph [ref=f2e158]: "Décrivez le lieu, ses horaires et ses tables : vos clients réservent en quelques secondes."
          - generic [ref=f2e159]:
            - status [ref=f2e160]:
              - generic [ref=f2e165]:
                - paragraph [ref=f2e166]: L’établissement sera vérifié par l’équipe d’Event Village avant d’être visible.
                - generic [ref=f2e167]: Vous recevrez un message dès qu’il aura été examiné. Votre saisie est gardée sur cet appareil si vous quittez la page.
            - region [ref=f2e168]:
              - generic [ref=f2e170]:
                - generic [aria-hidden] [ref=f2e171]: "1"
                - generic [ref=f2e172]:
                  - heading "L’établissement" [level=2] [ref=f2e173]
                  - paragraph [ref=f2e174]: Ce que les clients voient en premier.
              - group "Genre" [ref=f2e175]:
                - generic [ref=f2e177]:
                  - generic [ref=f2e178] [cursor=pointer]:
                    - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f2e179]
                    - generic [ref=f2e180]:
                      - generic [ref=f2e181]: Restaurant
                      - generic [ref=f2e188]: Repas assis, déjeuner ou dîner.
                  - generic [ref=f2e189] [cursor=pointer]:
                    - radio "Bar Lounge, bar, rooftop, club." [ref=f2e190]
                    - generic [ref=f2e191]:
                      - generic [ref=f2e192]: Bar
                      - generic [ref=f2e196]: Lounge, bar, rooftop, club.
                  - generic [ref=f2e197] [cursor=pointer]:
                    - radio "Espace Terrasse, plage, espace privatisable." [ref=f2e198]
                    - generic [ref=f2e199]:
                      - generic [ref=f2e200]: Espace
                      - generic [ref=f2e205]: Terrasse, plage, espace privatisable.
              - generic [ref=f2e206]:
                - generic [ref=f2e208]:
                  - text: Nom*
                  - generic [ref=f2e209]: (obligatoire)
                - textbox "Nom (obligatoire)" [ref=f2e210]:
                  - /placeholder: "Par exemple : Le Lagon 1"
              - generic [ref=f2e211]:
                - generic [ref=f2e212]:
                  - generic [ref=f2e213]: Description
                  - generic [ref=f2e214]: 0 / 2000
                - textbox "Description" [ref=f2e215]:
                  - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
            - region [ref=f2e216]:
              - generic [ref=f2e218]:
                - generic [aria-hidden] [ref=f2e219]: "2"
                - generic [ref=f2e220]:
                  - heading "Adresse et position" [level=2] [ref=f2e221]
                  - paragraph [ref=f2e222]: Pour que les clients vous trouvent.
              - generic [ref=f2e223]:
                - generic [ref=f2e224]:
                  - generic [ref=f2e226]:
                    - text: Adresse*
                    - generic [ref=f2e227]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=f2e228]:
                    - /placeholder: Rue, quartier, point de repère
                  - paragraph [ref=f2e229]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=f2e230]:
                  - generic [ref=f2e232]:
                    - text: Ville*
                    - generic [ref=f2e233]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=f2e235] [cursor=pointer]:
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
              - group "Position sur la carte (obligatoire)" [ref=f2e236]:
                - generic [ref=f2e237]:
                  - text: Position sur la carte*
                  - generic [ref=f2e238]: (obligatoire)
                - paragraph [ref=f2e239]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                - generic [ref=f2e240]:
                  - search "Rechercher un lieu" [ref=f2e241]:
                    - generic [ref=f2e242]:
                      - generic [ref=f2e243]:
                        - generic [ref=f2e244]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=f2e246]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=f2e247] [cursor=pointer]
                    - generic [ref=f2e253]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=f2e255]:
                    - paragraph [ref=f2e256]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                    - button "Ma position" [ref=f2e257] [cursor=pointer]
                  - region "Carte du lieu" [ref=f2e264]:
                    - generic:
                      - generic [ref=f2e265]:
                        - button "Zoom avant" [ref=f2e266] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e267] [cursor=pointer]: −
                      - generic [ref=f2e268]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e269] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e270] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e271] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - generic [ref=f2e272]:
                    - generic [ref=f2e273]:
                      - generic [ref=f2e274]: Latitude
                      - textbox "Latitude" [ref=f2e276]:
                        - /placeholder: "Par exemple : 14.6937"
                    - generic [ref=f2e277]:
                      - generic [ref=f2e278]: Longitude
                      - textbox "Longitude" [ref=f2e280]:
                        - /placeholder: "Par exemple : -17.4441"
            - region [ref=f2e281]:
              - generic [ref=f2e283]:
                - generic [aria-hidden] [ref=f2e284]: "3"
                - generic [ref=f2e285]:
                  - heading "Photos" [level=2] [ref=f2e286]
                  - paragraph [ref=f2e287]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 0 sur 12."
              - generic [ref=f2e288]:
                - paragraph [ref=f2e289]
                - generic [ref=f2e290]:
                  - generic [ref=f2e291]:
                    - text: Ajouter une photo*
                    - generic [ref=f2e292]: (obligatoire)
                  - button "Ajouter une photo (obligatoire)" [ref=f2e293]
                  - generic [ref=f2e294] [cursor=pointer]: Choisir une image ou la déposer ici
                  - paragraph [ref=f2e301]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
            - region [ref=f2e302]:
              - generic [ref=f2e304]:
                - generic [aria-hidden] [ref=f2e305]: "4"
                - generic [ref=f2e306]:
                  - heading "Horaires" [level=2] [ref=f2e307]
                  - paragraph [ref=f2e308]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
              - list [ref=f2e311]:
                - listitem [ref=f2e312]:
                  - generic [ref=f2e314]:
                    - generic [ref=f2e315]:
                      - generic [ref=f2e316] [cursor=pointer]: Lundi
                      - paragraph [ref=f2e317]: 12 h à 23 h
                    - generic [ref=f2e318]:
                      - generic [aria-hidden] [ref=f2e319]: Activé
                      - switch "Lundi" [checked] [ref=f2e320] [cursor=pointer]
                  - generic [ref=f2e322]:
                    - generic [ref=f2e324]:
                      - generic [ref=f2e325]:
                        - generic [ref=f2e326]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e328]: 12:00
                      - generic [ref=f2e329]:
                        - generic [ref=f2e330]: Ferme à
                        - textbox "Ferme à" [ref=f2e332]: 23:00
                      - button "Retirer la plage 1 du lundi" [ref=f2e333] [cursor=pointer]
                    - generic [ref=f2e338]:
                      - button "Ajouter une plage" [ref=f2e339] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du lundi" [ref=f2e343] [cursor=pointer]:
                        - generic [ref=f2e348]: Copier sur tous les jours
                - listitem [ref=f2e349]:
                  - generic [ref=f2e351]:
                    - generic [ref=f2e352]:
                      - generic [ref=f2e353] [cursor=pointer]: Mardi
                      - paragraph [ref=f2e354]: 12 h à 23 h
                    - generic [ref=f2e355]:
                      - generic [aria-hidden] [ref=f2e356]: Activé
                      - switch "Mardi" [checked] [ref=f2e357] [cursor=pointer]
                  - generic [ref=f2e359]:
                    - generic [ref=f2e361]:
                      - generic [ref=f2e362]:
                        - generic [ref=f2e363]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e365]: 12:00
                      - generic [ref=f2e366]:
                        - generic [ref=f2e367]: Ferme à
                        - textbox "Ferme à" [ref=f2e369]: 23:00
                      - button "Retirer la plage 1 du mardi" [ref=f2e370] [cursor=pointer]
                    - generic [ref=f2e375]:
                      - button "Ajouter une plage" [ref=f2e376] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mardi" [ref=f2e380] [cursor=pointer]:
                        - generic [ref=f2e385]: Copier sur tous les jours
                - listitem [ref=f2e386]:
                  - generic [ref=f2e388]:
                    - generic [ref=f2e389]:
                      - generic [ref=f2e390] [cursor=pointer]: Mercredi
                      - paragraph [ref=f2e391]: 12 h à 23 h
                    - generic [ref=f2e392]:
                      - generic [aria-hidden] [ref=f2e393]: Activé
                      - switch "Mercredi" [checked] [ref=f2e394] [cursor=pointer]
                  - generic [ref=f2e396]:
                    - generic [ref=f2e398]:
                      - generic [ref=f2e399]:
                        - generic [ref=f2e400]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e402]: 12:00
                      - generic [ref=f2e403]:
                        - generic [ref=f2e404]: Ferme à
                        - textbox "Ferme à" [ref=f2e406]: 23:00
                      - button "Retirer la plage 1 du mercredi" [ref=f2e407] [cursor=pointer]
                    - generic [ref=f2e412]:
                      - button "Ajouter une plage" [ref=f2e413] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mercredi" [ref=f2e417] [cursor=pointer]:
                        - generic [ref=f2e422]: Copier sur tous les jours
                - listitem [ref=f2e423]:
                  - generic [ref=f2e425]:
                    - generic [ref=f2e426]:
                      - generic [ref=f2e427] [cursor=pointer]: Jeudi
                      - paragraph [ref=f2e428]: 12 h à 23 h
                    - generic [ref=f2e429]:
                      - generic [aria-hidden] [ref=f2e430]: Activé
                      - switch "Jeudi" [checked] [ref=f2e431] [cursor=pointer]
                  - generic [ref=f2e433]:
                    - generic [ref=f2e435]:
                      - generic [ref=f2e436]:
                        - generic [ref=f2e437]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e439]: 12:00
                      - generic [ref=f2e440]:
                        - generic [ref=f2e441]: Ferme à
                        - textbox "Ferme à" [ref=f2e443]: 23:00
                      - button "Retirer la plage 1 du jeudi" [ref=f2e444] [cursor=pointer]
                    - generic [ref=f2e449]:
                      - button "Ajouter une plage" [ref=f2e450] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du jeudi" [ref=f2e454] [cursor=pointer]:
                        - generic [ref=f2e459]: Copier sur tous les jours
                - listitem [ref=f2e460]:
                  - generic [ref=f2e462]:
                    - generic [ref=f2e463]:
                      - generic [ref=f2e464] [cursor=pointer]: Vendredi
                      - paragraph [ref=f2e465]: 12 h à 23 h
                    - generic [ref=f2e466]:
                      - generic [aria-hidden] [ref=f2e467]: Activé
                      - switch "Vendredi" [checked] [ref=f2e468] [cursor=pointer]
                  - generic [ref=f2e470]:
                    - generic [ref=f2e472]:
                      - generic [ref=f2e473]:
                        - generic [ref=f2e474]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e476]: 12:00
                      - generic [ref=f2e477]:
                        - generic [ref=f2e478]: Ferme à
                        - textbox "Ferme à" [ref=f2e480]: 23:00
                      - button "Retirer la plage 1 du vendredi" [ref=f2e481] [cursor=pointer]
                    - generic [ref=f2e486]:
                      - button "Ajouter une plage" [ref=f2e487] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du vendredi" [ref=f2e491] [cursor=pointer]:
                        - generic [ref=f2e496]: Copier sur tous les jours
                - listitem [ref=f2e497]:
                  - generic [ref=f2e499]:
                    - generic [ref=f2e500]:
                      - generic [ref=f2e501] [cursor=pointer]: Samedi
                      - paragraph [ref=f2e502]: 12 h à 23 h
                    - generic [ref=f2e503]:
                      - generic [aria-hidden] [ref=f2e504]: Activé
                      - switch "Samedi" [checked] [ref=f2e505] [cursor=pointer]
                  - generic [ref=f2e507]:
                    - generic [ref=f2e509]:
                      - generic [ref=f2e510]:
                        - generic [ref=f2e511]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e513]: 12:00
                      - generic [ref=f2e514]:
                        - generic [ref=f2e515]: Ferme à
                        - textbox "Ferme à" [ref=f2e517]: 23:00
                      - button "Retirer la plage 1 du samedi" [ref=f2e518] [cursor=pointer]
                    - generic [ref=f2e523]:
                      - button "Ajouter une plage" [ref=f2e524] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du samedi" [ref=f2e528] [cursor=pointer]:
                        - generic [ref=f2e533]: Copier sur tous les jours
                - listitem [ref=f2e534]:
                  - generic [ref=f2e536]:
                    - generic [ref=f2e537]:
                      - generic [ref=f2e538] [cursor=pointer]: Dimanche
                      - paragraph [ref=f2e539]: 12 h à 23 h
                    - generic [ref=f2e540]:
                      - generic [aria-hidden] [ref=f2e541]: Activé
                      - switch "Dimanche" [checked] [ref=f2e542] [cursor=pointer]
                  - generic [ref=f2e544]:
                    - generic [ref=f2e546]:
                      - generic [ref=f2e547]:
                        - generic [ref=f2e548]: Ouvre à
                        - textbox "Ouvre à" [ref=f2e550]: 12:00
                      - generic [ref=f2e551]:
                        - generic [ref=f2e552]: Ferme à
                        - textbox "Ferme à" [ref=f2e554]: 23:00
                      - button "Retirer la plage 1 du dimanche" [ref=f2e555] [cursor=pointer]
                    - generic [ref=f2e560]:
                      - button "Ajouter une plage" [ref=f2e561] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du dimanche" [ref=f2e565] [cursor=pointer]:
                        - generic [ref=f2e570]: Copier sur tous les jours
            - region [ref=f2e571]:
              - generic [ref=f2e573]:
                - generic [aria-hidden] [ref=f2e574]: "5"
                - generic [ref=f2e575]:
                  - heading "Zones et tables" [level=2] [ref=f2e576]
                  - paragraph [ref=f2e577]: Les tables que vos clients peuvent réserver, avec leur nombre de places.
              - generic [ref=f2e579]:
                - generic [ref=f2e580]:
                  - generic [ref=f2e581]:
                    - heading "Zones (facultatif)" [level=3] [ref=f2e582]
                    - paragraph [ref=f2e583]: "Terrasse, salle, étage, coin VIP : le client peut choisir où s’asseoir."
                  - button "Ajouter une zone" [ref=f2e585] [cursor=pointer]
                - generic [ref=f2e589]:
                  - heading "Ajout rapide" [level=3] [ref=f2e590]
                  - paragraph [ref=f2e596]: Ajoutez plusieurs tables identiques d’un coup, numérotées à la suite.
                  - generic [ref=f2e597]:
                    - generic [ref=f2e598]:
                      - generic [ref=f2e599]: Tables
                      - textbox "Tables" [ref=f2e601]: "5"
                    - generic [ref=f2e602]:
                      - generic [ref=f2e603]: Places chacune
                      - textbox "Places chacune" [ref=f2e605]: "4"
                    - button "Ajouter 5 tables de 4" [ref=f2e606] [cursor=pointer]
                - generic [ref=f2e610]:
                  - generic [ref=f2e611]:
                    - heading "Tables" [level=3] [ref=f2e612]
                    - paragraph [ref=f2e613]: 1 table · 4 places
                  - list [ref=f2e619]:
                    - listitem [ref=f2e620]:
                      - generic [ref=f2e621]:
                        - generic [ref=f2e622]:
                          - generic [ref=f2e623]: Numéro
                          - textbox "Numéro" [ref=f2e625]: "1"
                        - generic [ref=f2e626]:
                          - generic [ref=f2e627]: Places
                          - textbox "Places" [ref=f2e629]: "4"
                        - generic [ref=f2e630]:
                          - generic [ref=f2e631]: Minimum
                          - textbox "Minimum" [ref=f2e633]:
                            - /placeholder: "1"
                        - button "Retirer la table 1" [ref=f2e635] [cursor=pointer]
                  - button "Ajouter une table" [ref=f2e641] [cursor=pointer]
                  - paragraph [ref=f2e645]: "« Minimum » : le plus petit groupe accepté à cette table (laissez vide pour 1). Vous pourrez placer les tables sur un plan de salle après la validation."
                - paragraph [ref=f2e646]
            - region [ref=f2e647]:
              - generic [ref=f2e649]:
                - generic [aria-hidden] [ref=f2e650]: "6"
                - generic [ref=f2e651]:
                  - heading "Réglages des réservations" [level=2] [ref=f2e652]
                  - paragraph [ref=f2e653]: Comment une demande devient une table gardée.
              - group "Confirmation" [ref=f2e654]:
                - generic [ref=f2e656]:
                  - generic [ref=f2e657] [cursor=pointer]:
                    - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f2e658]
                    - generic [ref=f2e659]:
                      - generic [ref=f2e660]: Confirmation immédiate
                      - generic [ref=f2e665]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                  - generic [ref=f2e666] [cursor=pointer]:
                    - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f2e667]
                    - generic [ref=f2e668]:
                      - generic [ref=f2e669]: J’accepte chaque demande
                      - generic [ref=f2e676]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
              - generic [ref=f2e677]:
                - generic [ref=f2e678]:
                  - generic [ref=f2e679]: Acompte par personne (F CFA)
                  - textbox "Acompte par personne (F CFA)" [ref=f2e681]:
                    - /placeholder: Vide = réservation gratuite
                  - paragraph [ref=f2e682]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                - generic [ref=f2e683]:
                  - generic [ref=f2e684]: Durée d’une réservation
                  - combobox "Durée d’une réservation" [ref=f2e687] [cursor=pointer]:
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
                  - paragraph [ref=f2e688]: Le temps pendant lequel la table est gardée pour un groupe.
              - paragraph [ref=f2e689]:
                - generic [ref=f2e693]: "Sans acompte, la réservation est gratuite pour le client. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
            - generic [ref=f2e694]:
              - link "Annuler" [ref=f2e695] [cursor=pointer]:
                - /url: /partner/tables
              - button "Envoyer en validation" [ref=f2e697] [cursor=pointer]
  - alert [ref=f2e703]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-creation (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```