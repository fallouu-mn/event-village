# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-finance-solde-illisible — Administration — finance : solde SamirPay illisible, aucun chiffre retirable
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-finance-solde-illisible__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Finance" [level=1] [ref=e47]
              - paragraph [ref=e48]: Ce que gagne Event Village, ce qui est dû aux partenaires et ce qui peut sortir du compte SamirPay.
            - link "Réglages de la plateforme" [ref=e50] [cursor=pointer]:
              - /url: /admin/finance-settings
          - group [ref=e56]:
            - heading "Période" [level=2] [ref=e60]
            - generic [ref=e62]:
              - generic [ref=e63]: Afficher
              - combobox "Afficher" [ref=e66] [cursor=pointer]:
                - option "Aujourd’hui"
                - option "7 derniers jours"
                - option "30 derniers jours"
                - option "Ce mois-ci" [selected]
                - option "Mois dernier"
                - option "Dates choisies…"
            - paragraph [ref=e67]: "Période affichée : du 1er au 16 novembre 2026. Elle change « Gagné par Event Village » et la liste des paiements ; les autres chiffres sont à l’instant."
          - generic [ref=e68]:
            - region [ref=e69]:
              - heading "Gagné par Event Village" [level=2] [ref=e71]
              - paragraph [ref=e76]: 182 437,5 F CFA
              - paragraph [ref=e77]: "Ce qui reste à Event Village une fois payés SamirPay et les parrains : frais de service et frais de retrait, remboursements déduits."
              - paragraph [ref=e78]: Paiements encaissés, retraits versés et versements confirmés du 1er au 16 novembre 2026.
              - link "Voir le détail" [ref=e79] [cursor=pointer]:
                - /url: "#detail-gagne"
            - region [ref=e80]:
              - heading "Dû aux partenaires" [level=2] [ref=e82]
              - paragraph [ref=e87]: 6 412 850 F CFA
              - paragraph [ref=e88]: "L’argent des ventes qui appartient aux partenaires : il est sur le compte SamirPay, mais il n’est pas à Event Village."
              - paragraph [ref=e89]: "Dont 4 135 600 F CFA retirables aujourd’hui. Dû aux parrains : 21 340,5 F CFA. À l’instant."
              - link "Voir le détail" [ref=e90] [cursor=pointer]:
                - /url: "#du-aux-partenaires"
            - region [ref=e91]:
              - heading "Retirable par Event Village" [level=2] [ref=e93]
              - paragraph [ref=e97]: Solde SamirPay illisible pour le moment. Ne retirez rien avant qu’il s’affiche.
              - link "Voir le calcul" [ref=e98] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=e99]:
              - heading "Créances" [level=2] [ref=e101]
              - paragraph [ref=e107]: 12 450 F CFA
              - paragraph [ref=e108]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=e109]: 3 créances à l’instant.
              - link "Voir les créances" [ref=e110] [cursor=pointer]:
                - /url: "#creances"
          - region [ref=e112]:
            - generic [ref=e113]:
              - heading "Versements à reprendre" [level=2] [ref=e114]
              - paragraph [ref=e115]: Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent.
            - list "Versements à reprendre" [ref=e117]:
              - listitem [ref=e118]:
                - generic [ref=e119]:
                  - generic [ref=e120]:
                    - paragraph [ref=e121]: 31 500 F CFA
                    - generic [ref=e122]: Envoyé, non confirmé
                  - generic [ref=e126]:
                    - paragraph [ref=e127]: Remboursement d’une annulation
                    - paragraph [ref=e128]: Croisière musicale vers Gorée
                  - generic [ref=e129]:
                    - generic [ref=e130]: Ibou M. · 70*****16
                    - time [ref=e131]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e132]:
                    - paragraph [ref=e133]: "Le statut SamirPay est relu avant tout renvoi : renvoyé seulement s’il a échoué."
                    - generic [ref=e134]:
                      - button "Renvoyer le versement de 31 500 F CFA" [ref=e135] [cursor=pointer]:
                        - generic [ref=e140]: Renvoyer
                      - button "Marquer versé le versement de 31 500 F CFA" [ref=e141] [cursor=pointer]:
                        - generic [ref=e146]: Marquer versé
              - listitem [ref=e147]:
                - generic [ref=e148]:
                  - generic [ref=e149]:
                    - paragraph [ref=e150]: 9 450 F CFA
                    - generic [ref=e151]: Envoyé, non confirmé
                  - generic [ref=e155]:
                    - paragraph [ref=e156]: Remboursement d’une annulation
                    - paragraph [ref=e157]: Croisière musicale vers Gorée
                  - generic [ref=e158]:
                    - generic [ref=e159]: Astou S. · 70*****15
                    - time [ref=e160]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e161]:
                    - paragraph [ref=e162]: "Le statut SamirPay est relu avant tout renvoi : renvoyé seulement s’il a échoué."
                    - generic [ref=e163]:
                      - button "Renvoyer le versement de 9 450 F CFA" [ref=e164] [cursor=pointer]:
                        - generic [ref=e169]: Renvoyer
                      - button "Marquer versé le versement de 9 450 F CFA" [ref=e170] [cursor=pointer]:
                        - generic [ref=e175]: Marquer versé
              - listitem [ref=e176]:
                - generic [ref=e177]:
                  - generic [ref=e178]:
                    - paragraph [ref=e179]: 9 450 F CFA
                    - generic [ref=e180]: Issue incertaine
                  - generic [ref=e184]:
                    - paragraph [ref=e185]: Remboursement d’une annulation
                    - paragraph [ref=e186]: Croisière musicale vers Gorée
                  - generic [ref=e187]:
                    - generic [ref=e188]: Ibou M. · 70*****16
                    - time [ref=e189]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e190]:
                    - paragraph [ref=e191]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                    - generic [ref=e192]:
                      - button "Marquer versé le versement de 9 450 F CFA" [ref=e193] [cursor=pointer]:
                        - generic [ref=e198]: Marquer versé
                      - button "Constater non versé le versement de 9 450 F CFA" [ref=e199] [cursor=pointer]:
                        - generic [ref=e204]: Constater non versé
              - listitem [ref=e205]:
                - generic [ref=e206]:
                  - generic [ref=e207]:
                    - paragraph [ref=e208]: 18 900 F CFA
                    - generic [ref=e209]: Issue incertaine
                  - generic [ref=e213]:
                    - paragraph [ref=e214]: Remboursement d’une annulation
                    - paragraph [ref=e215]: Croisière musicale vers Gorée
                  - generic [ref=e216]:
                    - generic [ref=e217]: Fatoumata C. · 70*****13
                    - time [ref=e218]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e219]:
                    - paragraph [ref=e220]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                    - generic [ref=e221]:
                      - button "Marquer versé le versement de 18 900 F CFA" [ref=e222] [cursor=pointer]:
                        - generic [ref=e227]: Marquer versé
                      - button "Constater non versé le versement de 18 900 F CFA" [ref=e228] [cursor=pointer]:
                        - generic [ref=e233]: Constater non versé
          - region [ref=e234]:
            - generic [ref=e235]:
              - heading "Remboursements à verser" [level=2] [ref=e236]
              - paragraph [ref=e237]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=e238]: 10 remboursements pour 114 450 F CFA.
            - list "Remboursements à verser" [ref=e240]:
              - listitem [ref=e241]:
                - generic [ref=e242]: 31 500 F CFA
                - generic [ref=e243]:
                  - term [ref=e244]: Demandé le
                  - definition [ref=e245]:
                    - time [ref=e246]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e247]: Remboursement
                  - definition [ref=e248]:
                    - generic [ref=e249]:
                      - generic [ref=e250]: Remboursement d’une annulation
                      - generic [ref=e251]: Croisière musicale vers Gorée
                  - term [ref=e252]: Client
                  - definition [ref=e253]: Ibou M. · 70*****16
                  - term [ref=e254]: Montant
                  - definition [ref=e255]: 31 500 F CFA
                  - term [ref=e256]: Où il en est
                  - definition [ref=e257]:
                    - generic [ref=e258]: Envoyé, en attente de confirmation
              - listitem [ref=e260]:
                - generic [ref=e261]: 9 450 F CFA
                - generic [ref=e262]:
                  - term [ref=e263]: Demandé le
                  - definition [ref=e264]:
                    - time [ref=e265]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e266]: Remboursement
                  - definition [ref=e267]:
                    - generic [ref=e268]:
                      - generic [ref=e269]: Remboursement d’une annulation
                      - generic [ref=e270]: Croisière musicale vers Gorée
                  - term [ref=e271]: Client
                  - definition [ref=e272]: Astou S. · 70*****15
                  - term [ref=e273]: Montant
                  - definition [ref=e274]: 9 450 F CFA
                  - term [ref=e275]: Où il en est
                  - definition [ref=e276]:
                    - generic [ref=e277]: Envoyé, en attente de confirmation
              - listitem [ref=e279]:
                - generic [ref=e280]: 9 450 F CFA
                - generic [ref=e281]:
                  - term [ref=e282]: Demandé le
                  - definition [ref=e283]:
                    - time [ref=e284]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e285]: Remboursement
                  - definition [ref=e286]:
                    - generic [ref=e287]:
                      - generic [ref=e288]: Remboursement d’une annulation
                      - generic [ref=e289]: Croisière musicale vers Gorée
                  - term [ref=e290]: Client
                  - definition [ref=e291]: Ibou M. · 70*****16
                  - term [ref=e292]: Montant
                  - definition [ref=e293]: 9 450 F CFA
                  - term [ref=e294]: Où il en est
                  - definition [ref=e295]:
                    - generic [ref=e296]:
                      - generic [ref=e297]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e298] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e299]:
                - generic [ref=e300]: 18 900 F CFA
                - generic [ref=e301]:
                  - term [ref=e302]: Demandé le
                  - definition [ref=e303]:
                    - time [ref=e304]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e305]: Remboursement
                  - definition [ref=e306]:
                    - generic [ref=e307]:
                      - generic [ref=e308]: Remboursement d’une annulation
                      - generic [ref=e309]: Croisière musicale vers Gorée
                  - term [ref=e310]: Client
                  - definition [ref=e311]: Fatoumata C. · 70*****13
                  - term [ref=e312]: Montant
                  - definition [ref=e313]: 18 900 F CFA
                  - term [ref=e314]: Où il en est
                  - definition [ref=e315]:
                    - generic [ref=e316]:
                      - generic [ref=e317]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e318] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e319]:
                - generic [ref=e320]: 4 725 F CFA
                - generic [ref=e321]:
                  - term [ref=e322]: Demandé le
                  - definition [ref=e323]:
                    - time [ref=e324]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e325]: Remboursement
                  - definition [ref=e326]:
                    - generic [ref=e327]: Remboursement d’un paiement
                  - term [ref=e329]: Client
                  - definition [ref=e330]: Awa S. · 77*****98
                  - term [ref=e331]: Montant
                  - definition [ref=e332]: 4 725 F CFA
                  - term [ref=e333]: Où il en est
                  - definition [ref=e334]:
                    - generic [ref=e335]: En attente d’envoi
              - listitem [ref=e337]:
                - generic [ref=e338]: 2 100 F CFA
                - generic [ref=e339]:
                  - term [ref=e340]: Demandé le
                  - definition [ref=e341]:
                    - time [ref=e342]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e343]: Remboursement
                  - definition [ref=e344]:
                    - generic [ref=e345]: Remboursement d’un paiement
                  - term [ref=e347]: Client
                  - definition [ref=e348]: Awa S. · 77*****41
                  - term [ref=e349]: Montant
                  - definition [ref=e350]: 2 100 F CFA
                  - term [ref=e351]: Où il en est
                  - definition [ref=e352]:
                    - generic [ref=e353]: En attente d’envoi
              - listitem [ref=e355]:
                - generic [ref=e356]: 11 550 F CFA
                - generic [ref=e357]:
                  - term [ref=e358]: Demandé le
                  - definition [ref=e359]:
                    - time [ref=e360]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e361]: Remboursement
                  - definition [ref=e362]:
                    - generic [ref=e363]: Remboursement d’un paiement
                  - term [ref=e365]: Client
                  - definition [ref=e366]: Awa S. · 77*****41
                  - term [ref=e367]: Montant
                  - definition [ref=e368]: 11 550 F CFA
                  - term [ref=e369]: Où il en est
                  - definition [ref=e370]:
                    - generic [ref=e371]: En attente d’envoi
              - listitem [ref=e373]:
                - generic [ref=e374]: 9 450 F CFA
                - generic [ref=e375]:
                  - term [ref=e376]: Demandé le
                  - definition [ref=e377]:
                    - time [ref=e378]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e379]: Remboursement
                  - definition [ref=e380]:
                    - generic [ref=e381]: Remboursement d’un paiement
                  - term [ref=e383]: Client
                  - definition [ref=e384]: Awa S. · 77*****37
                  - term [ref=e385]: Montant
                  - definition [ref=e386]: 9 450 F CFA
                  - term [ref=e387]: Où il en est
                  - definition [ref=e388]:
                    - generic [ref=e389]: En attente d’envoi
              - listitem [ref=e391]:
                - generic [ref=e392]: 7 875 F CFA
                - generic [ref=e393]:
                  - term [ref=e394]: Demandé le
                  - definition [ref=e395]:
                    - time [ref=e396]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e397]: Remboursement
                  - definition [ref=e398]:
                    - generic [ref=e399]: Remboursement d’un paiement
                  - term [ref=e401]: Client
                  - definition [ref=e402]: Awa S. · 77*****37
                  - term [ref=e403]: Montant
                  - definition [ref=e404]: 7 875 F CFA
                  - term [ref=e405]: Où il en est
                  - definition [ref=e406]:
                    - generic [ref=e407]: En attente d’envoi
              - listitem [ref=e409]:
                - generic [ref=e410]: 9 450 F CFA
                - generic [ref=e411]:
                  - term [ref=e412]: Demandé le
                  - definition [ref=e413]:
                    - time [ref=e414]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e415]: Remboursement
                  - definition [ref=e416]:
                    - generic [ref=e417]: Remboursement d’un paiement
                  - term [ref=e419]: Client
                  - definition [ref=e420]: Awa S. · 77*****37
                  - term [ref=e421]: Montant
                  - definition [ref=e422]: 9 450 F CFA
                  - term [ref=e423]: Où il en est
                  - definition [ref=e424]:
                    - generic [ref=e425]: En attente d’envoi
          - region [ref=e427]:
            - generic [ref=e428]:
              - heading "Créances" [level=2] [ref=e429]
              - paragraph [ref=e430]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=e431]: "À récupérer : 12 450 F CFA sur 3 créances."
            - list "Créances" [ref=e433]:
              - listitem [ref=e434]:
                - generic [ref=e435]: Sahel Événements
                - generic [ref=e436]:
                  - term [ref=e437]: Qui
                  - definition [ref=e438]:
                    - generic [ref=e439]:
                      - generic [ref=e440]: Sahel Événements
                      - generic [ref=e441]: Partenaire
                  - term [ref=e442]: Pourquoi
                  - definition [ref=e443]:
                    - generic [ref=e444]:
                      - generic [ref=e445]: Remboursement avancé par Event Village
                      - generic [ref=e446]: Concert au bord du Fleuve
                  - term [ref=e447]: Depuis le
                  - definition [ref=e448]:
                    - time [ref=e449]: mar. 3 nov. 2026
                  - term [ref=e450]: Reste dû
                  - definition [ref=e451]:
                    - generic [ref=e452]: 10 500 F CFA
              - listitem [ref=e454]:
                - generic [ref=e455]: Teranga Prod
                - generic [ref=e456]:
                  - term [ref=e457]: Qui
                  - definition [ref=e458]:
                    - generic [ref=e459]:
                      - generic [ref=e460]: Teranga Prod
                      - generic [ref=e461]: Partenaire
                  - term [ref=e462]: Pourquoi
                  - definition [ref=e463]:
                    - generic [ref=e464]:
                      - generic [ref=e465]: Frais SamirPay d’un remboursement
                      - generic [ref=e466]: Soirée Gorée
                  - term [ref=e467]: Depuis le
                  - definition [ref=e468]:
                    - time [ref=e469]: lun. 9 nov. 2026
                  - term [ref=e470]: Reste dû
                  - definition [ref=e471]:
                    - generic [ref=e472]:
                      - generic [ref=e473]: 1 400 F CFA
                      - generic [ref=e474]: sur 1 600 F CFA
              - listitem [ref=e475]:
                - generic [ref=e476]: Awa N.
                - generic [ref=e477]:
                  - term [ref=e478]: Qui
                  - definition [ref=e479]:
                    - generic [ref=e480]:
                      - generic [ref=e481]: Awa N.
                      - generic [ref=e482]: Parrain
                  - term [ref=e483]: Pourquoi
                  - definition [ref=e484]:
                    - generic [ref=e485]:
                      - generic [ref=e486]: Commission de parrainage reprise après un remboursement
                      - generic [ref=e487]: Soirée Gorée
                  - term [ref=e488]: Depuis le
                  - definition [ref=e489]:
                    - time [ref=e490]: jeu. 12 nov. 2026
                  - term [ref=e491]: Reste dû
                  - definition [ref=e492]:
                    - generic [ref=e493]: 550 F CFA
          - region [ref=e495]:
            - generic [ref=e496]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=e497]
              - paragraph [ref=e498]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 16 novembre 2026."
            - generic [ref=e499]:
              - generic [ref=e500]:
                - term [ref=e501]:
                  - generic [ref=e502]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=e503]: "412 paiements encaissés du 1er au 16 novembre 2026 : 468 810 F CFA de frais de service, 147 675 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=e504]: + 321 135 F CFA
              - generic [ref=e505]:
                - term [ref=e506]:
                  - generic [ref=e507]: Part rendue avec les remboursements
                  - generic [ref=e508]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=e509]: − 41 200 F CFA
              - generic [ref=e510]:
                - term [ref=e511]:
                  - generic [ref=e512]: Frais gardés sur des paiements en double
                  - generic [ref=e513]: À partir du troisième paiement en double d’un même compte en 30 jours.
                - definition [ref=e514]: + 157,5 F CFA
              - generic [ref=e515]:
                - term [ref=e516]:
                  - generic [ref=e517]: Frais de retrait
                  - generic [ref=e518]: 37 retraits versés du 1er au 16 novembre 2026.
                - definition [ref=e519]: + 38 500 F CFA
              - generic [ref=e520]:
                - term [ref=e521]:
                  - generic [ref=e522]: Frais SamirPay des versements
                  - generic [ref=e523]: Frais réels de 52 versements confirmés du 1er au 16 novembre 2026 (remboursements et retraits).
                - definition [ref=e524]: − 126 284,75 F CFA
              - generic [ref=e525]:
                - term [ref=e526]:
                  - generic [ref=e527]: Commissions de parrainage
                  - generic [ref=e528]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=e529]: − 9 870,25 F CFA
              - generic [ref=e530]:
                - term [ref=e531]:
                  - generic [ref=e532]: Gagné par Event Village
                - definition [ref=e533]: 182 437,5 F CFA
          - region [ref=e534]:
            - generic [ref=e535]:
              - heading "Dû aux partenaires" [level=2] [ref=e536]
              - paragraph [ref=e537]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=e538]:
              - generic [ref=e539]:
                - term [ref=e540]:
                  - generic [ref=e541]: Disponible pour les partenaires
                  - generic [ref=e542]: Dont 4 135 600 F CFA retirables tout de suite et 98 000 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=e543]: 4 233 600 F CFA
              - generic [ref=e544]:
                - term [ref=e545]:
                  - generic [ref=e546]: En attente de la fin des événements
                - definition [ref=e547]: 1 875 250 F CFA
              - generic [ref=e548]:
                - term [ref=e549]:
                  - generic [ref=e550]: Retraits en cours d’envoi
                  - generic [ref=e551]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=e552]: 304 000 F CFA
              - generic [ref=e553]:
                - term [ref=e554]:
                  - generic [ref=e555]: Dû aux partenaires
                - definition [ref=e556]: 6 412 850 F CFA
            - list "Dû aux partenaires, compte par compte" [ref=e558]:
              - listitem [ref=e559]:
                - generic [ref=e560]: Baobab Scène Productions
                - generic [ref=e561]:
                  - term [ref=e562]: Partenaire
                  - definition [ref=e563]: Baobab Scène Productions
                  - term [ref=e564]: Dû
                  - definition [ref=e565]: 1 329 500 F CFA
                  - term [ref=e566]: Retirable aujourd’hui
                  - definition [ref=e567]: 0 F CFA
                  - term [ref=e568]: En attente
                  - definition [ref=e569]: 1 329 500 F CFA
                  - term [ref=e570]: Gelé
                  - definition [ref=e571]: 0 F CFA
                  - term [ref=e572]: Retrait en cours
                  - definition [ref=e573]: 0 F CFA
              - listitem [ref=e574]:
                - generic [ref=e575]: Sine-Saloum Culture & Loisirs
                - generic [ref=e576]:
                  - term [ref=e577]: Partenaire
                  - definition [ref=e578]: Sine-Saloum Culture & Loisirs
                  - term [ref=e579]: Dû
                  - definition [ref=e580]: 1 106 000 F CFA
                  - term [ref=e581]: Retirable aujourd’hui
                  - definition [ref=e582]: 0 F CFA
                  - term [ref=e583]: En attente
                  - definition [ref=e584]: 1 106 000 F CFA
                  - term [ref=e585]: Gelé
                  - definition [ref=e586]: 0 F CFA
                  - term [ref=e587]: Retrait en cours
                  - definition [ref=e588]: 0 F CFA
              - listitem [ref=e589]:
                - generic [ref=e590]: Atelier Petite-Côte
                - generic [ref=e591]:
                  - term [ref=e592]: Partenaire
                  - definition [ref=e593]: Atelier Petite-Côte
                  - term [ref=e594]: Dû
                  - definition [ref=e595]: 385 000 F CFA
                  - term [ref=e596]: Retirable aujourd’hui
                  - definition [ref=e597]: 0 F CFA
                  - term [ref=e598]: En attente
                  - definition [ref=e599]: 385 000 F CFA
                  - term [ref=e600]: Gelé
                  - definition [ref=e601]: 0 F CFA
                  - term [ref=e602]: Retrait en cours
                  - definition [ref=e603]: 0 F CFA
            - generic [ref=e604]:
              - heading "Dû aux parrains" [level=3] [ref=e605]
              - paragraph [ref=e606]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 21 340,5 F CFA."
              - generic [ref=e607]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=e614]
                - paragraph [ref=e615]: Aucun solde à verser pour le moment.
          - region [ref=e616]:
            - generic [ref=e617]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=e618]
              - paragraph [ref=e619]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - status [ref=e620]:
              - generic [ref=e625]:
                - paragraph [ref=e626]: Solde SamirPay illisible pour le moment
                - generic [ref=e627]: Ne retirez rien avant qu’il s’affiche. Rechargez la page dans quelques minutes.
            - link "Changer la réserve de prudence" [ref=e629] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=e631]:
            - generic [ref=e632]:
              - heading "Paiements encaissés" [level=2] [ref=e633]
              - paragraph [ref=e637]: Paiements en ligne encaissés du 1er au 16 novembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=e638]:
              - generic [ref=e639]: Statut
              - combobox "Statut" [ref=e642] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - list "Paiements encaissés" [ref=e644]:
              - listitem [ref=e645]:
                - generic [ref=e646]:
                  - generic [ref=e647]:
                    - generic [ref=e648]: 21 000 F CFA
                    - generic [ref=e649]: Payé
                  - generic [ref=e651]: Billets · Concert au bord du Fleuve
                  - time [ref=e652]: Encaissé le lun. 16 nov. 2026 à 13:58
                  - generic [ref=e653]: SP-2611-8F3A21
                  - generic [ref=e654]: Frais de service 1 000 F CFA · pour Event Village 650,75 F CFA
              - listitem [ref=e655]:
                - generic [ref=e656]:
                  - generic [ref=e657]:
                    - generic [ref=e658]: 21 000 F CFA
                    - generic [ref=e659]: Remboursé en partie
                  - generic [ref=e661]: Billets · Soirée Gorée
                  - time [ref=e662]: Encaissé le lun. 16 nov. 2026 à 11:12
                  - generic [ref=e663]: SP-2611-7C1B09
                  - generic [ref=e664]: Frais de service 1 000 F CFA · pour Event Village 325,37 F CFA
              - listitem [ref=e665]:
                - generic [ref=e666]:
                  - generic [ref=e667]:
                    - generic [ref=e668]: 10 500 F CFA
                    - generic [ref=e669]: Remboursement en cours
                  - generic [ref=e671]: Billets · Soirée Gorée
                  - time [ref=e672]: Encaissé le dim. 15 nov. 2026 à 21:47
                  - generic [ref=e673]: SP-2611-55E0D4
                  - generic [ref=e674]: Frais de service 500 F CFA · pour Event Village 0 F CFA
              - listitem [ref=e675]:
                - generic [ref=e676]:
                  - generic [ref=e677]:
                    - generic [ref=e678]: 10 500 F CFA
                    - generic [ref=e679]: Remboursé
                  - generic [ref=e681]: Billets · Festival Jazz sur le Fleuve
                  - time [ref=e682]: Encaissé le dim. 15 nov. 2026 à 19:03
                  - generic [ref=e683]: SP-2611-4A9F70
                  - generic [ref=e684]: Frais de service 500 F CFA · pour Event Village -157,5 F CFA
              - listitem [ref=e685]:
                - generic [ref=e686]:
                  - generic [ref=e687]:
                    - generic [ref=e688]: 15 000 F CFA
                    - generic [ref=e689]: Payé
                  - generic [ref=e691]: Abonnement
                  - time [ref=e692]: Encaissé le sam. 14 nov. 2026 à 09:30
                  - generic [ref=e693]: EV-TX-2611-0007
                  - generic [ref=e694]: Frais de service 0 F CFA · pour Event Village 14 775 F CFA
                  - generic [ref=e695]: Écart de 1 F CFA
            - navigation "Pages des paiements" [ref=e696]:
              - button "Précédent" [disabled] [ref=e697]
              - paragraph [ref=e702]: Page 1 sur 21
              - button "Suivant" [ref=e703] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e708]:
        - link "Accueil" [ref=e709] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e716] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e720] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e727] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e731] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e735]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de admin-finance-solde-illisible__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```