# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-journal — Journal
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-journal (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "erreur d'hydratation sur adm-journal à 360 px : exception sur /admin/audit : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "erreur d'hydratation sur adm-journal à 390 px : exception sur /admin/audit : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
          - generic [ref=f5e177]:
            - link "Accueil de l’administration" [ref=f5e179] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f5e184]:
              - generic [ref=f5e185]:
                - heading "Journal" [level=1] [ref=f5e186]
                - paragraph [ref=f5e187]: "Les actions sensibles de l’administration : qui, quand, sur quoi. Les 100 plus récentes."
              - button "Actualiser" [ref=f5e189] [cursor=pointer]
          - generic [ref=f5e197]:
            - generic [ref=f5e198]:
              - generic [ref=f5e199]: Action
              - combobox "Action" [ref=f5e202] [cursor=pointer]:
                - option "Toutes les actions" [selected]
                - option "Compte suspendu ou réactivé"
                - option "Rôles du compte changés"
                - option "Droits d’un administrateur changés"
                - option "Partenaire validé, refusé, suspendu ou réactivé"
                - option "Événement modifié"
                - option "Versement marqué versé"
                - option "Versement constaté non versé"
                - option "Compte supprimé (données effacées)"
                - option "Tentative d’accès refusée"
            - generic [ref=f5e203]:
              - generic [ref=f5e204]: Objet
              - combobox "Objet" [ref=f5e207] [cursor=pointer]:
                - option "Tous les objets" [selected]
                - option "Compte"
                - option "Partenaire"
                - option "Événement"
                - option "Versement"
                - option "Paiement"
                - option "Réglage"
                - option "Droits"
                - option "Campagne"
                - option "À la une"
            - paragraph [ref=f5e208]: 100 entrées
          - region "Journal des actions" [ref=f5e210]:
            - table [ref=f5e211]:
              - caption [ref=f5e212]: Journal des actions
              - rowgroup [ref=f5e213]:
                - row [ref=f5e214]:
                  - columnheader "Date" [ref=f5e215]
                  - columnheader "Auteur" [ref=f5e216]
                  - columnheader "Rôle à l’action" [ref=f5e217]
                  - columnheader "Action" [ref=f5e218]
                  - columnheader "Objet" [ref=f5e219]
                  - columnheader "Détail" [ref=f5e220]
              - rowgroup [ref=f5e221]:
                - row [ref=f5e222]:
                  - cell [ref=f5e223]:
                    - time [ref=f5e224]: dim. 29 nov. 2026 à 22:05
                  - cell "Système" [ref=f5e225]
                  - cell "Automatique" [ref=f5e228]
                  - cell "Autre action" [ref=f5e229]
                  - cell "Paiement" [ref=f5e230]
                  - cell [ref=f5e231]:
                    - button "Examiner" [ref=f5e232] [cursor=pointer]
                - row [ref=f5e240]:
                  - cell [ref=f5e241]:
                    - time [ref=f5e242]: dim. 29 nov. 2026 à 22:05
                  - cell "Système" [ref=f5e243]
                  - cell "Automatique" [ref=f5e246]
                  - cell "Autre action" [ref=f5e247]
                  - cell "Paiement" [ref=f5e248]
                  - cell [ref=f5e249]:
                    - button "Examiner" [ref=f5e250] [cursor=pointer]
                - row [ref=f5e258]:
                  - cell [ref=f5e259]:
                    - time [ref=f5e260]: dim. 29 nov. 2026 à 22:05
                  - cell "Système" [ref=f5e261]
                  - cell "Automatique" [ref=f5e264]
                  - cell "Autre action" [ref=f5e265]
                  - cell "Paiement" [ref=f5e266]
                  - cell [ref=f5e267]:
                    - button "Examiner" [ref=f5e268] [cursor=pointer]
                - row [ref=f5e276]:
                  - cell [ref=f5e277]:
                    - time [ref=f5e278]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e279]
                  - cell "Automatique" [ref=f5e282]
                  - cell "Autre action" [ref=f5e283]
                  - cell "Autre" [ref=f5e284]
                  - cell [ref=f5e285]:
                    - button "Examiner" [ref=f5e286] [cursor=pointer]
                - row [ref=f5e294]:
                  - cell [ref=f5e295]:
                    - time [ref=f5e296]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e297]
                  - cell "Automatique" [ref=f5e300]
                  - cell "Autre action" [ref=f5e301]
                  - cell "Compte" [ref=f5e302]
                  - cell [ref=f5e303]:
                    - button "Examiner" [ref=f5e304] [cursor=pointer]
                - row [ref=f5e312]:
                  - cell [ref=f5e313]:
                    - time [ref=f5e314]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e315]
                  - cell "Automatique" [ref=f5e318]
                  - cell "Autre action" [ref=f5e319]
                  - cell "Autre" [ref=f5e320]
                  - cell [ref=f5e321]:
                    - button "Examiner" [ref=f5e322] [cursor=pointer]
                - row [ref=f5e330]:
                  - cell [ref=f5e331]:
                    - time [ref=f5e332]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e333]
                  - cell "Automatique" [ref=f5e336]
                  - cell "Autre action" [ref=f5e337]
                  - cell "Autre" [ref=f5e338]
                  - cell [ref=f5e339]:
                    - button "Examiner" [ref=f5e340] [cursor=pointer]
                - row [ref=f5e348]:
                  - cell [ref=f5e349]:
                    - time [ref=f5e350]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e351]
                  - cell "Automatique" [ref=f5e354]
                  - cell "Autre action" [ref=f5e355]
                  - cell "Compte" [ref=f5e356]
                  - cell [ref=f5e357]:
                    - button "Examiner" [ref=f5e358] [cursor=pointer]
                - row [ref=f5e366]:
                  - cell [ref=f5e367]:
                    - time [ref=f5e368]: dim. 29 nov. 2026 à 22:02
                  - cell "Système" [ref=f5e369]
                  - cell "Automatique" [ref=f5e372]
                  - cell "Autre action" [ref=f5e373]
                  - cell "Autre" [ref=f5e374]
                  - cell [ref=f5e375]:
                    - button "Examiner" [ref=f5e376] [cursor=pointer]
                - row [ref=f5e384]:
                  - cell [ref=f5e385]:
                    - time [ref=f5e386]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e387]
                  - cell "Automatique" [ref=f5e390]
                  - cell "Autre action" [ref=f5e391]
                  - cell "Autre" [ref=f5e392]
                  - cell [ref=f5e393]:
                    - button "Examiner" [ref=f5e394] [cursor=pointer]
                - row [ref=f5e402]:
                  - cell [ref=f5e403]:
                    - time [ref=f5e404]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e405]
                  - cell "Automatique" [ref=f5e408]
                  - cell "Autre action" [ref=f5e409]
                  - cell "Autre" [ref=f5e410]
                  - cell [ref=f5e411]:
                    - button "Examiner" [ref=f5e412] [cursor=pointer]
                - row [ref=f5e420]:
                  - cell [ref=f5e421]:
                    - time [ref=f5e422]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e423]
                  - cell "Automatique" [ref=f5e426]
                  - cell "Autre action" [ref=f5e427]
                  - cell "Autre" [ref=f5e428]
                  - cell [ref=f5e429]:
                    - button "Examiner" [ref=f5e430] [cursor=pointer]
                - row [ref=f5e438]:
                  - cell [ref=f5e439]:
                    - time [ref=f5e440]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e441]
                  - cell "Automatique" [ref=f5e444]
                  - cell "Autre action" [ref=f5e445]
                  - cell "Autre" [ref=f5e446]
                  - cell [ref=f5e447]:
                    - button "Examiner" [ref=f5e448] [cursor=pointer]
                - row [ref=f5e456]:
                  - cell [ref=f5e457]:
                    - time [ref=f5e458]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e459]
                  - cell "Automatique" [ref=f5e462]
                  - cell "Autre action" [ref=f5e463]
                  - cell "Autre" [ref=f5e464]
                  - cell [ref=f5e465]:
                    - button "Examiner" [ref=f5e466] [cursor=pointer]
                - row [ref=f5e474]:
                  - cell [ref=f5e475]:
                    - time [ref=f5e476]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e477]
                  - cell "Automatique" [ref=f5e480]
                  - cell "Autre action" [ref=f5e481]
                  - cell "Autre" [ref=f5e482]
                  - cell [ref=f5e483]:
                    - button "Examiner" [ref=f5e484] [cursor=pointer]
                - row [ref=f5e492]:
                  - cell [ref=f5e493]:
                    - time [ref=f5e494]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e495]
                  - cell "Automatique" [ref=f5e498]
                  - cell "Autre action" [ref=f5e499]
                  - cell "Autre" [ref=f5e500]
                  - cell [ref=f5e501]:
                    - button "Examiner" [ref=f5e502] [cursor=pointer]
                - row [ref=f5e510]:
                  - cell [ref=f5e511]:
                    - time [ref=f5e512]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e513]
                  - cell "Automatique" [ref=f5e516]
                  - cell "Autre action" [ref=f5e517]
                  - cell "Autre" [ref=f5e518]
                  - cell [ref=f5e519]:
                    - button "Examiner" [ref=f5e520] [cursor=pointer]
                - row [ref=f5e528]:
                  - cell [ref=f5e529]:
                    - time [ref=f5e530]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e531]':
                    - generic [ref=f5e532]:
                      - generic [ref=f5e533]: Mariama Ndiaye
                      - generic [ref=f5e534]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e535]
                  - cell "Autre action" [ref=f5e536]
                  - cell "Autre" [ref=f5e537]
                  - cell [ref=f5e538]:
                    - button "Examiner" [ref=f5e539] [cursor=pointer]
                - row [ref=f5e547]:
                  - cell [ref=f5e548]:
                    - time [ref=f5e549]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e550]':
                    - generic [ref=f5e551]:
                      - generic [ref=f5e552]: Mariama Ndiaye
                      - generic [ref=f5e553]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e554]
                  - cell "Autre action" [ref=f5e555]
                  - cell "Autre" [ref=f5e556]
                  - cell [ref=f5e557]:
                    - button "Examiner" [ref=f5e558] [cursor=pointer]
                - row [ref=f5e566]:
                  - cell [ref=f5e567]:
                    - time [ref=f5e568]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e569]':
                    - generic [ref=f5e570]:
                      - generic [ref=f5e571]: Awa Sarr
                      - generic [ref=f5e572]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e573]
                  - cell "Autre action" [ref=f5e574]
                  - cell "Autre" [ref=f5e575]
                  - cell [ref=f5e576]:
                    - button "Examiner" [ref=f5e577] [cursor=pointer]
                - row [ref=f5e585]:
                  - cell [ref=f5e586]:
                    - time [ref=f5e587]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e588]':
                    - generic [ref=f5e589]:
                      - generic [ref=f5e590]: Mariama Ndiaye
                      - generic [ref=f5e591]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e592]
                  - cell "Autre action" [ref=f5e593]
                  - cell "Autre" [ref=f5e594]
                  - cell [ref=f5e595]:
                    - button "Examiner" [ref=f5e596] [cursor=pointer]
                - row [ref=f5e604]:
                  - cell [ref=f5e605]:
                    - time [ref=f5e606]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e607]':
                    - generic [ref=f5e608]:
                      - generic [ref=f5e609]: Mariama Ndiaye
                      - generic [ref=f5e610]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e611]
                  - cell "Autre action" [ref=f5e612]
                  - cell "Autre" [ref=f5e613]
                  - cell [ref=f5e614]:
                    - button "Examiner" [ref=f5e615] [cursor=pointer]
                - row [ref=f5e623]:
                  - cell [ref=f5e624]:
                    - time [ref=f5e625]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e626]':
                    - generic [ref=f5e627]:
                      - generic [ref=f5e628]: Awa Sarr
                      - generic [ref=f5e629]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e630]
                  - cell "Autre action" [ref=f5e631]
                  - cell "Autre" [ref=f5e632]
                  - cell [ref=f5e633]:
                    - button "Examiner" [ref=f5e634] [cursor=pointer]
                - row [ref=f5e642]:
                  - cell [ref=f5e643]:
                    - time [ref=f5e644]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e645]':
                    - generic [ref=f5e646]:
                      - generic [ref=f5e647]: Mariama Ndiaye
                      - generic [ref=f5e648]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e649]
                  - cell "Autre action" [ref=f5e650]
                  - cell "Autre" [ref=f5e651]
                  - cell [ref=f5e652]:
                    - button "Examiner" [ref=f5e653] [cursor=pointer]
                - row [ref=f5e661]:
                  - cell [ref=f5e662]:
                    - time [ref=f5e663]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e664]':
                    - generic [ref=f5e665]:
                      - generic [ref=f5e666]: Mariama Ndiaye
                      - generic [ref=f5e667]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e668]
                  - cell "Autre action" [ref=f5e669]
                  - cell "Autre" [ref=f5e670]
                  - cell [ref=f5e671]:
                    - button "Examiner" [ref=f5e672] [cursor=pointer]
                - row [ref=f5e680]:
                  - cell [ref=f5e681]:
                    - time [ref=f5e682]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e683]':
                    - generic [ref=f5e684]:
                      - generic [ref=f5e685]: Awa Sarr
                      - generic [ref=f5e686]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e687]
                  - cell "Autre action" [ref=f5e688]
                  - cell "Autre" [ref=f5e689]
                  - cell [ref=f5e690]:
                    - button "Examiner" [ref=f5e691] [cursor=pointer]
                - row [ref=f5e699]:
                  - cell [ref=f5e700]:
                    - time [ref=f5e701]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e702]':
                    - generic [ref=f5e703]:
                      - generic [ref=f5e704]: Awa Sarr
                      - generic [ref=f5e705]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e706]
                  - cell "Autre action" [ref=f5e707]
                  - cell "Autre" [ref=f5e708]
                  - cell [ref=f5e709]:
                    - button "Examiner" [ref=f5e710] [cursor=pointer]
                - row [ref=f5e718]:
                  - cell [ref=f5e719]:
                    - time [ref=f5e720]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e721]':
                    - generic [ref=f5e722]:
                      - generic [ref=f5e723]: Awa Sarr
                      - generic [ref=f5e724]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e725]
                  - cell "Autre action" [ref=f5e726]
                  - cell "Autre" [ref=f5e727]
                  - cell [ref=f5e728]:
                    - button "Examiner" [ref=f5e729] [cursor=pointer]
                - row [ref=f5e737]:
                  - cell [ref=f5e738]:
                    - time [ref=f5e739]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e740]':
                    - generic [ref=f5e741]:
                      - generic [ref=f5e742]: Awa Sarr
                      - generic [ref=f5e743]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e744]
                  - cell "Autre action" [ref=f5e745]
                  - cell "Autre" [ref=f5e746]
                  - cell [ref=f5e747]:
                    - button "Examiner" [ref=f5e748] [cursor=pointer]
                - row [ref=f5e756]:
                  - cell [ref=f5e757]:
                    - time [ref=f5e758]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e759]':
                    - generic [ref=f5e760]:
                      - generic [ref=f5e761]: Mariama Ndiaye
                      - generic [ref=f5e762]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e763]
                  - cell "Autre action" [ref=f5e764]
                  - cell "Autre" [ref=f5e765]
                  - cell [ref=f5e766]:
                    - button "Examiner" [ref=f5e767] [cursor=pointer]
                - row [ref=f5e775]:
                  - cell [ref=f5e776]:
                    - time [ref=f5e777]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e778]':
                    - generic [ref=f5e779]:
                      - generic [ref=f5e780]: Mariama Ndiaye
                      - generic [ref=f5e781]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e782]
                  - cell "Autre action" [ref=f5e783]
                  - cell "Autre" [ref=f5e784]
                  - cell [ref=f5e785]:
                    - button "Examiner" [ref=f5e786] [cursor=pointer]
                - row [ref=f5e794]:
                  - cell [ref=f5e795]:
                    - time [ref=f5e796]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e797]':
                    - generic [ref=f5e798]:
                      - generic [ref=f5e799]: Awa Sarr
                      - generic [ref=f5e800]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e801]
                  - cell "Autre action" [ref=f5e802]
                  - cell "Autre" [ref=f5e803]
                  - cell [ref=f5e804]:
                    - button "Examiner" [ref=f5e805] [cursor=pointer]
                - row [ref=f5e813]:
                  - cell [ref=f5e814]:
                    - time [ref=f5e815]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e816]':
                    - generic [ref=f5e817]:
                      - generic [ref=f5e818]: Mariama Ndiaye
                      - generic [ref=f5e819]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e820]
                  - cell "Autre action" [ref=f5e821]
                  - cell "Autre" [ref=f5e822]
                  - cell [ref=f5e823]:
                    - button "Examiner" [ref=f5e824] [cursor=pointer]
                - row [ref=f5e832]:
                  - cell [ref=f5e833]:
                    - time [ref=f5e834]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e835]':
                    - generic [ref=f5e836]:
                      - generic [ref=f5e837]: Mariama Ndiaye
                      - generic [ref=f5e838]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e839]
                  - cell "Autre action" [ref=f5e840]
                  - cell "Autre" [ref=f5e841]
                  - cell [ref=f5e842]:
                    - button "Examiner" [ref=f5e843] [cursor=pointer]
                - row [ref=f5e851]:
                  - cell [ref=f5e852]:
                    - time [ref=f5e853]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e854]
                  - cell "Automatique" [ref=f5e857]
                  - cell "Autre action" [ref=f5e858]
                  - cell "Autre" [ref=f5e859]
                  - cell [ref=f5e860]:
                    - button "Examiner" [ref=f5e861] [cursor=pointer]
                - row [ref=f5e869]:
                  - cell [ref=f5e870]:
                    - time [ref=f5e871]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e872]
                  - cell "Automatique" [ref=f5e875]
                  - cell "Autre action" [ref=f5e876]
                  - cell "Paiement" [ref=f5e877]
                  - cell [ref=f5e878]:
                    - button "Examiner" [ref=f5e879] [cursor=pointer]
                - row [ref=f5e887]:
                  - cell [ref=f5e888]:
                    - time [ref=f5e889]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e890]
                  - cell "Automatique" [ref=f5e893]
                  - cell "Autre action" [ref=f5e894]
                  - cell "Paiement" [ref=f5e895]
                  - cell [ref=f5e896]:
                    - button "Examiner" [ref=f5e897] [cursor=pointer]
                - row [ref=f5e905]:
                  - cell [ref=f5e906]:
                    - time [ref=f5e907]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e908]':
                    - generic [ref=f5e909]:
                      - generic [ref=f5e910]: Awa Sarr
                      - generic [ref=f5e911]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e912]
                  - cell "Autre action" [ref=f5e913]
                  - cell "Autre" [ref=f5e914]
                  - cell [ref=f5e915]:
                    - button "Examiner" [ref=f5e916] [cursor=pointer]
                - row [ref=f5e924]:
                  - cell [ref=f5e925]:
                    - time [ref=f5e926]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e927]':
                    - generic [ref=f5e928]:
                      - generic [ref=f5e929]: Awa Sarr
                      - generic [ref=f5e930]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e931]
                  - cell "Autre action" [ref=f5e932]
                  - cell "Autre" [ref=f5e933]
                  - cell [ref=f5e934]:
                    - button "Examiner" [ref=f5e935] [cursor=pointer]
                - row [ref=f5e943]:
                  - cell [ref=f5e944]:
                    - time [ref=f5e945]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e946]':
                    - generic [ref=f5e947]:
                      - generic [ref=f5e948]: Mariama Ndiaye
                      - generic [ref=f5e949]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e950]
                  - cell "Autre action" [ref=f5e951]
                  - cell "Autre" [ref=f5e952]
                  - cell [ref=f5e953]:
                    - button "Examiner" [ref=f5e954] [cursor=pointer]
                - row [ref=f5e962]:
                  - cell [ref=f5e963]:
                    - time [ref=f5e964]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e965]':
                    - generic [ref=f5e966]:
                      - generic [ref=f5e967]: Mariama Ndiaye
                      - generic [ref=f5e968]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e969]
                  - cell "Autre action" [ref=f5e970]
                  - cell "Autre" [ref=f5e971]
                  - cell [ref=f5e972]:
                    - button "Examiner" [ref=f5e973] [cursor=pointer]
                - row [ref=f5e981]:
                  - cell [ref=f5e982]:
                    - time [ref=f5e983]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e984]':
                    - generic [ref=f5e985]:
                      - generic [ref=f5e986]: Awa Sarr
                      - generic [ref=f5e987]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e988]
                  - cell "Autre action" [ref=f5e989]
                  - cell "Autre" [ref=f5e990]
                  - cell [ref=f5e991]:
                    - button "Examiner" [ref=f5e992] [cursor=pointer]
                - row [ref=f5e1000]:
                  - cell [ref=f5e1001]:
                    - time [ref=f5e1002]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1003]':
                    - generic [ref=f5e1004]:
                      - generic [ref=f5e1005]: Mariama Ndiaye
                      - generic [ref=f5e1006]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1007]
                  - cell "Autre action" [ref=f5e1008]
                  - cell "Autre" [ref=f5e1009]
                  - cell [ref=f5e1010]:
                    - button "Examiner" [ref=f5e1011] [cursor=pointer]
                - row [ref=f5e1019]:
                  - cell [ref=f5e1020]:
                    - time [ref=f5e1021]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1022]':
                    - generic [ref=f5e1023]:
                      - generic [ref=f5e1024]: Mariama Ndiaye
                      - generic [ref=f5e1025]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1026]
                  - cell "Autre action" [ref=f5e1027]
                  - cell "Autre" [ref=f5e1028]
                  - cell [ref=f5e1029]:
                    - button "Examiner" [ref=f5e1030] [cursor=pointer]
                - row [ref=f5e1038]:
                  - cell [ref=f5e1039]:
                    - time [ref=f5e1040]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1041]
                  - cell "Automatique" [ref=f5e1044]
                  - cell "Autre action" [ref=f5e1045]
                  - cell "Paiement" [ref=f5e1046]
                  - cell [ref=f5e1047]:
                    - button "Examiner" [ref=f5e1048] [cursor=pointer]
                - row [ref=f5e1056]:
                  - cell [ref=f5e1057]:
                    - time [ref=f5e1058]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1059]
                  - cell "Automatique" [ref=f5e1062]
                  - cell "Autre action" [ref=f5e1063]
                  - cell "Autre" [ref=f5e1064]
                  - cell [ref=f5e1065]:
                    - button "Examiner" [ref=f5e1066] [cursor=pointer]
                - row [ref=f5e1074]:
                  - cell [ref=f5e1075]:
                    - time [ref=f5e1076]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1077]
                  - cell "Automatique" [ref=f5e1080]
                  - cell "Autre action" [ref=f5e1081]
                  - cell "Paiement" [ref=f5e1082]
                  - cell [ref=f5e1083]:
                    - button "Examiner" [ref=f5e1084] [cursor=pointer]
                - row [ref=f5e1092]:
                  - cell [ref=f5e1093]:
                    - time [ref=f5e1094]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1095]':
                    - generic [ref=f5e1096]:
                      - generic [ref=f5e1097]: Awa Sarr
                      - generic [ref=f5e1098]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1099]
                  - cell "Autre action" [ref=f5e1100]
                  - cell "Autre" [ref=f5e1101]
                  - cell [ref=f5e1102]:
                    - button "Examiner" [ref=f5e1103] [cursor=pointer]
                - row [ref=f5e1111]:
                  - cell [ref=f5e1112]:
                    - time [ref=f5e1113]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1114]':
                    - generic [ref=f5e1115]:
                      - generic [ref=f5e1116]: Awa Sarr
                      - generic [ref=f5e1117]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1118]
                  - cell "Autre action" [ref=f5e1119]
                  - cell "Autre" [ref=f5e1120]
                  - cell [ref=f5e1121]:
                    - button "Examiner" [ref=f5e1122] [cursor=pointer]
                - row [ref=f5e1130]:
                  - cell [ref=f5e1131]:
                    - time [ref=f5e1132]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1133]':
                    - generic [ref=f5e1134]:
                      - generic [ref=f5e1135]: Mariama Ndiaye
                      - generic [ref=f5e1136]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1137]
                  - cell "Autre action" [ref=f5e1138]
                  - cell "Autre" [ref=f5e1139]
                  - cell [ref=f5e1140]:
                    - button "Examiner" [ref=f5e1141] [cursor=pointer]
                - row [ref=f5e1149]:
                  - cell [ref=f5e1150]:
                    - time [ref=f5e1151]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1152]':
                    - generic [ref=f5e1153]:
                      - generic [ref=f5e1154]: Mariama Ndiaye
                      - generic [ref=f5e1155]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1156]
                  - cell "Autre action" [ref=f5e1157]
                  - cell "Autre" [ref=f5e1158]
                  - cell [ref=f5e1159]:
                    - button "Examiner" [ref=f5e1160] [cursor=pointer]
                - row [ref=f5e1168]:
                  - cell [ref=f5e1169]:
                    - time [ref=f5e1170]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1171]':
                    - generic [ref=f5e1172]:
                      - generic [ref=f5e1173]: Awa Sarr
                      - generic [ref=f5e1174]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1175]
                  - cell "Autre action" [ref=f5e1176]
                  - cell "Autre" [ref=f5e1177]
                  - cell [ref=f5e1178]:
                    - button "Examiner" [ref=f5e1179] [cursor=pointer]
                - row [ref=f5e1187]:
                  - cell [ref=f5e1188]:
                    - time [ref=f5e1189]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1190]':
                    - generic [ref=f5e1191]:
                      - generic [ref=f5e1192]: Mariama Ndiaye
                      - generic [ref=f5e1193]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1194]
                  - cell "Autre action" [ref=f5e1195]
                  - cell "Autre" [ref=f5e1196]
                  - cell [ref=f5e1197]:
                    - button "Examiner" [ref=f5e1198] [cursor=pointer]
                - row [ref=f5e1206]:
                  - cell [ref=f5e1207]:
                    - time [ref=f5e1208]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1209]':
                    - generic [ref=f5e1210]:
                      - generic [ref=f5e1211]: Mariama Ndiaye
                      - generic [ref=f5e1212]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1213]
                  - cell "Autre action" [ref=f5e1214]
                  - cell "Autre" [ref=f5e1215]
                  - cell [ref=f5e1216]:
                    - button "Examiner" [ref=f5e1217] [cursor=pointer]
                - row [ref=f5e1225]:
                  - cell [ref=f5e1226]:
                    - time [ref=f5e1227]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1228]
                  - cell "Automatique" [ref=f5e1231]
                  - cell "Autre action" [ref=f5e1232]
                  - cell "Paiement" [ref=f5e1233]
                  - cell [ref=f5e1234]:
                    - button "Examiner" [ref=f5e1235] [cursor=pointer]
                - row [ref=f5e1243]:
                  - cell [ref=f5e1244]:
                    - time [ref=f5e1245]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1246]
                  - cell "Automatique" [ref=f5e1249]
                  - cell "Autre action" [ref=f5e1250]
                  - cell "Autre" [ref=f5e1251]
                  - cell [ref=f5e1252]:
                    - button "Examiner" [ref=f5e1253] [cursor=pointer]
                - row [ref=f5e1261]:
                  - cell [ref=f5e1262]:
                    - time [ref=f5e1263]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1264]
                  - cell "Automatique" [ref=f5e1267]
                  - cell "Autre action" [ref=f5e1268]
                  - cell "Paiement" [ref=f5e1269]
                  - cell [ref=f5e1270]:
                    - button "Examiner" [ref=f5e1271] [cursor=pointer]
                - row [ref=f5e1279]:
                  - cell [ref=f5e1280]:
                    - time [ref=f5e1281]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1282]':
                    - generic [ref=f5e1283]:
                      - generic [ref=f5e1284]: Awa Sarr
                      - generic [ref=f5e1285]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1286]
                  - cell "Autre action" [ref=f5e1287]
                  - cell "Autre" [ref=f5e1288]
                  - cell [ref=f5e1289]:
                    - button "Examiner" [ref=f5e1290] [cursor=pointer]
                - row [ref=f5e1298]:
                  - cell [ref=f5e1299]:
                    - time [ref=f5e1300]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1301]':
                    - generic [ref=f5e1302]:
                      - generic [ref=f5e1303]: Awa Sarr
                      - generic [ref=f5e1304]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1305]
                  - cell "Autre action" [ref=f5e1306]
                  - cell "Autre" [ref=f5e1307]
                  - cell [ref=f5e1308]:
                    - button "Examiner" [ref=f5e1309] [cursor=pointer]
                - row [ref=f5e1317]:
                  - cell [ref=f5e1318]:
                    - time [ref=f5e1319]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1320]':
                    - generic [ref=f5e1321]:
                      - generic [ref=f5e1322]: Mariama Ndiaye
                      - generic [ref=f5e1323]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1324]
                  - cell "Autre action" [ref=f5e1325]
                  - cell "Autre" [ref=f5e1326]
                  - cell [ref=f5e1327]:
                    - button "Examiner" [ref=f5e1328] [cursor=pointer]
                - row [ref=f5e1336]:
                  - cell [ref=f5e1337]:
                    - time [ref=f5e1338]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1339]':
                    - generic [ref=f5e1340]:
                      - generic [ref=f5e1341]: Mariama Ndiaye
                      - generic [ref=f5e1342]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1343]
                  - cell "Autre action" [ref=f5e1344]
                  - cell "Autre" [ref=f5e1345]
                  - cell [ref=f5e1346]:
                    - button "Examiner" [ref=f5e1347] [cursor=pointer]
                - row [ref=f5e1355]:
                  - cell [ref=f5e1356]:
                    - time [ref=f5e1357]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1358]':
                    - generic [ref=f5e1359]:
                      - generic [ref=f5e1360]: Awa Sarr
                      - generic [ref=f5e1361]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1362]
                  - cell "Autre action" [ref=f5e1363]
                  - cell "Autre" [ref=f5e1364]
                  - cell [ref=f5e1365]:
                    - button "Examiner" [ref=f5e1366] [cursor=pointer]
                - row [ref=f5e1374]:
                  - cell [ref=f5e1375]:
                    - time [ref=f5e1376]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1377]':
                    - generic [ref=f5e1378]:
                      - generic [ref=f5e1379]: Mariama Ndiaye
                      - generic [ref=f5e1380]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1381]
                  - cell "Autre action" [ref=f5e1382]
                  - cell "Autre" [ref=f5e1383]
                  - cell [ref=f5e1384]:
                    - button "Examiner" [ref=f5e1385] [cursor=pointer]
                - row [ref=f5e1393]:
                  - cell [ref=f5e1394]:
                    - time [ref=f5e1395]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1396]':
                    - generic [ref=f5e1397]:
                      - generic [ref=f5e1398]: Mariama Ndiaye
                      - generic [ref=f5e1399]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1400]
                  - cell "Autre action" [ref=f5e1401]
                  - cell "Autre" [ref=f5e1402]
                  - cell [ref=f5e1403]:
                    - button "Examiner" [ref=f5e1404] [cursor=pointer]
                - row [ref=f5e1412]:
                  - cell [ref=f5e1413]:
                    - time [ref=f5e1414]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1415]
                  - cell "Automatique" [ref=f5e1418]
                  - cell "Autre action" [ref=f5e1419]
                  - cell "Paiement" [ref=f5e1420]
                  - cell [ref=f5e1421]:
                    - button "Examiner" [ref=f5e1422] [cursor=pointer]
                - row [ref=f5e1430]:
                  - cell [ref=f5e1431]:
                    - time [ref=f5e1432]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1433]
                  - cell "Automatique" [ref=f5e1436]
                  - cell "Autre action" [ref=f5e1437]
                  - cell "Autre" [ref=f5e1438]
                  - cell [ref=f5e1439]:
                    - button "Examiner" [ref=f5e1440] [cursor=pointer]
                - row [ref=f5e1448]:
                  - cell [ref=f5e1449]:
                    - time [ref=f5e1450]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1451]
                  - cell "Automatique" [ref=f5e1454]
                  - cell "Autre action" [ref=f5e1455]
                  - cell "Paiement" [ref=f5e1456]
                  - cell [ref=f5e1457]:
                    - button "Examiner" [ref=f5e1458] [cursor=pointer]
                - row [ref=f5e1466]:
                  - cell [ref=f5e1467]:
                    - time [ref=f5e1468]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1469]':
                    - generic [ref=f5e1470]:
                      - generic [ref=f5e1471]: Awa Sarr
                      - generic [ref=f5e1472]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1473]
                  - cell "Autre action" [ref=f5e1474]
                  - cell "Autre" [ref=f5e1475]
                  - cell [ref=f5e1476]:
                    - button "Examiner" [ref=f5e1477] [cursor=pointer]
                - row [ref=f5e1485]:
                  - cell [ref=f5e1486]:
                    - time [ref=f5e1487]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1488]':
                    - generic [ref=f5e1489]:
                      - generic [ref=f5e1490]: Awa Sarr
                      - generic [ref=f5e1491]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1492]
                  - cell "Autre action" [ref=f5e1493]
                  - cell "Autre" [ref=f5e1494]
                  - cell [ref=f5e1495]:
                    - button "Examiner" [ref=f5e1496] [cursor=pointer]
                - row [ref=f5e1504]:
                  - cell [ref=f5e1505]:
                    - time [ref=f5e1506]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1507]':
                    - generic [ref=f5e1508]:
                      - generic [ref=f5e1509]: Mariama Ndiaye
                      - generic [ref=f5e1510]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1511]
                  - cell "Autre action" [ref=f5e1512]
                  - cell "Autre" [ref=f5e1513]
                  - cell [ref=f5e1514]:
                    - button "Examiner" [ref=f5e1515] [cursor=pointer]
                - row [ref=f5e1523]:
                  - cell [ref=f5e1524]:
                    - time [ref=f5e1525]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1526]':
                    - generic [ref=f5e1527]:
                      - generic [ref=f5e1528]: Mariama Ndiaye
                      - generic [ref=f5e1529]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1530]
                  - cell "Autre action" [ref=f5e1531]
                  - cell "Autre" [ref=f5e1532]
                  - cell [ref=f5e1533]:
                    - button "Examiner" [ref=f5e1534] [cursor=pointer]
                - row [ref=f5e1542]:
                  - cell [ref=f5e1543]:
                    - time [ref=f5e1544]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1545]
                  - cell "Automatique" [ref=f5e1548]
                  - cell "Autre action" [ref=f5e1549]
                  - cell "Paiement" [ref=f5e1550]
                  - cell [ref=f5e1551]:
                    - button "Examiner" [ref=f5e1552] [cursor=pointer]
                - row [ref=f5e1560]:
                  - cell [ref=f5e1561]:
                    - time [ref=f5e1562]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1563]
                  - cell "Automatique" [ref=f5e1566]
                  - cell "Autre action" [ref=f5e1567]
                  - cell "Autre" [ref=f5e1568]
                  - cell [ref=f5e1569]:
                    - button "Examiner" [ref=f5e1570] [cursor=pointer]
                - row [ref=f5e1578]:
                  - cell [ref=f5e1579]:
                    - time [ref=f5e1580]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1581]
                  - cell "Automatique" [ref=f5e1584]
                  - cell "Autre action" [ref=f5e1585]
                  - cell "Paiement" [ref=f5e1586]
                  - cell [ref=f5e1587]:
                    - button "Examiner" [ref=f5e1588] [cursor=pointer]
                - row [ref=f5e1596]:
                  - cell [ref=f5e1597]:
                    - time [ref=f5e1598]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1599]':
                    - generic [ref=f5e1600]:
                      - generic [ref=f5e1601]: Awa Sarr
                      - generic [ref=f5e1602]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1603]
                  - cell "Autre action" [ref=f5e1604]
                  - cell "Autre" [ref=f5e1605]
                  - cell [ref=f5e1606]:
                    - button "Examiner" [ref=f5e1607] [cursor=pointer]
                - row [ref=f5e1615]:
                  - cell [ref=f5e1616]:
                    - time [ref=f5e1617]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1618]':
                    - generic [ref=f5e1619]:
                      - generic [ref=f5e1620]: Awa Sarr
                      - generic [ref=f5e1621]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1622]
                  - cell "Autre action" [ref=f5e1623]
                  - cell "Autre" [ref=f5e1624]
                  - cell [ref=f5e1625]:
                    - button "Examiner" [ref=f5e1626] [cursor=pointer]
                - row [ref=f5e1634]:
                  - cell [ref=f5e1635]:
                    - time [ref=f5e1636]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1637]
                  - cell "Automatique" [ref=f5e1640]
                  - cell "Autre action" [ref=f5e1641]
                  - cell "Versement" [ref=f5e1642]
                  - cell [ref=f5e1643]:
                    - button "Examiner" [ref=f5e1644] [cursor=pointer]
                - row [ref=f5e1652]:
                  - cell [ref=f5e1653]:
                    - time [ref=f5e1654]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1655]
                  - cell "Automatique" [ref=f5e1658]
                  - cell "Autre action" [ref=f5e1659]
                  - cell "Autre" [ref=f5e1660]
                  - cell [ref=f5e1661]:
                    - button "Examiner" [ref=f5e1662] [cursor=pointer]
                - row [ref=f5e1670]:
                  - cell [ref=f5e1671]:
                    - time [ref=f5e1672]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1673]
                  - cell "Automatique" [ref=f5e1676]
                  - cell "Autre action" [ref=f5e1677]
                  - cell "Autre" [ref=f5e1678]
                  - cell [ref=f5e1679]:
                    - button "Examiner" [ref=f5e1680] [cursor=pointer]
                - row [ref=f5e1688]:
                  - cell [ref=f5e1689]:
                    - time [ref=f5e1690]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1691]
                  - cell "Automatique" [ref=f5e1694]
                  - cell "Autre action" [ref=f5e1695]
                  - cell "Paiement" [ref=f5e1696]
                  - cell [ref=f5e1697]:
                    - button "Examiner" [ref=f5e1698] [cursor=pointer]
                - row [ref=f5e1706]:
                  - cell [ref=f5e1707]:
                    - time [ref=f5e1708]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1709]':
                    - generic [ref=f5e1710]:
                      - generic [ref=f5e1711]: Awa Sarr
                      - generic [ref=f5e1712]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1713]
                  - cell "Autre action" [ref=f5e1714]
                  - cell "Autre" [ref=f5e1715]
                  - cell [ref=f5e1716]:
                    - button "Examiner" [ref=f5e1717] [cursor=pointer]
                - row [ref=f5e1725]:
                  - cell [ref=f5e1726]:
                    - time [ref=f5e1727]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1728]
                  - cell "Automatique" [ref=f5e1731]
                  - cell "Autre action" [ref=f5e1732]
                  - cell "Paiement" [ref=f5e1733]
                  - cell [ref=f5e1734]:
                    - button "Examiner" [ref=f5e1735] [cursor=pointer]
                - row [ref=f5e1743]:
                  - cell [ref=f5e1744]:
                    - time [ref=f5e1745]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1746]
                  - cell "Automatique" [ref=f5e1749]
                  - cell "Autre action" [ref=f5e1750]
                  - cell "Autre" [ref=f5e1751]
                  - cell [ref=f5e1752]:
                    - button "Examiner" [ref=f5e1753] [cursor=pointer]
                - row [ref=f5e1761]:
                  - cell [ref=f5e1762]:
                    - time [ref=f5e1763]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e1764]
                  - cell "Automatique" [ref=f5e1767]
                  - cell "Autre action" [ref=f5e1768]
                  - cell "Paiement" [ref=f5e1769]
                  - cell [ref=f5e1770]:
                    - button "Examiner" [ref=f5e1771] [cursor=pointer]
                - row [ref=f5e1779]:
                  - cell [ref=f5e1780]:
                    - time [ref=f5e1781]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1782]':
                    - generic [ref=f5e1783]:
                      - generic [ref=f5e1784]: Awa Sarr
                      - generic [ref=f5e1785]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1786]
                  - cell "Autre action" [ref=f5e1787]
                  - cell "Autre" [ref=f5e1788]
                  - cell [ref=f5e1789]:
                    - button "Examiner" [ref=f5e1790] [cursor=pointer]
                - row [ref=f5e1798]:
                  - cell [ref=f5e1799]:
                    - time [ref=f5e1800]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1801]':
                    - generic [ref=f5e1802]:
                      - generic [ref=f5e1803]: Awa Sarr
                      - generic [ref=f5e1804]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1805]
                  - cell "Autre action" [ref=f5e1806]
                  - cell "Autre" [ref=f5e1807]
                  - cell [ref=f5e1808]:
                    - button "Examiner" [ref=f5e1809] [cursor=pointer]
                - row [ref=f5e1817]:
                  - cell [ref=f5e1818]:
                    - time [ref=f5e1819]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1820]':
                    - generic [ref=f5e1821]:
                      - generic [ref=f5e1822]: Awa Sarr
                      - generic [ref=f5e1823]: "Aujourd’hui : Client"
                  - cell "Rôle inconnu" [ref=f5e1824]
                  - cell "Autre action" [ref=f5e1825]
                  - cell "Autre" [ref=f5e1826]
                  - cell [ref=f5e1827]:
                    - button "Examiner" [ref=f5e1828] [cursor=pointer]
                - row [ref=f5e1836]:
                  - cell [ref=f5e1837]:
                    - time [ref=f5e1838]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1839]':
                    - generic [ref=f5e1840]:
                      - generic [ref=f5e1841]: Awa Sarr
                      - generic [ref=f5e1842]: "Aujourd’hui : Client"
                  - cell "Rôle inconnu" [ref=f5e1843]
                  - cell "Autre action" [ref=f5e1844]
                  - cell "Autre" [ref=f5e1845]
                  - cell [ref=f5e1846]:
                    - button "Examiner" [ref=f5e1847] [cursor=pointer]
                - row [ref=f5e1855]:
                  - cell [ref=f5e1856]:
                    - time [ref=f5e1857]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1858]':
                    - generic [ref=f5e1859]:
                      - generic [ref=f5e1860]: Mariama Ndiaye
                      - generic [ref=f5e1861]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1862]
                  - cell "Autre action" [ref=f5e1863]
                  - cell "Autre" [ref=f5e1864]
                  - cell [ref=f5e1865]:
                    - button "Examiner" [ref=f5e1866] [cursor=pointer]
                - row [ref=f5e1874]:
                  - cell [ref=f5e1875]:
                    - time [ref=f5e1876]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1877]':
                    - generic [ref=f5e1878]:
                      - generic [ref=f5e1879]: Mariama Ndiaye
                      - generic [ref=f5e1880]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1881]
                  - cell "Autre action" [ref=f5e1882]
                  - cell "Autre" [ref=f5e1883]
                  - cell [ref=f5e1884]:
                    - button "Examiner" [ref=f5e1885] [cursor=pointer]
                - row [ref=f5e1893]:
                  - cell [ref=f5e1894]:
                    - time [ref=f5e1895]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1896]':
                    - generic [ref=f5e1897]:
                      - generic [ref=f5e1898]: Awa Sarr
                      - generic [ref=f5e1899]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1900]
                  - cell "Autre action" [ref=f5e1901]
                  - cell "Autre" [ref=f5e1902]
                  - cell [ref=f5e1903]:
                    - button "Examiner" [ref=f5e1904] [cursor=pointer]
                - row [ref=f5e1912]:
                  - cell [ref=f5e1913]:
                    - time [ref=f5e1914]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1915]':
                    - generic [ref=f5e1916]:
                      - generic [ref=f5e1917]: Mariama Ndiaye
                      - generic [ref=f5e1918]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1919]
                  - cell "Autre action" [ref=f5e1920]
                  - cell "Autre" [ref=f5e1921]
                  - cell [ref=f5e1922]:
                    - button "Examiner" [ref=f5e1923] [cursor=pointer]
                - row [ref=f5e1931]:
                  - cell [ref=f5e1932]:
                    - time [ref=f5e1933]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1934]':
                    - generic [ref=f5e1935]:
                      - generic [ref=f5e1936]: Mariama Ndiaye
                      - generic [ref=f5e1937]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1938]
                  - cell "Autre action" [ref=f5e1939]
                  - cell "Autre" [ref=f5e1940]
                  - cell [ref=f5e1941]:
                    - button "Examiner" [ref=f5e1942] [cursor=pointer]
                - row [ref=f5e1950]:
                  - cell [ref=f5e1951]:
                    - time [ref=f5e1952]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1953]':
                    - generic [ref=f5e1954]:
                      - generic [ref=f5e1955]: Awa Sarr
                      - generic [ref=f5e1956]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1957]
                  - cell "Autre action" [ref=f5e1958]
                  - cell "Autre" [ref=f5e1959]
                  - cell [ref=f5e1960]:
                    - button "Examiner" [ref=f5e1961] [cursor=pointer]
                - row [ref=f5e1969]:
                  - cell [ref=f5e1970]:
                    - time [ref=f5e1971]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1972]':
                    - generic [ref=f5e1973]:
                      - generic [ref=f5e1974]: Mariama Ndiaye
                      - generic [ref=f5e1975]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1976]
                  - cell "Autre action" [ref=f5e1977]
                  - cell "Autre" [ref=f5e1978]
                  - cell [ref=f5e1979]:
                    - button "Examiner" [ref=f5e1980] [cursor=pointer]
                - row [ref=f5e1988]:
                  - cell [ref=f5e1989]:
                    - time [ref=f5e1990]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1991]':
                    - generic [ref=f5e1992]:
                      - generic [ref=f5e1993]: Mariama Ndiaye
                      - generic [ref=f5e1994]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1995]
                  - cell "Autre action" [ref=f5e1996]
                  - cell "Autre" [ref=f5e1997]
                  - cell [ref=f5e1998]:
                    - button "Examiner" [ref=f5e1999] [cursor=pointer]
                - row [ref=f5e2007]:
                  - cell [ref=f5e2008]:
                    - time [ref=f5e2009]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e2010]
                  - cell "Automatique" [ref=f5e2013]
                  - cell "Autre action" [ref=f5e2014]
                  - cell "Paiement" [ref=f5e2015]
                  - cell [ref=f5e2016]:
                    - button "Examiner" [ref=f5e2017] [cursor=pointer]
                - row [ref=f5e2025]:
                  - cell [ref=f5e2026]:
                    - time [ref=f5e2027]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e2028]
                  - cell "Automatique" [ref=f5e2031]
                  - cell "Autre action" [ref=f5e2032]
                  - cell "Autre" [ref=f5e2033]
                  - cell [ref=f5e2034]:
                    - button "Examiner" [ref=f5e2035] [cursor=pointer]
                - row [ref=f5e2043]:
                  - cell [ref=f5e2044]:
                    - time [ref=f5e2045]: dim. 29 nov. 2026 à 22:01
                  - cell "Système" [ref=f5e2046]
                  - cell "Automatique" [ref=f5e2049]
                  - cell "Autre action" [ref=f5e2050]
                  - cell "Paiement" [ref=f5e2051]
                  - cell [ref=f5e2052]:
                    - button "Examiner" [ref=f5e2053] [cursor=pointer]
                - row [ref=f5e2061]:
                  - cell [ref=f5e2062]:
                    - time [ref=f5e2063]: dim. 29 nov. 2026 à 22:01
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e2064]':
                    - generic [ref=f5e2065]:
                      - generic [ref=f5e2066]: Awa Sarr
                      - generic [ref=f5e2067]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e2068]
                  - cell "Autre action" [ref=f5e2069]
                  - cell "Autre" [ref=f5e2070]
                  - cell [ref=f5e2071]:
                    - button "Examiner" [ref=f5e2072] [cursor=pointer]
  - alert [ref=f5e2080]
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
      |                                                                                        ^ Error: contrôles responsive de adm-journal (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```