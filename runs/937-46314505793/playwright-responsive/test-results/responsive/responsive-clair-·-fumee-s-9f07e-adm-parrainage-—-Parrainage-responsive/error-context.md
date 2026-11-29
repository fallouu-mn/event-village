# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-parrainage — Parrainage
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-parrainage (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur adm-parrainage à 1024 px : exception sur /admin/referral : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
                - heading "Parrainage et ambassadeurs" [level=1] [ref=f5e186]
                - paragraph [ref=f5e187]: Taux et durée du parrainage, et comptes nommés ambassadeurs.
              - button "Actualiser" [ref=f5e189] [cursor=pointer]
          - generic [ref=f5e197]:
            - generic [ref=f5e198]:
              - paragraph [ref=f5e200]: Comptes affichés
              - paragraph [ref=f5e207]: "69"
              - paragraph [ref=f5e208]: 69 sans statut d’ambassadeur
            - generic [ref=f5e209]:
              - paragraph [ref=f5e211]: Ambassadeurs
              - paragraph [ref=f5e215]: "0"
              - paragraph [ref=f5e216]: "Taux ambassadeur : 7 % sur les filleuls directs, 2 % sur les filleuls de ses filleuls"
            - generic [ref=f5e217]:
              - paragraph [ref=f5e219]: Durée du parrainage
              - paragraph [ref=f5e224]: 12 mois
              - paragraph [ref=f5e225]: Compte standard ; 24 mois pour un ambassadeur
          - status [ref=f5e226]:
            - paragraph [ref=f5e232]: La personnalisation des taux n’est pas disponible pour le moment.
          - region [ref=f5e233]:
            - generic [ref=f5e234]:
              - heading "Comptes" [level=2] [ref=f5e235]
              - paragraph [ref=f5e236]: Nommez un ambassadeur pour majorer ses commissions sur ses filleuls directs et sur les filleuls de ses filleuls.
            - generic [ref=f5e237]:
              - searchbox "Rechercher un compte" [ref=f5e239]
              - group "Filtrer par statut" [ref=f5e240]:
                - button "Tous" [pressed] [ref=f5e241] [cursor=pointer]:
                  - generic [aria-hidden] [ref=f5e242]: ✓
                  - text: Tous
                - button "Ambassadeurs" [ref=f5e243] [cursor=pointer]
                - button "Sans statut d’ambassadeur" [ref=f5e244] [cursor=pointer]
            - list "Comptes du parrainage" [ref=f5e245]:
              - listitem [ref=f5e246]:
                - generic [ref=f5e247]:
                  - generic [ref=f5e248]:
                    - paragraph [ref=f5e249]: Awa Sarr
                    - generic [ref=f5e250]: Client
                    - generic [ref=f5e252]: Parrainage standard
                  - generic [ref=f5e254]:
                    - generic [ref=f5e255]:
                      - generic [ref=f5e258]: "Téléphone :"
                      - generic [ref=f5e259]: "+221779914393"
                    - generic [ref=f5e260]:
                      - generic [ref=f5e264]: "Email :"
                      - generic [ref=f5e265]: c1.l13c1-filleul-presta.779914393@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e267] [cursor=pointer]
              - listitem [ref=f5e272]:
                - generic [ref=f5e273]:
                  - generic [ref=f5e274]:
                    - paragraph [ref=f5e275]: Awa Sarr
                    - generic [ref=f5e276]: Client
                    - generic [ref=f5e278]: Parrainage standard
                  - generic [ref=f5e280]:
                    - generic [ref=f5e281]:
                      - generic [ref=f5e284]: "Téléphone :"
                      - generic [ref=f5e285]: "+221776598753"
                    - generic [ref=f5e286]:
                      - generic [ref=f5e290]: "Email :"
                      - generic [ref=f5e291]: c1.l13c1-filleul-client.776598753@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e293] [cursor=pointer]
              - listitem [ref=f5e298]:
                - generic [ref=f5e299]:
                  - generic [ref=f5e300]:
                    - paragraph [ref=f5e301]: Awa Sarr
                    - generic [ref=f5e302]: Client
                    - generic [ref=f5e304]: Parrainage standard
                  - generic [ref=f5e306]:
                    - generic [ref=f5e307]:
                      - generic [ref=f5e310]: "Téléphone :"
                      - generic [ref=f5e311]: "+221771409909"
                    - generic [ref=f5e312]:
                      - generic [ref=f5e316]: "Email :"
                      - generic [ref=f5e317]: c1.l12e1-e-3cafe5.771409909@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e319] [cursor=pointer]
              - listitem [ref=f5e324]:
                - generic [ref=f5e325]:
                  - generic [ref=f5e326]:
                    - paragraph [ref=f5e327]: Awa Sarr
                    - generic [ref=f5e328]: Client
                    - generic [ref=f5e330]: Parrainage standard
                  - generic [ref=f5e332]:
                    - generic [ref=f5e333]:
                      - generic [ref=f5e336]: "Téléphone :"
                      - generic [ref=f5e337]: "+221776722585"
                    - generic [ref=f5e338]:
                      - generic [ref=f5e342]: "Email :"
                      - generic [ref=f5e343]: c1.l12e1-d-3cafe5.776722585@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e345] [cursor=pointer]
              - listitem [ref=f5e350]:
                - generic [ref=f5e351]:
                  - generic [ref=f5e352]:
                    - paragraph [ref=f5e353]: Awa Sarr
                    - generic [ref=f5e354]: Client
                    - generic [ref=f5e356]: Parrainage standard
                  - generic [ref=f5e358]:
                    - generic [ref=f5e359]:
                      - generic [ref=f5e362]: "Téléphone :"
                      - generic [ref=f5e363]: "+221777888378"
                    - generic [ref=f5e364]:
                      - generic [ref=f5e368]: "Email :"
                      - generic [ref=f5e369]: c1.l12e1-c-3cafe5.777888378@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e371] [cursor=pointer]
              - listitem [ref=f5e376]:
                - generic [ref=f5e377]:
                  - generic [ref=f5e378]:
                    - paragraph [ref=f5e379]: Awa Sarr
                    - generic [ref=f5e380]: Client
                    - generic [ref=f5e382]: Parrainage standard
                  - generic [ref=f5e384]:
                    - generic [ref=f5e385]:
                      - generic [ref=f5e388]: "Téléphone :"
                      - generic [ref=f5e389]: "+221779070461"
                    - generic [ref=f5e390]:
                      - generic [ref=f5e394]: "Email :"
                      - generic [ref=f5e395]: c1.l12e1-b-3cafe5.779070461@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e397] [cursor=pointer]
              - listitem [ref=f5e402]:
                - generic [ref=f5e403]:
                  - generic [ref=f5e404]:
                    - paragraph [ref=f5e405]: Awa Sarr
                    - generic [ref=f5e406]: Client
                    - generic [ref=f5e408]: Parrainage standard
                  - generic [ref=f5e410]:
                    - generic [ref=f5e411]:
                      - generic [ref=f5e414]: "Téléphone :"
                      - generic [ref=f5e415]: "+221773609222"
                    - generic [ref=f5e416]:
                      - generic [ref=f5e420]: "Email :"
                      - generic [ref=f5e421]: c1.l12e1-a-3cafe5.773609222@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e423] [cursor=pointer]
              - listitem [ref=f5e428]:
                - generic [ref=f5e429]:
                  - generic [ref=f5e430]:
                    - paragraph [ref=f5e431]: Awa Sarr
                    - generic [ref=f5e432]: Client
                    - generic [ref=f5e434]: Parrainage standard
                  - generic [ref=f5e436]:
                    - generic [ref=f5e437]:
                      - generic [ref=f5e440]: "Téléphone :"
                      - generic [ref=f5e441]: "+221775923183"
                    - generic [ref=f5e442]:
                      - generic [ref=f5e446]: "Email :"
                      - generic [ref=f5e447]: c1.l12e1-livreur-3cafe5.775923183@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e449] [cursor=pointer]
              - listitem [ref=f5e454]:
                - generic [ref=f5e455]:
                  - generic [ref=f5e456]:
                    - paragraph [ref=f5e457]: Awa Sarr
                    - generic [ref=f5e458]: Client
                    - generic [ref=f5e460]: Parrainage standard
                  - generic [ref=f5e462]:
                    - generic [ref=f5e463]:
                      - generic [ref=f5e466]: "Téléphone :"
                      - generic [ref=f5e467]: "+221775946821"
                    - generic [ref=f5e468]:
                      - generic [ref=f5e472]: "Email :"
                      - generic [ref=f5e473]: c1.l12d-d-209f6f.775946821@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e475] [cursor=pointer]
              - listitem [ref=f5e480]:
                - generic [ref=f5e481]:
                  - generic [ref=f5e482]:
                    - paragraph [ref=f5e483]: Awa Sarr
                    - generic [ref=f5e484]: Client
                    - generic [ref=f5e486]: Parrainage standard
                  - generic [ref=f5e488]:
                    - generic [ref=f5e489]:
                      - generic [ref=f5e492]: "Téléphone :"
                      - generic [ref=f5e493]: "+221770309255"
                    - generic [ref=f5e494]:
                      - generic [ref=f5e498]: "Email :"
                      - generic [ref=f5e499]: c1.l12d-c-209f6f.770309255@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e501] [cursor=pointer]
              - listitem [ref=f5e506]:
                - generic [ref=f5e507]:
                  - generic [ref=f5e508]:
                    - paragraph [ref=f5e509]: Awa Sarr
                    - generic [ref=f5e510]: Client
                    - generic [ref=f5e512]: Parrainage standard
                  - generic [ref=f5e514]:
                    - generic [ref=f5e515]:
                      - generic [ref=f5e518]: "Téléphone :"
                      - generic [ref=f5e519]: "+221770123481"
                    - generic [ref=f5e520]:
                      - generic [ref=f5e524]: "Email :"
                      - generic [ref=f5e525]: c1.l12d-b-209f6f.770123481@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e527] [cursor=pointer]
              - listitem [ref=f5e532]:
                - generic [ref=f5e533]:
                  - generic [ref=f5e534]:
                    - paragraph [ref=f5e535]: Awa Sarr
                    - generic [ref=f5e536]: Client
                    - generic [ref=f5e538]: Parrainage standard
                  - generic [ref=f5e540]:
                    - generic [ref=f5e541]:
                      - generic [ref=f5e544]: "Téléphone :"
                      - generic [ref=f5e545]: "+221770796297"
                    - generic [ref=f5e546]:
                      - generic [ref=f5e550]: "Email :"
                      - generic [ref=f5e551]: c1.l12d-a-209f6f.770796297@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e553] [cursor=pointer]
              - listitem [ref=f5e558]:
                - generic [ref=f5e559]:
                  - generic [ref=f5e560]:
                    - paragraph [ref=f5e561]: Awa Sarr
                    - generic [ref=f5e562]: Client
                    - generic [ref=f5e564]: Parrainage standard
                  - generic [ref=f5e566]:
                    - generic [ref=f5e567]:
                      - generic [ref=f5e570]: "Téléphone :"
                      - generic [ref=f5e571]: "+221771576408"
                    - generic [ref=f5e572]:
                      - generic [ref=f5e576]: "Email :"
                      - generic [ref=f5e577]: c1.l12c-d-473b27.771576408@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e579] [cursor=pointer]
              - listitem [ref=f5e584]:
                - generic [ref=f5e585]:
                  - generic [ref=f5e586]:
                    - paragraph [ref=f5e587]: Awa Sarr
                    - generic [ref=f5e588]: Client
                    - generic [ref=f5e590]: Parrainage standard
                  - generic [ref=f5e592]:
                    - generic [ref=f5e593]:
                      - generic [ref=f5e596]: "Téléphone :"
                      - generic [ref=f5e597]: "+221775082831"
                    - generic [ref=f5e598]:
                      - generic [ref=f5e602]: "Email :"
                      - generic [ref=f5e603]: c1.l12c-c-473b27.775082831@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e605] [cursor=pointer]
              - listitem [ref=f5e610]:
                - generic [ref=f5e611]:
                  - generic [ref=f5e612]:
                    - paragraph [ref=f5e613]: Awa Sarr
                    - generic [ref=f5e614]: Client
                    - generic [ref=f5e616]: Parrainage standard
                  - generic [ref=f5e618]:
                    - generic [ref=f5e619]:
                      - generic [ref=f5e622]: "Téléphone :"
                      - generic [ref=f5e623]: "+221778446889"
                    - generic [ref=f5e624]:
                      - generic [ref=f5e628]: "Email :"
                      - generic [ref=f5e629]: c1.l12c-b-473b27.778446889@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e631] [cursor=pointer]
              - listitem [ref=f5e636]:
                - generic [ref=f5e637]:
                  - generic [ref=f5e638]:
                    - paragraph [ref=f5e639]: Awa Sarr
                    - generic [ref=f5e640]: Client
                    - generic [ref=f5e642]: Parrainage standard
                  - generic [ref=f5e644]:
                    - generic [ref=f5e645]:
                      - generic [ref=f5e648]: "Téléphone :"
                      - generic [ref=f5e649]: "+221778198100"
                    - generic [ref=f5e650]:
                      - generic [ref=f5e654]: "Email :"
                      - generic [ref=f5e655]: c1.l12c-a-473b27.778198100@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e657] [cursor=pointer]
              - listitem [ref=f5e662]:
                - generic [ref=f5e663]:
                  - generic [ref=f5e664]:
                    - paragraph [ref=f5e665]: Awa Sarr
                    - generic [ref=f5e666]: Client
                    - generic [ref=f5e668]: Parrainage standard
                  - generic [ref=f5e670]:
                    - generic [ref=f5e671]:
                      - generic [ref=f5e674]: "Téléphone :"
                      - generic [ref=f5e675]: "+221777834044"
                    - generic [ref=f5e676]:
                      - generic [ref=f5e680]: "Email :"
                      - generic [ref=f5e681]: c1.l12c-invite-473b27.777834044@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e683] [cursor=pointer]
              - listitem [ref=f5e688]:
                - generic [ref=f5e689]:
                  - generic [ref=f5e690]:
                    - paragraph [ref=f5e691]: Awa Sarr
                    - generic [ref=f5e692]: Client
                    - generic [ref=f5e694]: Parrainage standard
                  - generic [ref=f5e696]:
                    - generic [ref=f5e697]:
                      - generic [ref=f5e700]: "Téléphone :"
                      - generic [ref=f5e701]: "+221778609522"
                    - generic [ref=f5e702]:
                      - generic [ref=f5e706]: "Email :"
                      - generic [ref=f5e707]: c1.l12c-livreur-473b27.778609522@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e709] [cursor=pointer]
              - listitem [ref=f5e714]:
                - generic [ref=f5e715]:
                  - generic [ref=f5e716]:
                    - paragraph [ref=f5e717]: Awa Sarr
                    - generic [ref=f5e718]: Client
                    - generic [ref=f5e720]: Parrainage standard
                  - generic [ref=f5e722]:
                    - generic [ref=f5e723]:
                      - generic [ref=f5e726]: "Téléphone :"
                      - generic [ref=f5e727]: "+221774681793"
                    - generic [ref=f5e728]:
                      - generic [ref=f5e732]: "Email :"
                      - generic [ref=f5e733]: c1.l11cc-g-e09b85.774681793@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e735] [cursor=pointer]
              - listitem [ref=f5e740]:
                - generic [ref=f5e741]:
                  - generic [ref=f5e742]:
                    - paragraph [ref=f5e743]: Awa Sarr
                    - generic [ref=f5e744]: Client
                    - generic [ref=f5e746]: Parrainage standard
                  - generic [ref=f5e748]:
                    - generic [ref=f5e749]:
                      - generic [ref=f5e752]: "Téléphone :"
                      - generic [ref=f5e753]: "+221774018058"
                    - generic [ref=f5e754]:
                      - generic [ref=f5e758]: "Email :"
                      - generic [ref=f5e759]: c1.l11cc-c-e09b85.774018058@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e761] [cursor=pointer]
              - listitem [ref=f5e766]:
                - generic [ref=f5e767]:
                  - generic [ref=f5e768]:
                    - paragraph [ref=f5e769]: Awa Sarr
                    - generic [ref=f5e770]: Client
                    - generic [ref=f5e772]: Parrainage standard
                  - generic [ref=f5e774]:
                    - generic [ref=f5e775]:
                      - generic [ref=f5e778]: "Téléphone :"
                      - generic [ref=f5e779]: "+221771783409"
                    - generic [ref=f5e780]:
                      - generic [ref=f5e784]: "Email :"
                      - generic [ref=f5e785]: c1.l11cc-b-e09b85.771783409@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e787] [cursor=pointer]
              - listitem [ref=f5e792]:
                - generic [ref=f5e793]:
                  - generic [ref=f5e794]:
                    - paragraph [ref=f5e795]: Awa Sarr
                    - generic [ref=f5e796]: Client
                    - generic [ref=f5e798]: Parrainage standard
                  - generic [ref=f5e800]:
                    - generic [ref=f5e801]:
                      - generic [ref=f5e804]: "Téléphone :"
                      - generic [ref=f5e805]: "+221774220332"
                    - generic [ref=f5e806]:
                      - generic [ref=f5e810]: "Email :"
                      - generic [ref=f5e811]: c1.l11cc-a-e09b85.774220332@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e813] [cursor=pointer]
              - listitem [ref=f5e818]:
                - generic [ref=f5e819]:
                  - generic [ref=f5e820]:
                    - paragraph [ref=f5e821]: Awa Sarr
                    - generic [ref=f5e822]: Client
                    - generic [ref=f5e824]: Parrainage standard
                  - generic [ref=f5e826]:
                    - generic [ref=f5e827]:
                      - generic [ref=f5e830]: "Téléphone :"
                      - generic [ref=f5e831]: "+221771872787"
                    - generic [ref=f5e832]:
                      - generic [ref=f5e836]: "Email :"
                      - generic [ref=f5e837]: c1.l11cb-p-a03731.771872787@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e839] [cursor=pointer]
              - listitem [ref=f5e844]:
                - generic [ref=f5e845]:
                  - generic [ref=f5e846]:
                    - paragraph [ref=f5e847]: Awa Sarr
                    - generic [ref=f5e848]: Client
                    - generic [ref=f5e850]: Parrainage standard
                  - generic [ref=f5e852]:
                    - generic [ref=f5e853]:
                      - generic [ref=f5e856]: "Téléphone :"
                      - generic [ref=f5e857]: "+221772490512"
                    - generic [ref=f5e858]:
                      - generic [ref=f5e862]: "Email :"
                      - generic [ref=f5e863]: c1.l11cb-b-a03731.772490512@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e865] [cursor=pointer]
              - listitem [ref=f5e870]:
                - generic [ref=f5e871]:
                  - generic [ref=f5e872]:
                    - paragraph [ref=f5e873]: Awa Sarr
                    - generic [ref=f5e874]: Client
                    - generic [ref=f5e876]: Parrainage standard
                  - generic [ref=f5e878]:
                    - generic [ref=f5e879]:
                      - generic [ref=f5e882]: "Téléphone :"
                      - generic [ref=f5e883]: "+221776903166"
                    - generic [ref=f5e884]:
                      - generic [ref=f5e888]: "Email :"
                      - generic [ref=f5e889]: c1.l11cb-g-a03731.776903166@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e891] [cursor=pointer]
              - listitem [ref=f5e896]:
                - generic [ref=f5e897]:
                  - generic [ref=f5e898]:
                    - paragraph [ref=f5e899]: Awa Sarr
                    - generic [ref=f5e900]: Client
                    - generic [ref=f5e902]: Parrainage standard
                  - generic [ref=f5e904]:
                    - generic [ref=f5e905]:
                      - generic [ref=f5e908]: "Téléphone :"
                      - generic [ref=f5e909]: "+221774478914"
                    - generic [ref=f5e910]:
                      - generic [ref=f5e914]: "Email :"
                      - generic [ref=f5e915]: c1.l11cb-a-a03731.774478914@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e917] [cursor=pointer]
              - listitem [ref=f5e922]:
                - generic [ref=f5e923]:
                  - generic [ref=f5e924]:
                    - paragraph [ref=f5e925]: Assane Badji
                    - generic [ref=f5e926]: Client
                    - generic [ref=f5e928]: Parrainage standard
                  - generic [ref=f5e930]:
                    - generic [ref=f5e931]:
                      - generic [ref=f5e934]: "Téléphone :"
                      - generic [ref=f5e935]: "+221700000224"
                    - generic [ref=f5e936]:
                      - generic [ref=f5e940]: "Email :"
                      - generic [ref=f5e941]: assane.badji.24@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e943] [cursor=pointer]
              - listitem [ref=f5e948]:
                - generic [ref=f5e949]:
                  - generic [ref=f5e950]:
                    - paragraph [ref=f5e951]: Marième Niang
                    - generic [ref=f5e952]: Client
                    - generic [ref=f5e954]: Parrainage standard
                  - generic [ref=f5e956]:
                    - generic [ref=f5e957]:
                      - generic [ref=f5e960]: "Téléphone :"
                      - generic [ref=f5e961]: "+221700000223"
                    - generic [ref=f5e962]:
                      - generic [ref=f5e966]: "Email :"
                      - generic [ref=f5e967]: marieme.niang.23@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e969] [cursor=pointer]
              - listitem [ref=f5e974]:
                - generic [ref=f5e975]:
                  - generic [ref=f5e976]:
                    - paragraph [ref=f5e977]: Omar Gaye
                    - generic [ref=f5e978]: Client
                    - generic [ref=f5e980]: Parrainage standard
                  - generic [ref=f5e982]:
                    - generic [ref=f5e983]:
                      - generic [ref=f5e986]: "Téléphone :"
                      - generic [ref=f5e987]: "+221700000222"
                    - generic [ref=f5e988]:
                      - generic [ref=f5e992]: "Email :"
                      - generic [ref=f5e993]: omar.gaye.22@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e995] [cursor=pointer]
              - listitem [ref=f5e1000]:
                - generic [ref=f5e1001]:
                  - generic [ref=f5e1002]:
                    - paragraph [ref=f5e1003]: Dieynaba Tall
                    - generic [ref=f5e1004]: Client
                    - generic [ref=f5e1006]: Parrainage standard
                  - generic [ref=f5e1008]:
                    - generic [ref=f5e1009]:
                      - generic [ref=f5e1012]: "Téléphone :"
                      - generic [ref=f5e1013]: "+221700000221"
                    - generic [ref=f5e1014]:
                      - generic [ref=f5e1018]: "Email :"
                      - generic [ref=f5e1019]: dieynaba.tall.21@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1021] [cursor=pointer]
              - listitem [ref=f5e1026]:
                - generic [ref=f5e1027]:
                  - generic [ref=f5e1028]:
                    - paragraph [ref=f5e1029]: Saliou Touré
                    - generic [ref=f5e1030]: Client
                    - generic [ref=f5e1032]: Parrainage standard
                  - generic [ref=f5e1034]:
                    - generic [ref=f5e1035]:
                      - generic [ref=f5e1038]: "Téléphone :"
                      - generic [ref=f5e1039]: "+221700000220"
                    - generic [ref=f5e1040]:
                      - generic [ref=f5e1044]: "Email :"
                      - generic [ref=f5e1045]: saliou.toure.20@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1047] [cursor=pointer]
              - listitem [ref=f5e1052]:
                - generic [ref=f5e1053]:
                  - generic [ref=f5e1054]:
                    - paragraph [ref=f5e1055]: Bineta Kane
                    - generic [ref=f5e1056]: Client
                    - generic [ref=f5e1058]: Parrainage standard
                  - generic [ref=f5e1060]:
                    - generic [ref=f5e1061]:
                      - generic [ref=f5e1064]: "Téléphone :"
                      - generic [ref=f5e1065]: "+221700000219"
                    - generic [ref=f5e1066]:
                      - generic [ref=f5e1070]: "Email :"
                      - generic [ref=f5e1071]: bineta.kane.19@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1073] [cursor=pointer]
              - listitem [ref=f5e1078]:
                - generic [ref=f5e1079]:
                  - generic [ref=f5e1080]:
                    - paragraph [ref=f5e1081]: Modou Mboup
                    - generic [ref=f5e1082]: Client
                    - generic [ref=f5e1084]: Parrainage standard
                  - generic [ref=f5e1086]:
                    - generic [ref=f5e1087]:
                      - generic [ref=f5e1090]: "Téléphone :"
                      - generic [ref=f5e1091]: "+221700000218"
                    - generic [ref=f5e1092]:
                      - generic [ref=f5e1096]: "Email :"
                      - generic [ref=f5e1097]: modou.mboup.18@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1099] [cursor=pointer]
              - listitem [ref=f5e1104]:
                - generic [ref=f5e1105]:
                  - generic [ref=f5e1106]:
                    - paragraph [ref=f5e1107]: Yacine Dieng
                    - generic [ref=f5e1108]: Client
                    - generic [ref=f5e1110]: Parrainage standard
                  - generic [ref=f5e1112]:
                    - generic [ref=f5e1113]:
                      - generic [ref=f5e1116]: "Téléphone :"
                      - generic [ref=f5e1117]: "+221700000217"
                    - generic [ref=f5e1118]:
                      - generic [ref=f5e1122]: "Email :"
                      - generic [ref=f5e1123]: yacine.dieng.17@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1125] [cursor=pointer]
              - listitem [ref=f5e1130]:
                - generic [ref=f5e1131]:
                  - generic [ref=f5e1132]:
                    - paragraph [ref=f5e1133]: Ibou Mbengue
                    - generic [ref=f5e1134]: Client
                    - generic [ref=f5e1136]: Parrainage standard
                  - generic [ref=f5e1138]:
                    - generic [ref=f5e1139]:
                      - generic [ref=f5e1142]: "Téléphone :"
                      - generic [ref=f5e1143]: "+221700000216"
                    - generic [ref=f5e1144]:
                      - generic [ref=f5e1148]: "Email :"
                      - generic [ref=f5e1149]: ibou.mbengue.16@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1151] [cursor=pointer]
              - listitem [ref=f5e1156]:
                - generic [ref=f5e1157]:
                  - generic [ref=f5e1158]:
                    - paragraph [ref=f5e1159]: Astou Sow
                    - generic [ref=f5e1160]: Client
                    - generic [ref=f5e1162]: Parrainage standard
                  - generic [ref=f5e1164]:
                    - generic [ref=f5e1165]:
                      - generic [ref=f5e1168]: "Téléphone :"
                      - generic [ref=f5e1169]: "+221700000215"
                    - generic [ref=f5e1170]:
                      - generic [ref=f5e1174]: "Email :"
                      - generic [ref=f5e1175]: astou.sow.15@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1177] [cursor=pointer]
              - listitem [ref=f5e1182]:
                - generic [ref=f5e1183]:
                  - generic [ref=f5e1184]:
                    - paragraph [ref=f5e1185]: Mamadou Kébé
                    - generic [ref=f5e1186]: Client
                    - generic [ref=f5e1188]: Parrainage standard
                  - generic [ref=f5e1190]:
                    - generic [ref=f5e1191]:
                      - generic [ref=f5e1194]: "Téléphone :"
                      - generic [ref=f5e1195]: "+221700000214"
                    - generic [ref=f5e1196]:
                      - generic [ref=f5e1200]: "Email :"
                      - generic [ref=f5e1201]: mamadou.kebe.14@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1203] [cursor=pointer]
              - listitem [ref=f5e1208]:
                - generic [ref=f5e1209]:
                  - generic [ref=f5e1210]:
                    - paragraph [ref=f5e1211]: Fatoumata Camara
                    - generic [ref=f5e1212]: Client
                    - generic [ref=f5e1214]: Parrainage standard
                  - generic [ref=f5e1216]:
                    - generic [ref=f5e1217]:
                      - generic [ref=f5e1220]: "Téléphone :"
                      - generic [ref=f5e1221]: "+221700000213"
                    - generic [ref=f5e1222]:
                      - generic [ref=f5e1226]: "Email :"
                      - generic [ref=f5e1227]: fatoumata.camara.13@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1229] [cursor=pointer]
              - listitem [ref=f5e1234]:
                - generic [ref=f5e1235]:
                  - generic [ref=f5e1236]:
                    - paragraph [ref=f5e1237]: Adama Diouf
                    - generic [ref=f5e1238]: Client
                    - generic [ref=f5e1240]: Parrainage standard
                  - generic [ref=f5e1242]:
                    - generic [ref=f5e1243]:
                      - generic [ref=f5e1246]: "Téléphone :"
                      - generic [ref=f5e1247]: "+221700000212"
                    - generic [ref=f5e1248]:
                      - generic [ref=f5e1252]: "Email :"
                      - generic [ref=f5e1253]: adama.diouf.12@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1255] [cursor=pointer]
              - listitem [ref=f5e1260]:
                - generic [ref=f5e1261]:
                  - generic [ref=f5e1262]:
                    - paragraph [ref=f5e1263]: Rokhaya Ndao
                    - generic [ref=f5e1264]: Client
                    - generic [ref=f5e1266]: Parrainage standard
                  - generic [ref=f5e1268]:
                    - generic [ref=f5e1269]:
                      - generic [ref=f5e1272]: "Téléphone :"
                      - generic [ref=f5e1273]: "+221700000211"
                    - generic [ref=f5e1274]:
                      - generic [ref=f5e1278]: "Email :"
                      - generic [ref=f5e1279]: rokhaya.ndao.11@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1281] [cursor=pointer]
              - listitem [ref=f5e1286]:
                - generic [ref=f5e1287]:
                  - generic [ref=f5e1288]:
                    - paragraph [ref=f5e1289]: Pape Lo
                    - generic [ref=f5e1290]: Client
                    - generic [ref=f5e1292]: Parrainage standard
                  - generic [ref=f5e1294]:
                    - generic [ref=f5e1295]:
                      - generic [ref=f5e1298]: "Téléphone :"
                      - generic [ref=f5e1299]: "+221700000210"
                    - generic [ref=f5e1300]:
                      - generic [ref=f5e1304]: "Email :"
                      - generic [ref=f5e1305]: pape.lo.10@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1307] [cursor=pointer]
              - listitem [ref=f5e1312]:
                - generic [ref=f5e1313]:
                  - generic [ref=f5e1314]:
                    - paragraph [ref=f5e1315]: Coumba Ka
                    - generic [ref=f5e1316]: Client
                    - generic [ref=f5e1318]: Parrainage standard
                  - generic [ref=f5e1320]:
                    - generic [ref=f5e1321]:
                      - generic [ref=f5e1324]: "Téléphone :"
                      - generic [ref=f5e1325]: "+221700000209"
                    - generic [ref=f5e1326]:
                      - generic [ref=f5e1330]: "Email :"
                      - generic [ref=f5e1331]: coumba.ka.09@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1333] [cursor=pointer]
              - listitem [ref=f5e1338]:
                - generic [ref=f5e1339]:
                  - generic [ref=f5e1340]:
                    - paragraph [ref=f5e1341]: Alioune Fall
                    - generic [ref=f5e1342]: Client
                    - generic [ref=f5e1344]: Parrainage standard
                  - generic [ref=f5e1346]:
                    - generic [ref=f5e1347]:
                      - generic [ref=f5e1350]: "Téléphone :"
                      - generic [ref=f5e1351]: "+221700000208"
                    - generic [ref=f5e1352]:
                      - generic [ref=f5e1356]: "Email :"
                      - generic [ref=f5e1357]: alioune.fall.08@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1359] [cursor=pointer]
              - listitem [ref=f5e1364]:
                - generic [ref=f5e1365]:
                  - generic [ref=f5e1366]:
                    - paragraph [ref=f5e1367]: Mame Ndour
                    - generic [ref=f5e1368]: Client
                    - generic [ref=f5e1370]: Parrainage standard
                  - generic [ref=f5e1372]:
                    - generic [ref=f5e1373]:
                      - generic [ref=f5e1376]: "Téléphone :"
                      - generic [ref=f5e1377]: "+221700000207"
                    - generic [ref=f5e1378]:
                      - generic [ref=f5e1382]: "Email :"
                      - generic [ref=f5e1383]: mame.ndour.07@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1385] [cursor=pointer]
              - listitem [ref=f5e1390]:
                - generic [ref=f5e1391]:
                  - generic [ref=f5e1392]:
                    - paragraph [ref=f5e1393]: Babacar Diagne
                    - generic [ref=f5e1394]: Client
                    - generic [ref=f5e1396]: Parrainage standard
                  - generic [ref=f5e1398]:
                    - generic [ref=f5e1399]:
                      - generic [ref=f5e1402]: "Téléphone :"
                      - generic [ref=f5e1403]: "+221700000206"
                    - generic [ref=f5e1404]:
                      - generic [ref=f5e1408]: "Email :"
                      - generic [ref=f5e1409]: babacar.diagne.06@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1411] [cursor=pointer]
              - listitem [ref=f5e1416]:
                - generic [ref=f5e1417]:
                  - generic [ref=f5e1418]:
                    - paragraph [ref=f5e1419]: Ndeye Thiam
                    - generic [ref=f5e1420]: Client
                    - generic [ref=f5e1422]: Parrainage standard
                  - generic [ref=f5e1424]:
                    - generic [ref=f5e1425]:
                      - generic [ref=f5e1428]: "Téléphone :"
                      - generic [ref=f5e1429]: "+221700000205"
                    - generic [ref=f5e1430]:
                      - generic [ref=f5e1434]: "Email :"
                      - generic [ref=f5e1435]: ndeye.thiam.05@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1437] [cursor=pointer]
              - listitem [ref=f5e1442]:
                - generic [ref=f5e1443]:
                  - generic [ref=f5e1444]:
                    - paragraph [ref=f5e1445]: Cheikh Sarr
                    - generic [ref=f5e1446]: Client
                    - generic [ref=f5e1448]: Parrainage standard
                  - generic [ref=f5e1450]:
                    - generic [ref=f5e1451]:
                      - generic [ref=f5e1454]: "Téléphone :"
                      - generic [ref=f5e1455]: "+221700000204"
                    - generic [ref=f5e1456]:
                      - generic [ref=f5e1460]: "Email :"
                      - generic [ref=f5e1461]: cheikh.sarr.04@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1463] [cursor=pointer]
              - listitem [ref=f5e1468]:
                - generic [ref=f5e1469]:
                  - generic [ref=f5e1470]:
                    - paragraph [ref=f5e1471]: Aminata Sène
                    - generic [ref=f5e1472]: Client
                    - generic [ref=f5e1474]: Parrainage standard
                  - generic [ref=f5e1476]:
                    - generic [ref=f5e1477]:
                      - generic [ref=f5e1480]: "Téléphone :"
                      - generic [ref=f5e1481]: "+221700000203"
                    - generic [ref=f5e1482]:
                      - generic [ref=f5e1486]: "Email :"
                      - generic [ref=f5e1487]: aminata.sene.03@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1489] [cursor=pointer]
              - listitem [ref=f5e1494]:
                - generic [ref=f5e1495]:
                  - generic [ref=f5e1496]:
                    - paragraph [ref=f5e1497]: Moussa Sy
                    - generic [ref=f5e1498]: Client
                    - generic [ref=f5e1500]: Parrainage standard
                  - generic [ref=f5e1502]:
                    - generic [ref=f5e1503]:
                      - generic [ref=f5e1506]: "Téléphone :"
                      - generic [ref=f5e1507]: "+221700000202"
                    - generic [ref=f5e1508]:
                      - generic [ref=f5e1512]: "Email :"
                      - generic [ref=f5e1513]: moussa.sy.02@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1515] [cursor=pointer]
              - listitem [ref=f5e1520]:
                - generic [ref=f5e1521]:
                  - generic [ref=f5e1522]:
                    - paragraph [ref=f5e1523]: Awa Diop
                    - generic [ref=f5e1524]: Client
                    - generic [ref=f5e1526]: Parrainage standard
                  - generic [ref=f5e1528]:
                    - generic [ref=f5e1529]:
                      - generic [ref=f5e1532]: "Téléphone :"
                      - generic [ref=f5e1533]: "+221700000201"
                    - generic [ref=f5e1534]:
                      - generic [ref=f5e1538]: "Email :"
                      - generic [ref=f5e1539]: awa.diop.01@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1541] [cursor=pointer]
              - listitem [ref=f5e1546]:
                - generic [ref=f5e1547]:
                  - generic [ref=f5e1548]:
                    - paragraph [ref=f5e1549]: Awa Sow
                    - generic [ref=f5e1550]: Client
                    - generic [ref=f5e1552]: Parrainage standard
                  - generic [ref=f5e1554]:
                    - generic [ref=f5e1555]:
                      - generic [ref=f5e1558]: "Téléphone :"
                      - generic [ref=f5e1559]: "+221700000111"
                    - generic [ref=f5e1560]:
                      - generic [ref=f5e1564]: "Email :"
                      - generic [ref=f5e1565]: awa.sow.mesure@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1567] [cursor=pointer]
              - listitem [ref=f5e1572]:
                - generic [ref=f5e1573]:
                  - generic [ref=f5e1574]:
                    - paragraph [ref=f5e1575]: Mamadou Sall
                    - generic [ref=f5e1576]: Contrôleur
                    - generic [ref=f5e1578]: Parrainage standard
                  - generic [ref=f5e1580]:
                    - generic [ref=f5e1581]:
                      - generic [ref=f5e1584]: "Téléphone :"
                      - generic [ref=f5e1585]: "+221700000110"
                    - generic [ref=f5e1586]:
                      - generic [ref=f5e1590]: "Email :"
                      - generic [ref=f5e1591]: mamadou.sall@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1593] [cursor=pointer]
              - listitem [ref=f5e1598]:
                - generic [ref=f5e1599]:
                  - generic [ref=f5e1600]:
                    - paragraph [ref=f5e1601]: Ndèye Gning
                    - generic [ref=f5e1602]: Partenaire
                    - generic [ref=f5e1604]: Parrainage standard
                  - generic [ref=f5e1606]:
                    - generic [ref=f5e1607]:
                      - generic [ref=f5e1610]: "Téléphone :"
                      - generic [ref=f5e1611]: "+221700000109"
                    - generic [ref=f5e1612]:
                      - generic [ref=f5e1616]: "Email :"
                      - generic [ref=f5e1617]: ndeye.gning@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1619] [cursor=pointer]
              - listitem [ref=f5e1624]:
                - generic [ref=f5e1625]:
                  - generic [ref=f5e1626]:
                    - paragraph [ref=f5e1627]: Lamine Cissé
                    - generic [ref=f5e1628]: Contrôleur
                    - generic [ref=f5e1630]: Parrainage standard
                  - generic [ref=f5e1632]:
                    - generic [ref=f5e1633]:
                      - generic [ref=f5e1636]: "Téléphone :"
                      - generic [ref=f5e1637]: "+221700000108"
                    - generic [ref=f5e1638]:
                      - generic [ref=f5e1642]: "Email :"
                      - generic [ref=f5e1643]: lamine.cisse@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1645] [cursor=pointer]
              - listitem [ref=f5e1650]:
                - generic [ref=f5e1651]:
                  - generic [ref=f5e1652]:
                    - paragraph [ref=f5e1653]: Seynabou Ba
                    - generic [ref=f5e1654]: Contrôleur
                    - generic [ref=f5e1656]: Parrainage standard
                  - generic [ref=f5e1658]:
                    - generic [ref=f5e1659]:
                      - generic [ref=f5e1662]: "Téléphone :"
                      - generic [ref=f5e1663]: "+221700000107"
                    - generic [ref=f5e1664]:
                      - generic [ref=f5e1668]: "Email :"
                      - generic [ref=f5e1669]: seynabou.ba@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1671] [cursor=pointer]
              - listitem [ref=f5e1676]:
                - generic [ref=f5e1677]:
                  - generic [ref=f5e1678]:
                    - paragraph [ref=f5e1679]: Ibrahima Gueye
                    - generic [ref=f5e1680]: Contrôleur
                    - generic [ref=f5e1682]: Parrainage standard
                  - generic [ref=f5e1684]:
                    - generic [ref=f5e1685]:
                      - generic [ref=f5e1688]: "Téléphone :"
                      - generic [ref=f5e1689]: "+221700000106"
                    - generic [ref=f5e1690]:
                      - generic [ref=f5e1694]: "Email :"
                      - generic [ref=f5e1695]: ibrahima.gueye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1697] [cursor=pointer]
              - listitem [ref=f5e1702]:
                - generic [ref=f5e1703]:
                  - generic [ref=f5e1704]:
                    - paragraph [ref=f5e1705]: Fatou Mbaye
                    - generic [ref=f5e1706]: Client
                    - generic [ref=f5e1708]: Parrainage standard
                  - generic [ref=f5e1710]:
                    - generic [ref=f5e1711]:
                      - generic [ref=f5e1714]: "Téléphone :"
                      - generic [ref=f5e1715]: "+221700000105"
                    - generic [ref=f5e1716]:
                      - generic [ref=f5e1720]: "Email :"
                      - generic [ref=f5e1721]: fatou.mbaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1723] [cursor=pointer]
              - listitem [ref=f5e1728]:
                - generic [ref=f5e1729]:
                  - generic [ref=f5e1730]:
                    - paragraph [ref=f5e1731]: Aïda Diallo
                    - generic [ref=f5e1732]: Administrateur
                    - generic [ref=f5e1734]: Parrainage standard
                  - generic [ref=f5e1736]:
                    - generic [ref=f5e1737]:
                      - generic [ref=f5e1740]: "Téléphone :"
                      - generic [ref=f5e1741]: "+221700000104"
                    - generic [ref=f5e1742]:
                      - generic [ref=f5e1746]: "Email :"
                      - generic [ref=f5e1747]: aida.diallo@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1749] [cursor=pointer]
              - listitem [ref=f5e1754]:
                - generic [ref=f5e1755]:
                  - generic [ref=f5e1756]:
                    - paragraph [ref=f5e1757]: Khady Sarr
                    - generic [ref=f5e1758]: Partenaire
                    - generic [ref=f5e1760]: Parrainage standard
                  - generic [ref=f5e1762]:
                    - generic [ref=f5e1763]:
                      - generic [ref=f5e1766]: "Téléphone :"
                      - generic [ref=f5e1767]: "+221700000103"
                    - generic [ref=f5e1768]:
                      - generic [ref=f5e1772]: "Email :"
                      - generic [ref=f5e1773]: khady.sarr@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1775] [cursor=pointer]
              - listitem [ref=f5e1780]:
                - generic [ref=f5e1781]:
                  - generic [ref=f5e1782]:
                    - paragraph [ref=f5e1783]: Ousmane Faye
                    - generic [ref=f5e1784]: Partenaire
                    - generic [ref=f5e1786]: Parrainage standard
                  - generic [ref=f5e1788]:
                    - generic [ref=f5e1789]:
                      - generic [ref=f5e1792]: "Téléphone :"
                      - generic [ref=f5e1793]: "+221700000102"
                    - generic [ref=f5e1794]:
                      - generic [ref=f5e1798]: "Email :"
                      - generic [ref=f5e1799]: ousmane.faye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1801] [cursor=pointer]
              - listitem [ref=f5e1806]:
                - generic [ref=f5e1807]:
                  - generic [ref=f5e1808]:
                    - paragraph [ref=f5e1809]: Mariama Ndiaye
                    - generic [ref=f5e1810]: Partenaire
                    - generic [ref=f5e1812]: Parrainage standard
                  - generic [ref=f5e1814]:
                    - generic [ref=f5e1815]:
                      - generic [ref=f5e1818]: "Téléphone :"
                      - generic [ref=f5e1819]: "+221700000101"
                    - generic [ref=f5e1820]:
                      - generic [ref=f5e1824]: "Email :"
                      - generic [ref=f5e1825]: mariama.ndiaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1827] [cursor=pointer]
              - listitem [ref=f5e1832]:
                - generic [ref=f5e1833]:
                  - generic [ref=f5e1834]:
                    - paragraph [ref=f5e1835]: Fatou Suspendue
                    - generic [ref=f5e1836]: Client
                    - generic [ref=f5e1838]: Parrainage standard
                  - generic [ref=f5e1840]:
                    - generic [ref=f5e1841]:
                      - generic [ref=f5e1844]: "Téléphone :"
                      - generic [ref=f5e1845]: "+221700000008"
                    - generic [ref=f5e1846]:
                      - generic [ref=f5e1850]: "Email :"
                      - generic [ref=f5e1851]: suspendu@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1853] [cursor=pointer]
              - listitem [ref=f5e1858]:
                - generic [ref=f5e1859]:
                  - generic [ref=f5e1860]:
                    - paragraph [ref=f5e1861]: Elhadji SuperAdmin
                    - generic [ref=f5e1862]: Super-administrateur
                    - generic [ref=f5e1864]: Parrainage standard
                  - generic [ref=f5e1866]:
                    - generic [ref=f5e1867]:
                      - generic [ref=f5e1870]: "Téléphone :"
                      - generic [ref=f5e1871]: "+221700000007"
                    - generic [ref=f5e1872]:
                      - generic [ref=f5e1876]: "Email :"
                      - generic [ref=f5e1877]: superadmin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1879] [cursor=pointer]
              - listitem [ref=f5e1884]:
                - generic [ref=f5e1885]:
                  - generic [ref=f5e1886]:
                    - paragraph [ref=f5e1887]: Dior Admin
                    - generic [ref=f5e1888]: Administrateur
                    - generic [ref=f5e1890]: Parrainage standard
                  - generic [ref=f5e1892]:
                    - generic [ref=f5e1893]:
                      - generic [ref=f5e1896]: "Téléphone :"
                      - generic [ref=f5e1897]: "+221700000006"
                    - generic [ref=f5e1898]:
                      - generic [ref=f5e1902]: "Email :"
                      - generic [ref=f5e1903]: admin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1905] [cursor=pointer]
              - listitem [ref=f5e1910]:
                - generic [ref=f5e1911]:
                  - generic [ref=f5e1912]:
                    - paragraph [ref=f5e1913]: Cheikh ControleurA
                    - generic [ref=f5e1914]: Contrôleur
                    - generic [ref=f5e1916]: Parrainage standard
                  - generic [ref=f5e1918]:
                    - generic [ref=f5e1919]:
                      - generic [ref=f5e1922]: "Téléphone :"
                      - generic [ref=f5e1923]: "+221700000005"
                    - generic [ref=f5e1924]:
                      - generic [ref=f5e1928]: "Email :"
                      - generic [ref=f5e1929]: controller-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1931] [cursor=pointer]
              - listitem [ref=f5e1936]:
                - generic [ref=f5e1937]:
                  - generic [ref=f5e1938]:
                    - paragraph [ref=f5e1939]: Bassirou OrgaB
                    - generic [ref=f5e1940]: Partenaire
                    - generic [ref=f5e1942]: Parrainage standard
                  - generic [ref=f5e1944]:
                    - generic [ref=f5e1945]:
                      - generic [ref=f5e1948]: "Téléphone :"
                      - generic [ref=f5e1949]: "+221700000004"
                    - generic [ref=f5e1950]:
                      - generic [ref=f5e1954]: "Email :"
                      - generic [ref=f5e1955]: partner-b@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1957] [cursor=pointer]
              - listitem [ref=f5e1962]:
                - generic [ref=f5e1963]:
                  - generic [ref=f5e1964]:
                    - paragraph [ref=f5e1965]: Aïssatou OrgaA
                    - generic [ref=f5e1966]: Partenaire
                    - generic [ref=f5e1968]: Parrainage standard
                  - generic [ref=f5e1970]:
                    - generic [ref=f5e1971]:
                      - generic [ref=f5e1974]: "Téléphone :"
                      - generic [ref=f5e1975]: "+221700000003"
                    - generic [ref=f5e1976]:
                      - generic [ref=f5e1980]: "Email :"
                      - generic [ref=f5e1981]: partner-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1983] [cursor=pointer]
              - listitem [ref=f5e1988]:
                - generic [ref=f5e1989]:
                  - generic [ref=f5e1990]:
                    - paragraph [ref=f5e1991]: Birame ClientBis
                    - generic [ref=f5e1992]: Client
                    - generic [ref=f5e1994]: Parrainage standard
                  - generic [ref=f5e1996]:
                    - generic [ref=f5e1997]:
                      - generic [ref=f5e2000]: "Téléphone :"
                      - generic [ref=f5e2001]: "+221700000002"
                    - generic [ref=f5e2002]:
                      - generic [ref=f5e2006]: "Email :"
                      - generic [ref=f5e2007]: client-bis@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2009] [cursor=pointer]
              - listitem [ref=f5e2014]:
                - generic [ref=f5e2015]:
                  - generic [ref=f5e2016]:
                    - paragraph [ref=f5e2017]: Awa Client
                    - generic [ref=f5e2018]: Client
                    - generic [ref=f5e2020]: Parrainage standard
                  - generic [ref=f5e2022]:
                    - generic [ref=f5e2023]:
                      - generic [ref=f5e2026]: "Téléphone :"
                      - generic [ref=f5e2027]: "+221700000001"
                    - generic [ref=f5e2028]:
                      - generic [ref=f5e2032]: "Email :"
                      - generic [ref=f5e2033]: client@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2035] [cursor=pointer]
  - alert [ref=f5e2040]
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
      |                                                                                        ^ Error: contrôles responsive de adm-parrainage (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```