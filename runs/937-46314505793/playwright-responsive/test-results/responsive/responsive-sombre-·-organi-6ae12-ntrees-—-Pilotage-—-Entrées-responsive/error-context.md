# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-pilotage-entrees — Pilotage — Entrées
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-entrees (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-pilotage-entrees à 1440 px : exception sur /partner/events/e3d813ae-d23e-44dc-abf5-f70ba465e520?tab=entrees : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: MN
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Mariama Ndiaye
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e91] [cursor=pointer]
    - generic [ref=f2e99]:
      - banner [ref=f2e100]:
        - link "Rechercher un événement…" [ref=f2e102] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e107]:
          - button "Notifications, 37 non lues" [ref=f2e109] [cursor=pointer]:
            - generic [ref=f2e113]: "37"
          - button "Mariama Ndiaye" [ref=f2e115] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e116]: MN
      - main [ref=f2e118]:
        - generic [ref=f2e120]:
          - generic [ref=f2e121]:
            - link "Mes événements" [ref=f2e123] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e128]:
              - generic [ref=f2e129]:
                - generic [ref=f2e130]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e131]': Publié
                  - status [ref=f2e134]: En direct
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e136]
                - paragraph [ref=f2e137]:
                  - generic [ref=f2e138]:
                    - generic [ref=f2e139]: dim. 29 nov. 2026 à 22:45
                    - generic [ref=f2e142]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f2e147]:
                - link "Modifier" [ref=f2e148] [cursor=pointer]:
                  - /url: /partner/events/e3d813ae-d23e-44dc-abf5-f70ba465e520/edit
                - button "Annuler l’événement" [ref=f2e154] [cursor=pointer]
          - generic [ref=f2e160]:
            - tablist "Rubriques du pilotage" [ref=f2e163]:
              - tab "Aperçu" [ref=f2e164] [cursor=pointer]
              - tab "Infos" [ref=f2e166] [cursor=pointer]
              - tab "Ventes" [ref=f2e168] [cursor=pointer]
              - tab "Invitations" [ref=f2e170] [cursor=pointer]
              - tab "Entrées" [selected] [ref=f2e172] [cursor=pointer]
              - tab "Équipe" [ref=f2e174] [cursor=pointer]
              - tab "Caisse" [ref=f2e176] [cursor=pointer]
              - tab "Clôture" [ref=f2e178] [cursor=pointer]
            - tabpanel "Entrées" [ref=f2e180]:
              - generic [ref=f2e181]:
                - generic [ref=f2e182]:
                  - generic [ref=f2e183]:
                    - paragraph [ref=f2e185]: Entrées validées
                    - paragraph [ref=f2e190]: "63"
                    - paragraph [ref=f2e191]: Scans acceptés, guichet compris
                  - generic [ref=f2e192]:
                    - paragraph [ref=f2e194]: Au guichet
                    - paragraph [ref=f2e201]: "17"
                    - paragraph [ref=f2e202]: Billets vendus et validés sur place
                  - generic [ref=f2e203]:
                    - paragraph [ref=f2e205]: Refus
                    - paragraph [ref=f2e210]: "10"
                    - paragraph [ref=f2e211]: Tentatives refusées au contrôle
                  - generic [ref=f2e212]:
                    - paragraph [ref=f2e214]: Liste des invités
                    - paragraph [ref=f2e219]: "0"
                    - paragraph [ref=f2e220]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=f2e221]:
                    - paragraph [ref=f2e223]: Débit
                    - paragraph [ref=f2e228]: 0,0 par minute
                    - paragraph [ref=f2e229]: Moyenne des 5 dernières minutes
                  - generic [ref=f2e230]:
                    - paragraph [ref=f2e232]: Contrôleurs actifs
                    - paragraph [ref=f2e239]: 0 sur 3
                    - paragraph [ref=f2e240]: Un scan dans les 10 dernières minutes
                - paragraph [ref=f2e241]:
                  - text: Mis à jour à
                  - time [ref=f2e242]: 22:18
                - region [ref=f2e243]:
                  - generic [ref=f2e245]:
                    - heading "Tentatives multiples" [level=2] [ref=f2e246]
                    - paragraph [ref=f2e247]: Même billet présenté plusieurs fois en moins de dix minutes, ou billet déjà utilisé.
                  - status [ref=f2e248]:
                    - generic [ref=f2e253]:
                      - paragraph [ref=f2e254]: Billets présentés plusieurs fois
                      - generic [ref=f2e255]: "Vérifiez ces billets avec vos contrôleurs : il peut s’agir d’une capture d’écran partagée."
                  - region "Billets présentés plusieurs fois" [ref=f2e257]:
                    - table [ref=f2e258]:
                      - caption [ref=f2e259]: Billets présentés plusieurs fois
                      - rowgroup [ref=f2e260]:
                        - row [ref=f2e261]:
                          - columnheader "Billet" [ref=f2e262]
                          - columnheader "Catégorie" [ref=f2e263]
                          - columnheader "Tentatives" [ref=f2e264]
                          - columnheader "Dernier résultat" [ref=f2e265]
                          - columnheader "Dernière tentative" [ref=f2e266]
                      - rowgroup [ref=f2e267]:
                        - row [ref=f2e268]:
                          - cell "TCK-20261129-1DBD9F28E9" [ref=f2e269]
                          - cell "Pass soirée" [ref=f2e270]
                          - cell "2" [ref=f2e271]
                          - cell "Billet d’un autre événement" [ref=f2e272]
                          - cell [ref=f2e273]:
                            - time [ref=f2e274]: 21:24
                        - row [ref=f2e275]:
                          - cell "TCK-20261129-7162658256" [ref=f2e276]
                          - cell "Prévente" [ref=f2e277]
                          - cell "2" [ref=f2e278]
                          - cell "Billet déjà utilisé" [ref=f2e279]
                          - cell [ref=f2e280]:
                            - time [ref=f2e281]: 21:18
                        - row [ref=f2e282]:
                          - cell "TCK-20261129-3CA0DD0007" [ref=f2e283]
                          - cell "Prévente" [ref=f2e284]
                          - cell "3" [ref=f2e285]
                          - cell "Billet déjà utilisé" [ref=f2e286]
                          - cell [ref=f2e287]:
                            - time [ref=f2e288]: 21:17
                - region [ref=f2e289]:
                  - generic [ref=f2e291]:
                    - heading "Par contrôleur" [level=2] [ref=f2e292]
                    - paragraph [ref=f2e293]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - region "Entrées par contrôleur" [ref=f2e295]:
                    - table [ref=f2e296]:
                      - caption [ref=f2e297]: Entrées par contrôleur
                      - rowgroup [ref=f2e298]:
                        - row [ref=f2e299]:
                          - columnheader "Contrôleur" [ref=f2e300]
                          - columnheader "Point d’entrée" [ref=f2e301]
                          - columnheader "Entrées" [ref=f2e302]
                          - columnheader "Refus" [ref=f2e303]
                          - columnheader "Incidents" [ref=f2e304]
                          - columnheader "Dernière activité" [ref=f2e305]
                      - rowgroup [ref=f2e306]:
                        - row [ref=f2e307]:
                          - cell "Ibrahima Gueye" [ref=f2e308]
                          - cell "Entrée principale" [ref=f2e309]
                          - cell "32" [ref=f2e310]
                          - cell "5" [ref=f2e311]
                          - cell "2" [ref=f2e312]
                          - cell [ref=f2e313]:
                            - time [ref=f2e314]: dim. 29 nov. 2026 à 21:51
                        - row [ref=f2e315]:
                          - cell "Lamine Cissé" [ref=f2e316]
                          - cell "Entrée principale" [ref=f2e317]
                          - cell "21" [ref=f2e318]
                          - cell "4" [ref=f2e319]
                          - cell "1" [ref=f2e320]
                          - cell [ref=f2e321]:
                            - time [ref=f2e322]: dim. 29 nov. 2026 à 21:47
                        - row [ref=f2e323]:
                          - cell "Seynabou Ba" [ref=f2e324]
                          - cell "Entrée VIP" [ref=f2e325]
                          - cell "10" [ref=f2e326]
                          - cell "1" [ref=f2e327]
                          - cell "0" [ref=f2e328]
                          - cell [ref=f2e329]:
                            - time [ref=f2e330]: dim. 29 nov. 2026 à 21:43
                - generic [ref=f2e331]:
                  - region [ref=f2e332]:
                    - heading "Par point d’entrée" [level=2] [ref=f2e335]
                    - region "Entrées par point d’entrée" [ref=f2e337]:
                      - table [ref=f2e338]:
                        - caption [ref=f2e339]: Entrées par point d’entrée
                        - rowgroup [ref=f2e340]:
                          - row [ref=f2e341]:
                            - columnheader "Point d’entrée" [ref=f2e342]
                            - columnheader "Entrées" [ref=f2e343]
                            - columnheader "Refus" [ref=f2e344]
                            - columnheader "Débit" [ref=f2e345]
                            - columnheader "Contrôleurs" [ref=f2e346]
                        - rowgroup [ref=f2e347]:
                          - row [ref=f2e348]:
                            - cell "Entrée principale" [ref=f2e349]
                            - cell "53" [ref=f2e350]
                            - cell "9" [ref=f2e351]
                            - cell "0,0 par minute" [ref=f2e352]
                            - cell "0 actif sur 2" [ref=f2e353]
                          - row [ref=f2e354]:
                            - cell "Entrée VIP" [ref=f2e355]
                            - cell "10" [ref=f2e356]
                            - cell "1" [ref=f2e357]
                            - cell "0,0 par minute" [ref=f2e358]
                            - cell "0 actif sur 1" [ref=f2e359]
                  - generic [ref=f2e360]:
                    - region [ref=f2e361]:
                      - heading "Par catégorie" [level=2] [ref=f2e364]
                      - list "Entrées par catégorie" [ref=f2e365]:
                        - listitem [ref=f2e366]:
                          - generic [ref=f2e367]:
                            - generic [ref=f2e368]: Prévente
                            - generic [ref=f2e369]: 14 entrés sur 22
                        - listitem [ref=f2e372]:
                          - generic [ref=f2e373]:
                            - generic [ref=f2e374]: Standard
                            - generic [ref=f2e375]: 39 entrés sur 50
                        - listitem [ref=f2e378]:
                          - generic [ref=f2e379]:
                            - generic [ref=f2e380]: VIP
                            - generic [ref=f2e381]: 9 entrés sur 10
                        - listitem [ref=f2e384]:
                          - generic [ref=f2e385]:
                            - generic [ref=f2e386]: Carré presse
                            - generic [ref=f2e387]: 1 entré sur 1
                        - listitem [ref=f2e390]:
                          - generic [ref=f2e391]:
                            - generic [ref=f2e392]: Invités de la production
                            - generic [ref=f2e393]: 0 entré sur 0
                    - region [ref=f2e395]:
                      - heading "Par origine" [level=2] [ref=f2e398]
                      - list "Entrées par origine" [ref=f2e399]:
                        - listitem [ref=f2e400]:
                          - generic [ref=f2e401]:
                            - generic [ref=f2e402]: En ligne
                            - generic [ref=f2e403]: 46 entrés sur 66
                        - listitem [ref=f2e406]:
                          - generic [ref=f2e407]:
                            - generic [ref=f2e408]: Guichet
                            - generic [ref=f2e409]: 17 entrés sur 17
                        - listitem [ref=f2e412]:
                          - generic [ref=f2e413]:
                            - generic [ref=f2e414]: Gratuit
                            - generic [ref=f2e415]: 0 entré sur 0
                        - listitem [ref=f2e417]:
                          - generic [ref=f2e418]:
                            - generic [ref=f2e419]: Invitation
                            - generic [ref=f2e420]: 0 entré sur 0
                    - region [ref=f2e422]:
                      - generic [ref=f2e424]:
                        - heading "Flux par quart d’heure" [level=2] [ref=f2e425]
                        - paragraph [ref=f2e426]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=f2e427]:
                        - listitem [ref=f2e428]:
                          - generic [ref=f2e429]:
                            - time [ref=f2e431]: dim. 29 nov. 2026 à 20:00
                            - generic [ref=f2e432]: 1 entrée
                        - listitem [ref=f2e435]:
                          - generic [ref=f2e436]:
                            - time [ref=f2e438]: dim. 29 nov. 2026 à 20:15
                            - generic [ref=f2e439]: 11 entrées
                        - listitem [ref=f2e442]:
                          - generic [ref=f2e443]:
                            - time [ref=f2e445]: dim. 29 nov. 2026 à 20:30
                            - generic [ref=f2e446]: 11 entrées
                        - listitem [ref=f2e449]:
                          - generic [ref=f2e450]:
                            - time [ref=f2e452]: dim. 29 nov. 2026 à 20:45
                            - generic [ref=f2e453]: 11 entrées
                        - listitem [ref=f2e456]:
                          - generic [ref=f2e457]:
                            - time [ref=f2e459]: dim. 29 nov. 2026 à 21:00
                            - generic [ref=f2e460]: 11 entrées
                        - listitem [ref=f2e463]:
                          - generic [ref=f2e464]:
                            - time [ref=f2e466]: dim. 29 nov. 2026 à 21:15
                            - generic [ref=f2e467]: 1 entrée10 refus
                        - listitem [ref=f2e470]:
                          - generic [ref=f2e471]:
                            - time [ref=f2e473]: dim. 29 nov. 2026 à 21:30
                            - generic [ref=f2e474]: 12 entrées
                        - listitem [ref=f2e477]:
                          - generic [ref=f2e478]:
                            - time [ref=f2e480]: dim. 29 nov. 2026 à 21:45
                            - generic [ref=f2e481]: 5 entrées
                    - region [ref=f2e484]:
                      - heading "Refus par motif" [level=2] [ref=f2e487]
                      - list "Refus par motif" [ref=f2e488]:
                        - listitem [ref=f2e489]:
                          - generic [ref=f2e490]:
                            - generic [ref=f2e491]: Billet déjà utilisé
                            - generic [ref=f2e492]: 3 refus
                        - listitem [ref=f2e495]:
                          - generic [ref=f2e496]:
                            - generic [ref=f2e497]: QR expiré
                            - generic [ref=f2e498]: 2 refus
                        - listitem [ref=f2e501]:
                          - generic [ref=f2e502]:
                            - generic [ref=f2e503]: Billet d’un autre événement
                            - generic [ref=f2e504]: 2 refus
                        - listitem [ref=f2e507]:
                          - generic [ref=f2e508]:
                            - generic [ref=f2e509]: QR dynamique requis
                            - generic [ref=f2e510]: 1 refus
                        - listitem [ref=f2e513]:
                          - generic [ref=f2e514]:
                            - generic [ref=f2e515]: Billet invalide
                            - generic [ref=f2e516]: 1 refus
                        - listitem [ref=f2e519]:
                          - generic [ref=f2e520]:
                            - generic [ref=f2e521]: Saisie manuelle refusée
                            - generic [ref=f2e522]: 1 refus
                  - region [ref=f2e525]:
                    - generic [ref=f2e527]:
                      - heading "Validations par la liste des invités" [level=2] [ref=f2e528]
                      - paragraph [ref=f2e529]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - paragraph [ref=f2e530]: Aucune entrée validée par la liste des invités.
                - region [ref=f2e531]:
                  - generic [ref=f2e533]:
                    - heading "Débit par minute" [level=2] [ref=f2e534]
                    - paragraph [ref=f2e535]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - list "Entrées par minute" [ref=f2e536]:
                    - listitem [ref=f2e537]:
                      - generic [ref=f2e538]:
                        - time [ref=f2e540]: 21:49
                        - generic [ref=f2e541]: 0 entrée
                    - listitem [ref=f2e543]:
                      - generic [ref=f2e544]:
                        - time [ref=f2e546]: 21:50
                        - generic [ref=f2e547]: 1 entrée
                    - listitem [ref=f2e550]:
                      - generic [ref=f2e551]:
                        - time [ref=f2e553]: 21:51
                        - generic [ref=f2e554]: 1 entrée
                    - listitem [ref=f2e557]:
                      - generic [ref=f2e558]:
                        - time [ref=f2e560]: 21:52
                        - generic [ref=f2e561]: 0 entrée
                    - listitem [ref=f2e563]:
                      - generic [ref=f2e564]:
                        - time [ref=f2e566]: 21:53
                        - generic [ref=f2e567]: 0 entrée
                    - listitem [ref=f2e569]:
                      - generic [ref=f2e570]:
                        - time [ref=f2e572]: 21:54
                        - generic [ref=f2e573]: 0 entrée
                    - listitem [ref=f2e575]:
                      - generic [ref=f2e576]:
                        - time [ref=f2e578]: 21:55
                        - generic [ref=f2e579]: 0 entrée
                    - listitem [ref=f2e581]:
                      - generic [ref=f2e582]:
                        - time [ref=f2e584]: 21:56
                        - generic [ref=f2e585]: 0 entrée
                    - listitem [ref=f2e587]:
                      - generic [ref=f2e588]:
                        - time [ref=f2e590]: 21:57
                        - generic [ref=f2e591]: 0 entrée
                    - listitem [ref=f2e593]:
                      - generic [ref=f2e594]:
                        - time [ref=f2e596]: 21:58
                        - generic [ref=f2e597]: 0 entrée
                    - listitem [ref=f2e599]:
                      - generic [ref=f2e600]:
                        - time [ref=f2e602]: 21:59
                        - generic [ref=f2e603]: 0 entrée
                    - listitem [ref=f2e605]:
                      - generic [ref=f2e606]:
                        - time [ref=f2e608]: 22:00
                        - generic [ref=f2e609]: 0 entrée
                    - listitem [ref=f2e611]:
                      - generic [ref=f2e612]:
                        - time [ref=f2e614]: 22:01
                        - generic [ref=f2e615]: 0 entrée
                    - listitem [ref=f2e617]:
                      - generic [ref=f2e618]:
                        - time [ref=f2e620]: 22:02
                        - generic [ref=f2e621]: 0 entrée
                    - listitem [ref=f2e623]:
                      - generic [ref=f2e624]:
                        - time [ref=f2e626]: 22:03
                        - generic [ref=f2e627]: 0 entrée
                    - listitem [ref=f2e629]:
                      - generic [ref=f2e630]:
                        - time [ref=f2e632]: 22:04
                        - generic [ref=f2e633]: 0 entrée
                    - listitem [ref=f2e635]:
                      - generic [ref=f2e636]:
                        - time [ref=f2e638]: 22:05
                        - generic [ref=f2e639]: 0 entrée
                    - listitem [ref=f2e641]:
                      - generic [ref=f2e642]:
                        - time [ref=f2e644]: 22:06
                        - generic [ref=f2e645]: 0 entrée
                    - listitem [ref=f2e647]:
                      - generic [ref=f2e648]:
                        - time [ref=f2e650]: 22:07
                        - generic [ref=f2e651]: 0 entrée
                    - listitem [ref=f2e653]:
                      - generic [ref=f2e654]:
                        - time [ref=f2e656]: 22:08
                        - generic [ref=f2e657]: 0 entrée
                    - listitem [ref=f2e659]:
                      - generic [ref=f2e660]:
                        - time [ref=f2e662]: 22:09
                        - generic [ref=f2e663]: 0 entrée
                    - listitem [ref=f2e665]:
                      - generic [ref=f2e666]:
                        - time [ref=f2e668]: 22:10
                        - generic [ref=f2e669]: 0 entrée
                    - listitem [ref=f2e671]:
                      - generic [ref=f2e672]:
                        - time [ref=f2e674]: 22:11
                        - generic [ref=f2e675]: 0 entrée
                    - listitem [ref=f2e677]:
                      - generic [ref=f2e678]:
                        - time [ref=f2e680]: 22:12
                        - generic [ref=f2e681]: 0 entrée
                    - listitem [ref=f2e683]:
                      - generic [ref=f2e684]:
                        - time [ref=f2e686]: 22:13
                        - generic [ref=f2e687]: 0 entrée
                    - listitem [ref=f2e689]:
                      - generic [ref=f2e690]:
                        - time [ref=f2e692]: 22:14
                        - generic [ref=f2e693]: 0 entrée
                    - listitem [ref=f2e695]:
                      - generic [ref=f2e696]:
                        - time [ref=f2e698]: 22:15
                        - generic [ref=f2e699]: 0 entrée
                    - listitem [ref=f2e701]:
                      - generic [ref=f2e702]:
                        - time [ref=f2e704]: 22:16
                        - generic [ref=f2e705]: 0 entrée
                    - listitem [ref=f2e707]:
                      - generic [ref=f2e708]:
                        - time [ref=f2e710]: 22:17
                        - generic [ref=f2e711]: 0 entrée
                    - listitem [ref=f2e713]:
                      - generic [ref=f2e714]:
                        - time [ref=f2e716]: 22:18
                        - generic [ref=f2e717]: 0 entrée
                - region [ref=f2e719]:
                  - generic [ref=f2e721]:
                    - heading "Incidents techniques" [level=2] [ref=f2e722]
                    - paragraph [ref=f2e723]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - region "Incidents techniques par contrôleur" [ref=f2e725]:
                    - table [ref=f2e726]:
                      - caption [ref=f2e727]: Incidents techniques par contrôleur
                      - rowgroup [ref=f2e728]:
                        - row [ref=f2e729]:
                          - columnheader "Contrôleur" [ref=f2e730]
                          - columnheader "Incident" [ref=f2e731]
                          - columnheader "Nombre" [ref=f2e732]
                          - columnheader "Dernier" [ref=f2e733]
                      - rowgroup [ref=f2e734]:
                        - row [ref=f2e735]:
                          - cell "Ibrahima Gueye" [ref=f2e736]
                          - cell "Coupure réseau" [ref=f2e737]
                          - cell "2" [ref=f2e738]
                          - cell [ref=f2e739]:
                            - time [ref=f2e740]: 21:21
                        - row [ref=f2e741]:
                          - cell "Lamine Cissé" [ref=f2e742]
                          - cell "Délai de réponse dépassé" [ref=f2e743]
                          - cell "1" [ref=f2e744]
                          - cell [ref=f2e745]:
                            - time [ref=f2e746]: 21:14
  - alert [ref=f2e747]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-entrees (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```