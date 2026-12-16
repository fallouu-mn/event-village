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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - link "Partenaires" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f5e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f5e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f5e83]:
          - paragraph [ref=f5e84]: Finances
          - generic [ref=f5e85]:
            - link "Finance" [ref=f5e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f5e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f5e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f5e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f5e104]:
          - paragraph [ref=f5e105]: Engagement
          - generic [ref=f5e106]:
            - link "Parrainage" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f5e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e129]:
          - paragraph [ref=f5e130]: Système
          - generic [ref=f5e131]:
            - link "Réglages" [ref=f5e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f5e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e173]: ES
          - generic [ref=f5e174]:
            - generic [ref=f5e175]: Elhadji SuperAdmin
            - generic [ref=f5e176]: Super-administrateur
        - generic [ref=f5e177]:
          - button "Se déconnecter" [ref=f5e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e183] [cursor=pointer]':
            - generic [ref=f5e184]: "Mode d'affichage :"
            - generic [ref=f5e185]: passer en mode sombre
    - generic [ref=f5e191]:
      - banner [ref=f5e192]:
        - generic [ref=f5e193]:
          - link "Rechercher un événement…" [ref=f5e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e200]:
            - button "Notifications, 65 non lues" [ref=f5e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f5e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e209]: ES
      - main [ref=f5e211]:
        - generic [ref=f5e213]:
          - generic [ref=f5e215]:
            - generic [ref=f5e216]:
              - heading "Finance" [level=1] [ref=f5e217]
              - paragraph [ref=f5e218]: Ce que gagne Event Village, ce qui est dû aux partenaires et ce qui peut sortir du compte SamirPay.
            - link "Réglages de la plateforme" [ref=f5e220] [cursor=pointer]:
              - /url: /admin/finance-settings
          - group [ref=f5e226]:
            - heading "Période" [level=2] [ref=f5e230]
            - generic [ref=f5e232]:
              - generic [ref=f5e233]: Afficher
              - combobox "Afficher" [ref=f5e236] [cursor=pointer]:
                - option "Aujourd’hui"
                - option "7 derniers jours"
                - option "30 derniers jours"
                - option "Ce mois-ci" [selected]
                - option "Mois dernier"
                - option "Dates choisies…"
            - paragraph [ref=f5e237]: "Période affichée : du 1er au 16 décembre 2026. Elle change « Gagné par Event Village » et la liste des paiements ; les autres chiffres sont à l’instant."
          - generic [ref=f5e238]:
            - region [ref=f5e239]:
              - heading "Gagné par Event Village" [level=2] [ref=f5e241]
              - paragraph [ref=f5e246]: 88 565,64 F CFA
              - paragraph [ref=f5e247]: "Ce qui reste à Event Village une fois payés SamirPay et les parrains : frais de service et frais de retrait, remboursements déduits."
              - paragraph [ref=f5e248]: Paiements encaissés, retraits versés et versements confirmés du 1er au 16 décembre 2026.
              - link "Voir le détail" [ref=f5e249] [cursor=pointer]:
                - /url: "#detail-gagne"
            - region [ref=f5e250]:
              - heading "Dû aux partenaires" [level=2] [ref=f5e252]
              - paragraph [ref=f5e257]: 2 820 500 F CFA
              - paragraph [ref=f5e258]: "L’argent des ventes qui appartient aux partenaires : il est sur le compte SamirPay, mais il n’est pas à Event Village."
              - paragraph [ref=f5e259]: "Dont 0 F CFA retirables aujourd’hui. Dû aux parrains : 0 F CFA. À l’instant."
              - link "Voir le détail" [ref=f5e260] [cursor=pointer]:
                - /url: "#du-aux-partenaires"
            - region [ref=f5e261]:
              - heading "Retirable par Event Village" [level=2] [ref=f5e263]
              - paragraph [ref=f5e267]: 44 927 700 F CFA
              - paragraph [ref=f5e268]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé.
              - paragraph [ref=f5e269]:
                - text: Solde SamirPay lu à
                - time [ref=f5e270]: 14:59
                - text: ", moins tout ce qui est dû et la réserve de prudence."
              - link "Voir le calcul" [ref=f5e271] [cursor=pointer]:
                - /url: "#calcul-retirable"
            - region [ref=f5e272]:
              - heading "Créances" [level=2] [ref=f5e274]
              - paragraph [ref=f5e280]: 0 F CFA
              - paragraph [ref=f5e281]: Ce que des partenaires ou des parrains doivent encore à Event Village, repris sur leurs prochains gains. Ce n’est déduit d’aucun autre chiffre.
              - paragraph [ref=f5e282]: Aucune créance à l’instant.
              - link "Voir les créances" [ref=f5e283] [cursor=pointer]:
                - /url: "#creances"
          - region [ref=f5e285]:
            - generic [ref=f5e286]:
              - heading "Versements à reprendre" [level=2] [ref=f5e287]
              - paragraph [ref=f5e288]: Remboursements et retraits refusés, bloqués, à l’issue incertaine ou en attente depuis plus de 30 minutes, du plus ancien au plus récent.
            - region "Versements à reprendre" [ref=f5e290]:
              - table [ref=f5e291]:
                - caption [ref=f5e292]: Versements à reprendre
                - rowgroup [ref=f5e293]:
                  - row [ref=f5e294]:
                    - columnheader "Montant" [ref=f5e295]
                    - columnheader "Versement" [ref=f5e296]
                    - columnheader "Bénéficiaire" [ref=f5e297]
                    - columnheader "État" [ref=f5e298]
                    - columnheader "Depuis le" [ref=f5e299]
                    - columnheader "Reprise" [ref=f5e300]
                - rowgroup [ref=f5e301]:
                  - row [ref=f5e302]:
                    - cell "9 450 F CFA" [ref=f5e303]
                    - cell [ref=f5e304]:
                      - generic [ref=f5e305]:
                        - paragraph [ref=f5e306]: Remboursement d’une annulation
                        - paragraph [ref=f5e307]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f5e308]
                    - cell "Issue incertaine" [ref=f5e309]
                    - cell [ref=f5e313]:
                      - time [ref=f5e314]: mer. 16 déc. 2026 à 14:44
                    - cell [ref=f5e315]:
                      - generic [ref=f5e316]:
                        - paragraph [ref=f5e317]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f5e318]:
                          - button "Marquer versé le versement de 9 450 F CFA" [ref=f5e319] [cursor=pointer]:
                            - generic [ref=f5e324]: Marquer versé
                          - button "Constater non versé le versement de 9 450 F CFA" [ref=f5e325] [cursor=pointer]:
                            - generic [ref=f5e330]: Constater non versé
                  - row [ref=f5e331]:
                    - cell "18 900 F CFA" [ref=f5e332]
                    - cell [ref=f5e333]:
                      - generic [ref=f5e334]:
                        - paragraph [ref=f5e335]: Remboursement d’une annulation
                        - paragraph [ref=f5e336]: Croisière musicale vers Gorée
                    - cell "Fatoumata C. · 70*****13" [ref=f5e337]
                    - cell "Issue incertaine" [ref=f5e338]
                    - cell [ref=f5e342]:
                      - time [ref=f5e343]: mer. 16 déc. 2026 à 14:44
                    - cell [ref=f5e344]:
                      - generic [ref=f5e345]:
                        - paragraph [ref=f5e346]: Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.
                        - generic [ref=f5e347]:
                          - button "Marquer versé le versement de 18 900 F CFA" [ref=f5e348] [cursor=pointer]:
                            - generic [ref=f5e353]: Marquer versé
                          - button "Constater non versé le versement de 18 900 F CFA" [ref=f5e354] [cursor=pointer]:
                            - generic [ref=f5e359]: Constater non versé
          - region [ref=f5e360]:
            - generic [ref=f5e361]:
              - heading "Remboursements à verser" [level=2] [ref=f5e362]
              - paragraph [ref=f5e363]: Remboursements demandés que les clients n’ont pas encore reçus. Cet argent est sur le compte SamirPay mais leur revient.
              - paragraph [ref=f5e364]: 10 remboursements pour 114 450 F CFA.
            - region "Remboursements à verser" [ref=f5e366]:
              - table [ref=f5e367]:
                - caption [ref=f5e368]: Remboursements à verser
                - rowgroup [ref=f5e369]:
                  - row [ref=f5e370]:
                    - columnheader "Demandé le" [ref=f5e371]
                    - columnheader "Remboursement" [ref=f5e372]
                    - columnheader "Client" [ref=f5e373]
                    - columnheader "Montant" [ref=f5e374]
                    - columnheader "Où il en est" [ref=f5e375]
                - rowgroup [ref=f5e376]:
                  - row [ref=f5e377]:
                    - cell [ref=f5e378]:
                      - time [ref=f5e379]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e380]:
                      - generic [ref=f5e381]:
                        - generic [ref=f5e382]: Remboursement d’une annulation
                        - generic [ref=f5e383]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f5e384]
                    - cell "31 500 F CFA" [ref=f5e385]
                    - cell "Envoyé, en attente de confirmation" [ref=f5e386]
                  - row [ref=f5e389]:
                    - cell [ref=f5e390]:
                      - time [ref=f5e391]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e392]:
                      - generic [ref=f5e393]:
                        - generic [ref=f5e394]: Remboursement d’une annulation
                        - generic [ref=f5e395]: Croisière musicale vers Gorée
                    - cell "Astou S. · 70*****15" [ref=f5e396]
                    - cell "9 450 F CFA" [ref=f5e397]
                    - cell "Envoyé, en attente de confirmation" [ref=f5e398]
                  - row [ref=f5e401]:
                    - cell [ref=f5e402]:
                      - time [ref=f5e403]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e404]:
                      - generic [ref=f5e405]:
                        - generic [ref=f5e406]: Remboursement d’une annulation
                        - generic [ref=f5e407]: Croisière musicale vers Gorée
                    - cell "Ibou M. · 70*****16" [ref=f5e408]
                    - cell "9 450 F CFA" [ref=f5e409]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f5e410]':
                      - generic [ref=f5e411]:
                        - generic [ref=f5e412]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f5e413] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f5e414]:
                    - cell [ref=f5e415]:
                      - time [ref=f5e416]: mer. 16 déc. 2026 à 14:44
                    - cell "Remboursement d’une annulation Croisière musicale vers Gorée" [ref=f5e417]:
                      - generic [ref=f5e418]:
                        - generic [ref=f5e419]: Remboursement d’une annulation
                        - generic [ref=f5e420]: Croisière musicale vers Gorée
                    - cell "Fatoumata C. · 70*****13" [ref=f5e421]
                    - cell "18 900 F CFA" [ref=f5e422]
                    - 'cell "Issue incertaine : à vérifier Traiter dans « Versements à reprendre »" [ref=f5e423]':
                      - generic [ref=f5e424]:
                        - generic [ref=f5e425]: "Issue incertaine : à vérifier"
                        - link "Traiter dans « Versements à reprendre »" [ref=f5e426] [cursor=pointer]:
                          - /url: "#versements-a-reprendre"
                  - row [ref=f5e427]:
                    - cell [ref=f5e428]:
                      - time [ref=f5e429]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e430]
                    - cell "Awa S. · 77*****98" [ref=f5e433]
                    - cell "4 725 F CFA" [ref=f5e434]
                    - cell "En attente d’envoi" [ref=f5e435]
                  - row [ref=f5e438]:
                    - cell [ref=f5e439]:
                      - time [ref=f5e440]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e441]
                    - cell "Awa S. · 77*****41" [ref=f5e444]
                    - cell "2 100 F CFA" [ref=f5e445]
                    - cell "En attente d’envoi" [ref=f5e446]
                  - row [ref=f5e449]:
                    - cell [ref=f5e450]:
                      - time [ref=f5e451]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e452]
                    - cell "Awa S. · 77*****41" [ref=f5e455]
                    - cell "11 550 F CFA" [ref=f5e456]
                    - cell "En attente d’envoi" [ref=f5e457]
                  - row [ref=f5e460]:
                    - cell [ref=f5e461]:
                      - time [ref=f5e462]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e463]
                    - cell "Awa S. · 77*****37" [ref=f5e466]
                    - cell "9 450 F CFA" [ref=f5e467]
                    - cell "En attente d’envoi" [ref=f5e468]
                  - row [ref=f5e471]:
                    - cell [ref=f5e472]:
                      - time [ref=f5e473]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e474]
                    - cell "Awa S. · 77*****37" [ref=f5e477]
                    - cell "7 875 F CFA" [ref=f5e478]
                    - cell "En attente d’envoi" [ref=f5e479]
                  - row [ref=f5e482]:
                    - cell [ref=f5e483]:
                      - time [ref=f5e484]: mer. 16 déc. 2026 à 14:52
                    - cell "Remboursement d’un paiement" [ref=f5e485]
                    - cell "Awa S. · 77*****37" [ref=f5e488]
                    - cell "9 450 F CFA" [ref=f5e489]
                    - cell "En attente d’envoi" [ref=f5e490]
          - region [ref=f5e493]:
            - generic [ref=f5e494]:
              - heading "Créances" [level=2] [ref=f5e495]
              - paragraph [ref=f5e496]: Ce que des partenaires ou des parrains doivent encore à Event Village. C’est repris automatiquement sur leurs prochains gains ; ce n’est pas sur le compte SamirPay et ce n’est déduit d’aucun autre chiffre.
            - generic [ref=f5e497]:
              - heading "Aucune créance" [level=3] [ref=f5e502]
              - paragraph [ref=f5e503]: Personne ne doit d’argent à Event Village.
          - region [ref=f5e504]:
            - generic [ref=f5e505]:
              - heading "Détail de ce qui a été gagné" [level=2] [ref=f5e506]
              - paragraph [ref=f5e507]: "Chaque ligne dit la date qu’elle utilise : paiements encaissés, retraits versés ou versements confirmés du 1er au 16 décembre 2026."
            - generic [ref=f5e508]:
              - generic [ref=f5e509]:
                - term [ref=f5e510]:
                  - generic [ref=f5e511]: Frais de service, moins les frais d’encaissement SamirPay
                  - generic [ref=f5e512]: "173 paiements encaissés du 1er au 16 décembre 2026 : 149 950 F CFA de frais de service, 47 234,36 F CFA de frais d’encaissement estimés au taux des réglages (SamirPay ne les communique pas)."
                - definition [ref=f5e513]: + 102 715,64 F CFA
              - generic [ref=f5e514]:
                - term [ref=f5e515]:
                  - generic [ref=f5e516]: Part rendue avec les remboursements
                  - generic [ref=f5e517]: Frais de service des billets et paiements remboursés, demandés sur ces mêmes paiements.
                - definition [ref=f5e518]: − 14 150 F CFA
              - generic [ref=f5e519]:
                - term [ref=f5e520]:
                  - generic [ref=f5e521]: Frais de retrait
                  - generic [ref=f5e522]: 0 retrait versé du 1er au 16 décembre 2026.
                - definition [ref=f5e523]: + 0 F CFA
              - generic [ref=f5e524]:
                - term [ref=f5e525]:
                  - generic [ref=f5e526]: Frais SamirPay des versements
                  - generic [ref=f5e527]: Frais réels de 0 versement confirmé du 1er au 16 décembre 2026 (remboursements et retraits).
                - definition [ref=f5e528]: − 0 F CFA
              - generic [ref=f5e529]:
                - term [ref=f5e530]:
                  - generic [ref=f5e531]: Commissions de parrainage
                  - generic [ref=f5e532]: Sur les paiements encaissés de la période, annulations et reprises déduites.
                - definition [ref=f5e533]: − 0 F CFA
              - generic [ref=f5e534]:
                - term [ref=f5e535]:
                  - generic [ref=f5e536]: Gagné par Event Village
                - definition [ref=f5e537]: 88 565,64 F CFA
          - region [ref=f5e538]:
            - generic [ref=f5e539]:
              - heading "Dû aux partenaires" [level=2] [ref=f5e540]
              - paragraph [ref=f5e541]: L’argent des ventes qui appartient aux partenaires, qu’ils puissent déjà le retirer ou qu’ils attendent la fin de leurs événements. Il est sur le compte SamirPay mais n’est pas à Event Village. Chiffres à l’instant.
            - generic [ref=f5e542]:
              - generic [ref=f5e543]:
                - term [ref=f5e544]:
                  - generic [ref=f5e545]: Disponible pour les partenaires
                  - generic [ref=f5e546]: Dont 0 F CFA retirables tout de suite et 0 F CFA gelés (événements suspendus, libérés à la reprise).
                - definition [ref=f5e547]: 0 F CFA
              - generic [ref=f5e548]:
                - term [ref=f5e549]:
                  - generic [ref=f5e550]: En attente de la fin des événements
                - definition [ref=f5e551]: 2 820 500 F CFA
              - generic [ref=f5e552]:
                - term [ref=f5e553]:
                  - generic [ref=f5e554]: Retraits en cours d’envoi
                  - generic [ref=f5e555]: Demandés par les partenaires, pas encore confirmés par SamirPay.
                - definition [ref=f5e556]: 0 F CFA
              - generic [ref=f5e557]:
                - term [ref=f5e558]:
                  - generic [ref=f5e559]: Dû aux partenaires
                - definition [ref=f5e560]: 2 820 500 F CFA
            - region "Dû aux partenaires, compte par compte" [ref=f5e562]:
              - table [ref=f5e563]:
                - caption [ref=f5e564]: Dû aux partenaires, compte par compte
                - rowgroup [ref=f5e565]:
                  - row [ref=f5e566]:
                    - columnheader "Partenaire" [ref=f5e567]
                    - columnheader "Dû" [ref=f5e568]
                    - columnheader "Retirable aujourd’hui" [ref=f5e569]
                    - columnheader "En attente" [ref=f5e570]
                    - columnheader "Gelé" [ref=f5e571]
                    - columnheader "Retrait en cours" [ref=f5e572]
                - rowgroup [ref=f5e573]:
                  - row [ref=f5e574]:
                    - cell "Baobab Scène Productions" [ref=f5e575]
                    - cell "1 329 500 F CFA" [ref=f5e576]
                    - cell "0 F CFA" [ref=f5e577]
                    - cell "1 329 500 F CFA" [ref=f5e578]
                    - cell "0 F CFA" [ref=f5e579]
                    - cell "0 F CFA" [ref=f5e580]
                  - row [ref=f5e581]:
                    - cell "Sine-Saloum Culture & Loisirs" [ref=f5e582]
                    - cell "1 106 000 F CFA" [ref=f5e583]
                    - cell "0 F CFA" [ref=f5e584]
                    - cell "1 106 000 F CFA" [ref=f5e585]
                    - cell "0 F CFA" [ref=f5e586]
                    - cell "0 F CFA" [ref=f5e587]
                  - row [ref=f5e588]:
                    - cell "Atelier Petite-Côte" [ref=f5e589]
                    - cell "385 000 F CFA" [ref=f5e590]
                    - cell "0 F CFA" [ref=f5e591]
                    - cell "385 000 F CFA" [ref=f5e592]
                    - cell "0 F CFA" [ref=f5e593]
                    - cell "0 F CFA" [ref=f5e594]
            - generic [ref=f5e595]:
              - heading "Dû aux parrains" [level=3] [ref=f5e596]
              - paragraph [ref=f5e597]: "Commissions de parrainage pas encore retirées : elles sont aussi sur le compte SamirPay et n’appartiennent pas à Event Village. Total : 0 F CFA."
              - generic [ref=f5e598]:
                - heading "Rien n’est dû aux parrains" [level=3] [ref=f5e605]
                - paragraph [ref=f5e606]: Aucun solde à verser pour le moment.
          - region [ref=f5e607]:
            - generic [ref=f5e608]:
              - heading "Calcul de ce qui est retirable" [level=2] [ref=f5e609]
              - paragraph [ref=f5e610]: Ce que vous pouvez sortir du compte SamirPay sans empêcher un partenaire, un parrain ou un client d’être payé. Si ce chiffre est à 0, ne retirez rien.
            - generic [ref=f5e611]:
              - generic [ref=f5e612]:
                - term [ref=f5e613]:
                  - generic [ref=f5e614]: Solde du compte SamirPay
                  - generic [ref=f5e615]:
                    - text: Lu à
                    - time [ref=f5e616]: 14:59
                    - text: (heure de Dakar), relu au plus toutes les 5 minutes.
                - definition [ref=f5e617]: 50 000 000 F CFA
              - generic [ref=f5e618]:
                - term [ref=f5e619]:
                  - generic [ref=f5e620]: Dû aux partenaires
                - definition [ref=f5e621]: − 2 820 500 F CFA
              - generic [ref=f5e622]:
                - term [ref=f5e623]:
                  - generic [ref=f5e624]: Dû aux parrains
                - definition [ref=f5e625]: − 0 F CFA
              - generic [ref=f5e626]:
                - term [ref=f5e627]:
                  - generic [ref=f5e628]: Remboursements à verser
                - definition [ref=f5e629]: − 114 450 F CFA
              - generic [ref=f5e630]:
                - term [ref=f5e631]:
                  - generic [ref=f5e632]: Réserve de prudence
                  - generic [ref=f5e633]: "En attendant la confirmation du délai de SamirPay, une réserve est gardée sur le compte. Automatique : les encaissements des 3 derniers jours, soit 2 137 350 F CFA aujourd’hui."
                - definition [ref=f5e634]: − 2 137 350 F CFA
              - generic [ref=f5e635]:
                - term [ref=f5e636]:
                  - generic [ref=f5e637]: Retirable par Event Village
                - definition [ref=f5e638]: 44 927 700 F CFA
            - link "Changer la réserve de prudence" [ref=f5e640] [cursor=pointer]:
              - /url: /admin/finance-settings
          - region [ref=f5e642]:
            - generic [ref=f5e643]:
              - heading "Paiements encaissés" [level=2] [ref=f5e644]
              - paragraph [ref=f5e648]: Paiements en ligne encaissés du 1er au 16 décembre 2026. Le statut choisi ne change que cette liste, jamais les chiffres du haut.
            - generic [ref=f5e649]:
              - generic [ref=f5e650]: Statut
              - combobox "Statut" [ref=f5e653] [cursor=pointer]:
                - option "Tous les paiements" [selected]
                - option "Payé"
                - option "Remboursé en partie"
                - option "Remboursement en cours"
                - option "Remboursé"
            - region "Paiements encaissés" [ref=f5e655]:
              - table [ref=f5e656]:
                - caption [ref=f5e657]: Paiements encaissés
                - rowgroup [ref=f5e658]:
                  - row [ref=f5e659]:
                    - columnheader "Encaissé le" [ref=f5e660]
                    - columnheader "Référence" [ref=f5e661]
                    - columnheader "Objet" [ref=f5e662]
                    - columnheader "Payé" [ref=f5e663]
                    - columnheader "Frais de service" [ref=f5e664]
                    - columnheader "Pour Event Village" [ref=f5e665]
                    - columnheader "Statut" [ref=f5e666]
                - rowgroup [ref=f5e667]:
                  - row [ref=f5e668]:
                    - cell [ref=f5e669]:
                      - time [ref=f5e670]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432732063-b5c5c1f5" [ref=f5e671]
                    - cell "Commande" [ref=f5e672]
                    - cell "8 400 F CFA" [ref=f5e675]
                    - cell "400 F CFA" [ref=f5e676]
                    - cell "274 F CFA" [ref=f5e677]
                    - cell "Payé" [ref=f5e678]
                  - row [ref=f5e682]:
                    - cell [ref=f5e683]:
                      - time [ref=f5e684]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731992-a446e85c" [ref=f5e685]
                    - cell "Commande" [ref=f5e686]
                    - cell "11 550 F CFA" [ref=f5e689]
                    - cell "550 F CFA" [ref=f5e690]
                    - cell "376,75 F CFA" [ref=f5e691]
                    - cell "Payé" [ref=f5e692]
                  - row [ref=f5e696]:
                    - cell [ref=f5e697]:
                      - time [ref=f5e698]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731914-d311ea0d" [ref=f5e699]
                    - cell "Commande" [ref=f5e700]
                    - cell "5 250 F CFA" [ref=f5e703]
                    - cell "250 F CFA" [ref=f5e704]
                    - cell "171,25 F CFA" [ref=f5e705]
                    - cell "Payé" [ref=f5e706]
                  - row [ref=f5e710]:
                    - cell [ref=f5e711]:
                      - time [ref=f5e712]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731829-b4c330e2" [ref=f5e713]
                    - cell "Commande" [ref=f5e714]
                    - cell "9 450 F CFA" [ref=f5e717]
                    - cell "450 F CFA" [ref=f5e718]
                    - cell "308,25 F CFA" [ref=f5e719]
                    - cell "Payé" [ref=f5e720]
                  - row [ref=f5e724]:
                    - cell [ref=f5e725]:
                      - time [ref=f5e726]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731783-90c3aa86" [ref=f5e727]
                    - cell "Commande" [ref=f5e728]
                    - cell "4 725 F CFA" [ref=f5e731]
                    - cell "225 F CFA" [ref=f5e732]
                    - cell "154,12 F CFA" [ref=f5e733]
                    - cell "Payé" [ref=f5e734]
                  - row [ref=f5e738]:
                    - cell [ref=f5e739]:
                      - time [ref=f5e740]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731741-f873a7c1" [ref=f5e741]
                    - cell "Commande" [ref=f5e742]
                    - cell "9 450 F CFA" [ref=f5e745]
                    - cell "450 F CFA" [ref=f5e746]
                    - cell "-141,75 F CFA" [ref=f5e747]
                    - cell "Payé" [ref=f5e748]
                  - row [ref=f5e752]:
                    - cell [ref=f5e753]:
                      - time [ref=f5e754]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731515-e3b436c2" [ref=f5e755]
                    - cell "Commande" [ref=f5e756]
                    - cell "5 775 F CFA" [ref=f5e759]
                    - cell "275 F CFA" [ref=f5e760]
                    - cell "188,37 F CFA" [ref=f5e761]
                    - cell "Payé" [ref=f5e762]
                  - row [ref=f5e766]:
                    - cell [ref=f5e767]:
                      - time [ref=f5e768]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731363-b9e9ad42" [ref=f5e769]
                    - cell "Commande" [ref=f5e770]
                    - cell "9 450 F CFA" [ref=f5e773]
                    - cell "450 F CFA" [ref=f5e774]
                    - cell "308,25 F CFA" [ref=f5e775]
                    - cell "Payé" [ref=f5e776]
                  - row [ref=f5e780]:
                    - cell [ref=f5e781]:
                      - time [ref=f5e782]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731311-7076187c" [ref=f5e783]
                    - cell "Commande" [ref=f5e784]
                    - cell "7 875 F CFA" [ref=f5e787]
                    - cell "375 F CFA" [ref=f5e788]
                    - cell "-118,13 F CFA" [ref=f5e789]
                    - cell "Payé" [ref=f5e790]
                  - row [ref=f5e794]:
                    - cell [ref=f5e795]:
                      - time [ref=f5e796]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731255-100d7f3a" [ref=f5e797]
                    - cell "Commande" [ref=f5e798]
                    - cell "11 550 F CFA" [ref=f5e801]
                    - cell "550 F CFA" [ref=f5e802]
                    - cell "376,75 F CFA" [ref=f5e803]
                    - cell "Payé" [ref=f5e804]
                  - row [ref=f5e808]:
                    - cell [ref=f5e809]:
                      - time [ref=f5e810]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731118-ad3f9b86" [ref=f5e811]
                    - cell "Commande" [ref=f5e812]
                    - cell "4 725 F CFA" [ref=f5e815]
                    - cell "225 F CFA" [ref=f5e816]
                    - cell "154,12 F CFA" [ref=f5e817]
                    - cell "Payé" [ref=f5e818]
                  - row [ref=f5e822]:
                    - cell [ref=f5e823]:
                      - time [ref=f5e824]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731062-4c1b8a90" [ref=f5e825]
                    - cell "Commande" [ref=f5e826]
                    - cell "10 500 F CFA" [ref=f5e829]
                    - cell "500 F CFA" [ref=f5e830]
                    - cell "342,5 F CFA" [ref=f5e831]
                    - cell "Payé" [ref=f5e832]
                  - row [ref=f5e836]:
                    - cell [ref=f5e837]:
                      - time [ref=f5e838]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432731014-25dc3c90" [ref=f5e839]
                    - cell "Commande" [ref=f5e840]
                    - cell "2 100 F CFA" [ref=f5e843]
                    - cell "100 F CFA" [ref=f5e844]
                    - cell "68,5 F CFA" [ref=f5e845]
                    - cell "Payé" [ref=f5e846]
                  - row [ref=f5e850]:
                    - cell [ref=f5e851]:
                      - time [ref=f5e852]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730886-3af23e01" [ref=f5e853]
                    - cell "Commande" [ref=f5e854]
                    - cell "8 400 F CFA" [ref=f5e857]
                    - cell "400 F CFA" [ref=f5e858]
                    - cell "274 F CFA" [ref=f5e859]
                    - cell "Payé" [ref=f5e860]
                  - row [ref=f5e864]:
                    - cell [ref=f5e865]:
                      - time [ref=f5e866]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730687-fa122d13" [ref=f5e867]
                    - cell "Commande" [ref=f5e868]
                    - cell "11 550 F CFA" [ref=f5e871]
                    - cell "550 F CFA" [ref=f5e872]
                    - cell "376,75 F CFA" [ref=f5e873]
                    - cell "Payé" [ref=f5e874]
                  - row [ref=f5e878]:
                    - cell [ref=f5e879]:
                      - time [ref=f5e880]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730535-7f13e25f" [ref=f5e881]
                    - cell "Commande" [ref=f5e882]
                    - cell "4 725 F CFA" [ref=f5e885]
                    - cell "225 F CFA" [ref=f5e886]
                    - cell "154,12 F CFA" [ref=f5e887]
                    - cell "Payé" [ref=f5e888]
                  - row [ref=f5e892]:
                    - cell [ref=f5e893]:
                      - time [ref=f5e894]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730340-56cdb398" [ref=f5e895]
                    - cell "Commande" [ref=f5e896]
                    - cell "4 725 F CFA" [ref=f5e899]
                    - cell "225 F CFA" [ref=f5e900]
                    - cell "154,12 F CFA" [ref=f5e901]
                    - cell "Payé" [ref=f5e902]
                  - row [ref=f5e906]:
                    - cell [ref=f5e907]:
                      - time [ref=f5e908]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730244-6746146f" [ref=f5e909]
                    - cell "Commande" [ref=f5e910]
                    - cell "9 450 F CFA" [ref=f5e913]
                    - cell "450 F CFA" [ref=f5e914]
                    - cell "-141,75 F CFA" [ref=f5e915]
                    - cell "Payé" [ref=f5e916]
                  - row [ref=f5e920]:
                    - cell [ref=f5e921]:
                      - time [ref=f5e922]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432730021-7c363dbd" [ref=f5e923]
                    - cell "Commande" [ref=f5e924]
                    - cell "11 025 F CFA" [ref=f5e927]
                    - cell "525 F CFA" [ref=f5e928]
                    - cell "359,62 F CFA" [ref=f5e929]
                    - cell "Payé" [ref=f5e930]
                  - row [ref=f5e934]:
                    - cell [ref=f5e935]:
                      - time [ref=f5e936]: mer. 16 déc. 2026 à 14:52
                    - cell "TX-EV-1797432729817-c2280fa5" [ref=f5e937]
                    - cell "Commande" [ref=f5e938]
                    - cell "9 450 F CFA" [ref=f5e941]
                    - cell "450 F CFA" [ref=f5e942]
                    - cell "308,25 F CFA" [ref=f5e943]
                    - cell "Payé" [ref=f5e944]
            - navigation "Pages des paiements" [ref=f5e948]:
              - button "Précédent" [disabled] [ref=f5e949]
              - paragraph [ref=f5e954]:
                - text: Page 1 sur 9
                - generic [ref=f5e955]: · 173 résultats
              - button "Suivant" [ref=f5e956] [cursor=pointer]
  - alert [ref=f5e961]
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
      |                                                                                        ^ Error: contrôles responsive de adm-finance (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```