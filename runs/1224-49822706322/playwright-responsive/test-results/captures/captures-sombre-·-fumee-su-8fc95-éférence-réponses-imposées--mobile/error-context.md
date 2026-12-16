# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-versements-marquer-verse — Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-versements-marquer-verse__mobile__sombre.png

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
- generic [ref=e1]:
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
            - paragraph [ref=e67]: "Période affichée : du 1er au 16 décembre 2026. Elle change « Gagné par Event Village » et la liste des paiements ; les autres chiffres sont à l’instant."
          - generic [ref=e68]:
            - region [ref=e69]:
              - heading "Gagné par Event Village" [level=2] [ref=e71]
              - paragraph [ref=e76]: 88 565,64 F CFA
              - paragraph [ref=e77]: "Ce qui reste à Event Village une fois payés SamirPay et les parrains : frais de service et frais de retrait, remboursements déduits."
              - paragraph [ref=e78]: Paiements encaissés, retraits versés et versements confirmés du 1er au 16 décembre 2026.
              - link "Voir le détail" [ref=e79] [cursor=pointer]:
                - /url: "#detail-gagne"
            - region [ref=e80]:
              - heading "Dû aux partenaires" [level=2] [ref=e82]
              - paragraph [ref=e87]: 2 820 500 F CFA
              - paragraph [ref=e88]: "L’argent des ventes qui appartient aux partenaires : il est sur le compte SamirPay, mais il n’est pas à Event Village."
              - paragraph [ref=e89]: "Dont 0 F CFA retirables aujourd’hui. Dû aux parrains : 0 F CFA. À l’instant."
              - link "Voir le détail" [ref=e90] [cursor=pointer]:
                - /url: "#du-aux-partenaires"
            - region [ref=e91]:
              - heading "Retirable par Event Village" [level=2] [ref=e93]
              - paragraph [ref=e97]: 44 927 700 F CFA
              - paragraph [ref=e98]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé.
              - paragraph [ref=e99]:
                - text: Solde SamirPay lu à
                - time [ref=e100]: 15:15
                - text: ", moins tout ce qui est dû et la réserve de prudence."
              - link "Voir le calcul" [ref=e101] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=e102]:
              - heading "Créances" [level=2] [ref=e104]
              - paragraph [ref=e110]: 0 F CFA
              - paragraph [ref=e111]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=e112]: Aucune créance à l’instant.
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
                    - paragraph [ref=e124]: 5 250 F CFA
                    - generic [ref=e125]: Envoi en échec
                  - generic [ref=e129]:
                    - paragraph [ref=e130]: Remboursement d’un billet
                    - paragraph [ref=e131]: Croisière musicale vers Gorée
                  - paragraph [ref=e132]: Refusé par l’opérateur Mobile Money
                  - generic [ref=e133]:
                    - generic [ref=e134]: 77 ••• •• 34
                    - time [ref=e135]: mer. 4 nov. 2026 à 18:30
                  - generic [ref=e137]:
                    - button "Renvoyer le versement de 5 250 F CFA" [ref=e138] [cursor=pointer]:
                      - generic [ref=e143]: Renvoyer
                    - button "Marquer versé le versement de 5 250 F CFA" [ref=e144] [cursor=pointer]:
                      - generic [ref=e149]: Marquer versé
              - listitem [ref=e150]:
                - generic [ref=e151]:
                  - generic [ref=e152]:
                    - paragraph [ref=e153]: 48 500 F CFA
                    - generic [ref=e154]: Bloqué
                  - paragraph [ref=e159]: Retrait
                  - paragraph [ref=e160]: Solde SamirPay insuffisant
                  - generic [ref=e161]:
                    - generic [ref=e162]: 76 ••• •• 18
                    - time [ref=e163]: mer. 4 nov. 2026 à 19:05
                  - generic [ref=e165]:
                    - button "Renvoyer le versement de 48 500 F CFA" [ref=e166] [cursor=pointer]:
                      - generic [ref=e171]: Renvoyer
                    - button "Marquer versé le versement de 48 500 F CFA" [ref=e172] [cursor=pointer]:
                      - generic [ref=e177]: Marquer versé
              - listitem [ref=e178]:
                - generic [ref=e179]:
                  - generic [ref=e180]:
                    - paragraph [ref=e181]: 3 150 F CFA
                    - generic [ref=e182]: Issue incertaine
                  - generic [ref=e186]:
                    - paragraph [ref=e187]: Annulation d’événement
                    - paragraph [ref=e188]: Festival Jazz sur le Fleuve
                  - generic [ref=e189]:
                    - generic [ref=e190]: 78 ••• •• 52
                    - time [ref=e191]: mer. 4 nov. 2026 à 20:40
                  - generic [ref=e192]:
                    - paragraph [ref=e193]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                    - generic [ref=e194]:
                      - button "Marquer versé le versement de 3 150 F CFA" [ref=e195] [cursor=pointer]:
                        - generic [ref=e200]: Marquer versé
                      - button "Constater non versé le versement de 3 150 F CFA" [ref=e201] [cursor=pointer]:
                        - generic [ref=e206]: Constater non versé
              - listitem [ref=e207]:
                - generic [ref=e208]:
                  - generic [ref=e209]:
                    - paragraph [ref=e210]: 10 500 F CFA
                    - generic [ref=e211]: Envoyé, non confirmé
                  - generic [ref=e215]:
                    - paragraph [ref=e216]: Remboursement d’un paiement
                    - paragraph [ref=e217]: Nuit du Sabar — édition d’automne
                  - generic [ref=e218]:
                    - generic [ref=e219]: 70 ••• •• 61
                    - time [ref=e220]: mer. 4 nov. 2026 à 21:10
                  - generic [ref=e222]:
                    - button "Renvoyer le versement de 10 500 F CFA" [ref=e223] [cursor=pointer]:
                      - generic [ref=e228]: Renvoyer
                    - button "Marquer versé le versement de 10 500 F CFA" [ref=e229] [cursor=pointer]:
                      - generic [ref=e234]: Marquer versé
              - listitem [ref=e235]:
                - generic [ref=e236]:
                  - generic [ref=e237]:
                    - paragraph [ref=e238]: 7 350 F CFA
                    - generic [ref=e239]: Bloqué
                  - generic [ref=e243]:
                    - paragraph [ref=e244]: Remboursement d’un billet
                    - paragraph [ref=e245]: Croisière musicale vers Gorée
                  - paragraph [ref=e246]: Opérateur Mobile Money inconnu
                  - generic [ref=e247]:
                    - generic [ref=e248]: 77 ••• •• 09
                    - time [ref=e249]: mer. 4 nov. 2026 à 21:45
                  - button "Marquer versé le versement de 7 350 F CFA" [ref=e252] [cursor=pointer]:
                    - generic [ref=e257]: Marquer versé
          - region [ref=e258]:
            - generic [ref=e259]:
              - heading "Remboursements à verser" [level=2] [ref=e260]
              - paragraph [ref=e261]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=e262]: 10 remboursements pour 114 450 F CFA.
            - list "Remboursements à verser" [ref=e264]:
              - listitem [ref=e265]:
                - generic [ref=e266]: 31 500 F CFA
                - generic [ref=e267]:
                  - term [ref=e268]: Demandé le
                  - definition [ref=e269]:
                    - time [ref=e270]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e271]: Remboursement
                  - definition [ref=e272]:
                    - generic [ref=e273]:
                      - generic [ref=e274]: Remboursement d’une annulation
                      - generic [ref=e275]: Croisière musicale vers Gorée
                  - term [ref=e276]: Client
                  - definition [ref=e277]: Ibou M. · 70*****16
                  - term [ref=e278]: Montant
                  - definition [ref=e279]: 31 500 F CFA
                  - term [ref=e280]: Où il en est
                  - definition [ref=e281]:
                    - generic [ref=e282]: Envoyé, en attente de confirmation
              - listitem [ref=e284]:
                - generic [ref=e285]: 9 450 F CFA
                - generic [ref=e286]:
                  - term [ref=e287]: Demandé le
                  - definition [ref=e288]:
                    - time [ref=e289]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e290]: Remboursement
                  - definition [ref=e291]:
                    - generic [ref=e292]:
                      - generic [ref=e293]: Remboursement d’une annulation
                      - generic [ref=e294]: Croisière musicale vers Gorée
                  - term [ref=e295]: Client
                  - definition [ref=e296]: Astou S. · 70*****15
                  - term [ref=e297]: Montant
                  - definition [ref=e298]: 9 450 F CFA
                  - term [ref=e299]: Où il en est
                  - definition [ref=e300]:
                    - generic [ref=e301]: Envoyé, en attente de confirmation
              - listitem [ref=e303]:
                - generic [ref=e304]: 9 450 F CFA
                - generic [ref=e305]:
                  - term [ref=e306]: Demandé le
                  - definition [ref=e307]:
                    - time [ref=e308]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e309]: Remboursement
                  - definition [ref=e310]:
                    - generic [ref=e311]:
                      - generic [ref=e312]: Remboursement d’une annulation
                      - generic [ref=e313]: Croisière musicale vers Gorée
                  - term [ref=e314]: Client
                  - definition [ref=e315]: Ibou M. · 70*****16
                  - term [ref=e316]: Montant
                  - definition [ref=e317]: 9 450 F CFA
                  - term [ref=e318]: Où il en est
                  - definition [ref=e319]:
                    - generic [ref=e320]:
                      - generic [ref=e321]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e322] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e323]:
                - generic [ref=e324]: 18 900 F CFA
                - generic [ref=e325]:
                  - term [ref=e326]: Demandé le
                  - definition [ref=e327]:
                    - time [ref=e328]: mer. 16 déc. 2026 à 14:44
                  - term [ref=e329]: Remboursement
                  - definition [ref=e330]:
                    - generic [ref=e331]:
                      - generic [ref=e332]: Remboursement d’une annulation
                      - generic [ref=e333]: Croisière musicale vers Gorée
                  - term [ref=e334]: Client
                  - definition [ref=e335]: Fatoumata C. · 70*****13
                  - term [ref=e336]: Montant
                  - definition [ref=e337]: 18 900 F CFA
                  - term [ref=e338]: Où il en est
                  - definition [ref=e339]:
                    - generic [ref=e340]:
                      - generic [ref=e341]: "Issue incertaine : à vérifier"
                      - link "Traiter dans « Versements à reprendre »" [ref=e342] [cursor=pointer]:
                        - /url: "#versements-a-reprendre"
              - listitem [ref=e343]:
                - generic [ref=e344]: 4 725 F CFA
                - generic [ref=e345]:
                  - term [ref=e346]: Demandé le
                  - definition [ref=e347]:
                    - time [ref=e348]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e349]: Remboursement
                  - definition [ref=e350]:
                    - generic [ref=e351]: Remboursement d’un paiement
                  - term [ref=e353]: Client
                  - definition [ref=e354]: Awa S. · 77*****98
                  - term [ref=e355]: Montant
                  - definition [ref=e356]: 4 725 F CFA
                  - term [ref=e357]: Où il en est
                  - definition [ref=e358]:
                    - generic [ref=e359]: En attente d’envoi
              - listitem [ref=e361]:
                - generic [ref=e362]: 2 100 F CFA
                - generic [ref=e363]:
                  - term [ref=e364]: Demandé le
                  - definition [ref=e365]:
                    - time [ref=e366]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e367]: Remboursement
                  - definition [ref=e368]:
                    - generic [ref=e369]: Remboursement d’un paiement
                  - term [ref=e371]: Client
                  - definition [ref=e372]: Awa S. · 77*****41
                  - term [ref=e373]: Montant
                  - definition [ref=e374]: 2 100 F CFA
                  - term [ref=e375]: Où il en est
                  - definition [ref=e376]:
                    - generic [ref=e377]: En attente d’envoi
              - listitem [ref=e379]:
                - generic [ref=e380]: 11 550 F CFA
                - generic [ref=e381]:
                  - term [ref=e382]: Demandé le
                  - definition [ref=e383]:
                    - time [ref=e384]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e385]: Remboursement
                  - definition [ref=e386]:
                    - generic [ref=e387]: Remboursement d’un paiement
                  - term [ref=e389]: Client
                  - definition [ref=e390]: Awa S. · 77*****41
                  - term [ref=e391]: Montant
                  - definition [ref=e392]: 11 550 F CFA
                  - term [ref=e393]: Où il en est
                  - definition [ref=e394]:
                    - generic [ref=e395]: En attente d’envoi
              - listitem [ref=e397]:
                - generic [ref=e398]: 9 450 F CFA
                - generic [ref=e399]:
                  - term [ref=e400]: Demandé le
                  - definition [ref=e401]:
                    - time [ref=e402]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e403]: Remboursement
                  - definition [ref=e404]:
                    - generic [ref=e405]: Remboursement d’un paiement
                  - term [ref=e407]: Client
                  - definition [ref=e408]: Awa S. · 77*****37
                  - term [ref=e409]: Montant
                  - definition [ref=e410]: 9 450 F CFA
                  - term [ref=e411]: Où il en est
                  - definition [ref=e412]:
                    - generic [ref=e413]: En attente d’envoi
              - listitem [ref=e415]:
                - generic [ref=e416]: 7 875 F CFA
                - generic [ref=e417]:
                  - term [ref=e418]: Demandé le
                  - definition [ref=e419]:
                    - time [ref=e420]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e421]: Remboursement
                  - definition [ref=e422]:
                    - generic [ref=e423]: Remboursement d’un paiement
                  - term [ref=e425]: Client
                  - definition [ref=e426]: Awa S. · 77*****37
                  - term [ref=e427]: Montant
                  - definition [ref=e428]: 7 875 F CFA
                  - term [ref=e429]: Où il en est
                  - definition [ref=e430]:
                    - generic [ref=e431]: En attente d’envoi
              - listitem [ref=e433]:
                - generic [ref=e434]: 9 450 F CFA
                - generic [ref=e435]:
                  - term [ref=e436]: Demandé le
                  - definition [ref=e437]:
                    - time [ref=e438]: mer. 16 déc. 2026 à 14:52
                  - term [ref=e439]: Remboursement
                  - definition [ref=e440]:
                    - generic [ref=e441]: Remboursement d’un paiement
                  - term [ref=e443]: Client
                  - definition [ref=e444]: Awa S. · 77*****37
                  - term [ref=e445]: Montant
                  - definition [ref=e446]: 9 450 F CFA
                  - term [ref=e447]: Où il en est
                  - definition [ref=e448]:
                    - generic [ref=e449]: En attente d’envoi
          - region [ref=e451]:
            - generic [ref=e452]:
              - heading "Créances" [level=2] [ref=e453]
              - paragraph [ref=e454]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
            - generic [ref=e455]:
              - heading "Aucune créance" [level=3] [ref=e460]
              - paragraph [ref=e461]: Personne ne doit d’argent à Event Village.
          - region [ref=e462]:
            - generic [ref=e463]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=e464]
              - paragraph [ref=e465]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 16 décembre 2026."
            - generic [ref=e466]:
              - generic [ref=e467]:
                - term [ref=e468]:
                  - generic [ref=e469]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=e470]: "173 paiements encaissés du 1er au 16 décembre 2026 : 149 950 F CFA de frais de service, 47 234,36 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=e471]: + 102 715,64 F CFA
              - generic [ref=e472]:
                - term [ref=e473]:
                  - generic [ref=e474]: Part rendue avec les remboursements
                  - generic [ref=e475]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=e476]: − 14 150 F CFA
              - generic [ref=e477]:
                - term [ref=e478]:
                  - generic [ref=e479]: Frais de retrait
                  - generic [ref=e480]: 0 retrait versé du 1er au 16 décembre 2026.
                - definition [ref=e481]: + 0 F CFA
              - generic [ref=e482]:
                - term [ref=e483]:
                  - generic [ref=e484]: Frais SamirPay des versements
                  - generic [ref=e485]: Frais réels de 0 versement confirmé du 1er au 16 décembre 2026 (remboursements et retraits).
                - definition [ref=e486]: − 0 F CFA
              - generic [ref=e487]:
                - term [ref=e488]:
                  - generic [ref=e489]: Commissions de parrainage
                  - generic [ref=e490]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=e491]: − 0 F CFA
              - generic [ref=e492]:
                - term [ref=e493]:
                  - generic [ref=e494]: Gagné par Event Village
                - definition [ref=e495]: 88 565,64 F CFA
          - region [ref=e496]:
            - generic [ref=e497]:
              - heading "Dû aux partenaires" [level=2] [ref=e498]
              - paragraph [ref=e499]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=e500]:
              - generic [ref=e501]:
                - term [ref=e502]:
                  - generic [ref=e503]: Disponible pour les partenaires
                  - generic [ref=e504]: Dont 0 F CFA retirables tout de suite et 0 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=e505]: 0 F CFA
              - generic [ref=e506]:
                - term [ref=e507]:
                  - generic [ref=e508]: En attente de la fin des événements
                - definition [ref=e509]: 2 820 500 F CFA
              - generic [ref=e510]:
                - term [ref=e511]:
                  - generic [ref=e512]: Retraits en cours d’envoi
                  - generic [ref=e513]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=e514]: 0 F CFA
              - generic [ref=e515]:
                - term [ref=e516]:
                  - generic [ref=e517]: Dû aux partenaires
                - definition [ref=e518]: 2 820 500 F CFA
            - list "Dû aux partenaires, compte par compte" [ref=e520]:
              - listitem [ref=e521]:
                - generic [ref=e522]: Baobab Scène Productions
                - generic [ref=e523]:
                  - term [ref=e524]: Partenaire
                  - definition [ref=e525]: Baobab Scène Productions
                  - term [ref=e526]: Dû
                  - definition [ref=e527]: 1 329 500 F CFA
                  - term [ref=e528]: Retirable aujourd’hui
                  - definition [ref=e529]: 0 F CFA
                  - term [ref=e530]: En attente
                  - definition [ref=e531]: 1 329 500 F CFA
                  - term [ref=e532]: Gelé
                  - definition [ref=e533]: 0 F CFA
                  - term [ref=e534]: Retrait en cours
                  - definition [ref=e535]: 0 F CFA
              - listitem [ref=e536]:
                - generic [ref=e537]: Sine-Saloum Culture & Loisirs
                - generic [ref=e538]:
                  - term [ref=e539]: Partenaire
                  - definition [ref=e540]: Sine-Saloum Culture & Loisirs
                  - term [ref=e541]: Dû
                  - definition [ref=e542]: 1 106 000 F CFA
                  - term [ref=e543]: Retirable aujourd’hui
                  - definition [ref=e544]: 0 F CFA
                  - term [ref=e545]: En attente
                  - definition [ref=e546]: 1 106 000 F CFA
                  - term [ref=e547]: Gelé
                  - definition [ref=e548]: 0 F CFA
                  - term [ref=e549]: Retrait en cours
                  - definition [ref=e550]: 0 F CFA
              - listitem [ref=e551]:
                - generic [ref=e552]: Atelier Petite-Côte
                - generic [ref=e553]:
                  - term [ref=e554]: Partenaire
                  - definition [ref=e555]: Atelier Petite-Côte
                  - term [ref=e556]: Dû
                  - definition [ref=e557]: 385 000 F CFA
                  - term [ref=e558]: Retirable aujourd’hui
                  - definition [ref=e559]: 0 F CFA
                  - term [ref=e560]: En attente
                  - definition [ref=e561]: 385 000 F CFA
                  - term [ref=e562]: Gelé
                  - definition [ref=e563]: 0 F CFA
                  - term [ref=e564]: Retrait en cours
                  - definition [ref=e565]: 0 F CFA
            - generic [ref=e566]:
              - heading "Dû aux parrains" [level=3] [ref=e567]
              - paragraph [ref=e568]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 0 F CFA."
              - generic [ref=e569]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=e576]
                - paragraph [ref=e577]: Aucun solde à verser pour le moment.
          - region [ref=e578]:
            - generic [ref=e579]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=e580]
              - paragraph [ref=e581]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - generic [ref=e582]:
              - generic [ref=e583]:
                - term [ref=e584]:
                  - generic [ref=e585]: Solde du compte SamirPay
                  - generic [ref=e586]:
                    - text: Lu à
                    - time [ref=e587]: 15:15
                    - text: (heure de Dakar), relu au plus toutes les 5 minutes.
                - definition [ref=e588]: 50 000 000 F CFA
              - generic [ref=e589]:
                - term [ref=e590]:
                  - generic [ref=e591]: Dû aux partenaires
                - definition [ref=e592]: − 2 820 500 F CFA
              - generic [ref=e593]:
                - term [ref=e594]:
                  - generic [ref=e595]: Dû aux parrains
                - definition [ref=e596]: − 0 F CFA
              - generic [ref=e597]:
                - term [ref=e598]:
                  - generic [ref=e599]: Remboursements à verser
                - definition [ref=e600]: − 114 450 F CFA
              - generic [ref=e601]:
                - term [ref=e602]:
                  - generic [ref=e603]: Réserve de prudence
                  - generic [ref=e604]: "En attendant la confirmation du délai de SamirPay, une réserve est gardée sur le compte. Automatique : les encaissements des 3 derniers jours, soit 2 137 350 F CFA aujourd’hui."
                - definition [ref=e605]: − 2 137 350 F CFA
              - generic [ref=e606]:
                - term [ref=e607]:
                  - generic [ref=e608]: Retirable par Event Village
                - definition [ref=e609]: 44 927 700 F CFA
            - link "Changer la réserve de prudence" [ref=e611] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=e613]:
            - generic [ref=e614]:
              - heading "Paiements encaissés" [level=2] [ref=e615]
              - paragraph [ref=e619]: Paiements en ligne encaissés du 1er au 16 décembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=e620]:
              - generic [ref=e621]: Statut
              - combobox "Statut" [ref=e624] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - list "Paiements encaissés" [ref=e626]:
              - listitem [ref=e627]:
                - generic [ref=e628]:
                  - generic [ref=e629]:
                    - generic [ref=e630]: 8 400 F CFA
                    - generic [ref=e631]: Payé
                  - generic [ref=e633]: Commande
                  - time [ref=e634]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e635]: TX-EV-1797432732063-b5c5c1f5
                  - generic [ref=e636]: Frais de service 400 F CFA · pour Event Village 274 F CFA
              - listitem [ref=e637]:
                - generic [ref=e638]:
                  - generic [ref=e639]:
                    - generic [ref=e640]: 11 550 F CFA
                    - generic [ref=e641]: Payé
                  - generic [ref=e643]: Commande
                  - time [ref=e644]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e645]: TX-EV-1797432731992-a446e85c
                  - generic [ref=e646]: Frais de service 550 F CFA · pour Event Village 376,75 F CFA
              - listitem [ref=e647]:
                - generic [ref=e648]:
                  - generic [ref=e649]:
                    - generic [ref=e650]: 5 250 F CFA
                    - generic [ref=e651]: Payé
                  - generic [ref=e653]: Commande
                  - time [ref=e654]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e655]: TX-EV-1797432731914-d311ea0d
                  - generic [ref=e656]: Frais de service 250 F CFA · pour Event Village 171,25 F CFA
              - listitem [ref=e657]:
                - generic [ref=e658]:
                  - generic [ref=e659]:
                    - generic [ref=e660]: 9 450 F CFA
                    - generic [ref=e661]: Payé
                  - generic [ref=e663]: Commande
                  - time [ref=e664]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e665]: TX-EV-1797432731829-b4c330e2
                  - generic [ref=e666]: Frais de service 450 F CFA · pour Event Village 308,25 F CFA
              - listitem [ref=e667]:
                - generic [ref=e668]:
                  - generic [ref=e669]:
                    - generic [ref=e670]: 4 725 F CFA
                    - generic [ref=e671]: Payé
                  - generic [ref=e673]: Commande
                  - time [ref=e674]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e675]: TX-EV-1797432731783-90c3aa86
                  - generic [ref=e676]: Frais de service 225 F CFA · pour Event Village 154,12 F CFA
              - listitem [ref=e677]:
                - generic [ref=e678]:
                  - generic [ref=e679]:
                    - generic [ref=e680]: 9 450 F CFA
                    - generic [ref=e681]: Payé
                  - generic [ref=e683]: Commande
                  - time [ref=e684]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e685]: TX-EV-1797432731741-f873a7c1
                  - generic [ref=e686]: Frais de service 450 F CFA · pour Event Village -141,75 F CFA
              - listitem [ref=e687]:
                - generic [ref=e688]:
                  - generic [ref=e689]:
                    - generic [ref=e690]: 5 775 F CFA
                    - generic [ref=e691]: Payé
                  - generic [ref=e693]: Commande
                  - time [ref=e694]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e695]: TX-EV-1797432731515-e3b436c2
                  - generic [ref=e696]: Frais de service 275 F CFA · pour Event Village 188,37 F CFA
              - listitem [ref=e697]:
                - generic [ref=e698]:
                  - generic [ref=e699]:
                    - generic [ref=e700]: 9 450 F CFA
                    - generic [ref=e701]: Payé
                  - generic [ref=e703]: Commande
                  - time [ref=e704]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e705]: TX-EV-1797432731363-b9e9ad42
                  - generic [ref=e706]: Frais de service 450 F CFA · pour Event Village 308,25 F CFA
              - listitem [ref=e707]:
                - generic [ref=e708]:
                  - generic [ref=e709]:
                    - generic [ref=e710]: 7 875 F CFA
                    - generic [ref=e711]: Payé
                  - generic [ref=e713]: Commande
                  - time [ref=e714]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e715]: TX-EV-1797432731311-7076187c
                  - generic [ref=e716]: Frais de service 375 F CFA · pour Event Village -118,13 F CFA
              - listitem [ref=e717]:
                - generic [ref=e718]:
                  - generic [ref=e719]:
                    - generic [ref=e720]: 11 550 F CFA
                    - generic [ref=e721]: Payé
                  - generic [ref=e723]: Commande
                  - time [ref=e724]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e725]: TX-EV-1797432731255-100d7f3a
                  - generic [ref=e726]: Frais de service 550 F CFA · pour Event Village 376,75 F CFA
              - listitem [ref=e727]:
                - generic [ref=e728]:
                  - generic [ref=e729]:
                    - generic [ref=e730]: 4 725 F CFA
                    - generic [ref=e731]: Payé
                  - generic [ref=e733]: Commande
                  - time [ref=e734]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e735]: TX-EV-1797432731118-ad3f9b86
                  - generic [ref=e736]: Frais de service 225 F CFA · pour Event Village 154,12 F CFA
              - listitem [ref=e737]:
                - generic [ref=e738]:
                  - generic [ref=e739]:
                    - generic [ref=e740]: 10 500 F CFA
                    - generic [ref=e741]: Payé
                  - generic [ref=e743]: Commande
                  - time [ref=e744]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e745]: TX-EV-1797432731062-4c1b8a90
                  - generic [ref=e746]: Frais de service 500 F CFA · pour Event Village 342,5 F CFA
              - listitem [ref=e747]:
                - generic [ref=e748]:
                  - generic [ref=e749]:
                    - generic [ref=e750]: 2 100 F CFA
                    - generic [ref=e751]: Payé
                  - generic [ref=e753]: Commande
                  - time [ref=e754]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e755]: TX-EV-1797432731014-25dc3c90
                  - generic [ref=e756]: Frais de service 100 F CFA · pour Event Village 68,5 F CFA
              - listitem [ref=e757]:
                - generic [ref=e758]:
                  - generic [ref=e759]:
                    - generic [ref=e760]: 8 400 F CFA
                    - generic [ref=e761]: Payé
                  - generic [ref=e763]: Commande
                  - time [ref=e764]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e765]: TX-EV-1797432730886-3af23e01
                  - generic [ref=e766]: Frais de service 400 F CFA · pour Event Village 274 F CFA
              - listitem [ref=e767]:
                - generic [ref=e768]:
                  - generic [ref=e769]:
                    - generic [ref=e770]: 11 550 F CFA
                    - generic [ref=e771]: Payé
                  - generic [ref=e773]: Commande
                  - time [ref=e774]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e775]: TX-EV-1797432730687-fa122d13
                  - generic [ref=e776]: Frais de service 550 F CFA · pour Event Village 376,75 F CFA
              - listitem [ref=e777]:
                - generic [ref=e778]:
                  - generic [ref=e779]:
                    - generic [ref=e780]: 4 725 F CFA
                    - generic [ref=e781]: Payé
                  - generic [ref=e783]: Commande
                  - time [ref=e784]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e785]: TX-EV-1797432730535-7f13e25f
                  - generic [ref=e786]: Frais de service 225 F CFA · pour Event Village 154,12 F CFA
              - listitem [ref=e787]:
                - generic [ref=e788]:
                  - generic [ref=e789]:
                    - generic [ref=e790]: 4 725 F CFA
                    - generic [ref=e791]: Payé
                  - generic [ref=e793]: Commande
                  - time [ref=e794]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e795]: TX-EV-1797432730340-56cdb398
                  - generic [ref=e796]: Frais de service 225 F CFA · pour Event Village 154,12 F CFA
              - listitem [ref=e797]:
                - generic [ref=e798]:
                  - generic [ref=e799]:
                    - generic [ref=e800]: 9 450 F CFA
                    - generic [ref=e801]: Payé
                  - generic [ref=e803]: Commande
                  - time [ref=e804]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e805]: TX-EV-1797432730244-6746146f
                  - generic [ref=e806]: Frais de service 450 F CFA · pour Event Village -141,75 F CFA
              - listitem [ref=e807]:
                - generic [ref=e808]:
                  - generic [ref=e809]:
                    - generic [ref=e810]: 11 025 F CFA
                    - generic [ref=e811]: Payé
                  - generic [ref=e813]: Commande
                  - time [ref=e814]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e815]: TX-EV-1797432730021-7c363dbd
                  - generic [ref=e816]: Frais de service 525 F CFA · pour Event Village 359,62 F CFA
              - listitem [ref=e817]:
                - generic [ref=e818]:
                  - generic [ref=e819]:
                    - generic [ref=e820]: 9 450 F CFA
                    - generic [ref=e821]: Payé
                  - generic [ref=e823]: Commande
                  - time [ref=e824]: Encaissé le mer. 16 déc. 2026 à 14:52
                  - generic [ref=e825]: TX-EV-1797432729817-c2280fa5
                  - generic [ref=e826]: Frais de service 450 F CFA · pour Event Village 308,25 F CFA
            - navigation "Pages des paiements" [ref=e827]:
              - button "Précédent" [disabled] [ref=e828]
              - paragraph [ref=e833]: Page 1 sur 9
              - button "Suivant" [ref=e834] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e839]:
        - link "Accueil" [ref=e840] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e847] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e851] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e858] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e862] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e866]
  - alertdialog [ref=e869]:
    - generic [ref=e870]:
      - heading "Marquer ce versement versé ?" [level=2] [ref=e873]
      - button "Fermer" [ref=e874] [cursor=pointer]
    - generic [ref=e880]:
      - paragraph [ref=e885]: "Un SMS part tout de suite à 78 ••• •• 52 : ne le faites qu’après avoir vérifié le versement. Vérifiez auprès du support SamirPay que ce versement est bien parti, puis indiquez sa référence. Il sera confirmé sans nouvel envoi. Prévenu : le client par SMS, notification et email (si une adresse vérifiée), sans votre motif."
      - generic [ref=e886]:
        - generic [ref=e887]:
          - term [ref=e888]: Montant
          - definition [ref=e889]: 3 150 F CFA
          - term [ref=e890]: Versement
          - definition [ref=e891]: Annulation d’événement · Festival Jazz sur le Fleuve
          - term [ref=e892]: Bénéficiaire
          - definition [ref=e893]: 78 ••• •• 52
          - term [ref=e894]: État
          - definition [ref=e895]: Issue incertaine
        - generic [ref=e896]:
          - generic [ref=e897]:
            - generic [ref=e898]:
              - text: Justification*
              - generic [ref=e899]: (obligatoire)
            - generic [ref=e900]: 0 / 500
          - textbox "Justification (obligatoire)" [active] [ref=e901]
          - paragraph [ref=e902]: 10 caractères au moins, gardée au journal des décisions.
        - generic [ref=e903]:
          - generic [ref=e905]:
            - text: Référence SamirPay*
            - generic [ref=e906]: (obligatoire)
          - textbox "Référence SamirPay (obligatoire)" [ref=e907]
          - paragraph [ref=e908]: Référence de la transaction (TX suivi de 8 caractères) ou son identifiant, lue dans le tableau de bord SamirPay.
        - generic [ref=e909]:
          - generic [ref=e910]: Frais SamirPay (F CFA), facultatif
          - textbox "Frais SamirPay (F CFA), facultatif" [ref=e912]
          - paragraph [ref=e913]: Frais réellement prélevés, s’ils sont connus.
    - generic [ref=e914]:
      - button "Annuler" [ref=e915] [cursor=pointer]
      - button "Marquer versé" [disabled] [ref=e917]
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
      |                                                                   ^ Error: contrôles bloquants de admin-versements-marquer-verse__mobile__sombre.png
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