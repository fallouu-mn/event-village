# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-commandes — Commandes
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-commandes (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-commandes à 360 px : exception sur /admin/orders : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
              - heading "Commandes" [level=1] [ref=f5e180]
              - paragraph [ref=f5e181]: "Toutes les commandes des établissements : suivez les étapes, annulez et remboursez, décidez après l’absence d’un client et répondez aux signalements."
            - link "Statistiques" [ref=f5e183] [cursor=pointer]:
              - /url: /admin/orders/stats
          - generic [ref=f5e188]:
            - group "Groupe de commandes" [ref=f5e189]:
              - button "À décider" [ref=f5e190] [cursor=pointer]
              - button "En cours" [ref=f5e191] [cursor=pointer]
              - button "Terminées" [ref=f5e192] [cursor=pointer]
              - button "Annulées" [ref=f5e193] [cursor=pointer]
              - button "Non payées" [ref=f5e194] [cursor=pointer]
              - button "Toutes" [pressed] [ref=f5e195] [cursor=pointer]:
                - generic [aria-hidden] [ref=f5e196]: ✓
                - text: Toutes
            - search [ref=f5e197]:
              - generic [ref=f5e198]:
                - generic [ref=f5e199]: Rechercher une commande
                - textbox "Rechercher une commande" [ref=f5e201]
                - paragraph [ref=f5e202]: Numéro de commande, nom de l’établissement ou de la partenaire.
              - button "Rechercher" [ref=f5e203] [cursor=pointer]
          - generic [ref=f5e209]:
            - paragraph [ref=f5e210]: 75 commandes
            - region "Commandes des établissements" [ref=f5e212]:
              - table [ref=f5e213]:
                - caption [ref=f5e214]: Commandes des établissements
                - rowgroup [ref=f5e215]:
                  - row [ref=f5e216]:
                    - columnheader "Commande" [ref=f5e217]
                    - columnheader "État" [ref=f5e218]
                    - columnheader "À suivre" [ref=f5e219]
                    - columnheader "Établissement" [ref=f5e220]
                    - columnheader "Remise" [ref=f5e221]
                    - columnheader "Client" [ref=f5e222]
                    - columnheader "Créée le" [ref=f5e223]
                    - columnheader "Total" [ref=f5e224]
                    - columnheader "Payé en ligne" [ref=f5e225]
                    - columnheader "Remboursé" [ref=f5e226]
                - rowgroup [ref=f5e227]:
                  - row [ref=f5e228]:
                    - cell [ref=f5e229]:
                      - link "CMD-261129-7BE36E" [ref=f5e230] [cursor=pointer]:
                        - /url: /admin/orders/936e1a2c-f06b-4939-b8b8-c35c04ddf7e5
                    - cell "Acceptée" [ref=f5e231]
                    - cell "—" [ref=f5e234]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e235]:
                      - generic [ref=f5e236]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e237]: Baobab Scène
                    - cell "Retrait" [ref=f5e238]
                    - cell "Awa Sarr" [ref=f5e239]
                    - cell [ref=f5e240]:
                      - time [ref=f5e241]: dim. 29 nov. 2026 à 22:00
                    - cell "10 500 F CFA" [ref=f5e242]
                    - cell "0 F CFA" [ref=f5e243]
                    - cell "—" [ref=f5e244]
                  - row [ref=f5e245]:
                    - cell [ref=f5e246]:
                      - link "CMD-261129-92FAD2" [ref=f5e247] [cursor=pointer]:
                        - /url: /admin/orders/a14f2b9d-1316-4655-92ef-4995d811ba41
                    - cell "En préparation" [ref=f5e248]
                    - cell "À décider Signalement" [ref=f5e251]:
                      - generic [ref=f5e252]:
                        - generic [ref=f5e253]: À décider
                        - generic [ref=f5e258]: Signalement
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e263]:
                      - generic [ref=f5e264]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e265]: Baobab Scène
                    - cell "Retrait" [ref=f5e266]
                    - cell "Awa Client" [ref=f5e267]
                    - cell [ref=f5e268]:
                      - time [ref=f5e269]: dim. 29 nov. 2026 à 22:00
                    - cell "4 500 F CFA" [ref=f5e270]
                    - cell "0 F CFA" [ref=f5e271]
                    - cell "—" [ref=f5e272]
                  - row [ref=f5e273]:
                    - cell [ref=f5e274]:
                      - link "CMD-261129-F68565" [ref=f5e275] [cursor=pointer]:
                        - /url: /admin/orders/442858e2-835e-49a1-b5c1-26ad9a90020f
                    - cell "En préparation" [ref=f5e276]
                    - cell "—" [ref=f5e279]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e280]:
                      - generic [ref=f5e281]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e282]: Baobab Scène
                    - cell "Retrait" [ref=f5e283]
                    - cell "Awa Client" [ref=f5e284]
                    - cell [ref=f5e285]:
                      - time [ref=f5e286]: dim. 29 nov. 2026 à 22:00
                    - cell "3 500 F CFA" [ref=f5e287]
                    - cell "0 F CFA" [ref=f5e288]
                    - cell "—" [ref=f5e289]
                  - row [ref=f5e290]:
                    - cell [ref=f5e291]:
                      - link "CMD-261129-524D23" [ref=f5e292] [cursor=pointer]:
                        - /url: /admin/orders/a51398ac-5e10-4224-9d0c-f92835d7a008
                    - cell "Reçue" [ref=f5e293]
                    - cell "—" [ref=f5e296]
                    - cell "Le Fromager 209f6f Baobab Scène" [ref=f5e297]:
                      - generic [ref=f5e298]:
                        - text: Le Fromager 209f6f
                        - generic [ref=f5e299]: Baobab Scène
                    - cell "Retrait" [ref=f5e300]
                    - cell "Awa Sarr" [ref=f5e301]
                    - cell [ref=f5e302]:
                      - time [ref=f5e303]: dim. 29 nov. 2026 à 22:00
                    - cell "3 000 F CFA" [ref=f5e304]
                    - cell "0 F CFA" [ref=f5e305]
                    - cell "—" [ref=f5e306]
                  - row [ref=f5e307]:
                    - cell [ref=f5e308]:
                      - link "CMD-261129-6DCDAE" [ref=f5e309] [cursor=pointer]:
                        - /url: /admin/orders/a0590759-32fa-4618-bcf2-7d83d4619773
                    - cell "Annulée par Event Village" [ref=f5e310]
                    - cell "—" [ref=f5e313]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e314]:
                      - generic [ref=f5e315]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e316]: Baobab Scène
                    - cell "Retrait" [ref=f5e317]
                    - cell "Awa Sarr" [ref=f5e318]
                    - cell [ref=f5e319]:
                      - time [ref=f5e320]: dim. 29 nov. 2026 à 22:00
                    - cell "4 500 F CFA" [ref=f5e321]
                    - cell "4 725 F CFA" [ref=f5e322]
                    - cell "4 725 F CFA" [ref=f5e323]
                  - row [ref=f5e324]:
                    - cell [ref=f5e325]:
                      - link "CMD-261129-1C116D" [ref=f5e326] [cursor=pointer]:
                        - /url: /admin/orders/20888a27-c610-4358-8f35-8a0ee3423c31
                    - cell "Livrée" [ref=f5e327]
                    - cell "—" [ref=f5e330]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e331]:
                      - generic [ref=f5e332]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e333]: Baobab Scène
                    - cell "Livraison" [ref=f5e334]
                    - cell "Awa Sarr" [ref=f5e335]
                    - cell [ref=f5e336]:
                      - time [ref=f5e337]: dim. 29 nov. 2026 à 22:00
                    - cell "9 000 F CFA" [ref=f5e338]
                    - cell "0 F CFA" [ref=f5e339]
                    - cell "—" [ref=f5e340]
                  - row [ref=f5e341]:
                    - cell [ref=f5e342]:
                      - link "CMD-261129-12C3D9" [ref=f5e343] [cursor=pointer]:
                        - /url: /admin/orders/e1e9b5fc-8d24-45d7-974a-febd629ac046
                    - cell "En route" [ref=f5e344]
                    - cell "—" [ref=f5e347]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e348]:
                      - generic [ref=f5e349]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e350]: Baobab Scène
                    - cell "Livraison" [ref=f5e351]
                    - cell "Awa Sarr" [ref=f5e352]
                    - cell [ref=f5e353]:
                      - time [ref=f5e354]: dim. 29 nov. 2026 à 22:00
                    - cell "4 500 F CFA" [ref=f5e355]
                    - cell "0 F CFA" [ref=f5e356]
                    - cell "—" [ref=f5e357]
                  - row [ref=f5e358]:
                    - cell [ref=f5e359]:
                      - link "CMD-261129-AFFFB6" [ref=f5e360] [cursor=pointer]:
                        - /url: /admin/orders/ac27b900-d0d1-42f5-a95b-d31f56877acd
                    - cell "En route" [ref=f5e361]
                    - cell "À décider Client absent" [ref=f5e364]:
                      - generic [ref=f5e365]:
                        - generic [ref=f5e366]: À décider
                        - generic [ref=f5e371]: Client absent
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e379]:
                      - generic [ref=f5e380]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e381]: Baobab Scène
                    - cell "Livraison" [ref=f5e382]
                    - cell "Awa Sarr" [ref=f5e383]
                    - cell [ref=f5e384]:
                      - time [ref=f5e385]: dim. 29 nov. 2026 à 22:00
                    - cell "5 500 F CFA" [ref=f5e386]
                    - cell "5 775 F CFA" [ref=f5e387]
                    - cell "—" [ref=f5e388]
                  - row [ref=f5e389]:
                    - cell [ref=f5e390]:
                      - link "CMD-261129-F0DD76" [ref=f5e391] [cursor=pointer]:
                        - /url: /admin/orders/6da68590-59ae-4003-a180-779d583e617d
                    - cell "En route" [ref=f5e392]
                    - cell "Client absent" [ref=f5e395]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e405]:
                      - generic [ref=f5e406]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e407]: Baobab Scène
                    - cell "Livraison" [ref=f5e408]
                    - cell "Awa Sarr" [ref=f5e409]
                    - cell [ref=f5e410]:
                      - time [ref=f5e411]: dim. 29 nov. 2026 à 22:00
                    - cell "4 500 F CFA" [ref=f5e412]
                    - cell "0 F CFA" [ref=f5e413]
                    - cell "—" [ref=f5e414]
                  - row [ref=f5e415]:
                    - cell [ref=f5e416]:
                      - link "CMD-261129-4E561C" [ref=f5e417] [cursor=pointer]:
                        - /url: /admin/orders/b08f2715-5229-48a3-86a6-f1d577813209
                    - cell "En route" [ref=f5e418]
                    - cell "—" [ref=f5e421]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e422]:
                      - generic [ref=f5e423]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e424]: Baobab Scène
                    - cell "Livraison" [ref=f5e425]
                    - cell "Awa Sarr" [ref=f5e426]
                    - cell [ref=f5e427]:
                      - time [ref=f5e428]: dim. 29 nov. 2026 à 22:00
                    - cell "10 000 F CFA" [ref=f5e429]
                    - cell "0 F CFA" [ref=f5e430]
                    - cell "—" [ref=f5e431]
                  - row [ref=f5e432]:
                    - cell [ref=f5e433]:
                      - link "CMD-261129-2943F0" [ref=f5e434] [cursor=pointer]:
                        - /url: /admin/orders/7f11f523-e1c5-4116-afba-01cfff3d3fdb
                    - cell "Prête" [ref=f5e435]
                    - cell "—" [ref=f5e438]
                    - cell "Le Baobab 209f6f Baobab Scène" [ref=f5e439]:
                      - generic [ref=f5e440]:
                        - text: Le Baobab 209f6f
                        - generic [ref=f5e441]: Baobab Scène
                    - cell "Livraison" [ref=f5e442]
                    - cell "Awa Sarr" [ref=f5e443]
                    - cell [ref=f5e444]:
                      - time [ref=f5e445]: dim. 29 nov. 2026 à 22:00
                    - cell "12 500 F CFA" [ref=f5e446]
                    - cell "0 F CFA" [ref=f5e447]
                    - cell "—" [ref=f5e448]
                  - row [ref=f5e449]:
                    - cell [ref=f5e450]:
                      - link "CMD-261129-0CE7BB" [ref=f5e451] [cursor=pointer]:
                        - /url: /admin/orders/2a26614c-e5b9-449a-b509-7a1180732692
                    - cell "Servie" [ref=f5e452]
                    - cell "—" [ref=f5e455]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e456]:
                      - generic [ref=f5e457]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e458]: Saloum Culture
                    - cell "Sur place" [ref=f5e459]
                    - cell "Awa Sarr" [ref=f5e460]
                    - cell [ref=f5e461]:
                      - time [ref=f5e462]: dim. 29 nov. 2026 à 22:00
                    - cell "2 000 F CFA" [ref=f5e463]
                    - cell "0 F CFA" [ref=f5e464]
                    - cell "—" [ref=f5e465]
                  - row [ref=f5e466]:
                    - cell [ref=f5e467]:
                      - link "CMD-261129-9B699E" [ref=f5e468] [cursor=pointer]:
                        - /url: /admin/orders/3609a5a3-4b56-489e-a074-d01d4147c918
                    - cell "Servie" [ref=f5e469]
                    - cell "—" [ref=f5e472]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e473]:
                      - generic [ref=f5e474]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e475]: Saloum Culture
                    - cell "Sur place" [ref=f5e476]
                    - cell "Awa Sarr" [ref=f5e477]
                    - cell [ref=f5e478]:
                      - time [ref=f5e479]: dim. 29 nov. 2026 à 22:00
                    - cell "3 000 F CFA" [ref=f5e480]
                    - cell "0 F CFA" [ref=f5e481]
                    - cell "—" [ref=f5e482]
                  - row [ref=f5e483]:
                    - cell [ref=f5e484]:
                      - link "CMD-261129-DDAA98" [ref=f5e485] [cursor=pointer]:
                        - /url: /admin/orders/19db60f6-98f5-401b-987d-5d443c6c2895
                    - cell "En route" [ref=f5e486]
                    - cell "—" [ref=f5e489]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e490]:
                      - generic [ref=f5e491]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e492]: Saloum Culture
                    - cell "Livraison" [ref=f5e493]
                    - cell "Awa Sarr" [ref=f5e494]
                    - cell [ref=f5e495]:
                      - time [ref=f5e496]: dim. 29 nov. 2026 à 22:00
                    - cell "10 500 F CFA" [ref=f5e497]
                    - cell "0 F CFA" [ref=f5e498]
                    - cell "—" [ref=f5e499]
                  - row [ref=f5e500]:
                    - cell [ref=f5e501]:
                      - link "CMD-261129-DF5B6A" [ref=f5e502] [cursor=pointer]:
                        - /url: /admin/orders/a4820253-e05e-4588-ae4e-1bef5fa230a8
                    - cell "Prête" [ref=f5e503]
                    - cell "—" [ref=f5e506]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e507]:
                      - generic [ref=f5e508]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e509]: Saloum Culture
                    - cell "Retrait" [ref=f5e510]
                    - cell "Awa Sarr" [ref=f5e511]
                    - cell [ref=f5e512]:
                      - time [ref=f5e513]: dim. 29 nov. 2026 à 22:00
                    - cell "7 000 F CFA" [ref=f5e514]
                    - cell "0 F CFA" [ref=f5e515]
                    - cell "—" [ref=f5e516]
                  - row [ref=f5e517]:
                    - cell [ref=f5e518]:
                      - link "CMD-261129-855659" [ref=f5e519] [cursor=pointer]:
                        - /url: /admin/orders/c81f4605-aa79-4071-9e3f-6f52795bc245
                    - cell "En préparation" [ref=f5e520]
                    - cell "—" [ref=f5e523]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e524]:
                      - generic [ref=f5e525]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e526]: Saloum Culture
                    - cell "Retrait" [ref=f5e527]
                    - cell "Awa Sarr" [ref=f5e528]
                    - cell [ref=f5e529]:
                      - time [ref=f5e530]: dim. 29 nov. 2026 à 22:00
                    - cell "4 000 F CFA" [ref=f5e531]
                    - cell "0 F CFA" [ref=f5e532]
                    - cell "—" [ref=f5e533]
                  - row [ref=f5e534]:
                    - cell [ref=f5e535]:
                      - link "CMD-261129-4E88CD" [ref=f5e536] [cursor=pointer]:
                        - /url: /admin/orders/a01b9a93-13cc-4f9a-b9ca-288954d52633
                    - cell "Acceptée" [ref=f5e537]
                    - cell "—" [ref=f5e540]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e541]:
                      - generic [ref=f5e542]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e543]: Saloum Culture
                    - cell "Sur place" [ref=f5e544]
                    - cell "Awa Sarr" [ref=f5e545]
                    - cell [ref=f5e546]:
                      - time [ref=f5e547]: dim. 29 nov. 2026 à 22:00
                    - cell "4 500 F CFA" [ref=f5e548]
                    - cell "0 F CFA" [ref=f5e549]
                    - cell "—" [ref=f5e550]
                  - row [ref=f5e551]:
                    - cell [ref=f5e552]:
                      - link "CMD-261129-FB33B2" [ref=f5e553] [cursor=pointer]:
                        - /url: /admin/orders/fd84a17e-88ff-421f-b01a-0555d0f354dc
                    - cell "Reçue" [ref=f5e554]
                    - cell "—" [ref=f5e557]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e558]:
                      - generic [ref=f5e559]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e560]: Saloum Culture
                    - cell "Sur place" [ref=f5e561]
                    - cell "Awa Sarr" [ref=f5e562]
                    - cell [ref=f5e563]:
                      - time [ref=f5e564]: dim. 29 nov. 2026 à 22:00
                    - cell "12 000 F CFA" [ref=f5e565]
                    - cell "0 F CFA" [ref=f5e566]
                    - cell "—" [ref=f5e567]
                  - row [ref=f5e568]:
                    - cell [ref=f5e569]:
                      - link "CMD-261129-FAC2C8" [ref=f5e570] [cursor=pointer]:
                        - /url: /admin/orders/f1dcabd7-6d9c-42f9-981a-d22f6ca02353
                    - cell "Reçue" [ref=f5e571]
                    - cell "—" [ref=f5e574]
                    - cell "Chez Fatou 473b27 Saloum Culture" [ref=f5e575]:
                      - generic [ref=f5e576]:
                        - text: Chez Fatou 473b27
                        - generic [ref=f5e577]: Saloum Culture
                    - cell "Retrait" [ref=f5e578]
                    - cell "Awa Sarr" [ref=f5e579]
                    - cell [ref=f5e580]:
                      - time [ref=f5e581]: dim. 29 nov. 2026 à 22:00
                    - cell "9 000 F CFA" [ref=f5e582]
                    - cell "0 F CFA" [ref=f5e583]
                    - cell "—" [ref=f5e584]
                  - row [ref=f5e585]:
                    - cell [ref=f5e586]:
                      - link "CMD-261129-D9F18F" [ref=f5e587] [cursor=pointer]:
                        - /url: /admin/orders/597e0137-f29a-458b-bd43-40196a300fae
                    - cell "Servie" [ref=f5e588]
                    - cell "—" [ref=f5e591]
                    - cell "Chez Fatou 3cafe5 Baobab Scène" [ref=f5e592]:
                      - generic [ref=f5e593]:
                        - text: Chez Fatou 3cafe5
                        - generic [ref=f5e594]: Baobab Scène
                    - cell "Sur place" [ref=f5e595]
                    - cell "Awa Sarr" [ref=f5e596]
                    - cell [ref=f5e597]:
                      - time [ref=f5e598]: sam. 28 nov. 2026 à 21:24
                    - cell "5 000 F CFA" [ref=f5e599]
                    - cell "0 F CFA" [ref=f5e600]
                    - cell "—" [ref=f5e601]
            - navigation "Pages de la liste des commandes" [ref=f5e602]:
              - button "Précédente" [disabled] [ref=f5e603]
              - paragraph [ref=f5e608]: Page 1 sur 4
              - button "Suivante" [ref=f5e609] [cursor=pointer]
  - alert [ref=f5e614]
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
      |                                                                                        ^ Error: contrôles responsive de adm-commandes (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```