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
          - generic [ref=f5e214]:
            - link "Accueil de l’administration" [ref=f5e216] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f5e221]:
              - generic [ref=f5e222]:
                - heading "Journal" [level=1] [ref=f5e223]
                - paragraph [ref=f5e224]: "Les actions sensibles de l’administration : qui, quand, sur quoi. Filtrez, puis changez de page."
              - button "Actualiser" [ref=f5e226] [cursor=pointer]
          - generic [ref=f5e234]:
            - generic [ref=f5e235]:
              - generic [ref=f5e236]: Action
              - combobox "Action" [ref=f5e239] [cursor=pointer]:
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
                - option "Billets recherchés par téléphone (support)"
                - option "Retraits exportés (support)"
                - option "Commissions exportées (support)"
                - option "Compte supprimé par son titulaire"
            - generic [ref=f5e240]:
              - generic [ref=f5e241]: Objet
              - combobox "Objet" [ref=f5e244] [cursor=pointer]:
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
                - option "Retrait"
                - option "Commission de parrainage"
            - generic [ref=f5e245]:
              - generic [ref=f5e246]: Rôle à l’action
              - combobox "Rôle à l’action" [ref=f5e249] [cursor=pointer]:
                - option "Tous les rôles" [selected]
                - option "Client"
                - option "Partenaire"
                - option "Contrôleur"
                - option "Administrateur"
                - option "Super-administrateur"
            - generic [ref=f5e250]:
              - generic [ref=f5e251]: Du
              - textbox "Du" [ref=f5e253]
            - generic [ref=f5e254]:
              - generic [ref=f5e255]: Au
              - textbox "Au" [ref=f5e257]
            - paragraph [ref=f5e258]: 1 593 entrées
          - region "Journal des actions" [ref=f5e260]:
            - table [ref=f5e261]:
              - caption [ref=f5e262]: Journal des actions
              - rowgroup [ref=f5e263]:
                - row [ref=f5e264]:
                  - columnheader "Date" [ref=f5e265]
                  - columnheader "Auteur" [ref=f5e266]
                  - columnheader "Rôle à l’action" [ref=f5e267]
                  - columnheader "Action" [ref=f5e268]
                  - columnheader "Objet" [ref=f5e269]
                  - columnheader "Détail" [ref=f5e270]
              - rowgroup [ref=f5e271]:
                - row [ref=f5e272]:
                  - cell [ref=f5e273]:
                    - time [ref=f5e274]: mer. 16 déc. 2026 à 14:53
                  - cell "Système" [ref=f5e275]
                  - cell "Automatique" [ref=f5e278]
                  - cell "Autre action" [ref=f5e279]
                  - cell "Paiement" [ref=f5e280]
                  - cell [ref=f5e281]:
                    - button "Examiner" [ref=f5e282] [cursor=pointer]
                - row [ref=f5e290]:
                  - cell [ref=f5e291]:
                    - time [ref=f5e292]: mer. 16 déc. 2026 à 14:53
                  - cell "Système" [ref=f5e293]
                  - cell "Automatique" [ref=f5e296]
                  - cell "Autre action" [ref=f5e297]
                  - cell "Paiement" [ref=f5e298]
                  - cell [ref=f5e299]:
                    - button "Examiner" [ref=f5e300] [cursor=pointer]
                - row [ref=f5e308]:
                  - cell [ref=f5e309]:
                    - time [ref=f5e310]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e311]
                  - cell "Automatique" [ref=f5e314]
                  - cell "Autre action" [ref=f5e315]
                  - cell "Autre" [ref=f5e316]
                  - cell [ref=f5e317]:
                    - button "Examiner" [ref=f5e318] [cursor=pointer]
                - row [ref=f5e326]:
                  - cell [ref=f5e327]:
                    - time [ref=f5e328]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e329]
                  - cell "Automatique" [ref=f5e332]
                  - cell "Autre action" [ref=f5e333]
                  - cell "Compte" [ref=f5e334]
                  - cell [ref=f5e335]:
                    - button "Examiner" [ref=f5e336] [cursor=pointer]
                - row [ref=f5e344]:
                  - cell [ref=f5e345]:
                    - time [ref=f5e346]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e347]
                  - cell "Automatique" [ref=f5e350]
                  - cell "Autre action" [ref=f5e351]
                  - cell "Autre" [ref=f5e352]
                  - cell [ref=f5e353]:
                    - button "Examiner" [ref=f5e354] [cursor=pointer]
                - row [ref=f5e362]:
                  - cell [ref=f5e363]:
                    - time [ref=f5e364]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e365]
                  - cell "Automatique" [ref=f5e368]
                  - cell "Autre action" [ref=f5e369]
                  - cell "Autre" [ref=f5e370]
                  - cell [ref=f5e371]:
                    - button "Examiner" [ref=f5e372] [cursor=pointer]
                - row [ref=f5e380]:
                  - cell [ref=f5e381]:
                    - time [ref=f5e382]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e383]
                  - cell "Automatique" [ref=f5e386]
                  - cell "Autre action" [ref=f5e387]
                  - cell "Compte" [ref=f5e388]
                  - cell [ref=f5e389]:
                    - button "Examiner" [ref=f5e390] [cursor=pointer]
                - row [ref=f5e398]:
                  - cell [ref=f5e399]:
                    - time [ref=f5e400]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e401]
                  - cell "Automatique" [ref=f5e404]
                  - cell "Autre action" [ref=f5e405]
                  - cell "Autre" [ref=f5e406]
                  - cell [ref=f5e407]:
                    - button "Examiner" [ref=f5e408] [cursor=pointer]
                - row [ref=f5e416]:
                  - cell [ref=f5e417]:
                    - time [ref=f5e418]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e419]
                  - cell "Automatique" [ref=f5e422]
                  - cell "Autre action" [ref=f5e423]
                  - cell "Autre" [ref=f5e424]
                  - cell [ref=f5e425]:
                    - button "Examiner" [ref=f5e426] [cursor=pointer]
                - row [ref=f5e434]:
                  - cell [ref=f5e435]:
                    - time [ref=f5e436]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e437]
                  - cell "Automatique" [ref=f5e440]
                  - cell "Autre action" [ref=f5e441]
                  - cell "Autre" [ref=f5e442]
                  - cell [ref=f5e443]:
                    - button "Examiner" [ref=f5e444] [cursor=pointer]
                - row [ref=f5e452]:
                  - cell [ref=f5e453]:
                    - time [ref=f5e454]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e455]
                  - cell "Automatique" [ref=f5e458]
                  - cell "Autre action" [ref=f5e459]
                  - cell "Autre" [ref=f5e460]
                  - cell [ref=f5e461]:
                    - button "Examiner" [ref=f5e462] [cursor=pointer]
                - row [ref=f5e470]:
                  - cell [ref=f5e471]:
                    - time [ref=f5e472]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e473]
                  - cell "Automatique" [ref=f5e476]
                  - cell "Autre action" [ref=f5e477]
                  - cell "Autre" [ref=f5e478]
                  - cell [ref=f5e479]:
                    - button "Examiner" [ref=f5e480] [cursor=pointer]
                - row [ref=f5e488]:
                  - cell [ref=f5e489]:
                    - time [ref=f5e490]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e491]
                  - cell "Automatique" [ref=f5e494]
                  - cell "Autre action" [ref=f5e495]
                  - cell "Autre" [ref=f5e496]
                  - cell [ref=f5e497]:
                    - button "Examiner" [ref=f5e498] [cursor=pointer]
                - row [ref=f5e506]:
                  - cell [ref=f5e507]:
                    - time [ref=f5e508]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e509]
                  - cell "Automatique" [ref=f5e512]
                  - cell "Autre action" [ref=f5e513]
                  - cell "Autre" [ref=f5e514]
                  - cell [ref=f5e515]:
                    - button "Examiner" [ref=f5e516] [cursor=pointer]
                - row [ref=f5e524]:
                  - cell [ref=f5e525]:
                    - time [ref=f5e526]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e527]
                  - cell "Automatique" [ref=f5e530]
                  - cell "Autre action" [ref=f5e531]
                  - cell "Autre" [ref=f5e532]
                  - cell [ref=f5e533]:
                    - button "Examiner" [ref=f5e534] [cursor=pointer]
                - row [ref=f5e542]:
                  - cell [ref=f5e543]:
                    - time [ref=f5e544]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e545]
                  - cell "Automatique" [ref=f5e548]
                  - cell "Autre action" [ref=f5e549]
                  - cell "Autre" [ref=f5e550]
                  - cell [ref=f5e551]:
                    - button "Examiner" [ref=f5e552] [cursor=pointer]
                - row [ref=f5e560]:
                  - cell [ref=f5e561]:
                    - time [ref=f5e562]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e563]':
                    - generic [ref=f5e564]:
                      - generic [ref=f5e565]: Mariama Ndiaye
                      - generic [ref=f5e566]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e567]
                  - cell "Autre action" [ref=f5e568]
                  - cell "Autre" [ref=f5e569]
                  - cell [ref=f5e570]:
                    - button "Examiner" [ref=f5e571] [cursor=pointer]
                - row [ref=f5e579]:
                  - cell [ref=f5e580]:
                    - time [ref=f5e581]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e582]':
                    - generic [ref=f5e583]:
                      - generic [ref=f5e584]: Mariama Ndiaye
                      - generic [ref=f5e585]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e586]
                  - cell "Autre action" [ref=f5e587]
                  - cell "Autre" [ref=f5e588]
                  - cell [ref=f5e589]:
                    - button "Examiner" [ref=f5e590] [cursor=pointer]
                - row [ref=f5e598]:
                  - cell [ref=f5e599]:
                    - time [ref=f5e600]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e601]':
                    - generic [ref=f5e602]:
                      - generic [ref=f5e603]: Awa Sarr
                      - generic [ref=f5e604]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e605]
                  - cell "Autre action" [ref=f5e606]
                  - cell "Autre" [ref=f5e607]
                  - cell [ref=f5e608]:
                    - button "Examiner" [ref=f5e609] [cursor=pointer]
                - row [ref=f5e617]:
                  - cell [ref=f5e618]:
                    - time [ref=f5e619]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e620]':
                    - generic [ref=f5e621]:
                      - generic [ref=f5e622]: Mariama Ndiaye
                      - generic [ref=f5e623]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e624]
                  - cell "Autre action" [ref=f5e625]
                  - cell "Autre" [ref=f5e626]
                  - cell [ref=f5e627]:
                    - button "Examiner" [ref=f5e628] [cursor=pointer]
                - row [ref=f5e636]:
                  - cell [ref=f5e637]:
                    - time [ref=f5e638]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e639]':
                    - generic [ref=f5e640]:
                      - generic [ref=f5e641]: Mariama Ndiaye
                      - generic [ref=f5e642]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e643]
                  - cell "Autre action" [ref=f5e644]
                  - cell "Autre" [ref=f5e645]
                  - cell [ref=f5e646]:
                    - button "Examiner" [ref=f5e647] [cursor=pointer]
                - row [ref=f5e655]:
                  - cell [ref=f5e656]:
                    - time [ref=f5e657]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e658]':
                    - generic [ref=f5e659]:
                      - generic [ref=f5e660]: Awa Sarr
                      - generic [ref=f5e661]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e662]
                  - cell "Autre action" [ref=f5e663]
                  - cell "Autre" [ref=f5e664]
                  - cell [ref=f5e665]:
                    - button "Examiner" [ref=f5e666] [cursor=pointer]
                - row [ref=f5e674]:
                  - cell [ref=f5e675]:
                    - time [ref=f5e676]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e677]':
                    - generic [ref=f5e678]:
                      - generic [ref=f5e679]: Mariama Ndiaye
                      - generic [ref=f5e680]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e681]
                  - cell "Autre action" [ref=f5e682]
                  - cell "Autre" [ref=f5e683]
                  - cell [ref=f5e684]:
                    - button "Examiner" [ref=f5e685] [cursor=pointer]
                - row [ref=f5e693]:
                  - cell [ref=f5e694]:
                    - time [ref=f5e695]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e696]':
                    - generic [ref=f5e697]:
                      - generic [ref=f5e698]: Mariama Ndiaye
                      - generic [ref=f5e699]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e700]
                  - cell "Autre action" [ref=f5e701]
                  - cell "Autre" [ref=f5e702]
                  - cell [ref=f5e703]:
                    - button "Examiner" [ref=f5e704] [cursor=pointer]
                - row [ref=f5e712]:
                  - cell [ref=f5e713]:
                    - time [ref=f5e714]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e715]':
                    - generic [ref=f5e716]:
                      - generic [ref=f5e717]: Awa Sarr
                      - generic [ref=f5e718]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e719]
                  - cell "Autre action" [ref=f5e720]
                  - cell "Autre" [ref=f5e721]
                  - cell [ref=f5e722]:
                    - button "Examiner" [ref=f5e723] [cursor=pointer]
                - row [ref=f5e731]:
                  - cell [ref=f5e732]:
                    - time [ref=f5e733]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e734]':
                    - generic [ref=f5e735]:
                      - generic [ref=f5e736]: Awa Sarr
                      - generic [ref=f5e737]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e738]
                  - cell "Autre action" [ref=f5e739]
                  - cell "Autre" [ref=f5e740]
                  - cell [ref=f5e741]:
                    - button "Examiner" [ref=f5e742] [cursor=pointer]
                - row [ref=f5e750]:
                  - cell [ref=f5e751]:
                    - time [ref=f5e752]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e753]':
                    - generic [ref=f5e754]:
                      - generic [ref=f5e755]: Awa Sarr
                      - generic [ref=f5e756]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e757]
                  - cell "Autre action" [ref=f5e758]
                  - cell "Autre" [ref=f5e759]
                  - cell [ref=f5e760]:
                    - button "Examiner" [ref=f5e761] [cursor=pointer]
                - row [ref=f5e769]:
                  - cell [ref=f5e770]:
                    - time [ref=f5e771]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e772]':
                    - generic [ref=f5e773]:
                      - generic [ref=f5e774]: Awa Sarr
                      - generic [ref=f5e775]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e776]
                  - cell "Autre action" [ref=f5e777]
                  - cell "Autre" [ref=f5e778]
                  - cell [ref=f5e779]:
                    - button "Examiner" [ref=f5e780] [cursor=pointer]
                - row [ref=f5e788]:
                  - cell [ref=f5e789]:
                    - time [ref=f5e790]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e791]':
                    - generic [ref=f5e792]:
                      - generic [ref=f5e793]: Mariama Ndiaye
                      - generic [ref=f5e794]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e795]
                  - cell "Autre action" [ref=f5e796]
                  - cell "Autre" [ref=f5e797]
                  - cell [ref=f5e798]:
                    - button "Examiner" [ref=f5e799] [cursor=pointer]
                - row [ref=f5e807]:
                  - cell [ref=f5e808]:
                    - time [ref=f5e809]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e810]':
                    - generic [ref=f5e811]:
                      - generic [ref=f5e812]: Mariama Ndiaye
                      - generic [ref=f5e813]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e814]
                  - cell "Autre action" [ref=f5e815]
                  - cell "Autre" [ref=f5e816]
                  - cell [ref=f5e817]:
                    - button "Examiner" [ref=f5e818] [cursor=pointer]
                - row [ref=f5e826]:
                  - cell [ref=f5e827]:
                    - time [ref=f5e828]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e829]':
                    - generic [ref=f5e830]:
                      - generic [ref=f5e831]: Awa Sarr
                      - generic [ref=f5e832]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e833]
                  - cell "Autre action" [ref=f5e834]
                  - cell "Autre" [ref=f5e835]
                  - cell [ref=f5e836]:
                    - button "Examiner" [ref=f5e837] [cursor=pointer]
                - row [ref=f5e845]:
                  - cell [ref=f5e846]:
                    - time [ref=f5e847]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e848]':
                    - generic [ref=f5e849]:
                      - generic [ref=f5e850]: Mariama Ndiaye
                      - generic [ref=f5e851]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e852]
                  - cell "Autre action" [ref=f5e853]
                  - cell "Autre" [ref=f5e854]
                  - cell [ref=f5e855]:
                    - button "Examiner" [ref=f5e856] [cursor=pointer]
                - row [ref=f5e864]:
                  - cell [ref=f5e865]:
                    - time [ref=f5e866]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e867]':
                    - generic [ref=f5e868]:
                      - generic [ref=f5e869]: Mariama Ndiaye
                      - generic [ref=f5e870]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e871]
                  - cell "Autre action" [ref=f5e872]
                  - cell "Autre" [ref=f5e873]
                  - cell [ref=f5e874]:
                    - button "Examiner" [ref=f5e875] [cursor=pointer]
                - row [ref=f5e883]:
                  - cell [ref=f5e884]:
                    - time [ref=f5e885]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e886]
                  - cell "Automatique" [ref=f5e889]
                  - cell "Autre action" [ref=f5e890]
                  - cell "Paiement" [ref=f5e891]
                  - cell [ref=f5e892]:
                    - button "Examiner" [ref=f5e893] [cursor=pointer]
                - row [ref=f5e901]:
                  - cell [ref=f5e902]:
                    - time [ref=f5e903]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e904]
                  - cell "Automatique" [ref=f5e907]
                  - cell "Autre action" [ref=f5e908]
                  - cell "Autre" [ref=f5e909]
                  - cell [ref=f5e910]:
                    - button "Examiner" [ref=f5e911] [cursor=pointer]
                - row [ref=f5e919]:
                  - cell [ref=f5e920]:
                    - time [ref=f5e921]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e922]
                  - cell "Automatique" [ref=f5e925]
                  - cell "Autre action" [ref=f5e926]
                  - cell "Paiement" [ref=f5e927]
                  - cell [ref=f5e928]:
                    - button "Examiner" [ref=f5e929] [cursor=pointer]
                - row [ref=f5e937]:
                  - cell [ref=f5e938]:
                    - time [ref=f5e939]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e940]':
                    - generic [ref=f5e941]:
                      - generic [ref=f5e942]: Awa Sarr
                      - generic [ref=f5e943]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e944]
                  - cell "Autre action" [ref=f5e945]
                  - cell "Autre" [ref=f5e946]
                  - cell [ref=f5e947]:
                    - button "Examiner" [ref=f5e948] [cursor=pointer]
                - row [ref=f5e956]:
                  - cell [ref=f5e957]:
                    - time [ref=f5e958]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e959]':
                    - generic [ref=f5e960]:
                      - generic [ref=f5e961]: Awa Sarr
                      - generic [ref=f5e962]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e963]
                  - cell "Autre action" [ref=f5e964]
                  - cell "Autre" [ref=f5e965]
                  - cell [ref=f5e966]:
                    - button "Examiner" [ref=f5e967] [cursor=pointer]
                - row [ref=f5e975]:
                  - cell [ref=f5e976]:
                    - time [ref=f5e977]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e978]':
                    - generic [ref=f5e979]:
                      - generic [ref=f5e980]: Mariama Ndiaye
                      - generic [ref=f5e981]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e982]
                  - cell "Autre action" [ref=f5e983]
                  - cell "Autre" [ref=f5e984]
                  - cell [ref=f5e985]:
                    - button "Examiner" [ref=f5e986] [cursor=pointer]
                - row [ref=f5e994]:
                  - cell [ref=f5e995]:
                    - time [ref=f5e996]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e997]':
                    - generic [ref=f5e998]:
                      - generic [ref=f5e999]: Mariama Ndiaye
                      - generic [ref=f5e1000]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1001]
                  - cell "Autre action" [ref=f5e1002]
                  - cell "Autre" [ref=f5e1003]
                  - cell [ref=f5e1004]:
                    - button "Examiner" [ref=f5e1005] [cursor=pointer]
                - row [ref=f5e1013]:
                  - cell [ref=f5e1014]:
                    - time [ref=f5e1015]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1016]':
                    - generic [ref=f5e1017]:
                      - generic [ref=f5e1018]: Awa Sarr
                      - generic [ref=f5e1019]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1020]
                  - cell "Autre action" [ref=f5e1021]
                  - cell "Autre" [ref=f5e1022]
                  - cell [ref=f5e1023]:
                    - button "Examiner" [ref=f5e1024] [cursor=pointer]
                - row [ref=f5e1032]:
                  - cell [ref=f5e1033]:
                    - time [ref=f5e1034]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1035]':
                    - generic [ref=f5e1036]:
                      - generic [ref=f5e1037]: Mariama Ndiaye
                      - generic [ref=f5e1038]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1039]
                  - cell "Autre action" [ref=f5e1040]
                  - cell "Autre" [ref=f5e1041]
                  - cell [ref=f5e1042]:
                    - button "Examiner" [ref=f5e1043] [cursor=pointer]
                - row [ref=f5e1051]:
                  - cell [ref=f5e1052]:
                    - time [ref=f5e1053]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1054]':
                    - generic [ref=f5e1055]:
                      - generic [ref=f5e1056]: Mariama Ndiaye
                      - generic [ref=f5e1057]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1058]
                  - cell "Autre action" [ref=f5e1059]
                  - cell "Autre" [ref=f5e1060]
                  - cell [ref=f5e1061]:
                    - button "Examiner" [ref=f5e1062] [cursor=pointer]
                - row [ref=f5e1070]:
                  - cell [ref=f5e1071]:
                    - time [ref=f5e1072]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1073]
                  - cell "Automatique" [ref=f5e1076]
                  - cell "Autre action" [ref=f5e1077]
                  - cell "Paiement" [ref=f5e1078]
                  - cell [ref=f5e1079]:
                    - button "Examiner" [ref=f5e1080] [cursor=pointer]
                - row [ref=f5e1088]:
                  - cell [ref=f5e1089]:
                    - time [ref=f5e1090]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1091]
                  - cell "Automatique" [ref=f5e1094]
                  - cell "Autre action" [ref=f5e1095]
                  - cell "Autre" [ref=f5e1096]
                  - cell [ref=f5e1097]:
                    - button "Examiner" [ref=f5e1098] [cursor=pointer]
                - row [ref=f5e1106]:
                  - cell [ref=f5e1107]:
                    - time [ref=f5e1108]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1109]
                  - cell "Automatique" [ref=f5e1112]
                  - cell "Autre action" [ref=f5e1113]
                  - cell "Paiement" [ref=f5e1114]
                  - cell [ref=f5e1115]:
                    - button "Examiner" [ref=f5e1116] [cursor=pointer]
                - row [ref=f5e1124]:
                  - cell [ref=f5e1125]:
                    - time [ref=f5e1126]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1127]':
                    - generic [ref=f5e1128]:
                      - generic [ref=f5e1129]: Awa Sarr
                      - generic [ref=f5e1130]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1131]
                  - cell "Autre action" [ref=f5e1132]
                  - cell "Autre" [ref=f5e1133]
                  - cell [ref=f5e1134]:
                    - button "Examiner" [ref=f5e1135] [cursor=pointer]
                - row [ref=f5e1143]:
                  - cell [ref=f5e1144]:
                    - time [ref=f5e1145]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1146]':
                    - generic [ref=f5e1147]:
                      - generic [ref=f5e1148]: Awa Sarr
                      - generic [ref=f5e1149]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1150]
                  - cell "Autre action" [ref=f5e1151]
                  - cell "Autre" [ref=f5e1152]
                  - cell [ref=f5e1153]:
                    - button "Examiner" [ref=f5e1154] [cursor=pointer]
                - row [ref=f5e1162]:
                  - cell [ref=f5e1163]:
                    - time [ref=f5e1164]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1165]':
                    - generic [ref=f5e1166]:
                      - generic [ref=f5e1167]: Mariama Ndiaye
                      - generic [ref=f5e1168]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1169]
                  - cell "Autre action" [ref=f5e1170]
                  - cell "Autre" [ref=f5e1171]
                  - cell [ref=f5e1172]:
                    - button "Examiner" [ref=f5e1173] [cursor=pointer]
                - row [ref=f5e1181]:
                  - cell [ref=f5e1182]:
                    - time [ref=f5e1183]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1184]':
                    - generic [ref=f5e1185]:
                      - generic [ref=f5e1186]: Mariama Ndiaye
                      - generic [ref=f5e1187]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1188]
                  - cell "Autre action" [ref=f5e1189]
                  - cell "Autre" [ref=f5e1190]
                  - cell [ref=f5e1191]:
                    - button "Examiner" [ref=f5e1192] [cursor=pointer]
                - row [ref=f5e1200]:
                  - cell [ref=f5e1201]:
                    - time [ref=f5e1202]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1203]':
                    - generic [ref=f5e1204]:
                      - generic [ref=f5e1205]: Awa Sarr
                      - generic [ref=f5e1206]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1207]
                  - cell "Autre action" [ref=f5e1208]
                  - cell "Autre" [ref=f5e1209]
                  - cell [ref=f5e1210]:
                    - button "Examiner" [ref=f5e1211] [cursor=pointer]
                - row [ref=f5e1219]:
                  - cell [ref=f5e1220]:
                    - time [ref=f5e1221]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1222]':
                    - generic [ref=f5e1223]:
                      - generic [ref=f5e1224]: Mariama Ndiaye
                      - generic [ref=f5e1225]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1226]
                  - cell "Autre action" [ref=f5e1227]
                  - cell "Autre" [ref=f5e1228]
                  - cell [ref=f5e1229]:
                    - button "Examiner" [ref=f5e1230] [cursor=pointer]
                - row [ref=f5e1238]:
                  - cell [ref=f5e1239]:
                    - time [ref=f5e1240]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1241]':
                    - generic [ref=f5e1242]:
                      - generic [ref=f5e1243]: Mariama Ndiaye
                      - generic [ref=f5e1244]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1245]
                  - cell "Autre action" [ref=f5e1246]
                  - cell "Autre" [ref=f5e1247]
                  - cell [ref=f5e1248]:
                    - button "Examiner" [ref=f5e1249] [cursor=pointer]
                - row [ref=f5e1257]:
                  - cell [ref=f5e1258]:
                    - time [ref=f5e1259]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1260]
                  - cell "Automatique" [ref=f5e1263]
                  - cell "Autre action" [ref=f5e1264]
                  - cell "Paiement" [ref=f5e1265]
                  - cell [ref=f5e1266]:
                    - button "Examiner" [ref=f5e1267] [cursor=pointer]
                - row [ref=f5e1275]:
                  - cell [ref=f5e1276]:
                    - time [ref=f5e1277]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1278]
                  - cell "Automatique" [ref=f5e1281]
                  - cell "Autre action" [ref=f5e1282]
                  - cell "Autre" [ref=f5e1283]
                  - cell [ref=f5e1284]:
                    - button "Examiner" [ref=f5e1285] [cursor=pointer]
                - row [ref=f5e1293]:
                  - cell [ref=f5e1294]:
                    - time [ref=f5e1295]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1296]
                  - cell "Automatique" [ref=f5e1299]
                  - cell "Autre action" [ref=f5e1300]
                  - cell "Paiement" [ref=f5e1301]
                  - cell [ref=f5e1302]:
                    - button "Examiner" [ref=f5e1303] [cursor=pointer]
                - row [ref=f5e1311]:
                  - cell [ref=f5e1312]:
                    - time [ref=f5e1313]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1314]':
                    - generic [ref=f5e1315]:
                      - generic [ref=f5e1316]: Awa Sarr
                      - generic [ref=f5e1317]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1318]
                  - cell "Autre action" [ref=f5e1319]
                  - cell "Autre" [ref=f5e1320]
                  - cell [ref=f5e1321]:
                    - button "Examiner" [ref=f5e1322] [cursor=pointer]
                - row [ref=f5e1330]:
                  - cell [ref=f5e1331]:
                    - time [ref=f5e1332]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1333]':
                    - generic [ref=f5e1334]:
                      - generic [ref=f5e1335]: Awa Sarr
                      - generic [ref=f5e1336]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1337]
                  - cell "Autre action" [ref=f5e1338]
                  - cell "Autre" [ref=f5e1339]
                  - cell [ref=f5e1340]:
                    - button "Examiner" [ref=f5e1341] [cursor=pointer]
                - row [ref=f5e1349]:
                  - cell [ref=f5e1350]:
                    - time [ref=f5e1351]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1352]':
                    - generic [ref=f5e1353]:
                      - generic [ref=f5e1354]: Mariama Ndiaye
                      - generic [ref=f5e1355]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1356]
                  - cell "Autre action" [ref=f5e1357]
                  - cell "Autre" [ref=f5e1358]
                  - cell [ref=f5e1359]:
                    - button "Examiner" [ref=f5e1360] [cursor=pointer]
                - row [ref=f5e1368]:
                  - cell [ref=f5e1369]:
                    - time [ref=f5e1370]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1371]':
                    - generic [ref=f5e1372]:
                      - generic [ref=f5e1373]: Mariama Ndiaye
                      - generic [ref=f5e1374]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1375]
                  - cell "Autre action" [ref=f5e1376]
                  - cell "Autre" [ref=f5e1377]
                  - cell [ref=f5e1378]:
                    - button "Examiner" [ref=f5e1379] [cursor=pointer]
                - row [ref=f5e1387]:
                  - cell [ref=f5e1388]:
                    - time [ref=f5e1389]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1390]':
                    - generic [ref=f5e1391]:
                      - generic [ref=f5e1392]: Awa Sarr
                      - generic [ref=f5e1393]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1394]
                  - cell "Autre action" [ref=f5e1395]
                  - cell "Autre" [ref=f5e1396]
                  - cell [ref=f5e1397]:
                    - button "Examiner" [ref=f5e1398] [cursor=pointer]
                - row [ref=f5e1406]:
                  - cell [ref=f5e1407]:
                    - time [ref=f5e1408]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1409]':
                    - generic [ref=f5e1410]:
                      - generic [ref=f5e1411]: Mariama Ndiaye
                      - generic [ref=f5e1412]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1413]
                  - cell "Autre action" [ref=f5e1414]
                  - cell "Autre" [ref=f5e1415]
                  - cell [ref=f5e1416]:
                    - button "Examiner" [ref=f5e1417] [cursor=pointer]
                - row [ref=f5e1425]:
                  - cell [ref=f5e1426]:
                    - time [ref=f5e1427]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1428]':
                    - generic [ref=f5e1429]:
                      - generic [ref=f5e1430]: Mariama Ndiaye
                      - generic [ref=f5e1431]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1432]
                  - cell "Autre action" [ref=f5e1433]
                  - cell "Autre" [ref=f5e1434]
                  - cell [ref=f5e1435]:
                    - button "Examiner" [ref=f5e1436] [cursor=pointer]
                - row [ref=f5e1444]:
                  - cell [ref=f5e1445]:
                    - time [ref=f5e1446]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1447]
                  - cell "Automatique" [ref=f5e1450]
                  - cell "Autre action" [ref=f5e1451]
                  - cell "Paiement" [ref=f5e1452]
                  - cell [ref=f5e1453]:
                    - button "Examiner" [ref=f5e1454] [cursor=pointer]
                - row [ref=f5e1462]:
                  - cell [ref=f5e1463]:
                    - time [ref=f5e1464]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1465]
                  - cell "Automatique" [ref=f5e1468]
                  - cell "Autre action" [ref=f5e1469]
                  - cell "Autre" [ref=f5e1470]
                  - cell [ref=f5e1471]:
                    - button "Examiner" [ref=f5e1472] [cursor=pointer]
                - row [ref=f5e1480]:
                  - cell [ref=f5e1481]:
                    - time [ref=f5e1482]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1483]
                  - cell "Automatique" [ref=f5e1486]
                  - cell "Autre action" [ref=f5e1487]
                  - cell "Paiement" [ref=f5e1488]
                  - cell [ref=f5e1489]:
                    - button "Examiner" [ref=f5e1490] [cursor=pointer]
                - row [ref=f5e1498]:
                  - cell [ref=f5e1499]:
                    - time [ref=f5e1500]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1501]':
                    - generic [ref=f5e1502]:
                      - generic [ref=f5e1503]: Awa Sarr
                      - generic [ref=f5e1504]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1505]
                  - cell "Autre action" [ref=f5e1506]
                  - cell "Autre" [ref=f5e1507]
                  - cell [ref=f5e1508]:
                    - button "Examiner" [ref=f5e1509] [cursor=pointer]
                - row [ref=f5e1517]:
                  - cell [ref=f5e1518]:
                    - time [ref=f5e1519]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1520]':
                    - generic [ref=f5e1521]:
                      - generic [ref=f5e1522]: Awa Sarr
                      - generic [ref=f5e1523]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1524]
                  - cell "Autre action" [ref=f5e1525]
                  - cell "Autre" [ref=f5e1526]
                  - cell [ref=f5e1527]:
                    - button "Examiner" [ref=f5e1528] [cursor=pointer]
                - row [ref=f5e1536]:
                  - cell [ref=f5e1537]:
                    - time [ref=f5e1538]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1539]':
                    - generic [ref=f5e1540]:
                      - generic [ref=f5e1541]: Mariama Ndiaye
                      - generic [ref=f5e1542]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1543]
                  - cell "Autre action" [ref=f5e1544]
                  - cell "Autre" [ref=f5e1545]
                  - cell [ref=f5e1546]:
                    - button "Examiner" [ref=f5e1547] [cursor=pointer]
                - row [ref=f5e1555]:
                  - cell [ref=f5e1556]:
                    - time [ref=f5e1557]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1558]':
                    - generic [ref=f5e1559]:
                      - generic [ref=f5e1560]: Mariama Ndiaye
                      - generic [ref=f5e1561]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1562]
                  - cell "Autre action" [ref=f5e1563]
                  - cell "Autre" [ref=f5e1564]
                  - cell [ref=f5e1565]:
                    - button "Examiner" [ref=f5e1566] [cursor=pointer]
                - row [ref=f5e1574]:
                  - cell [ref=f5e1575]:
                    - time [ref=f5e1576]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1577]
                  - cell "Automatique" [ref=f5e1580]
                  - cell "Autre action" [ref=f5e1581]
                  - cell "Paiement" [ref=f5e1582]
                  - cell [ref=f5e1583]:
                    - button "Examiner" [ref=f5e1584] [cursor=pointer]
                - row [ref=f5e1592]:
                  - cell [ref=f5e1593]:
                    - time [ref=f5e1594]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1595]
                  - cell "Automatique" [ref=f5e1598]
                  - cell "Autre action" [ref=f5e1599]
                  - cell "Autre" [ref=f5e1600]
                  - cell [ref=f5e1601]:
                    - button "Examiner" [ref=f5e1602] [cursor=pointer]
                - row [ref=f5e1610]:
                  - cell [ref=f5e1611]:
                    - time [ref=f5e1612]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1613]
                  - cell "Automatique" [ref=f5e1616]
                  - cell "Autre action" [ref=f5e1617]
                  - cell "Paiement" [ref=f5e1618]
                  - cell [ref=f5e1619]:
                    - button "Examiner" [ref=f5e1620] [cursor=pointer]
                - row [ref=f5e1628]:
                  - cell [ref=f5e1629]:
                    - time [ref=f5e1630]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1631]':
                    - generic [ref=f5e1632]:
                      - generic [ref=f5e1633]: Awa Sarr
                      - generic [ref=f5e1634]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1635]
                  - cell "Autre action" [ref=f5e1636]
                  - cell "Autre" [ref=f5e1637]
                  - cell [ref=f5e1638]:
                    - button "Examiner" [ref=f5e1639] [cursor=pointer]
                - row [ref=f5e1647]:
                  - cell [ref=f5e1648]:
                    - time [ref=f5e1649]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1650]':
                    - generic [ref=f5e1651]:
                      - generic [ref=f5e1652]: Awa Sarr
                      - generic [ref=f5e1653]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1654]
                  - cell "Autre action" [ref=f5e1655]
                  - cell "Autre" [ref=f5e1656]
                  - cell [ref=f5e1657]:
                    - button "Examiner" [ref=f5e1658] [cursor=pointer]
                - row [ref=f5e1666]:
                  - cell [ref=f5e1667]:
                    - time [ref=f5e1668]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1669]
                  - cell "Automatique" [ref=f5e1672]
                  - cell "Autre action" [ref=f5e1673]
                  - cell "Autre" [ref=f5e1674]
                  - cell [ref=f5e1675]:
                    - button "Examiner" [ref=f5e1676] [cursor=pointer]
                - row [ref=f5e1684]:
                  - cell [ref=f5e1685]:
                    - time [ref=f5e1686]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1687]
                  - cell "Automatique" [ref=f5e1690]
                  - cell "Autre action" [ref=f5e1691]
                  - cell "Versement" [ref=f5e1692]
                  - cell [ref=f5e1693]:
                    - button "Examiner" [ref=f5e1694] [cursor=pointer]
                - row [ref=f5e1702]:
                  - cell [ref=f5e1703]:
                    - time [ref=f5e1704]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1705]
                  - cell "Automatique" [ref=f5e1708]
                  - cell "Autre action" [ref=f5e1709]
                  - cell "Autre" [ref=f5e1710]
                  - cell [ref=f5e1711]:
                    - button "Examiner" [ref=f5e1712] [cursor=pointer]
                - row [ref=f5e1720]:
                  - cell [ref=f5e1721]:
                    - time [ref=f5e1722]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1723]
                  - cell "Automatique" [ref=f5e1726]
                  - cell "Autre action" [ref=f5e1727]
                  - cell "Paiement" [ref=f5e1728]
                  - cell [ref=f5e1729]:
                    - button "Examiner" [ref=f5e1730] [cursor=pointer]
                - row [ref=f5e1738]:
                  - cell [ref=f5e1739]:
                    - time [ref=f5e1740]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1741]':
                    - generic [ref=f5e1742]:
                      - generic [ref=f5e1743]: Awa Sarr
                      - generic [ref=f5e1744]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1745]
                  - cell "Autre action" [ref=f5e1746]
                  - cell "Autre" [ref=f5e1747]
                  - cell [ref=f5e1748]:
                    - button "Examiner" [ref=f5e1749] [cursor=pointer]
                - row [ref=f5e1757]:
                  - cell [ref=f5e1758]:
                    - time [ref=f5e1759]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1760]
                  - cell "Automatique" [ref=f5e1763]
                  - cell "Autre action" [ref=f5e1764]
                  - cell "Paiement" [ref=f5e1765]
                  - cell [ref=f5e1766]:
                    - button "Examiner" [ref=f5e1767] [cursor=pointer]
                - row [ref=f5e1775]:
                  - cell [ref=f5e1776]:
                    - time [ref=f5e1777]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1778]
                  - cell "Automatique" [ref=f5e1781]
                  - cell "Autre action" [ref=f5e1782]
                  - cell "Autre" [ref=f5e1783]
                  - cell [ref=f5e1784]:
                    - button "Examiner" [ref=f5e1785] [cursor=pointer]
                - row [ref=f5e1793]:
                  - cell [ref=f5e1794]:
                    - time [ref=f5e1795]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e1796]
                  - cell "Automatique" [ref=f5e1799]
                  - cell "Autre action" [ref=f5e1800]
                  - cell "Paiement" [ref=f5e1801]
                  - cell [ref=f5e1802]:
                    - button "Examiner" [ref=f5e1803] [cursor=pointer]
                - row [ref=f5e1811]:
                  - cell [ref=f5e1812]:
                    - time [ref=f5e1813]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1814]':
                    - generic [ref=f5e1815]:
                      - generic [ref=f5e1816]: Awa Sarr
                      - generic [ref=f5e1817]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1818]
                  - cell "Autre action" [ref=f5e1819]
                  - cell "Autre" [ref=f5e1820]
                  - cell [ref=f5e1821]:
                    - button "Examiner" [ref=f5e1822] [cursor=pointer]
                - row [ref=f5e1830]:
                  - cell [ref=f5e1831]:
                    - time [ref=f5e1832]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1833]':
                    - generic [ref=f5e1834]:
                      - generic [ref=f5e1835]: Awa Sarr
                      - generic [ref=f5e1836]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1837]
                  - cell "Autre action" [ref=f5e1838]
                  - cell "Autre" [ref=f5e1839]
                  - cell [ref=f5e1840]:
                    - button "Examiner" [ref=f5e1841] [cursor=pointer]
                - row [ref=f5e1849]:
                  - cell [ref=f5e1850]:
                    - time [ref=f5e1851]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1852]':
                    - generic [ref=f5e1853]:
                      - generic [ref=f5e1854]: Awa Sarr
                      - generic [ref=f5e1855]: "Aujourd’hui : Client"
                  - cell "Rôle inconnu" [ref=f5e1856]
                  - cell "Autre action" [ref=f5e1857]
                  - cell "Autre" [ref=f5e1858]
                  - cell [ref=f5e1859]:
                    - button "Examiner" [ref=f5e1860] [cursor=pointer]
                - row [ref=f5e1868]:
                  - cell [ref=f5e1869]:
                    - time [ref=f5e1870]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1871]':
                    - generic [ref=f5e1872]:
                      - generic [ref=f5e1873]: Awa Sarr
                      - generic [ref=f5e1874]: "Aujourd’hui : Client"
                  - cell "Rôle inconnu" [ref=f5e1875]
                  - cell "Autre action" [ref=f5e1876]
                  - cell "Autre" [ref=f5e1877]
                  - cell [ref=f5e1878]:
                    - button "Examiner" [ref=f5e1879] [cursor=pointer]
                - row [ref=f5e1887]:
                  - cell [ref=f5e1888]:
                    - time [ref=f5e1889]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1890]':
                    - generic [ref=f5e1891]:
                      - generic [ref=f5e1892]: Mariama Ndiaye
                      - generic [ref=f5e1893]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1894]
                  - cell "Autre action" [ref=f5e1895]
                  - cell "Autre" [ref=f5e1896]
                  - cell [ref=f5e1897]:
                    - button "Examiner" [ref=f5e1898] [cursor=pointer]
                - row [ref=f5e1906]:
                  - cell [ref=f5e1907]:
                    - time [ref=f5e1908]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1909]':
                    - generic [ref=f5e1910]:
                      - generic [ref=f5e1911]: Mariama Ndiaye
                      - generic [ref=f5e1912]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1913]
                  - cell "Autre action" [ref=f5e1914]
                  - cell "Autre" [ref=f5e1915]
                  - cell [ref=f5e1916]:
                    - button "Examiner" [ref=f5e1917] [cursor=pointer]
                - row [ref=f5e1925]:
                  - cell [ref=f5e1926]:
                    - time [ref=f5e1927]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1928]':
                    - generic [ref=f5e1929]:
                      - generic [ref=f5e1930]: Awa Sarr
                      - generic [ref=f5e1931]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1932]
                  - cell "Autre action" [ref=f5e1933]
                  - cell "Autre" [ref=f5e1934]
                  - cell [ref=f5e1935]:
                    - button "Examiner" [ref=f5e1936] [cursor=pointer]
                - row [ref=f5e1944]:
                  - cell [ref=f5e1945]:
                    - time [ref=f5e1946]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1947]':
                    - generic [ref=f5e1948]:
                      - generic [ref=f5e1949]: Mariama Ndiaye
                      - generic [ref=f5e1950]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1951]
                  - cell "Autre action" [ref=f5e1952]
                  - cell "Autre" [ref=f5e1953]
                  - cell [ref=f5e1954]:
                    - button "Examiner" [ref=f5e1955] [cursor=pointer]
                - row [ref=f5e1963]:
                  - cell [ref=f5e1964]:
                    - time [ref=f5e1965]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e1966]':
                    - generic [ref=f5e1967]:
                      - generic [ref=f5e1968]: Mariama Ndiaye
                      - generic [ref=f5e1969]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e1970]
                  - cell "Autre action" [ref=f5e1971]
                  - cell "Autre" [ref=f5e1972]
                  - cell [ref=f5e1973]:
                    - button "Examiner" [ref=f5e1974] [cursor=pointer]
                - row [ref=f5e1982]:
                  - cell [ref=f5e1983]:
                    - time [ref=f5e1984]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e1985]':
                    - generic [ref=f5e1986]:
                      - generic [ref=f5e1987]: Awa Sarr
                      - generic [ref=f5e1988]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e1989]
                  - cell "Autre action" [ref=f5e1990]
                  - cell "Autre" [ref=f5e1991]
                  - cell [ref=f5e1992]:
                    - button "Examiner" [ref=f5e1993] [cursor=pointer]
                - row [ref=f5e2001]:
                  - cell [ref=f5e2002]:
                    - time [ref=f5e2003]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e2004]':
                    - generic [ref=f5e2005]:
                      - generic [ref=f5e2006]: Mariama Ndiaye
                      - generic [ref=f5e2007]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e2008]
                  - cell "Autre action" [ref=f5e2009]
                  - cell "Autre" [ref=f5e2010]
                  - cell [ref=f5e2011]:
                    - button "Examiner" [ref=f5e2012] [cursor=pointer]
                - row [ref=f5e2020]:
                  - cell [ref=f5e2021]:
                    - time [ref=f5e2022]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Mariama Ndiaye Aujourd’hui : Partenaire" [ref=f5e2023]':
                    - generic [ref=f5e2024]:
                      - generic [ref=f5e2025]: Mariama Ndiaye
                      - generic [ref=f5e2026]: "Aujourd’hui : Partenaire"
                  - cell "Partenaire" [ref=f5e2027]
                  - cell "Autre action" [ref=f5e2028]
                  - cell "Autre" [ref=f5e2029]
                  - cell [ref=f5e2030]:
                    - button "Examiner" [ref=f5e2031] [cursor=pointer]
                - row [ref=f5e2039]:
                  - cell [ref=f5e2040]:
                    - time [ref=f5e2041]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e2042]
                  - cell "Automatique" [ref=f5e2045]
                  - cell "Autre action" [ref=f5e2046]
                  - cell "Paiement" [ref=f5e2047]
                  - cell [ref=f5e2048]:
                    - button "Examiner" [ref=f5e2049] [cursor=pointer]
                - row [ref=f5e2057]:
                  - cell [ref=f5e2058]:
                    - time [ref=f5e2059]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e2060]
                  - cell "Automatique" [ref=f5e2063]
                  - cell "Autre action" [ref=f5e2064]
                  - cell "Autre" [ref=f5e2065]
                  - cell [ref=f5e2066]:
                    - button "Examiner" [ref=f5e2067] [cursor=pointer]
                - row [ref=f5e2075]:
                  - cell [ref=f5e2076]:
                    - time [ref=f5e2077]: mer. 16 déc. 2026 à 14:52
                  - cell "Système" [ref=f5e2078]
                  - cell "Automatique" [ref=f5e2081]
                  - cell "Autre action" [ref=f5e2082]
                  - cell "Paiement" [ref=f5e2083]
                  - cell [ref=f5e2084]:
                    - button "Examiner" [ref=f5e2085] [cursor=pointer]
                - row [ref=f5e2093]:
                  - cell [ref=f5e2094]:
                    - time [ref=f5e2095]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e2096]':
                    - generic [ref=f5e2097]:
                      - generic [ref=f5e2098]: Awa Sarr
                      - generic [ref=f5e2099]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e2100]
                  - cell "Autre action" [ref=f5e2101]
                  - cell "Autre" [ref=f5e2102]
                  - cell [ref=f5e2103]:
                    - button "Examiner" [ref=f5e2104] [cursor=pointer]
                - row [ref=f5e2112]:
                  - cell [ref=f5e2113]:
                    - time [ref=f5e2114]: mer. 16 déc. 2026 à 14:52
                  - 'cell "Awa Sarr Aujourd’hui : Client" [ref=f5e2115]':
                    - generic [ref=f5e2116]:
                      - generic [ref=f5e2117]: Awa Sarr
                      - generic [ref=f5e2118]: "Aujourd’hui : Client"
                  - cell "Client" [ref=f5e2119]
                  - cell "Autre action" [ref=f5e2120]
                  - cell "Autre" [ref=f5e2121]
                  - cell [ref=f5e2122]:
                    - button "Examiner" [ref=f5e2123] [cursor=pointer]
          - navigation "Pages du journal" [ref=f5e2131]:
            - button "Précédent" [disabled] [ref=f5e2132]
            - paragraph [ref=f5e2137]:
              - text: Page 1 sur 16
              - generic [ref=f5e2138]: · 1 593 résultats
            - button "Suivant" [ref=f5e2139] [cursor=pointer]
  - alert [ref=f5e2144]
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
      |                                                                                        ^ Error: contrôles responsive de adm-journal (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```