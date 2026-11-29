# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-finance — Finances
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-finance (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-finance à 768 px : exception sur /admin/finance : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 65 non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: "65"
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e178]:
            - generic [ref=f5e179]:
              - heading "Finance" [level=1] [ref=f5e180]
              - paragraph [ref=f5e181]: Ce que gagne Event Village, ce qui est dû aux partenaires et ce qui peut sortir du compte SamirPay.
            - link "Réglages de la plateforme" [ref=f5e183] [cursor=pointer]:
              - /url: /admin/finance-settings
          - group [ref=f5e189]:
            - heading "Période" [level=2] [ref=f5e193]
            - generic [ref=f5e195]:
              - generic [ref=f5e196]: Afficher
              - combobox "Afficher" [ref=f5e199] [cursor=pointer]:
                - option "Aujourd’hui"
                - option "7 derniers jours"
                - option "30 derniers jours"
                - option "Ce mois-ci" [selected]
                - option "Mois dernier"
                - option "Dates choisies…"
            - paragraph [ref=f5e200]: "Période affichée : du 1er au 29 novembre 2026. Elle change « Gagné par Event Village » et la liste des paiements ; les autres chiffres sont à l’instant."
          - generic [ref=f5e201]:
            - region [ref=f5e202]:
              - heading "Gagné par Event Village" [level=2] [ref=f5e204]
              - paragraph [ref=f5e209]: 108 430,64 F CFA
              - paragraph [ref=f5e210]: "Ce qui reste à Event Village une fois payés SamirPay et les parrains : frais de service et frais de retrait, remboursements déduits."
              - paragraph [ref=f5e211]: Paiements encaissés, retraits versés et versements confirmés du 1er au 29 novembre 2026.
              - link "Voir le détail" [ref=f5e212] [cursor=pointer]:
                - /url: "#detail-gagne"
            - region [ref=f5e213]:
              - heading "Dû aux partenaires" [level=2] [ref=f5e215]
              - paragraph [ref=f5e220]: 3 390 500 F CFA
              - paragraph [ref=f5e221]: "L’argent des ventes qui appartient aux partenaires : il est sur le compte SamirPay, mais il n’est pas à Event Village."
              - paragraph [ref=f5e222]: "Dont 0 F CFA retirables aujourd’hui. Dû aux parrains : 0 F CFA. À l’instant."
              - link "Voir le détail" [ref=f5e223] [cursor=pointer]:
                - /url: "#du-aux-partenaires"
            - region [ref=f5e224]:
              - heading "Retirable par Event Village" [level=2] [ref=f5e226]
              - paragraph [ref=f5e230]: 43 752 900 F CFA
              - paragraph [ref=f5e231]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé.
              - paragraph [ref=f5e232]:
                - text: Solde SamirPay lu à
                - time [ref=f5e233]: 23:35
                - text: ", moins tout ce qui est dû et la réserve de prudence."
              - link "Voir le calcul" [ref=f5e234] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=f5e235]:
              - heading "Créances" [level=2] [ref=f5e237]
              - paragraph [ref=f5e243]: 0 F CFA
              - paragraph [ref=f5e244]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=f5e245]: Aucune créance à l’instant.
              - link "Voir les créances" [ref=f5e246] [cursor=pointer]:
                - /url: "#creances"
          - region [ref=f5e248]:
            - generic [ref=f5e249]:
              - heading "Versements à reprendre" [level=2] [ref=f5e250]
              - paragraph [ref=f5e251]: Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent.
            - region "Versements à reprendre" [ref=f5e253]:
              - table [ref=f5e254]:
                - caption [ref=f5e255]: Versements à reprendre
                - rowgroup [ref=f5e256]:
                  - row [ref=f5e257]:
                    - columnheader "Montant" [ref=f5e258]
                    - columnheader "Versement" [ref=f5e259]
                    - columnheader "Bénéficiaire" [ref=f5e260]
                    - columnheader "État" [ref=f5e261]
                    - columnheader "Depuis le" [ref=f5e262]
                    - columnheader "Reprise" [ref=f5e263]
                - rowgroup [ref=f5e264]:
                  - row [ref=f5e265]:
                    - cell "15 750 F CFA" [ref=f5e266]
                    - cell [ref=f5e267]:
                      - generic [ref=f5e268]:
                        - paragraph [ref=f5e269]: Remboursement d’une annulation
                        - paragraph [ref=f5e270]: Croisière musicale vers Gorée
                    - cell "Babacar D. · 70*****06" [ref=f5e271]
                    - cell "Issue incertaine" [ref=f5e272]
                    - cell [ref=f5e276]:
                      - time [ref=f5e277]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e278]:
                      - generic [ref=f5e279]:
                        - paragraph [ref=f5e280]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f5e281]:
                          - button "Marquer versé le versement de 15 750 F CFA" [ref=f5e282] [cursor=pointer]:
                            - generic [ref=f5e287]: Marquer versé
                          - button "Constater non versé le versement de 15 750 F CFA" [ref=f5e288] [cursor=pointer]:
                            - generic [ref=f5e293]: Constater non versé
                  - row [ref=f5e294]:
                    - cell "9 450 F CFA" [ref=f5e295]
                    - cell [ref=f5e296]:
                      - generic [ref=f5e297]:
                        - paragraph [ref=f5e298]: Remboursement d’une annulation
                        - paragraph [ref=f5e299]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f5e300]
                    - cell "Issue incertaine" [ref=f5e301]
                    - cell [ref=f5e305]:
                      - time [ref=f5e306]: dim. 29 nov. 2026 à 23:15
                    - cell [ref=f5e307]:
                      - generic [ref=f5e308]:
                        - paragraph [ref=f5e309]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f5e310]:
                          - button "Marquer versé le versement de 9 450 F CFA" [ref=f5e311] [cursor=pointer]:
                            - generic [ref=f5e316]: Marquer versé
                          - button "Constater non versé le versement de 9 450 F CFA" [ref=f5e317] [cursor=pointer]:
                            - generic [ref=f5e322]: Constater non versé
          - region [ref=f5e323]:
            - generic [ref=f5e324]:
              - heading "Remboursements à verser" [level=2] [ref=f5e325]
              - paragraph [ref=f5e326]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=f5e327]: 10 remboursements pour 120 750 F CFA.
            - region "Remboursements à verser" [ref=f5e329]:
              - table [ref=f5e330]:
                - caption [ref=f5e331]: Remboursements à verser
                - rowgroup [ref=f5e332]:
                  - row [ref=f5e333]:
                    - columnheader "Demandé le" [ref=f5e334]
                    - columnheader "Remboursement" [ref=f5e335]
                    - columnheader "Client" [ref=f5e336]
                    - columnheader "Montant" [ref=f5e337]
                    - columnheader "Où il en est" [ref=f5e338]
                - rowgroup [ref=f5e339]:
                  - row [ref=f5e340]:
                    - cell [ref=f5e341]:
                      - time [ref=f5e342]: dim. 29 nov. 2026 à 23:15
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e343]:
                      - generic [ref=f5e344]:
                        - generic [ref=f5e345]: Remboursement d’une annulation
                        - generic [ref=f5e346]: Croisière musicale vers Gorée
                    - cell "Awa D. · 70*****01" [ref=f5e347]
                    - cell "31 500 F CFA" [ref=f5e348]
                    - cell "Envoyé, en attente de confirmation" [ref=f5e349]
                  - row [ref=f5e352]:
                    - cell [ref=f5e353]:
                      - time [ref=f5e354]: dim. 29 nov. 2026 à 23:15
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e355]:
                      - generic [ref=f5e356]:
                        - generic [ref=f5e357]: Remboursement d’une annulation
                        - generic [ref=f5e358]: Croisière musicale vers Gorée
                    - cell "Fatoumata C. · 70*****13" [ref=f5e359]
                    - cell "18 900 F CFA" [ref=f5e360]
                    - cell "Envoyé, en attente de confirmation" [ref=f5e361]
                  - row [ref=f5e364]:
                    - cell [ref=f5e365]:
                      - time [ref=f5e366]: dim. 29 nov. 2026 à 23:15
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e367]:
                      - generic [ref=f5e368]:
                        - generic [ref=f5e369]: Remboursement d’une annulation
                        - generic [ref=f5e370]: Croisière musicale vers Gorée
                    - cell "Babacar D. · 70*****06" [ref=f5e371]
                    - cell "15 750 F CFA" [ref=f5e372]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f5e373]':
                      - generic [ref=f5e374]:
                        - generic [ref=f5e375]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f5e376] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f5e377]:
                    - cell [ref=f5e378]:
                      - time [ref=f5e379]: dim. 29 nov. 2026 à 23:15
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e380]:
                      - generic [ref=f5e381]:
                        - generic [ref=f5e382]: Remboursement d’une annulation
                        - generic [ref=f5e383]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f5e384]
                    - cell "9 450 F CFA" [ref=f5e385]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f5e386]':
                      - generic [ref=f5e387]:
                        - generic [ref=f5e388]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f5e389] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f5e390]:
                    - cell [ref=f5e391]:
                      - time [ref=f5e392]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e393]
                    - cell "Awa S. · 77*****32" [ref=f5e396]
                    - cell "4 725 F CFA" [ref=f5e397]
                    - cell "En attente d’envoi" [ref=f5e398]
                  - row [ref=f5e401]:
                    - cell [ref=f5e402]:
                      - time [ref=f5e403]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e404]
                    - cell "Awa S. · 77*****49" [ref=f5e407]
                    - cell "2 100 F CFA" [ref=f5e408]
                    - cell "En attente d’envoi" [ref=f5e409]
                  - row [ref=f5e412]:
                    - cell [ref=f5e413]:
                      - time [ref=f5e414]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e415]
                    - cell "Awa S. · 77*****49" [ref=f5e418]
                    - cell "11 550 F CFA" [ref=f5e419]
                    - cell "En attente d’envoi" [ref=f5e420]
                  - row [ref=f5e423]:
                    - cell [ref=f5e424]:
                      - time [ref=f5e425]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e426]
                    - cell "Awa S. · 77*****86" [ref=f5e429]
                    - cell "9 450 F CFA" [ref=f5e430]
                    - cell "En attente d’envoi" [ref=f5e431]
                  - row [ref=f5e434]:
                    - cell [ref=f5e435]:
                      - time [ref=f5e436]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e437]
                    - cell "Awa S. · 77*****86" [ref=f5e440]
                    - cell "7 875 F CFA" [ref=f5e441]
                    - cell "En attente d’envoi" [ref=f5e442]
                  - row [ref=f5e445]:
                    - cell [ref=f5e446]:
                      - time [ref=f5e447]: dim. 29 nov. 2026 à 23:23
                    - cell "Remboursement d’un paiement" [ref=f5e448]
                    - cell "Awa S. · 77*****86" [ref=f5e451]
                    - cell "9 450 F CFA" [ref=f5e452]
                    - cell "En attente d’envoi" [ref=f5e453]
          - region [ref=f5e456]:
            - generic [ref=f5e457]:
              - heading "Créances" [level=2] [ref=f5e458]
              - paragraph [ref=f5e459]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
            - generic [ref=f5e460]:
              - heading "Aucune créance" [level=3] [ref=f5e465]
              - paragraph [ref=f5e466]: Personne ne doit d’argent à Event Village.
          - region [ref=f5e467]:
            - generic [ref=f5e468]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=f5e469]
              - paragraph [ref=f5e470]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 29 novembre 2026."
            - generic [ref=f5e471]:
              - generic [ref=f5e472]:
                - term [ref=f5e473]:
                  - generic [ref=f5e474]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=f5e475]: "181 paiements encaissés du 1er au 29 novembre 2026 : 178 950 F CFA de frais de service, 56 369,36 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=f5e476]: + 122 580,64 F CFA
              - generic [ref=f5e477]:
                - term [ref=f5e478]:
                  - generic [ref=f5e479]: Part rendue avec les remboursements
                  - generic [ref=f5e480]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=f5e481]: − 14 150 F CFA
              - generic [ref=f5e482]:
                - term [ref=f5e483]:
                  - generic [ref=f5e484]: Frais de retrait
                  - generic [ref=f5e485]: 0 retrait versé du 1er au 29 novembre 2026.
                - definition [ref=f5e486]: + 0 F CFA
              - generic [ref=f5e487]:
                - term [ref=f5e488]:
                  - generic [ref=f5e489]: Frais SamirPay des versements
                  - generic [ref=f5e490]: Frais réels de 0 versement confirmé du 1er au 29 novembre 2026 (remboursements et retraits).
                - definition [ref=f5e491]: − 0 F CFA
              - generic [ref=f5e492]:
                - term [ref=f5e493]:
                  - generic [ref=f5e494]: Commissions de parrainage
                  - generic [ref=f5e495]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=f5e496]: − 0 F CFA
              - generic [ref=f5e497]:
                - term [ref=f5e498]:
                  - generic [ref=f5e499]: Gagné par Event Village
                - definition [ref=f5e500]: 108 430,64 F CFA
          - region [ref=f5e501]:
            - generic [ref=f5e502]:
              - heading "Dû aux partenaires" [level=2] [ref=f5e503]
              - paragraph [ref=f5e504]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=f5e505]:
              - generic [ref=f5e506]:
                - term [ref=f5e507]:
                  - generic [ref=f5e508]: Disponible pour les partenaires
                  - generic [ref=f5e509]: Dont 0 F CFA retirables tout de suite et 0 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=f5e510]: 0 F CFA
              - generic [ref=f5e511]:
                - term [ref=f5e512]:
                  - generic [ref=f5e513]: En attente de la fin des événements
                - definition [ref=f5e514]: 3 390 500 F CFA
              - generic [ref=f5e515]:
                - term [ref=f5e516]:
                  - generic [ref=f5e517]: Retraits en cours d’envoi
                  - generic [ref=f5e518]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=f5e519]: 0 F CFA
              - generic [ref=f5e520]:
                - term [ref=f5e521]:
                  - generic [ref=f5e522]: Dû aux partenaires
                - definition [ref=f5e523]: 3 390 500 F CFA
            - region "Dû aux partenaires, compte par compte" [ref=f5e525]:
              - table [ref=f5e526]:
                - caption [ref=f5e527]: Dû aux partenaires, compte par compte
                - rowgroup [ref=f5e528]:
                  - row [ref=f5e529]:
                    - columnheader "Partenaire" [ref=f5e530]
                    - columnheader "Dû" [ref=f5e531]
                    - columnheader "Retirable aujourd’hui" [ref=f5e532]
                    - columnheader "En attente" [ref=f5e533]
                    - columnheader "Gelé" [ref=f5e534]
                    - columnheader "Retrait en cours" [ref=f5e535]
                - rowgroup [ref=f5e536]:
                  - row [ref=f5e537]:
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f5e538]
                    - cell "1 676 000 F CFA" [ref=f5e539]
                    - cell "0 F CFA" [ref=f5e540]
                    - cell "1 676 000 F CFA" [ref=f5e541]
                    - cell "0 F CFA" [ref=f5e542]
                    - cell "0 F CFA" [ref=f5e543]
                  - row [ref=f5e544]:
                    - cell "Baobab Scène Productions" [ref=f5e545]
                    - cell "1 329 500 F CFA" [ref=f5e546]
                    - cell "0 F CFA" [ref=f5e547]
                    - cell "1 329 500 F CFA" [ref=f5e548]
                    - cell "0 F CFA" [ref=f5e549]
                    - cell "0 F CFA" [ref=f5e550]
                  - row [ref=f5e551]:
                    - cell "Atelier Petite-Côte" [ref=f5e552]
                    - cell "385 000 F CFA" [ref=f5e553]
                    - cell "0 F CFA" [ref=f5e554]
                    - cell "385 000 F CFA" [ref=f5e555]
                    - cell "0 F CFA" [ref=f5e556]
                    - cell "0 F CFA" [ref=f5e557]
            - generic [ref=f5e558]:
              - heading "Dû aux parrains" [level=3] [ref=f5e559]
              - paragraph [ref=f5e560]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 0 F CFA."
              - generic [ref=f5e561]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=f5e568]
                - paragraph [ref=f5e569]: Aucun solde à verser pour le moment.
          - region [ref=f5e570]:
            - generic [ref=f5e571]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=f5e572]
              - paragraph [ref=f5e573]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - generic [ref=f5e574]:
              - generic [ref=f5e575]:
                - term [ref=f5e576]:
                  - generic [ref=f5e577]: Solde du compte SamirPay
                  - generic [ref=f5e578]:
                    - text: Lu à
                    - time [ref=f5e579]: 23:35
                    - text: (heure de Dakar), relu au plus toutes les 5 minutes.
                - definition [ref=f5e580]: 50 000 000 F CFA
              - generic [ref=f5e581]:
                - term [ref=f5e582]:
                  - generic [ref=f5e583]: Dû aux partenaires
                - definition [ref=f5e584]: − 3 390 500 F CFA
              - generic [ref=f5e585]:
                - term [ref=f5e586]:
                  - generic [ref=f5e587]: Dû aux parrains
                - definition [ref=f5e588]: − 0 F CFA
              - generic [ref=f5e589]:
                - term [ref=f5e590]:
                  - generic [ref=f5e591]: Remboursements à verser
                - definition [ref=f5e592]: − 120 750 F CFA
              - generic [ref=f5e593]:
                - term [ref=f5e594]:
                  - generic [ref=f5e595]: Réserve de prudence
                  - generic [ref=f5e596]: "En attendant la confirmation du délai de SamirPay, une réserve est gardée sur le compte. Automatique : les encaissements des 3 derniers jours, soit 2 735 850 F CFA aujourd’hui."
                - definition [ref=f5e597]: − 2 735 850 F CFA
              - generic [ref=f5e598]:
                - term [ref=f5e599]:
                  - generic [ref=f5e600]: Retirable par Event Village
                - definition [ref=f5e601]: 43 752 900 F CFA
            - link "Changer la réserve de prudence" [ref=f5e603] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=f5e605]:
            - generic [ref=f5e606]:
              - heading "Paiements encaissés" [level=2] [ref=f5e607]
              - paragraph [ref=f5e611]: Paiements en ligne encaissés du 1er au 29 novembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=f5e612]:
              - generic [ref=f5e613]: Statut
              - combobox "Statut" [ref=f5e616] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - region "Paiements encaissés" [ref=f5e618]:
              - table [ref=f5e619]:
                - caption [ref=f5e620]: Paiements encaissés
                - rowgroup [ref=f5e621]:
                  - row [ref=f5e622]:
                    - columnheader "Encaissé le" [ref=f5e623]
                    - columnheader "Référence" [ref=f5e624]
                    - columnheader "Objet" [ref=f5e625]
                    - columnheader "Payé" [ref=f5e626]
                    - columnheader "Frais de service" [ref=f5e627]
                    - columnheader "Pour Event Village" [ref=f5e628]
                    - columnheader "Statut" [ref=f5e629]
                - rowgroup [ref=f5e630]:
                  - row [ref=f5e631]:
                    - cell [ref=f5e632]:
                      - time [ref=f5e633]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994601034-d36b4337" [ref=f5e634]
                    - cell "Commande" [ref=f5e635]
                    - cell "8 400 F CFA" [ref=f5e638]
                    - cell "400 F CFA" [ref=f5e639]
                    - cell "274 F CFA" [ref=f5e640]
                    - cell "Payé" [ref=f5e641]
                  - row [ref=f5e645]:
                    - cell [ref=f5e646]:
                      - time [ref=f5e647]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600954-2e12a8f8" [ref=f5e648]
                    - cell "Commande" [ref=f5e649]
                    - cell "11 550 F CFA" [ref=f5e652]
                    - cell "550 F CFA" [ref=f5e653]
                    - cell "376,75 F CFA" [ref=f5e654]
                    - cell "Payé" [ref=f5e655]
                  - row [ref=f5e659]:
                    - cell [ref=f5e660]:
                      - time [ref=f5e661]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600888-0e7bd3c7" [ref=f5e662]
                    - cell "Commande" [ref=f5e663]
                    - cell "5 250 F CFA" [ref=f5e666]
                    - cell "250 F CFA" [ref=f5e667]
                    - cell "171,25 F CFA" [ref=f5e668]
                    - cell "Payé" [ref=f5e669]
                  - row [ref=f5e673]:
                    - cell [ref=f5e674]:
                      - time [ref=f5e675]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600827-50c8cfcd" [ref=f5e676]
                    - cell "Commande" [ref=f5e677]
                    - cell "9 450 F CFA" [ref=f5e680]
                    - cell "450 F CFA" [ref=f5e681]
                    - cell "308,25 F CFA" [ref=f5e682]
                    - cell "Payé" [ref=f5e683]
                  - row [ref=f5e687]:
                    - cell [ref=f5e688]:
                      - time [ref=f5e689]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600792-30c251b0" [ref=f5e690]
                    - cell "Commande" [ref=f5e691]
                    - cell "4 725 F CFA" [ref=f5e694]
                    - cell "225 F CFA" [ref=f5e695]
                    - cell "154,12 F CFA" [ref=f5e696]
                    - cell "Payé" [ref=f5e697]
                  - row [ref=f5e701]:
                    - cell [ref=f5e702]:
                      - time [ref=f5e703]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600764-91ca1463" [ref=f5e704]
                    - cell "Commande" [ref=f5e705]
                    - cell "9 450 F CFA" [ref=f5e708]
                    - cell "450 F CFA" [ref=f5e709]
                    - cell "-141,75 F CFA" [ref=f5e710]
                    - cell "Payé" [ref=f5e711]
                  - row [ref=f5e715]:
                    - cell [ref=f5e716]:
                      - time [ref=f5e717]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600657-08006c4b" [ref=f5e718]
                    - cell "Commande" [ref=f5e719]
                    - cell "5 775 F CFA" [ref=f5e722]
                    - cell "275 F CFA" [ref=f5e723]
                    - cell "188,37 F CFA" [ref=f5e724]
                    - cell "Payé" [ref=f5e725]
                  - row [ref=f5e729]:
                    - cell [ref=f5e730]:
                      - time [ref=f5e731]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600603-39849019" [ref=f5e732]
                    - cell "Commande" [ref=f5e733]
                    - cell "9 450 F CFA" [ref=f5e736]
                    - cell "450 F CFA" [ref=f5e737]
                    - cell "308,25 F CFA" [ref=f5e738]
                    - cell "Payé" [ref=f5e739]
                  - row [ref=f5e743]:
                    - cell [ref=f5e744]:
                      - time [ref=f5e745]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600568-3350d449" [ref=f5e746]
                    - cell "Commande" [ref=f5e747]
                    - cell "7 875 F CFA" [ref=f5e750]
                    - cell "375 F CFA" [ref=f5e751]
                    - cell "-118,13 F CFA" [ref=f5e752]
                    - cell "Payé" [ref=f5e753]
                  - row [ref=f5e757]:
                    - cell [ref=f5e758]:
                      - time [ref=f5e759]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600525-a3af34f1" [ref=f5e760]
                    - cell "Commande" [ref=f5e761]
                    - cell "11 550 F CFA" [ref=f5e764]
                    - cell "550 F CFA" [ref=f5e765]
                    - cell "376,75 F CFA" [ref=f5e766]
                    - cell "Payé" [ref=f5e767]
                  - row [ref=f5e771]:
                    - cell [ref=f5e772]:
                      - time [ref=f5e773]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600363-6cd8fa1b" [ref=f5e774]
                    - cell "Commande" [ref=f5e775]
                    - cell "4 725 F CFA" [ref=f5e778]
                    - cell "225 F CFA" [ref=f5e779]
                    - cell "154,12 F CFA" [ref=f5e780]
                    - cell "Payé" [ref=f5e781]
                  - row [ref=f5e785]:
                    - cell [ref=f5e786]:
                      - time [ref=f5e787]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600271-31cddf05" [ref=f5e788]
                    - cell "Commande" [ref=f5e789]
                    - cell "10 500 F CFA" [ref=f5e792]
                    - cell "500 F CFA" [ref=f5e793]
                    - cell "342,5 F CFA" [ref=f5e794]
                    - cell "Payé" [ref=f5e795]
                  - row [ref=f5e799]:
                    - cell [ref=f5e800]:
                      - time [ref=f5e801]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600214-2614bd05" [ref=f5e802]
                    - cell "Commande" [ref=f5e803]
                    - cell "2 100 F CFA" [ref=f5e806]
                    - cell "100 F CFA" [ref=f5e807]
                    - cell "68,5 F CFA" [ref=f5e808]
                    - cell "Payé" [ref=f5e809]
                  - row [ref=f5e813]:
                    - cell [ref=f5e814]:
                      - time [ref=f5e815]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600091-ec496454" [ref=f5e816]
                    - cell "Commande" [ref=f5e817]
                    - cell "8 400 F CFA" [ref=f5e820]
                    - cell "400 F CFA" [ref=f5e821]
                    - cell "274 F CFA" [ref=f5e822]
                    - cell "Payé" [ref=f5e823]
                  - row [ref=f5e827]:
                    - cell [ref=f5e828]:
                      - time [ref=f5e829]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994600016-1c50b6e9" [ref=f5e830]
                    - cell "Commande" [ref=f5e831]
                    - cell "11 550 F CFA" [ref=f5e834]
                    - cell "550 F CFA" [ref=f5e835]
                    - cell "376,75 F CFA" [ref=f5e836]
                    - cell "Payé" [ref=f5e837]
                  - row [ref=f5e841]:
                    - cell [ref=f5e842]:
                      - time [ref=f5e843]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994599965-09e4adc8" [ref=f5e844]
                    - cell "Commande" [ref=f5e845]
                    - cell "4 725 F CFA" [ref=f5e848]
                    - cell "225 F CFA" [ref=f5e849]
                    - cell "154,12 F CFA" [ref=f5e850]
                    - cell "Payé" [ref=f5e851]
                  - row [ref=f5e855]:
                    - cell [ref=f5e856]:
                      - time [ref=f5e857]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994599898-b708218a" [ref=f5e858]
                    - cell "Commande" [ref=f5e859]
                    - cell "4 725 F CFA" [ref=f5e862]
                    - cell "225 F CFA" [ref=f5e863]
                    - cell "154,12 F CFA" [ref=f5e864]
                    - cell "Payé" [ref=f5e865]
                  - row [ref=f5e869]:
                    - cell [ref=f5e870]:
                      - time [ref=f5e871]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994599857-9e470791" [ref=f5e872]
                    - cell "Commande" [ref=f5e873]
                    - cell "9 450 F CFA" [ref=f5e876]
                    - cell "450 F CFA" [ref=f5e877]
                    - cell "-141,75 F CFA" [ref=f5e878]
                    - cell "Payé" [ref=f5e879]
                  - row [ref=f5e883]:
                    - cell [ref=f5e884]:
                      - time [ref=f5e885]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994599777-de0f6127" [ref=f5e886]
                    - cell "Commande" [ref=f5e887]
                    - cell "11 025 F CFA" [ref=f5e890]
                    - cell "525 F CFA" [ref=f5e891]
                    - cell "359,62 F CFA" [ref=f5e892]
                    - cell "Payé" [ref=f5e893]
                  - row [ref=f5e897]:
                    - cell [ref=f5e898]:
                      - time [ref=f5e899]: dim. 29 nov. 2026 à 23:23
                    - cell "TX-EV-1795994599703-85441092" [ref=f5e900]
                    - cell "Commande" [ref=f5e901]
                    - cell "9 450 F CFA" [ref=f5e904]
                    - cell "450 F CFA" [ref=f5e905]
                    - cell "308,25 F CFA" [ref=f5e906]
                    - cell "Payé" [ref=f5e907]
            - navigation "Pages des paiements" [ref=f5e911]:
              - button "Précédent" [disabled] [ref=f5e912]
              - paragraph [ref=f5e917]:
                - text: Page 1 sur 10
                - generic [ref=f5e918]: · 181 résultats
              - button "Suivant" [ref=f5e919] [cursor=pointer]
  - alert [ref=f5e924]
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
      |                                                                                        ^ Error: contrôles responsive de adm-finance (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```