# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-finance — Finances
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-finance (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f2e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Finances
          - generic [ref=f2e85]:
            - link "Finance" [ref=f2e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f2e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f2e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f2e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f2e104]:
          - paragraph [ref=f2e105]: Engagement
          - generic [ref=f2e106]:
            - link "Parrainage" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f2e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e129]:
          - paragraph [ref=f2e130]: Système
          - generic [ref=f2e131]:
            - link "Réglages" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f2e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f2e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f2e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e173]: ES
          - generic [ref=f2e174]:
            - generic [ref=f2e175]: Elhadji SuperAdmin
            - generic [ref=f2e176]: Super-administrateur
        - generic [ref=f2e177]:
          - button "Se déconnecter" [ref=f2e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e183] [cursor=pointer]':
            - generic [ref=f2e184]: "Mode d'affichage :"
            - generic [ref=f2e185]: passer en mode clair
    - generic [ref=f2e191]:
      - banner [ref=f2e192]:
        - generic [ref=f2e193]:
          - link "Rechercher un événement…" [ref=f2e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e200]:
            - button "Notifications, 65 non lues" [ref=f2e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f2e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e209]: ES
      - main [ref=f2e211]:
        - generic [ref=f2e213]:
          - generic [ref=f2e215]:
            - generic [ref=f2e216]:
              - heading "Finance" [level=1] [ref=f2e217]
              - paragraph [ref=f2e218]: Ce que gagne Event Village, ce qui est dû aux partenaires et ce qui peut sortir du compte SamirPay.
            - link "Réglages de la plateforme" [ref=f2e220] [cursor=pointer]:
              - /url: /admin/finance-settings
          - group [ref=f2e226]:
            - heading "Période" [level=2] [ref=f2e230]
            - generic [ref=f2e232]:
              - generic [ref=f2e233]: Afficher
              - combobox "Afficher" [ref=f2e236] [cursor=pointer]:
                - option "Aujourd’hui"
                - option "7 derniers jours"
                - option "30 derniers jours"
                - option "Ce mois-ci" [selected]
                - option "Mois dernier"
                - option "Dates choisies…"
            - paragraph [ref=f2e237]: "Période affichée : du 1er au 16 décembre 2026. Elle change « Gagné par Event Village » et la liste des paiements ; les autres chiffres sont à l’instant."
          - generic [ref=f2e238]:
            - region [ref=f2e239]:
              - heading "Gagné par Event Village" [level=2] [ref=f2e241]
              - paragraph [ref=f2e246]: 88 565,64 F CFA
              - paragraph [ref=f2e247]: "Ce qui reste à Event Village une fois payés SamirPay et les parrains : frais de service et frais de retrait, remboursements déduits."
              - paragraph [ref=f2e248]: Paiements encaissés, retraits versés et versements confirmés du 1er au 16 décembre 2026.
              - link "Voir le détail" [ref=f2e249] [cursor=pointer]:
                - /url: "#detail-gagne"
            - region [ref=f2e250]:
              - heading "Dû aux partenaires" [level=2] [ref=f2e252]
              - paragraph [ref=f2e257]: 2 820 500 F CFA
              - paragraph [ref=f2e258]: "L’argent des ventes qui appartient aux partenaires : il est sur le compte SamirPay, mais il n’est pas à Event Village."
              - paragraph [ref=f2e259]: "Dont 0 F CFA retirables aujourd’hui. Dû aux parrains : 0 F CFA. À l’instant."
              - link "Voir le détail" [ref=f2e260] [cursor=pointer]:
                - /url: "#du-aux-partenaires"
            - region [ref=f2e261]:
              - heading "Retirable par Event Village" [level=2] [ref=f2e263]
              - paragraph [ref=f2e267]: 44 927 700 F CFA
              - paragraph [ref=f2e268]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé.
              - paragraph [ref=f2e269]:
                - text: Solde SamirPay lu à
                - time [ref=f2e270]: 15:07
                - text: ", moins tout ce qui est dû et la réserve de prudence."
              - link "Voir le calcul" [ref=f2e271] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=f2e272]:
              - heading "Créances" [level=2] [ref=f2e274]
              - paragraph [ref=f2e280]: 0 F CFA
              - paragraph [ref=f2e281]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=f2e282]: Aucune créance à l’instant.
              - link "Voir les créances" [ref=f2e283] [cursor=pointer]:
                - /url: "#creances"
          - region [ref=f2e285]:
            - generic [ref=f2e286]:
              - heading "Versements à reprendre" [level=2] [ref=f2e287]
              - paragraph [ref=f2e288]: Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent.
            - region "Versements à reprendre" [ref=f2e290]:
              - table [ref=f2e291]:
                - caption [ref=f2e292]: Versements à reprendre
                - rowgroup [ref=f2e293]:
                  - row [ref=f2e294]:
                    - columnheader "Montant" [ref=f2e295]
                    - columnheader "Versement" [ref=f2e296]
                    - columnheader "Bénéficiaire" [ref=f2e297]
                    - columnheader "État" [ref=f2e298]
                    - columnheader "Depuis le" [ref=f2e299]
                    - columnheader "Reprise" [ref=f2e300]
                - rowgroup [ref=f2e301]:
                  - row [ref=f2e302]:
                    - cell "9 450 F CFA" [ref=f2e303]
                    - cell [ref=f2e304]:
                      - generic [ref=f2e305]:
                        - paragraph [ref=f2e306]: Remboursement d’une annulation
                        - paragraph [ref=f2e307]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f2e308]
                    - cell "Issue incertaine" [ref=f2e309]
                    - cell [ref=f2e313]:
                      - time [ref=f2e314]: mer. 16 déc. 2026 à 14:44
                    - cell [ref=f2e315]:
                      - generic [ref=f2e316]:
                        - paragraph [ref=f2e317]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f2e318]:
                          - button "Marquer versé le versement de 9 450 F CFA" [ref=f2e319] [cursor=pointer]:
                            - generic [ref=f2e324]: Marquer versé
                          - button "Constater non versé le versement de 9 450 F CFA" [ref=f2e325] [cursor=pointer]:
                            - generic [ref=f2e330]: Constater non versé
                  - row [ref=f2e331]:
                    - cell "18 900 F CFA" [ref=f2e332]
                    - cell [ref=f2e333]:
                      - generic [ref=f2e334]:
                        - paragraph [ref=f2e335]: Remboursement d’une annulation
                        - paragraph [ref=f2e336]: Croisière musicale vers Gorée
                    - cell "Fatoumata C. · 70*****13" [ref=f2e337]
                    - cell "Issue incertaine" [ref=f2e338]
                    - cell [ref=f2e342]:
                      - time [ref=f2e343]: mer. 16 déc. 2026 à 14:44
                    - cell [ref=f2e344]:
                      - generic [ref=f2e345]:
                        - paragraph [ref=f2e346]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f2e347]:
                          - button "Marquer versé le versement de 18 900 F CFA" [ref=f2e348] [cursor=pointer]:
                            - generic [ref=f2e353]: Marquer versé
                          - button "Constater non versé le versement de 18 900 F CFA" [ref=f2e354] [cursor=pointer]:
                            - generic [ref=f2e359]: Constater non versé
          - region [ref=f2e360]:
            - generic [ref=f2e361]:
              - heading "Remboursements à verser" [level=2] [ref=f2e362]
              - paragraph [ref=f2e363]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=f2e364]: 10 remboursements pour 114 450 F CFA.
            - region "Remboursements à verser" [ref=f2e366]:
              - table [ref=f2e367]:
                - caption [ref=f2e368]: Remboursements à verser
                - rowgroup [ref=f2e369]:
                  - row [ref=f2e370]:
                    - columnheader "Demandé le" [ref=f2e371]
                    - columnheader "Remboursement" [ref=f2e372]
                    - columnheader "Client" [ref=f2e373]
                    - columnheader "Montant" [ref=f2e374]
                    - columnheader "Où il en est" [ref=f2e375]
                - rowgroup [ref=f2e376]:
                  - row [ref=f2e377]:
                    - cell [ref=f2e378]:
                      - time [ref=f2e379]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f2e380]:
                      - generic [ref=f2e381]:
                        - generic [ref=f2e382]: Remboursement d’une annulation
                        - generic [ref=f2e383]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f2e384]
                    - cell "31 500 F CFA" [ref=f2e385]
                    - cell "Envoyé, en attente de confirmation" [ref=f2e386]
                  - row [ref=f2e389]:
                    - cell [ref=f2e390]:
                      - time [ref=f2e391]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f2e392]:
                      - generic [ref=f2e393]:
                        - generic [ref=f2e394]: Remboursement d’une annulation
                        - generic [ref=f2e395]: Croisière musicale vers Gorée
                    - cell "Astou S. · 70*****15" [ref=f2e396]
                    - cell "9 450 F CFA" [ref=f2e397]
                    - cell "Envoyé, en attente de confirmation" [ref=f2e398]
                  - row [ref=f2e401]:
                    - cell [ref=f2e402]:
                      - time [ref=f2e403]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f2e404]:
                      - generic [ref=f2e405]:
                        - generic [ref=f2e406]: Remboursement d’une annulation
                        - generic [ref=f2e407]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f2e408]
                    - cell "9 450 F CFA" [ref=f2e409]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f2e410]':
                      - generic [ref=f2e411]:
                        - generic [ref=f2e412]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f2e413] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f2e414]:
                    - cell [ref=f2e415]:
                      - time [ref=f2e416]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f2e417]:
                      - generic [ref=f2e418]:
                        - generic [ref=f2e419]: Remboursement d’une annulation
                        - generic [ref=f2e420]: Croisière musicale vers Gorée
                    - cell "Fatoumata C. · 70*****13" [ref=f2e421]
                    - cell "18 900 F CFA" [ref=f2e422]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f2e423]':
                      - generic [ref=f2e424]:
                        - generic [ref=f2e425]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f2e426] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f2e427]:
                    - cell [ref=f2e428]:
                      - time [ref=f2e429]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e430]
                    - cell "Awa S. · 77*****98" [ref=f2e433]
                    - cell "4 725 F CFA" [ref=f2e434]
                    - cell "En attente d’envoi" [ref=f2e435]
                  - row [ref=f2e438]:
                    - cell [ref=f2e439]:
                      - time [ref=f2e440]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e441]
                    - cell "Awa S. · 77*****41" [ref=f2e444]
                    - cell "2 100 F CFA" [ref=f2e445]
                    - cell "En attente d’envoi" [ref=f2e446]
                  - row [ref=f2e449]:
                    - cell [ref=f2e450]:
                      - time [ref=f2e451]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e452]
                    - cell "Awa S. · 77*****41" [ref=f2e455]
                    - cell "11 550 F CFA" [ref=f2e456]
                    - cell "En attente d’envoi" [ref=f2e457]
                  - row [ref=f2e460]:
                    - cell [ref=f2e461]:
                      - time [ref=f2e462]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e463]
                    - cell "Awa S. · 77*****37" [ref=f2e466]
                    - cell "9 450 F CFA" [ref=f2e467]
                    - cell "En attente d’envoi" [ref=f2e468]
                  - row [ref=f2e471]:
                    - cell [ref=f2e472]:
                      - time [ref=f2e473]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e474]
                    - cell "Awa S. · 77*****37" [ref=f2e477]
                    - cell "7 875 F CFA" [ref=f2e478]
                    - cell "En attente d’envoi" [ref=f2e479]
                  - row [ref=f2e482]:
                    - cell [ref=f2e483]:
                      - time [ref=f2e484]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f2e485]
                    - cell "Awa S. · 77*****37" [ref=f2e488]
                    - cell "9 450 F CFA" [ref=f2e489]
                    - cell "En attente d’envoi" [ref=f2e490]
          - region [ref=f2e493]:
            - generic [ref=f2e494]:
              - heading "Créances" [level=2] [ref=f2e495]
              - paragraph [ref=f2e496]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
            - generic [ref=f2e497]:
              - heading "Aucune créance" [level=3] [ref=f2e502]
              - paragraph [ref=f2e503]: Personne ne doit d’argent à Event Village.
          - region [ref=f2e504]:
            - generic [ref=f2e505]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=f2e506]
              - paragraph [ref=f2e507]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 16 décembre 2026."
            - generic [ref=f2e508]:
              - generic [ref=f2e509]:
                - term [ref=f2e510]:
                  - generic [ref=f2e511]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=f2e512]: "173 paiements encaissés du 1er au 16 décembre 2026 : 149 950 F CFA de frais de service, 47 234,36 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=f2e513]: + 102 715,64 F CFA
              - generic [ref=f2e514]:
                - term [ref=f2e515]:
                  - generic [ref=f2e516]: Part rendue avec les remboursements
                  - generic [ref=f2e517]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=f2e518]: − 14 150 F CFA
              - generic [ref=f2e519]:
                - term [ref=f2e520]:
                  - generic [ref=f2e521]: Frais de retrait
                  - generic [ref=f2e522]: 0 retrait versé du 1er au 16 décembre 2026.
                - definition [ref=f2e523]: + 0 F CFA
              - generic [ref=f2e524]:
                - term [ref=f2e525]:
                  - generic [ref=f2e526]: Frais SamirPay des versements
                  - generic [ref=f2e527]: Frais réels de 0 versement confirmé du 1er au 16 décembre 2026 (remboursements et retraits).
                - definition [ref=f2e528]: − 0 F CFA
              - generic [ref=f2e529]:
                - term [ref=f2e530]:
                  - generic [ref=f2e531]: Commissions de parrainage
                  - generic [ref=f2e532]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=f2e533]: − 0 F CFA
              - generic [ref=f2e534]:
                - term [ref=f2e535]:
                  - generic [ref=f2e536]: Gagné par Event Village
                - definition [ref=f2e537]: 88 565,64 F CFA
          - region [ref=f2e538]:
            - generic [ref=f2e539]:
              - heading "Dû aux partenaires" [level=2] [ref=f2e540]
              - paragraph [ref=f2e541]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=f2e542]:
              - generic [ref=f2e543]:
                - term [ref=f2e544]:
                  - generic [ref=f2e545]: Disponible pour les partenaires
                  - generic [ref=f2e546]: Dont 0 F CFA retirables tout de suite et 0 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=f2e547]: 0 F CFA
              - generic [ref=f2e548]:
                - term [ref=f2e549]:
                  - generic [ref=f2e550]: En attente de la fin des événements
                - definition [ref=f2e551]: 2 820 500 F CFA
              - generic [ref=f2e552]:
                - term [ref=f2e553]:
                  - generic [ref=f2e554]: Retraits en cours d’envoi
                  - generic [ref=f2e555]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=f2e556]: 0 F CFA
              - generic [ref=f2e557]:
                - term [ref=f2e558]:
                  - generic [ref=f2e559]: Dû aux partenaires
                - definition [ref=f2e560]: 2 820 500 F CFA
            - region "Dû aux partenaires, compte par compte" [ref=f2e562]:
              - table [ref=f2e563]:
                - caption [ref=f2e564]: Dû aux partenaires, compte par compte
                - rowgroup [ref=f2e565]:
                  - row [ref=f2e566]:
                    - columnheader "Partenaire" [ref=f2e567]
                    - columnheader "Dû" [ref=f2e568]
                    - columnheader "Retirable aujourd’hui" [ref=f2e569]
                    - columnheader "En attente" [ref=f2e570]
                    - columnheader "Gelé" [ref=f2e571]
                    - columnheader "Retrait en cours" [ref=f2e572]
                - rowgroup [ref=f2e573]:
                  - row [ref=f2e574]:
                    - cell "Baobab Scène Productions" [ref=f2e575]
                    - cell "1 329 500 F CFA" [ref=f2e576]
                    - cell "0 F CFA" [ref=f2e577]
                    - cell "1 329 500 F CFA" [ref=f2e578]
                    - cell "0 F CFA" [ref=f2e579]
                    - cell "0 F CFA" [ref=f2e580]
                  - row [ref=f2e581]:
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f2e582]
                    - cell "1 106 000 F CFA" [ref=f2e583]
                    - cell "0 F CFA" [ref=f2e584]
                    - cell "1 106 000 F CFA" [ref=f2e585]
                    - cell "0 F CFA" [ref=f2e586]
                    - cell "0 F CFA" [ref=f2e587]
                  - row [ref=f2e588]:
                    - cell "Atelier Petite-Côte" [ref=f2e589]
                    - cell "385 000 F CFA" [ref=f2e590]
                    - cell "0 F CFA" [ref=f2e591]
                    - cell "385 000 F CFA" [ref=f2e592]
                    - cell "0 F CFA" [ref=f2e593]
                    - cell "0 F CFA" [ref=f2e594]
            - generic [ref=f2e595]:
              - heading "Dû aux parrains" [level=3] [ref=f2e596]
              - paragraph [ref=f2e597]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 0 F CFA."
              - generic [ref=f2e598]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=f2e605]
                - paragraph [ref=f2e606]: Aucun solde à verser pour le moment.
          - region [ref=f2e607]:
            - generic [ref=f2e608]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=f2e609]
              - paragraph [ref=f2e610]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - generic [ref=f2e611]:
              - generic [ref=f2e612]:
                - term [ref=f2e613]:
                  - generic [ref=f2e614]: Solde du compte SamirPay
                  - generic [ref=f2e615]:
                    - text: Lu à
                    - time [ref=f2e616]: 15:07
                    - text: (heure de Dakar), relu au plus toutes les 5 minutes.
                - definition [ref=f2e617]: 50 000 000 F CFA
              - generic [ref=f2e618]:
                - term [ref=f2e619]:
                  - generic [ref=f2e620]: Dû aux partenaires
                - definition [ref=f2e621]: − 2 820 500 F CFA
              - generic [ref=f2e622]:
                - term [ref=f2e623]:
                  - generic [ref=f2e624]: Dû aux parrains
                - definition [ref=f2e625]: − 0 F CFA
              - generic [ref=f2e626]:
                - term [ref=f2e627]:
                  - generic [ref=f2e628]: Remboursements à verser
                - definition [ref=f2e629]: − 114 450 F CFA
              - generic [ref=f2e630]:
                - term [ref=f2e631]:
                  - generic [ref=f2e632]: Réserve de prudence
                  - generic [ref=f2e633]: "En attendant la confirmation du délai de SamirPay, une réserve est gardée sur le compte. Automatique : les encaissements des 3 derniers jours, soit 2 137 350 F CFA aujourd’hui."
                - definition [ref=f2e634]: − 2 137 350 F CFA
              - generic [ref=f2e635]:
                - term [ref=f2e636]:
                  - generic [ref=f2e637]: Retirable par Event Village
                - definition [ref=f2e638]: 44 927 700 F CFA
            - link "Changer la réserve de prudence" [ref=f2e640] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=f2e642]:
            - generic [ref=f2e643]:
              - heading "Paiements encaissés" [level=2] [ref=f2e644]
              - paragraph [ref=f2e648]: Paiements en ligne encaissés du 1er au 16 décembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=f2e649]:
              - generic [ref=f2e650]: Statut
              - combobox "Statut" [ref=f2e653] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - region "Paiements encaissés" [ref=f2e655]:
              - table [ref=f2e656]:
                - caption [ref=f2e657]: Paiements encaissés
                - rowgroup [ref=f2e658]:
                  - row [ref=f2e659]:
                    - columnheader "Encaissé le" [ref=f2e660]
                    - columnheader "Référence" [ref=f2e661]
                    - columnheader "Objet" [ref=f2e662]
                    - columnheader "Payé" [ref=f2e663]
                    - columnheader "Frais de service" [ref=f2e664]
                    - columnheader "Pour Event Village" [ref=f2e665]
                    - columnheader "Statut" [ref=f2e666]
                - rowgroup [ref=f2e667]:
                  - row [ref=f2e668]:
                    - cell [ref=f2e669]:
                      - time [ref=f2e670]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432732063-b5c5c1f5" [ref=f2e671]
                    - cell "Commande" [ref=f2e672]
                    - cell "8 400 F CFA" [ref=f2e675]
                    - cell "400 F CFA" [ref=f2e676]
                    - cell "274 F CFA" [ref=f2e677]
                    - cell "Payé" [ref=f2e678]
                  - row [ref=f2e682]:
                    - cell [ref=f2e683]:
                      - time [ref=f2e684]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731992-a446e85c" [ref=f2e685]
                    - cell "Commande" [ref=f2e686]
                    - cell "11 550 F CFA" [ref=f2e689]
                    - cell "550 F CFA" [ref=f2e690]
                    - cell "376,75 F CFA" [ref=f2e691]
                    - cell "Payé" [ref=f2e692]
                  - row [ref=f2e696]:
                    - cell [ref=f2e697]:
                      - time [ref=f2e698]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731914-d311ea0d" [ref=f2e699]
                    - cell "Commande" [ref=f2e700]
                    - cell "5 250 F CFA" [ref=f2e703]
                    - cell "250 F CFA" [ref=f2e704]
                    - cell "171,25 F CFA" [ref=f2e705]
                    - cell "Payé" [ref=f2e706]
                  - row [ref=f2e710]:
                    - cell [ref=f2e711]:
                      - time [ref=f2e712]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731829-b4c330e2" [ref=f2e713]
                    - cell "Commande" [ref=f2e714]
                    - cell "9 450 F CFA" [ref=f2e717]
                    - cell "450 F CFA" [ref=f2e718]
                    - cell "308,25 F CFA" [ref=f2e719]
                    - cell "Payé" [ref=f2e720]
                  - row [ref=f2e724]:
                    - cell [ref=f2e725]:
                      - time [ref=f2e726]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731783-90c3aa86" [ref=f2e727]
                    - cell "Commande" [ref=f2e728]
                    - cell "4 725 F CFA" [ref=f2e731]
                    - cell "225 F CFA" [ref=f2e732]
                    - cell "154,12 F CFA" [ref=f2e733]
                    - cell "Payé" [ref=f2e734]
                  - row [ref=f2e738]:
                    - cell [ref=f2e739]:
                      - time [ref=f2e740]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731741-f873a7c1" [ref=f2e741]
                    - cell "Commande" [ref=f2e742]
                    - cell "9 450 F CFA" [ref=f2e745]
                    - cell "450 F CFA" [ref=f2e746]
                    - cell "-141,75 F CFA" [ref=f2e747]
                    - cell "Payé" [ref=f2e748]
                  - row [ref=f2e752]:
                    - cell [ref=f2e753]:
                      - time [ref=f2e754]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731515-e3b436c2" [ref=f2e755]
                    - cell "Commande" [ref=f2e756]
                    - cell "5 775 F CFA" [ref=f2e759]
                    - cell "275 F CFA" [ref=f2e760]
                    - cell "188,37 F CFA" [ref=f2e761]
                    - cell "Payé" [ref=f2e762]
                  - row [ref=f2e766]:
                    - cell [ref=f2e767]:
                      - time [ref=f2e768]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731363-b9e9ad42" [ref=f2e769]
                    - cell "Commande" [ref=f2e770]
                    - cell "9 450 F CFA" [ref=f2e773]
                    - cell "450 F CFA" [ref=f2e774]
                    - cell "308,25 F CFA" [ref=f2e775]
                    - cell "Payé" [ref=f2e776]
                  - row [ref=f2e780]:
                    - cell [ref=f2e781]:
                      - time [ref=f2e782]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731311-7076187c" [ref=f2e783]
                    - cell "Commande" [ref=f2e784]
                    - cell "7 875 F CFA" [ref=f2e787]
                    - cell "375 F CFA" [ref=f2e788]
                    - cell "-118,13 F CFA" [ref=f2e789]
                    - cell "Payé" [ref=f2e790]
                  - row [ref=f2e794]:
                    - cell [ref=f2e795]:
                      - time [ref=f2e796]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731255-100d7f3a" [ref=f2e797]
                    - cell "Commande" [ref=f2e798]
                    - cell "11 550 F CFA" [ref=f2e801]
                    - cell "550 F CFA" [ref=f2e802]
                    - cell "376,75 F CFA" [ref=f2e803]
                    - cell "Payé" [ref=f2e804]
                  - row [ref=f2e808]:
                    - cell [ref=f2e809]:
                      - time [ref=f2e810]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731118-ad3f9b86" [ref=f2e811]
                    - cell "Commande" [ref=f2e812]
                    - cell "4 725 F CFA" [ref=f2e815]
                    - cell "225 F CFA" [ref=f2e816]
                    - cell "154,12 F CFA" [ref=f2e817]
                    - cell "Payé" [ref=f2e818]
                  - row [ref=f2e822]:
                    - cell [ref=f2e823]:
                      - time [ref=f2e824]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731062-4c1b8a90" [ref=f2e825]
                    - cell "Commande" [ref=f2e826]
                    - cell "10 500 F CFA" [ref=f2e829]
                    - cell "500 F CFA" [ref=f2e830]
                    - cell "342,5 F CFA" [ref=f2e831]
                    - cell "Payé" [ref=f2e832]
                  - row [ref=f2e836]:
                    - cell [ref=f2e837]:
                      - time [ref=f2e838]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731014-25dc3c90" [ref=f2e839]
                    - cell "Commande" [ref=f2e840]
                    - cell "2 100 F CFA" [ref=f2e843]
                    - cell "100 F CFA" [ref=f2e844]
                    - cell "68,5 F CFA" [ref=f2e845]
                    - cell "Payé" [ref=f2e846]
                  - row [ref=f2e850]:
                    - cell [ref=f2e851]:
                      - time [ref=f2e852]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730886-3af23e01" [ref=f2e853]
                    - cell "Commande" [ref=f2e854]
                    - cell "8 400 F CFA" [ref=f2e857]
                    - cell "400 F CFA" [ref=f2e858]
                    - cell "274 F CFA" [ref=f2e859]
                    - cell "Payé" [ref=f2e860]
                  - row [ref=f2e864]:
                    - cell [ref=f2e865]:
                      - time [ref=f2e866]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730687-fa122d13" [ref=f2e867]
                    - cell "Commande" [ref=f2e868]
                    - cell "11 550 F CFA" [ref=f2e871]
                    - cell "550 F CFA" [ref=f2e872]
                    - cell "376,75 F CFA" [ref=f2e873]
                    - cell "Payé" [ref=f2e874]
                  - row [ref=f2e878]:
                    - cell [ref=f2e879]:
                      - time [ref=f2e880]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730535-7f13e25f" [ref=f2e881]
                    - cell "Commande" [ref=f2e882]
                    - cell "4 725 F CFA" [ref=f2e885]
                    - cell "225 F CFA" [ref=f2e886]
                    - cell "154,12 F CFA" [ref=f2e887]
                    - cell "Payé" [ref=f2e888]
                  - row [ref=f2e892]:
                    - cell [ref=f2e893]:
                      - time [ref=f2e894]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730340-56cdb398" [ref=f2e895]
                    - cell "Commande" [ref=f2e896]
                    - cell "4 725 F CFA" [ref=f2e899]
                    - cell "225 F CFA" [ref=f2e900]
                    - cell "154,12 F CFA" [ref=f2e901]
                    - cell "Payé" [ref=f2e902]
                  - row [ref=f2e906]:
                    - cell [ref=f2e907]:
                      - time [ref=f2e908]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730244-6746146f" [ref=f2e909]
                    - cell "Commande" [ref=f2e910]
                    - cell "9 450 F CFA" [ref=f2e913]
                    - cell "450 F CFA" [ref=f2e914]
                    - cell "-141,75 F CFA" [ref=f2e915]
                    - cell "Payé" [ref=f2e916]
                  - row [ref=f2e920]:
                    - cell [ref=f2e921]:
                      - time [ref=f2e922]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730021-7c363dbd" [ref=f2e923]
                    - cell "Commande" [ref=f2e924]
                    - cell "11 025 F CFA" [ref=f2e927]
                    - cell "525 F CFA" [ref=f2e928]
                    - cell "359,62 F CFA" [ref=f2e929]
                    - cell "Payé" [ref=f2e930]
                  - row [ref=f2e934]:
                    - cell [ref=f2e935]:
                      - time [ref=f2e936]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432729817-c2280fa5" [ref=f2e937]
                    - cell "Commande" [ref=f2e938]
                    - cell "9 450 F CFA" [ref=f2e941]
                    - cell "450 F CFA" [ref=f2e942]
                    - cell "308,25 F CFA" [ref=f2e943]
                    - cell "Payé" [ref=f2e944]
            - navigation "Pages des paiements" [ref=f2e948]:
              - button "Précédent" [disabled] [ref=f2e949]
              - paragraph [ref=f2e954]:
                - text: Page 1 sur 9
                - generic [ref=f2e955]: · 173 résultats
              - button "Suivant" [ref=f2e956] [cursor=pointer]
  - alert [ref=f2e961]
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
      |                                                                                        ^ Error: contrôles responsive de adm-finance (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```