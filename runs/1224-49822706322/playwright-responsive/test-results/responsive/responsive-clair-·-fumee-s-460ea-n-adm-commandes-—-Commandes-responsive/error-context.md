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
              - heading "Commandes" [level=1] [ref=f5e217]
              - paragraph [ref=f5e218]: "Toutes les commandes des établissements : suivez les étapes, annulez et remboursez, décidez après l’absence d’un client et répondez aux signalements."
            - link "Statistiques" [ref=f5e220] [cursor=pointer]:
              - /url: /admin/orders/stats
          - generic [ref=f5e225]:
            - group "Groupe de commandes" [ref=f5e226]:
              - button "À décider" [ref=f5e227] [cursor=pointer]
              - button "En cours" [ref=f5e228] [cursor=pointer]
              - button "Terminées" [ref=f5e229] [cursor=pointer]
              - button "Annulées" [ref=f5e230] [cursor=pointer]
              - button "Non payées" [ref=f5e231] [cursor=pointer]
              - button "Toutes" [pressed] [ref=f5e232] [cursor=pointer]
            - search [ref=f5e235]:
              - generic [ref=f5e236]:
                - generic [ref=f5e237]: Rechercher une commande
                - textbox "Rechercher une commande" [ref=f5e239]
                - paragraph [ref=f5e240]: Numéro de commande, nom de l’établissement ou de la partenaire.
              - button "Rechercher" [ref=f5e241] [cursor=pointer]
          - generic [ref=f5e247]:
            - paragraph [ref=f5e248]: 75 commandes
            - region "Commandes des établissements" [ref=f5e250]:
              - table [ref=f5e251]:
                - caption [ref=f5e252]: Commandes des établissements
                - rowgroup [ref=f5e253]:
                  - row [ref=f5e254]:
                    - columnheader "Commande" [ref=f5e255]
                    - columnheader "État" [ref=f5e256]
                    - columnheader "À suivre" [ref=f5e257]
                    - columnheader "Établissement" [ref=f5e258]
                    - columnheader "Remise" [ref=f5e259]
                    - columnheader "Client" [ref=f5e260]
                    - columnheader "Créée le" [ref=f5e261]
                    - columnheader "Total" [ref=f5e262]
                    - columnheader "Payé en ligne" [ref=f5e263]
                    - columnheader "Remboursé" [ref=f5e264]
                - rowgroup [ref=f5e265]:
                  - row [ref=f5e266]:
                    - cell [ref=f5e267]:
                      - link "CMD-261216-51672D" [ref=f5e268] [cursor=pointer]:
                        - /url: /admin/orders/1a73eec9-9630-490f-87e8-751c882bec01
                    - cell "Acceptée" [ref=f5e269]
                    - cell "—" [ref=f5e272]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e273]:
                      - generic [ref=f5e274]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e275]: Baobab Scène
                    - cell "Retrait" [ref=f5e276]
                    - cell "Awa Sarr" [ref=f5e277]
                    - cell [ref=f5e278]:
                      - time [ref=f5e279]: mer. 16 déc. 2026 à 14:52
                    - cell "10 500 F CFA" [ref=f5e280]
                    - cell "0 F CFA" [ref=f5e281]
                    - cell "—" [ref=f5e282]
                  - row [ref=f5e283]:
                    - cell [ref=f5e284]:
                      - link "CMD-261216-33EB08" [ref=f5e285] [cursor=pointer]:
                        - /url: /admin/orders/e41b1382-cf5b-489b-aba3-3ca96acf8ab9
                    - cell "En préparation" [ref=f5e286]
                    - cell "À décider Signalement" [ref=f5e289]:
                      - generic [ref=f5e290]:
                        - generic [ref=f5e291]: À décider
                        - generic [ref=f5e296]: Signalement
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e301]:
                      - generic [ref=f5e302]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e303]: Baobab Scène
                    - cell "Retrait" [ref=f5e304]
                    - cell "Awa Client" [ref=f5e305]
                    - cell [ref=f5e306]:
                      - time [ref=f5e307]: mer. 16 déc. 2026 à 14:52
                    - cell "4 500 F CFA" [ref=f5e308]
                    - cell "0 F CFA" [ref=f5e309]
                    - cell "—" [ref=f5e310]
                  - row [ref=f5e311]:
                    - cell [ref=f5e312]:
                      - link "CMD-261216-12DAC1" [ref=f5e313] [cursor=pointer]:
                        - /url: /admin/orders/8548b36f-3364-454b-b0e3-12ae304c7e02
                    - cell "En préparation" [ref=f5e314]
                    - cell "—" [ref=f5e317]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e318]:
                      - generic [ref=f5e319]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e320]: Baobab Scène
                    - cell "Retrait" [ref=f5e321]
                    - cell "Awa Client" [ref=f5e322]
                    - cell [ref=f5e323]:
                      - time [ref=f5e324]: mer. 16 déc. 2026 à 14:52
                    - cell "3 500 F CFA" [ref=f5e325]
                    - cell "0 F CFA" [ref=f5e326]
                    - cell "—" [ref=f5e327]
                  - row [ref=f5e328]:
                    - cell [ref=f5e329]:
                      - link "CMD-261216-8C213A" [ref=f5e330] [cursor=pointer]:
                        - /url: /admin/orders/46a06007-c453-4fa8-b2fc-4f3bc111a244
                    - cell "Reçue" [ref=f5e331]
                    - cell "—" [ref=f5e334]
                    - cell "Le Fromager 88e2ec Baobab Scène" [ref=f5e335]:
                      - generic [ref=f5e336]:
                        - text: Le Fromager 88e2ec
                        - generic [ref=f5e337]: Baobab Scène
                    - cell "Retrait" [ref=f5e338]
                    - cell "Awa Sarr" [ref=f5e339]
                    - cell [ref=f5e340]:
                      - time [ref=f5e341]: mer. 16 déc. 2026 à 14:52
                    - cell "3 000 F CFA" [ref=f5e342]
                    - cell "0 F CFA" [ref=f5e343]
                    - cell "—" [ref=f5e344]
                  - row [ref=f5e345]:
                    - cell [ref=f5e346]:
                      - link "CMD-261216-A10BE1" [ref=f5e347] [cursor=pointer]:
                        - /url: /admin/orders/1267359b-c941-4be6-bb59-7efbe078bc3b
                    - cell "Annulée par Event Village" [ref=f5e348]
                    - cell "—" [ref=f5e351]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e352]:
                      - generic [ref=f5e353]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e354]: Baobab Scène
                    - cell "Retrait" [ref=f5e355]
                    - cell "Awa Sarr" [ref=f5e356]
                    - cell [ref=f5e357]:
                      - time [ref=f5e358]: mer. 16 déc. 2026 à 14:52
                    - cell "4 500 F CFA" [ref=f5e359]
                    - cell "4 725 F CFA" [ref=f5e360]
                    - cell "4 725 F CFA" [ref=f5e361]
                  - row [ref=f5e362]:
                    - cell [ref=f5e363]:
                      - link "CMD-261216-A08465" [ref=f5e364] [cursor=pointer]:
                        - /url: /admin/orders/a9e0e464-9f5e-466c-af31-2c967d6806f8
                    - cell "Livrée" [ref=f5e365]
                    - cell "—" [ref=f5e368]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e369]:
                      - generic [ref=f5e370]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e371]: Baobab Scène
                    - cell "Livraison" [ref=f5e372]
                    - cell "Awa Sarr" [ref=f5e373]
                    - cell [ref=f5e374]:
                      - time [ref=f5e375]: mer. 16 déc. 2026 à 14:52
                    - cell "9 000 F CFA" [ref=f5e376]
                    - cell "0 F CFA" [ref=f5e377]
                    - cell "—" [ref=f5e378]
                  - row [ref=f5e379]:
                    - cell [ref=f5e380]:
                      - link "CMD-261216-61B319" [ref=f5e381] [cursor=pointer]:
                        - /url: /admin/orders/9f84f30f-5466-4250-a7d9-a7d359c34795
                    - cell "En route" [ref=f5e382]
                    - cell "—" [ref=f5e385]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e386]:
                      - generic [ref=f5e387]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e388]: Baobab Scène
                    - cell "Livraison" [ref=f5e389]
                    - cell "Awa Sarr" [ref=f5e390]
                    - cell [ref=f5e391]:
                      - time [ref=f5e392]: mer. 16 déc. 2026 à 14:52
                    - cell "4 500 F CFA" [ref=f5e393]
                    - cell "0 F CFA" [ref=f5e394]
                    - cell "—" [ref=f5e395]
                  - row [ref=f5e396]:
                    - cell [ref=f5e397]:
                      - link "CMD-261216-70C442" [ref=f5e398] [cursor=pointer]:
                        - /url: /admin/orders/e831c09a-663a-4a45-8554-0111188f136a
                    - cell "En route" [ref=f5e399]
                    - cell "À décider Client absent" [ref=f5e402]:
                      - generic [ref=f5e403]:
                        - generic [ref=f5e404]: À décider
                        - generic [ref=f5e409]: Client absent
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e417]:
                      - generic [ref=f5e418]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e419]: Baobab Scène
                    - cell "Livraison" [ref=f5e420]
                    - cell "Awa Sarr" [ref=f5e421]
                    - cell [ref=f5e422]:
                      - time [ref=f5e423]: mer. 16 déc. 2026 à 14:52
                    - cell "5 500 F CFA" [ref=f5e424]
                    - cell "5 775 F CFA" [ref=f5e425]
                    - cell "—" [ref=f5e426]
                  - row [ref=f5e427]:
                    - cell [ref=f5e428]:
                      - link "CMD-261216-202D0D" [ref=f5e429] [cursor=pointer]:
                        - /url: /admin/orders/ed8b6378-9a42-4d38-ae34-eee0ee733790
                    - cell "En route" [ref=f5e430]
                    - cell "Client absent" [ref=f5e433]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e443]:
                      - generic [ref=f5e444]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e445]: Baobab Scène
                    - cell "Livraison" [ref=f5e446]
                    - cell "Awa Sarr" [ref=f5e447]
                    - cell [ref=f5e448]:
                      - time [ref=f5e449]: mer. 16 déc. 2026 à 14:52
                    - cell "4 500 F CFA" [ref=f5e450]
                    - cell "0 F CFA" [ref=f5e451]
                    - cell "—" [ref=f5e452]
                  - row [ref=f5e453]:
                    - cell [ref=f5e454]:
                      - link "CMD-261216-3F55BA" [ref=f5e455] [cursor=pointer]:
                        - /url: /admin/orders/5696feae-9881-4221-ac1c-94b30401f5d4
                    - cell "En route" [ref=f5e456]
                    - cell "—" [ref=f5e459]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e460]:
                      - generic [ref=f5e461]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e462]: Baobab Scène
                    - cell "Livraison" [ref=f5e463]
                    - cell "Awa Sarr" [ref=f5e464]
                    - cell [ref=f5e465]:
                      - time [ref=f5e466]: mer. 16 déc. 2026 à 14:52
                    - cell "10 000 F CFA" [ref=f5e467]
                    - cell "0 F CFA" [ref=f5e468]
                    - cell "—" [ref=f5e469]
                  - row [ref=f5e470]:
                    - cell [ref=f5e471]:
                      - link "CMD-261216-9624E7" [ref=f5e472] [cursor=pointer]:
                        - /url: /admin/orders/5f2dde5e-c54d-489c-ae9d-4a9415cffce4
                    - cell "Prête" [ref=f5e473]
                    - cell "—" [ref=f5e476]
                    - cell "Le Baobab 88e2ec Baobab Scène" [ref=f5e477]:
                      - generic [ref=f5e478]:
                        - text: Le Baobab 88e2ec
                        - generic [ref=f5e479]: Baobab Scène
                    - cell "Livraison" [ref=f5e480]
                    - cell "Awa Sarr" [ref=f5e481]
                    - cell [ref=f5e482]:
                      - time [ref=f5e483]: mer. 16 déc. 2026 à 14:52
                    - cell "12 500 F CFA" [ref=f5e484]
                    - cell "0 F CFA" [ref=f5e485]
                    - cell "—" [ref=f5e486]
                  - row [ref=f5e487]:
                    - cell [ref=f5e488]:
                      - link "CMD-261216-80BA13" [ref=f5e489] [cursor=pointer]:
                        - /url: /admin/orders/700e9313-5f78-4c91-974d-ac0ec1a8ebf2
                    - cell "Servie" [ref=f5e490]
                    - cell "—" [ref=f5e493]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e494]:
                      - generic [ref=f5e495]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e496]: Saloum Culture
                    - cell "Sur place" [ref=f5e497]
                    - cell "Awa Sarr" [ref=f5e498]
                    - cell [ref=f5e499]:
                      - time [ref=f5e500]: mer. 16 déc. 2026 à 14:52
                    - cell "2 000 F CFA" [ref=f5e501]
                    - cell "0 F CFA" [ref=f5e502]
                    - cell "—" [ref=f5e503]
                  - row [ref=f5e504]:
                    - cell [ref=f5e505]:
                      - link "CMD-261216-59CA0E" [ref=f5e506] [cursor=pointer]:
                        - /url: /admin/orders/0208d1a9-6f99-4520-b952-2130c96c685e
                    - cell "Servie" [ref=f5e507]
                    - cell "—" [ref=f5e510]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e511]:
                      - generic [ref=f5e512]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e513]: Saloum Culture
                    - cell "Sur place" [ref=f5e514]
                    - cell "Awa Sarr" [ref=f5e515]
                    - cell [ref=f5e516]:
                      - time [ref=f5e517]: mer. 16 déc. 2026 à 14:52
                    - cell "3 000 F CFA" [ref=f5e518]
                    - cell "0 F CFA" [ref=f5e519]
                    - cell "—" [ref=f5e520]
                  - row [ref=f5e521]:
                    - cell [ref=f5e522]:
                      - link "CMD-261216-564349" [ref=f5e523] [cursor=pointer]:
                        - /url: /admin/orders/c1ad0b6f-2dce-447f-aed5-b2c9b50fe804
                    - cell "En route" [ref=f5e524]
                    - cell "—" [ref=f5e527]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e528]:
                      - generic [ref=f5e529]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e530]: Saloum Culture
                    - cell "Livraison" [ref=f5e531]
                    - cell "Awa Sarr" [ref=f5e532]
                    - cell [ref=f5e533]:
                      - time [ref=f5e534]: mer. 16 déc. 2026 à 14:52
                    - cell "10 500 F CFA" [ref=f5e535]
                    - cell "0 F CFA" [ref=f5e536]
                    - cell "—" [ref=f5e537]
                  - row [ref=f5e538]:
                    - cell [ref=f5e539]:
                      - link "CMD-261216-E6342F" [ref=f5e540] [cursor=pointer]:
                        - /url: /admin/orders/1647f171-f7b4-477a-b182-51c10bad5833
                    - cell "Prête" [ref=f5e541]
                    - cell "—" [ref=f5e544]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e545]:
                      - generic [ref=f5e546]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e547]: Saloum Culture
                    - cell "Retrait" [ref=f5e548]
                    - cell "Awa Sarr" [ref=f5e549]
                    - cell [ref=f5e550]:
                      - time [ref=f5e551]: mer. 16 déc. 2026 à 14:52
                    - cell "7 000 F CFA" [ref=f5e552]
                    - cell "0 F CFA" [ref=f5e553]
                    - cell "—" [ref=f5e554]
                  - row [ref=f5e555]:
                    - cell [ref=f5e556]:
                      - link "CMD-261216-10CB71" [ref=f5e557] [cursor=pointer]:
                        - /url: /admin/orders/b5118a21-630b-4c06-bfdb-31bd2ef50eff
                    - cell "En préparation" [ref=f5e558]
                    - cell "—" [ref=f5e561]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e562]:
                      - generic [ref=f5e563]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e564]: Saloum Culture
                    - cell "Retrait" [ref=f5e565]
                    - cell "Awa Sarr" [ref=f5e566]
                    - cell [ref=f5e567]:
                      - time [ref=f5e568]: mer. 16 déc. 2026 à 14:52
                    - cell "4 000 F CFA" [ref=f5e569]
                    - cell "0 F CFA" [ref=f5e570]
                    - cell "—" [ref=f5e571]
                  - row [ref=f5e572]:
                    - cell [ref=f5e573]:
                      - link "CMD-261216-B15425" [ref=f5e574] [cursor=pointer]:
                        - /url: /admin/orders/6dcfac85-ee4d-4016-ab22-998de2b7b654
                    - cell "Acceptée" [ref=f5e575]
                    - cell "—" [ref=f5e578]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e579]:
                      - generic [ref=f5e580]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e581]: Saloum Culture
                    - cell "Sur place" [ref=f5e582]
                    - cell "Awa Sarr" [ref=f5e583]
                    - cell [ref=f5e584]:
                      - time [ref=f5e585]: mer. 16 déc. 2026 à 14:52
                    - cell "4 500 F CFA" [ref=f5e586]
                    - cell "0 F CFA" [ref=f5e587]
                    - cell "—" [ref=f5e588]
                  - row [ref=f5e589]:
                    - cell [ref=f5e590]:
                      - link "CMD-261216-081EF6" [ref=f5e591] [cursor=pointer]:
                        - /url: /admin/orders/147344cb-ecea-4fa6-a0c7-b9989411d48e
                    - cell "Reçue" [ref=f5e592]
                    - cell "—" [ref=f5e595]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e596]:
                      - generic [ref=f5e597]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e598]: Saloum Culture
                    - cell "Sur place" [ref=f5e599]
                    - cell "Awa Sarr" [ref=f5e600]
                    - cell [ref=f5e601]:
                      - time [ref=f5e602]: mer. 16 déc. 2026 à 14:52
                    - cell "12 000 F CFA" [ref=f5e603]
                    - cell "0 F CFA" [ref=f5e604]
                    - cell "—" [ref=f5e605]
                  - row [ref=f5e606]:
                    - cell [ref=f5e607]:
                      - link "CMD-261216-7F393D" [ref=f5e608] [cursor=pointer]:
                        - /url: /admin/orders/11a59787-bf3e-45ed-87c6-b4ff778881cc
                    - cell "Reçue" [ref=f5e609]
                    - cell "—" [ref=f5e612]
                    - cell "Chez Fatou 30d357 Saloum Culture" [ref=f5e613]:
                      - generic [ref=f5e614]:
                        - text: Chez Fatou 30d357
                        - generic [ref=f5e615]: Saloum Culture
                    - cell "Retrait" [ref=f5e616]
                    - cell "Awa Sarr" [ref=f5e617]
                    - cell [ref=f5e618]:
                      - time [ref=f5e619]: mer. 16 déc. 2026 à 14:52
                    - cell "9 000 F CFA" [ref=f5e620]
                    - cell "0 F CFA" [ref=f5e621]
                    - cell "—" [ref=f5e622]
                  - row [ref=f5e623]:
                    - cell [ref=f5e624]:
                      - link "CMD-261216-3EEC10" [ref=f5e625] [cursor=pointer]:
                        - /url: /admin/orders/15ec644a-8063-412b-a80e-117e21165a92
                    - cell "Servie" [ref=f5e626]
                    - cell "—" [ref=f5e629]
                    - cell "Chez Fatou 222187 Baobab Scène" [ref=f5e630]:
                      - generic [ref=f5e631]:
                        - text: Chez Fatou 222187
                        - generic [ref=f5e632]: Baobab Scène
                    - cell "Sur place" [ref=f5e633]
                    - cell "Awa Sarr" [ref=f5e634]
                    - cell [ref=f5e635]:
                      - time [ref=f5e636]: mar. 15 déc. 2026 à 21:24
                    - cell "5 000 F CFA" [ref=f5e637]
                    - cell "0 F CFA" [ref=f5e638]
                    - cell "—" [ref=f5e639]
            - navigation "Pages de la liste des commandes" [ref=f5e640]:
              - button "Précédente" [disabled] [ref=f5e641]
              - paragraph [ref=f5e646]: Page 1 sur 4
              - button "Suivante" [ref=f5e647] [cursor=pointer]
  - alert [ref=f5e652]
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
      |                                                                                        ^ Error: contrôles responsive de adm-commandes (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```