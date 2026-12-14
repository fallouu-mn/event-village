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
        - link "Rechercher un événement…" [ref=f2e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e123]:
          - button "Notifications, 37 non lues" [ref=f2e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e129]: "37"
          - button "Mariama Ndiaye" [ref=f2e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e132]: MN
      - main [ref=f2e134]:
        - generic [ref=f2e136]:
          - generic [ref=f2e137]:
            - link "Mes événements" [ref=f2e139] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=f2e144]:
              - generic [ref=f2e145]:
                - generic [ref=f2e146]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e147]': Publié
                  - status [ref=f2e150]: Mis à jour à 02:58
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e152]
                - paragraph [ref=f2e153]:
                  - generic [ref=f2e154]:
                    - generic [ref=f2e155]: lun. 14 déc. 2026 à 03:30
                    - generic [ref=f2e158]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=f2e163]:
                - link "Mettre en avant" [ref=f2e164] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/6ea02c56-67e3-4ffd-a121-67baf4491b34
                - link "Modifier" [ref=f2e170] [cursor=pointer]:
                  - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34/edit
                - button "Annuler l’événement" [ref=f2e176] [cursor=pointer]
          - generic [ref=f2e182]:
            - tablist "Rubriques du pilotage" [ref=f2e185]:
              - tab "Aperçu" [ref=f2e186] [cursor=pointer]
              - tab "Infos" [ref=f2e188] [cursor=pointer]
              - tab "Ventes" [ref=f2e190] [cursor=pointer]
              - tab "Invitations" [ref=f2e192] [cursor=pointer]
              - tab "Entrées" [selected] [ref=f2e194] [cursor=pointer]
              - tab "Équipe" [ref=f2e196] [cursor=pointer]
              - tab "Caisse" [ref=f2e198] [cursor=pointer]
              - tab "Clôture" [ref=f2e200] [cursor=pointer]
            - tabpanel "Entrées" [ref=f2e202]:
              - generic [ref=f2e203]:
                - generic [ref=f2e204]:
                  - generic [ref=f2e205]:
                    - paragraph [ref=f2e207]: Entrées validées
                    - paragraph [ref=f2e212]: "63"
                    - paragraph [ref=f2e213]: Scans acceptés, guichet compris
                  - generic [ref=f2e214]:
                    - paragraph [ref=f2e216]: Au guichet
                    - paragraph [ref=f2e223]: "17"
                    - paragraph [ref=f2e224]: Billets vendus et validés sur place
                  - generic [ref=f2e225]:
                    - paragraph [ref=f2e227]: Refus
                    - paragraph [ref=f2e232]: "10"
                    - paragraph [ref=f2e233]: Tentatives refusées au contrôle
                  - generic [ref=f2e234]:
                    - paragraph [ref=f2e236]: Liste des invités
                    - paragraph [ref=f2e241]: "0"
                    - paragraph [ref=f2e242]: Entrées validées par la liste, pièce vérifiée
                  - generic [ref=f2e243]:
                    - paragraph [ref=f2e245]: Débit
                    - paragraph [ref=f2e250]: 0,0 par minute
                    - paragraph [ref=f2e251]: Moyenne des 5 dernières minutes
                  - generic [ref=f2e252]:
                    - paragraph [ref=f2e254]: Contrôleurs actifs
                    - paragraph [ref=f2e261]: 0 sur 3
                    - paragraph [ref=f2e262]: Un scan dans les 10 dernières minutes
                - paragraph [ref=f2e263]:
                  - text: Mis à jour à
                  - time [ref=f2e264]: 02:58
                - region [ref=f2e265]:
                  - generic [ref=f2e267]:
                    - heading "Tentatives multiples" [level=2] [ref=f2e268]
                    - paragraph [ref=f2e269]: Même billet présenté plusieurs fois en moins de dix minutes, ou billet déjà utilisé.
                  - status [ref=f2e270]:
                    - generic [ref=f2e275]:
                      - paragraph [ref=f2e276]: Billets présentés plusieurs fois
                      - generic [ref=f2e277]: "Vérifiez ces billets avec vos contrôleurs : il peut s’agir d’une capture d’écran partagée."
                  - region "Billets présentés plusieurs fois" [ref=f2e279]:
                    - table [ref=f2e280]:
                      - caption [ref=f2e281]: Billets présentés plusieurs fois
                      - rowgroup [ref=f2e282]:
                        - row [ref=f2e283]:
                          - columnheader "Billet" [ref=f2e284]
                          - columnheader "Catégorie" [ref=f2e285]
                          - columnheader "Tentatives" [ref=f2e286]
                          - columnheader "Dernier résultat" [ref=f2e287]
                          - columnheader "Dernière tentative" [ref=f2e288]
                      - rowgroup [ref=f2e289]:
                        - row [ref=f2e290]:
                          - cell "TCK-20261214-887C406535" [ref=f2e291]
                          - cell "Pass soirée" [ref=f2e292]
                          - cell "2" [ref=f2e293]
                          - cell "Billet d’un autre événement" [ref=f2e294]
                          - cell [ref=f2e295]:
                            - time [ref=f2e296]: 02:08
                        - row [ref=f2e297]:
                          - cell "TCK-20261214-81FD348C69" [ref=f2e298]
                          - cell "Prévente" [ref=f2e299]
                          - cell "2" [ref=f2e300]
                          - cell "Billet déjà utilisé" [ref=f2e301]
                          - cell [ref=f2e302]:
                            - time [ref=f2e303]: 02:02
                        - row [ref=f2e304]:
                          - cell "TCK-20261214-81ECAB6F7B" [ref=f2e305]
                          - cell "Prévente" [ref=f2e306]
                          - cell "3" [ref=f2e307]
                          - cell "Billet déjà utilisé" [ref=f2e308]
                          - cell [ref=f2e309]:
                            - time [ref=f2e310]: 02:01
                - region [ref=f2e311]:
                  - generic [ref=f2e313]:
                    - heading "Par contrôleur" [level=2] [ref=f2e314]
                    - paragraph [ref=f2e315]: Entrées, refus et incidents de chaque compte qui a scanné.
                  - region "Entrées par contrôleur" [ref=f2e317]:
                    - table [ref=f2e318]:
                      - caption [ref=f2e319]: Entrées par contrôleur
                      - rowgroup [ref=f2e320]:
                        - row [ref=f2e321]:
                          - columnheader "Contrôleur" [ref=f2e322]
                          - columnheader "Point d’entrée" [ref=f2e323]
                          - columnheader "Entrées" [ref=f2e324]
                          - columnheader "Refus" [ref=f2e325]
                          - columnheader "Incidents" [ref=f2e326]
                          - columnheader "Dernière activité" [ref=f2e327]
                      - rowgroup [ref=f2e328]:
                        - row [ref=f2e329]:
                          - cell "Ibrahima Gueye" [ref=f2e330]
                          - cell "Entrée principale" [ref=f2e331]
                          - cell "32" [ref=f2e332]
                          - cell "5" [ref=f2e333]
                          - cell "2" [ref=f2e334]
                          - cell [ref=f2e335]:
                            - time [ref=f2e336]: lun. 14 déc. 2026 à 02:35
                        - row [ref=f2e337]:
                          - cell "Lamine Cissé" [ref=f2e338]
                          - cell "Entrée principale" [ref=f2e339]
                          - cell "21" [ref=f2e340]
                          - cell "4" [ref=f2e341]
                          - cell "1" [ref=f2e342]
                          - cell [ref=f2e343]:
                            - time [ref=f2e344]: lun. 14 déc. 2026 à 02:31
                        - row [ref=f2e345]:
                          - cell "Seynabou Ba" [ref=f2e346]
                          - cell "Entrée VIP" [ref=f2e347]
                          - cell "10" [ref=f2e348]
                          - cell "1" [ref=f2e349]
                          - cell "0" [ref=f2e350]
                          - cell [ref=f2e351]:
                            - time [ref=f2e352]: lun. 14 déc. 2026 à 02:27
                - generic [ref=f2e353]:
                  - region [ref=f2e354]:
                    - heading "Par point d’entrée" [level=2] [ref=f2e357]
                    - region "Entrées par point d’entrée" [ref=f2e359]:
                      - table [ref=f2e360]:
                        - caption [ref=f2e361]: Entrées par point d’entrée
                        - rowgroup [ref=f2e362]:
                          - row [ref=f2e363]:
                            - columnheader "Point d’entrée" [ref=f2e364]
                            - columnheader "Entrées" [ref=f2e365]
                            - columnheader "Refus" [ref=f2e366]
                            - columnheader "Débit" [ref=f2e367]
                            - columnheader "Contrôleurs" [ref=f2e368]
                        - rowgroup [ref=f2e369]:
                          - row [ref=f2e370]:
                            - cell "Entrée principale" [ref=f2e371]
                            - cell "53" [ref=f2e372]
                            - cell "9" [ref=f2e373]
                            - cell "0,0 par minute" [ref=f2e374]
                            - cell "0 actif sur 2" [ref=f2e375]
                          - row [ref=f2e376]:
                            - cell "Entrée VIP" [ref=f2e377]
                            - cell "10" [ref=f2e378]
                            - cell "1" [ref=f2e379]
                            - cell "0,0 par minute" [ref=f2e380]
                            - cell "0 actif sur 1" [ref=f2e381]
                  - generic [ref=f2e382]:
                    - region [ref=f2e383]:
                      - heading "Par catégorie" [level=2] [ref=f2e386]
                      - list "Entrées par catégorie" [ref=f2e387]:
                        - listitem [ref=f2e388]:
                          - generic [ref=f2e389]:
                            - generic [ref=f2e390]: Prévente
                            - generic [ref=f2e391]: 14 entrés sur 22
                        - listitem [ref=f2e394]:
                          - generic [ref=f2e395]:
                            - generic [ref=f2e396]: Standard
                            - generic [ref=f2e397]: 39 entrés sur 50
                        - listitem [ref=f2e400]:
                          - generic [ref=f2e401]:
                            - generic [ref=f2e402]: VIP
                            - generic [ref=f2e403]: 9 entrés sur 10
                        - listitem [ref=f2e406]:
                          - generic [ref=f2e407]:
                            - generic [ref=f2e408]: Carré presse
                            - generic [ref=f2e409]: 1 entré sur 1
                        - listitem [ref=f2e412]:
                          - generic [ref=f2e413]:
                            - generic [ref=f2e414]: Invités de la production
                            - generic [ref=f2e415]: 0 entré sur 0
                    - region [ref=f2e417]:
                      - heading "Par origine" [level=2] [ref=f2e420]
                      - list "Entrées par origine" [ref=f2e421]:
                        - listitem [ref=f2e422]:
                          - generic [ref=f2e423]:
                            - generic [ref=f2e424]: En ligne
                            - generic [ref=f2e425]: 46 entrés sur 66
                        - listitem [ref=f2e428]:
                          - generic [ref=f2e429]:
                            - generic [ref=f2e430]: Guichet
                            - generic [ref=f2e431]: 17 entrés sur 17
                        - listitem [ref=f2e434]:
                          - generic [ref=f2e435]:
                            - generic [ref=f2e436]: Gratuit
                            - generic [ref=f2e437]: 0 entré sur 0
                        - listitem [ref=f2e439]:
                          - generic [ref=f2e440]:
                            - generic [ref=f2e441]: Invitation
                            - generic [ref=f2e442]: 0 entré sur 0
                    - region [ref=f2e444]:
                      - generic [ref=f2e446]:
                        - heading "Flux par quart d’heure" [level=2] [ref=f2e447]
                        - paragraph [ref=f2e448]: Heure de Dakar.
                      - list "Entrées par quart d’heure" [ref=f2e449]:
                        - listitem [ref=f2e450]:
                          - generic [ref=f2e451]:
                            - time [ref=f2e453]: lun. 14 déc. 2026 à 00:45
                            - generic [ref=f2e454]: 2 entrées
                        - listitem [ref=f2e457]:
                          - generic [ref=f2e458]:
                            - time [ref=f2e460]: lun. 14 déc. 2026 à 01:00
                            - generic [ref=f2e461]: 11 entrées
                        - listitem [ref=f2e464]:
                          - generic [ref=f2e465]:
                            - time [ref=f2e467]: lun. 14 déc. 2026 à 01:15
                            - generic [ref=f2e468]: 11 entrées
                        - listitem [ref=f2e471]:
                          - generic [ref=f2e472]:
                            - time [ref=f2e474]: lun. 14 déc. 2026 à 01:30
                            - generic [ref=f2e475]: 11 entrées
                        - listitem [ref=f2e478]:
                          - generic [ref=f2e479]:
                            - time [ref=f2e481]: lun. 14 déc. 2026 à 01:45
                            - generic [ref=f2e482]: 11 entrées
                        - listitem [ref=f2e485]:
                          - generic [ref=f2e486]:
                            - time [ref=f2e488]: lun. 14 déc. 2026 à 02:00
                            - generic [ref=f2e489]: 1 entrée10 refus
                        - listitem [ref=f2e492]:
                          - generic [ref=f2e493]:
                            - time [ref=f2e495]: lun. 14 déc. 2026 à 02:15
                            - generic [ref=f2e496]: 12 entrées
                        - listitem [ref=f2e499]:
                          - generic [ref=f2e500]:
                            - time [ref=f2e502]: lun. 14 déc. 2026 à 02:30
                            - generic [ref=f2e503]: 4 entrées
                    - region [ref=f2e506]:
                      - heading "Refus par motif" [level=2] [ref=f2e509]
                      - list "Refus par motif" [ref=f2e510]:
                        - listitem [ref=f2e511]:
                          - generic [ref=f2e512]:
                            - generic [ref=f2e513]: Billet déjà utilisé
                            - generic [ref=f2e514]: 3 refus
                        - listitem [ref=f2e517]:
                          - generic [ref=f2e518]:
                            - generic [ref=f2e519]: QR expiré
                            - generic [ref=f2e520]: 2 refus
                        - listitem [ref=f2e523]:
                          - generic [ref=f2e524]:
                            - generic [ref=f2e525]: Billet d’un autre événement
                            - generic [ref=f2e526]: 2 refus
                        - listitem [ref=f2e529]:
                          - generic [ref=f2e530]:
                            - generic [ref=f2e531]: QR dynamique requis
                            - generic [ref=f2e532]: 1 refus
                        - listitem [ref=f2e535]:
                          - generic [ref=f2e536]:
                            - generic [ref=f2e537]: Billet invalide
                            - generic [ref=f2e538]: 1 refus
                        - listitem [ref=f2e541]:
                          - generic [ref=f2e542]:
                            - generic [ref=f2e543]: Saisie manuelle refusée
                            - generic [ref=f2e544]: 1 refus
                  - region [ref=f2e547]:
                    - generic [ref=f2e549]:
                      - heading "Validations par la liste des invités" [level=2] [ref=f2e550]
                      - paragraph [ref=f2e551]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                    - paragraph [ref=f2e552]: Aucune entrée validée par la liste des invités.
                - region [ref=f2e553]:
                  - generic [ref=f2e555]:
                    - heading "Débit par minute" [level=2] [ref=f2e556]
                    - paragraph [ref=f2e557]: Entrées de chaque minute sur les 30 dernières minutes, heure de Dakar.
                  - list "Entrées par minute" [ref=f2e558]:
                    - listitem [ref=f2e559]:
                      - generic [ref=f2e560]:
                        - time [ref=f2e562]: 02:29
                        - generic [ref=f2e563]: 1 entrée
                    - listitem [ref=f2e566]:
                      - generic [ref=f2e567]:
                        - time [ref=f2e569]: 02:30
                        - generic [ref=f2e570]: 0 entrée
                    - listitem [ref=f2e572]:
                      - generic [ref=f2e573]:
                        - time [ref=f2e575]: 02:31
                        - generic [ref=f2e576]: 1 entrée
                    - listitem [ref=f2e579]:
                      - generic [ref=f2e580]:
                        - time [ref=f2e582]: 02:32
                        - generic [ref=f2e583]: 1 entrée
                    - listitem [ref=f2e586]:
                      - generic [ref=f2e587]:
                        - time [ref=f2e589]: 02:33
                        - generic [ref=f2e590]: 0 entrée
                    - listitem [ref=f2e592]:
                      - generic [ref=f2e593]:
                        - time [ref=f2e595]: 02:34
                        - generic [ref=f2e596]: 1 entrée
                    - listitem [ref=f2e599]:
                      - generic [ref=f2e600]:
                        - time [ref=f2e602]: 02:35
                        - generic [ref=f2e603]: 1 entrée
                    - listitem [ref=f2e606]:
                      - generic [ref=f2e607]:
                        - time [ref=f2e609]: 02:36
                        - generic [ref=f2e610]: 0 entrée
                    - listitem [ref=f2e612]:
                      - generic [ref=f2e613]:
                        - time [ref=f2e615]: 02:37
                        - generic [ref=f2e616]: 0 entrée
                    - listitem [ref=f2e618]:
                      - generic [ref=f2e619]:
                        - time [ref=f2e621]: 02:38
                        - generic [ref=f2e622]: 0 entrée
                    - listitem [ref=f2e624]:
                      - generic [ref=f2e625]:
                        - time [ref=f2e627]: 02:39
                        - generic [ref=f2e628]: 0 entrée
                    - listitem [ref=f2e630]:
                      - generic [ref=f2e631]:
                        - time [ref=f2e633]: 02:40
                        - generic [ref=f2e634]: 0 entrée
                    - listitem [ref=f2e636]:
                      - generic [ref=f2e637]:
                        - time [ref=f2e639]: 02:41
                        - generic [ref=f2e640]: 0 entrée
                    - listitem [ref=f2e642]:
                      - generic [ref=f2e643]:
                        - time [ref=f2e645]: 02:42
                        - generic [ref=f2e646]: 0 entrée
                    - listitem [ref=f2e648]:
                      - generic [ref=f2e649]:
                        - time [ref=f2e651]: 02:43
                        - generic [ref=f2e652]: 0 entrée
                    - listitem [ref=f2e654]:
                      - generic [ref=f2e655]:
                        - time [ref=f2e657]: 02:44
                        - generic [ref=f2e658]: 0 entrée
                    - listitem [ref=f2e660]:
                      - generic [ref=f2e661]:
                        - time [ref=f2e663]: 02:45
                        - generic [ref=f2e664]: 0 entrée
                    - listitem [ref=f2e666]:
                      - generic [ref=f2e667]:
                        - time [ref=f2e669]: 02:46
                        - generic [ref=f2e670]: 0 entrée
                    - listitem [ref=f2e672]:
                      - generic [ref=f2e673]:
                        - time [ref=f2e675]: 02:47
                        - generic [ref=f2e676]: 0 entrée
                    - listitem [ref=f2e678]:
                      - generic [ref=f2e679]:
                        - time [ref=f2e681]: 02:48
                        - generic [ref=f2e682]: 0 entrée
                    - listitem [ref=f2e684]:
                      - generic [ref=f2e685]:
                        - time [ref=f2e687]: 02:49
                        - generic [ref=f2e688]: 0 entrée
                    - listitem [ref=f2e690]:
                      - generic [ref=f2e691]:
                        - time [ref=f2e693]: 02:50
                        - generic [ref=f2e694]: 0 entrée
                    - listitem [ref=f2e696]:
                      - generic [ref=f2e697]:
                        - time [ref=f2e699]: 02:51
                        - generic [ref=f2e700]: 0 entrée
                    - listitem [ref=f2e702]:
                      - generic [ref=f2e703]:
                        - time [ref=f2e705]: 02:52
                        - generic [ref=f2e706]: 0 entrée
                    - listitem [ref=f2e708]:
                      - generic [ref=f2e709]:
                        - time [ref=f2e711]: 02:53
                        - generic [ref=f2e712]: 0 entrée
                    - listitem [ref=f2e714]:
                      - generic [ref=f2e715]:
                        - time [ref=f2e717]: 02:54
                        - generic [ref=f2e718]: 0 entrée
                    - listitem [ref=f2e720]:
                      - generic [ref=f2e721]:
                        - time [ref=f2e723]: 02:55
                        - generic [ref=f2e724]: 0 entrée
                    - listitem [ref=f2e726]:
                      - generic [ref=f2e727]:
                        - time [ref=f2e729]: 02:56
                        - generic [ref=f2e730]: 0 entrée
                    - listitem [ref=f2e732]:
                      - generic [ref=f2e733]:
                        - time [ref=f2e735]: 02:57
                        - generic [ref=f2e736]: 0 entrée
                    - listitem [ref=f2e738]:
                      - generic [ref=f2e739]:
                        - time [ref=f2e741]: 02:58
                        - generic [ref=f2e742]: 0 entrée
                - region [ref=f2e744]:
                  - generic [ref=f2e746]:
                    - heading "Incidents techniques" [level=2] [ref=f2e747]
                    - paragraph [ref=f2e748]: Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets).
                  - region "Incidents techniques par contrôleur" [ref=f2e750]:
                    - table [ref=f2e751]:
                      - caption [ref=f2e752]: Incidents techniques par contrôleur
                      - rowgroup [ref=f2e753]:
                        - row [ref=f2e754]:
                          - columnheader "Contrôleur" [ref=f2e755]
                          - columnheader "Incident" [ref=f2e756]
                          - columnheader "Nombre" [ref=f2e757]
                          - columnheader "Dernier" [ref=f2e758]
                      - rowgroup [ref=f2e759]:
                        - row [ref=f2e760]:
                          - cell "Ibrahima Gueye" [ref=f2e761]
                          - cell "Coupure réseau" [ref=f2e762]
                          - cell "2" [ref=f2e763]
                          - cell [ref=f2e764]:
                            - time [ref=f2e765]: 02:05
                        - row [ref=f2e766]:
                          - cell "Lamine Cissé" [ref=f2e767]
                          - cell "Délai de réponse dépassé" [ref=f2e768]
                          - cell "1" [ref=f2e769]
                          - cell [ref=f2e770]:
                            - time [ref=f2e771]: 01:58
  - alert [ref=f2e772]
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