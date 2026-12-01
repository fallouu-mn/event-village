# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-commandes — Commandes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-commandes (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-commandes à 768 px : exception sur /admin/orders : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f2e69]:
          - paragraph [ref=f2e70]: Finances
          - link "Finance" [ref=f2e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f2e76]:
          - paragraph [ref=f2e77]: Engagement
          - generic [ref=f2e78]:
            - link "Parrainage" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e93]:
          - paragraph [ref=f2e94]: Système
          - generic [ref=f2e95]:
            - link "Réglages" [ref=f2e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e141]: ES
          - generic [ref=f2e142]:
            - generic [ref=f2e143]: Elhadji SuperAdmin
            - generic [ref=f2e144]: Super-administrateur
        - generic [ref=f2e145]:
          - button "Se déconnecter" [ref=f2e146] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e151] [cursor=pointer]
    - generic [ref=f2e159]:
      - banner [ref=f2e160]:
        - link "Rechercher un événement…" [ref=f2e162] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e167]:
          - button "Notifications, 65 non lues" [ref=f2e169] [cursor=pointer]:
            - generic [ref=f2e173]: "65"
          - button "Elhadji SuperAdmin" [ref=f2e175] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e176]: ES
      - main [ref=f2e178]:
        - generic [ref=f2e180]:
          - generic [ref=f2e182]:
            - generic [ref=f2e183]:
              - heading "Commandes" [level=1] [ref=f2e184]
              - paragraph [ref=f2e185]: "Toutes les commandes des établissements : suivez les étapes, annulez et remboursez, décidez après l’absence d’un client et répondez aux signalements."
            - link "Statistiques" [ref=f2e187] [cursor=pointer]:
              - /url: /admin/orders/stats
          - generic [ref=f2e192]:
            - group "Groupe de commandes" [ref=f2e193]:
              - button "À décider" [ref=f2e194] [cursor=pointer]
              - button "En cours" [ref=f2e195] [cursor=pointer]
              - button "Terminées" [ref=f2e196] [cursor=pointer]
              - button "Annulées" [ref=f2e197] [cursor=pointer]
              - button "Non payées" [ref=f2e198] [cursor=pointer]
              - button "Toutes" [pressed] [ref=f2e199] [cursor=pointer]:
                - generic [aria-hidden] [ref=f2e200]: ✓
                - text: Toutes
            - search [ref=f2e201]:
              - generic [ref=f2e202]:
                - generic [ref=f2e203]: Rechercher une commande
                - textbox "Rechercher une commande" [ref=f2e205]
                - paragraph [ref=f2e206]: Numéro de commande, nom de l’établissement ou de la partenaire.
              - button "Rechercher" [ref=f2e207] [cursor=pointer]
          - generic [ref=f2e213]:
            - paragraph [ref=f2e214]: 75 commandes
            - region "Commandes des établissements" [ref=f2e216]:
              - table [ref=f2e217]:
                - caption [ref=f2e218]: Commandes des établissements
                - rowgroup [ref=f2e219]:
                  - row [ref=f2e220]:
                    - columnheader "Commande" [ref=f2e221]
                    - columnheader "État" [ref=f2e222]
                    - columnheader "À suivre" [ref=f2e223]
                    - columnheader "Établissement" [ref=f2e224]
                    - columnheader "Remise" [ref=f2e225]
                    - columnheader "Client" [ref=f2e226]
                    - columnheader "Créée le" [ref=f2e227]
                    - columnheader "Total" [ref=f2e228]
                    - columnheader "Payé en ligne" [ref=f2e229]
                    - columnheader "Remboursé" [ref=f2e230]
                - rowgroup [ref=f2e231]:
                  - row [ref=f2e232]:
                    - cell [ref=f2e233]:
                      - link "CMD-261201-EE552C" [ref=f2e234] [cursor=pointer]:
                        - /url: /admin/orders/34d841f3-3c90-4066-9239-e5bceb0bd10b
                    - cell "Acceptée" [ref=f2e235]
                    - cell "—" [ref=f2e238]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e239]:
                      - generic [ref=f2e240]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e241]: Baobab Scène
                    - cell "Retrait" [ref=f2e242]
                    - cell "Awa Sarr" [ref=f2e243]
                    - cell [ref=f2e244]:
                      - time [ref=f2e245]: mar. 1 déc. 2026 à 00:56
                    - cell "10 500 F CFA" [ref=f2e246]
                    - cell "0 F CFA" [ref=f2e247]
                    - cell "—" [ref=f2e248]
                  - row [ref=f2e249]:
                    - cell [ref=f2e250]:
                      - link "CMD-261201-1A099E" [ref=f2e251] [cursor=pointer]:
                        - /url: /admin/orders/58d9da98-5031-4b18-aa1e-2f9a8a254518
                    - cell "En préparation" [ref=f2e252]
                    - cell "À décider Signalement" [ref=f2e255]:
                      - generic [ref=f2e256]:
                        - generic [ref=f2e257]: À décider
                        - generic [ref=f2e262]: Signalement
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e267]:
                      - generic [ref=f2e268]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e269]: Baobab Scène
                    - cell "Retrait" [ref=f2e270]
                    - cell "Awa Client" [ref=f2e271]
                    - cell [ref=f2e272]:
                      - time [ref=f2e273]: mar. 1 déc. 2026 à 00:56
                    - cell "4 500 F CFA" [ref=f2e274]
                    - cell "0 F CFA" [ref=f2e275]
                    - cell "—" [ref=f2e276]
                  - row [ref=f2e277]:
                    - cell [ref=f2e278]:
                      - link "CMD-261201-2E231B" [ref=f2e279] [cursor=pointer]:
                        - /url: /admin/orders/6491a3f8-8852-47f3-a9cf-f9bec86bc43d
                    - cell "En préparation" [ref=f2e280]
                    - cell "—" [ref=f2e283]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e284]:
                      - generic [ref=f2e285]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e286]: Baobab Scène
                    - cell "Retrait" [ref=f2e287]
                    - cell "Awa Client" [ref=f2e288]
                    - cell [ref=f2e289]:
                      - time [ref=f2e290]: mar. 1 déc. 2026 à 00:56
                    - cell "3 500 F CFA" [ref=f2e291]
                    - cell "0 F CFA" [ref=f2e292]
                    - cell "—" [ref=f2e293]
                  - row [ref=f2e294]:
                    - cell [ref=f2e295]:
                      - link "CMD-261201-3502D9" [ref=f2e296] [cursor=pointer]:
                        - /url: /admin/orders/b0c5871e-b8cf-413b-9157-6f026e5c24af
                    - cell "Reçue" [ref=f2e297]
                    - cell "—" [ref=f2e300]
                    - cell "Le Fromager caacfb Baobab Scène" [ref=f2e301]:
                      - generic [ref=f2e302]:
                        - text: Le Fromager caacfb
                        - generic [ref=f2e303]: Baobab Scène
                    - cell "Retrait" [ref=f2e304]
                    - cell "Awa Sarr" [ref=f2e305]
                    - cell [ref=f2e306]:
                      - time [ref=f2e307]: mar. 1 déc. 2026 à 00:56
                    - cell "3 000 F CFA" [ref=f2e308]
                    - cell "0 F CFA" [ref=f2e309]
                    - cell "—" [ref=f2e310]
                  - row [ref=f2e311]:
                    - cell [ref=f2e312]:
                      - link "CMD-261201-8F1E79" [ref=f2e313] [cursor=pointer]:
                        - /url: /admin/orders/1c7b92f5-fa7b-4a74-adf4-fec730e89371
                    - cell "Annulée par Event Village" [ref=f2e314]
                    - cell "—" [ref=f2e317]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e318]:
                      - generic [ref=f2e319]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e320]: Baobab Scène
                    - cell "Retrait" [ref=f2e321]
                    - cell "Awa Sarr" [ref=f2e322]
                    - cell [ref=f2e323]:
                      - time [ref=f2e324]: mar. 1 déc. 2026 à 00:56
                    - cell "4 500 F CFA" [ref=f2e325]
                    - cell "4 725 F CFA" [ref=f2e326]
                    - cell "4 725 F CFA" [ref=f2e327]
                  - row [ref=f2e328]:
                    - cell [ref=f2e329]:
                      - link "CMD-261201-4DFA5F" [ref=f2e330] [cursor=pointer]:
                        - /url: /admin/orders/73f4a99d-7466-441c-aeea-a7b40ecffa94
                    - cell "Livrée" [ref=f2e331]
                    - cell "—" [ref=f2e334]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e335]:
                      - generic [ref=f2e336]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e337]: Baobab Scène
                    - cell "Livraison" [ref=f2e338]
                    - cell "Awa Sarr" [ref=f2e339]
                    - cell [ref=f2e340]:
                      - time [ref=f2e341]: mar. 1 déc. 2026 à 00:56
                    - cell "9 000 F CFA" [ref=f2e342]
                    - cell "0 F CFA" [ref=f2e343]
                    - cell "—" [ref=f2e344]
                  - row [ref=f2e345]:
                    - cell [ref=f2e346]:
                      - link "CMD-261201-01EADC" [ref=f2e347] [cursor=pointer]:
                        - /url: /admin/orders/de20f789-87c6-4466-bac0-4fdcb99005b9
                    - cell "En route" [ref=f2e348]
                    - cell "—" [ref=f2e351]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e352]:
                      - generic [ref=f2e353]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e354]: Baobab Scène
                    - cell "Livraison" [ref=f2e355]
                    - cell "Awa Sarr" [ref=f2e356]
                    - cell [ref=f2e357]:
                      - time [ref=f2e358]: mar. 1 déc. 2026 à 00:56
                    - cell "4 500 F CFA" [ref=f2e359]
                    - cell "0 F CFA" [ref=f2e360]
                    - cell "—" [ref=f2e361]
                  - row [ref=f2e362]:
                    - cell [ref=f2e363]:
                      - link "CMD-261201-F1C0CD" [ref=f2e364] [cursor=pointer]:
                        - /url: /admin/orders/f70358b6-20db-4b9f-8053-fb19b28032c2
                    - cell "En route" [ref=f2e365]
                    - cell "À décider Client absent" [ref=f2e368]:
                      - generic [ref=f2e369]:
                        - generic [ref=f2e370]: À décider
                        - generic [ref=f2e375]: Client absent
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e383]:
                      - generic [ref=f2e384]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e385]: Baobab Scène
                    - cell "Livraison" [ref=f2e386]
                    - cell "Awa Sarr" [ref=f2e387]
                    - cell [ref=f2e388]:
                      - time [ref=f2e389]: mar. 1 déc. 2026 à 00:56
                    - cell "5 500 F CFA" [ref=f2e390]
                    - cell "5 775 F CFA" [ref=f2e391]
                    - cell "—" [ref=f2e392]
                  - row [ref=f2e393]:
                    - cell [ref=f2e394]:
                      - link "CMD-261201-668CC2" [ref=f2e395] [cursor=pointer]:
                        - /url: /admin/orders/44fa9396-226c-4341-8e19-b6f73d355137
                    - cell "En route" [ref=f2e396]
                    - cell "Client absent" [ref=f2e399]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e409]:
                      - generic [ref=f2e410]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e411]: Baobab Scène
                    - cell "Livraison" [ref=f2e412]
                    - cell "Awa Sarr" [ref=f2e413]
                    - cell [ref=f2e414]:
                      - time [ref=f2e415]: mar. 1 déc. 2026 à 00:56
                    - cell "4 500 F CFA" [ref=f2e416]
                    - cell "0 F CFA" [ref=f2e417]
                    - cell "—" [ref=f2e418]
                  - row [ref=f2e419]:
                    - cell [ref=f2e420]:
                      - link "CMD-261201-9B7F76" [ref=f2e421] [cursor=pointer]:
                        - /url: /admin/orders/9398d39c-52af-4a24-bc76-fbc37f2e0e55
                    - cell "En route" [ref=f2e422]
                    - cell "—" [ref=f2e425]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e426]:
                      - generic [ref=f2e427]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e428]: Baobab Scène
                    - cell "Livraison" [ref=f2e429]
                    - cell "Awa Sarr" [ref=f2e430]
                    - cell [ref=f2e431]:
                      - time [ref=f2e432]: mar. 1 déc. 2026 à 00:56
                    - cell "10 000 F CFA" [ref=f2e433]
                    - cell "0 F CFA" [ref=f2e434]
                    - cell "—" [ref=f2e435]
                  - row [ref=f2e436]:
                    - cell [ref=f2e437]:
                      - link "CMD-261201-41430D" [ref=f2e438] [cursor=pointer]:
                        - /url: /admin/orders/2343d37a-086a-4e9f-9acd-5cc39b45a2ab
                    - cell "Prête" [ref=f2e439]
                    - cell "—" [ref=f2e442]
                    - cell "Le Baobab caacfb Baobab Scène" [ref=f2e443]:
                      - generic [ref=f2e444]:
                        - text: Le Baobab caacfb
                        - generic [ref=f2e445]: Baobab Scène
                    - cell "Livraison" [ref=f2e446]
                    - cell "Awa Sarr" [ref=f2e447]
                    - cell [ref=f2e448]:
                      - time [ref=f2e449]: mar. 1 déc. 2026 à 00:56
                    - cell "12 500 F CFA" [ref=f2e450]
                    - cell "0 F CFA" [ref=f2e451]
                    - cell "—" [ref=f2e452]
                  - row [ref=f2e453]:
                    - cell [ref=f2e454]:
                      - link "CMD-261201-812A15" [ref=f2e455] [cursor=pointer]:
                        - /url: /admin/orders/8f96421a-df61-4384-ab01-bca74b5018b2
                    - cell "Servie" [ref=f2e456]
                    - cell "—" [ref=f2e459]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e460]:
                      - generic [ref=f2e461]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e462]: Saloum Culture
                    - cell "Sur place" [ref=f2e463]
                    - cell "Awa Sarr" [ref=f2e464]
                    - cell [ref=f2e465]:
                      - time [ref=f2e466]: mar. 1 déc. 2026 à 00:55
                    - cell "2 000 F CFA" [ref=f2e467]
                    - cell "0 F CFA" [ref=f2e468]
                    - cell "—" [ref=f2e469]
                  - row [ref=f2e470]:
                    - cell [ref=f2e471]:
                      - link "CMD-261201-A8E1A2" [ref=f2e472] [cursor=pointer]:
                        - /url: /admin/orders/a5541380-71be-43ec-ba6d-c435e0f9e4eb
                    - cell "Servie" [ref=f2e473]
                    - cell "—" [ref=f2e476]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e477]:
                      - generic [ref=f2e478]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e479]: Saloum Culture
                    - cell "Sur place" [ref=f2e480]
                    - cell "Awa Sarr" [ref=f2e481]
                    - cell [ref=f2e482]:
                      - time [ref=f2e483]: mar. 1 déc. 2026 à 00:55
                    - cell "3 000 F CFA" [ref=f2e484]
                    - cell "0 F CFA" [ref=f2e485]
                    - cell "—" [ref=f2e486]
                  - row [ref=f2e487]:
                    - cell [ref=f2e488]:
                      - link "CMD-261201-256946" [ref=f2e489] [cursor=pointer]:
                        - /url: /admin/orders/ad844971-928d-4d9c-adae-423d9f2ebaee
                    - cell "En route" [ref=f2e490]
                    - cell "—" [ref=f2e493]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e494]:
                      - generic [ref=f2e495]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e496]: Saloum Culture
                    - cell "Livraison" [ref=f2e497]
                    - cell "Awa Sarr" [ref=f2e498]
                    - cell [ref=f2e499]:
                      - time [ref=f2e500]: mar. 1 déc. 2026 à 00:55
                    - cell "10 500 F CFA" [ref=f2e501]
                    - cell "0 F CFA" [ref=f2e502]
                    - cell "—" [ref=f2e503]
                  - row [ref=f2e504]:
                    - cell [ref=f2e505]:
                      - link "CMD-261201-21BAFB" [ref=f2e506] [cursor=pointer]:
                        - /url: /admin/orders/9411e1fa-0445-4d7c-9ad4-6b1beceab1a3
                    - cell "Prête" [ref=f2e507]
                    - cell "—" [ref=f2e510]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e511]:
                      - generic [ref=f2e512]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e513]: Saloum Culture
                    - cell "Retrait" [ref=f2e514]
                    - cell "Awa Sarr" [ref=f2e515]
                    - cell [ref=f2e516]:
                      - time [ref=f2e517]: mar. 1 déc. 2026 à 00:55
                    - cell "7 000 F CFA" [ref=f2e518]
                    - cell "0 F CFA" [ref=f2e519]
                    - cell "—" [ref=f2e520]
                  - row [ref=f2e521]:
                    - cell [ref=f2e522]:
                      - link "CMD-261201-F07412" [ref=f2e523] [cursor=pointer]:
                        - /url: /admin/orders/6f035f10-c42f-4738-93ed-0a872639977c
                    - cell "En préparation" [ref=f2e524]
                    - cell "—" [ref=f2e527]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e528]:
                      - generic [ref=f2e529]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e530]: Saloum Culture
                    - cell "Retrait" [ref=f2e531]
                    - cell "Awa Sarr" [ref=f2e532]
                    - cell [ref=f2e533]:
                      - time [ref=f2e534]: mar. 1 déc. 2026 à 00:55
                    - cell "4 000 F CFA" [ref=f2e535]
                    - cell "0 F CFA" [ref=f2e536]
                    - cell "—" [ref=f2e537]
                  - row [ref=f2e538]:
                    - cell [ref=f2e539]:
                      - link "CMD-261201-992C2B" [ref=f2e540] [cursor=pointer]:
                        - /url: /admin/orders/cfde31b6-8a03-48ff-9a2a-9e4c7a8fcc18
                    - cell "Acceptée" [ref=f2e541]
                    - cell "—" [ref=f2e544]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e545]:
                      - generic [ref=f2e546]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e547]: Saloum Culture
                    - cell "Sur place" [ref=f2e548]
                    - cell "Awa Sarr" [ref=f2e549]
                    - cell [ref=f2e550]:
                      - time [ref=f2e551]: mar. 1 déc. 2026 à 00:55
                    - cell "4 500 F CFA" [ref=f2e552]
                    - cell "0 F CFA" [ref=f2e553]
                    - cell "—" [ref=f2e554]
                  - row [ref=f2e555]:
                    - cell [ref=f2e556]:
                      - link "CMD-261201-08BB6E" [ref=f2e557] [cursor=pointer]:
                        - /url: /admin/orders/f32eb0da-fee3-4f7d-9f5d-c7f1d9d1c8b3
                    - cell "Reçue" [ref=f2e558]
                    - cell "—" [ref=f2e561]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e562]:
                      - generic [ref=f2e563]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e564]: Saloum Culture
                    - cell "Sur place" [ref=f2e565]
                    - cell "Awa Sarr" [ref=f2e566]
                    - cell [ref=f2e567]:
                      - time [ref=f2e568]: mar. 1 déc. 2026 à 00:55
                    - cell "12 000 F CFA" [ref=f2e569]
                    - cell "0 F CFA" [ref=f2e570]
                    - cell "—" [ref=f2e571]
                  - row [ref=f2e572]:
                    - cell [ref=f2e573]:
                      - link "CMD-261201-110264" [ref=f2e574] [cursor=pointer]:
                        - /url: /admin/orders/b24a687c-3d00-4194-8bc4-6e7b9c682a02
                    - cell "Reçue" [ref=f2e575]
                    - cell "—" [ref=f2e578]
                    - cell "Chez Fatou 8a15f1 Saloum Culture" [ref=f2e579]:
                      - generic [ref=f2e580]:
                        - text: Chez Fatou 8a15f1
                        - generic [ref=f2e581]: Saloum Culture
                    - cell "Retrait" [ref=f2e582]
                    - cell "Awa Sarr" [ref=f2e583]
                    - cell [ref=f2e584]:
                      - time [ref=f2e585]: mar. 1 déc. 2026 à 00:55
                    - cell "9 000 F CFA" [ref=f2e586]
                    - cell "0 F CFA" [ref=f2e587]
                    - cell "—" [ref=f2e588]
                  - row [ref=f2e589]:
                    - cell [ref=f2e590]:
                      - link "CMD-261201-E9AB15" [ref=f2e591] [cursor=pointer]:
                        - /url: /admin/orders/3aad4169-df2b-4ced-8d4e-57b21cde3147
                    - cell "Servie" [ref=f2e592]
                    - cell "—" [ref=f2e595]
                    - cell "Chez Fatou f2165f Baobab Scène" [ref=f2e596]:
                      - generic [ref=f2e597]:
                        - text: Chez Fatou f2165f
                        - generic [ref=f2e598]: Baobab Scène
                    - cell "Sur place" [ref=f2e599]
                    - cell "Awa Sarr" [ref=f2e600]
                    - cell [ref=f2e601]:
                      - time [ref=f2e602]: lun. 30 nov. 2026 à 21:24
                    - cell "5 000 F CFA" [ref=f2e603]
                    - cell "0 F CFA" [ref=f2e604]
                    - cell "—" [ref=f2e605]
            - navigation "Pages de la liste des commandes" [ref=f2e606]:
              - button "Précédente" [disabled] [ref=f2e607]
              - paragraph [ref=f2e612]: Page 1 sur 4
              - button "Suivante" [ref=f2e613] [cursor=pointer]
  - alert [ref=f2e618]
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
      |                                                                                        ^ Error: contrôles responsive de adm-commandes (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```