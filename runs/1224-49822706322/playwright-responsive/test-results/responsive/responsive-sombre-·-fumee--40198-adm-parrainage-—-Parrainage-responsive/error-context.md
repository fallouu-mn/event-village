# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-parrainage — Parrainage
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-parrainage (sombre)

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
          - generic [ref=f2e214]:
            - link "Accueil de l’administration" [ref=f2e216] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=f2e221]:
              - generic [ref=f2e222]:
                - heading "Parrainage et ambassadeurs" [level=1] [ref=f2e223]
                - paragraph [ref=f2e224]: Taux et durée du parrainage, et comptes nommés ambassadeurs.
              - button "Actualiser" [ref=f2e226] [cursor=pointer]
          - generic [ref=f2e234]:
            - generic [ref=f2e242]:
              - paragraph [ref=f2e243]: Comptes affichés
              - paragraph [ref=f2e244]: "71"
              - paragraph [ref=f2e245]: 71 sans statut d’ambassadeur
            - generic [ref=f2e250]:
              - paragraph [ref=f2e251]: Ambassadeurs
              - paragraph [ref=f2e252]: "0"
              - paragraph [ref=f2e253]: "Taux ambassadeur : 7 % sur les filleuls directs, 3 % sur un billet et 2 % sur les autres achats des filleuls de ses filleuls"
            - generic [ref=f2e259]:
              - paragraph [ref=f2e260]: Durée du parrainage
              - paragraph [ref=f2e261]: 12 mois
              - paragraph [ref=f2e262]: Compte standard ; 24 mois pour un ambassadeur
          - status [ref=f2e263]:
            - paragraph [ref=f2e269]: La personnalisation des taux n’est pas disponible pour le moment.
          - region [ref=f2e270]:
            - generic [ref=f2e271]:
              - heading "Comptes" [level=2] [ref=f2e272]
              - paragraph [ref=f2e273]: Nommez un ambassadeur pour majorer ses commissions sur ses filleuls directs et sur les filleuls de ses filleuls.
            - generic [ref=f2e274]:
              - searchbox "Rechercher un compte" [ref=f2e276]
              - group "Filtrer par statut" [ref=f2e277]:
                - button "Tous" [pressed] [ref=f2e278] [cursor=pointer]
                - button "Ambassadeurs" [ref=f2e281] [cursor=pointer]
                - button "Sans statut d’ambassadeur" [ref=f2e282] [cursor=pointer]
            - list "Comptes du parrainage" [ref=f2e283]:
              - listitem [ref=f2e284]:
                - generic [ref=f2e285]:
                  - generic [ref=f2e286]:
                    - paragraph [ref=f2e287]: Awa Sarr
                    - generic [ref=f2e288]: Client
                    - generic [ref=f2e290]: Parrainage standard
                  - generic [ref=f2e292]:
                    - generic [ref=f2e293]:
                      - generic [ref=f2e296]: "Téléphone :"
                      - generic [ref=f2e297]: "+221777912104"
                    - generic [ref=f2e298]:
                      - generic [ref=f2e302]: "Email :"
                      - generic [ref=f2e303]: c1.l13c1-filleul-presta.777912104@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e305] [cursor=pointer]
              - listitem [ref=f2e310]:
                - generic [ref=f2e311]:
                  - generic [ref=f2e312]:
                    - paragraph [ref=f2e313]: Awa Sarr
                    - generic [ref=f2e314]: Client
                    - generic [ref=f2e316]: Parrainage standard
                  - generic [ref=f2e318]:
                    - generic [ref=f2e319]:
                      - generic [ref=f2e322]: "Téléphone :"
                      - generic [ref=f2e323]: "+221779225225"
                    - generic [ref=f2e324]:
                      - generic [ref=f2e328]: "Email :"
                      - generic [ref=f2e329]: c1.l13c1-filleul-client.779225225@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e331] [cursor=pointer]
              - listitem [ref=f2e336]:
                - generic [ref=f2e337]:
                  - generic [ref=f2e338]:
                    - paragraph [ref=f2e339]: Awa Sarr
                    - generic [ref=f2e340]: Client
                    - generic [ref=f2e342]: Parrainage standard
                  - generic [ref=f2e344]:
                    - generic [ref=f2e345]:
                      - generic [ref=f2e348]: "Téléphone :"
                      - generic [ref=f2e349]: "+221778115641"
                    - generic [ref=f2e350]:
                      - generic [ref=f2e354]: "Email :"
                      - generic [ref=f2e355]: c1.l12e1-e-222187.778115641@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e357] [cursor=pointer]
              - listitem [ref=f2e362]:
                - generic [ref=f2e363]:
                  - generic [ref=f2e364]:
                    - paragraph [ref=f2e365]: Awa Sarr
                    - generic [ref=f2e366]: Client
                    - generic [ref=f2e368]: Parrainage standard
                  - generic [ref=f2e370]:
                    - generic [ref=f2e371]:
                      - generic [ref=f2e374]: "Téléphone :"
                      - generic [ref=f2e375]: "+221772846183"
                    - generic [ref=f2e376]:
                      - generic [ref=f2e380]: "Email :"
                      - generic [ref=f2e381]: c1.l12e1-d-222187.772846183@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e383] [cursor=pointer]
              - listitem [ref=f2e388]:
                - generic [ref=f2e389]:
                  - generic [ref=f2e390]:
                    - paragraph [ref=f2e391]: Awa Sarr
                    - generic [ref=f2e392]: Client
                    - generic [ref=f2e394]: Parrainage standard
                  - generic [ref=f2e396]:
                    - generic [ref=f2e397]:
                      - generic [ref=f2e400]: "Téléphone :"
                      - generic [ref=f2e401]: "+221779279955"
                    - generic [ref=f2e402]:
                      - generic [ref=f2e406]: "Email :"
                      - generic [ref=f2e407]: c1.l12e1-c-222187.779279955@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e409] [cursor=pointer]
              - listitem [ref=f2e414]:
                - generic [ref=f2e415]:
                  - generic [ref=f2e416]:
                    - paragraph [ref=f2e417]: Awa Sarr
                    - generic [ref=f2e418]: Client
                    - generic [ref=f2e420]: Parrainage standard
                  - generic [ref=f2e422]:
                    - generic [ref=f2e423]:
                      - generic [ref=f2e426]: "Téléphone :"
                      - generic [ref=f2e427]: "+221779254055"
                    - generic [ref=f2e428]:
                      - generic [ref=f2e432]: "Email :"
                      - generic [ref=f2e433]: c1.l12e1-b-222187.779254055@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e435] [cursor=pointer]
              - listitem [ref=f2e440]:
                - generic [ref=f2e441]:
                  - generic [ref=f2e442]:
                    - paragraph [ref=f2e443]: Awa Sarr
                    - generic [ref=f2e444]: Client
                    - generic [ref=f2e446]: Parrainage standard
                  - generic [ref=f2e448]:
                    - generic [ref=f2e449]:
                      - generic [ref=f2e452]: "Téléphone :"
                      - generic [ref=f2e453]: "+221771389537"
                    - generic [ref=f2e454]:
                      - generic [ref=f2e458]: "Email :"
                      - generic [ref=f2e459]: c1.l12e1-a-222187.771389537@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e461] [cursor=pointer]
              - listitem [ref=f2e466]:
                - generic [ref=f2e467]:
                  - generic [ref=f2e468]:
                    - paragraph [ref=f2e469]: Awa Sarr
                    - generic [ref=f2e470]: Client
                    - generic [ref=f2e472]: Parrainage standard
                  - generic [ref=f2e474]:
                    - generic [ref=f2e475]:
                      - generic [ref=f2e478]: "Téléphone :"
                      - generic [ref=f2e479]: "+221779448274"
                    - generic [ref=f2e480]:
                      - generic [ref=f2e484]: "Email :"
                      - generic [ref=f2e485]: c1.l12e1-livreur-222187.779448274@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e487] [cursor=pointer]
              - listitem [ref=f2e492]:
                - generic [ref=f2e493]:
                  - generic [ref=f2e494]:
                    - paragraph [ref=f2e495]: Awa Sarr
                    - generic [ref=f2e496]: Client
                    - generic [ref=f2e498]: Parrainage standard
                  - generic [ref=f2e500]:
                    - generic [ref=f2e501]:
                      - generic [ref=f2e504]: "Téléphone :"
                      - generic [ref=f2e505]: "+221779077554"
                    - generic [ref=f2e506]:
                      - generic [ref=f2e510]: "Email :"
                      - generic [ref=f2e511]: c1.l12d-d-88e2ec.779077554@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e513] [cursor=pointer]
              - listitem [ref=f2e518]:
                - generic [ref=f2e519]:
                  - generic [ref=f2e520]:
                    - paragraph [ref=f2e521]: Awa Sarr
                    - generic [ref=f2e522]: Client
                    - generic [ref=f2e524]: Parrainage standard
                  - generic [ref=f2e526]:
                    - generic [ref=f2e527]:
                      - generic [ref=f2e530]: "Téléphone :"
                      - generic [ref=f2e531]: "+221770602698"
                    - generic [ref=f2e532]:
                      - generic [ref=f2e536]: "Email :"
                      - generic [ref=f2e537]: c1.l12d-c-88e2ec.770602698@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e539] [cursor=pointer]
              - listitem [ref=f2e544]:
                - generic [ref=f2e545]:
                  - generic [ref=f2e546]:
                    - paragraph [ref=f2e547]: Awa Sarr
                    - generic [ref=f2e548]: Client
                    - generic [ref=f2e550]: Parrainage standard
                  - generic [ref=f2e552]:
                    - generic [ref=f2e553]:
                      - generic [ref=f2e556]: "Téléphone :"
                      - generic [ref=f2e557]: "+221775941693"
                    - generic [ref=f2e558]:
                      - generic [ref=f2e562]: "Email :"
                      - generic [ref=f2e563]: c1.l12d-b-88e2ec.775941693@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e565] [cursor=pointer]
              - listitem [ref=f2e570]:
                - generic [ref=f2e571]:
                  - generic [ref=f2e572]:
                    - paragraph [ref=f2e573]: Awa Sarr
                    - generic [ref=f2e574]: Client
                    - generic [ref=f2e576]: Parrainage standard
                  - generic [ref=f2e578]:
                    - generic [ref=f2e579]:
                      - generic [ref=f2e582]: "Téléphone :"
                      - generic [ref=f2e583]: "+221776003681"
                    - generic [ref=f2e584]:
                      - generic [ref=f2e588]: "Email :"
                      - generic [ref=f2e589]: c1.l12d-a-88e2ec.776003681@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e591] [cursor=pointer]
              - listitem [ref=f2e596]:
                - generic [ref=f2e597]:
                  - generic [ref=f2e598]:
                    - paragraph [ref=f2e599]: Awa Sarr
                    - generic [ref=f2e600]: Client
                    - generic [ref=f2e602]: Parrainage standard
                  - generic [ref=f2e604]:
                    - generic [ref=f2e605]:
                      - generic [ref=f2e608]: "Téléphone :"
                      - generic [ref=f2e609]: "+221774139195"
                    - generic [ref=f2e610]:
                      - generic [ref=f2e614]: "Email :"
                      - generic [ref=f2e615]: c1.l12c-d-30d357.774139195@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e617] [cursor=pointer]
              - listitem [ref=f2e622]:
                - generic [ref=f2e623]:
                  - generic [ref=f2e624]:
                    - paragraph [ref=f2e625]: Awa Sarr
                    - generic [ref=f2e626]: Client
                    - generic [ref=f2e628]: Parrainage standard
                  - generic [ref=f2e630]:
                    - generic [ref=f2e631]:
                      - generic [ref=f2e634]: "Téléphone :"
                      - generic [ref=f2e635]: "+221771186034"
                    - generic [ref=f2e636]:
                      - generic [ref=f2e640]: "Email :"
                      - generic [ref=f2e641]: c1.l12c-c-30d357.771186034@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e643] [cursor=pointer]
              - listitem [ref=f2e648]:
                - generic [ref=f2e649]:
                  - generic [ref=f2e650]:
                    - paragraph [ref=f2e651]: Awa Sarr
                    - generic [ref=f2e652]: Client
                    - generic [ref=f2e654]: Parrainage standard
                  - generic [ref=f2e656]:
                    - generic [ref=f2e657]:
                      - generic [ref=f2e660]: "Téléphone :"
                      - generic [ref=f2e661]: "+221777646857"
                    - generic [ref=f2e662]:
                      - generic [ref=f2e666]: "Email :"
                      - generic [ref=f2e667]: c1.l12c-b-30d357.777646857@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e669] [cursor=pointer]
              - listitem [ref=f2e674]:
                - generic [ref=f2e675]:
                  - generic [ref=f2e676]:
                    - paragraph [ref=f2e677]: Awa Sarr
                    - generic [ref=f2e678]: Client
                    - generic [ref=f2e680]: Parrainage standard
                  - generic [ref=f2e682]:
                    - generic [ref=f2e683]:
                      - generic [ref=f2e686]: "Téléphone :"
                      - generic [ref=f2e687]: "+221770319578"
                    - generic [ref=f2e688]:
                      - generic [ref=f2e692]: "Email :"
                      - generic [ref=f2e693]: c1.l12c-a-30d357.770319578@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e695] [cursor=pointer]
              - listitem [ref=f2e700]:
                - generic [ref=f2e701]:
                  - generic [ref=f2e702]:
                    - paragraph [ref=f2e703]: Awa Sarr
                    - generic [ref=f2e704]: Client
                    - generic [ref=f2e706]: Parrainage standard
                  - generic [ref=f2e708]:
                    - generic [ref=f2e709]:
                      - generic [ref=f2e712]: "Téléphone :"
                      - generic [ref=f2e713]: "+221779614686"
                    - generic [ref=f2e714]:
                      - generic [ref=f2e718]: "Email :"
                      - generic [ref=f2e719]: c1.l12c-invite-30d357.779614686@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e721] [cursor=pointer]
              - listitem [ref=f2e726]:
                - generic [ref=f2e727]:
                  - generic [ref=f2e728]:
                    - paragraph [ref=f2e729]: Awa Sarr
                    - generic [ref=f2e730]: Client
                    - generic [ref=f2e732]: Parrainage standard
                  - generic [ref=f2e734]:
                    - generic [ref=f2e735]:
                      - generic [ref=f2e738]: "Téléphone :"
                      - generic [ref=f2e739]: "+221778065212"
                    - generic [ref=f2e740]:
                      - generic [ref=f2e744]: "Email :"
                      - generic [ref=f2e745]: c1.l12c-livreur-30d357.778065212@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e747] [cursor=pointer]
              - listitem [ref=f2e752]:
                - generic [ref=f2e753]:
                  - generic [ref=f2e754]:
                    - paragraph [ref=f2e755]: Ndiaga Diagne
                    - generic [ref=f2e756]: Contrôleur
                    - generic [ref=f2e758]: Parrainage standard
                  - generic [ref=f2e760]:
                    - generic [ref=f2e761]:
                      - generic [ref=f2e764]: "Téléphone :"
                      - generic [ref=f2e765]: "+221768467470"
                    - generic [ref=f2e766]:
                      - generic [ref=f2e770]: "Email :"
                      - generic [ref=f2e771]: k2.l11cc-2bd082.768467470@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e773] [cursor=pointer]
              - listitem [ref=f2e778]:
                - generic [ref=f2e779]:
                  - generic [ref=f2e780]:
                    - paragraph [ref=f2e781]: Awa Sarr
                    - generic [ref=f2e782]: Client
                    - generic [ref=f2e784]: Parrainage standard
                  - generic [ref=f2e786]:
                    - generic [ref=f2e787]:
                      - generic [ref=f2e790]: "Téléphone :"
                      - generic [ref=f2e791]: "+221770048722"
                    - generic [ref=f2e792]:
                      - generic [ref=f2e796]: "Email :"
                      - generic [ref=f2e797]: c1.l11cc-g-2bd082.770048722@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e799] [cursor=pointer]
              - listitem [ref=f2e804]:
                - generic [ref=f2e805]:
                  - generic [ref=f2e806]:
                    - paragraph [ref=f2e807]: Awa Sarr
                    - generic [ref=f2e808]: Client
                    - generic [ref=f2e810]: Parrainage standard
                  - generic [ref=f2e812]:
                    - generic [ref=f2e813]:
                      - generic [ref=f2e816]: "Téléphone :"
                      - generic [ref=f2e817]: "+221772045346"
                    - generic [ref=f2e818]:
                      - generic [ref=f2e822]: "Email :"
                      - generic [ref=f2e823]: c1.l11cb-c1-9fba17.772045346@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e825] [cursor=pointer]
              - listitem [ref=f2e830]:
                - generic [ref=f2e831]:
                  - generic [ref=f2e832]:
                    - paragraph [ref=f2e833]: Awa Sarr
                    - generic [ref=f2e834]: Client
                    - generic [ref=f2e836]: Parrainage standard
                  - generic [ref=f2e838]:
                    - generic [ref=f2e839]:
                      - generic [ref=f2e842]: "Téléphone :"
                      - generic [ref=f2e843]: "+221775010659"
                    - generic [ref=f2e844]:
                      - generic [ref=f2e848]: "Email :"
                      - generic [ref=f2e849]: c1.l11cc-c-2bd082.775010659@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e851] [cursor=pointer]
              - listitem [ref=f2e856]:
                - generic [ref=f2e857]:
                  - generic [ref=f2e858]:
                    - paragraph [ref=f2e859]: Awa Sarr
                    - generic [ref=f2e860]: Client
                    - generic [ref=f2e862]: Parrainage standard
                  - generic [ref=f2e864]:
                    - generic [ref=f2e865]:
                      - generic [ref=f2e868]: "Téléphone :"
                      - generic [ref=f2e869]: "+221779145788"
                    - generic [ref=f2e870]:
                      - generic [ref=f2e874]: "Email :"
                      - generic [ref=f2e875]: c1.l11cc-b-2bd082.779145788@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e877] [cursor=pointer]
              - listitem [ref=f2e882]:
                - generic [ref=f2e883]:
                  - generic [ref=f2e884]:
                    - paragraph [ref=f2e885]: Awa Sarr
                    - generic [ref=f2e886]: Client
                    - generic [ref=f2e888]: Parrainage standard
                  - generic [ref=f2e890]:
                    - generic [ref=f2e891]:
                      - generic [ref=f2e894]: "Téléphone :"
                      - generic [ref=f2e895]: "+221770263096"
                    - generic [ref=f2e896]:
                      - generic [ref=f2e900]: "Email :"
                      - generic [ref=f2e901]: c1.l11cc-a-2bd082.770263096@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e903] [cursor=pointer]
              - listitem [ref=f2e908]:
                - generic [ref=f2e909]:
                  - generic [ref=f2e910]:
                    - paragraph [ref=f2e911]: Awa Sarr
                    - generic [ref=f2e912]: Client
                    - generic [ref=f2e914]: Parrainage standard
                  - generic [ref=f2e916]:
                    - generic [ref=f2e917]:
                      - generic [ref=f2e920]: "Téléphone :"
                      - generic [ref=f2e921]: "+221779794298"
                    - generic [ref=f2e922]:
                      - generic [ref=f2e926]: "Email :"
                      - generic [ref=f2e927]: c1.l11cb-p-9fba17.779794298@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e929] [cursor=pointer]
              - listitem [ref=f2e934]:
                - generic [ref=f2e935]:
                  - generic [ref=f2e936]:
                    - paragraph [ref=f2e937]: Awa Sarr
                    - generic [ref=f2e938]: Client
                    - generic [ref=f2e940]: Parrainage standard
                  - generic [ref=f2e942]:
                    - generic [ref=f2e943]:
                      - generic [ref=f2e946]: "Téléphone :"
                      - generic [ref=f2e947]: "+221777256417"
                    - generic [ref=f2e948]:
                      - generic [ref=f2e952]: "Email :"
                      - generic [ref=f2e953]: c1.l11cb-b-9fba17.777256417@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e955] [cursor=pointer]
              - listitem [ref=f2e960]:
                - generic [ref=f2e961]:
                  - generic [ref=f2e962]:
                    - paragraph [ref=f2e963]: Awa Sarr
                    - generic [ref=f2e964]: Client
                    - generic [ref=f2e966]: Parrainage standard
                  - generic [ref=f2e968]:
                    - generic [ref=f2e969]:
                      - generic [ref=f2e972]: "Téléphone :"
                      - generic [ref=f2e973]: "+221772489091"
                    - generic [ref=f2e974]:
                      - generic [ref=f2e978]: "Email :"
                      - generic [ref=f2e979]: c1.l11cb-g-9fba17.772489091@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e981] [cursor=pointer]
              - listitem [ref=f2e986]:
                - generic [ref=f2e987]:
                  - generic [ref=f2e988]:
                    - paragraph [ref=f2e989]: Awa Sarr
                    - generic [ref=f2e990]: Client
                    - generic [ref=f2e992]: Parrainage standard
                  - generic [ref=f2e994]:
                    - generic [ref=f2e995]:
                      - generic [ref=f2e998]: "Téléphone :"
                      - generic [ref=f2e999]: "+221772659225"
                    - generic [ref=f2e1000]:
                      - generic [ref=f2e1004]: "Email :"
                      - generic [ref=f2e1005]: c1.l11cb-a-9fba17.772659225@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1007] [cursor=pointer]
              - listitem [ref=f2e1012]:
                - generic [ref=f2e1013]:
                  - generic [ref=f2e1014]:
                    - paragraph [ref=f2e1015]: Assane Badji
                    - generic [ref=f2e1016]: Client
                    - generic [ref=f2e1018]: Parrainage standard
                  - generic [ref=f2e1020]:
                    - generic [ref=f2e1021]:
                      - generic [ref=f2e1024]: "Téléphone :"
                      - generic [ref=f2e1025]: "+221700000224"
                    - generic [ref=f2e1026]:
                      - generic [ref=f2e1030]: "Email :"
                      - generic [ref=f2e1031]: assane.badji.24@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1033] [cursor=pointer]
              - listitem [ref=f2e1038]:
                - generic [ref=f2e1039]:
                  - generic [ref=f2e1040]:
                    - paragraph [ref=f2e1041]: Marième Niang
                    - generic [ref=f2e1042]: Client
                    - generic [ref=f2e1044]: Parrainage standard
                  - generic [ref=f2e1046]:
                    - generic [ref=f2e1047]:
                      - generic [ref=f2e1050]: "Téléphone :"
                      - generic [ref=f2e1051]: "+221700000223"
                    - generic [ref=f2e1052]:
                      - generic [ref=f2e1056]: "Email :"
                      - generic [ref=f2e1057]: marieme.niang.23@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1059] [cursor=pointer]
              - listitem [ref=f2e1064]:
                - generic [ref=f2e1065]:
                  - generic [ref=f2e1066]:
                    - paragraph [ref=f2e1067]: Omar Gaye
                    - generic [ref=f2e1068]: Client
                    - generic [ref=f2e1070]: Parrainage standard
                  - generic [ref=f2e1072]:
                    - generic [ref=f2e1073]:
                      - generic [ref=f2e1076]: "Téléphone :"
                      - generic [ref=f2e1077]: "+221700000222"
                    - generic [ref=f2e1078]:
                      - generic [ref=f2e1082]: "Email :"
                      - generic [ref=f2e1083]: omar.gaye.22@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1085] [cursor=pointer]
              - listitem [ref=f2e1090]:
                - generic [ref=f2e1091]:
                  - generic [ref=f2e1092]:
                    - paragraph [ref=f2e1093]: Dieynaba Tall
                    - generic [ref=f2e1094]: Client
                    - generic [ref=f2e1096]: Parrainage standard
                  - generic [ref=f2e1098]:
                    - generic [ref=f2e1099]:
                      - generic [ref=f2e1102]: "Téléphone :"
                      - generic [ref=f2e1103]: "+221700000221"
                    - generic [ref=f2e1104]:
                      - generic [ref=f2e1108]: "Email :"
                      - generic [ref=f2e1109]: dieynaba.tall.21@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1111] [cursor=pointer]
              - listitem [ref=f2e1116]:
                - generic [ref=f2e1117]:
                  - generic [ref=f2e1118]:
                    - paragraph [ref=f2e1119]: Saliou Touré
                    - generic [ref=f2e1120]: Client
                    - generic [ref=f2e1122]: Parrainage standard
                  - generic [ref=f2e1124]:
                    - generic [ref=f2e1125]:
                      - generic [ref=f2e1128]: "Téléphone :"
                      - generic [ref=f2e1129]: "+221700000220"
                    - generic [ref=f2e1130]:
                      - generic [ref=f2e1134]: "Email :"
                      - generic [ref=f2e1135]: saliou.toure.20@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1137] [cursor=pointer]
              - listitem [ref=f2e1142]:
                - generic [ref=f2e1143]:
                  - generic [ref=f2e1144]:
                    - paragraph [ref=f2e1145]: Bineta Kane
                    - generic [ref=f2e1146]: Client
                    - generic [ref=f2e1148]: Parrainage standard
                  - generic [ref=f2e1150]:
                    - generic [ref=f2e1151]:
                      - generic [ref=f2e1154]: "Téléphone :"
                      - generic [ref=f2e1155]: "+221700000219"
                    - generic [ref=f2e1156]:
                      - generic [ref=f2e1160]: "Email :"
                      - generic [ref=f2e1161]: bineta.kane.19@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1163] [cursor=pointer]
              - listitem [ref=f2e1168]:
                - generic [ref=f2e1169]:
                  - generic [ref=f2e1170]:
                    - paragraph [ref=f2e1171]: Modou Mboup
                    - generic [ref=f2e1172]: Client
                    - generic [ref=f2e1174]: Parrainage standard
                  - generic [ref=f2e1176]:
                    - generic [ref=f2e1177]:
                      - generic [ref=f2e1180]: "Téléphone :"
                      - generic [ref=f2e1181]: "+221700000218"
                    - generic [ref=f2e1182]:
                      - generic [ref=f2e1186]: "Email :"
                      - generic [ref=f2e1187]: modou.mboup.18@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1189] [cursor=pointer]
              - listitem [ref=f2e1194]:
                - generic [ref=f2e1195]:
                  - generic [ref=f2e1196]:
                    - paragraph [ref=f2e1197]: Yacine Dieng
                    - generic [ref=f2e1198]: Client
                    - generic [ref=f2e1200]: Parrainage standard
                  - generic [ref=f2e1202]:
                    - generic [ref=f2e1203]:
                      - generic [ref=f2e1206]: "Téléphone :"
                      - generic [ref=f2e1207]: "+221700000217"
                    - generic [ref=f2e1208]:
                      - generic [ref=f2e1212]: "Email :"
                      - generic [ref=f2e1213]: yacine.dieng.17@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1215] [cursor=pointer]
              - listitem [ref=f2e1220]:
                - generic [ref=f2e1221]:
                  - generic [ref=f2e1222]:
                    - paragraph [ref=f2e1223]: Ibou Mbengue
                    - generic [ref=f2e1224]: Client
                    - generic [ref=f2e1226]: Parrainage standard
                  - generic [ref=f2e1228]:
                    - generic [ref=f2e1229]:
                      - generic [ref=f2e1232]: "Téléphone :"
                      - generic [ref=f2e1233]: "+221700000216"
                    - generic [ref=f2e1234]:
                      - generic [ref=f2e1238]: "Email :"
                      - generic [ref=f2e1239]: ibou.mbengue.16@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1241] [cursor=pointer]
              - listitem [ref=f2e1246]:
                - generic [ref=f2e1247]:
                  - generic [ref=f2e1248]:
                    - paragraph [ref=f2e1249]: Astou Sow
                    - generic [ref=f2e1250]: Client
                    - generic [ref=f2e1252]: Parrainage standard
                  - generic [ref=f2e1254]:
                    - generic [ref=f2e1255]:
                      - generic [ref=f2e1258]: "Téléphone :"
                      - generic [ref=f2e1259]: "+221700000215"
                    - generic [ref=f2e1260]:
                      - generic [ref=f2e1264]: "Email :"
                      - generic [ref=f2e1265]: astou.sow.15@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1267] [cursor=pointer]
              - listitem [ref=f2e1272]:
                - generic [ref=f2e1273]:
                  - generic [ref=f2e1274]:
                    - paragraph [ref=f2e1275]: Mamadou Kébé
                    - generic [ref=f2e1276]: Client
                    - generic [ref=f2e1278]: Parrainage standard
                  - generic [ref=f2e1280]:
                    - generic [ref=f2e1281]:
                      - generic [ref=f2e1284]: "Téléphone :"
                      - generic [ref=f2e1285]: "+221700000214"
                    - generic [ref=f2e1286]:
                      - generic [ref=f2e1290]: "Email :"
                      - generic [ref=f2e1291]: mamadou.kebe.14@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1293] [cursor=pointer]
              - listitem [ref=f2e1298]:
                - generic [ref=f2e1299]:
                  - generic [ref=f2e1300]:
                    - paragraph [ref=f2e1301]: Fatoumata Camara
                    - generic [ref=f2e1302]: Client
                    - generic [ref=f2e1304]: Parrainage standard
                  - generic [ref=f2e1306]:
                    - generic [ref=f2e1307]:
                      - generic [ref=f2e1310]: "Téléphone :"
                      - generic [ref=f2e1311]: "+221700000213"
                    - generic [ref=f2e1312]:
                      - generic [ref=f2e1316]: "Email :"
                      - generic [ref=f2e1317]: fatoumata.camara.13@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1319] [cursor=pointer]
              - listitem [ref=f2e1324]:
                - generic [ref=f2e1325]:
                  - generic [ref=f2e1326]:
                    - paragraph [ref=f2e1327]: Adama Diouf
                    - generic [ref=f2e1328]: Client
                    - generic [ref=f2e1330]: Parrainage standard
                  - generic [ref=f2e1332]:
                    - generic [ref=f2e1333]:
                      - generic [ref=f2e1336]: "Téléphone :"
                      - generic [ref=f2e1337]: "+221700000212"
                    - generic [ref=f2e1338]:
                      - generic [ref=f2e1342]: "Email :"
                      - generic [ref=f2e1343]: adama.diouf.12@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1345] [cursor=pointer]
              - listitem [ref=f2e1350]:
                - generic [ref=f2e1351]:
                  - generic [ref=f2e1352]:
                    - paragraph [ref=f2e1353]: Rokhaya Ndao
                    - generic [ref=f2e1354]: Client
                    - generic [ref=f2e1356]: Parrainage standard
                  - generic [ref=f2e1358]:
                    - generic [ref=f2e1359]:
                      - generic [ref=f2e1362]: "Téléphone :"
                      - generic [ref=f2e1363]: "+221700000211"
                    - generic [ref=f2e1364]:
                      - generic [ref=f2e1368]: "Email :"
                      - generic [ref=f2e1369]: rokhaya.ndao.11@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1371] [cursor=pointer]
              - listitem [ref=f2e1376]:
                - generic [ref=f2e1377]:
                  - generic [ref=f2e1378]:
                    - paragraph [ref=f2e1379]: Pape Lo
                    - generic [ref=f2e1380]: Client
                    - generic [ref=f2e1382]: Parrainage standard
                  - generic [ref=f2e1384]:
                    - generic [ref=f2e1385]:
                      - generic [ref=f2e1388]: "Téléphone :"
                      - generic [ref=f2e1389]: "+221700000210"
                    - generic [ref=f2e1390]:
                      - generic [ref=f2e1394]: "Email :"
                      - generic [ref=f2e1395]: pape.lo.10@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1397] [cursor=pointer]
              - listitem [ref=f2e1402]:
                - generic [ref=f2e1403]:
                  - generic [ref=f2e1404]:
                    - paragraph [ref=f2e1405]: Coumba Ka
                    - generic [ref=f2e1406]: Client
                    - generic [ref=f2e1408]: Parrainage standard
                  - generic [ref=f2e1410]:
                    - generic [ref=f2e1411]:
                      - generic [ref=f2e1414]: "Téléphone :"
                      - generic [ref=f2e1415]: "+221700000209"
                    - generic [ref=f2e1416]:
                      - generic [ref=f2e1420]: "Email :"
                      - generic [ref=f2e1421]: coumba.ka.09@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1423] [cursor=pointer]
              - listitem [ref=f2e1428]:
                - generic [ref=f2e1429]:
                  - generic [ref=f2e1430]:
                    - paragraph [ref=f2e1431]: Alioune Fall
                    - generic [ref=f2e1432]: Client
                    - generic [ref=f2e1434]: Parrainage standard
                  - generic [ref=f2e1436]:
                    - generic [ref=f2e1437]:
                      - generic [ref=f2e1440]: "Téléphone :"
                      - generic [ref=f2e1441]: "+221700000208"
                    - generic [ref=f2e1442]:
                      - generic [ref=f2e1446]: "Email :"
                      - generic [ref=f2e1447]: alioune.fall.08@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1449] [cursor=pointer]
              - listitem [ref=f2e1454]:
                - generic [ref=f2e1455]:
                  - generic [ref=f2e1456]:
                    - paragraph [ref=f2e1457]: Mame Ndour
                    - generic [ref=f2e1458]: Client
                    - generic [ref=f2e1460]: Parrainage standard
                  - generic [ref=f2e1462]:
                    - generic [ref=f2e1463]:
                      - generic [ref=f2e1466]: "Téléphone :"
                      - generic [ref=f2e1467]: "+221700000207"
                    - generic [ref=f2e1468]:
                      - generic [ref=f2e1472]: "Email :"
                      - generic [ref=f2e1473]: mame.ndour.07@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1475] [cursor=pointer]
              - listitem [ref=f2e1480]:
                - generic [ref=f2e1481]:
                  - generic [ref=f2e1482]:
                    - paragraph [ref=f2e1483]: Babacar Diagne
                    - generic [ref=f2e1484]: Client
                    - generic [ref=f2e1486]: Parrainage standard
                  - generic [ref=f2e1488]:
                    - generic [ref=f2e1489]:
                      - generic [ref=f2e1492]: "Téléphone :"
                      - generic [ref=f2e1493]: "+221700000206"
                    - generic [ref=f2e1494]:
                      - generic [ref=f2e1498]: "Email :"
                      - generic [ref=f2e1499]: babacar.diagne.06@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1501] [cursor=pointer]
              - listitem [ref=f2e1506]:
                - generic [ref=f2e1507]:
                  - generic [ref=f2e1508]:
                    - paragraph [ref=f2e1509]: Ndeye Thiam
                    - generic [ref=f2e1510]: Client
                    - generic [ref=f2e1512]: Parrainage standard
                  - generic [ref=f2e1514]:
                    - generic [ref=f2e1515]:
                      - generic [ref=f2e1518]: "Téléphone :"
                      - generic [ref=f2e1519]: "+221700000205"
                    - generic [ref=f2e1520]:
                      - generic [ref=f2e1524]: "Email :"
                      - generic [ref=f2e1525]: ndeye.thiam.05@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1527] [cursor=pointer]
              - listitem [ref=f2e1532]:
                - generic [ref=f2e1533]:
                  - generic [ref=f2e1534]:
                    - paragraph [ref=f2e1535]: Cheikh Sarr
                    - generic [ref=f2e1536]: Client
                    - generic [ref=f2e1538]: Parrainage standard
                  - generic [ref=f2e1540]:
                    - generic [ref=f2e1541]:
                      - generic [ref=f2e1544]: "Téléphone :"
                      - generic [ref=f2e1545]: "+221700000204"
                    - generic [ref=f2e1546]:
                      - generic [ref=f2e1550]: "Email :"
                      - generic [ref=f2e1551]: cheikh.sarr.04@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1553] [cursor=pointer]
              - listitem [ref=f2e1558]:
                - generic [ref=f2e1559]:
                  - generic [ref=f2e1560]:
                    - paragraph [ref=f2e1561]: Aminata Sène
                    - generic [ref=f2e1562]: Client
                    - generic [ref=f2e1564]: Parrainage standard
                  - generic [ref=f2e1566]:
                    - generic [ref=f2e1567]:
                      - generic [ref=f2e1570]: "Téléphone :"
                      - generic [ref=f2e1571]: "+221700000203"
                    - generic [ref=f2e1572]:
                      - generic [ref=f2e1576]: "Email :"
                      - generic [ref=f2e1577]: aminata.sene.03@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1579] [cursor=pointer]
              - listitem [ref=f2e1584]:
                - generic [ref=f2e1585]:
                  - generic [ref=f2e1586]:
                    - paragraph [ref=f2e1587]: Moussa Sy
                    - generic [ref=f2e1588]: Client
                    - generic [ref=f2e1590]: Parrainage standard
                  - generic [ref=f2e1592]:
                    - generic [ref=f2e1593]:
                      - generic [ref=f2e1596]: "Téléphone :"
                      - generic [ref=f2e1597]: "+221700000202"
                    - generic [ref=f2e1598]:
                      - generic [ref=f2e1602]: "Email :"
                      - generic [ref=f2e1603]: moussa.sy.02@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1605] [cursor=pointer]
              - listitem [ref=f2e1610]:
                - generic [ref=f2e1611]:
                  - generic [ref=f2e1612]:
                    - paragraph [ref=f2e1613]: Awa Diop
                    - generic [ref=f2e1614]: Client
                    - generic [ref=f2e1616]: Parrainage standard
                  - generic [ref=f2e1618]:
                    - generic [ref=f2e1619]:
                      - generic [ref=f2e1622]: "Téléphone :"
                      - generic [ref=f2e1623]: "+221700000201"
                    - generic [ref=f2e1624]:
                      - generic [ref=f2e1628]: "Email :"
                      - generic [ref=f2e1629]: awa.diop.01@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1631] [cursor=pointer]
              - listitem [ref=f2e1636]:
                - generic [ref=f2e1637]:
                  - generic [ref=f2e1638]:
                    - paragraph [ref=f2e1639]: Awa Sow
                    - generic [ref=f2e1640]: Client
                    - generic [ref=f2e1642]: Parrainage standard
                  - generic [ref=f2e1644]:
                    - generic [ref=f2e1645]:
                      - generic [ref=f2e1648]: "Téléphone :"
                      - generic [ref=f2e1649]: "+221700000111"
                    - generic [ref=f2e1650]:
                      - generic [ref=f2e1654]: "Email :"
                      - generic [ref=f2e1655]: awa.sow.mesure@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1657] [cursor=pointer]
              - listitem [ref=f2e1662]:
                - generic [ref=f2e1663]:
                  - generic [ref=f2e1664]:
                    - paragraph [ref=f2e1665]: Mamadou Sall
                    - generic [ref=f2e1666]: Contrôleur
                    - generic [ref=f2e1668]: Parrainage standard
                  - generic [ref=f2e1670]:
                    - generic [ref=f2e1671]:
                      - generic [ref=f2e1674]: "Téléphone :"
                      - generic [ref=f2e1675]: "+221700000110"
                    - generic [ref=f2e1676]:
                      - generic [ref=f2e1680]: "Email :"
                      - generic [ref=f2e1681]: mamadou.sall@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1683] [cursor=pointer]
              - listitem [ref=f2e1688]:
                - generic [ref=f2e1689]:
                  - generic [ref=f2e1690]:
                    - paragraph [ref=f2e1691]: Ndèye Gning
                    - generic [ref=f2e1692]: Partenaire
                    - generic [ref=f2e1694]: Parrainage standard
                  - generic [ref=f2e1696]:
                    - generic [ref=f2e1697]:
                      - generic [ref=f2e1700]: "Téléphone :"
                      - generic [ref=f2e1701]: "+221700000109"
                    - generic [ref=f2e1702]:
                      - generic [ref=f2e1706]: "Email :"
                      - generic [ref=f2e1707]: ndeye.gning@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1709] [cursor=pointer]
              - listitem [ref=f2e1714]:
                - generic [ref=f2e1715]:
                  - generic [ref=f2e1716]:
                    - paragraph [ref=f2e1717]: Lamine Cissé
                    - generic [ref=f2e1718]: Contrôleur
                    - generic [ref=f2e1720]: Parrainage standard
                  - generic [ref=f2e1722]:
                    - generic [ref=f2e1723]:
                      - generic [ref=f2e1726]: "Téléphone :"
                      - generic [ref=f2e1727]: "+221700000108"
                    - generic [ref=f2e1728]:
                      - generic [ref=f2e1732]: "Email :"
                      - generic [ref=f2e1733]: lamine.cisse@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1735] [cursor=pointer]
              - listitem [ref=f2e1740]:
                - generic [ref=f2e1741]:
                  - generic [ref=f2e1742]:
                    - paragraph [ref=f2e1743]: Seynabou Ba
                    - generic [ref=f2e1744]: Contrôleur
                    - generic [ref=f2e1746]: Parrainage standard
                  - generic [ref=f2e1748]:
                    - generic [ref=f2e1749]:
                      - generic [ref=f2e1752]: "Téléphone :"
                      - generic [ref=f2e1753]: "+221700000107"
                    - generic [ref=f2e1754]:
                      - generic [ref=f2e1758]: "Email :"
                      - generic [ref=f2e1759]: seynabou.ba@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1761] [cursor=pointer]
              - listitem [ref=f2e1766]:
                - generic [ref=f2e1767]:
                  - generic [ref=f2e1768]:
                    - paragraph [ref=f2e1769]: Ibrahima Gueye
                    - generic [ref=f2e1770]: Contrôleur
                    - generic [ref=f2e1772]: Parrainage standard
                  - generic [ref=f2e1774]:
                    - generic [ref=f2e1775]:
                      - generic [ref=f2e1778]: "Téléphone :"
                      - generic [ref=f2e1779]: "+221700000106"
                    - generic [ref=f2e1780]:
                      - generic [ref=f2e1784]: "Email :"
                      - generic [ref=f2e1785]: ibrahima.gueye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1787] [cursor=pointer]
              - listitem [ref=f2e1792]:
                - generic [ref=f2e1793]:
                  - generic [ref=f2e1794]:
                    - paragraph [ref=f2e1795]: Fatou Mbaye
                    - generic [ref=f2e1796]: Client
                    - generic [ref=f2e1798]: Parrainage standard
                  - generic [ref=f2e1800]:
                    - generic [ref=f2e1801]:
                      - generic [ref=f2e1804]: "Téléphone :"
                      - generic [ref=f2e1805]: "+221700000105"
                    - generic [ref=f2e1806]:
                      - generic [ref=f2e1810]: "Email :"
                      - generic [ref=f2e1811]: fatou.mbaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1813] [cursor=pointer]
              - listitem [ref=f2e1818]:
                - generic [ref=f2e1819]:
                  - generic [ref=f2e1820]:
                    - paragraph [ref=f2e1821]: Aïda Diallo
                    - generic [ref=f2e1822]: Administrateur
                    - generic [ref=f2e1824]: Parrainage standard
                  - generic [ref=f2e1826]:
                    - generic [ref=f2e1827]:
                      - generic [ref=f2e1830]: "Téléphone :"
                      - generic [ref=f2e1831]: "+221700000104"
                    - generic [ref=f2e1832]:
                      - generic [ref=f2e1836]: "Email :"
                      - generic [ref=f2e1837]: aida.diallo@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1839] [cursor=pointer]
              - listitem [ref=f2e1844]:
                - generic [ref=f2e1845]:
                  - generic [ref=f2e1846]:
                    - paragraph [ref=f2e1847]: Khady Sarr
                    - generic [ref=f2e1848]: Partenaire
                    - generic [ref=f2e1850]: Parrainage standard
                  - generic [ref=f2e1852]:
                    - generic [ref=f2e1853]:
                      - generic [ref=f2e1856]: "Téléphone :"
                      - generic [ref=f2e1857]: "+221700000103"
                    - generic [ref=f2e1858]:
                      - generic [ref=f2e1862]: "Email :"
                      - generic [ref=f2e1863]: khady.sarr@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1865] [cursor=pointer]
              - listitem [ref=f2e1870]:
                - generic [ref=f2e1871]:
                  - generic [ref=f2e1872]:
                    - paragraph [ref=f2e1873]: Ousmane Faye
                    - generic [ref=f2e1874]: Partenaire
                    - generic [ref=f2e1876]: Parrainage standard
                  - generic [ref=f2e1878]:
                    - generic [ref=f2e1879]:
                      - generic [ref=f2e1882]: "Téléphone :"
                      - generic [ref=f2e1883]: "+221700000102"
                    - generic [ref=f2e1884]:
                      - generic [ref=f2e1888]: "Email :"
                      - generic [ref=f2e1889]: ousmane.faye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1891] [cursor=pointer]
              - listitem [ref=f2e1896]:
                - generic [ref=f2e1897]:
                  - generic [ref=f2e1898]:
                    - paragraph [ref=f2e1899]: Mariama Ndiaye
                    - generic [ref=f2e1900]: Partenaire
                    - generic [ref=f2e1902]: Parrainage standard
                  - generic [ref=f2e1904]:
                    - generic [ref=f2e1905]:
                      - generic [ref=f2e1908]: "Téléphone :"
                      - generic [ref=f2e1909]: "+221700000101"
                    - generic [ref=f2e1910]:
                      - generic [ref=f2e1914]: "Email :"
                      - generic [ref=f2e1915]: mariama.ndiaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1917] [cursor=pointer]
              - listitem [ref=f2e1922]:
                - generic [ref=f2e1923]:
                  - generic [ref=f2e1924]:
                    - paragraph [ref=f2e1925]: Fatou Suspendue
                    - generic [ref=f2e1926]: Client
                    - generic [ref=f2e1928]: Parrainage standard
                  - generic [ref=f2e1930]:
                    - generic [ref=f2e1931]:
                      - generic [ref=f2e1934]: "Téléphone :"
                      - generic [ref=f2e1935]: "+221700000008"
                    - generic [ref=f2e1936]:
                      - generic [ref=f2e1940]: "Email :"
                      - generic [ref=f2e1941]: suspendu@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1943] [cursor=pointer]
              - listitem [ref=f2e1948]:
                - generic [ref=f2e1949]:
                  - generic [ref=f2e1950]:
                    - paragraph [ref=f2e1951]: Elhadji SuperAdmin
                    - generic [ref=f2e1952]: Super-administrateur
                    - generic [ref=f2e1954]: Parrainage standard
                  - generic [ref=f2e1956]:
                    - generic [ref=f2e1957]:
                      - generic [ref=f2e1960]: "Téléphone :"
                      - generic [ref=f2e1961]: "+221700000007"
                    - generic [ref=f2e1962]:
                      - generic [ref=f2e1966]: "Email :"
                      - generic [ref=f2e1967]: superadmin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1969] [cursor=pointer]
              - listitem [ref=f2e1974]:
                - generic [ref=f2e1975]:
                  - generic [ref=f2e1976]:
                    - paragraph [ref=f2e1977]: Dior Admin
                    - generic [ref=f2e1978]: Administrateur
                    - generic [ref=f2e1980]: Parrainage standard
                  - generic [ref=f2e1982]:
                    - generic [ref=f2e1983]:
                      - generic [ref=f2e1986]: "Téléphone :"
                      - generic [ref=f2e1987]: "+221700000006"
                    - generic [ref=f2e1988]:
                      - generic [ref=f2e1992]: "Email :"
                      - generic [ref=f2e1993]: admin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e1995] [cursor=pointer]
              - listitem [ref=f2e2000]:
                - generic [ref=f2e2001]:
                  - generic [ref=f2e2002]:
                    - paragraph [ref=f2e2003]: Cheikh ControleurA
                    - generic [ref=f2e2004]: Contrôleur
                    - generic [ref=f2e2006]: Parrainage standard
                  - generic [ref=f2e2008]:
                    - generic [ref=f2e2009]:
                      - generic [ref=f2e2012]: "Téléphone :"
                      - generic [ref=f2e2013]: "+221700000005"
                    - generic [ref=f2e2014]:
                      - generic [ref=f2e2018]: "Email :"
                      - generic [ref=f2e2019]: controller-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e2021] [cursor=pointer]
              - listitem [ref=f2e2026]:
                - generic [ref=f2e2027]:
                  - generic [ref=f2e2028]:
                    - paragraph [ref=f2e2029]: Bassirou OrgaB
                    - generic [ref=f2e2030]: Partenaire
                    - generic [ref=f2e2032]: Parrainage standard
                  - generic [ref=f2e2034]:
                    - generic [ref=f2e2035]:
                      - generic [ref=f2e2038]: "Téléphone :"
                      - generic [ref=f2e2039]: "+221700000004"
                    - generic [ref=f2e2040]:
                      - generic [ref=f2e2044]: "Email :"
                      - generic [ref=f2e2045]: partner-b@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e2047] [cursor=pointer]
              - listitem [ref=f2e2052]:
                - generic [ref=f2e2053]:
                  - generic [ref=f2e2054]:
                    - paragraph [ref=f2e2055]: Aïssatou OrgaA
                    - generic [ref=f2e2056]: Partenaire
                    - generic [ref=f2e2058]: Parrainage standard
                  - generic [ref=f2e2060]:
                    - generic [ref=f2e2061]:
                      - generic [ref=f2e2064]: "Téléphone :"
                      - generic [ref=f2e2065]: "+221700000003"
                    - generic [ref=f2e2066]:
                      - generic [ref=f2e2070]: "Email :"
                      - generic [ref=f2e2071]: partner-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e2073] [cursor=pointer]
              - listitem [ref=f2e2078]:
                - generic [ref=f2e2079]:
                  - generic [ref=f2e2080]:
                    - paragraph [ref=f2e2081]: Birame ClientBis
                    - generic [ref=f2e2082]: Client
                    - generic [ref=f2e2084]: Parrainage standard
                  - generic [ref=f2e2086]:
                    - generic [ref=f2e2087]:
                      - generic [ref=f2e2090]: "Téléphone :"
                      - generic [ref=f2e2091]: "+221700000002"
                    - generic [ref=f2e2092]:
                      - generic [ref=f2e2096]: "Email :"
                      - generic [ref=f2e2097]: client-bis@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e2099] [cursor=pointer]
              - listitem [ref=f2e2104]:
                - generic [ref=f2e2105]:
                  - generic [ref=f2e2106]:
                    - paragraph [ref=f2e2107]: Awa Client
                    - generic [ref=f2e2108]: Client
                    - generic [ref=f2e2110]: Parrainage standard
                  - generic [ref=f2e2112]:
                    - generic [ref=f2e2113]:
                      - generic [ref=f2e2116]: "Téléphone :"
                      - generic [ref=f2e2117]: "+221700000001"
                    - generic [ref=f2e2118]:
                      - generic [ref=f2e2122]: "Email :"
                      - generic [ref=f2e2123]: client@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f2e2125] [cursor=pointer]
  - alert [ref=f2e2130]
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
      |                                                                                        ^ Error: contrôles responsive de adm-parrainage (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```