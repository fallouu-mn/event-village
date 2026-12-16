# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-rapport-cloture — Rapport de clôture d’un événement terminé (modale du tableau de bord)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-rapport-cloture__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - generic [ref=e47]: Espace partenaire
              - heading "Baobab Scène" [level=1] [ref=e49]
              - paragraph [ref=e50]: Ventes, entrées et solde de vos événements.
            - generic [ref=e51]:
              - button "Actualiser" [ref=e52] [cursor=pointer]
              - link "Export comptable" [ref=e60] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=e64] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=e73]:
            - generic [ref=e79]:
              - paragraph [ref=e80]: Période d’essai gratuite en cours
              - generic [ref=e81]:
                - text: 150 jours offerts, jusqu’au
                - time [ref=e82]: dim. 14 févr. 2027
                - text: .
          - region [ref=e83]:
            - generic [ref=e84]:
              - heading "Toutes mes activités" [level=2] [ref=e85]
              - link "Ajouter une activité" [ref=e86] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=e90]:
              - listitem [ref=e91]:
                - link "Événements Ventes du mois 1 266 000 F CFA 100 ventes" [ref=e92] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=e93]: Événements
                  - generic [ref=e100]:
                    - generic [ref=e101]: Ventes du mois
                    - generic [ref=e102]: 1 266 000 F CFA
                    - generic [ref=e103]: 100 ventes
            - generic [ref=e104]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=e105] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=e109]:
                  - generic [ref=e110]: Solde disponible, commun à toutes vos activités
                  - generic [ref=e111]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au dim. 14 févr. 2027" [ref=e112] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=e117]:
                  - generic [ref=e118]: Prochaine échéance
                  - generic [ref=e119]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=e120]: dim. 14 févr. 2027
          - region [ref=e121]:
            - heading "Indicateurs" [level=2] [ref=e122]
            - generic [ref=e123]:
              - generic [ref=e124]:
                - paragraph [ref=e126]: Ventes en ligne (brut)
                - paragraph [ref=e131]: 1 518 000 F CFA
                - paragraph [ref=e132]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=e133]:
                - paragraph [ref=e135]: Recettes nettes
                - paragraph [ref=e140]: 1 329 500 F CFA
                - paragraph [ref=e141]: Ventes en ligne moins 188 500 F CFA de remboursements.
              - generic [ref=e142]:
                - paragraph [ref=e144]: Billets vendus
                - paragraph [ref=e148]: "159"
                - paragraph [ref=e149]: 73 entrées validées aux portes.
              - generic [ref=e150]:
                - paragraph [ref=e152]: Disponible au retrait
                - paragraph [ref=e157]: 0 F CFA
                - paragraph [ref=e158]: "Déjà versé : 0 F CFA."
            - paragraph [ref=e159]:
              - text: Les ventes en espèces au guichet (138 000 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=e160] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=e162]:
            - generic [ref=e163]:
              - generic [ref=e164]:
                - heading "Mes événements" [level=2] [ref=e165]
                - generic [ref=e168]: 14 au total
              - link "Tous mes événements" [ref=e170] [cursor=pointer]:
                - /url: /partner/events
            - list "Ventes, entrées et rapports par événement" [ref=e173]:
              - listitem [ref=e174]:
                - generic [ref=e175]: Concert acoustique au jardin
                - generic [ref=e176]:
                  - term [ref=e177]: Événement
                  - definition [ref=e178]:
                    - generic [ref=e179]:
                      - generic [ref=e180]: Concert acoustique au jardin
                      - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=e181]: Brouillon
                  - term [ref=e184]: Date et lieu
                  - definition [ref=e185]:
                    - generic [ref=e186]:
                      - time [ref=e187]: lun. 25 janv. 2027 à 19:00
                      - generic [ref=e188]: Dakar
                  - term [ref=e189]: Vendus / jauge
                  - definition [ref=e190]:
                    - generic [ref=e191]:
                      - generic [ref=e192]: 0 / 100
                      - generic [ref=e193]: 0 % rempli
                  - term [ref=e194]: Entrées
                  - definition [ref=e195]:
                    - generic [ref=e196]:
                      - generic [ref=e197]: "0"
                      - generic [ref=e198]: 0 % des vendus
                  - term [ref=e199]: Ventes en ligne (brut)
                  - definition [ref=e200]:
                    - generic [ref=e201]:
                      - generic [ref=e202]: 0 F CFA
                      - generic [ref=e203]: "Remboursements : 0 F CFA"
                  - term [ref=e204]: Recettes nettes
                  - definition [ref=e205]: 0 F CFA
                  - term [ref=e206]: Rapports
                  - definition [ref=e207]:
                    - generic [ref=e208]:
                      - button "Clôture" [ref=e209] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Concert acoustique au jardin" [ref=e215] [cursor=pointer]
                      - button "Exporter les ventes de Concert acoustique au jardin en CSV" [ref=e220] [cursor=pointer]
              - listitem [ref=e225]:
                - generic [ref=e226]: Matinée gospel et chorales
                - generic [ref=e227]:
                  - term [ref=e228]: Événement
                  - definition [ref=e229]:
                    - generic [ref=e230]:
                      - generic [ref=e231]: Matinée gospel et chorales
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e232]: En attente de validation
                  - term [ref=e235]: Date et lieu
                  - definition [ref=e236]:
                    - generic [ref=e237]:
                      - time [ref=e238]: sam. 9 janv. 2027 à 10:00
                      - generic [ref=e239]: Dakar
                  - term [ref=e240]: Vendus / jauge
                  - definition [ref=e241]:
                    - generic [ref=e242]:
                      - generic [ref=e243]: 0 / 300
                      - generic [ref=e244]: 0 % rempli
                  - term [ref=e245]: Entrées
                  - definition [ref=e246]:
                    - generic [ref=e247]:
                      - generic [ref=e248]: "0"
                      - generic [ref=e249]: 0 % des vendus
                  - term [ref=e250]: Ventes en ligne (brut)
                  - definition [ref=e251]:
                    - generic [ref=e252]:
                      - generic [ref=e253]: 0 F CFA
                      - generic [ref=e254]: "Remboursements : 0 F CFA"
                  - term [ref=e255]: Recettes nettes
                  - definition [ref=e256]: 0 F CFA
                  - term [ref=e257]: Rapports
                  - definition [ref=e258]:
                    - generic [ref=e259]:
                      - button "Clôture" [ref=e260] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Matinée gospel et chorales" [ref=e266] [cursor=pointer]
                      - button "Exporter les ventes de Matinée gospel et chorales en CSV" [ref=e271] [cursor=pointer]
              - listitem [ref=e276]:
                - generic [ref=e277]: Soirée Kora & Lumières
                - generic [ref=e278]:
                  - term [ref=e279]: Événement
                  - definition [ref=e280]:
                    - generic [ref=e281]:
                      - generic [ref=e282]: Soirée Kora & Lumières
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e283]': Publié
                  - term [ref=e286]: Date et lieu
                  - definition [ref=e287]:
                    - generic [ref=e288]:
                      - time [ref=e289]: sam. 2 janv. 2027 à 20:30
                      - generic [ref=e290]: Dakar
                  - term [ref=e291]: Vendus / jauge
                  - definition [ref=e292]:
                    - generic [ref=e293]:
                      - generic [ref=e294]: 5 / 150
                      - generic [ref=e295]: 3 % rempli
                  - term [ref=e296]: Entrées
                  - definition [ref=e297]:
                    - generic [ref=e298]:
                      - generic [ref=e299]: "0"
                      - generic [ref=e300]: 0 % des vendus
                  - term [ref=e301]: Ventes en ligne (brut)
                  - definition [ref=e302]:
                    - generic [ref=e303]:
                      - generic [ref=e304]: 42 000 F CFA
                      - generic [ref=e305]: "Remboursements : 0 F CFA"
                  - term [ref=e306]: Recettes nettes
                  - definition [ref=e307]: 42 000 F CFA
                  - term [ref=e308]: Rapports
                  - definition [ref=e309]:
                    - generic [ref=e310]:
                      - button "Clôture" [ref=e311] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Soirée Kora & Lumières" [ref=e317] [cursor=pointer]
                      - button "Exporter les ventes de Soirée Kora & Lumières en CSV" [ref=e322] [cursor=pointer]
              - listitem [ref=e327]:
                - generic [ref=e328]: Festival Jazz sur le Fleuve
                - generic [ref=e329]:
                  - term [ref=e330]: Événement
                  - definition [ref=e331]:
                    - generic [ref=e332]:
                      - generic [ref=e333]: Festival Jazz sur le Fleuve
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e334]': Publié
                  - term [ref=e337]: Date et lieu
                  - definition [ref=e338]:
                    - generic [ref=e339]:
                      - time [ref=e340]: lun. 28 déc. 2026 à 18:00
                      - generic [ref=e341]: Saint-Louis
                  - term [ref=e342]: Vendus / jauge
                  - definition [ref=e343]:
                    - generic [ref=e344]:
                      - generic [ref=e345]: 32 / 400
                      - generic [ref=e346]: 8 % rempli
                  - term [ref=e347]: Entrées
                  - definition [ref=e348]:
                    - generic [ref=e349]:
                      - generic [ref=e350]: "0"
                      - generic [ref=e351]: 0 % des vendus
                  - term [ref=e352]: Ventes en ligne (brut)
                  - definition [ref=e353]:
                    - generic [ref=e354]:
                      - generic [ref=e355]: 276 000 F CFA
                      - generic [ref=e356]: "Remboursements : 0 F CFA"
                  - term [ref=e357]: Recettes nettes
                  - definition [ref=e358]: 276 000 F CFA
                  - term [ref=e359]: Rapports
                  - definition [ref=e360]:
                    - generic [ref=e361]:
                      - button "Clôture" [ref=e362] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Festival Jazz sur le Fleuve" [ref=e368] [cursor=pointer]
                      - button "Exporter les ventes de Festival Jazz sur le Fleuve en CSV" [ref=e373] [cursor=pointer]
              - listitem [ref=e378]:
                - generic [ref=e379]: Carte B arrêt de vente 85c226e2
                - generic [ref=e380]:
                  - term [ref=e381]: Événement
                  - definition [ref=e382]:
                    - generic [ref=e383]:
                      - generic [ref=e384]: Carte B arrêt de vente 85c226e2
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e385]': Publié
                  - term [ref=e388]: Date et lieu
                  - definition [ref=e389]:
                    - generic [ref=e390]:
                      - time [ref=e391]: mar. 22 déc. 2026 à 20:00
                      - generic [ref=e392]: Dakar
                  - term [ref=e393]: Vendus / jauge
                  - definition [ref=e394]:
                    - generic [ref=e395]:
                      - generic [ref=e396]: 0 / 100
                      - generic [ref=e397]: 0 % rempli
                  - term [ref=e398]: Entrées
                  - definition [ref=e399]:
                    - generic [ref=e400]:
                      - generic [ref=e401]: "0"
                      - generic [ref=e402]: 0 % des vendus
                  - term [ref=e403]: Ventes en ligne (brut)
                  - definition [ref=e404]:
                    - generic [ref=e405]:
                      - generic [ref=e406]: 0 F CFA
                      - generic [ref=e407]: "Remboursements : 0 F CFA"
                  - term [ref=e408]: Recettes nettes
                  - definition [ref=e409]: 0 F CFA
                  - term [ref=e410]: Rapports
                  - definition [ref=e411]:
                    - generic [ref=e412]:
                      - button "Clôture" [ref=e413] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Carte B arrêt de vente 85c226e2" [ref=e419] [cursor=pointer]
                      - button "Exporter les ventes de Carte B arrêt de vente 85c226e2 en CSV" [ref=e424] [cursor=pointer]
              - listitem [ref=e429]:
                - generic [ref=e430]: Carte B suspension f3422fa3
                - generic [ref=e431]:
                  - term [ref=e432]: Événement
                  - definition [ref=e433]:
                    - generic [ref=e434]:
                      - generic [ref=e435]: Carte B suspension f3422fa3
                      - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=e436]': Suspendu
                  - term [ref=e439]: Date et lieu
                  - definition [ref=e440]:
                    - generic [ref=e441]:
                      - time [ref=e442]: mar. 22 déc. 2026 à 20:00
                      - generic [ref=e443]: Dakar
                  - term [ref=e444]: Vendus / jauge
                  - definition [ref=e445]:
                    - generic [ref=e446]:
                      - generic [ref=e447]: 0 / 100
                      - generic [ref=e448]: 0 % rempli
                  - term [ref=e449]: Entrées
                  - definition [ref=e450]:
                    - generic [ref=e451]:
                      - generic [ref=e452]: "0"
                      - generic [ref=e453]: 0 % des vendus
                  - term [ref=e454]: Ventes en ligne (brut)
                  - definition [ref=e455]:
                    - generic [ref=e456]:
                      - generic [ref=e457]: 0 F CFA
                      - generic [ref=e458]: "Remboursements : 0 F CFA"
                  - term [ref=e459]: Recettes nettes
                  - definition [ref=e460]: 0 F CFA
                  - term [ref=e461]: Rapports
                  - definition [ref=e462]:
                    - generic [ref=e463]:
                      - button "Clôture" [ref=e464] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Carte B suspension f3422fa3" [ref=e470] [cursor=pointer]
                      - button "Exporter les ventes de Carte B suspension f3422fa3 en CSV" [ref=e475] [cursor=pointer]
              - listitem [ref=e480]:
                - generic [ref=e481]: Grande soirée du Monument de la Renaissance
                - generic [ref=e482]:
                  - term [ref=e483]: Événement
                  - definition [ref=e484]:
                    - generic [ref=e485]:
                      - generic [ref=e486]: Grande soirée du Monument de la Renaissance
                      - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=e487]': Validé
                  - term [ref=e490]: Date et lieu
                  - definition [ref=e491]:
                    - generic [ref=e492]:
                      - time [ref=e493]: sam. 19 déc. 2026 à 20:00
                      - generic [ref=e494]: Dakar
                  - term [ref=e495]: Vendus / jauge
                  - definition [ref=e496]:
                    - generic [ref=e497]:
                      - generic [ref=e498]: 1 / 170
                      - generic [ref=e499]: 1 % rempli
                  - term [ref=e500]: Entrées
                  - definition [ref=e501]:
                    - generic [ref=e502]:
                      - generic [ref=e503]: "0"
                      - generic [ref=e504]: 0 % des vendus
                  - term [ref=e505]: Ventes en ligne (brut)
                  - definition [ref=e506]:
                    - generic [ref=e507]:
                      - generic [ref=e508]: 0 F CFA
                      - generic [ref=e509]: "Remboursements : 0 F CFA"
                  - term [ref=e510]: Recettes nettes
                  - definition [ref=e511]: 0 F CFA
                  - term [ref=e512]: Rapports
                  - definition [ref=e513]:
                    - generic [ref=e514]:
                      - button "Clôture" [ref=e515] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Grande soirée du Monument de la Renaissance" [ref=e521] [cursor=pointer]
                      - button "Exporter les ventes de Grande soirée du Monument de la Renaissance en CSV" [ref=e526] [cursor=pointer]
              - listitem [ref=e531]:
                - generic [ref=e532]: Concert des Lumières de Gorée
                - generic [ref=e533]:
                  - term [ref=e534]: Événement
                  - definition [ref=e535]:
                    - generic [ref=e536]:
                      - generic [ref=e537]: Concert des Lumières de Gorée
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e538]': Publié
                  - term [ref=e541]: Date et lieu
                  - definition [ref=e542]:
                    - generic [ref=e543]:
                      - time [ref=e544]: jeu. 17 déc. 2026 à 10:45
                      - generic [ref=e545]: Gorée
                  - term [ref=e546]: Vendus / jauge
                  - definition [ref=e547]:
                    - generic [ref=e548]:
                      - generic [ref=e549]: 11 / 250
                      - generic [ref=e550]: 4 % rempli
                  - term [ref=e551]: Entrées
                  - definition [ref=e552]:
                    - generic [ref=e553]:
                      - generic [ref=e554]: "0"
                      - generic [ref=e555]: 0 % des vendus
                  - term [ref=e556]: Ventes en ligne (brut)
                  - definition [ref=e557]:
                    - generic [ref=e558]:
                      - generic [ref=e559]: 84 000 F CFA
                      - generic [ref=e560]: "Remboursements : 0 F CFA"
                  - term [ref=e561]: Recettes nettes
                  - definition [ref=e562]: 84 000 F CFA
                  - term [ref=e563]: Rapports
                  - definition [ref=e564]:
                    - generic [ref=e565]:
                      - button "Clôture" [ref=e566] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Concert des Lumières de Gorée" [ref=e572] [cursor=pointer]
                      - button "Exporter les ventes de Concert des Lumières de Gorée en CSV" [ref=e577] [cursor=pointer]
              - listitem [ref=e582]:
                - generic [ref=e583]: Soirée en cours ea6ef567
                - generic [ref=e584]:
                  - term [ref=e585]: Événement
                  - definition [ref=e586]:
                    - generic [ref=e587]:
                      - generic [ref=e588]: Soirée en cours ea6ef567
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e589]': Publié
                  - term [ref=e592]: Date et lieu
                  - definition [ref=e593]:
                    - generic [ref=e594]:
                      - time [ref=e595]: mer. 16 déc. 2026 à 14:28
                      - generic [ref=e596]: Dakar
                  - term [ref=e597]: Vendus / jauge
                  - definition [ref=e598]:
                    - generic [ref=e599]:
                      - generic [ref=e600]: 0 / 100
                      - generic [ref=e601]: 0 % rempli
                  - term [ref=e602]: Entrées
                  - definition [ref=e603]:
                    - generic [ref=e604]:
                      - generic [ref=e605]: "0"
                      - generic [ref=e606]: 0 % des vendus
                  - term [ref=e607]: Ventes en ligne (brut)
                  - definition [ref=e608]:
                    - generic [ref=e609]:
                      - generic [ref=e610]: 0 F CFA
                      - generic [ref=e611]: "Remboursements : 0 F CFA"
                  - term [ref=e612]: Recettes nettes
                  - definition [ref=e613]: 0 F CFA
                  - term [ref=e614]: Rapports
                  - definition [ref=e615]:
                    - generic [ref=e616]:
                      - button "Clôture" [ref=e617] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Soirée en cours ea6ef567" [ref=e623] [cursor=pointer]
                      - button "Exporter les ventes de Soirée en cours ea6ef567 en CSV" [ref=e628] [cursor=pointer]
              - listitem [ref=e633]:
                - generic [ref=e634]: Croisière musicale vers Gorée
                - generic [ref=e635]:
                  - term [ref=e636]: Événement
                  - definition [ref=e637]:
                    - generic [ref=e638]:
                      - generic [ref=e639]: Croisière musicale vers Gorée
                      - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=e640]': Annulé
                  - term [ref=e643]: Date et lieu
                  - definition [ref=e644]:
                    - generic [ref=e645]:
                      - time [ref=e646]: mer. 16 déc. 2026 à 18:45
                      - generic [ref=e647]: Dakar
                  - term [ref=e648]: Vendus / jauge
                  - definition [ref=e649]:
                    - generic [ref=e650]:
                      - generic [ref=e651]: 2 / 120
                      - generic [ref=e652]: 2 % rempli
                  - term [ref=e653]: Entrées
                  - definition [ref=e654]:
                    - generic [ref=e655]:
                      - generic [ref=e656]: "2"
                      - generic [ref=e657]: 100 % des vendus
                  - term [ref=e658]: Ventes en ligne (brut)
                  - definition [ref=e659]:
                    - generic [ref=e660]:
                      - generic [ref=e661]: 150 000 F CFA
                      - generic [ref=e662]: "Remboursements : − 150 000 F CFA"
                  - term [ref=e663]: Recettes nettes
                  - definition [ref=e664]: 0 F CFA
                  - term [ref=e665]: Rapports
                  - definition [ref=e666]:
                    - generic [ref=e667]:
                      - button "Clôture" [ref=e668] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Croisière musicale vers Gorée" [ref=e674] [cursor=pointer]
                      - button "Exporter les ventes de Croisière musicale vers Gorée en CSV" [ref=e679] [cursor=pointer]
              - listitem [ref=e684]:
                - generic [ref=e685]: Soirée en cours b8751ee6
                - generic [ref=e686]:
                  - term [ref=e687]: Événement
                  - definition [ref=e688]:
                    - generic [ref=e689]:
                      - generic [ref=e690]: Soirée en cours b8751ee6
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e691]': Publié
                  - term [ref=e694]: Date et lieu
                  - definition [ref=e695]:
                    - generic [ref=e696]:
                      - time [ref=e697]: mer. 16 déc. 2026 à 14:28
                      - generic [ref=e698]: Dakar
                  - term [ref=e699]: Vendus / jauge
                  - definition [ref=e700]:
                    - generic [ref=e701]:
                      - generic [ref=e702]: 0 / 100
                      - generic [ref=e703]: 0 % rempli
                  - term [ref=e704]: Entrées
                  - definition [ref=e705]:
                    - generic [ref=e706]:
                      - generic [ref=e707]: "0"
                      - generic [ref=e708]: 0 % des vendus
                  - term [ref=e709]: Ventes en ligne (brut)
                  - definition [ref=e710]:
                    - generic [ref=e711]:
                      - generic [ref=e712]: 0 F CFA
                      - generic [ref=e713]: "Remboursements : 0 F CFA"
                  - term [ref=e714]: Recettes nettes
                  - definition [ref=e715]: 0 F CFA
                  - term [ref=e716]: Rapports
                  - definition [ref=e717]:
                    - generic [ref=e718]:
                      - button "Clôture" [ref=e719] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Soirée en cours b8751ee6" [ref=e725] [cursor=pointer]
                      - button "Exporter les ventes de Soirée en cours b8751ee6 en CSV" [ref=e730] [cursor=pointer]
              - listitem [ref=e735]:
                - generic [ref=e736]: Nuit du Sabar — édition d’automne
                - generic [ref=e737]:
                  - term [ref=e738]: Événement
                  - definition [ref=e739]:
                    - generic [ref=e740]:
                      - generic [ref=e741]: Nuit du Sabar — édition d’automne
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e742]': Publié
                  - term [ref=e745]: Date et lieu
                  - definition [ref=e746]:
                    - generic [ref=e747]:
                      - time [ref=e748]: mer. 16 déc. 2026 à 15:30
                      - generic [ref=e749]: Dakar
                  - term [ref=e750]: Vendus / jauge
                  - definition [ref=e751]:
                    - generic [ref=e752]:
                      - generic [ref=e753]: 83 / 300
                      - generic [ref=e754]: 28 % rempli
                  - term [ref=e755]: Entrées
                  - definition [ref=e756]:
                    - generic [ref=e757]:
                      - generic [ref=e758]: "63"
                      - generic [ref=e759]: 76 % des vendus
                  - term [ref=e760]: Ventes en ligne (brut)
                  - definition [ref=e761]:
                    - generic [ref=e762]:
                      - generic [ref=e763]: 351 000 F CFA
                      - generic [ref=e764]: "Remboursements : 0 F CFA"
                  - term [ref=e765]: Recettes nettes
                  - definition [ref=e766]: 351 000 F CFA
                  - term [ref=e767]: Rapports
                  - definition [ref=e768]:
                    - generic [ref=e769]:
                      - button "Clôture" [ref=e770] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Nuit du Sabar — édition d’automne" [ref=e776] [cursor=pointer]
                      - button "Exporter les ventes de Nuit du Sabar — édition d’automne en CSV" [ref=e781] [cursor=pointer]
              - listitem [ref=e786]:
                - generic [ref=e787]: Soirée en cours 7093cd43
                - generic [ref=e788]:
                  - term [ref=e789]: Événement
                  - definition [ref=e790]:
                    - generic [ref=e791]:
                      - generic [ref=e792]: Soirée en cours 7093cd43
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e793]': Publié
                  - term [ref=e796]: Date et lieu
                  - definition [ref=e797]:
                    - generic [ref=e798]:
                      - time [ref=e799]: mer. 16 déc. 2026 à 14:28
                      - generic [ref=e800]: Dakar
                  - term [ref=e801]: Vendus / jauge
                  - definition [ref=e802]:
                    - generic [ref=e803]:
                      - generic [ref=e804]: 0 / 100
                      - generic [ref=e805]: 0 % rempli
                  - term [ref=e806]: Entrées
                  - definition [ref=e807]:
                    - generic [ref=e808]:
                      - generic [ref=e809]: "0"
                      - generic [ref=e810]: 0 % des vendus
                  - term [ref=e811]: Ventes en ligne (brut)
                  - definition [ref=e812]:
                    - generic [ref=e813]:
                      - generic [ref=e814]: 0 F CFA
                      - generic [ref=e815]: "Remboursements : 0 F CFA"
                  - term [ref=e816]: Recettes nettes
                  - definition [ref=e817]: 0 F CFA
                  - term [ref=e818]: Rapports
                  - definition [ref=e819]:
                    - generic [ref=e820]:
                      - button "Clôture" [ref=e821] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Soirée en cours 7093cd43" [ref=e827] [cursor=pointer]
                      - button "Exporter les ventes de Soirée en cours 7093cd43 en CSV" [ref=e832] [cursor=pointer]
              - listitem [ref=e837]:
                - generic [ref=e838]: Brunch électro des Almadies
                - generic [ref=e839]:
                  - term [ref=e840]: Événement
                  - definition [ref=e841]:
                    - generic [ref=e842]:
                      - generic [ref=e843]: Brunch électro des Almadies
                      - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=e844]': Terminé
                  - term [ref=e847]: Date et lieu
                  - definition [ref=e848]:
                    - generic [ref=e849]:
                      - time [ref=e850]: sam. 12 déc. 2026 à 12:00
                      - generic [ref=e851]: Dakar
                  - term [ref=e852]: Vendus / jauge
                  - definition [ref=e853]:
                    - generic [ref=e854]:
                      - generic [ref=e855]: 25 / 80
                      - generic [ref=e856]: 31 % rempli
                  - term [ref=e857]: Entrées
                  - definition [ref=e858]:
                    - generic [ref=e859]:
                      - generic [ref=e860]: "8"
                      - generic [ref=e861]: 32 % des vendus
                  - term [ref=e862]: Ventes en ligne (brut)
                  - definition [ref=e863]:
                    - generic [ref=e864]:
                      - generic [ref=e865]: 375 000 F CFA
                      - generic [ref=e866]: "Remboursements : 0 F CFA"
                  - term [ref=e867]: Recettes nettes
                  - definition [ref=e868]: 375 000 F CFA
                  - term [ref=e869]: Rapports
                  - definition [ref=e870]:
                    - generic [ref=e871]:
                      - button "Clôture" [ref=e872] [cursor=pointer]
                      - button "Télécharger le rapport PDF de Brunch électro des Almadies" [ref=e878] [cursor=pointer]
                      - button "Exporter les ventes de Brunch électro des Almadies en CSV" [ref=e883] [cursor=pointer]
          - region [ref=e889]:
            - heading "Activité récente" [level=2] [ref=e890]
            - list [ref=e893]:
              - listitem [ref=e894]:
                - generic [ref=e900]:
                  - paragraph [ref=e901]: Commande CMD-261216-51672D
                  - paragraph [ref=e902]: Retrait · 10 500 F CFA
                - time [ref=e903]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=e904]:
                - generic [ref=e910]:
                  - paragraph [ref=e911]: Commande CMD-261216-33EB08
                  - paragraph [ref=e912]: Retrait · 4 500 F CFA
                - time [ref=e913]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=e914]:
                - generic [ref=e920]:
                  - paragraph [ref=e921]: Commande CMD-261216-12DAC1
                  - paragraph [ref=e922]: Retrait · 3 500 F CFA
                - time [ref=e923]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=e924]:
                - generic [ref=e930]:
                  - paragraph [ref=e931]: Commande CMD-261216-8C213A
                  - paragraph [ref=e932]: Retrait · 3 000 F CFA
                - time [ref=e933]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=e934]:
                - generic [ref=e940]:
                  - paragraph [ref=e941]: Commande CMD-261216-A10BE1
                  - paragraph [ref=e942]: Retrait · 4 725 F CFA
                - time [ref=e943]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=e944]:
                - generic [ref=e949]:
                  - paragraph [ref=e950]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=e951]: Billet TCK-20261216-169098DB25 · 9 000 F CFA
                - time [ref=e952]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e953]:
                - generic [ref=e958]:
                  - paragraph [ref=e959]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=e960]: Billet TCK-20261216-136F6EF6FF · 9 000 F CFA
                - time [ref=e961]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e962]:
                - generic [ref=e971]:
                  - paragraph [ref=e972]: Entrée validée
                  - paragraph [ref=e973]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=e974]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e975]:
                - generic [ref=e984]:
                  - paragraph [ref=e985]: Entrée validée
                  - paragraph [ref=e986]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=e987]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e988]:
                - generic [ref=e993]:
                  - paragraph [ref=e994]: "Billet vendu : Grande soirée du Monument de la Renaissance"
                  - paragraph [ref=e995]: Billet TCK-20261216-82A7F1D19C · 0 F CFA
                - time [ref=e996]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e997]:
                - generic [ref=e1002]:
                  - paragraph [ref=e1003]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=e1004]: Billet TCK-20261216-87EF6F4673 · 5 000 F CFA
                - time [ref=e1005]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e1006]:
                - generic [ref=e1011]:
                  - paragraph [ref=e1012]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=e1013]: Billet TCK-20261216-0E7514A0EB · 5 000 F CFA
                - time [ref=e1014]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e1015]:
                - generic [ref=e1020]:
                  - paragraph [ref=e1021]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=e1022]: Billet TCK-20261216-78B8EFAF6F · 10 000 F CFA
                - time [ref=e1023]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e1024]:
                - generic [ref=e1029]:
                  - paragraph [ref=e1030]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=e1031]: Billet TCK-20261216-963505F650 · 5 000 F CFA
                - time [ref=e1032]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=e1033]:
                - generic [ref=e1038]:
                  - paragraph [ref=e1039]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=e1040]: Billet TCK-20261216-1E72706C89 · 5 000 F CFA
                - time [ref=e1041]: mer. 16 déc. 2026 à 14:44
    - navigation "Navigation rapide":
      - generic [ref=e1042]:
        - link "Accueil" [ref=e1043] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e1050] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e1054] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e1062] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e1066] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e1071]
  - dialog [ref=e1074]:
    - generic [ref=e1075]:
      - generic [ref=e1081]:
        - heading "Rapport de clôture" [level=2] [ref=e1082]
        - paragraph [ref=e1083]: Brunch électro des Almadies
      - button "Fermer" [ref=e1084] [cursor=pointer]
    - group "Contenu du rapport de clôture" [active] [ref=e1089]:
      - generic [ref=e1090]:
        - generic [ref=e1091]:
          - generic [ref=e1092]:
            - generic [ref=e1093]: CLOTURE-A2C9292F-20261216
            - paragraph [ref=e1094]:
              - text: Généré le
              - time [ref=e1095]: mer. 16 déc. 2026 à 15:13
          - list [ref=e1096]:
            - listitem [ref=e1097]: sam. 12 déc. 2026 à 12:00
            - listitem [ref=e1100]:
              - generic [ref=e1104]: Rooftop de la Pointe des Almadies, Dakar
        - generic [ref=e1105]:
          - generic [ref=e1106]:
            - generic [ref=e1107]:
              - paragraph [ref=e1109]: Recettes nettes
              - paragraph [ref=e1113]:
                - generic [ref=e1114]: 375 000 F CFA
              - paragraph [ref=e1115]: Ventes en ligne moins les remboursements.
            - generic [ref=e1116]:
              - paragraph [ref=e1118]: Disponibilité des fonds
              - paragraph [ref=e1124]: ven. 18 déc. 2026 à 20:45
              - paragraph [ref=e1125]: Selon le délai de versement de la plateforme
            - generic [ref=e1126]:
              - paragraph [ref=e1128]: Absents
              - paragraph [ref=e1135]: "17"
              - paragraph [ref=e1136]: Billets valides jamais scannés à l’entrée
          - region [ref=e1137]:
            - generic [ref=e1139]:
              - heading "Rapport de clôture" [level=2] [ref=e1140]
              - paragraph [ref=e1141]: Bilan complet de l’événement.
            - generic [ref=e1142]:
              - generic [ref=e1143]:
                - generic [ref=e1144]:
                  - term [ref=e1145]: Billets vendus (hors invitations)
                  - definition [ref=e1146]: "25"
                - generic [ref=e1147]:
                  - term [ref=e1148]: Invitations
                  - definition [ref=e1149]: "0"
                - generic [ref=e1150]:
                  - term [ref=e1151]: Quantités mises en vente
                  - definition [ref=e1152]: "80"
                - generic [ref=e1153]:
                  - term [ref=e1154]: Entrées (dont guichet)
                  - definition [ref=e1155]: 8 (0)
                - generic [ref=e1156]:
                  - term [ref=e1157]: Refus au contrôle
                  - definition [ref=e1158]: "0"
              - generic [ref=e1159]:
                - generic [ref=e1160]:
                  - term [ref=e1161]: Ventes en ligne (brut)
                  - definition [ref=e1162]: 375 000 F CFA
                - generic [ref=e1163]:
                  - term [ref=e1164]: Remboursements
                  - definition [ref=e1165]: − 0 F CFA
                - generic [ref=e1166]:
                  - term [ref=e1167]: Recettes nettes
                  - definition [ref=e1168]: 375 000 F CFA
                - generic [ref=e1169]:
                  - term [ref=e1170]: Ventes en espèces (hors solde)
                  - definition [ref=e1171]: 0 F CFA
                - generic [ref=e1172]:
                  - term [ref=e1173]: Frais de service payés par les acheteurs
                  - definition [ref=e1174]: 18 750 F CFA
                - generic [ref=e1175]:
                  - term [ref=e1176]: Déjà disponible / en attente
                  - definition [ref=e1177]: 0 F CFA / 375 000 F CFA
          - region [ref=e1178]:
            - heading "Entrées" [level=2] [ref=e1181]
            - generic [ref=e1182]:
              - region [ref=e1183]:
                - heading "Par point d’entrée" [level=2] [ref=e1186]
                - list "Entrées par point d’entrée" [ref=e1188]:
                  - listitem [ref=e1189]:
                    - generic [ref=e1190]: Point d’entrée non précisé
                    - generic [ref=e1191]:
                      - term [ref=e1192]: Entrées
                      - definition [ref=e1193]: "8"
                      - term [ref=e1194]: Refus
                      - definition [ref=e1195]: "0"
              - generic [ref=e1196]:
                - region [ref=e1197]:
                  - heading "Par catégorie" [level=2] [ref=e1200]
                  - list "Entrées par catégorie" [ref=e1201]:
                    - listitem [ref=e1202]:
                      - generic [ref=e1203]:
                        - generic [ref=e1204]: Brunch
                        - generic [ref=e1205]: 8 entrés sur 25
                - region [ref=e1208]:
                  - heading "Par origine" [level=2] [ref=e1211]
                  - list "Entrées par origine" [ref=e1212]:
                    - listitem [ref=e1213]:
                      - generic [ref=e1214]:
                        - generic [ref=e1215]: En ligne
                        - generic [ref=e1216]: 8 entrés sur 25
                    - listitem [ref=e1219]:
                      - generic [ref=e1220]:
                        - generic [ref=e1221]: Guichet
                        - generic [ref=e1222]: 0 entré sur 0
                    - listitem [ref=e1224]:
                      - generic [ref=e1225]:
                        - generic [ref=e1226]: Gratuit
                        - generic [ref=e1227]: 0 entré sur 0
                    - listitem [ref=e1229]:
                      - generic [ref=e1230]:
                        - generic [ref=e1231]: Invitation
                        - generic [ref=e1232]: 0 entré sur 0
                - region [ref=e1234]:
                  - generic [ref=e1236]:
                    - heading "Flux par quart d’heure" [level=2] [ref=e1237]
                    - paragraph [ref=e1238]: Heure de Dakar.
                  - list "Entrées par quart d’heure" [ref=e1239]:
                    - listitem [ref=e1240]:
                      - generic [ref=e1241]:
                        - time [ref=e1243]: sam. 12 déc. 2026 à 11:30
                        - generic [ref=e1244]: 1 entrée
                    - listitem [ref=e1247]:
                      - generic [ref=e1248]:
                        - time [ref=e1250]: sam. 12 déc. 2026 à 11:45
                        - generic [ref=e1251]: 1 entrée
                    - listitem [ref=e1254]:
                      - generic [ref=e1255]:
                        - time [ref=e1257]: sam. 12 déc. 2026 à 12:15
                        - generic [ref=e1258]: 1 entrée
                    - listitem [ref=e1261]:
                      - generic [ref=e1262]:
                        - time [ref=e1264]: sam. 12 déc. 2026 à 12:45
                        - generic [ref=e1265]: 1 entrée
                    - listitem [ref=e1268]:
                      - generic [ref=e1269]:
                        - time [ref=e1271]: sam. 12 déc. 2026 à 13:00
                        - generic [ref=e1272]: 1 entrée
                    - listitem [ref=e1275]:
                      - generic [ref=e1276]:
                        - time [ref=e1278]: sam. 12 déc. 2026 à 13:30
                        - generic [ref=e1279]: 1 entrée
                    - listitem [ref=e1282]:
                      - generic [ref=e1283]:
                        - time [ref=e1285]: sam. 12 déc. 2026 à 13:45
                        - generic [ref=e1286]: 1 entrée
                    - listitem [ref=e1289]:
                      - generic [ref=e1290]:
                        - time [ref=e1292]: sam. 12 déc. 2026 à 14:15
                        - generic [ref=e1293]: 1 entrée
                - region [ref=e1296]:
                  - heading "Refus par motif" [level=2] [ref=e1299]
                  - paragraph [ref=e1300]: Aucun refus.
              - region [ref=e1301]:
                - generic [ref=e1303]:
                  - heading "Validations par la liste des invités" [level=2] [ref=e1304]
                  - paragraph [ref=e1305]: Entrées validées par un contrôleur avec la liste des invités, pièce d’identité vérifiée.
                - paragraph [ref=e1306]: Aucune entrée validée par la liste des invités.
        - region [ref=e1307]:
          - heading "Ventes par catégorie" [level=2] [ref=e1310]
          - list "Ventes par catégorie" [ref=e1312]:
            - listitem [ref=e1313]:
              - generic [ref=e1314]: Brunch
              - generic [ref=e1315]:
                - term [ref=e1316]: Prix
                - definition [ref=e1317]: 15 000 F CFA
                - term [ref=e1318]: Vendus
                - definition [ref=e1319]: "25"
                - term [ref=e1320]: Invitations
                - definition [ref=e1321]: "0"
                - term [ref=e1322]: Reste
                - definition [ref=e1323]: "55"
    - generic [ref=e1326]:
      - paragraph [ref=e1327]: Document généré par Event Village
      - generic [ref=e1328]:
        - button "Export CSV / Excel" [ref=e1329] [cursor=pointer]
        - button "Télécharger le PDF" [ref=e1335] [cursor=pointer]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de partenaire-rapport-cloture__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```