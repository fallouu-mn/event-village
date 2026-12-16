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
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e138]:
            - link "Mes événements" [ref=f2e140] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e145]:
              - generic [ref=f2e146]:
                - generic [ref=f2e147]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e148]': Publié
                  - status [ref=f2e151]: Mis à jour à 15:05
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e153]
                - paragraph [ref=f2e154]:
                  - generic [ref=f2e155]:
                    - generic [ref=f2e156]: mer. 16 déc. 2026 à 15:30
                    - generic [ref=f2e159]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f2e164]:
                - link "Mettre en avant" [ref=f2e165] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                - link "Modifier" [ref=f2e171] [cursor=pointer]:
                  - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                - button "Annuler l’événement" [ref=f2e177] [cursor=pointer]
          - generic [ref=f2e183]:
            - tablist "Rubriques du pilotage" [ref=f2e186]:
              - tab "Aperçu" [ref=f2e187] [cursor=pointer]
              - tab "Infos" [ref=f2e189] [cursor=pointer]
              - tab "Ventes" [ref=f2e191] [cursor=pointer]
              - tab "Invitations" [ref=f2e193] [cursor=pointer]
              - tab "Entrées" [selected] [ref=f2e195] [cursor=pointer]
              - tab "Équipe" [ref=f2e197] [cursor=pointer]
              - tab "Caisse" [ref=f2e199] [cursor=pointer]
              - tab "Clôture" [ref=f2e201] [cursor=pointer]
            - tabpanel "Entrées" [ref=f2e203]:
              - generic [ref=f2e204]:
                - generic [ref=f2e205]:
                  - generic [ref=f2e206]:
                    - paragraph [ref=f2e208]: Entrées validées
                    - paragraph [ref=f2e213]: "63"
                    - paragraph [ref=f2e214]: Scans acceptés, guichet compris
                  - generic [ref=f2e215]:
                    - paragraph [ref=f2e217]: Au guichet
                    - paragraph [ref=f2e224]: "17"
                    - paragraph [ref=f2e225]: Billets vendus et validés sur place
                  - generic [ref=f2e226]:
                    - paragraph [ref=f2e228]: Refus
                    - paragraph [ref=f2e233]: "10"
                    - paragraph [ref=f2e234]: Tentatives refusées au contrôle
                  - generic [ref=f2e235]:
                    - paragraph [ref=f2e237]: Liste des invités
                    - paragraph [ref=f2e242]: "0"
                    - paragraph [ref=f2e243]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=f2e244]:
                    - paragraph [ref=f2e246]: Débit
                    - paragraph [ref=f2e251]: 0,0 par minute
                    - paragraph [ref=f2e252]: Moyenne des 5 dernières minutes
                  - generic [ref=f2e253]:
                    - paragraph [ref=f2e255]: Contrôleurs actifs
                    - paragraph [ref=f2e262]: 0 sur 3
                    - paragraph [ref=f2e263]: Un scan dans les 10 dernières minutes
                - paragraph [ref=f2e264]:
                  - text: Mis à jour à
                  - time [ref=f2e265]: 15:05
                - region [ref=f2e266]:
                  - generic [ref=f2e268]:
                    - heading "Tentatives multiples" [level=2] [ref=f2e269]
                    - paragraph [ref=f2e270]: Même billet présenté plusieurs fois en moins de dix minutes, ou billet déjà utilisé.
                  - status [ref=f2e271]:
                    - generic [ref=f2e276]:
                      - paragraph [ref=f2e277]: Billets présentés plusieurs fois
                      - generic [ref=f2e278]: "Vérifiez ces billets avec vos contrôleurs : il peut s’agir d’une capture d’écran partagée."
                  - region "Billets présentés plusieurs fois" [ref=f2e280]:
                    - table [ref=f2e281]:
                      - caption [ref=f2e282]: Billets présentés plusieurs fois
                      - rowgroup [ref=f2e283]:
                        - row [ref=f2e284]:
                          - columnheader "Billet" [ref=f2e285]
                          - columnheader "Catégorie" [ref=f2e286]
                          - columnheader "Tentatives" [ref=f2e287]
                          - columnheader "Dernier résultat" [ref=f2e288]
                          - columnheader "Dernière tentative" [ref=f2e289]
                      - rowgroup [ref=f2e290]:
                        - row [ref=f2e291]:
                          - cell "TCK-20261216-75D5F811F8" [ref=f2e292]
                          - cell "Pass soirée" [ref=f2e293]
                          - cell "2" [ref=f2e294]
                          - cell "Billet d’un autre événement" [ref=f2e295]
                          - cell [ref=f2e296]:
                            - time [ref=f2e297]: 14:13
                        - row [ref=f2e298]:
                          - cell "TCK-20261216-7D2DEF470E" [ref=f2e299]
                          - cell "Prévente" [ref=f2e300]
                          - cell "2" [ref=f2e301]
                          - cell "Billet déjà utilisé" [ref=f2e302]
                          - cell [ref=f2e303]:
                            - time [ref=f2e304]: 14:08
                        - row [ref=f2e305]:
                          - cell "TCK-20261216-77C4C443A3" [ref=f2e306]
                          - cell "Prévente" [ref=f2e307]
                          - cell "3" [ref=f2e308]
                          - cell "Billet déjà utilisé" [ref=f2e309]
                          - cell [ref=f2e310]:
                            - time [ref=f2e311]: 14:07
                - region [ref=f2e312]:
                  - generic [ref=f2e314]:
                    - heading "Par contrôleur" [level=2] [ref=f2e315]
                    - paragraph [ref=f2e316]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - region "Entrées par contrôleur" [ref=f2e318]:
                    - table [ref=f2e319]:
                      - caption [ref=f2e320]: Entrées par contrôleur
                      - rowgroup [ref=f2e321]:
                        - row [ref=f2e322]:
                          - columnheader "Contrôleur" [ref=f2e323]
                          - columnheader "Point d’entrée" [ref=f2e324]
                          - columnheader "Entrées" [ref=f2e325]
                          - columnheader "Refus" [ref=f2e326]
                          - columnheader "Incidents" [ref=f2e327]
                          - columnheader "Dernière activité" [ref=f2e328]
                      - rowgroup [ref=f2e329]:
                        - row [ref=f2e330]:
                          - cell "Ibrahima Gueye" [ref=f2e331]
                          - cell "Entrée principale" [ref=f2e332]
                          - cell "32" [ref=f2e333]
                          - cell "5" [ref=f2e334]
                          - cell "2" [ref=f2e335]
                          - cell [ref=f2e336]:
                            - time [ref=f2e337]: mer. 16 déc. 2026 à 14:40
                        - row [ref=f2e338]:
                          - cell "Lamine Cissé" [ref=f2e339]
                          - cell "Entrée principale" [ref=f2e340]
                          - cell "21" [ref=f2e341]
                          - cell "4" [ref=f2e342]
                          - cell "1" [ref=f2e343]
                          - cell [ref=f2e344]:
                            - time [ref=f2e345]: mer. 16 déc. 2026 à 14:36
                        - row [ref=f2e346]:
                          - cell "Seynabou Ba" [ref=f2e347]
                          - cell "Entrée VIP" [ref=f2e348]
                          - cell "10" [ref=f2e349]
                          - cell "1" [ref=f2e350]
                          - cell "0" [ref=f2e351]
                          - cell [ref=f2e352]:
                            - time [ref=f2e353]: mer. 16 déc. 2026 à 14:32
                - generic [ref=f2e354]:
                  - region [ref=f2e355]:
                    - heading "Par point d’entrée" [level=2] [ref=f2e358]
                    - region "Entrées par point d’entrée" [ref=f2e360]:
                      - table [ref=f2e361]:
                        - caption [ref=f2e362]: Entrées par point d’entrée
                        - rowgroup [ref=f2e363]:
                          - row [ref=f2e364]:
                            - columnheader "Point d’entrée" [ref=f2e365]
                            - columnheader "Entrées" [ref=f2e366]
                            - columnheader "Refus" [ref=f2e367]
                            - columnheader "Débit" [ref=f2e368]
                            - columnheader "Contrôleurs" [ref=f2e369]
                        - rowgroup [ref=f2e370]:
                          - row [ref=f2e371]:
                            - cell "Entrée principale" [ref=f2e372]
                            - cell "53" [ref=f2e373]
                            - cell "9" [ref=f2e374]
                            - cell "0,0 par minute" [ref=f2e375]
                            - cell "0 actif sur 2" [ref=f2e376]
                          - row [ref=f2e377]:
                            - cell "Entrée VIP" [ref=f2e378]
                            - cell "10" [ref=f2e379]
                            - cell "1" [ref=f2e380]
                            - cell "0,0 par minute" [ref=f2e381]
                            - cell "0 actif sur 1" [ref=f2e382]
                  - generic [ref=f2e383]:
                    - region [ref=f2e384]:
                      - heading "Par catégorie" [level=2] [ref=f2e387]
                      - list "Entrées par catégorie" [ref=f2e388]:
                        - listitem [ref=f2e389]:
                          - generic [ref=f2e390]:
                            - generic [ref=f2e391]: Prévente
                            - generic [ref=f2e392]: 14 entrés sur 22
                        - listitem [ref=f2e395]:
                          - generic [ref=f2e396]:
                            - generic [ref=f2e397]: Standard
                            - generic [ref=f2e398]: 39 entrés sur 50
                        - listitem [ref=f2e401]:
                          - generic [ref=f2e402]:
                            - generic [ref=f2e403]: VIP
                            - generic [ref=f2e404]: 9 entrés sur 10
                        - listitem [ref=f2e407]:
                          - generic [ref=f2e408]:
                            - generic [ref=f2e409]: Carré presse
                            - generic [ref=f2e410]: 1 entré sur 1
                        - listitem [ref=f2e413]:
                          - generic [ref=f2e414]:
                            - generic [ref=f2e415]: Invités de la production
                            - generic [ref=f2e416]: 0 entré sur 0
                    - region [ref=f2e418]:
                      - heading "Par origine" [level=2] [ref=f2e421]
                      - list "Entrées par origine" [ref=f2e422]:
                        - listitem [ref=f2e423]:
                          - generic [ref=f2e424]:
                            - generic [ref=f2e425]: En ligne
                            - generic [ref=f2e426]: 46 entrés sur 66
                        - listitem [ref=f2e429]:
                          - generic [ref=f2e430]:
                            - generic [ref=f2e431]: Guichet
                            - generic [ref=f2e432]: 17 entrés sur 17
                        - listitem [ref=f2e435]:
                          - generic [ref=f2e436]:
                            - generic [ref=f2e437]: Gratuit
                            - generic [ref=f2e438]: 0 entré sur 0
                        - listitem [ref=f2e440]:
                          - generic [ref=f2e441]:
                            - generic [ref=f2e442]: Invitation
                            - generic [ref=f2e443]: 0 entré sur 0
                    - region [ref=f2e445]:
                      - generic [ref=f2e447]:
                        - heading "Flux par quart d’heure" [level=2] [ref=f2e448]
                        - paragraph [ref=f2e449]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=f2e450]:
                        - listitem [ref=f2e451]:
                          - generic [ref=f2e452]:
                            - time [ref=f2e454]: mer. 16 déc. 2026 à 13:00
                            - generic [ref=f2e455]: 8 entrées
                        - listitem [ref=f2e458]:
                          - generic [ref=f2e459]:
                            - time [ref=f2e461]: mer. 16 déc. 2026 à 13:15
                            - generic [ref=f2e462]: 12 entrées
                        - listitem [ref=f2e465]:
                          - generic [ref=f2e466]:
                            - time [ref=f2e468]: mer. 16 déc. 2026 à 13:30
                            - generic [ref=f2e469]: 11 entrées
                        - listitem [ref=f2e472]:
                          - generic [ref=f2e473]:
                            - time [ref=f2e475]: mer. 16 déc. 2026 à 13:45
                            - generic [ref=f2e476]: 11 entrées
                        - listitem [ref=f2e479]:
                          - generic [ref=f2e480]:
                            - time [ref=f2e482]: mer. 16 déc. 2026 à 14:00
                            - generic [ref=f2e483]: 4 entrées7 refus
                        - listitem [ref=f2e486]:
                          - generic [ref=f2e487]:
                            - time [ref=f2e489]: mer. 16 déc. 2026 à 14:15
                            - generic [ref=f2e490]: 8 entrées3 refus
                        - listitem [ref=f2e493]:
                          - generic [ref=f2e494]:
                            - time [ref=f2e496]: mer. 16 déc. 2026 à 14:30
                            - generic [ref=f2e497]: 9 entrées
                    - region [ref=f2e500]:
                      - heading "Refus par motif" [level=2] [ref=f2e503]
                      - list "Refus par motif" [ref=f2e504]:
                        - listitem [ref=f2e505]:
                          - generic [ref=f2e506]:
                            - generic [ref=f2e507]: Billet déjà utilisé
                            - generic [ref=f2e508]: 3 refus
                        - listitem [ref=f2e511]:
                          - generic [ref=f2e512]:
                            - generic [ref=f2e513]: QR expiré
                            - generic [ref=f2e514]: 2 refus
                        - listitem [ref=f2e517]:
                          - generic [ref=f2e518]:
                            - generic [ref=f2e519]: Billet d’un autre événement
                            - generic [ref=f2e520]: 2 refus
                        - listitem [ref=f2e523]:
                          - generic [ref=f2e524]:
                            - generic [ref=f2e525]: QR dynamique requis
                            - generic [ref=f2e526]: 1 refus
                        - listitem [ref=f2e529]:
                          - generic [ref=f2e530]:
                            - generic [ref=f2e531]: Billet invalide
                            - generic [ref=f2e532]: 1 refus
                        - listitem [ref=f2e535]:
                          - generic [ref=f2e536]:
                            - generic [ref=f2e537]: Saisie manuelle refusée
                            - generic [ref=f2e538]: 1 refus
                  - region [ref=f2e541]:
                    - generic [ref=f2e543]:
                      - heading "Validations par la liste des invités" [level=2] [ref=f2e544]
                      - paragraph [ref=f2e545]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - paragraph [ref=f2e546]: Aucune entrée validée par la liste des invités.
                - region [ref=f2e547]:
                  - generic [ref=f2e549]:
                    - heading "Débit par minute" [level=2] [ref=f2e550]
                    - paragraph [ref=f2e551]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - list "Entrées par minute" [ref=f2e552]:
                    - listitem [ref=f2e553]:
                      - generic [ref=f2e554]:
                        - time [ref=f2e556]: 14:36
                        - generic [ref=f2e557]: 1 entrée
                    - listitem [ref=f2e560]:
                      - generic [ref=f2e561]:
                        - time [ref=f2e563]: 14:37
                        - generic [ref=f2e564]: 1 entrée
                    - listitem [ref=f2e567]:
                      - generic [ref=f2e568]:
                        - time [ref=f2e570]: 14:38
                        - generic [ref=f2e571]: 0 entrée
                    - listitem [ref=f2e573]:
                      - generic [ref=f2e574]:
                        - time [ref=f2e576]: 14:39
                        - generic [ref=f2e577]: 1 entrée
                    - listitem [ref=f2e580]:
                      - generic [ref=f2e581]:
                        - time [ref=f2e583]: 14:40
                        - generic [ref=f2e584]: 1 entrée
                    - listitem [ref=f2e587]:
                      - generic [ref=f2e588]:
                        - time [ref=f2e590]: 14:41
                        - generic [ref=f2e591]: 0 entrée
                    - listitem [ref=f2e593]:
                      - generic [ref=f2e594]:
                        - time [ref=f2e596]: 14:42
                        - generic [ref=f2e597]: 0 entrée
                    - listitem [ref=f2e599]:
                      - generic [ref=f2e600]:
                        - time [ref=f2e602]: 14:43
                        - generic [ref=f2e603]: 0 entrée
                    - listitem [ref=f2e605]:
                      - generic [ref=f2e606]:
                        - time [ref=f2e608]: 14:44
                        - generic [ref=f2e609]: 0 entrée
                    - listitem [ref=f2e611]:
                      - generic [ref=f2e612]:
                        - time [ref=f2e614]: 14:45
                        - generic [ref=f2e615]: 0 entrée
                    - listitem [ref=f2e617]:
                      - generic [ref=f2e618]:
                        - time [ref=f2e620]: 14:46
                        - generic [ref=f2e621]: 0 entrée
                    - listitem [ref=f2e623]:
                      - generic [ref=f2e624]:
                        - time [ref=f2e626]: 14:47
                        - generic [ref=f2e627]: 0 entrée
                    - listitem [ref=f2e629]:
                      - generic [ref=f2e630]:
                        - time [ref=f2e632]: 14:48
                        - generic [ref=f2e633]: 0 entrée
                    - listitem [ref=f2e635]:
                      - generic [ref=f2e636]:
                        - time [ref=f2e638]: 14:49
                        - generic [ref=f2e639]: 0 entrée
                    - listitem [ref=f2e641]:
                      - generic [ref=f2e642]:
                        - time [ref=f2e644]: 14:50
                        - generic [ref=f2e645]: 0 entrée
                    - listitem [ref=f2e647]:
                      - generic [ref=f2e648]:
                        - time [ref=f2e650]: 14:51
                        - generic [ref=f2e651]: 0 entrée
                    - listitem [ref=f2e653]:
                      - generic [ref=f2e654]:
                        - time [ref=f2e656]: 14:52
                        - generic [ref=f2e657]: 0 entrée
                    - listitem [ref=f2e659]:
                      - generic [ref=f2e660]:
                        - time [ref=f2e662]: 14:53
                        - generic [ref=f2e663]: 0 entrée
                    - listitem [ref=f2e665]:
                      - generic [ref=f2e666]:
                        - time [ref=f2e668]: 14:54
                        - generic [ref=f2e669]: 0 entrée
                    - listitem [ref=f2e671]:
                      - generic [ref=f2e672]:
                        - time [ref=f2e674]: 14:55
                        - generic [ref=f2e675]: 0 entrée
                    - listitem [ref=f2e677]:
                      - generic [ref=f2e678]:
                        - time [ref=f2e680]: 14:56
                        - generic [ref=f2e681]: 0 entrée
                    - listitem [ref=f2e683]:
                      - generic [ref=f2e684]:
                        - time [ref=f2e686]: 14:57
                        - generic [ref=f2e687]: 0 entrée
                    - listitem [ref=f2e689]:
                      - generic [ref=f2e690]:
                        - time [ref=f2e692]: 14:58
                        - generic [ref=f2e693]: 0 entrée
                    - listitem [ref=f2e695]:
                      - generic [ref=f2e696]:
                        - time [ref=f2e698]: 14:59
                        - generic [ref=f2e699]: 0 entrée
                    - listitem [ref=f2e701]:
                      - generic [ref=f2e702]:
                        - time [ref=f2e704]: 15:00
                        - generic [ref=f2e705]: 0 entrée
                    - listitem [ref=f2e707]:
                      - generic [ref=f2e708]:
                        - time [ref=f2e710]: 15:01
                        - generic [ref=f2e711]: 0 entrée
                    - listitem [ref=f2e713]:
                      - generic [ref=f2e714]:
                        - time [ref=f2e716]: 15:02
                        - generic [ref=f2e717]: 0 entrée
                    - listitem [ref=f2e719]:
                      - generic [ref=f2e720]:
                        - time [ref=f2e722]: 15:03
                        - generic [ref=f2e723]: 0 entrée
                    - listitem [ref=f2e725]:
                      - generic [ref=f2e726]:
                        - time [ref=f2e728]: 15:04
                        - generic [ref=f2e729]: 0 entrée
                    - listitem [ref=f2e731]:
                      - generic [ref=f2e732]:
                        - time [ref=f2e734]: 15:05
                        - generic [ref=f2e735]: 0 entrée
                - region [ref=f2e737]:
                  - generic [ref=f2e739]:
                    - heading "Incidents techniques" [level=2] [ref=f2e740]
                    - paragraph [ref=f2e741]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - region "Incidents techniques par contrôleur" [ref=f2e743]:
                    - table [ref=f2e744]:
                      - caption [ref=f2e745]: Incidents techniques par contrôleur
                      - rowgroup [ref=f2e746]:
                        - row [ref=f2e747]:
                          - columnheader "Contrôleur" [ref=f2e748]
                          - columnheader "Incident" [ref=f2e749]
                          - columnheader "Nombre" [ref=f2e750]
                          - columnheader "Dernier" [ref=f2e751]
                      - rowgroup [ref=f2e752]:
                        - row [ref=f2e753]:
                          - cell "Ibrahima Gueye" [ref=f2e754]
                          - cell "Coupure réseau" [ref=f2e755]
                          - cell "2" [ref=f2e756]
                          - cell [ref=f2e757]:
                            - time [ref=f2e758]: 14:11
                        - row [ref=f2e759]:
                          - cell "Lamine Cissé" [ref=f2e760]
                          - cell "Délai de réponse dépassé" [ref=f2e761]
                          - cell "1" [ref=f2e762]
                          - cell [ref=f2e763]:
                            - time [ref=f2e764]: 14:04
  - alert [ref=f2e765]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-entrees (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```