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
+   "erreur d'hydratation sur org-tables-modification à 768 px : exception sur /partner/tables/edition/42ac7bb1-1de2-4350-bd84-0006dda9fea9 : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Retour à l’établissement" [ref=f2e134] [cursor=pointer]:
              - /url: /partner/tables/42ac7bb1-1de2-4350-bd84-0006dda9fea9
            - generic [ref=f2e140]:
              - generic [ref=f2e141]: Validé
              - heading "Modifier l’établissement" [level=1] [ref=f2e144]
              - paragraph [ref=f2e145]: La Terrasse du Plateau
          - generic [ref=f2e146]:
            - navigation "Autres réglages de l’établissement" [ref=f2e147]:
              - link "Plan de salle Montré aux clients" [ref=f2e148] [cursor=pointer]:
                - /url: /partner/tables/edition/42ac7bb1-1de2-4350-bd84-0006dda9fea9/plan
                - generic [ref=f2e155]:
                  - generic [ref=f2e156]: Plan de salle
                  - generic [ref=f2e157]: Montré aux clients
              - link "Fermetures exceptionnelles 1 à venir" [ref=f2e160] [cursor=pointer]:
                - /url: /partner/tables/edition/42ac7bb1-1de2-4350-bd84-0006dda9fea9/fermetures
                - generic [ref=f2e166]:
                  - generic [ref=f2e167]: Fermetures exceptionnelles
                  - generic [ref=f2e168]: 1 à venir
            - generic [ref=f2e171]:
              - status [ref=f2e172]:
                - generic [ref=f2e177]:
                  - paragraph [ref=f2e178]: "Cet établissement est validé : il reste visible pendant vos modifications."
                  - generic [ref=f2e179]: Les réservations déjà faites gardent leur heure, leur table et leurs montants.
              - region [ref=f2e180]:
                - generic [ref=f2e182]:
                  - generic [aria-hidden] [ref=f2e183]: "1"
                  - generic [ref=f2e184]:
                    - heading "L’établissement" [level=2] [ref=f2e185]
                    - paragraph [ref=f2e186]: Ce que les clients voient en premier.
                - group "Genre" [ref=f2e187]:
                  - generic [ref=f2e189]:
                    - generic [ref=f2e190] [cursor=pointer]:
                      - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=f2e191]
                      - generic [ref=f2e192]:
                        - generic [ref=f2e193]: Restaurant
                        - generic [ref=f2e200]: Repas assis, déjeuner ou dîner.
                    - generic [ref=f2e201] [cursor=pointer]:
                      - radio "Bar Lounge, bar, rooftop, club." [ref=f2e202]
                      - generic [ref=f2e203]:
                        - generic [ref=f2e204]: Bar
                        - generic [ref=f2e208]: Lounge, bar, rooftop, club.
                    - generic [ref=f2e209] [cursor=pointer]:
                      - radio "Espace Terrasse, plage, espace privatisable." [ref=f2e210]
                      - generic [ref=f2e211]:
                        - generic [ref=f2e212]: Espace
                        - generic [ref=f2e217]: Terrasse, plage, espace privatisable.
                - generic [ref=f2e218]:
                  - generic [ref=f2e220]:
                    - text: Nom*
                    - generic [ref=f2e221]: (obligatoire)
                  - textbox "Nom (obligatoire)" [ref=f2e222]:
                    - /placeholder: "Par exemple : Le Lagon 1"
                    - text: La Terrasse du Plateau
                - generic [ref=f2e223]:
                  - generic [ref=f2e224]:
                    - generic [ref=f2e225]: Description
                    - generic [ref=f2e226]: 180 / 2000
                  - textbox "Description" [ref=f2e227]:
                    - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
                    - text: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
              - region [ref=f2e228]:
                - generic [ref=f2e230]:
                  - generic [aria-hidden] [ref=f2e231]: "2"
                  - generic [ref=f2e232]:
                    - heading "Adresse et position" [level=2] [ref=f2e233]
                    - paragraph [ref=f2e234]: Pour que les clients vous trouvent.
                - generic [ref=f2e235]:
                  - generic [ref=f2e236]:
                    - generic [ref=f2e238]:
                      - text: Adresse*
                      - generic [ref=f2e239]: (obligatoire)
                    - textbox "Adresse (obligatoire)" [ref=f2e240]:
                      - /placeholder: Rue, quartier, point de repère
                      - text: 8, rue Carnot, Dakar-Plateau
                    - paragraph [ref=f2e241]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                  - generic [ref=f2e242]:
                    - generic [ref=f2e244]:
                      - text: Ville*
                      - generic [ref=f2e245]: (obligatoire)
                    - combobox "Ville (obligatoire)" [ref=f2e247] [cursor=pointer]:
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
                - group "Position sur la carte (obligatoire)" [ref=f2e248]:
                  - generic [ref=f2e249]:
                    - text: Position sur la carte*
                    - generic [ref=f2e250]: (obligatoire)
                  - paragraph [ref=f2e251]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                  - generic [ref=f2e252]:
                    - search "Rechercher un lieu" [ref=f2e253]:
                      - generic [ref=f2e254]:
                        - generic [ref=f2e255]:
                          - generic [ref=f2e256]: Rechercher un lieu
                          - textbox "Rechercher un lieu" [ref=f2e258]:
                            - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                        - button "Rechercher" [ref=f2e259] [cursor=pointer]
                      - generic [ref=f2e265]: "Lieux : © contributeurs OpenStreetMap"
                    - generic [ref=f2e267]:
                      - paragraph [ref=f2e268]: Cliquez sur la carte ou déplacez le repère pour indiquer l’entrée du lieu. Vous pouvez aussi saisir les coordonnées.
                      - button "Ma position" [ref=f2e269] [cursor=pointer]
                    - region "Carte du lieu" [ref=f2e276]:
                      - img "Repère de la position du lieu" [ref=f2e277] [cursor=pointer]
                      - generic:
                        - generic [ref=f2e278]:
                          - button "Zoom avant" [ref=f2e279] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=f2e280] [cursor=pointer]: −
                        - generic [ref=f2e281]:
                          - text: ©
                          - link "Stadia Maps" [ref=f2e282] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=f2e283] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=f2e284] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - generic [ref=f2e285]:
                      - generic [ref=f2e286]:
                        - generic [ref=f2e287]: Latitude
                        - textbox "Latitude" [ref=f2e289]:
                          - /placeholder: "Par exemple : 14.6937"
                          - text: "14.6681"
                      - generic [ref=f2e290]:
                        - generic [ref=f2e291]: Longitude
                        - textbox "Longitude" [ref=f2e293]:
                          - /placeholder: "Par exemple : -17.4441"
                          - text: "-17.4335"
                    - status [ref=f2e294]:
                      - generic [ref=f2e298]: Position choisie
              - region [ref=f2e299]:
                - generic [ref=f2e301]:
                  - generic [aria-hidden] [ref=f2e302]: "3"
                  - generic [ref=f2e303]:
                    - heading "Photos" [level=2] [ref=f2e304]
                    - paragraph [ref=f2e305]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 2 sur 12."
                - generic [ref=f2e306]:
                  - list "Photos de l’établissement, dans l’ordre d’affichage" [ref=f2e307]:
                    - listitem [ref=f2e308]:
                      - generic [ref=f2e309]:
                        - img "Photo de couverture de l’établissement" [ref=f2e310]
                        - generic [ref=f2e311]: Couverture
                      - generic [ref=f2e312]:
                        - generic [ref=f2e313]: "1"
                        - generic [ref=f2e314]:
                          - button "Placer la photo 1 avant" [disabled] [ref=f2e315]
                          - button "Placer la photo 1 après" [ref=f2e319] [cursor=pointer]
                          - button "Retirer la photo 1" [ref=f2e323] [cursor=pointer]
                    - listitem [ref=f2e328]:
                      - img "Photo 2 de l’établissement" [ref=f2e330]
                      - generic [ref=f2e331]:
                        - generic [ref=f2e332]: "2"
                        - generic [ref=f2e333]:
                          - button "Placer la photo 2 avant" [ref=f2e334] [cursor=pointer]
                          - button "Placer la photo 2 après" [disabled] [ref=f2e338]
                          - button "Retirer la photo 2" [ref=f2e342] [cursor=pointer]
                  - paragraph [ref=f2e347]
                  - generic [ref=f2e348]:
                    - generic [ref=f2e349]: Ajouter une autre photo
                    - button "Ajouter une autre photo" [ref=f2e350]
                    - generic [ref=f2e351] [cursor=pointer]: Choisir une image ou la déposer ici
                    - paragraph [ref=f2e358]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
              - region [ref=f2e359]:
                - generic [ref=f2e361]:
                  - generic [aria-hidden] [ref=f2e362]: "4"
                  - generic [ref=f2e363]:
                    - heading "Horaires" [level=2] [ref=f2e364]
                    - paragraph [ref=f2e365]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
                - list [ref=f2e368]:
                  - listitem [ref=f2e369]:
                    - generic [ref=f2e371]:
                      - generic [ref=f2e372]:
                        - generic [ref=f2e373] [cursor=pointer]: Lundi
                        - paragraph [ref=f2e374]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e375]:
                        - generic [aria-hidden] [ref=f2e376]: Activé
                        - switch "Lundi" [checked] [ref=f2e377] [cursor=pointer]
                    - generic [ref=f2e380]:
                      - generic [ref=f2e382]:
                        - generic [ref=f2e383]:
                          - generic [ref=f2e384]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e386]: 12:00
                        - generic [ref=f2e387]:
                          - generic [ref=f2e388]: Ferme à
                          - textbox "Ferme à" [ref=f2e390]: 15:00
                        - button "Retirer la plage 1 du lundi" [ref=f2e391] [cursor=pointer]
                      - generic [ref=f2e397]:
                        - generic [ref=f2e398]:
                          - generic [ref=f2e399]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e401]: 19:00
                        - generic [ref=f2e402]:
                          - generic [ref=f2e403]: Ferme à
                          - textbox "Ferme à" [ref=f2e405]: 23:30
                        - button "Retirer la plage 2 du lundi" [ref=f2e406] [cursor=pointer]
                      - generic [ref=f2e411]:
                        - button "Ajouter une plage" [ref=f2e412] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du lundi" [ref=f2e416] [cursor=pointer]:
                          - generic [ref=f2e421]: Copier sur tous les jours
                  - listitem [ref=f2e422]:
                    - generic [ref=f2e424]:
                      - generic [ref=f2e425]:
                        - generic [ref=f2e426] [cursor=pointer]: Mardi
                        - paragraph [ref=f2e427]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e428]:
                        - generic [aria-hidden] [ref=f2e429]: Activé
                        - switch "Mardi" [checked] [ref=f2e430] [cursor=pointer]
                    - generic [ref=f2e433]:
                      - generic [ref=f2e435]:
                        - generic [ref=f2e436]:
                          - generic [ref=f2e437]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e439]: 12:00
                        - generic [ref=f2e440]:
                          - generic [ref=f2e441]: Ferme à
                          - textbox "Ferme à" [ref=f2e443]: 15:00
                        - button "Retirer la plage 1 du mardi" [ref=f2e444] [cursor=pointer]
                      - generic [ref=f2e450]:
                        - generic [ref=f2e451]:
                          - generic [ref=f2e452]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e454]: 19:00
                        - generic [ref=f2e455]:
                          - generic [ref=f2e456]: Ferme à
                          - textbox "Ferme à" [ref=f2e458]: 23:30
                        - button "Retirer la plage 2 du mardi" [ref=f2e459] [cursor=pointer]
                      - generic [ref=f2e464]:
                        - button "Ajouter une plage" [ref=f2e465] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mardi" [ref=f2e469] [cursor=pointer]:
                          - generic [ref=f2e474]: Copier sur tous les jours
                  - listitem [ref=f2e475]:
                    - generic [ref=f2e477]:
                      - generic [ref=f2e478]:
                        - generic [ref=f2e479] [cursor=pointer]: Mercredi
                        - paragraph [ref=f2e480]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e481]:
                        - generic [aria-hidden] [ref=f2e482]: Activé
                        - switch "Mercredi" [checked] [ref=f2e483] [cursor=pointer]
                    - generic [ref=f2e486]:
                      - generic [ref=f2e488]:
                        - generic [ref=f2e489]:
                          - generic [ref=f2e490]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e492]: 12:00
                        - generic [ref=f2e493]:
                          - generic [ref=f2e494]: Ferme à
                          - textbox "Ferme à" [ref=f2e496]: 15:00
                        - button "Retirer la plage 1 du mercredi" [ref=f2e497] [cursor=pointer]
                      - generic [ref=f2e503]:
                        - generic [ref=f2e504]:
                          - generic [ref=f2e505]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e507]: 19:00
                        - generic [ref=f2e508]:
                          - generic [ref=f2e509]: Ferme à
                          - textbox "Ferme à" [ref=f2e511]: 23:30
                        - button "Retirer la plage 2 du mercredi" [ref=f2e512] [cursor=pointer]
                      - generic [ref=f2e517]:
                        - button "Ajouter une plage" [ref=f2e518] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du mercredi" [ref=f2e522] [cursor=pointer]:
                          - generic [ref=f2e527]: Copier sur tous les jours
                  - listitem [ref=f2e528]:
                    - generic [ref=f2e530]:
                      - generic [ref=f2e531]:
                        - generic [ref=f2e532] [cursor=pointer]: Jeudi
                        - paragraph [ref=f2e533]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e534]:
                        - generic [aria-hidden] [ref=f2e535]: Activé
                        - switch "Jeudi" [checked] [ref=f2e536] [cursor=pointer]
                    - generic [ref=f2e539]:
                      - generic [ref=f2e541]:
                        - generic [ref=f2e542]:
                          - generic [ref=f2e543]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e545]: 12:00
                        - generic [ref=f2e546]:
                          - generic [ref=f2e547]: Ferme à
                          - textbox "Ferme à" [ref=f2e549]: 15:00
                        - button "Retirer la plage 1 du jeudi" [ref=f2e550] [cursor=pointer]
                      - generic [ref=f2e556]:
                        - generic [ref=f2e557]:
                          - generic [ref=f2e558]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e560]: 19:00
                        - generic [ref=f2e561]:
                          - generic [ref=f2e562]: Ferme à
                          - textbox "Ferme à" [ref=f2e564]: 23:30
                        - button "Retirer la plage 2 du jeudi" [ref=f2e565] [cursor=pointer]
                      - generic [ref=f2e570]:
                        - button "Ajouter une plage" [ref=f2e571] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du jeudi" [ref=f2e575] [cursor=pointer]:
                          - generic [ref=f2e580]: Copier sur tous les jours
                  - listitem [ref=f2e581]:
                    - generic [ref=f2e583]:
                      - generic [ref=f2e584]:
                        - generic [ref=f2e585] [cursor=pointer]: Vendredi
                        - paragraph [ref=f2e586]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e587]:
                        - generic [aria-hidden] [ref=f2e588]: Activé
                        - switch "Vendredi" [checked] [ref=f2e589] [cursor=pointer]
                    - generic [ref=f2e592]:
                      - generic [ref=f2e594]:
                        - generic [ref=f2e595]:
                          - generic [ref=f2e596]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e598]: 12:00
                        - generic [ref=f2e599]:
                          - generic [ref=f2e600]: Ferme à
                          - textbox "Ferme à" [ref=f2e602]: 15:00
                        - button "Retirer la plage 1 du vendredi" [ref=f2e603] [cursor=pointer]
                      - generic [ref=f2e609]:
                        - generic [ref=f2e610]:
                          - generic [ref=f2e611]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e613]: 19:00
                        - generic [ref=f2e614]:
                          - generic [ref=f2e615]: Ferme à
                          - textbox "Ferme à" [ref=f2e617]: 23:30
                        - button "Retirer la plage 2 du vendredi" [ref=f2e618] [cursor=pointer]
                      - generic [ref=f2e623]:
                        - button "Ajouter une plage" [ref=f2e624] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du vendredi" [ref=f2e628] [cursor=pointer]:
                          - generic [ref=f2e633]: Copier sur tous les jours
                  - listitem [ref=f2e634]:
                    - generic [ref=f2e636]:
                      - generic [ref=f2e637]:
                        - generic [ref=f2e638] [cursor=pointer]: Samedi
                        - paragraph [ref=f2e639]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e640]:
                        - generic [aria-hidden] [ref=f2e641]: Activé
                        - switch "Samedi" [checked] [ref=f2e642] [cursor=pointer]
                    - generic [ref=f2e645]:
                      - generic [ref=f2e647]:
                        - generic [ref=f2e648]:
                          - generic [ref=f2e649]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e651]: 12:00
                        - generic [ref=f2e652]:
                          - generic [ref=f2e653]: Ferme à
                          - textbox "Ferme à" [ref=f2e655]: 15:00
                        - button "Retirer la plage 1 du samedi" [ref=f2e656] [cursor=pointer]
                      - generic [ref=f2e662]:
                        - generic [ref=f2e663]:
                          - generic [ref=f2e664]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e666]: 19:00
                        - generic [ref=f2e667]:
                          - generic [ref=f2e668]: Ferme à
                          - textbox "Ferme à" [ref=f2e670]: 23:30
                        - button "Retirer la plage 2 du samedi" [ref=f2e671] [cursor=pointer]
                      - generic [ref=f2e676]:
                        - button "Ajouter une plage" [ref=f2e677] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du samedi" [ref=f2e681] [cursor=pointer]:
                          - generic [ref=f2e686]: Copier sur tous les jours
                  - listitem [ref=f2e687]:
                    - generic [ref=f2e689]:
                      - generic [ref=f2e690]:
                        - generic [ref=f2e691] [cursor=pointer]: Dimanche
                        - paragraph [ref=f2e692]: 12 h à 15 h, 19 h à 23 h 30
                      - generic [ref=f2e693]:
                        - generic [aria-hidden] [ref=f2e694]: Activé
                        - switch "Dimanche" [checked] [ref=f2e695] [cursor=pointer]
                    - generic [ref=f2e698]:
                      - generic [ref=f2e700]:
                        - generic [ref=f2e701]:
                          - generic [ref=f2e702]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e704]: 12:00
                        - generic [ref=f2e705]:
                          - generic [ref=f2e706]: Ferme à
                          - textbox "Ferme à" [ref=f2e708]: 15:00
                        - button "Retirer la plage 1 du dimanche" [ref=f2e709] [cursor=pointer]
                      - generic [ref=f2e715]:
                        - generic [ref=f2e716]:
                          - generic [ref=f2e717]: Ouvre à
                          - textbox "Ouvre à" [ref=f2e719]: 19:00
                        - generic [ref=f2e720]:
                          - generic [ref=f2e721]: Ferme à
                          - textbox "Ferme à" [ref=f2e723]: 23:30
                        - button "Retirer la plage 2 du dimanche" [ref=f2e724] [cursor=pointer]
                      - generic [ref=f2e729]:
                        - button "Ajouter une plage" [ref=f2e730] [cursor=pointer]
                        - button "Copier sur tous les jours les horaires du dimanche" [ref=f2e734] [cursor=pointer]:
                          - generic [ref=f2e739]: Copier sur tous les jours
              - region [ref=f2e740]:
                - generic [ref=f2e742]:
                  - generic [aria-hidden] [ref=f2e743]: "5"
                  - generic [ref=f2e744]:
                    - heading "Réglages des réservations" [level=2] [ref=f2e745]
                    - paragraph [ref=f2e746]: Comment une demande devient une table gardée.
                - group "Confirmation" [ref=f2e747]:
                  - generic [ref=f2e749]:
                    - generic [ref=f2e750] [cursor=pointer]:
                      - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=f2e751]
                      - generic [ref=f2e752]:
                        - generic [ref=f2e753]: Confirmation immédiate
                        - generic [ref=f2e758]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                    - generic [ref=f2e759] [cursor=pointer]:
                      - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=f2e760]
                      - generic [ref=f2e761]:
                        - generic [ref=f2e762]: J’accepte chaque demande
                        - generic [ref=f2e769]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
                - generic [ref=f2e770]:
                  - generic [ref=f2e771]:
                    - generic [ref=f2e772]: Acompte par personne (F CFA)
                    - textbox "Acompte par personne (F CFA)" [ref=f2e774]:
                      - /placeholder: Vide = réservation gratuite
                      - text: "5000"
                    - paragraph [ref=f2e775]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                  - generic [ref=f2e776]:
                    - generic [ref=f2e777]: Durée d’une réservation
                    - combobox "Durée d’une réservation" [ref=f2e780] [cursor=pointer]:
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
                    - paragraph [ref=f2e781]: Le temps pendant lequel la table est gardée pour un groupe.
                - paragraph [ref=f2e782]:
                  - generic [ref=f2e786]: "Avec un acompte, le client paie en réservant pour garder la table. Il est remboursé s’il annule au moins 2 h avant. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
              - generic [ref=f2e787]:
                - link "Annuler" [ref=f2e788] [cursor=pointer]:
                  - /url: /partner/tables/42ac7bb1-1de2-4350-bd84-0006dda9fea9
                - button "Aucune modification" [disabled] [ref=f2e790]
            - region [ref=f2e797]:
              - generic [ref=f2e799]:
                - generic [aria-hidden] [ref=f2e800]: "6"
                - generic [ref=f2e801]:
                  - heading "Zones et tables" [level=2] [ref=f2e802]
                  - paragraph [ref=f2e803]: Chaque changement est enregistré tout de suite. Une table réservée se désactive au lieu d’être supprimée.
              - generic [ref=f2e804]:
                - generic [ref=f2e805]:
                  - generic [ref=f2e806]:
                    - heading "Zones" [level=3] [ref=f2e807]
                    - paragraph [ref=f2e808]: "Terrasse, salle, étage : le client peut choisir où s’asseoir."
                  - list [ref=f2e809]:
                    - listitem [ref=f2e810]:
                      - generic [ref=f2e811]:
                        - generic [ref=f2e812]:
                          - generic [ref=f2e813]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e815]: Salle climatisée
                        - generic [ref=f2e816]:
                          - button "Désactiver la zone Salle climatisée" [ref=f2e817] [cursor=pointer]
                          - button "Supprimer la zone Salle climatisée" [ref=f2e824] [cursor=pointer]
                    - listitem [ref=f2e829]:
                      - generic [ref=f2e830]:
                        - generic [ref=f2e831]:
                          - generic [ref=f2e832]: Nom de la zone
                          - textbox "Nom de la zone" [ref=f2e834]: Terrasse
                        - generic [ref=f2e835]:
                          - button "Désactiver la zone Terrasse" [ref=f2e836] [cursor=pointer]
                          - button "Supprimer la zone Terrasse" [ref=f2e843] [cursor=pointer]
                  - generic [ref=f2e848]:
                    - generic [ref=f2e849]:
                      - generic [ref=f2e850]: Nouvelle zone
                      - textbox "Nouvelle zone" [ref=f2e852]:
                        - /placeholder: "Par exemple : Terrasse"
                    - button "Ajouter la zone" [ref=f2e853] [cursor=pointer]
                - generic [ref=f2e857]:
                  - generic [ref=f2e858]:
                    - heading "Tables" [level=3] [ref=f2e859]
                    - paragraph [ref=f2e860]: 8 tables proposées · 36 places
                  - list [ref=f2e866]:
                    - listitem [ref=f2e867]:
                      - generic [ref=f2e868]:
                        - generic [ref=f2e869]:
                          - generic [ref=f2e870]: Numéro
                          - textbox "Numéro" [ref=f2e872]: "1"
                        - generic [ref=f2e873]:
                          - generic [ref=f2e874]: Places
                          - textbox "Places" [ref=f2e876]: "2"
                        - generic [ref=f2e877]:
                          - generic [ref=f2e878]: Minimum
                          - textbox "Minimum" [ref=f2e880]:
                            - /placeholder: "1"
                        - generic [ref=f2e881]:
                          - generic [ref=f2e882]: Zone
                          - combobox "Zone" [ref=f2e885] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e886]:
                          - button "Désactiver la table 1" [ref=f2e887] [cursor=pointer]
                          - button "Supprimer la table 1" [ref=f2e894] [cursor=pointer]
                    - listitem [ref=f2e899]:
                      - generic [ref=f2e900]:
                        - generic [ref=f2e901]:
                          - generic [ref=f2e902]: Numéro
                          - textbox "Numéro" [ref=f2e904]: "2"
                        - generic [ref=f2e905]:
                          - generic [ref=f2e906]: Places
                          - textbox "Places" [ref=f2e908]: "2"
                        - generic [ref=f2e909]:
                          - generic [ref=f2e910]: Minimum
                          - textbox "Minimum" [ref=f2e912]:
                            - /placeholder: "1"
                        - generic [ref=f2e913]:
                          - generic [ref=f2e914]: Zone
                          - combobox "Zone" [ref=f2e917] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e918]:
                          - button "Désactiver la table 2" [ref=f2e919] [cursor=pointer]
                          - button "Supprimer la table 2" [ref=f2e926] [cursor=pointer]
                    - listitem [ref=f2e931]:
                      - generic [ref=f2e932]:
                        - generic [ref=f2e933]:
                          - generic [ref=f2e934]: Numéro
                          - textbox "Numéro" [ref=f2e936]: "3"
                        - generic [ref=f2e937]:
                          - generic [ref=f2e938]: Places
                          - textbox "Places" [ref=f2e940]: "4"
                        - generic [ref=f2e941]:
                          - generic [ref=f2e942]: Minimum
                          - textbox "Minimum" [ref=f2e944]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e945]:
                          - generic [ref=f2e946]: Zone
                          - combobox "Zone" [ref=f2e949] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e950]:
                          - button "Désactiver la table 3" [ref=f2e951] [cursor=pointer]
                          - button "Supprimer la table 3" [ref=f2e958] [cursor=pointer]
                    - listitem [ref=f2e963]:
                      - generic [ref=f2e964]:
                        - generic [ref=f2e965]:
                          - generic [ref=f2e966]: Numéro
                          - textbox "Numéro" [ref=f2e968]: "4"
                        - generic [ref=f2e969]:
                          - generic [ref=f2e970]: Places
                          - textbox "Places" [ref=f2e972]: "4"
                        - generic [ref=f2e973]:
                          - generic [ref=f2e974]: Minimum
                          - textbox "Minimum" [ref=f2e976]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e977]:
                          - generic [ref=f2e978]: Zone
                          - combobox "Zone" [ref=f2e981] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e982]:
                          - button "Désactiver la table 4" [ref=f2e983] [cursor=pointer]
                          - button "Supprimer la table 4" [ref=f2e990] [cursor=pointer]
                    - listitem [ref=f2e995]:
                      - generic [ref=f2e996]:
                        - generic [ref=f2e997]:
                          - generic [ref=f2e998]: Numéro
                          - textbox "Numéro" [ref=f2e1000]: "5"
                        - generic [ref=f2e1001]:
                          - generic [ref=f2e1002]: Places
                          - textbox "Places" [ref=f2e1004]: "6"
                        - generic [ref=f2e1005]:
                          - generic [ref=f2e1006]: Minimum
                          - textbox "Minimum" [ref=f2e1008]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1009]:
                          - generic [ref=f2e1010]: Zone
                          - combobox "Zone" [ref=f2e1013] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée" [selected]
                            - option "Terrasse"
                        - generic [ref=f2e1014]:
                          - button "Désactiver la table 5" [ref=f2e1015] [cursor=pointer]
                          - button "Supprimer la table 5" [ref=f2e1022] [cursor=pointer]
                    - listitem [ref=f2e1027]:
                      - generic [ref=f2e1028]:
                        - generic [ref=f2e1029]:
                          - generic [ref=f2e1030]: Numéro
                          - textbox "Numéro" [ref=f2e1032]: "6"
                        - generic [ref=f2e1033]:
                          - generic [ref=f2e1034]: Places
                          - textbox "Places" [ref=f2e1036]: "4"
                        - generic [ref=f2e1037]:
                          - generic [ref=f2e1038]: Minimum
                          - textbox "Minimum" [ref=f2e1040]:
                            - /placeholder: "1"
                            - text: "2"
                        - generic [ref=f2e1041]:
                          - generic [ref=f2e1042]: Zone
                          - combobox "Zone" [ref=f2e1045] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1046]:
                          - button "Désactiver la table 6" [ref=f2e1047] [cursor=pointer]
                          - button "Supprimer la table 6" [ref=f2e1054] [cursor=pointer]
                    - listitem [ref=f2e1059]:
                      - generic [ref=f2e1060]:
                        - generic [ref=f2e1061]:
                          - generic [ref=f2e1062]: Numéro
                          - textbox "Numéro" [ref=f2e1064]: "7"
                        - generic [ref=f2e1065]:
                          - generic [ref=f2e1066]: Places
                          - textbox "Places" [ref=f2e1068]: "6"
                        - generic [ref=f2e1069]:
                          - generic [ref=f2e1070]: Minimum
                          - textbox "Minimum" [ref=f2e1072]:
                            - /placeholder: "1"
                            - text: "3"
                        - generic [ref=f2e1073]:
                          - generic [ref=f2e1074]: Zone
                          - combobox "Zone" [ref=f2e1077] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1078]:
                          - button "Désactiver la table 7" [ref=f2e1079] [cursor=pointer]
                          - button "Supprimer la table 7" [ref=f2e1086] [cursor=pointer]
                    - listitem [ref=f2e1091]:
                      - generic [ref=f2e1092]:
                        - generic [ref=f2e1093]:
                          - generic [ref=f2e1094]: Numéro
                          - textbox "Numéro" [ref=f2e1096]: "8"
                        - generic [ref=f2e1097]:
                          - generic [ref=f2e1098]: Places
                          - textbox "Places" [ref=f2e1100]: "8"
                        - generic [ref=f2e1101]:
                          - generic [ref=f2e1102]: Minimum
                          - textbox "Minimum" [ref=f2e1104]:
                            - /placeholder: "1"
                            - text: "4"
                        - generic [ref=f2e1105]:
                          - generic [ref=f2e1106]: Zone
                          - combobox "Zone" [ref=f2e1109] [cursor=pointer]:
                            - option "Sans zone"
                            - option "Salle climatisée"
                            - option "Terrasse" [selected]
                        - generic [ref=f2e1110]:
                          - button "Désactiver la table 8" [ref=f2e1111] [cursor=pointer]
                          - button "Supprimer la table 8" [ref=f2e1118] [cursor=pointer]
                  - generic [ref=f2e1123]:
                    - heading "Ajouter une table" [level=4] [ref=f2e1124]
                    - generic [ref=f2e1125]:
                      - generic [ref=f2e1126]:
                        - generic [ref=f2e1127]: Numéro
                        - textbox "Numéro" [ref=f2e1129]:
                          - /placeholder: "9"
                      - generic [ref=f2e1130]:
                        - generic [ref=f2e1131]: Places
                        - textbox "Places" [ref=f2e1133]: "4"
                      - generic [ref=f2e1134]:
                        - generic [ref=f2e1135]: Minimum
                        - textbox "Minimum" [ref=f2e1137]:
                          - /placeholder: "1"
                      - generic [ref=f2e1138]:
                        - generic [ref=f2e1139]: Zone
                        - combobox "Zone" [ref=f2e1142] [cursor=pointer]:
                          - option "Sans zone" [selected]
                          - option "Salle climatisée"
                          - option "Terrasse"
                      - button "Ajouter" [ref=f2e1143] [cursor=pointer]
                    - generic [ref=f2e1147]:
                      - paragraph [ref=f2e1148]: Ajout rapide, numéros à la suite, dans la zone choisie ci-dessus
                      - generic [ref=f2e1154]:
                        - generic [ref=f2e1155]:
                          - generic [ref=f2e1156]: Tables
                          - textbox "Tables" [ref=f2e1158]: "5"
                        - generic [ref=f2e1159]:
                          - generic [ref=f2e1160]: Places chacune
                          - textbox "Places chacune" [ref=f2e1162]: "4"
                        - button "Ajouter 5 tables de 4" [ref=f2e1163] [cursor=pointer]
                      - paragraph [ref=f2e1167]
  - alert [ref=f2e1168]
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
      |                                                                                        ^ Error: contrôles responsive de org-tables-modification (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```