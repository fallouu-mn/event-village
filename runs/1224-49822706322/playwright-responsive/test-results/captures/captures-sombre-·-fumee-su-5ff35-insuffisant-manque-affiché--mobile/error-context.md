# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-finance-rien-a-retirer — Administration — finance : rien n’est retirable (compte insuffisant, manque affiché)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-finance-rien-a-retirer__mobile__sombre.png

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
              - paragraph [ref=e97]: 0 F CFA
              - paragraph [ref=e98]: "Rien n’est retirable pour le moment : l’argent du compte est dû aux partenaires et aux clients."
              - paragraph [ref=e99]:
                - text: Solde SamirPay lu à
                - time [ref=e100]: 14:32
                - text: ", moins tout ce qui est dû et la réserve de prudence."
              - link "Voir le calcul" [ref=e101] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=e102]:
              - heading "Créances" [level=2] [ref=e104]
              - paragraph [ref=e110]: 12 450 F CFA
              - paragraph [ref=e111]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=e112]: 3 créances à l’instant.
              - link "Voir les créances" [ref=e113] [cursor=pointer]:
                - /url: "#creances"
          - region [ref=e115]:
            - generic [ref=e116]:
              - heading "Versements à reprendre" [level=2] [ref=e117]
              - paragraph [ref=e118]: Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent.
            - list "Versements à reprendre" [ref=e120]:
              - listitem [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e123]:
                    - paragraph [ref=e124]: 31 500 F CFA
                    - generic [ref=e125]: Envoyé, non confirmé
                  - generic [ref=e129]:
                    - paragraph [ref=e130]: Remboursement d’une annulation
                    - paragraph [ref=e131]: Croisière musicale vers Gorée
                  - generic [ref=e132]:
                    - generic [ref=e133]: Ibou M. · 70*****16
                    - time [ref=e134]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e135]:
                    - paragraph [ref=e136]: "Le statut SamirPay est relu avant tout renvoi : renvoyé seulement s’il a échoué."
                    - generic [ref=e137]:
                      - button "Renvoyer le versement de 31 500 F CFA" [ref=e138] [cursor=pointer]:
                        - generic [ref=e143]: Renvoyer
                      - button "Marquer versé le versement de 31 500 F CFA" [ref=e144] [cursor=pointer]:
                        - generic [ref=e149]: Marquer versé
              - listitem [ref=e150]:
                - generic [ref=e151]:
                  - generic [ref=e152]:
                    - paragraph [ref=e153]: 9 450 F CFA
                    - generic [ref=e154]: Envoyé, non confirmé
                  - generic [ref=e158]:
                    - paragraph [ref=e159]: Remboursement d’une annulation
                    - paragraph [ref=e160]: Croisière musicale vers Gorée
                  - generic [ref=e161]:
                    - generic [ref=e162]: Astou S. · 70*****15
                    - time [ref=e163]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e164]:
                    - paragraph [ref=e165]: "Le statut SamirPay est relu avant tout renvoi : renvoyé seulement s’il a échoué."
                    - generic [ref=e166]:
                      - button "Renvoyer le versement de 9 450 F CFA" [ref=e167] [cursor=pointer]:
                        - generic [ref=e172]: Renvoyer
                      - button "Marquer versé le versement de 9 450 F CFA" [ref=e173] [cursor=pointer]:
                        - generic [ref=e178]: Marquer versé
              - listitem [ref=e179]:
                - generic [ref=e180]:
                  - generic [ref=e181]:
                    - paragraph [ref=e182]: 9 450 F CFA
                    - generic [ref=e183]: Issue incertaine
                  - generic [ref=e187]:
                    - paragraph [ref=e188]: Remboursement d’une annulation
                    - paragraph [ref=e189]: Croisière musicale vers Gorée
                  - generic [ref=e190]:
                    - generic [ref=e191]: Ibou M. · 70*****16
                    - time [ref=e192]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e193]:
                    - paragraph [ref=e194]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                    - generic [ref=e195]:
                      - button "Marquer versé le versement de 9 450 F CFA" [ref=e196] [cursor=pointer]:
                        - generic [ref=e201]: Marquer versé
                      - button "Constater non versé le versement de 9 450 F CFA" [ref=e202] [cursor=pointer]:
                        - generic [ref=e207]: Constater non versé
              - listitem [ref=e208]:
                - generic [ref=e209]:
                  - generic [ref=e210]:
                    - paragraph [ref=e211]: 18 900 F CFA
                    - generic [ref=e212]: Issue incertaine
                  - generic [ref=e216]:
                    - paragraph [ref=e217]: Remboursement d’une annulation
                    - paragraph [ref=e218]: Croisière musicale vers Gorée
                  - generic [ref=e219]:
                    - generic [ref=e220]: Fatoumata C. · 70*****13
                    - time [ref=e221]: mer. 16 déc. 2026 à 14:44
                  - generic [ref=e222]:
                    - paragraph [ref=e223]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                    - generic [ref=e224]:
                      - button "Marquer versé le versement de 18 900 F CFA" [ref=e225] [cursor=pointer]:
                        - generic [ref=e230]: Marquer versé
                      - button "Constater non versé le versement de 18 900 F CFA" [ref=e231] [cursor=pointer]:
                        - generic [ref=e236]: Constater non versé
          - region [ref=e237]:
            - generic [ref=e238]:
              - heading "Remboursements à verser" [level=2] [ref=e239]
              - paragraph [ref=e240]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=e241]: 10 remboursements pour 114 450 F CFA.
            - list "Remboursements à verser" [ref=e243]:
              - listitem [ref=e244]:
                - generic [ref=e245]: 31 500 F CFA
                - generic [ref=e246]:
                  - term [ref=e247]: Demandé le
                  - definition [ref=e248]:
                    - time [ref=e249]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e250]: Remboursement
                  - definition [ref=e251]:
                    - generic [ref=e252]:
                      - generic [ref=e253]: Remboursement d’une annulation
                      - generic [ref=e254]: Croisière musicale vers Gorée
                  - term [ref=e255]: Client
                  - definition [ref=e256]: Ibou M. · 70*****16
                  - term [ref=e257]: Montant
                  - definition [ref=e258]: 31 500 F CFA
                  - term [ref=e259]: Où il en est
                  - definition [ref=e260]:
                    - generic [ref=e261]: Envoyé, en attente de confirmation
              - listitem [ref=e263]:
                - generic [ref=e264]: 9 450 F CFA
                - generic [ref=e265]:
                  - term [ref=e266]: Demandé le
                  - definition [ref=e267]:
                    - time [ref=e268]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e269]: Remboursement
                  - definition [ref=e270]:
                    - generic [ref=e271]:
                      - generic [ref=e272]: Remboursement d’une annulation
                      - generic [ref=e273]: Croisière musicale vers Gorée
                  - term [ref=e274]: Client
                  - definition [ref=e275]: Astou S. · 70*****15
                  - term [ref=e276]: Montant
                  - definition [ref=e277]: 9 450 F CFA
                  - term [ref=e278]: Où il en est
                  - definition [ref=e279]:
                    - generic [ref=e280]: Envoyé, en attente de confirmation
              - listitem [ref=e282]:
                - generic [ref=e283]: 9 450 F CFA
                - generic [ref=e284]:
                  - term [ref=e285]: Demandé le
                  - definition [ref=e286]:
                    - time [ref=e287]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e288]: Remboursement
                  - definition [ref=e289]:
                    - generic [ref=e290]:
                      - generic [ref=e291]: Remboursement d’une annulation
                      - generic [ref=e292]: Croisière musicale vers Gorée
                  - term [ref=e293]: Client
                  - definition [ref=e294]: Ibou M. · 70*****16
                  - term [ref=e295]: Montant
                  - definition [ref=e296]: 9 450 F CFA
                  - term [ref=e297]: Où il en est
                  - definition [ref=e298]:
                    - generic [ref=e299]:
                      - generic [ref=e300]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e301] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e302]:
                - generic [ref=e303]: 18 900 F CFA
                - generic [ref=e304]:
                  - term [ref=e305]: Demandé le
                  - definition [ref=e306]:
                    - time [ref=e307]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e308]: Remboursement
                  - definition [ref=e309]:
                    - generic [ref=e310]:
                      - generic [ref=e311]: Remboursement d’une annulation
                      - generic [ref=e312]: Croisière musicale vers Gorée
                  - term [ref=e313]: Client
                  - definition [ref=e314]: Fatoumata C. · 70*****13
                  - term [ref=e315]: Montant
                  - definition [ref=e316]: 18 900 F CFA
                  - term [ref=e317]: Où il en est
                  - definition [ref=e318]:
                    - generic [ref=e319]:
                      - generic [ref=e320]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e321] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e322]:
                - generic [ref=e323]: 4 725 F CFA
                - generic [ref=e324]:
                  - term [ref=e325]: Demandé le
                  - definition [ref=e326]:
                    - time [ref=e327]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e328]: Remboursement
                  - definition [ref=e329]:
                    - generic [ref=e330]: Remboursement d’un paiement
                  - term [ref=e332]: Client
                  - definition [ref=e333]: Awa S. · 77*****98
                  - term [ref=e334]: Montant
                  - definition [ref=e335]: 4 725 F CFA
                  - term [ref=e336]: Où il en est
                  - definition [ref=e337]:
                    - generic [ref=e338]: En attente d’envoi
              - listitem [ref=e340]:
                - generic [ref=e341]: 2 100 F CFA
                - generic [ref=e342]:
                  - term [ref=e343]: Demandé le
                  - definition [ref=e344]:
                    - time [ref=e345]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e346]: Remboursement
                  - definition [ref=e347]:
                    - generic [ref=e348]: Remboursement d’un paiement
                  - term [ref=e350]: Client
                  - definition [ref=e351]: Awa S. · 77*****41
                  - term [ref=e352]: Montant
                  - definition [ref=e353]: 2 100 F CFA
                  - term [ref=e354]: Où il en est
                  - definition [ref=e355]:
                    - generic [ref=e356]: En attente d’envoi
              - listitem [ref=e358]:
                - generic [ref=e359]: 11 550 F CFA
                - generic [ref=e360]:
                  - term [ref=e361]: Demandé le
                  - definition [ref=e362]:
                    - time [ref=e363]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e364]: Remboursement
                  - definition [ref=e365]:
                    - generic [ref=e366]: Remboursement d’un paiement
                  - term [ref=e368]: Client
                  - definition [ref=e369]: Awa S. · 77*****41
                  - term [ref=e370]: Montant
                  - definition [ref=e371]: 11 550 F CFA
                  - term [ref=e372]: Où il en est
                  - definition [ref=e373]:
                    - generic [ref=e374]: En attente d’envoi
              - listitem [ref=e376]:
                - generic [ref=e377]: 9 450 F CFA
                - generic [ref=e378]:
                  - term [ref=e379]: Demandé le
                  - definition [ref=e380]:
                    - time [ref=e381]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e382]: Remboursement
                  - definition [ref=e383]:
                    - generic [ref=e384]: Remboursement d’un paiement
                  - term [ref=e386]: Client
                  - definition [ref=e387]: Awa S. · 77*****37
                  - term [ref=e388]: Montant
                  - definition [ref=e389]: 9 450 F CFA
                  - term [ref=e390]: Où il en est
                  - definition [ref=e391]:
                    - generic [ref=e392]: En attente d’envoi
              - listitem [ref=e394]:
                - generic [ref=e395]: 7 875 F CFA
                - generic [ref=e396]:
                  - term [ref=e397]: Demandé le
                  - definition [ref=e398]:
                    - time [ref=e399]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e400]: Remboursement
                  - definition [ref=e401]:
                    - generic [ref=e402]: Remboursement d’un paiement
                  - term [ref=e404]: Client
                  - definition [ref=e405]: Awa S. · 77*****37
                  - term [ref=e406]: Montant
                  - definition [ref=e407]: 7 875 F CFA
                  - term [ref=e408]: Où il en est
                  - definition [ref=e409]:
                    - generic [ref=e410]: En attente d’envoi
              - listitem [ref=e412]:
                - generic [ref=e413]: 9 450 F CFA
                - generic [ref=e414]:
                  - term [ref=e415]: Demandé le
                  - definition [ref=e416]:
                    - time [ref=e417]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e418]: Remboursement
                  - definition [ref=e419]:
                    - generic [ref=e420]: Remboursement d’un paiement
                  - term [ref=e422]: Client
                  - definition [ref=e423]: Awa S. · 77*****37
                  - term [ref=e424]: Montant
                  - definition [ref=e425]: 9 450 F CFA
                  - term [ref=e426]: Où il en est
                  - definition [ref=e427]:
                    - generic [ref=e428]: En attente d’envoi
          - region [ref=e430]:
            - generic [ref=e431]:
              - heading "Créances" [level=2] [ref=e432]
              - paragraph [ref=e433]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=e434]: "À récupérer : 12 450 F CFA sur 3 créances."
            - list "Créances" [ref=e436]:
              - listitem [ref=e437]:
                - generic [ref=e438]: Sahel Événements
                - generic [ref=e439]:
                  - term [ref=e440]: Qui
                  - definition [ref=e441]:
                    - generic [ref=e442]:
                      - generic [ref=e443]: Sahel Événements
                      - generic [ref=e444]: Partenaire
                  - term [ref=e445]: Pourquoi
                  - definition [ref=e446]:
                    - generic [ref=e447]:
                      - generic [ref=e448]: Remboursement avancé par Event Village
                      - generic [ref=e449]: Concert au bord du Fleuve
                  - term [ref=e450]: Depuis le
                  - definition [ref=e451]:
                    - time [ref=e452]: mar. 3 nov. 2026
                  - term [ref=e453]: Reste dû
                  - definition [ref=e454]:
                    - generic [ref=e455]: 10 500 F CFA
              - listitem [ref=e457]:
                - generic [ref=e458]: Teranga Prod
                - generic [ref=e459]:
                  - term [ref=e460]: Qui
                  - definition [ref=e461]:
                    - generic [ref=e462]:
                      - generic [ref=e463]: Teranga Prod
                      - generic [ref=e464]: Partenaire
                  - term [ref=e465]: Pourquoi
                  - definition [ref=e466]:
                    - generic [ref=e467]:
                      - generic [ref=e468]: Frais SamirPay d’un remboursement
                      - generic [ref=e469]: Soirée Gorée
                  - term [ref=e470]: Depuis le
                  - definition [ref=e471]:
                    - time [ref=e472]: lun. 9 nov. 2026
                  - term [ref=e473]: Reste dû
                  - definition [ref=e474]:
                    - generic [ref=e475]:
                      - generic [ref=e476]: 1 400 F CFA
                      - generic [ref=e477]: sur 1 600 F CFA
              - listitem [ref=e478]:
                - generic [ref=e479]: Awa N.
                - generic [ref=e480]:
                  - term [ref=e481]: Qui
                  - definition [ref=e482]:
                    - generic [ref=e483]:
                      - generic [ref=e484]: Awa N.
                      - generic [ref=e485]: Parrain
                  - term [ref=e486]: Pourquoi
                  - definition [ref=e487]:
                    - generic [ref=e488]:
                      - generic [ref=e489]: Commission de parrainage reprise après un remboursement
                      - generic [ref=e490]: Soirée Gorée
                  - term [ref=e491]: Depuis le
                  - definition [ref=e492]:
                    - time [ref=e493]: jeu. 12 nov. 2026
                  - term [ref=e494]: Reste dû
                  - definition [ref=e495]:
                    - generic [ref=e496]: 550 F CFA
          - region [ref=e498]:
            - generic [ref=e499]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=e500]
              - paragraph [ref=e501]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 16 novembre 2026."
            - generic [ref=e502]:
              - generic [ref=e503]:
                - term [ref=e504]:
                  - generic [ref=e505]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=e506]: "412 paiements encaissés du 1er au 16 novembre 2026 : 468 810 F CFA de frais de service, 147 675 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=e507]: + 321 135 F CFA
              - generic [ref=e508]:
                - term [ref=e509]:
                  - generic [ref=e510]: Part rendue avec les remboursements
                  - generic [ref=e511]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=e512]: − 41 200 F CFA
              - generic [ref=e513]:
                - term [ref=e514]:
                  - generic [ref=e515]: Frais gardés sur des paiements en double
                  - generic [ref=e516]: À partir du troisième paiement en double d’un même compte en 30 jours.
                - definition [ref=e517]: + 157,5 F CFA
              - generic [ref=e518]:
                - term [ref=e519]:
                  - generic [ref=e520]: Frais de retrait
                  - generic [ref=e521]: 37 retraits versés du 1er au 16 novembre 2026.
                - definition [ref=e522]: + 38 500 F CFA
              - generic [ref=e523]:
                - term [ref=e524]:
                  - generic [ref=e525]: Frais SamirPay des versements
                  - generic [ref=e526]: Frais réels de 52 versements confirmés du 1er au 16 novembre 2026 (remboursements et retraits).
                - definition [ref=e527]: − 126 284,75 F CFA
              - generic [ref=e528]:
                - term [ref=e529]:
                  - generic [ref=e530]: Commissions de parrainage
                  - generic [ref=e531]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=e532]: − 9 870,25 F CFA
              - generic [ref=e533]:
                - term [ref=e534]:
                  - generic [ref=e535]: Gagné par Event Village
                - definition [ref=e536]: 182 437,5 F CFA
          - region [ref=e537]:
            - generic [ref=e538]:
              - heading "Dû aux partenaires" [level=2] [ref=e539]
              - paragraph [ref=e540]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=e541]:
              - generic [ref=e542]:
                - term [ref=e543]:
                  - generic [ref=e544]: Disponible pour les partenaires
                  - generic [ref=e545]: Dont 4 135 600 F CFA retirables tout de suite et 98 000 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=e546]: 4 233 600 F CFA
              - generic [ref=e547]:
                - term [ref=e548]:
                  - generic [ref=e549]: En attente de la fin des événements
                - definition [ref=e550]: 1 875 250 F CFA
              - generic [ref=e551]:
                - term [ref=e552]:
                  - generic [ref=e553]: Retraits en cours d’envoi
                  - generic [ref=e554]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=e555]: 304 000 F CFA
              - generic [ref=e556]:
                - term [ref=e557]:
                  - generic [ref=e558]: Dû aux partenaires
                - definition [ref=e559]: 6 412 850 F CFA
            - list "Dû aux partenaires, compte par compte" [ref=e561]:
              - listitem [ref=e562]:
                - generic [ref=e563]: Baobab Scène Productions
                - generic [ref=e564]:
                  - term [ref=e565]: Partenaire
                  - definition [ref=e566]: Baobab Scène Productions
                  - term [ref=e567]: Dû
                  - definition [ref=e568]: 1 329 500 F CFA
                  - term [ref=e569]: Retirable aujourd’hui
                  - definition [ref=e570]: 0 F CFA
                  - term [ref=e571]: En attente
                  - definition [ref=e572]: 1 329 500 F CFA
                  - term [ref=e573]: Gelé
                  - definition [ref=e574]: 0 F CFA
                  - term [ref=e575]: Retrait en cours
                  - definition [ref=e576]: 0 F CFA
              - listitem [ref=e577]:
                - generic [ref=e578]: Sine-Saloum Culture & Loisirs
                - generic [ref=e579]:
                  - term [ref=e580]: Partenaire
                  - definition [ref=e581]: Sine-Saloum Culture & Loisirs
                  - term [ref=e582]: Dû
                  - definition [ref=e583]: 1 106 000 F CFA
                  - term [ref=e584]: Retirable aujourd’hui
                  - definition [ref=e585]: 0 F CFA
                  - term [ref=e586]: En attente
                  - definition [ref=e587]: 1 106 000 F CFA
                  - term [ref=e588]: Gelé
                  - definition [ref=e589]: 0 F CFA
                  - term [ref=e590]: Retrait en cours
                  - definition [ref=e591]: 0 F CFA
              - listitem [ref=e592]:
                - generic [ref=e593]: Atelier Petite-Côte
                - generic [ref=e594]:
                  - term [ref=e595]: Partenaire
                  - definition [ref=e596]: Atelier Petite-Côte
                  - term [ref=e597]: Dû
                  - definition [ref=e598]: 385 000 F CFA
                  - term [ref=e599]: Retirable aujourd’hui
                  - definition [ref=e600]: 0 F CFA
                  - term [ref=e601]: En attente
                  - definition [ref=e602]: 385 000 F CFA
                  - term [ref=e603]: Gelé
                  - definition [ref=e604]: 0 F CFA
                  - term [ref=e605]: Retrait en cours
                  - definition [ref=e606]: 0 F CFA
            - generic [ref=e607]:
              - heading "Dû aux parrains" [level=3] [ref=e608]
              - paragraph [ref=e609]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 21 340,5 F CFA."
              - generic [ref=e610]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=e617]
                - paragraph [ref=e618]: Aucun solde à verser pour le moment.
          - region [ref=e619]:
            - generic [ref=e620]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=e621]
              - paragraph [ref=e622]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - generic [ref=e623]:
              - generic [ref=e624]:
                - term [ref=e625]:
                  - generic [ref=e626]: Solde du compte SamirPay
                  - generic [ref=e627]:
                    - text: Lu à
                    - time [ref=e628]: 14:32
                    - text: (heure de Dakar), relu au plus toutes les 5 minutes.
                - definition [ref=e629]: 7 500 000 F CFA
              - generic [ref=e630]:
                - term [ref=e631]:
                  - generic [ref=e632]: Dû aux partenaires
                - definition [ref=e633]: − 6 412 850 F CFA
              - generic [ref=e634]:
                - term [ref=e635]:
                  - generic [ref=e636]: Dû aux parrains
                - definition [ref=e637]: − 21 340,5 F CFA
              - generic [ref=e638]:
                - term [ref=e639]:
                  - generic [ref=e640]: Remboursements à verser
                - definition [ref=e641]: − 63 000 F CFA
              - generic [ref=e642]:
                - term [ref=e643]:
                  - generic [ref=e644]: Réserve de prudence
                  - generic [ref=e645]: "En attendant la confirmation du délai de SamirPay, une réserve est gardée sur le compte. Automatique : les encaissements des 3 derniers jours, soit 1 320 000 F CFA aujourd’hui."
                - definition [ref=e646]: − 1 320 000 F CFA
              - generic [ref=e647]:
                - term [ref=e648]:
                  - generic [ref=e649]: Retirable par Event Village
                - definition [ref=e650]: 0 F CFA
            - status [ref=e651]:
              - generic [ref=e656]:
                - paragraph [ref=e657]: "Rien n’est retirable pour le moment : l’argent du compte est dû aux partenaires et aux clients."
                - generic [ref=e658]: "Le compte SamirPay ne couvre pas tout ce qui est dû : il manque 317 190,5 F CFA. Ne retirez rien : des versements risquent de se bloquer."
            - link "Changer la réserve de prudence" [ref=e660] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=e662]:
            - generic [ref=e663]:
              - heading "Paiements encaissés" [level=2] [ref=e664]
              - paragraph [ref=e668]: Paiements en ligne encaissés du 1er au 16 novembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=e669]:
              - generic [ref=e670]: Statut
              - combobox "Statut" [ref=e673] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - list "Paiements encaissés" [ref=e675]:
              - listitem [ref=e676]:
                - generic [ref=e677]:
                  - generic [ref=e678]:
                    - generic [ref=e679]: 21 000 F CFA
                    - generic [ref=e680]: Payé
                  - generic [ref=e682]: Billets · Concert au bord du Fleuve
                  - time [ref=e683]: Encaissé le lun. 16 nov. 2026 à 13:58
                  - generic [ref=e684]: SP-2611-8F3A21
                  - generic [ref=e685]: Frais de service 1 000 F CFA · pour Event Village 650,75 F CFA
              - listitem [ref=e686]:
                - generic [ref=e687]:
                  - generic [ref=e688]:
                    - generic [ref=e689]: 21 000 F CFA
                    - generic [ref=e690]: Remboursé en partie
                  - generic [ref=e692]: Billets · Soirée Gorée
                  - time [ref=e693]: Encaissé le lun. 16 nov. 2026 à 11:12
                  - generic [ref=e694]: SP-2611-7C1B09
                  - generic [ref=e695]: Frais de service 1 000 F CFA · pour Event Village 325,37 F CFA
              - listitem [ref=e696]:
                - generic [ref=e697]:
                  - generic [ref=e698]:
                    - generic [ref=e699]: 10 500 F CFA
                    - generic [ref=e700]: Remboursement en cours
                  - generic [ref=e702]: Billets · Soirée Gorée
                  - time [ref=e703]: Encaissé le dim. 15 nov. 2026 à 21:47
                  - generic [ref=e704]: SP-2611-55E0D4
                  - generic [ref=e705]: Frais de service 500 F CFA · pour Event Village 0 F CFA
              - listitem [ref=e706]:
                - generic [ref=e707]:
                  - generic [ref=e708]:
                    - generic [ref=e709]: 10 500 F CFA
                    - generic [ref=e710]: Remboursé
                  - generic [ref=e712]: Billets · Festival Jazz sur le Fleuve
                  - time [ref=e713]: Encaissé le dim. 15 nov. 2026 à 19:03
                  - generic [ref=e714]: SP-2611-4A9F70
                  - generic [ref=e715]: Frais de service 500 F CFA · pour Event Village -157,5 F CFA
              - listitem [ref=e716]:
                - generic [ref=e717]:
                  - generic [ref=e718]:
                    - generic [ref=e719]: 15 000 F CFA
                    - generic [ref=e720]: Payé
                  - generic [ref=e722]: Abonnement
                  - time [ref=e723]: Encaissé le sam. 14 nov. 2026 à 09:30
                  - generic [ref=e724]: EV-TX-2611-0007
                  - generic [ref=e725]: Frais de service 0 F CFA · pour Event Village 14 775 F CFA
                  - generic [ref=e726]: Écart de 1 F CFA
            - navigation "Pages des paiements" [ref=e727]:
              - button "Précédent" [disabled] [ref=e728]
              - paragraph [ref=e733]: Page 1 sur 21
              - button "Suivant" [ref=e734] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e739]:
        - link "Accueil" [ref=e740] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e747] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e751] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e758] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e762] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e766]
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
      |                                                                   ^ Error: contrôles bloquants de admin-finance-rien-a-retirer__mobile__sombre.png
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