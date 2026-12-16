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
                - heading "Parrainage et ambassadeurs" [level=1] [ref=f5e223]
                - paragraph [ref=f5e224]: Taux et durée du parrainage, et comptes nommés ambassadeurs.
              - button "Actualiser" [ref=f5e226] [cursor=pointer]
          - generic [ref=f5e234]:
            - generic [ref=f5e242]:
              - paragraph [ref=f5e243]: Comptes affichés
              - paragraph [ref=f5e244]: "71"
              - paragraph [ref=f5e245]: 71 sans statut d’ambassadeur
            - generic [ref=f5e250]:
              - paragraph [ref=f5e251]: Ambassadeurs
              - paragraph [ref=f5e252]: "0"
              - paragraph [ref=f5e253]: "Taux ambassadeur : 7 % sur les filleuls directs, 3 % sur un billet et 2 % sur les autres achats des filleuls de ses filleuls"
            - generic [ref=f5e259]:
              - paragraph [ref=f5e260]: Durée du parrainage
              - paragraph [ref=f5e261]: 12 mois
              - paragraph [ref=f5e262]: Compte standard ; 24 mois pour un ambassadeur
          - status [ref=f5e263]:
            - paragraph [ref=f5e269]: La personnalisation des taux n’est pas disponible pour le moment.
          - region [ref=f5e270]:
            - generic [ref=f5e271]:
              - heading "Comptes" [level=2] [ref=f5e272]
              - paragraph [ref=f5e273]: Nommez un ambassadeur pour majorer ses commissions sur ses filleuls directs et sur les filleuls de ses filleuls.
            - generic [ref=f5e274]:
              - searchbox "Rechercher un compte" [ref=f5e276]
              - group "Filtrer par statut" [ref=f5e277]:
                - button "Tous" [pressed] [ref=f5e278] [cursor=pointer]
                - button "Ambassadeurs" [ref=f5e281] [cursor=pointer]
                - button "Sans statut d’ambassadeur" [ref=f5e282] [cursor=pointer]
            - list "Comptes du parrainage" [ref=f5e283]:
              - listitem [ref=f5e284]:
                - generic [ref=f5e285]:
                  - generic [ref=f5e286]:
                    - paragraph [ref=f5e287]: Awa Sarr
                    - generic [ref=f5e288]: Client
                    - generic [ref=f5e290]: Parrainage standard
                  - generic [ref=f5e292]:
                    - generic [ref=f5e293]:
                      - generic [ref=f5e296]: "Téléphone :"
                      - generic [ref=f5e297]: "+221777912104"
                    - generic [ref=f5e298]:
                      - generic [ref=f5e302]: "Email :"
                      - generic [ref=f5e303]: c1.l13c1-filleul-presta.777912104@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e305] [cursor=pointer]
              - listitem [ref=f5e310]:
                - generic [ref=f5e311]:
                  - generic [ref=f5e312]:
                    - paragraph [ref=f5e313]: Awa Sarr
                    - generic [ref=f5e314]: Client
                    - generic [ref=f5e316]: Parrainage standard
                  - generic [ref=f5e318]:
                    - generic [ref=f5e319]:
                      - generic [ref=f5e322]: "Téléphone :"
                      - generic [ref=f5e323]: "+221779225225"
                    - generic [ref=f5e324]:
                      - generic [ref=f5e328]: "Email :"
                      - generic [ref=f5e329]: c1.l13c1-filleul-client.779225225@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e331] [cursor=pointer]
              - listitem [ref=f5e336]:
                - generic [ref=f5e337]:
                  - generic [ref=f5e338]:
                    - paragraph [ref=f5e339]: Awa Sarr
                    - generic [ref=f5e340]: Client
                    - generic [ref=f5e342]: Parrainage standard
                  - generic [ref=f5e344]:
                    - generic [ref=f5e345]:
                      - generic [ref=f5e348]: "Téléphone :"
                      - generic [ref=f5e349]: "+221778115641"
                    - generic [ref=f5e350]:
                      - generic [ref=f5e354]: "Email :"
                      - generic [ref=f5e355]: c1.l12e1-e-222187.778115641@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e357] [cursor=pointer]
              - listitem [ref=f5e362]:
                - generic [ref=f5e363]:
                  - generic [ref=f5e364]:
                    - paragraph [ref=f5e365]: Awa Sarr
                    - generic [ref=f5e366]: Client
                    - generic [ref=f5e368]: Parrainage standard
                  - generic [ref=f5e370]:
                    - generic [ref=f5e371]:
                      - generic [ref=f5e374]: "Téléphone :"
                      - generic [ref=f5e375]: "+221772846183"
                    - generic [ref=f5e376]:
                      - generic [ref=f5e380]: "Email :"
                      - generic [ref=f5e381]: c1.l12e1-d-222187.772846183@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e383] [cursor=pointer]
              - listitem [ref=f5e388]:
                - generic [ref=f5e389]:
                  - generic [ref=f5e390]:
                    - paragraph [ref=f5e391]: Awa Sarr
                    - generic [ref=f5e392]: Client
                    - generic [ref=f5e394]: Parrainage standard
                  - generic [ref=f5e396]:
                    - generic [ref=f5e397]:
                      - generic [ref=f5e400]: "Téléphone :"
                      - generic [ref=f5e401]: "+221779279955"
                    - generic [ref=f5e402]:
                      - generic [ref=f5e406]: "Email :"
                      - generic [ref=f5e407]: c1.l12e1-c-222187.779279955@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e409] [cursor=pointer]
              - listitem [ref=f5e414]:
                - generic [ref=f5e415]:
                  - generic [ref=f5e416]:
                    - paragraph [ref=f5e417]: Awa Sarr
                    - generic [ref=f5e418]: Client
                    - generic [ref=f5e420]: Parrainage standard
                  - generic [ref=f5e422]:
                    - generic [ref=f5e423]:
                      - generic [ref=f5e426]: "Téléphone :"
                      - generic [ref=f5e427]: "+221779254055"
                    - generic [ref=f5e428]:
                      - generic [ref=f5e432]: "Email :"
                      - generic [ref=f5e433]: c1.l12e1-b-222187.779254055@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e435] [cursor=pointer]
              - listitem [ref=f5e440]:
                - generic [ref=f5e441]:
                  - generic [ref=f5e442]:
                    - paragraph [ref=f5e443]: Awa Sarr
                    - generic [ref=f5e444]: Client
                    - generic [ref=f5e446]: Parrainage standard
                  - generic [ref=f5e448]:
                    - generic [ref=f5e449]:
                      - generic [ref=f5e452]: "Téléphone :"
                      - generic [ref=f5e453]: "+221771389537"
                    - generic [ref=f5e454]:
                      - generic [ref=f5e458]: "Email :"
                      - generic [ref=f5e459]: c1.l12e1-a-222187.771389537@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e461] [cursor=pointer]
              - listitem [ref=f5e466]:
                - generic [ref=f5e467]:
                  - generic [ref=f5e468]:
                    - paragraph [ref=f5e469]: Awa Sarr
                    - generic [ref=f5e470]: Client
                    - generic [ref=f5e472]: Parrainage standard
                  - generic [ref=f5e474]:
                    - generic [ref=f5e475]:
                      - generic [ref=f5e478]: "Téléphone :"
                      - generic [ref=f5e479]: "+221779448274"
                    - generic [ref=f5e480]:
                      - generic [ref=f5e484]: "Email :"
                      - generic [ref=f5e485]: c1.l12e1-livreur-222187.779448274@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e487] [cursor=pointer]
              - listitem [ref=f5e492]:
                - generic [ref=f5e493]:
                  - generic [ref=f5e494]:
                    - paragraph [ref=f5e495]: Awa Sarr
                    - generic [ref=f5e496]: Client
                    - generic [ref=f5e498]: Parrainage standard
                  - generic [ref=f5e500]:
                    - generic [ref=f5e501]:
                      - generic [ref=f5e504]: "Téléphone :"
                      - generic [ref=f5e505]: "+221779077554"
                    - generic [ref=f5e506]:
                      - generic [ref=f5e510]: "Email :"
                      - generic [ref=f5e511]: c1.l12d-d-88e2ec.779077554@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e513] [cursor=pointer]
              - listitem [ref=f5e518]:
                - generic [ref=f5e519]:
                  - generic [ref=f5e520]:
                    - paragraph [ref=f5e521]: Awa Sarr
                    - generic [ref=f5e522]: Client
                    - generic [ref=f5e524]: Parrainage standard
                  - generic [ref=f5e526]:
                    - generic [ref=f5e527]:
                      - generic [ref=f5e530]: "Téléphone :"
                      - generic [ref=f5e531]: "+221770602698"
                    - generic [ref=f5e532]:
                      - generic [ref=f5e536]: "Email :"
                      - generic [ref=f5e537]: c1.l12d-c-88e2ec.770602698@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e539] [cursor=pointer]
              - listitem [ref=f5e544]:
                - generic [ref=f5e545]:
                  - generic [ref=f5e546]:
                    - paragraph [ref=f5e547]: Awa Sarr
                    - generic [ref=f5e548]: Client
                    - generic [ref=f5e550]: Parrainage standard
                  - generic [ref=f5e552]:
                    - generic [ref=f5e553]:
                      - generic [ref=f5e556]: "Téléphone :"
                      - generic [ref=f5e557]: "+221775941693"
                    - generic [ref=f5e558]:
                      - generic [ref=f5e562]: "Email :"
                      - generic [ref=f5e563]: c1.l12d-b-88e2ec.775941693@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e565] [cursor=pointer]
              - listitem [ref=f5e570]:
                - generic [ref=f5e571]:
                  - generic [ref=f5e572]:
                    - paragraph [ref=f5e573]: Awa Sarr
                    - generic [ref=f5e574]: Client
                    - generic [ref=f5e576]: Parrainage standard
                  - generic [ref=f5e578]:
                    - generic [ref=f5e579]:
                      - generic [ref=f5e582]: "Téléphone :"
                      - generic [ref=f5e583]: "+221776003681"
                    - generic [ref=f5e584]:
                      - generic [ref=f5e588]: "Email :"
                      - generic [ref=f5e589]: c1.l12d-a-88e2ec.776003681@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e591] [cursor=pointer]
              - listitem [ref=f5e596]:
                - generic [ref=f5e597]:
                  - generic [ref=f5e598]:
                    - paragraph [ref=f5e599]: Awa Sarr
                    - generic [ref=f5e600]: Client
                    - generic [ref=f5e602]: Parrainage standard
                  - generic [ref=f5e604]:
                    - generic [ref=f5e605]:
                      - generic [ref=f5e608]: "Téléphone :"
                      - generic [ref=f5e609]: "+221774139195"
                    - generic [ref=f5e610]:
                      - generic [ref=f5e614]: "Email :"
                      - generic [ref=f5e615]: c1.l12c-d-30d357.774139195@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e617] [cursor=pointer]
              - listitem [ref=f5e622]:
                - generic [ref=f5e623]:
                  - generic [ref=f5e624]:
                    - paragraph [ref=f5e625]: Awa Sarr
                    - generic [ref=f5e626]: Client
                    - generic [ref=f5e628]: Parrainage standard
                  - generic [ref=f5e630]:
                    - generic [ref=f5e631]:
                      - generic [ref=f5e634]: "Téléphone :"
                      - generic [ref=f5e635]: "+221771186034"
                    - generic [ref=f5e636]:
                      - generic [ref=f5e640]: "Email :"
                      - generic [ref=f5e641]: c1.l12c-c-30d357.771186034@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e643] [cursor=pointer]
              - listitem [ref=f5e648]:
                - generic [ref=f5e649]:
                  - generic [ref=f5e650]:
                    - paragraph [ref=f5e651]: Awa Sarr
                    - generic [ref=f5e652]: Client
                    - generic [ref=f5e654]: Parrainage standard
                  - generic [ref=f5e656]:
                    - generic [ref=f5e657]:
                      - generic [ref=f5e660]: "Téléphone :"
                      - generic [ref=f5e661]: "+221777646857"
                    - generic [ref=f5e662]:
                      - generic [ref=f5e666]: "Email :"
                      - generic [ref=f5e667]: c1.l12c-b-30d357.777646857@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e669] [cursor=pointer]
              - listitem [ref=f5e674]:
                - generic [ref=f5e675]:
                  - generic [ref=f5e676]:
                    - paragraph [ref=f5e677]: Awa Sarr
                    - generic [ref=f5e678]: Client
                    - generic [ref=f5e680]: Parrainage standard
                  - generic [ref=f5e682]:
                    - generic [ref=f5e683]:
                      - generic [ref=f5e686]: "Téléphone :"
                      - generic [ref=f5e687]: "+221770319578"
                    - generic [ref=f5e688]:
                      - generic [ref=f5e692]: "Email :"
                      - generic [ref=f5e693]: c1.l12c-a-30d357.770319578@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e695] [cursor=pointer]
              - listitem [ref=f5e700]:
                - generic [ref=f5e701]:
                  - generic [ref=f5e702]:
                    - paragraph [ref=f5e703]: Awa Sarr
                    - generic [ref=f5e704]: Client
                    - generic [ref=f5e706]: Parrainage standard
                  - generic [ref=f5e708]:
                    - generic [ref=f5e709]:
                      - generic [ref=f5e712]: "Téléphone :"
                      - generic [ref=f5e713]: "+221779614686"
                    - generic [ref=f5e714]:
                      - generic [ref=f5e718]: "Email :"
                      - generic [ref=f5e719]: c1.l12c-invite-30d357.779614686@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e721] [cursor=pointer]
              - listitem [ref=f5e726]:
                - generic [ref=f5e727]:
                  - generic [ref=f5e728]:
                    - paragraph [ref=f5e729]: Awa Sarr
                    - generic [ref=f5e730]: Client
                    - generic [ref=f5e732]: Parrainage standard
                  - generic [ref=f5e734]:
                    - generic [ref=f5e735]:
                      - generic [ref=f5e738]: "Téléphone :"
                      - generic [ref=f5e739]: "+221778065212"
                    - generic [ref=f5e740]:
                      - generic [ref=f5e744]: "Email :"
                      - generic [ref=f5e745]: c1.l12c-livreur-30d357.778065212@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e747] [cursor=pointer]
              - listitem [ref=f5e752]:
                - generic [ref=f5e753]:
                  - generic [ref=f5e754]:
                    - paragraph [ref=f5e755]: Ndiaga Diagne
                    - generic [ref=f5e756]: Contrôleur
                    - generic [ref=f5e758]: Parrainage standard
                  - generic [ref=f5e760]:
                    - generic [ref=f5e761]:
                      - generic [ref=f5e764]: "Téléphone :"
                      - generic [ref=f5e765]: "+221768467470"
                    - generic [ref=f5e766]:
                      - generic [ref=f5e770]: "Email :"
                      - generic [ref=f5e771]: k2.l11cc-2bd082.768467470@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e773] [cursor=pointer]
              - listitem [ref=f5e778]:
                - generic [ref=f5e779]:
                  - generic [ref=f5e780]:
                    - paragraph [ref=f5e781]: Awa Sarr
                    - generic [ref=f5e782]: Client
                    - generic [ref=f5e784]: Parrainage standard
                  - generic [ref=f5e786]:
                    - generic [ref=f5e787]:
                      - generic [ref=f5e790]: "Téléphone :"
                      - generic [ref=f5e791]: "+221770048722"
                    - generic [ref=f5e792]:
                      - generic [ref=f5e796]: "Email :"
                      - generic [ref=f5e797]: c1.l11cc-g-2bd082.770048722@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e799] [cursor=pointer]
              - listitem [ref=f5e804]:
                - generic [ref=f5e805]:
                  - generic [ref=f5e806]:
                    - paragraph [ref=f5e807]: Awa Sarr
                    - generic [ref=f5e808]: Client
                    - generic [ref=f5e810]: Parrainage standard
                  - generic [ref=f5e812]:
                    - generic [ref=f5e813]:
                      - generic [ref=f5e816]: "Téléphone :"
                      - generic [ref=f5e817]: "+221772045346"
                    - generic [ref=f5e818]:
                      - generic [ref=f5e822]: "Email :"
                      - generic [ref=f5e823]: c1.l11cb-c1-9fba17.772045346@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e825] [cursor=pointer]
              - listitem [ref=f5e830]:
                - generic [ref=f5e831]:
                  - generic [ref=f5e832]:
                    - paragraph [ref=f5e833]: Awa Sarr
                    - generic [ref=f5e834]: Client
                    - generic [ref=f5e836]: Parrainage standard
                  - generic [ref=f5e838]:
                    - generic [ref=f5e839]:
                      - generic [ref=f5e842]: "Téléphone :"
                      - generic [ref=f5e843]: "+221775010659"
                    - generic [ref=f5e844]:
                      - generic [ref=f5e848]: "Email :"
                      - generic [ref=f5e849]: c1.l11cc-c-2bd082.775010659@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e851] [cursor=pointer]
              - listitem [ref=f5e856]:
                - generic [ref=f5e857]:
                  - generic [ref=f5e858]:
                    - paragraph [ref=f5e859]: Awa Sarr
                    - generic [ref=f5e860]: Client
                    - generic [ref=f5e862]: Parrainage standard
                  - generic [ref=f5e864]:
                    - generic [ref=f5e865]:
                      - generic [ref=f5e868]: "Téléphone :"
                      - generic [ref=f5e869]: "+221779145788"
                    - generic [ref=f5e870]:
                      - generic [ref=f5e874]: "Email :"
                      - generic [ref=f5e875]: c1.l11cc-b-2bd082.779145788@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e877] [cursor=pointer]
              - listitem [ref=f5e882]:
                - generic [ref=f5e883]:
                  - generic [ref=f5e884]:
                    - paragraph [ref=f5e885]: Awa Sarr
                    - generic [ref=f5e886]: Client
                    - generic [ref=f5e888]: Parrainage standard
                  - generic [ref=f5e890]:
                    - generic [ref=f5e891]:
                      - generic [ref=f5e894]: "Téléphone :"
                      - generic [ref=f5e895]: "+221770263096"
                    - generic [ref=f5e896]:
                      - generic [ref=f5e900]: "Email :"
                      - generic [ref=f5e901]: c1.l11cc-a-2bd082.770263096@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e903] [cursor=pointer]
              - listitem [ref=f5e908]:
                - generic [ref=f5e909]:
                  - generic [ref=f5e910]:
                    - paragraph [ref=f5e911]: Awa Sarr
                    - generic [ref=f5e912]: Client
                    - generic [ref=f5e914]: Parrainage standard
                  - generic [ref=f5e916]:
                    - generic [ref=f5e917]:
                      - generic [ref=f5e920]: "Téléphone :"
                      - generic [ref=f5e921]: "+221779794298"
                    - generic [ref=f5e922]:
                      - generic [ref=f5e926]: "Email :"
                      - generic [ref=f5e927]: c1.l11cb-p-9fba17.779794298@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e929] [cursor=pointer]
              - listitem [ref=f5e934]:
                - generic [ref=f5e935]:
                  - generic [ref=f5e936]:
                    - paragraph [ref=f5e937]: Awa Sarr
                    - generic [ref=f5e938]: Client
                    - generic [ref=f5e940]: Parrainage standard
                  - generic [ref=f5e942]:
                    - generic [ref=f5e943]:
                      - generic [ref=f5e946]: "Téléphone :"
                      - generic [ref=f5e947]: "+221777256417"
                    - generic [ref=f5e948]:
                      - generic [ref=f5e952]: "Email :"
                      - generic [ref=f5e953]: c1.l11cb-b-9fba17.777256417@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e955] [cursor=pointer]
              - listitem [ref=f5e960]:
                - generic [ref=f5e961]:
                  - generic [ref=f5e962]:
                    - paragraph [ref=f5e963]: Awa Sarr
                    - generic [ref=f5e964]: Client
                    - generic [ref=f5e966]: Parrainage standard
                  - generic [ref=f5e968]:
                    - generic [ref=f5e969]:
                      - generic [ref=f5e972]: "Téléphone :"
                      - generic [ref=f5e973]: "+221772489091"
                    - generic [ref=f5e974]:
                      - generic [ref=f5e978]: "Email :"
                      - generic [ref=f5e979]: c1.l11cb-g-9fba17.772489091@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e981] [cursor=pointer]
              - listitem [ref=f5e986]:
                - generic [ref=f5e987]:
                  - generic [ref=f5e988]:
                    - paragraph [ref=f5e989]: Awa Sarr
                    - generic [ref=f5e990]: Client
                    - generic [ref=f5e992]: Parrainage standard
                  - generic [ref=f5e994]:
                    - generic [ref=f5e995]:
                      - generic [ref=f5e998]: "Téléphone :"
                      - generic [ref=f5e999]: "+221772659225"
                    - generic [ref=f5e1000]:
                      - generic [ref=f5e1004]: "Email :"
                      - generic [ref=f5e1005]: c1.l11cb-a-9fba17.772659225@recette.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1007] [cursor=pointer]
              - listitem [ref=f5e1012]:
                - generic [ref=f5e1013]:
                  - generic [ref=f5e1014]:
                    - paragraph [ref=f5e1015]: Assane Badji
                    - generic [ref=f5e1016]: Client
                    - generic [ref=f5e1018]: Parrainage standard
                  - generic [ref=f5e1020]:
                    - generic [ref=f5e1021]:
                      - generic [ref=f5e1024]: "Téléphone :"
                      - generic [ref=f5e1025]: "+221700000224"
                    - generic [ref=f5e1026]:
                      - generic [ref=f5e1030]: "Email :"
                      - generic [ref=f5e1031]: assane.badji.24@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1033] [cursor=pointer]
              - listitem [ref=f5e1038]:
                - generic [ref=f5e1039]:
                  - generic [ref=f5e1040]:
                    - paragraph [ref=f5e1041]: Marième Niang
                    - generic [ref=f5e1042]: Client
                    - generic [ref=f5e1044]: Parrainage standard
                  - generic [ref=f5e1046]:
                    - generic [ref=f5e1047]:
                      - generic [ref=f5e1050]: "Téléphone :"
                      - generic [ref=f5e1051]: "+221700000223"
                    - generic [ref=f5e1052]:
                      - generic [ref=f5e1056]: "Email :"
                      - generic [ref=f5e1057]: marieme.niang.23@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1059] [cursor=pointer]
              - listitem [ref=f5e1064]:
                - generic [ref=f5e1065]:
                  - generic [ref=f5e1066]:
                    - paragraph [ref=f5e1067]: Omar Gaye
                    - generic [ref=f5e1068]: Client
                    - generic [ref=f5e1070]: Parrainage standard
                  - generic [ref=f5e1072]:
                    - generic [ref=f5e1073]:
                      - generic [ref=f5e1076]: "Téléphone :"
                      - generic [ref=f5e1077]: "+221700000222"
                    - generic [ref=f5e1078]:
                      - generic [ref=f5e1082]: "Email :"
                      - generic [ref=f5e1083]: omar.gaye.22@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1085] [cursor=pointer]
              - listitem [ref=f5e1090]:
                - generic [ref=f5e1091]:
                  - generic [ref=f5e1092]:
                    - paragraph [ref=f5e1093]: Dieynaba Tall
                    - generic [ref=f5e1094]: Client
                    - generic [ref=f5e1096]: Parrainage standard
                  - generic [ref=f5e1098]:
                    - generic [ref=f5e1099]:
                      - generic [ref=f5e1102]: "Téléphone :"
                      - generic [ref=f5e1103]: "+221700000221"
                    - generic [ref=f5e1104]:
                      - generic [ref=f5e1108]: "Email :"
                      - generic [ref=f5e1109]: dieynaba.tall.21@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1111] [cursor=pointer]
              - listitem [ref=f5e1116]:
                - generic [ref=f5e1117]:
                  - generic [ref=f5e1118]:
                    - paragraph [ref=f5e1119]: Saliou Touré
                    - generic [ref=f5e1120]: Client
                    - generic [ref=f5e1122]: Parrainage standard
                  - generic [ref=f5e1124]:
                    - generic [ref=f5e1125]:
                      - generic [ref=f5e1128]: "Téléphone :"
                      - generic [ref=f5e1129]: "+221700000220"
                    - generic [ref=f5e1130]:
                      - generic [ref=f5e1134]: "Email :"
                      - generic [ref=f5e1135]: saliou.toure.20@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1137] [cursor=pointer]
              - listitem [ref=f5e1142]:
                - generic [ref=f5e1143]:
                  - generic [ref=f5e1144]:
                    - paragraph [ref=f5e1145]: Bineta Kane
                    - generic [ref=f5e1146]: Client
                    - generic [ref=f5e1148]: Parrainage standard
                  - generic [ref=f5e1150]:
                    - generic [ref=f5e1151]:
                      - generic [ref=f5e1154]: "Téléphone :"
                      - generic [ref=f5e1155]: "+221700000219"
                    - generic [ref=f5e1156]:
                      - generic [ref=f5e1160]: "Email :"
                      - generic [ref=f5e1161]: bineta.kane.19@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1163] [cursor=pointer]
              - listitem [ref=f5e1168]:
                - generic [ref=f5e1169]:
                  - generic [ref=f5e1170]:
                    - paragraph [ref=f5e1171]: Modou Mboup
                    - generic [ref=f5e1172]: Client
                    - generic [ref=f5e1174]: Parrainage standard
                  - generic [ref=f5e1176]:
                    - generic [ref=f5e1177]:
                      - generic [ref=f5e1180]: "Téléphone :"
                      - generic [ref=f5e1181]: "+221700000218"
                    - generic [ref=f5e1182]:
                      - generic [ref=f5e1186]: "Email :"
                      - generic [ref=f5e1187]: modou.mboup.18@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1189] [cursor=pointer]
              - listitem [ref=f5e1194]:
                - generic [ref=f5e1195]:
                  - generic [ref=f5e1196]:
                    - paragraph [ref=f5e1197]: Yacine Dieng
                    - generic [ref=f5e1198]: Client
                    - generic [ref=f5e1200]: Parrainage standard
                  - generic [ref=f5e1202]:
                    - generic [ref=f5e1203]:
                      - generic [ref=f5e1206]: "Téléphone :"
                      - generic [ref=f5e1207]: "+221700000217"
                    - generic [ref=f5e1208]:
                      - generic [ref=f5e1212]: "Email :"
                      - generic [ref=f5e1213]: yacine.dieng.17@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1215] [cursor=pointer]
              - listitem [ref=f5e1220]:
                - generic [ref=f5e1221]:
                  - generic [ref=f5e1222]:
                    - paragraph [ref=f5e1223]: Ibou Mbengue
                    - generic [ref=f5e1224]: Client
                    - generic [ref=f5e1226]: Parrainage standard
                  - generic [ref=f5e1228]:
                    - generic [ref=f5e1229]:
                      - generic [ref=f5e1232]: "Téléphone :"
                      - generic [ref=f5e1233]: "+221700000216"
                    - generic [ref=f5e1234]:
                      - generic [ref=f5e1238]: "Email :"
                      - generic [ref=f5e1239]: ibou.mbengue.16@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1241] [cursor=pointer]
              - listitem [ref=f5e1246]:
                - generic [ref=f5e1247]:
                  - generic [ref=f5e1248]:
                    - paragraph [ref=f5e1249]: Astou Sow
                    - generic [ref=f5e1250]: Client
                    - generic [ref=f5e1252]: Parrainage standard
                  - generic [ref=f5e1254]:
                    - generic [ref=f5e1255]:
                      - generic [ref=f5e1258]: "Téléphone :"
                      - generic [ref=f5e1259]: "+221700000215"
                    - generic [ref=f5e1260]:
                      - generic [ref=f5e1264]: "Email :"
                      - generic [ref=f5e1265]: astou.sow.15@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1267] [cursor=pointer]
              - listitem [ref=f5e1272]:
                - generic [ref=f5e1273]:
                  - generic [ref=f5e1274]:
                    - paragraph [ref=f5e1275]: Mamadou Kébé
                    - generic [ref=f5e1276]: Client
                    - generic [ref=f5e1278]: Parrainage standard
                  - generic [ref=f5e1280]:
                    - generic [ref=f5e1281]:
                      - generic [ref=f5e1284]: "Téléphone :"
                      - generic [ref=f5e1285]: "+221700000214"
                    - generic [ref=f5e1286]:
                      - generic [ref=f5e1290]: "Email :"
                      - generic [ref=f5e1291]: mamadou.kebe.14@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1293] [cursor=pointer]
              - listitem [ref=f5e1298]:
                - generic [ref=f5e1299]:
                  - generic [ref=f5e1300]:
                    - paragraph [ref=f5e1301]: Fatoumata Camara
                    - generic [ref=f5e1302]: Client
                    - generic [ref=f5e1304]: Parrainage standard
                  - generic [ref=f5e1306]:
                    - generic [ref=f5e1307]:
                      - generic [ref=f5e1310]: "Téléphone :"
                      - generic [ref=f5e1311]: "+221700000213"
                    - generic [ref=f5e1312]:
                      - generic [ref=f5e1316]: "Email :"
                      - generic [ref=f5e1317]: fatoumata.camara.13@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1319] [cursor=pointer]
              - listitem [ref=f5e1324]:
                - generic [ref=f5e1325]:
                  - generic [ref=f5e1326]:
                    - paragraph [ref=f5e1327]: Adama Diouf
                    - generic [ref=f5e1328]: Client
                    - generic [ref=f5e1330]: Parrainage standard
                  - generic [ref=f5e1332]:
                    - generic [ref=f5e1333]:
                      - generic [ref=f5e1336]: "Téléphone :"
                      - generic [ref=f5e1337]: "+221700000212"
                    - generic [ref=f5e1338]:
                      - generic [ref=f5e1342]: "Email :"
                      - generic [ref=f5e1343]: adama.diouf.12@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1345] [cursor=pointer]
              - listitem [ref=f5e1350]:
                - generic [ref=f5e1351]:
                  - generic [ref=f5e1352]:
                    - paragraph [ref=f5e1353]: Rokhaya Ndao
                    - generic [ref=f5e1354]: Client
                    - generic [ref=f5e1356]: Parrainage standard
                  - generic [ref=f5e1358]:
                    - generic [ref=f5e1359]:
                      - generic [ref=f5e1362]: "Téléphone :"
                      - generic [ref=f5e1363]: "+221700000211"
                    - generic [ref=f5e1364]:
                      - generic [ref=f5e1368]: "Email :"
                      - generic [ref=f5e1369]: rokhaya.ndao.11@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1371] [cursor=pointer]
              - listitem [ref=f5e1376]:
                - generic [ref=f5e1377]:
                  - generic [ref=f5e1378]:
                    - paragraph [ref=f5e1379]: Pape Lo
                    - generic [ref=f5e1380]: Client
                    - generic [ref=f5e1382]: Parrainage standard
                  - generic [ref=f5e1384]:
                    - generic [ref=f5e1385]:
                      - generic [ref=f5e1388]: "Téléphone :"
                      - generic [ref=f5e1389]: "+221700000210"
                    - generic [ref=f5e1390]:
                      - generic [ref=f5e1394]: "Email :"
                      - generic [ref=f5e1395]: pape.lo.10@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1397] [cursor=pointer]
              - listitem [ref=f5e1402]:
                - generic [ref=f5e1403]:
                  - generic [ref=f5e1404]:
                    - paragraph [ref=f5e1405]: Coumba Ka
                    - generic [ref=f5e1406]: Client
                    - generic [ref=f5e1408]: Parrainage standard
                  - generic [ref=f5e1410]:
                    - generic [ref=f5e1411]:
                      - generic [ref=f5e1414]: "Téléphone :"
                      - generic [ref=f5e1415]: "+221700000209"
                    - generic [ref=f5e1416]:
                      - generic [ref=f5e1420]: "Email :"
                      - generic [ref=f5e1421]: coumba.ka.09@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1423] [cursor=pointer]
              - listitem [ref=f5e1428]:
                - generic [ref=f5e1429]:
                  - generic [ref=f5e1430]:
                    - paragraph [ref=f5e1431]: Alioune Fall
                    - generic [ref=f5e1432]: Client
                    - generic [ref=f5e1434]: Parrainage standard
                  - generic [ref=f5e1436]:
                    - generic [ref=f5e1437]:
                      - generic [ref=f5e1440]: "Téléphone :"
                      - generic [ref=f5e1441]: "+221700000208"
                    - generic [ref=f5e1442]:
                      - generic [ref=f5e1446]: "Email :"
                      - generic [ref=f5e1447]: alioune.fall.08@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1449] [cursor=pointer]
              - listitem [ref=f5e1454]:
                - generic [ref=f5e1455]:
                  - generic [ref=f5e1456]:
                    - paragraph [ref=f5e1457]: Mame Ndour
                    - generic [ref=f5e1458]: Client
                    - generic [ref=f5e1460]: Parrainage standard
                  - generic [ref=f5e1462]:
                    - generic [ref=f5e1463]:
                      - generic [ref=f5e1466]: "Téléphone :"
                      - generic [ref=f5e1467]: "+221700000207"
                    - generic [ref=f5e1468]:
                      - generic [ref=f5e1472]: "Email :"
                      - generic [ref=f5e1473]: mame.ndour.07@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1475] [cursor=pointer]
              - listitem [ref=f5e1480]:
                - generic [ref=f5e1481]:
                  - generic [ref=f5e1482]:
                    - paragraph [ref=f5e1483]: Babacar Diagne
                    - generic [ref=f5e1484]: Client
                    - generic [ref=f5e1486]: Parrainage standard
                  - generic [ref=f5e1488]:
                    - generic [ref=f5e1489]:
                      - generic [ref=f5e1492]: "Téléphone :"
                      - generic [ref=f5e1493]: "+221700000206"
                    - generic [ref=f5e1494]:
                      - generic [ref=f5e1498]: "Email :"
                      - generic [ref=f5e1499]: babacar.diagne.06@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1501] [cursor=pointer]
              - listitem [ref=f5e1506]:
                - generic [ref=f5e1507]:
                  - generic [ref=f5e1508]:
                    - paragraph [ref=f5e1509]: Ndeye Thiam
                    - generic [ref=f5e1510]: Client
                    - generic [ref=f5e1512]: Parrainage standard
                  - generic [ref=f5e1514]:
                    - generic [ref=f5e1515]:
                      - generic [ref=f5e1518]: "Téléphone :"
                      - generic [ref=f5e1519]: "+221700000205"
                    - generic [ref=f5e1520]:
                      - generic [ref=f5e1524]: "Email :"
                      - generic [ref=f5e1525]: ndeye.thiam.05@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1527] [cursor=pointer]
              - listitem [ref=f5e1532]:
                - generic [ref=f5e1533]:
                  - generic [ref=f5e1534]:
                    - paragraph [ref=f5e1535]: Cheikh Sarr
                    - generic [ref=f5e1536]: Client
                    - generic [ref=f5e1538]: Parrainage standard
                  - generic [ref=f5e1540]:
                    - generic [ref=f5e1541]:
                      - generic [ref=f5e1544]: "Téléphone :"
                      - generic [ref=f5e1545]: "+221700000204"
                    - generic [ref=f5e1546]:
                      - generic [ref=f5e1550]: "Email :"
                      - generic [ref=f5e1551]: cheikh.sarr.04@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1553] [cursor=pointer]
              - listitem [ref=f5e1558]:
                - generic [ref=f5e1559]:
                  - generic [ref=f5e1560]:
                    - paragraph [ref=f5e1561]: Aminata Sène
                    - generic [ref=f5e1562]: Client
                    - generic [ref=f5e1564]: Parrainage standard
                  - generic [ref=f5e1566]:
                    - generic [ref=f5e1567]:
                      - generic [ref=f5e1570]: "Téléphone :"
                      - generic [ref=f5e1571]: "+221700000203"
                    - generic [ref=f5e1572]:
                      - generic [ref=f5e1576]: "Email :"
                      - generic [ref=f5e1577]: aminata.sene.03@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1579] [cursor=pointer]
              - listitem [ref=f5e1584]:
                - generic [ref=f5e1585]:
                  - generic [ref=f5e1586]:
                    - paragraph [ref=f5e1587]: Moussa Sy
                    - generic [ref=f5e1588]: Client
                    - generic [ref=f5e1590]: Parrainage standard
                  - generic [ref=f5e1592]:
                    - generic [ref=f5e1593]:
                      - generic [ref=f5e1596]: "Téléphone :"
                      - generic [ref=f5e1597]: "+221700000202"
                    - generic [ref=f5e1598]:
                      - generic [ref=f5e1602]: "Email :"
                      - generic [ref=f5e1603]: moussa.sy.02@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1605] [cursor=pointer]
              - listitem [ref=f5e1610]:
                - generic [ref=f5e1611]:
                  - generic [ref=f5e1612]:
                    - paragraph [ref=f5e1613]: Awa Diop
                    - generic [ref=f5e1614]: Client
                    - generic [ref=f5e1616]: Parrainage standard
                  - generic [ref=f5e1618]:
                    - generic [ref=f5e1619]:
                      - generic [ref=f5e1622]: "Téléphone :"
                      - generic [ref=f5e1623]: "+221700000201"
                    - generic [ref=f5e1624]:
                      - generic [ref=f5e1628]: "Email :"
                      - generic [ref=f5e1629]: awa.diop.01@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1631] [cursor=pointer]
              - listitem [ref=f5e1636]:
                - generic [ref=f5e1637]:
                  - generic [ref=f5e1638]:
                    - paragraph [ref=f5e1639]: Awa Sow
                    - generic [ref=f5e1640]: Client
                    - generic [ref=f5e1642]: Parrainage standard
                  - generic [ref=f5e1644]:
                    - generic [ref=f5e1645]:
                      - generic [ref=f5e1648]: "Téléphone :"
                      - generic [ref=f5e1649]: "+221700000111"
                    - generic [ref=f5e1650]:
                      - generic [ref=f5e1654]: "Email :"
                      - generic [ref=f5e1655]: awa.sow.mesure@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1657] [cursor=pointer]
              - listitem [ref=f5e1662]:
                - generic [ref=f5e1663]:
                  - generic [ref=f5e1664]:
                    - paragraph [ref=f5e1665]: Mamadou Sall
                    - generic [ref=f5e1666]: Contrôleur
                    - generic [ref=f5e1668]: Parrainage standard
                  - generic [ref=f5e1670]:
                    - generic [ref=f5e1671]:
                      - generic [ref=f5e1674]: "Téléphone :"
                      - generic [ref=f5e1675]: "+221700000110"
                    - generic [ref=f5e1676]:
                      - generic [ref=f5e1680]: "Email :"
                      - generic [ref=f5e1681]: mamadou.sall@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1683] [cursor=pointer]
              - listitem [ref=f5e1688]:
                - generic [ref=f5e1689]:
                  - generic [ref=f5e1690]:
                    - paragraph [ref=f5e1691]: Ndèye Gning
                    - generic [ref=f5e1692]: Partenaire
                    - generic [ref=f5e1694]: Parrainage standard
                  - generic [ref=f5e1696]:
                    - generic [ref=f5e1697]:
                      - generic [ref=f5e1700]: "Téléphone :"
                      - generic [ref=f5e1701]: "+221700000109"
                    - generic [ref=f5e1702]:
                      - generic [ref=f5e1706]: "Email :"
                      - generic [ref=f5e1707]: ndeye.gning@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1709] [cursor=pointer]
              - listitem [ref=f5e1714]:
                - generic [ref=f5e1715]:
                  - generic [ref=f5e1716]:
                    - paragraph [ref=f5e1717]: Lamine Cissé
                    - generic [ref=f5e1718]: Contrôleur
                    - generic [ref=f5e1720]: Parrainage standard
                  - generic [ref=f5e1722]:
                    - generic [ref=f5e1723]:
                      - generic [ref=f5e1726]: "Téléphone :"
                      - generic [ref=f5e1727]: "+221700000108"
                    - generic [ref=f5e1728]:
                      - generic [ref=f5e1732]: "Email :"
                      - generic [ref=f5e1733]: lamine.cisse@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1735] [cursor=pointer]
              - listitem [ref=f5e1740]:
                - generic [ref=f5e1741]:
                  - generic [ref=f5e1742]:
                    - paragraph [ref=f5e1743]: Seynabou Ba
                    - generic [ref=f5e1744]: Contrôleur
                    - generic [ref=f5e1746]: Parrainage standard
                  - generic [ref=f5e1748]:
                    - generic [ref=f5e1749]:
                      - generic [ref=f5e1752]: "Téléphone :"
                      - generic [ref=f5e1753]: "+221700000107"
                    - generic [ref=f5e1754]:
                      - generic [ref=f5e1758]: "Email :"
                      - generic [ref=f5e1759]: seynabou.ba@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1761] [cursor=pointer]
              - listitem [ref=f5e1766]:
                - generic [ref=f5e1767]:
                  - generic [ref=f5e1768]:
                    - paragraph [ref=f5e1769]: Ibrahima Gueye
                    - generic [ref=f5e1770]: Contrôleur
                    - generic [ref=f5e1772]: Parrainage standard
                  - generic [ref=f5e1774]:
                    - generic [ref=f5e1775]:
                      - generic [ref=f5e1778]: "Téléphone :"
                      - generic [ref=f5e1779]: "+221700000106"
                    - generic [ref=f5e1780]:
                      - generic [ref=f5e1784]: "Email :"
                      - generic [ref=f5e1785]: ibrahima.gueye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1787] [cursor=pointer]
              - listitem [ref=f5e1792]:
                - generic [ref=f5e1793]:
                  - generic [ref=f5e1794]:
                    - paragraph [ref=f5e1795]: Fatou Mbaye
                    - generic [ref=f5e1796]: Client
                    - generic [ref=f5e1798]: Parrainage standard
                  - generic [ref=f5e1800]:
                    - generic [ref=f5e1801]:
                      - generic [ref=f5e1804]: "Téléphone :"
                      - generic [ref=f5e1805]: "+221700000105"
                    - generic [ref=f5e1806]:
                      - generic [ref=f5e1810]: "Email :"
                      - generic [ref=f5e1811]: fatou.mbaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1813] [cursor=pointer]
              - listitem [ref=f5e1818]:
                - generic [ref=f5e1819]:
                  - generic [ref=f5e1820]:
                    - paragraph [ref=f5e1821]: Aïda Diallo
                    - generic [ref=f5e1822]: Administrateur
                    - generic [ref=f5e1824]: Parrainage standard
                  - generic [ref=f5e1826]:
                    - generic [ref=f5e1827]:
                      - generic [ref=f5e1830]: "Téléphone :"
                      - generic [ref=f5e1831]: "+221700000104"
                    - generic [ref=f5e1832]:
                      - generic [ref=f5e1836]: "Email :"
                      - generic [ref=f5e1837]: aida.diallo@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1839] [cursor=pointer]
              - listitem [ref=f5e1844]:
                - generic [ref=f5e1845]:
                  - generic [ref=f5e1846]:
                    - paragraph [ref=f5e1847]: Khady Sarr
                    - generic [ref=f5e1848]: Partenaire
                    - generic [ref=f5e1850]: Parrainage standard
                  - generic [ref=f5e1852]:
                    - generic [ref=f5e1853]:
                      - generic [ref=f5e1856]: "Téléphone :"
                      - generic [ref=f5e1857]: "+221700000103"
                    - generic [ref=f5e1858]:
                      - generic [ref=f5e1862]: "Email :"
                      - generic [ref=f5e1863]: khady.sarr@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1865] [cursor=pointer]
              - listitem [ref=f5e1870]:
                - generic [ref=f5e1871]:
                  - generic [ref=f5e1872]:
                    - paragraph [ref=f5e1873]: Ousmane Faye
                    - generic [ref=f5e1874]: Partenaire
                    - generic [ref=f5e1876]: Parrainage standard
                  - generic [ref=f5e1878]:
                    - generic [ref=f5e1879]:
                      - generic [ref=f5e1882]: "Téléphone :"
                      - generic [ref=f5e1883]: "+221700000102"
                    - generic [ref=f5e1884]:
                      - generic [ref=f5e1888]: "Email :"
                      - generic [ref=f5e1889]: ousmane.faye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1891] [cursor=pointer]
              - listitem [ref=f5e1896]:
                - generic [ref=f5e1897]:
                  - generic [ref=f5e1898]:
                    - paragraph [ref=f5e1899]: Mariama Ndiaye
                    - generic [ref=f5e1900]: Partenaire
                    - generic [ref=f5e1902]: Parrainage standard
                  - generic [ref=f5e1904]:
                    - generic [ref=f5e1905]:
                      - generic [ref=f5e1908]: "Téléphone :"
                      - generic [ref=f5e1909]: "+221700000101"
                    - generic [ref=f5e1910]:
                      - generic [ref=f5e1914]: "Email :"
                      - generic [ref=f5e1915]: mariama.ndiaye@demo.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1917] [cursor=pointer]
              - listitem [ref=f5e1922]:
                - generic [ref=f5e1923]:
                  - generic [ref=f5e1924]:
                    - paragraph [ref=f5e1925]: Fatou Suspendue
                    - generic [ref=f5e1926]: Client
                    - generic [ref=f5e1928]: Parrainage standard
                  - generic [ref=f5e1930]:
                    - generic [ref=f5e1931]:
                      - generic [ref=f5e1934]: "Téléphone :"
                      - generic [ref=f5e1935]: "+221700000008"
                    - generic [ref=f5e1936]:
                      - generic [ref=f5e1940]: "Email :"
                      - generic [ref=f5e1941]: suspendu@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1943] [cursor=pointer]
              - listitem [ref=f5e1948]:
                - generic [ref=f5e1949]:
                  - generic [ref=f5e1950]:
                    - paragraph [ref=f5e1951]: Elhadji SuperAdmin
                    - generic [ref=f5e1952]: Super-administrateur
                    - generic [ref=f5e1954]: Parrainage standard
                  - generic [ref=f5e1956]:
                    - generic [ref=f5e1957]:
                      - generic [ref=f5e1960]: "Téléphone :"
                      - generic [ref=f5e1961]: "+221700000007"
                    - generic [ref=f5e1962]:
                      - generic [ref=f5e1966]: "Email :"
                      - generic [ref=f5e1967]: superadmin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1969] [cursor=pointer]
              - listitem [ref=f5e1974]:
                - generic [ref=f5e1975]:
                  - generic [ref=f5e1976]:
                    - paragraph [ref=f5e1977]: Dior Admin
                    - generic [ref=f5e1978]: Administrateur
                    - generic [ref=f5e1980]: Parrainage standard
                  - generic [ref=f5e1982]:
                    - generic [ref=f5e1983]:
                      - generic [ref=f5e1986]: "Téléphone :"
                      - generic [ref=f5e1987]: "+221700000006"
                    - generic [ref=f5e1988]:
                      - generic [ref=f5e1992]: "Email :"
                      - generic [ref=f5e1993]: admin@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e1995] [cursor=pointer]
              - listitem [ref=f5e2000]:
                - generic [ref=f5e2001]:
                  - generic [ref=f5e2002]:
                    - paragraph [ref=f5e2003]: Cheikh ControleurA
                    - generic [ref=f5e2004]: Contrôleur
                    - generic [ref=f5e2006]: Parrainage standard
                  - generic [ref=f5e2008]:
                    - generic [ref=f5e2009]:
                      - generic [ref=f5e2012]: "Téléphone :"
                      - generic [ref=f5e2013]: "+221700000005"
                    - generic [ref=f5e2014]:
                      - generic [ref=f5e2018]: "Email :"
                      - generic [ref=f5e2019]: controller-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2021] [cursor=pointer]
              - listitem [ref=f5e2026]:
                - generic [ref=f5e2027]:
                  - generic [ref=f5e2028]:
                    - paragraph [ref=f5e2029]: Bassirou OrgaB
                    - generic [ref=f5e2030]: Partenaire
                    - generic [ref=f5e2032]: Parrainage standard
                  - generic [ref=f5e2034]:
                    - generic [ref=f5e2035]:
                      - generic [ref=f5e2038]: "Téléphone :"
                      - generic [ref=f5e2039]: "+221700000004"
                    - generic [ref=f5e2040]:
                      - generic [ref=f5e2044]: "Email :"
                      - generic [ref=f5e2045]: partner-b@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2047] [cursor=pointer]
              - listitem [ref=f5e2052]:
                - generic [ref=f5e2053]:
                  - generic [ref=f5e2054]:
                    - paragraph [ref=f5e2055]: Aïssatou OrgaA
                    - generic [ref=f5e2056]: Partenaire
                    - generic [ref=f5e2058]: Parrainage standard
                  - generic [ref=f5e2060]:
                    - generic [ref=f5e2061]:
                      - generic [ref=f5e2064]: "Téléphone :"
                      - generic [ref=f5e2065]: "+221700000003"
                    - generic [ref=f5e2066]:
                      - generic [ref=f5e2070]: "Email :"
                      - generic [ref=f5e2071]: partner-a@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2073] [cursor=pointer]
              - listitem [ref=f5e2078]:
                - generic [ref=f5e2079]:
                  - generic [ref=f5e2080]:
                    - paragraph [ref=f5e2081]: Birame ClientBis
                    - generic [ref=f5e2082]: Client
                    - generic [ref=f5e2084]: Parrainage standard
                  - generic [ref=f5e2086]:
                    - generic [ref=f5e2087]:
                      - generic [ref=f5e2090]: "Téléphone :"
                      - generic [ref=f5e2091]: "+221700000002"
                    - generic [ref=f5e2092]:
                      - generic [ref=f5e2096]: "Email :"
                      - generic [ref=f5e2097]: client-bis@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2099] [cursor=pointer]
              - listitem [ref=f5e2104]:
                - generic [ref=f5e2105]:
                  - generic [ref=f5e2106]:
                    - paragraph [ref=f5e2107]: Awa Client
                    - generic [ref=f5e2108]: Client
                    - generic [ref=f5e2110]: Parrainage standard
                  - generic [ref=f5e2112]:
                    - generic [ref=f5e2113]:
                      - generic [ref=f5e2116]: "Téléphone :"
                      - generic [ref=f5e2117]: "+221700000001"
                    - generic [ref=f5e2118]:
                      - generic [ref=f5e2122]: "Email :"
                      - generic [ref=f5e2123]: client@test.eventvillage.local
                - button "Nommer ambassadeur" [ref=f5e2125] [cursor=pointer]
  - alert [ref=f5e2130]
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
      |                                                                                        ^ Error: contrôles responsive de adm-parrainage (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```