# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-tableau-de-bord — Tableau de bord
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-tableau-de-bord (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - link "Rechercher un événement…" [ref=f5e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e123]:
          - button "Notifications, 37 non lues" [ref=f5e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e129]: "37"
          - button "Mariama Ndiaye" [ref=f5e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e132]: MN
      - main [ref=f5e134]:
        - generic [ref=f5e136]:
          - generic [ref=f5e138]:
            - generic [ref=f5e139]:
              - generic [ref=f5e140]: Espace partenaire
              - heading "Baobab Scène" [level=1] [ref=f5e142]
              - paragraph [ref=f5e143]: Ventes, entrées et solde de vos événements.
            - generic [ref=f5e144]:
              - button "Actualiser" [ref=f5e145] [cursor=pointer]
              - link "Export comptable" [ref=f5e153] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=f5e157] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=f5e166]:
            - generic [ref=f5e172]:
              - paragraph [ref=f5e173]: Période d’essai gratuite en cours
              - generic [ref=f5e174]:
                - text: 150 jours offerts, jusqu’au
                - time [ref=f5e175]: ven. 12 févr. 2027
                - text: .
          - region [ref=f5e176]:
            - generic [ref=f5e177]:
              - heading "Toutes mes activités" [level=2] [ref=f5e178]
              - link "Ajouter une activité" [ref=f5e179] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=f5e183]:
              - listitem [ref=f5e184]:
                - link "Événements Ventes du mois 1 266 000 F CFA 100 ventes" [ref=f5e185] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=f5e186]: Événements
                  - generic [ref=f5e193]:
                    - generic [ref=f5e194]: Ventes du mois
                    - generic [ref=f5e195]: 1 266 000 F CFA
                    - generic [ref=f5e196]: 100 ventes
            - generic [ref=f5e197]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=f5e198] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=f5e202]:
                  - generic [ref=f5e203]: Solde disponible, commun à toutes vos activités
                  - generic [ref=f5e204]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au ven. 12 févr. 2027" [ref=f5e205] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=f5e210]:
                  - generic [ref=f5e211]: Prochaine échéance
                  - generic [ref=f5e212]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=f5e213]: ven. 12 févr. 2027
          - region [ref=f5e214]:
            - heading "Indicateurs" [level=2] [ref=f5e215]
            - generic [ref=f5e216]:
              - generic [ref=f5e217]:
                - paragraph [ref=f5e219]: Ventes en ligne (brut)
                - paragraph [ref=f5e224]: 1 518 000 F CFA
                - paragraph [ref=f5e225]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=f5e226]:
                - paragraph [ref=f5e228]: Recettes nettes
                - paragraph [ref=f5e233]: 1 329 500 F CFA
                - paragraph [ref=f5e234]: Ventes en ligne moins 188 500 F CFA de remboursements.
              - generic [ref=f5e235]:
                - paragraph [ref=f5e237]: Billets vendus
                - paragraph [ref=f5e241]: "159"
                - paragraph [ref=f5e242]: 73 entrées validées aux portes.
              - generic [ref=f5e243]:
                - paragraph [ref=f5e245]: Disponible au retrait
                - paragraph [ref=f5e250]: 0 F CFA
                - paragraph [ref=f5e251]: "Déjà versé : 0 F CFA."
            - paragraph [ref=f5e252]:
              - text: Les ventes en espèces au guichet (138 000 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=f5e253] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=f5e255]:
            - generic [ref=f5e256]:
              - generic [ref=f5e257]:
                - heading "Mes événements" [level=2] [ref=f5e258]
                - generic [ref=f5e261]: 14 au total
              - link "Tous mes événements" [ref=f5e263] [cursor=pointer]:
                - /url: /partner/events
            - region "Ventes, entrées et rapports par événement" [ref=f5e266]:
              - table [ref=f5e267]:
                - caption [ref=f5e268]: Ventes, entrées et rapports par événement
                - rowgroup [ref=f5e269]:
                  - row [ref=f5e270]:
                    - columnheader "Événement" [ref=f5e271]
                    - columnheader "Date et lieu" [ref=f5e272]
                    - columnheader "Vendus / jauge" [ref=f5e273]
                    - columnheader "Entrées" [ref=f5e274]
                    - columnheader "Ventes en ligne (brut)" [ref=f5e275]
                    - columnheader "Recettes nettes" [ref=f5e276]
                    - columnheader "Rapports" [ref=f5e277]
                - rowgroup [ref=f5e278]:
                  - row [ref=f5e279]:
                    - cell "Concert acoustique au jardin Brouillon" [ref=f5e280]:
                      - generic [ref=f5e281]:
                        - generic [ref=f5e282]: Concert acoustique au jardin
                        - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f5e283]: Brouillon
                    - cell "sam. 23 janv. 2027 à 19:00 Dakar" [ref=f5e286]:
                      - generic [ref=f5e287]:
                        - time [ref=f5e288]: sam. 23 janv. 2027 à 19:00
                        - generic [ref=f5e289]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e290]:
                      - generic [ref=f5e291]:
                        - generic [ref=f5e292]: 0 / 100
                        - generic [ref=f5e293]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e294]:
                      - generic [ref=f5e295]:
                        - generic [ref=f5e296]: "0"
                        - generic [ref=f5e297]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e298]':
                      - generic [ref=f5e299]:
                        - generic [ref=f5e300]: 0 F CFA
                        - generic [ref=f5e301]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e302]
                    - cell [ref=f5e303]:
                      - generic [ref=f5e304]:
                        - button "Clôture" [ref=f5e305] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert acoustique au jardin" [ref=f5e311] [cursor=pointer]
                        - button "Exporter les ventes de Concert acoustique au jardin en CSV" [ref=f5e316] [cursor=pointer]
                  - row [ref=f5e321]:
                    - cell "Matinée gospel et chorales En attente de validation" [ref=f5e322]:
                      - generic [ref=f5e323]:
                        - generic [ref=f5e324]: Matinée gospel et chorales
                        - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e325]: En attente de validation
                    - cell "jeu. 7 janv. 2027 à 10:00 Dakar" [ref=f5e328]:
                      - generic [ref=f5e329]:
                        - time [ref=f5e330]: jeu. 7 janv. 2027 à 10:00
                        - generic [ref=f5e331]: Dakar
                    - cell "0 / 300 0 % rempli" [ref=f5e332]:
                      - generic [ref=f5e333]:
                        - generic [ref=f5e334]: 0 / 300
                        - generic [ref=f5e335]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e336]:
                      - generic [ref=f5e337]:
                        - generic [ref=f5e338]: "0"
                        - generic [ref=f5e339]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e340]':
                      - generic [ref=f5e341]:
                        - generic [ref=f5e342]: 0 F CFA
                        - generic [ref=f5e343]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e344]
                    - cell [ref=f5e345]:
                      - generic [ref=f5e346]:
                        - button "Clôture" [ref=f5e347] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Matinée gospel et chorales" [ref=f5e353] [cursor=pointer]
                        - button "Exporter les ventes de Matinée gospel et chorales en CSV" [ref=f5e358] [cursor=pointer]
                  - row [ref=f5e363]:
                    - cell "Soirée Kora & Lumières Publié" [ref=f5e364]:
                      - generic [ref=f5e365]:
                        - generic [ref=f5e366]: Soirée Kora & Lumières
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e367]': Publié
                    - cell "jeu. 31 déc. 2026 à 20:30 Dakar" [ref=f5e370]:
                      - generic [ref=f5e371]:
                        - time [ref=f5e372]: jeu. 31 déc. 2026 à 20:30
                        - generic [ref=f5e373]: Dakar
                    - cell "5 / 150 3 % rempli" [ref=f5e374]:
                      - generic [ref=f5e375]:
                        - generic [ref=f5e376]: 5 / 150
                        - generic [ref=f5e377]: 3 % rempli
                    - cell "0 0 % des vendus" [ref=f5e378]:
                      - generic [ref=f5e379]:
                        - generic [ref=f5e380]: "0"
                        - generic [ref=f5e381]: 0 % des vendus
                    - 'cell "42 000 F CFA Remboursements : 0 F CFA" [ref=f5e382]':
                      - generic [ref=f5e383]:
                        - generic [ref=f5e384]: 42 000 F CFA
                        - generic [ref=f5e385]: "Remboursements : 0 F CFA"
                    - cell "42 000 F CFA" [ref=f5e386]
                    - cell [ref=f5e387]:
                      - generic [ref=f5e388]:
                        - button "Clôture" [ref=f5e389] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée Kora & Lumières" [ref=f5e395] [cursor=pointer]
                        - button "Exporter les ventes de Soirée Kora & Lumières en CSV" [ref=f5e400] [cursor=pointer]
                  - row [ref=f5e405]:
                    - cell "Festival Jazz sur le Fleuve Publié" [ref=f5e406]:
                      - generic [ref=f5e407]:
                        - generic [ref=f5e408]: Festival Jazz sur le Fleuve
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e409]': Publié
                    - cell "sam. 26 déc. 2026 à 18:00 Saint-Louis" [ref=f5e412]:
                      - generic [ref=f5e413]:
                        - time [ref=f5e414]: sam. 26 déc. 2026 à 18:00
                        - generic [ref=f5e415]: Saint-Louis
                    - cell "32 / 400 8 % rempli" [ref=f5e416]:
                      - generic [ref=f5e417]:
                        - generic [ref=f5e418]: 32 / 400
                        - generic [ref=f5e419]: 8 % rempli
                    - cell "0 0 % des vendus" [ref=f5e420]:
                      - generic [ref=f5e421]:
                        - generic [ref=f5e422]: "0"
                        - generic [ref=f5e423]: 0 % des vendus
                    - 'cell "276 000 F CFA Remboursements : 0 F CFA" [ref=f5e424]':
                      - generic [ref=f5e425]:
                        - generic [ref=f5e426]: 276 000 F CFA
                        - generic [ref=f5e427]: "Remboursements : 0 F CFA"
                    - cell "276 000 F CFA" [ref=f5e428]
                    - cell [ref=f5e429]:
                      - generic [ref=f5e430]:
                        - button "Clôture" [ref=f5e431] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Festival Jazz sur le Fleuve" [ref=f5e437] [cursor=pointer]
                        - button "Exporter les ventes de Festival Jazz sur le Fleuve en CSV" [ref=f5e442] [cursor=pointer]
                  - row [ref=f5e447]:
                    - cell "Carte B suspension 2e42bbdc Suspendu" [ref=f5e448]:
                      - generic [ref=f5e449]:
                        - generic [ref=f5e450]: Carte B suspension 2e42bbdc
                        - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e451]': Suspendu
                    - cell "dim. 20 déc. 2026 à 20:00 Dakar" [ref=f5e454]:
                      - generic [ref=f5e455]:
                        - time [ref=f5e456]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f5e457]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e458]:
                      - generic [ref=f5e459]:
                        - generic [ref=f5e460]: 0 / 100
                        - generic [ref=f5e461]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e462]:
                      - generic [ref=f5e463]:
                        - generic [ref=f5e464]: "0"
                        - generic [ref=f5e465]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e466]':
                      - generic [ref=f5e467]:
                        - generic [ref=f5e468]: 0 F CFA
                        - generic [ref=f5e469]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e470]
                    - cell [ref=f5e471]:
                      - generic [ref=f5e472]:
                        - button "Clôture" [ref=f5e473] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B suspension 2e42bbdc" [ref=f5e479] [cursor=pointer]
                        - button "Exporter les ventes de Carte B suspension 2e42bbdc en CSV" [ref=f5e484] [cursor=pointer]
                  - row [ref=f5e489]:
                    - cell "Carte B arrêt de vente f573e043 Publié" [ref=f5e490]:
                      - generic [ref=f5e491]:
                        - generic [ref=f5e492]: Carte B arrêt de vente f573e043
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e493]': Publié
                    - cell "dim. 20 déc. 2026 à 20:00 Dakar" [ref=f5e496]:
                      - generic [ref=f5e497]:
                        - time [ref=f5e498]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f5e499]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e500]:
                      - generic [ref=f5e501]:
                        - generic [ref=f5e502]: 0 / 100
                        - generic [ref=f5e503]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e504]:
                      - generic [ref=f5e505]:
                        - generic [ref=f5e506]: "0"
                        - generic [ref=f5e507]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e508]':
                      - generic [ref=f5e509]:
                        - generic [ref=f5e510]: 0 F CFA
                        - generic [ref=f5e511]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e512]
                    - cell [ref=f5e513]:
                      - generic [ref=f5e514]:
                        - button "Clôture" [ref=f5e515] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B arrêt de vente f573e043" [ref=f5e521] [cursor=pointer]
                        - button "Exporter les ventes de Carte B arrêt de vente f573e043 en CSV" [ref=f5e526] [cursor=pointer]
                  - row [ref=f5e531]:
                    - cell "Grande soirée du Monument de la Renaissance Validé" [ref=f5e532]:
                      - generic [ref=f5e533]:
                        - generic [ref=f5e534]: Grande soirée du Monument de la Renaissance
                        - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e535]': Validé
                    - cell "jeu. 17 déc. 2026 à 20:00 Dakar" [ref=f5e538]:
                      - generic [ref=f5e539]:
                        - time [ref=f5e540]: jeu. 17 déc. 2026 à 20:00
                        - generic [ref=f5e541]: Dakar
                    - cell "1 / 170 1 % rempli" [ref=f5e542]:
                      - generic [ref=f5e543]:
                        - generic [ref=f5e544]: 1 / 170
                        - generic [ref=f5e545]: 1 % rempli
                    - cell "0 0 % des vendus" [ref=f5e546]:
                      - generic [ref=f5e547]:
                        - generic [ref=f5e548]: "0"
                        - generic [ref=f5e549]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e550]':
                      - generic [ref=f5e551]:
                        - generic [ref=f5e552]: 0 F CFA
                        - generic [ref=f5e553]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e554]
                    - cell [ref=f5e555]:
                      - generic [ref=f5e556]:
                        - button "Clôture" [ref=f5e557] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Grande soirée du Monument de la Renaissance" [ref=f5e563] [cursor=pointer]
                        - button "Exporter les ventes de Grande soirée du Monument de la Renaissance en CSV" [ref=f5e568] [cursor=pointer]
                  - row [ref=f5e573]:
                    - cell "Soirée en cours 03c0de16 Publié" [ref=f5e574]:
                      - generic [ref=f5e575]:
                        - generic [ref=f5e576]: Soirée en cours 03c0de16
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e577]': Publié
                    - cell "lun. 14 déc. 2026 à 02:21 Dakar" [ref=f5e580]:
                      - generic [ref=f5e581]:
                        - time [ref=f5e582]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f5e583]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e584]:
                      - generic [ref=f5e585]:
                        - generic [ref=f5e586]: 0 / 100
                        - generic [ref=f5e587]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e588]:
                      - generic [ref=f5e589]:
                        - generic [ref=f5e590]: "0"
                        - generic [ref=f5e591]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e592]':
                      - generic [ref=f5e593]:
                        - generic [ref=f5e594]: 0 F CFA
                        - generic [ref=f5e595]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e596]
                    - cell [ref=f5e597]:
                      - generic [ref=f5e598]:
                        - button "Clôture" [ref=f5e599] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 03c0de16" [ref=f5e605] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 03c0de16 en CSV" [ref=f5e610] [cursor=pointer]
                  - row [ref=f5e615]:
                    - cell "Soirée en cours 1cbab24c Publié" [ref=f5e616]:
                      - generic [ref=f5e617]:
                        - generic [ref=f5e618]: Soirée en cours 1cbab24c
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e619]': Publié
                    - cell "lun. 14 déc. 2026 à 02:22 Dakar" [ref=f5e622]:
                      - generic [ref=f5e623]:
                        - time [ref=f5e624]: lun. 14 déc. 2026 à 02:22
                        - generic [ref=f5e625]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e626]:
                      - generic [ref=f5e627]:
                        - generic [ref=f5e628]: 0 / 100
                        - generic [ref=f5e629]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e630]:
                      - generic [ref=f5e631]:
                        - generic [ref=f5e632]: "0"
                        - generic [ref=f5e633]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e634]':
                      - generic [ref=f5e635]:
                        - generic [ref=f5e636]: 0 F CFA
                        - generic [ref=f5e637]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e638]
                    - cell [ref=f5e639]:
                      - generic [ref=f5e640]:
                        - button "Clôture" [ref=f5e641] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 1cbab24c" [ref=f5e647] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 1cbab24c en CSV" [ref=f5e652] [cursor=pointer]
                  - row [ref=f5e657]:
                    - cell "Nuit du Sabar — édition d’automne Publié" [ref=f5e658]:
                      - generic [ref=f5e659]:
                        - generic [ref=f5e660]: Nuit du Sabar — édition d’automne
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e661]': Publié
                    - cell "lun. 14 déc. 2026 à 03:30 Dakar" [ref=f5e664]:
                      - generic [ref=f5e665]:
                        - time [ref=f5e666]: lun. 14 déc. 2026 à 03:30
                        - generic [ref=f5e667]: Dakar
                    - cell "83 / 300 28 % rempli" [ref=f5e668]:
                      - generic [ref=f5e669]:
                        - generic [ref=f5e670]: 83 / 300
                        - generic [ref=f5e671]: 28 % rempli
                    - cell "63 76 % des vendus" [ref=f5e672]:
                      - generic [ref=f5e673]:
                        - generic [ref=f5e674]: "63"
                        - generic [ref=f5e675]: 76 % des vendus
                    - 'cell "351 000 F CFA Remboursements : 0 F CFA" [ref=f5e676]':
                      - generic [ref=f5e677]:
                        - generic [ref=f5e678]: 351 000 F CFA
                        - generic [ref=f5e679]: "Remboursements : 0 F CFA"
                    - cell "351 000 F CFA" [ref=f5e680]
                    - cell [ref=f5e681]:
                      - generic [ref=f5e682]:
                        - button "Clôture" [ref=f5e683] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Nuit du Sabar — édition d’automne" [ref=f5e689] [cursor=pointer]
                        - button "Exporter les ventes de Nuit du Sabar — édition d’automne en CSV" [ref=f5e694] [cursor=pointer]
                  - row [ref=f5e699]:
                    - cell "Concert des Lumières de Gorée Publié" [ref=f5e700]:
                      - generic [ref=f5e701]:
                        - generic [ref=f5e702]: Concert des Lumières de Gorée
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e703]': Publié
                    - cell "lun. 14 déc. 2026 à 22:45 Gorée" [ref=f5e706]:
                      - generic [ref=f5e707]:
                        - time [ref=f5e708]: lun. 14 déc. 2026 à 22:45
                        - generic [ref=f5e709]: Gorée
                    - cell "11 / 250 4 % rempli" [ref=f5e710]:
                      - generic [ref=f5e711]:
                        - generic [ref=f5e712]: 11 / 250
                        - generic [ref=f5e713]: 4 % rempli
                    - cell "0 0 % des vendus" [ref=f5e714]:
                      - generic [ref=f5e715]:
                        - generic [ref=f5e716]: "0"
                        - generic [ref=f5e717]: 0 % des vendus
                    - 'cell "84 000 F CFA Remboursements : 0 F CFA" [ref=f5e718]':
                      - generic [ref=f5e719]:
                        - generic [ref=f5e720]: 84 000 F CFA
                        - generic [ref=f5e721]: "Remboursements : 0 F CFA"
                    - cell "84 000 F CFA" [ref=f5e722]
                    - cell [ref=f5e723]:
                      - generic [ref=f5e724]:
                        - button "Clôture" [ref=f5e725] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert des Lumières de Gorée" [ref=f5e731] [cursor=pointer]
                        - button "Exporter les ventes de Concert des Lumières de Gorée en CSV" [ref=f5e736] [cursor=pointer]
                  - row [ref=f5e741]:
                    - cell "Soirée en cours c00b9bbf Publié" [ref=f5e742]:
                      - generic [ref=f5e743]:
                        - generic [ref=f5e744]: Soirée en cours c00b9bbf
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e745]': Publié
                    - cell "lun. 14 déc. 2026 à 02:21 Dakar" [ref=f5e748]:
                      - generic [ref=f5e749]:
                        - time [ref=f5e750]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f5e751]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e752]:
                      - generic [ref=f5e753]:
                        - generic [ref=f5e754]: 0 / 100
                        - generic [ref=f5e755]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e756]:
                      - generic [ref=f5e757]:
                        - generic [ref=f5e758]: "0"
                        - generic [ref=f5e759]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e760]':
                      - generic [ref=f5e761]:
                        - generic [ref=f5e762]: 0 F CFA
                        - generic [ref=f5e763]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e764]
                    - cell [ref=f5e765]:
                      - generic [ref=f5e766]:
                        - button "Clôture" [ref=f5e767] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours c00b9bbf" [ref=f5e773] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours c00b9bbf en CSV" [ref=f5e778] [cursor=pointer]
                  - row [ref=f5e783]:
                    - cell "Croisière musicale vers Gorée Annulé" [ref=f5e784]:
                      - generic [ref=f5e785]:
                        - generic [ref=f5e786]: Croisière musicale vers Gorée
                        - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e787]': Annulé
                    - cell "lun. 14 déc. 2026 à 06:45 Dakar" [ref=f5e790]:
                      - generic [ref=f5e791]:
                        - time [ref=f5e792]: lun. 14 déc. 2026 à 06:45
                        - generic [ref=f5e793]: Dakar
                    - cell "2 / 120 2 % rempli" [ref=f5e794]:
                      - generic [ref=f5e795]:
                        - generic [ref=f5e796]: 2 / 120
                        - generic [ref=f5e797]: 2 % rempli
                    - cell "2 100 % des vendus" [ref=f5e798]:
                      - generic [ref=f5e799]:
                        - generic [ref=f5e800]: "2"
                        - generic [ref=f5e801]: 100 % des vendus
                    - 'cell "150 000 F CFA Remboursements : − 150 000 F CFA" [ref=f5e802]':
                      - generic [ref=f5e803]:
                        - generic [ref=f5e804]: 150 000 F CFA
                        - generic [ref=f5e805]: "Remboursements : − 150 000 F CFA"
                    - cell "0 F CFA" [ref=f5e806]
                    - cell [ref=f5e807]:
                      - generic [ref=f5e808]:
                        - button "Clôture" [ref=f5e809] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Croisière musicale vers Gorée" [ref=f5e815] [cursor=pointer]
                        - button "Exporter les ventes de Croisière musicale vers Gorée en CSV" [ref=f5e820] [cursor=pointer]
                  - row [ref=f5e825]:
                    - cell "Brunch électro des Almadies Terminé" [ref=f5e826]:
                      - generic [ref=f5e827]:
                        - generic [ref=f5e828]: Brunch électro des Almadies
                        - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e829]': Terminé
                    - cell "jeu. 10 déc. 2026 à 12:00 Dakar" [ref=f5e832]:
                      - generic [ref=f5e833]:
                        - time [ref=f5e834]: jeu. 10 déc. 2026 à 12:00
                        - generic [ref=f5e835]: Dakar
                    - cell "25 / 80 31 % rempli" [ref=f5e836]:
                      - generic [ref=f5e837]:
                        - generic [ref=f5e838]: 25 / 80
                        - generic [ref=f5e839]: 31 % rempli
                    - cell "8 32 % des vendus" [ref=f5e840]:
                      - generic [ref=f5e841]:
                        - generic [ref=f5e842]: "8"
                        - generic [ref=f5e843]: 32 % des vendus
                    - 'cell "375 000 F CFA Remboursements : 0 F CFA" [ref=f5e844]':
                      - generic [ref=f5e845]:
                        - generic [ref=f5e846]: 375 000 F CFA
                        - generic [ref=f5e847]: "Remboursements : 0 F CFA"
                    - cell "375 000 F CFA" [ref=f5e848]
                    - cell [ref=f5e849]:
                      - generic [ref=f5e850]:
                        - button "Clôture" [ref=f5e851] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Brunch électro des Almadies" [ref=f5e857] [cursor=pointer]
                        - button "Exporter les ventes de Brunch électro des Almadies en CSV" [ref=f5e862] [cursor=pointer]
          - region [ref=f5e868]:
            - heading "Activité récente" [level=2] [ref=f5e869]
            - list [ref=f5e872]:
              - listitem [ref=f5e873]:
                - generic [ref=f5e879]:
                  - paragraph [ref=f5e880]: Commande CMD-261214-901264
                  - paragraph [ref=f5e881]: Retrait · 10 500 F CFA
                - time [ref=f5e882]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f5e883]:
                - generic [ref=f5e889]:
                  - paragraph [ref=f5e890]: Commande CMD-261214-2C5DDA
                  - paragraph [ref=f5e891]: Retrait · 4 500 F CFA
                - time [ref=f5e892]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f5e893]:
                - generic [ref=f5e899]:
                  - paragraph [ref=f5e900]: Commande CMD-261214-05CD0E
                  - paragraph [ref=f5e901]: Retrait · 3 500 F CFA
                - time [ref=f5e902]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f5e903]:
                - generic [ref=f5e909]:
                  - paragraph [ref=f5e910]: Commande CMD-261214-64C170
                  - paragraph [ref=f5e911]: Retrait · 3 000 F CFA
                - time [ref=f5e912]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f5e913]:
                - generic [ref=f5e919]:
                  - paragraph [ref=f5e920]: Commande CMD-261214-FEEDC9
                  - paragraph [ref=f5e921]: Retrait · 4 725 F CFA
                - time [ref=f5e922]: lun. 14 déc. 2026 à 02:46
              - listitem [ref=f5e923]:
                - generic [ref=f5e928]:
                  - paragraph [ref=f5e929]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f5e930]: Billet TCK-20261214-42710D2074 · 9 000 F CFA
                - time [ref=f5e931]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e932]:
                - generic [ref=f5e937]:
                  - paragraph [ref=f5e938]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f5e939]: Billet TCK-20261214-8C03142E87 · 9 000 F CFA
                - time [ref=f5e940]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e941]:
                - generic [ref=f5e950]:
                  - paragraph [ref=f5e951]: Entrée validée
                  - paragraph [ref=f5e952]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f5e953]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e954]:
                - generic [ref=f5e963]:
                  - paragraph [ref=f5e964]: Entrée validée
                  - paragraph [ref=f5e965]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f5e966]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e967]:
                - generic [ref=f5e972]:
                  - paragraph [ref=f5e973]: "Billet vendu : Grande soirée du Monument de la Renaissance"
                  - paragraph [ref=f5e974]: Billet TCK-20261214-3264C24CE6 · 0 F CFA
                - time [ref=f5e975]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e976]:
                - generic [ref=f5e981]:
                  - paragraph [ref=f5e982]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e983]: Billet TCK-20261214-3D16726354 · 5 000 F CFA
                - time [ref=f5e984]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e985]:
                - generic [ref=f5e990]:
                  - paragraph [ref=f5e991]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e992]: Billet TCK-20261214-6D3628058F · 5 000 F CFA
                - time [ref=f5e993]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e994]:
                - generic [ref=f5e999]:
                  - paragraph [ref=f5e1000]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1001]: Billet TCK-20261214-313E22EB0D · 10 000 F CFA
                - time [ref=f5e1002]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e1003]:
                - generic [ref=f5e1008]:
                  - paragraph [ref=f5e1009]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1010]: Billet TCK-20261214-853B52A79C · 5 000 F CFA
                - time [ref=f5e1011]: lun. 14 déc. 2026 à 02:38
              - listitem [ref=f5e1012]:
                - generic [ref=f5e1017]:
                  - paragraph [ref=f5e1018]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1019]: Billet TCK-20261214-DA56B10BC3 · 5 000 F CFA
                - time [ref=f5e1020]: lun. 14 déc. 2026 à 02:38
  - alert [ref=f5e1021]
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
      |                                                                                        ^ Error: contrôles responsive de org-tableau-de-bord (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```