# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-tableau-de-bord — Tableau de bord
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tableau-de-bord (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - link "Rechercher un événement…" [ref=f2e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e123]:
          - button "Notifications, 37 non lues" [ref=f2e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e129]: "37"
          - button "Mariama Ndiaye" [ref=f2e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e132]: MN
      - main [ref=f2e134]:
        - generic [ref=f2e136]:
          - generic [ref=f2e138]:
            - generic [ref=f2e139]:
              - generic [ref=f2e140]: Espace partenaire
              - heading "Baobab Scène" [level=1] [ref=f2e142]
              - paragraph [ref=f2e143]: Ventes, entrées et solde de vos événements.
            - generic [ref=f2e144]:
              - button "Actualiser" [ref=f2e145] [cursor=pointer]
              - link "Export comptable" [ref=f2e153] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=f2e157] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=f2e166]:
            - generic [ref=f2e172]:
              - paragraph [ref=f2e173]: Période d’essai gratuite en cours
              - generic [ref=f2e174]:
                - text: 150 jours offerts, jusqu’au
                - time [ref=f2e175]: ven. 12 févr. 2027
                - text: .
          - region [ref=f2e176]:
            - generic [ref=f2e177]:
              - heading "Toutes mes activités" [level=2] [ref=f2e178]
              - link "Ajouter une activité" [ref=f2e179] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=f2e183]:
              - listitem [ref=f2e184]:
                - link "Événements Ventes du mois 1 266 000 F CFA 100 ventes" [ref=f2e185] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=f2e186]: Événements
                  - generic [ref=f2e193]:
                    - generic [ref=f2e194]: Ventes du mois
                    - generic [ref=f2e195]: 1 266 000 F CFA
                    - generic [ref=f2e196]: 100 ventes
            - generic [ref=f2e197]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=f2e198] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=f2e202]:
                  - generic [ref=f2e203]: Solde disponible, commun à toutes vos activités
                  - generic [ref=f2e204]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au ven. 12 févr. 2027" [ref=f2e205] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=f2e210]:
                  - generic [ref=f2e211]: Prochaine échéance
                  - generic [ref=f2e212]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=f2e213]: ven. 12 févr. 2027
          - region [ref=f2e214]:
            - heading "Indicateurs" [level=2] [ref=f2e215]
            - generic [ref=f2e216]:
              - generic [ref=f2e217]:
                - paragraph [ref=f2e219]: Ventes en ligne (brut)
                - paragraph [ref=f2e224]: 1 518 000 F CFA
                - paragraph [ref=f2e225]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=f2e226]:
                - paragraph [ref=f2e228]: Recettes nettes
                - paragraph [ref=f2e233]: 1 329 500 F CFA
                - paragraph [ref=f2e234]: Ventes en ligne moins 188 500 F CFA de remboursements.
              - generic [ref=f2e235]:
                - paragraph [ref=f2e237]: Billets vendus
                - paragraph [ref=f2e241]: "159"
                - paragraph [ref=f2e242]: 73 entrées validées aux portes.
              - generic [ref=f2e243]:
                - paragraph [ref=f2e245]: Disponible au retrait
                - paragraph [ref=f2e250]: 0 F CFA
                - paragraph [ref=f2e251]: "Déjà versé : 0 F CFA."
            - paragraph [ref=f2e252]:
              - text: Les ventes en espèces au guichet (138 000 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=f2e253] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=f2e255]:
            - generic [ref=f2e256]:
              - generic [ref=f2e257]:
                - heading "Mes événements" [level=2] [ref=f2e258]
                - generic [ref=f2e261]: 14 au total
              - link "Tous mes événements" [ref=f2e263] [cursor=pointer]:
                - /url: /partner/events
            - region "Ventes, entrées et rapports par événement" [ref=f2e266]:
              - table [ref=f2e267]:
                - caption [ref=f2e268]: Ventes, entrées et rapports par événement
                - rowgroup [ref=f2e269]:
                  - row [ref=f2e270]:
                    - columnheader "Événement" [ref=f2e271]
                    - columnheader "Date et lieu" [ref=f2e272]
                    - columnheader "Vendus / jauge" [ref=f2e273]
                    - columnheader "Entrées" [ref=f2e274]
                    - columnheader "Ventes en ligne (brut)" [ref=f2e275]
                    - columnheader "Recettes nettes" [ref=f2e276]
                    - columnheader "Rapports" [ref=f2e277]
                - rowgroup [ref=f2e278]:
                  - row [ref=f2e279]:
                    - cell "Concert acoustique au jardin Brouillon" [ref=f2e280]:
                      - generic [ref=f2e281]:
                        - generic [ref=f2e282]: Concert acoustique au jardin
                        - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f2e283]: Brouillon
                    - cell "sam. 23 janv. 2027 à 19:00 Dakar" [ref=f2e286]:
                      - generic [ref=f2e287]:
                        - time [ref=f2e288]: sam. 23 janv. 2027 à 19:00
                        - generic [ref=f2e289]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e290]:
                      - generic [ref=f2e291]:
                        - generic [ref=f2e292]: 0 / 100
                        - generic [ref=f2e293]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e294]:
                      - generic [ref=f2e295]:
                        - generic [ref=f2e296]: "0"
                        - generic [ref=f2e297]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e298]':
                      - generic [ref=f2e299]:
                        - generic [ref=f2e300]: 0 F CFA
                        - generic [ref=f2e301]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e302]
                    - cell [ref=f2e303]:
                      - generic [ref=f2e304]:
                        - button "Clôture" [ref=f2e305] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert acoustique au jardin" [ref=f2e311] [cursor=pointer]
                        - button "Exporter les ventes de Concert acoustique au jardin en CSV" [ref=f2e316] [cursor=pointer]
                  - row [ref=f2e321]:
                    - cell "Matinée gospel et chorales En attente de validation" [ref=f2e322]:
                      - generic [ref=f2e323]:
                        - generic [ref=f2e324]: Matinée gospel et chorales
                        - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e325]: En attente de validation
                    - cell "jeu. 7 janv. 2027 à 10:00 Dakar" [ref=f2e328]:
                      - generic [ref=f2e329]:
                        - time [ref=f2e330]: jeu. 7 janv. 2027 à 10:00
                        - generic [ref=f2e331]: Dakar
                    - cell "0 / 300 0 % rempli" [ref=f2e332]:
                      - generic [ref=f2e333]:
                        - generic [ref=f2e334]: 0 / 300
                        - generic [ref=f2e335]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e336]:
                      - generic [ref=f2e337]:
                        - generic [ref=f2e338]: "0"
                        - generic [ref=f2e339]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e340]':
                      - generic [ref=f2e341]:
                        - generic [ref=f2e342]: 0 F CFA
                        - generic [ref=f2e343]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e344]
                    - cell [ref=f2e345]:
                      - generic [ref=f2e346]:
                        - button "Clôture" [ref=f2e347] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Matinée gospel et chorales" [ref=f2e353] [cursor=pointer]
                        - button "Exporter les ventes de Matinée gospel et chorales en CSV" [ref=f2e358] [cursor=pointer]
                  - row [ref=f2e363]:
                    - cell "Soirée Kora & Lumières Publié" [ref=f2e364]:
                      - generic [ref=f2e365]:
                        - generic [ref=f2e366]: Soirée Kora & Lumières
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e367]': Publié
                    - cell "jeu. 31 déc. 2026 à 20:30 Dakar" [ref=f2e370]:
                      - generic [ref=f2e371]:
                        - time [ref=f2e372]: jeu. 31 déc. 2026 à 20:30
                        - generic [ref=f2e373]: Dakar
                    - cell "5 / 150 3 % rempli" [ref=f2e374]:
                      - generic [ref=f2e375]:
                        - generic [ref=f2e376]: 5 / 150
                        - generic [ref=f2e377]: 3 % rempli
                    - cell "0 0 % des vendus" [ref=f2e378]:
                      - generic [ref=f2e379]:
                        - generic [ref=f2e380]: "0"
                        - generic [ref=f2e381]: 0 % des vendus
                    - 'cell "42 000 F CFA Remboursements : 0 F CFA" [ref=f2e382]':
                      - generic [ref=f2e383]:
                        - generic [ref=f2e384]: 42 000 F CFA
                        - generic [ref=f2e385]: "Remboursements : 0 F CFA"
                    - cell "42 000 F CFA" [ref=f2e386]
                    - cell [ref=f2e387]:
                      - generic [ref=f2e388]:
                        - button "Clôture" [ref=f2e389] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée Kora & Lumières" [ref=f2e395] [cursor=pointer]
                        - button "Exporter les ventes de Soirée Kora & Lumières en CSV" [ref=f2e400] [cursor=pointer]
                  - row [ref=f2e405]:
                    - cell "Festival Jazz sur le Fleuve Publié" [ref=f2e406]:
                      - generic [ref=f2e407]:
                        - generic [ref=f2e408]: Festival Jazz sur le Fleuve
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e409]': Publié
                    - cell "sam. 26 déc. 2026 à 18:00 Saint-Louis" [ref=f2e412]:
                      - generic [ref=f2e413]:
                        - time [ref=f2e414]: sam. 26 déc. 2026 à 18:00
                        - generic [ref=f2e415]: Saint-Louis
                    - cell "32 / 400 8 % rempli" [ref=f2e416]:
                      - generic [ref=f2e417]:
                        - generic [ref=f2e418]: 32 / 400
                        - generic [ref=f2e419]: 8 % rempli
                    - cell "0 0 % des vendus" [ref=f2e420]:
                      - generic [ref=f2e421]:
                        - generic [ref=f2e422]: "0"
                        - generic [ref=f2e423]: 0 % des vendus
                    - 'cell "276 000 F CFA Remboursements : 0 F CFA" [ref=f2e424]':
                      - generic [ref=f2e425]:
                        - generic [ref=f2e426]: 276 000 F CFA
                        - generic [ref=f2e427]: "Remboursements : 0 F CFA"
                    - cell "276 000 F CFA" [ref=f2e428]
                    - cell [ref=f2e429]:
                      - generic [ref=f2e430]:
                        - button "Clôture" [ref=f2e431] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Festival Jazz sur le Fleuve" [ref=f2e437] [cursor=pointer]
                        - button "Exporter les ventes de Festival Jazz sur le Fleuve en CSV" [ref=f2e442] [cursor=pointer]
                  - row [ref=f2e447]:
                    - cell "Carte B suspension 2e42bbdc Suspendu" [ref=f2e448]:
                      - generic [ref=f2e449]:
                        - generic [ref=f2e450]: Carte B suspension 2e42bbdc
                        - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f2e451]': Suspendu
                    - cell "dim. 20 déc. 2026 à 20:00 Dakar" [ref=f2e454]:
                      - generic [ref=f2e455]:
                        - time [ref=f2e456]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f2e457]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e458]:
                      - generic [ref=f2e459]:
                        - generic [ref=f2e460]: 0 / 100
                        - generic [ref=f2e461]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e462]:
                      - generic [ref=f2e463]:
                        - generic [ref=f2e464]: "0"
                        - generic [ref=f2e465]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e466]':
                      - generic [ref=f2e467]:
                        - generic [ref=f2e468]: 0 F CFA
                        - generic [ref=f2e469]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e470]
                    - cell [ref=f2e471]:
                      - generic [ref=f2e472]:
                        - button "Clôture" [ref=f2e473] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B suspension 2e42bbdc" [ref=f2e479] [cursor=pointer]
                        - button "Exporter les ventes de Carte B suspension 2e42bbdc en CSV" [ref=f2e484] [cursor=pointer]
                  - row [ref=f2e489]:
                    - cell "Carte B arrêt de vente f573e043 Publié" [ref=f2e490]:
                      - generic [ref=f2e491]:
                        - generic [ref=f2e492]: Carte B arrêt de vente f573e043
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e493]': Publié
                    - cell "dim. 20 déc. 2026 à 20:00 Dakar" [ref=f2e496]:
                      - generic [ref=f2e497]:
                        - time [ref=f2e498]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f2e499]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e500]:
                      - generic [ref=f2e501]:
                        - generic [ref=f2e502]: 0 / 100
                        - generic [ref=f2e503]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e504]:
                      - generic [ref=f2e505]:
                        - generic [ref=f2e506]: "0"
                        - generic [ref=f2e507]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e508]':
                      - generic [ref=f2e509]:
                        - generic [ref=f2e510]: 0 F CFA
                        - generic [ref=f2e511]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e512]
                    - cell [ref=f2e513]:
                      - generic [ref=f2e514]:
                        - button "Clôture" [ref=f2e515] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B arrêt de vente f573e043" [ref=f2e521] [cursor=pointer]
                        - button "Exporter les ventes de Carte B arrêt de vente f573e043 en CSV" [ref=f2e526] [cursor=pointer]
                  - row [ref=f2e531]:
                    - cell "Grande soirée du Monument de la Renaissance Validé" [ref=f2e532]:
                      - generic [ref=f2e533]:
                        - generic [ref=f2e534]: Grande soirée du Monument de la Renaissance
                        - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e535]': Validé
                    - cell "jeu. 17 déc. 2026 à 20:00 Dakar" [ref=f2e538]:
                      - generic [ref=f2e539]:
                        - time [ref=f2e540]: jeu. 17 déc. 2026 à 20:00
                        - generic [ref=f2e541]: Dakar
                    - cell "1 / 170 1 % rempli" [ref=f2e542]:
                      - generic [ref=f2e543]:
                        - generic [ref=f2e544]: 1 / 170
                        - generic [ref=f2e545]: 1 % rempli
                    - cell "0 0 % des vendus" [ref=f2e546]:
                      - generic [ref=f2e547]:
                        - generic [ref=f2e548]: "0"
                        - generic [ref=f2e549]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e550]':
                      - generic [ref=f2e551]:
                        - generic [ref=f2e552]: 0 F CFA
                        - generic [ref=f2e553]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e554]
                    - cell [ref=f2e555]:
                      - generic [ref=f2e556]:
                        - button "Clôture" [ref=f2e557] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Grande soirée du Monument de la Renaissance" [ref=f2e563] [cursor=pointer]
                        - button "Exporter les ventes de Grande soirée du Monument de la Renaissance en CSV" [ref=f2e568] [cursor=pointer]
                  - row [ref=f2e573]:
                    - cell "Soirée en cours 03c0de16 Publié" [ref=f2e574]:
                      - generic [ref=f2e575]:
                        - generic [ref=f2e576]: Soirée en cours 03c0de16
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e577]': Publié
                    - cell "lun. 14 déc. 2026 à 02:21 Dakar" [ref=f2e580]:
                      - generic [ref=f2e581]:
                        - time [ref=f2e582]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f2e583]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e584]:
                      - generic [ref=f2e585]:
                        - generic [ref=f2e586]: 0 / 100
                        - generic [ref=f2e587]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e588]:
                      - generic [ref=f2e589]:
                        - generic [ref=f2e590]: "0"
                        - generic [ref=f2e591]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e592]':
                      - generic [ref=f2e593]:
                        - generic [ref=f2e594]: 0 F CFA
                        - generic [ref=f2e595]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e596]
                    - cell [ref=f2e597]:
                      - generic [ref=f2e598]:
                        - button "Clôture" [ref=f2e599] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 03c0de16" [ref=f2e605] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 03c0de16 en CSV" [ref=f2e610] [cursor=pointer]
                  - row [ref=f2e615]:
                    - cell "Soirée en cours 1cbab24c Publié" [ref=f2e616]:
                      - generic [ref=f2e617]:
                        - generic [ref=f2e618]: Soirée en cours 1cbab24c
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e619]': Publié
                    - cell "lun. 14 déc. 2026 à 02:22 Dakar" [ref=f2e622]:
                      - generic [ref=f2e623]:
                        - time [ref=f2e624]: lun. 14 déc. 2026 à 02:22
                        - generic [ref=f2e625]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e626]:
                      - generic [ref=f2e627]:
                        - generic [ref=f2e628]: 0 / 100
                        - generic [ref=f2e629]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e630]:
                      - generic [ref=f2e631]:
                        - generic [ref=f2e632]: "0"
                        - generic [ref=f2e633]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e634]':
                      - generic [ref=f2e635]:
                        - generic [ref=f2e636]: 0 F CFA
                        - generic [ref=f2e637]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e638]
                    - cell [ref=f2e639]:
                      - generic [ref=f2e640]:
                        - button "Clôture" [ref=f2e641] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 1cbab24c" [ref=f2e647] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 1cbab24c en CSV" [ref=f2e652] [cursor=pointer]
                  - row [ref=f2e657]:
                    - cell "Nuit du Sabar — édition d’automne Publié" [ref=f2e658]:
                      - generic [ref=f2e659]:
                        - generic [ref=f2e660]: Nuit du Sabar — édition d’automne
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e661]': Publié
                    - cell "lun. 14 déc. 2026 à 03:30 Dakar" [ref=f2e664]:
                      - generic [ref=f2e665]:
                        - time [ref=f2e666]: lun. 14 déc. 2026 à 03:30
                        - generic [ref=f2e667]: Dakar
                    - cell "83 / 300 28 % rempli" [ref=f2e668]:
                      - generic [ref=f2e669]:
                        - generic [ref=f2e670]: 83 / 300
                        - generic [ref=f2e671]: 28 % rempli
                    - cell "63 76 % des vendus" [ref=f2e672]:
                      - generic [ref=f2e673]:
                        - generic [ref=f2e674]: "63"
                        - generic [ref=f2e675]: 76 % des vendus
                    - 'cell "351 000 F CFA Remboursements : 0 F CFA" [ref=f2e676]':
                      - generic [ref=f2e677]:
                        - generic [ref=f2e678]: 351 000 F CFA
                        - generic [ref=f2e679]: "Remboursements : 0 F CFA"
                    - cell "351 000 F CFA" [ref=f2e680]
                    - cell [ref=f2e681]:
                      - generic [ref=f2e682]:
                        - button "Clôture" [ref=f2e683] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Nuit du Sabar — édition d’automne" [ref=f2e689] [cursor=pointer]
                        - button "Exporter les ventes de Nuit du Sabar — édition d’automne en CSV" [ref=f2e694] [cursor=pointer]
                  - row [ref=f2e699]:
                    - cell "Concert des Lumières de Gorée Publié" [ref=f2e700]:
                      - generic [ref=f2e701]:
                        - generic [ref=f2e702]: Concert des Lumières de Gorée
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e703]': Publié
                    - cell "lun. 14 déc. 2026 à 22:45 Gorée" [ref=f2e706]:
                      - generic [ref=f2e707]:
                        - time [ref=f2e708]: lun. 14 déc. 2026 à 22:45
                        - generic [ref=f2e709]: Gorée
                    - cell "11 / 250 4 % rempli" [ref=f2e710]:
                      - generic [ref=f2e711]:
                        - generic [ref=f2e712]: 11 / 250
                        - generic [ref=f2e713]: 4 % rempli
                    - cell "0 0 % des vendus" [ref=f2e714]:
                      - generic [ref=f2e715]:
                        - generic [ref=f2e716]: "0"
                        - generic [ref=f2e717]: 0 % des vendus
                    - 'cell "84 000 F CFA Remboursements : 0 F CFA" [ref=f2e718]':
                      - generic [ref=f2e719]:
                        - generic [ref=f2e720]: 84 000 F CFA
                        - generic [ref=f2e721]: "Remboursements : 0 F CFA"
                    - cell "84 000 F CFA" [ref=f2e722]
                    - cell [ref=f2e723]:
                      - generic [ref=f2e724]:
                        - button "Clôture" [ref=f2e725] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert des Lumières de Gorée" [ref=f2e731] [cursor=pointer]
                        - button "Exporter les ventes de Concert des Lumières de Gorée en CSV" [ref=f2e736] [cursor=pointer]
                  - row [ref=f2e741]:
                    - cell "Soirée en cours c00b9bbf Publié" [ref=f2e742]:
                      - generic [ref=f2e743]:
                        - generic [ref=f2e744]: Soirée en cours c00b9bbf
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e745]': Publié
                    - cell "lun. 14 déc. 2026 à 02:21 Dakar" [ref=f2e748]:
                      - generic [ref=f2e749]:
                        - time [ref=f2e750]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f2e751]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e752]:
                      - generic [ref=f2e753]:
                        - generic [ref=f2e754]: 0 / 100
                        - generic [ref=f2e755]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e756]:
                      - generic [ref=f2e757]:
                        - generic [ref=f2e758]: "0"
                        - generic [ref=f2e759]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e760]':
                      - generic [ref=f2e761]:
                        - generic [ref=f2e762]: 0 F CFA
                        - generic [ref=f2e763]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e764]
                    - cell [ref=f2e765]:
                      - generic [ref=f2e766]:
                        - button "Clôture" [ref=f2e767] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours c00b9bbf" [ref=f2e773] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours c00b9bbf en CSV" [ref=f2e778] [cursor=pointer]
                  - row [ref=f2e783]:
                    - cell "Croisière musicale vers Gorée Annulé" [ref=f2e784]:
                      - generic [ref=f2e785]:
                        - generic [ref=f2e786]: Croisière musicale vers Gorée
                        - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e787]': Annulé
                    - cell "lun. 14 déc. 2026 à 06:45 Dakar" [ref=f2e790]:
                      - generic [ref=f2e791]:
                        - time [ref=f2e792]: lun. 14 déc. 2026 à 06:45
                        - generic [ref=f2e793]: Dakar
                    - cell "2 / 120 2 % rempli" [ref=f2e794]:
                      - generic [ref=f2e795]:
                        - generic [ref=f2e796]: 2 / 120
                        - generic [ref=f2e797]: 2 % rempli
                    - cell "2 100 % des vendus" [ref=f2e798]:
                      - generic [ref=f2e799]:
                        - generic [ref=f2e800]: "2"
                        - generic [ref=f2e801]: 100 % des vendus
                    - 'cell "150 000 F CFA Remboursements : − 150 000 F CFA" [ref=f2e802]':
                      - generic [ref=f2e803]:
                        - generic [ref=f2e804]: 150 000 F CFA
                        - generic [ref=f2e805]: "Remboursements : − 150 000 F CFA"
                    - cell "0 F CFA" [ref=f2e806]
                    - cell [ref=f2e807]:
                      - generic [ref=f2e808]:
                        - button "Clôture" [ref=f2e809] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Croisière musicale vers Gorée" [ref=f2e815] [cursor=pointer]
                        - button "Exporter les ventes de Croisière musicale vers Gorée en CSV" [ref=f2e820] [cursor=pointer]
                  - row [ref=f2e825]:
                    - cell "Brunch électro des Almadies Terminé" [ref=f2e826]:
                      - generic [ref=f2e827]:
                        - generic [ref=f2e828]: Brunch électro des Almadies
                        - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e829]': Terminé
                    - cell "jeu. 10 déc. 2026 à 12:00 Dakar" [ref=f2e832]:
                      - generic [ref=f2e833]:
                        - time [ref=f2e834]: jeu. 10 déc. 2026 à 12:00
                        - generic [ref=f2e835]: Dakar
                    - cell "25 / 80 31 % rempli" [ref=f2e836]:
                      - generic [ref=f2e837]:
                        - generic [ref=f2e838]: 25 / 80
                        - generic [ref=f2e839]: 31 % rempli
                    - cell "8 32 % des vendus" [ref=f2e840]:
                      - generic [ref=f2e841]:
                        - generic [ref=f2e842]: "8"
                        - generic [ref=f2e843]: 32 % des vendus
                    - 'cell "375 000 F CFA Remboursements : 0 F CFA" [ref=f2e844]':
                      - generic [ref=f2e845]:
                        - generic [ref=f2e846]: 375 000 F CFA
                        - generic [ref=f2e847]: "Remboursements : 0 F CFA"
                    - cell "375 000 F CFA" [ref=f2e848]
                    - cell [ref=f2e849]:
                      - generic [ref=f2e850]:
                        - button "Clôture" [ref=f2e851] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Brunch électro des Almadies" [ref=f2e857] [cursor=pointer]
                        - button "Exporter les ventes de Brunch électro des Almadies en CSV" [ref=f2e862] [cursor=pointer]
          - region [ref=f2e868]:
            - heading "Activité récente" [level=2] [ref=f2e869]
            - list [ref=f2e872]:
              - listitem [ref=f2e873]:
                - generic [ref=f2e879]:
                  - paragraph [ref=f2e880]: Commande CMD-261214-901264
                  - paragraph [ref=f2e881]: Retrait · 10 500 F CFA
                - time [ref=f2e882]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f2e883]:
                - generic [ref=f2e889]:
                  - paragraph [ref=f2e890]: Commande CMD-261214-2C5DDA
                  - paragraph [ref=f2e891]: Retrait · 4 500 F CFA
                - time [ref=f2e892]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f2e893]:
                - generic [ref=f2e899]:
                  - paragraph [ref=f2e900]: Commande CMD-261214-05CD0E
                  - paragraph [ref=f2e901]: Retrait · 3 500 F CFA
                - time [ref=f2e902]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f2e903]:
                - generic [ref=f2e909]:
                  - paragraph [ref=f2e910]: Commande CMD-261214-64C170
                  - paragraph [ref=f2e911]: Retrait · 3 000 F CFA
                - time [ref=f2e912]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f2e913]:
                - generic [ref=f2e919]:
                  - paragraph [ref=f2e920]: Commande CMD-261214-FEEDC9
                  - paragraph [ref=f2e921]: Retrait · 4 725 F CFA
                - time [ref=f2e922]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f2e923]:
                - generic [ref=f2e928]:
                  - paragraph [ref=f2e929]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f2e930]: Billet TCK-20261214-42710D2074 · 9 000 F CFA
                - time [ref=f2e931]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e932]:
                - generic [ref=f2e937]:
                  - paragraph [ref=f2e938]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f2e939]: Billet TCK-20261214-8C03142E87 · 9 000 F CFA
                - time [ref=f2e940]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e941]:
                - generic [ref=f2e950]:
                  - paragraph [ref=f2e951]: Entrée validée
                  - paragraph [ref=f2e952]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f2e953]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e954]:
                - generic [ref=f2e963]:
                  - paragraph [ref=f2e964]: Entrée validée
                  - paragraph [ref=f2e965]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f2e966]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e967]:
                - generic [ref=f2e972]:
                  - paragraph [ref=f2e973]: "Billet vendu : Grande soirée du Monument de la Renaissance"
                  - paragraph [ref=f2e974]: Billet TCK-20261214-3264C24CE6 · 0 F CFA
                - time [ref=f2e975]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e976]:
                - generic [ref=f2e981]:
                  - paragraph [ref=f2e982]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e983]: Billet TCK-20261214-3D16726354 · 5 000 F CFA
                - time [ref=f2e984]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e985]:
                - generic [ref=f2e990]:
                  - paragraph [ref=f2e991]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e992]: Billet TCK-20261214-6D3628058F · 5 000 F CFA
                - time [ref=f2e993]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e994]:
                - generic [ref=f2e999]:
                  - paragraph [ref=f2e1000]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1001]: Billet TCK-20261214-313E22EB0D · 10 000 F CFA
                - time [ref=f2e1002]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e1003]:
                - generic [ref=f2e1008]:
                  - paragraph [ref=f2e1009]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1010]: Billet TCK-20261214-853B52A79C · 5 000 F CFA
                - time [ref=f2e1011]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f2e1012]:
                - generic [ref=f2e1017]:
                  - paragraph [ref=f2e1018]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1019]: Billet TCK-20261214-DA56B10BC3 · 5 000 F CFA
                - time [ref=f2e1020]: lun. 14 déc. 2026 à 02:38
  - alert [ref=f2e1021]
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
      |                                                                                        ^ Error: contrôles responsive de org-tableau-de-bord (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```