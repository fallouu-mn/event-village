# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-pilotage-entrees — Pilotage — Entrées
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-pilotage-entrees (clair)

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
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - link "Rechercher un événement…" [ref=f5e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e123]:
          - button "Notifications, 37 non lues" [ref=f5e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e129]: "37"
          - button "Mariama Ndiaye" [ref=f5e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e132]: MN
      - main [ref=f5e134]:
        - generic [ref=f5e136]:
          - generic [ref=f5e137]:
            - link "Mes événements" [ref=f5e139] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f5e144]:
              - generic [ref=f5e145]:
                - generic [ref=f5e146]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e147]': Publié
                  - status [ref=f5e150]: Mis à jour à 02:51
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f5e152]
                - paragraph [ref=f5e153]:
                  - generic [ref=f5e154]:
                    - generic [ref=f5e155]: lun. 14 déc. 2026 à 03:30
                    - generic [ref=f5e158]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f5e163]:
                - link "Mettre en avant" [ref=f5e164] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/6ea02c56-67e3-4ffd-a121-67baf4491b34
                - link "Modifier" [ref=f5e170] [cursor=pointer]:
                  - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34/edit
                - button "Annuler l’événement" [ref=f5e176] [cursor=pointer]
          - generic [ref=f5e182]:
            - tablist "Rubriques du pilotage" [ref=f5e185]:
              - tab "Aperçu" [ref=f5e186] [cursor=pointer]
              - tab "Infos" [ref=f5e188] [cursor=pointer]
              - tab "Ventes" [ref=f5e190] [cursor=pointer]
              - tab "Invitations" [ref=f5e192] [cursor=pointer]
              - tab "Entrées" [selected] [ref=f5e194] [cursor=pointer]
              - tab "Équipe" [ref=f5e196] [cursor=pointer]
              - tab "Caisse" [ref=f5e198] [cursor=pointer]
              - tab "Clôture" [ref=f5e200] [cursor=pointer]
            - tabpanel "Entrées" [ref=f5e202]:
              - generic [ref=f5e203]:
                - generic [ref=f5e204]:
                  - generic [ref=f5e205]:
                    - paragraph [ref=f5e207]: Entrées validées
                    - paragraph [ref=f5e212]: "63"
                    - paragraph [ref=f5e213]: Scans acceptés, guichet compris
                  - generic [ref=f5e214]:
                    - paragraph [ref=f5e216]: Au guichet
                    - paragraph [ref=f5e223]: "17"
                    - paragraph [ref=f5e224]: Billets vendus et validés sur place
                  - generic [ref=f5e225]:
                    - paragraph [ref=f5e227]: Refus
                    - paragraph [ref=f5e232]: "10"
                    - paragraph [ref=f5e233]: Tentatives refusées au contrôle
                  - generic [ref=f5e234]:
                    - paragraph [ref=f5e236]: Liste des invités
                    - paragraph [ref=f5e241]: "0"
                    - paragraph [ref=f5e242]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=f5e243]:
                    - paragraph [ref=f5e245]: Débit
                    - paragraph [ref=f5e250]: 0,0 par minute
                    - paragraph [ref=f5e251]: Moyenne des 5 dernières minutes
                  - generic [ref=f5e252]:
                    - paragraph [ref=f5e254]: Contrôleurs actifs
                    - paragraph [ref=f5e261]: 0 sur 3
                    - paragraph [ref=f5e262]: Un scan dans les 10 dernières minutes
                - paragraph [ref=f5e263]:
                  - text: Mis à jour à
                  - time [ref=f5e264]: 02:51
                - region [ref=f5e265]:
                  - generic [ref=f5e267]:
                    - heading "Tentatives multiples" [level=2] [ref=f5e268]
                    - paragraph [ref=f5e269]: Même billet présenté plusieurs fois en moins de dix minutes, ou billet déjà utilisé.
                  - status [ref=f5e270]:
                    - generic [ref=f5e275]:
                      - paragraph [ref=f5e276]: Billets présentés plusieurs fois
                      - generic [ref=f5e277]: "Vérifiez ces billets avec vos contrôleurs : il peut s’agir d’une capture d’écran partagée."
                  - region "Billets présentés plusieurs fois" [ref=f5e279]:
                    - table [ref=f5e280]:
                      - caption [ref=f5e281]: Billets présentés plusieurs fois
                      - rowgroup [ref=f5e282]:
                        - row [ref=f5e283]:
                          - columnheader "Billet" [ref=f5e284]
                          - columnheader "Catégorie" [ref=f5e285]
                          - columnheader "Tentatives" [ref=f5e286]
                          - columnheader "Dernier résultat" [ref=f5e287]
                          - columnheader "Dernière tentative" [ref=f5e288]
                      - rowgroup [ref=f5e289]:
                        - row [ref=f5e290]:
                          - cell "TCK-20261214-887C406535" [ref=f5e291]
                          - cell "Pass soirée" [ref=f5e292]
                          - cell "2" [ref=f5e293]
                          - cell "Billet d’un autre événement" [ref=f5e294]
                          - cell [ref=f5e295]:
                            - time [ref=f5e296]: 02:08
                        - row [ref=f5e297]:
                          - cell "TCK-20261214-81FD348C69" [ref=f5e298]
                          - cell "Prévente" [ref=f5e299]
                          - cell "2" [ref=f5e300]
                          - cell "Billet déjà utilisé" [ref=f5e301]
                          - cell [ref=f5e302]:
                            - time [ref=f5e303]: 02:02
                        - row [ref=f5e304]:
                          - cell "TCK-20261214-81ECAB6F7B" [ref=f5e305]
                          - cell "Prévente" [ref=f5e306]
                          - cell "3" [ref=f5e307]
                          - cell "Billet déjà utilisé" [ref=f5e308]
                          - cell [ref=f5e309]:
                            - time [ref=f5e310]: 02:01
                - region [ref=f5e311]:
                  - generic [ref=f5e313]:
                    - heading "Par contrôleur" [level=2] [ref=f5e314]
                    - paragraph [ref=f5e315]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - region "Entrées par contrôleur" [ref=f5e317]:
                    - table [ref=f5e318]:
                      - caption [ref=f5e319]: Entrées par contrôleur
                      - rowgroup [ref=f5e320]:
                        - row [ref=f5e321]:
                          - columnheader "Contrôleur" [ref=f5e322]
                          - columnheader "Point d’entrée" [ref=f5e323]
                          - columnheader "Entrées" [ref=f5e324]
                          - columnheader "Refus" [ref=f5e325]
                          - columnheader "Incidents" [ref=f5e326]
                          - columnheader "Dernière activité" [ref=f5e327]
                      - rowgroup [ref=f5e328]:
                        - row [ref=f5e329]:
                          - cell "Ibrahima Gueye" [ref=f5e330]
                          - cell "Entrée principale" [ref=f5e331]
                          - cell "32" [ref=f5e332]
                          - cell "5" [ref=f5e333]
                          - cell "2" [ref=f5e334]
                          - cell [ref=f5e335]:
                            - time [ref=f5e336]: lun. 14 déc. 2026 à 02:35
                        - row [ref=f5e337]:
                          - cell "Lamine Cissé" [ref=f5e338]
                          - cell "Entrée principale" [ref=f5e339]
                          - cell "21" [ref=f5e340]
                          - cell "4" [ref=f5e341]
                          - cell "1" [ref=f5e342]
                          - cell [ref=f5e343]:
                            - time [ref=f5e344]: lun. 14 déc. 2026 à 02:31
                        - row [ref=f5e345]:
                          - cell "Seynabou Ba" [ref=f5e346]
                          - cell "Entrée VIP" [ref=f5e347]
                          - cell "10" [ref=f5e348]
                          - cell "1" [ref=f5e349]
                          - cell "0" [ref=f5e350]
                          - cell [ref=f5e351]:
                            - time [ref=f5e352]: lun. 14 déc. 2026 à 02:27
                - generic [ref=f5e353]:
                  - region [ref=f5e354]:
                    - heading "Par point d’entrée" [level=2] [ref=f5e357]
                    - region "Entrées par point d’entrée" [ref=f5e359]:
                      - table [ref=f5e360]:
                        - caption [ref=f5e361]: Entrées par point d’entrée
                        - rowgroup [ref=f5e362]:
                          - row [ref=f5e363]:
                            - columnheader "Point d’entrée" [ref=f5e364]
                            - columnheader "Entrées" [ref=f5e365]
                            - columnheader "Refus" [ref=f5e366]
                            - columnheader "Débit" [ref=f5e367]
                            - columnheader "Contrôleurs" [ref=f5e368]
                        - rowgroup [ref=f5e369]:
                          - row [ref=f5e370]:
                            - cell "Entrée principale" [ref=f5e371]
                            - cell "53" [ref=f5e372]
                            - cell "9" [ref=f5e373]
                            - cell "0,0 par minute" [ref=f5e374]
                            - cell "0 actif sur 2" [ref=f5e375]
                          - row [ref=f5e376]:
                            - cell "Entrée VIP" [ref=f5e377]
                            - cell "10" [ref=f5e378]
                            - cell "1" [ref=f5e379]
                            - cell "0,0 par minute" [ref=f5e380]
                            - cell "0 actif sur 1" [ref=f5e381]
                  - generic [ref=f5e382]:
                    - region [ref=f5e383]:
                      - heading "Par catégorie" [level=2] [ref=f5e386]
                      - list "Entrées par catégorie" [ref=f5e387]:
                        - listitem [ref=f5e388]:
                          - generic [ref=f5e389]:
                            - generic [ref=f5e390]: Prévente
                            - generic [ref=f5e391]: 14 entrés sur 22
                        - listitem [ref=f5e394]:
                          - generic [ref=f5e395]:
                            - generic [ref=f5e396]: Standard
                            - generic [ref=f5e397]: 39 entrés sur 50
                        - listitem [ref=f5e400]:
                          - generic [ref=f5e401]:
                            - generic [ref=f5e402]: VIP
                            - generic [ref=f5e403]: 9 entrés sur 10
                        - listitem [ref=f5e406]:
                          - generic [ref=f5e407]:
                            - generic [ref=f5e408]: Carré presse
                            - generic [ref=f5e409]: 1 entré sur 1
                        - listitem [ref=f5e412]:
                          - generic [ref=f5e413]:
                            - generic [ref=f5e414]: Invités de la production
                            - generic [ref=f5e415]: 0 entré sur 0
                    - region [ref=f5e417]:
                      - heading "Par origine" [level=2] [ref=f5e420]
                      - list "Entrées par origine" [ref=f5e421]:
                        - listitem [ref=f5e422]:
                          - generic [ref=f5e423]:
                            - generic [ref=f5e424]: En ligne
                            - generic [ref=f5e425]: 46 entrés sur 66
                        - listitem [ref=f5e428]:
                          - generic [ref=f5e429]:
                            - generic [ref=f5e430]: Guichet
                            - generic [ref=f5e431]: 17 entrés sur 17
                        - listitem [ref=f5e434]:
                          - generic [ref=f5e435]:
                            - generic [ref=f5e436]: Gratuit
                            - generic [ref=f5e437]: 0 entré sur 0
                        - listitem [ref=f5e439]:
                          - generic [ref=f5e440]:
                            - generic [ref=f5e441]: Invitation
                            - generic [ref=f5e442]: 0 entré sur 0
                    - region [ref=f5e444]:
                      - generic [ref=f5e446]:
                        - heading "Flux par quart d’heure" [level=2] [ref=f5e447]
                        - paragraph [ref=f5e448]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=f5e449]:
                        - listitem [ref=f5e450]:
                          - generic [ref=f5e451]:
                            - time [ref=f5e453]: lun. 14 déc. 2026 à 00:45
                            - generic [ref=f5e454]: 2 entrées
                        - listitem [ref=f5e457]:
                          - generic [ref=f5e458]:
                            - time [ref=f5e460]: lun. 14 déc. 2026 à 01:00
                            - generic [ref=f5e461]: 11 entrées
                        - listitem [ref=f5e464]:
                          - generic [ref=f5e465]:
                            - time [ref=f5e467]: lun. 14 déc. 2026 à 01:15
                            - generic [ref=f5e468]: 11 entrées
                        - listitem [ref=f5e471]:
                          - generic [ref=f5e472]:
                            - time [ref=f5e474]: lun. 14 déc. 2026 à 01:30
                            - generic [ref=f5e475]: 11 entrées
                        - listitem [ref=f5e478]:
                          - generic [ref=f5e479]:
                            - time [ref=f5e481]: lun. 14 déc. 2026 à 01:45
                            - generic [ref=f5e482]: 11 entrées
                        - listitem [ref=f5e485]:
                          - generic [ref=f5e486]:
                            - time [ref=f5e488]: lun. 14 déc. 2026 à 02:00
                            - generic [ref=f5e489]: 1 entrée10 refus
                        - listitem [ref=f5e492]:
                          - generic [ref=f5e493]:
                            - time [ref=f5e495]: lun. 14 déc. 2026 à 02:15
                            - generic [ref=f5e496]: 12 entrées
                        - listitem [ref=f5e499]:
                          - generic [ref=f5e500]:
                            - time [ref=f5e502]: lun. 14 déc. 2026 à 02:30
                            - generic [ref=f5e503]: 4 entrées
                    - region [ref=f5e506]:
                      - heading "Refus par motif" [level=2] [ref=f5e509]
                      - list "Refus par motif" [ref=f5e510]:
                        - listitem [ref=f5e511]:
                          - generic [ref=f5e512]:
                            - generic [ref=f5e513]: Billet déjà utilisé
                            - generic [ref=f5e514]: 3 refus
                        - listitem [ref=f5e517]:
                          - generic [ref=f5e518]:
                            - generic [ref=f5e519]: QR expiré
                            - generic [ref=f5e520]: 2 refus
                        - listitem [ref=f5e523]:
                          - generic [ref=f5e524]:
                            - generic [ref=f5e525]: Billet d’un autre événement
                            - generic [ref=f5e526]: 2 refus
                        - listitem [ref=f5e529]:
                          - generic [ref=f5e530]:
                            - generic [ref=f5e531]: QR dynamique requis
                            - generic [ref=f5e532]: 1 refus
                        - listitem [ref=f5e535]:
                          - generic [ref=f5e536]:
                            - generic [ref=f5e537]: Billet invalide
                            - generic [ref=f5e538]: 1 refus
                        - listitem [ref=f5e541]:
                          - generic [ref=f5e542]:
                            - generic [ref=f5e543]: Saisie manuelle refusée
                            - generic [ref=f5e544]: 1 refus
                  - region [ref=f5e547]:
                    - generic [ref=f5e549]:
                      - heading "Validations par la liste des invités" [level=2] [ref=f5e550]
                      - paragraph [ref=f5e551]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - paragraph [ref=f5e552]: Aucune entrée validée par la liste des invités.
                - region [ref=f5e553]:
                  - generic [ref=f5e555]:
                    - heading "Débit par minute" [level=2] [ref=f5e556]
                    - paragraph [ref=f5e557]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - list "Entrées par minute" [ref=f5e558]:
                    - listitem [ref=f5e559]:
                      - generic [ref=f5e560]:
                        - time [ref=f5e562]: 02:22
                        - generic [ref=f5e563]: 1 entrée
                    - listitem [ref=f5e566]:
                      - generic [ref=f5e567]:
                        - time [ref=f5e569]: 02:23
                        - generic [ref=f5e570]: 1 entrée
                    - listitem [ref=f5e573]:
                      - generic [ref=f5e574]:
                        - time [ref=f5e576]: 02:24
                        - generic [ref=f5e577]: 1 entrée
                    - listitem [ref=f5e580]:
                      - generic [ref=f5e581]:
                        - time [ref=f5e583]: 02:25
                        - generic [ref=f5e584]: 0 entrée
                    - listitem [ref=f5e586]:
                      - generic [ref=f5e587]:
                        - time [ref=f5e589]: 02:26
                        - generic [ref=f5e590]: 1 entrée
                    - listitem [ref=f5e593]:
                      - generic [ref=f5e594]:
                        - time [ref=f5e596]: 02:27
                        - generic [ref=f5e597]: 1 entrée
                    - listitem [ref=f5e600]:
                      - generic [ref=f5e601]:
                        - time [ref=f5e603]: 02:28
                        - generic [ref=f5e604]: 1 entrée
                    - listitem [ref=f5e607]:
                      - generic [ref=f5e608]:
                        - time [ref=f5e610]: 02:29
                        - generic [ref=f5e611]: 1 entrée
                    - listitem [ref=f5e614]:
                      - generic [ref=f5e615]:
                        - time [ref=f5e617]: 02:30
                        - generic [ref=f5e618]: 0 entrée
                    - listitem [ref=f5e620]:
                      - generic [ref=f5e621]:
                        - time [ref=f5e623]: 02:31
                        - generic [ref=f5e624]: 1 entrée
                    - listitem [ref=f5e627]:
                      - generic [ref=f5e628]:
                        - time [ref=f5e630]: 02:32
                        - generic [ref=f5e631]: 1 entrée
                    - listitem [ref=f5e634]:
                      - generic [ref=f5e635]:
                        - time [ref=f5e637]: 02:33
                        - generic [ref=f5e638]: 0 entrée
                    - listitem [ref=f5e640]:
                      - generic [ref=f5e641]:
                        - time [ref=f5e643]: 02:34
                        - generic [ref=f5e644]: 1 entrée
                    - listitem [ref=f5e647]:
                      - generic [ref=f5e648]:
                        - time [ref=f5e650]: 02:35
                        - generic [ref=f5e651]: 1 entrée
                    - listitem [ref=f5e654]:
                      - generic [ref=f5e655]:
                        - time [ref=f5e657]: 02:36
                        - generic [ref=f5e658]: 0 entrée
                    - listitem [ref=f5e660]:
                      - generic [ref=f5e661]:
                        - time [ref=f5e663]: 02:37
                        - generic [ref=f5e664]: 0 entrée
                    - listitem [ref=f5e666]:
                      - generic [ref=f5e667]:
                        - time [ref=f5e669]: 02:38
                        - generic [ref=f5e670]: 0 entrée
                    - listitem [ref=f5e672]:
                      - generic [ref=f5e673]:
                        - time [ref=f5e675]: 02:39
                        - generic [ref=f5e676]: 0 entrée
                    - listitem [ref=f5e678]:
                      - generic [ref=f5e679]:
                        - time [ref=f5e681]: 02:40
                        - generic [ref=f5e682]: 0 entrée
                    - listitem [ref=f5e684]:
                      - generic [ref=f5e685]:
                        - time [ref=f5e687]: 02:41
                        - generic [ref=f5e688]: 0 entrée
                    - listitem [ref=f5e690]:
                      - generic [ref=f5e691]:
                        - time [ref=f5e693]: 02:42
                        - generic [ref=f5e694]: 0 entrée
                    - listitem [ref=f5e696]:
                      - generic [ref=f5e697]:
                        - time [ref=f5e699]: 02:43
                        - generic [ref=f5e700]: 0 entrée
                    - listitem [ref=f5e702]:
                      - generic [ref=f5e703]:
                        - time [ref=f5e705]: 02:44
                        - generic [ref=f5e706]: 0 entrée
                    - listitem [ref=f5e708]:
                      - generic [ref=f5e709]:
                        - time [ref=f5e711]: 02:45
                        - generic [ref=f5e712]: 0 entrée
                    - listitem [ref=f5e714]:
                      - generic [ref=f5e715]:
                        - time [ref=f5e717]: 02:46
                        - generic [ref=f5e718]: 0 entrée
                    - listitem [ref=f5e720]:
                      - generic [ref=f5e721]:
                        - time [ref=f5e723]: 02:47
                        - generic [ref=f5e724]: 0 entrée
                    - listitem [ref=f5e726]:
                      - generic [ref=f5e727]:
                        - time [ref=f5e729]: 02:48
                        - generic [ref=f5e730]: 0 entrée
                    - listitem [ref=f5e732]:
                      - generic [ref=f5e733]:
                        - time [ref=f5e735]: 02:49
                        - generic [ref=f5e736]: 0 entrée
                    - listitem [ref=f5e738]:
                      - generic [ref=f5e739]:
                        - time [ref=f5e741]: 02:50
                        - generic [ref=f5e742]: 0 entrée
                    - listitem [ref=f5e744]:
                      - generic [ref=f5e745]:
                        - time [ref=f5e747]: 02:51
                        - generic [ref=f5e748]: 0 entrée
                - region [ref=f5e750]:
                  - generic [ref=f5e752]:
                    - heading "Incidents techniques" [level=2] [ref=f5e753]
                    - paragraph [ref=f5e754]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - region "Incidents techniques par contrôleur" [ref=f5e756]:
                    - table [ref=f5e757]:
                      - caption [ref=f5e758]: Incidents techniques par contrôleur
                      - rowgroup [ref=f5e759]:
                        - row [ref=f5e760]:
                          - columnheader "Contrôleur" [ref=f5e761]
                          - columnheader "Incident" [ref=f5e762]
                          - columnheader "Nombre" [ref=f5e763]
                          - columnheader "Dernier" [ref=f5e764]
                      - rowgroup [ref=f5e765]:
                        - row [ref=f5e766]:
                          - cell "Ibrahima Gueye" [ref=f5e767]
                          - cell "Coupure réseau" [ref=f5e768]
                          - cell "2" [ref=f5e769]
                          - cell [ref=f5e770]:
                            - time [ref=f5e771]: 02:05
                        - row [ref=f5e772]:
                          - cell "Lamine Cissé" [ref=f5e773]
                          - cell "Délai de réponse dépassé" [ref=f5e774]
                          - cell "1" [ref=f5e775]
                          - cell [ref=f5e776]:
                            - time [ref=f5e777]: 01:58
  - alert [ref=f5e778]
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
      |                                                                                        ^ Error: contrôles responsive de org-pilotage-entrees (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```