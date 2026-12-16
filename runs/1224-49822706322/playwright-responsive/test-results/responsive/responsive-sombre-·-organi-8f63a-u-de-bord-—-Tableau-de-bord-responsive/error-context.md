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
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e139]:
            - generic [ref=f2e140]:
              - generic [ref=f2e141]: Espace partenaire
              - heading "Baobab Scène" [level=1] [ref=f2e143]
              - paragraph [ref=f2e144]: Ventes, entrées et solde de vos événements.
            - generic [ref=f2e145]:
              - button "Actualiser" [ref=f2e146] [cursor=pointer]
              - link "Export comptable" [ref=f2e154] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=f2e158] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=f2e167]:
            - generic [ref=f2e173]:
              - paragraph [ref=f2e174]: Période d’essai gratuite en cours
              - generic [ref=f2e175]:
                - text: 150 jours offerts, jusqu’au
                - time [ref=f2e176]: dim. 14 févr. 2027
                - text: .
          - region [ref=f2e177]:
            - generic [ref=f2e178]:
              - heading "Toutes mes activités" [level=2] [ref=f2e179]
              - link "Ajouter une activité" [ref=f2e180] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=f2e184]:
              - listitem [ref=f2e185]:
                - link "Événements Ventes du mois 1 266 000 F CFA 100 ventes" [ref=f2e186] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=f2e187]: Événements
                  - generic [ref=f2e194]:
                    - generic [ref=f2e195]: Ventes du mois
                    - generic [ref=f2e196]: 1 266 000 F CFA
                    - generic [ref=f2e197]: 100 ventes
            - generic [ref=f2e198]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=f2e199] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=f2e203]:
                  - generic [ref=f2e204]: Solde disponible, commun à toutes vos activités
                  - generic [ref=f2e205]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au dim. 14 févr. 2027" [ref=f2e206] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=f2e211]:
                  - generic [ref=f2e212]: Prochaine échéance
                  - generic [ref=f2e213]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=f2e214]: dim. 14 févr. 2027
          - region [ref=f2e215]:
            - heading "Indicateurs" [level=2] [ref=f2e216]
            - generic [ref=f2e217]:
              - generic [ref=f2e218]:
                - paragraph [ref=f2e220]: Ventes en ligne (brut)
                - paragraph [ref=f2e225]: 1 518 000 F CFA
                - paragraph [ref=f2e226]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=f2e227]:
                - paragraph [ref=f2e229]: Recettes nettes
                - paragraph [ref=f2e234]: 1 329 500 F CFA
                - paragraph [ref=f2e235]: Ventes en ligne moins 188 500 F CFA de remboursements.
              - generic [ref=f2e236]:
                - paragraph [ref=f2e238]: Billets vendus
                - paragraph [ref=f2e242]: "159"
                - paragraph [ref=f2e243]: 73 entrées validées aux portes.
              - generic [ref=f2e244]:
                - paragraph [ref=f2e246]: Disponible au retrait
                - paragraph [ref=f2e251]: 0 F CFA
                - paragraph [ref=f2e252]: "Déjà versé : 0 F CFA."
            - paragraph [ref=f2e253]:
              - text: Les ventes en espèces au guichet (138 000 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=f2e254] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=f2e256]:
            - generic [ref=f2e257]:
              - generic [ref=f2e258]:
                - heading "Mes événements" [level=2] [ref=f2e259]
                - generic [ref=f2e262]: 14 au total
              - link "Tous mes événements" [ref=f2e264] [cursor=pointer]:
                - /url: /partner/events
            - region "Ventes, entrées et rapports par événement" [ref=f2e267]:
              - table [ref=f2e268]:
                - caption [ref=f2e269]: Ventes, entrées et rapports par événement
                - rowgroup [ref=f2e270]:
                  - row [ref=f2e271]:
                    - columnheader "Événement" [ref=f2e272]
                    - columnheader "Date et lieu" [ref=f2e273]
                    - columnheader "Vendus / jauge" [ref=f2e274]
                    - columnheader "Entrées" [ref=f2e275]
                    - columnheader "Ventes en ligne (brut)" [ref=f2e276]
                    - columnheader "Recettes nettes" [ref=f2e277]
                    - columnheader "Rapports" [ref=f2e278]
                - rowgroup [ref=f2e279]:
                  - row [ref=f2e280]:
                    - cell "Concert acoustique au jardin Brouillon" [ref=f2e281]:
                      - generic [ref=f2e282]:
                        - generic [ref=f2e283]: Concert acoustique au jardin
                        - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f2e284]: Brouillon
                    - cell "lun. 25 janv. 2027 à 19:00 Dakar" [ref=f2e287]:
                      - generic [ref=f2e288]:
                        - time [ref=f2e289]: lun. 25 janv. 2027 à 19:00
                        - generic [ref=f2e290]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e291]:
                      - generic [ref=f2e292]:
                        - generic [ref=f2e293]: 0 / 100
                        - generic [ref=f2e294]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e295]:
                      - generic [ref=f2e296]:
                        - generic [ref=f2e297]: "0"
                        - generic [ref=f2e298]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e299]':
                      - generic [ref=f2e300]:
                        - generic [ref=f2e301]: 0 F CFA
                        - generic [ref=f2e302]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e303]
                    - cell [ref=f2e304]:
                      - generic [ref=f2e305]:
                        - button "Clôture" [ref=f2e306] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert acoustique au jardin" [ref=f2e312] [cursor=pointer]
                        - button "Exporter les ventes de Concert acoustique au jardin en CSV" [ref=f2e317] [cursor=pointer]
                  - row [ref=f2e322]:
                    - cell "Matinée gospel et chorales En attente de validation" [ref=f2e323]:
                      - generic [ref=f2e324]:
                        - generic [ref=f2e325]: Matinée gospel et chorales
                        - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e326]: En attente de validation
                    - cell "sam. 9 janv. 2027 à 10:00 Dakar" [ref=f2e329]:
                      - generic [ref=f2e330]:
                        - time [ref=f2e331]: sam. 9 janv. 2027 à 10:00
                        - generic [ref=f2e332]: Dakar
                    - cell "0 / 300 0 % rempli" [ref=f2e333]:
                      - generic [ref=f2e334]:
                        - generic [ref=f2e335]: 0 / 300
                        - generic [ref=f2e336]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e337]:
                      - generic [ref=f2e338]:
                        - generic [ref=f2e339]: "0"
                        - generic [ref=f2e340]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e341]':
                      - generic [ref=f2e342]:
                        - generic [ref=f2e343]: 0 F CFA
                        - generic [ref=f2e344]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e345]
                    - cell [ref=f2e346]:
                      - generic [ref=f2e347]:
                        - button "Clôture" [ref=f2e348] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Matinée gospel et chorales" [ref=f2e354] [cursor=pointer]
                        - button "Exporter les ventes de Matinée gospel et chorales en CSV" [ref=f2e359] [cursor=pointer]
                  - row [ref=f2e364]:
                    - cell "Soirée Kora & Lumières Publié" [ref=f2e365]:
                      - generic [ref=f2e366]:
                        - generic [ref=f2e367]: Soirée Kora & Lumières
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e368]': Publié
                    - cell "sam. 2 janv. 2027 à 20:30 Dakar" [ref=f2e371]:
                      - generic [ref=f2e372]:
                        - time [ref=f2e373]: sam. 2 janv. 2027 à 20:30
                        - generic [ref=f2e374]: Dakar
                    - cell "5 / 150 3 % rempli" [ref=f2e375]:
                      - generic [ref=f2e376]:
                        - generic [ref=f2e377]: 5 / 150
                        - generic [ref=f2e378]: 3 % rempli
                    - cell "0 0 % des vendus" [ref=f2e379]:
                      - generic [ref=f2e380]:
                        - generic [ref=f2e381]: "0"
                        - generic [ref=f2e382]: 0 % des vendus
                    - 'cell "42 000 F CFA Remboursements : 0 F CFA" [ref=f2e383]':
                      - generic [ref=f2e384]:
                        - generic [ref=f2e385]: 42 000 F CFA
                        - generic [ref=f2e386]: "Remboursements : 0 F CFA"
                    - cell "42 000 F CFA" [ref=f2e387]
                    - cell [ref=f2e388]:
                      - generic [ref=f2e389]:
                        - button "Clôture" [ref=f2e390] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée Kora & Lumières" [ref=f2e396] [cursor=pointer]
                        - button "Exporter les ventes de Soirée Kora & Lumières en CSV" [ref=f2e401] [cursor=pointer]
                  - row [ref=f2e406]:
                    - cell "Festival Jazz sur le Fleuve Publié" [ref=f2e407]:
                      - generic [ref=f2e408]:
                        - generic [ref=f2e409]: Festival Jazz sur le Fleuve
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e410]': Publié
                    - cell "lun. 28 déc. 2026 à 18:00 Saint-Louis" [ref=f2e413]:
                      - generic [ref=f2e414]:
                        - time [ref=f2e415]: lun. 28 déc. 2026 à 18:00
                        - generic [ref=f2e416]: Saint-Louis
                    - cell "32 / 400 8 % rempli" [ref=f2e417]:
                      - generic [ref=f2e418]:
                        - generic [ref=f2e419]: 32 / 400
                        - generic [ref=f2e420]: 8 % rempli
                    - cell "0 0 % des vendus" [ref=f2e421]:
                      - generic [ref=f2e422]:
                        - generic [ref=f2e423]: "0"
                        - generic [ref=f2e424]: 0 % des vendus
                    - 'cell "276 000 F CFA Remboursements : 0 F CFA" [ref=f2e425]':
                      - generic [ref=f2e426]:
                        - generic [ref=f2e427]: 276 000 F CFA
                        - generic [ref=f2e428]: "Remboursements : 0 F CFA"
                    - cell "276 000 F CFA" [ref=f2e429]
                    - cell [ref=f2e430]:
                      - generic [ref=f2e431]:
                        - button "Clôture" [ref=f2e432] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Festival Jazz sur le Fleuve" [ref=f2e438] [cursor=pointer]
                        - button "Exporter les ventes de Festival Jazz sur le Fleuve en CSV" [ref=f2e443] [cursor=pointer]
                  - row [ref=f2e448]:
                    - cell "Carte B arrêt de vente 85c226e2 Publié" [ref=f2e449]:
                      - generic [ref=f2e450]:
                        - generic [ref=f2e451]: Carte B arrêt de vente 85c226e2
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e452]': Publié
                    - cell "mar. 22 déc. 2026 à 20:00 Dakar" [ref=f2e455]:
                      - generic [ref=f2e456]:
                        - time [ref=f2e457]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f2e458]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e459]:
                      - generic [ref=f2e460]:
                        - generic [ref=f2e461]: 0 / 100
                        - generic [ref=f2e462]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e463]:
                      - generic [ref=f2e464]:
                        - generic [ref=f2e465]: "0"
                        - generic [ref=f2e466]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e467]':
                      - generic [ref=f2e468]:
                        - generic [ref=f2e469]: 0 F CFA
                        - generic [ref=f2e470]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e471]
                    - cell [ref=f2e472]:
                      - generic [ref=f2e473]:
                        - button "Clôture" [ref=f2e474] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B arrêt de vente 85c226e2" [ref=f2e480] [cursor=pointer]
                        - button "Exporter les ventes de Carte B arrêt de vente 85c226e2 en CSV" [ref=f2e485] [cursor=pointer]
                  - row [ref=f2e490]:
                    - cell "Carte B suspension f3422fa3 Suspendu" [ref=f2e491]:
                      - generic [ref=f2e492]:
                        - generic [ref=f2e493]: Carte B suspension f3422fa3
                        - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f2e494]': Suspendu
                    - cell "mar. 22 déc. 2026 à 20:00 Dakar" [ref=f2e497]:
                      - generic [ref=f2e498]:
                        - time [ref=f2e499]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f2e500]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e501]:
                      - generic [ref=f2e502]:
                        - generic [ref=f2e503]: 0 / 100
                        - generic [ref=f2e504]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e505]:
                      - generic [ref=f2e506]:
                        - generic [ref=f2e507]: "0"
                        - generic [ref=f2e508]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e509]':
                      - generic [ref=f2e510]:
                        - generic [ref=f2e511]: 0 F CFA
                        - generic [ref=f2e512]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e513]
                    - cell [ref=f2e514]:
                      - generic [ref=f2e515]:
                        - button "Clôture" [ref=f2e516] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B suspension f3422fa3" [ref=f2e522] [cursor=pointer]
                        - button "Exporter les ventes de Carte B suspension f3422fa3 en CSV" [ref=f2e527] [cursor=pointer]
                  - row [ref=f2e532]:
                    - cell "Grande soirée du Monument de la Renaissance Validé" [ref=f2e533]:
                      - generic [ref=f2e534]:
                        - generic [ref=f2e535]: Grande soirée du Monument de la Renaissance
                        - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e536]': Validé
                    - cell "sam. 19 déc. 2026 à 20:00 Dakar" [ref=f2e539]:
                      - generic [ref=f2e540]:
                        - time [ref=f2e541]: sam. 19 déc. 2026 à 20:00
                        - generic [ref=f2e542]: Dakar
                    - cell "1 / 170 1 % rempli" [ref=f2e543]:
                      - generic [ref=f2e544]:
                        - generic [ref=f2e545]: 1 / 170
                        - generic [ref=f2e546]: 1 % rempli
                    - cell "0 0 % des vendus" [ref=f2e547]:
                      - generic [ref=f2e548]:
                        - generic [ref=f2e549]: "0"
                        - generic [ref=f2e550]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e551]':
                      - generic [ref=f2e552]:
                        - generic [ref=f2e553]: 0 F CFA
                        - generic [ref=f2e554]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e555]
                    - cell [ref=f2e556]:
                      - generic [ref=f2e557]:
                        - button "Clôture" [ref=f2e558] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Grande soirée du Monument de la Renaissance" [ref=f2e564] [cursor=pointer]
                        - button "Exporter les ventes de Grande soirée du Monument de la Renaissance en CSV" [ref=f2e569] [cursor=pointer]
                  - row [ref=f2e574]:
                    - cell "Concert des Lumières de Gorée Publié" [ref=f2e575]:
                      - generic [ref=f2e576]:
                        - generic [ref=f2e577]: Concert des Lumières de Gorée
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e578]': Publié
                    - cell "jeu. 17 déc. 2026 à 10:45 Gorée" [ref=f2e581]:
                      - generic [ref=f2e582]:
                        - time [ref=f2e583]: jeu. 17 déc. 2026 à 10:45
                        - generic [ref=f2e584]: Gorée
                    - cell "11 / 250 4 % rempli" [ref=f2e585]:
                      - generic [ref=f2e586]:
                        - generic [ref=f2e587]: 11 / 250
                        - generic [ref=f2e588]: 4 % rempli
                    - cell "0 0 % des vendus" [ref=f2e589]:
                      - generic [ref=f2e590]:
                        - generic [ref=f2e591]: "0"
                        - generic [ref=f2e592]: 0 % des vendus
                    - 'cell "84 000 F CFA Remboursements : 0 F CFA" [ref=f2e593]':
                      - generic [ref=f2e594]:
                        - generic [ref=f2e595]: 84 000 F CFA
                        - generic [ref=f2e596]: "Remboursements : 0 F CFA"
                    - cell "84 000 F CFA" [ref=f2e597]
                    - cell [ref=f2e598]:
                      - generic [ref=f2e599]:
                        - button "Clôture" [ref=f2e600] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert des Lumières de Gorée" [ref=f2e606] [cursor=pointer]
                        - button "Exporter les ventes de Concert des Lumières de Gorée en CSV" [ref=f2e611] [cursor=pointer]
                  - row [ref=f2e616]:
                    - cell "Soirée en cours ea6ef567 Publié" [ref=f2e617]:
                      - generic [ref=f2e618]:
                        - generic [ref=f2e619]: Soirée en cours ea6ef567
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e620]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f2e623]:
                      - generic [ref=f2e624]:
                        - time [ref=f2e625]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e626]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e627]:
                      - generic [ref=f2e628]:
                        - generic [ref=f2e629]: 0 / 100
                        - generic [ref=f2e630]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e631]:
                      - generic [ref=f2e632]:
                        - generic [ref=f2e633]: "0"
                        - generic [ref=f2e634]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e635]':
                      - generic [ref=f2e636]:
                        - generic [ref=f2e637]: 0 F CFA
                        - generic [ref=f2e638]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e639]
                    - cell [ref=f2e640]:
                      - generic [ref=f2e641]:
                        - button "Clôture" [ref=f2e642] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours ea6ef567" [ref=f2e648] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours ea6ef567 en CSV" [ref=f2e653] [cursor=pointer]
                  - row [ref=f2e658]:
                    - cell "Croisière musicale vers Gorée Annulé" [ref=f2e659]:
                      - generic [ref=f2e660]:
                        - generic [ref=f2e661]: Croisière musicale vers Gorée
                        - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e662]': Annulé
                    - cell "mer. 16 déc. 2026 à 18:45 Dakar" [ref=f2e665]:
                      - generic [ref=f2e666]:
                        - time [ref=f2e667]: mer. 16 déc. 2026 à 18:45
                        - generic [ref=f2e668]: Dakar
                    - cell "2 / 120 2 % rempli" [ref=f2e669]:
                      - generic [ref=f2e670]:
                        - generic [ref=f2e671]: 2 / 120
                        - generic [ref=f2e672]: 2 % rempli
                    - cell "2 100 % des vendus" [ref=f2e673]:
                      - generic [ref=f2e674]:
                        - generic [ref=f2e675]: "2"
                        - generic [ref=f2e676]: 100 % des vendus
                    - 'cell "150 000 F CFA Remboursements : − 150 000 F CFA" [ref=f2e677]':
                      - generic [ref=f2e678]:
                        - generic [ref=f2e679]: 150 000 F CFA
                        - generic [ref=f2e680]: "Remboursements : − 150 000 F CFA"
                    - cell "0 F CFA" [ref=f2e681]
                    - cell [ref=f2e682]:
                      - generic [ref=f2e683]:
                        - button "Clôture" [ref=f2e684] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Croisière musicale vers Gorée" [ref=f2e690] [cursor=pointer]
                        - button "Exporter les ventes de Croisière musicale vers Gorée en CSV" [ref=f2e695] [cursor=pointer]
                  - row [ref=f2e700]:
                    - cell "Soirée en cours b8751ee6 Publié" [ref=f2e701]:
                      - generic [ref=f2e702]:
                        - generic [ref=f2e703]: Soirée en cours b8751ee6
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e704]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f2e707]:
                      - generic [ref=f2e708]:
                        - time [ref=f2e709]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e710]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e711]:
                      - generic [ref=f2e712]:
                        - generic [ref=f2e713]: 0 / 100
                        - generic [ref=f2e714]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e715]:
                      - generic [ref=f2e716]:
                        - generic [ref=f2e717]: "0"
                        - generic [ref=f2e718]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e719]':
                      - generic [ref=f2e720]:
                        - generic [ref=f2e721]: 0 F CFA
                        - generic [ref=f2e722]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e723]
                    - cell [ref=f2e724]:
                      - generic [ref=f2e725]:
                        - button "Clôture" [ref=f2e726] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours b8751ee6" [ref=f2e732] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours b8751ee6 en CSV" [ref=f2e737] [cursor=pointer]
                  - row [ref=f2e742]:
                    - cell "Nuit du Sabar — édition d’automne Publié" [ref=f2e743]:
                      - generic [ref=f2e744]:
                        - generic [ref=f2e745]: Nuit du Sabar — édition d’automne
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e746]': Publié
                    - cell "mer. 16 déc. 2026 à 15:30 Dakar" [ref=f2e749]:
                      - generic [ref=f2e750]:
                        - time [ref=f2e751]: mer. 16 déc. 2026 à 15:30
                        - generic [ref=f2e752]: Dakar
                    - cell "83 / 300 28 % rempli" [ref=f2e753]:
                      - generic [ref=f2e754]:
                        - generic [ref=f2e755]: 83 / 300
                        - generic [ref=f2e756]: 28 % rempli
                    - cell "63 76 % des vendus" [ref=f2e757]:
                      - generic [ref=f2e758]:
                        - generic [ref=f2e759]: "63"
                        - generic [ref=f2e760]: 76 % des vendus
                    - 'cell "351 000 F CFA Remboursements : 0 F CFA" [ref=f2e761]':
                      - generic [ref=f2e762]:
                        - generic [ref=f2e763]: 351 000 F CFA
                        - generic [ref=f2e764]: "Remboursements : 0 F CFA"
                    - cell "351 000 F CFA" [ref=f2e765]
                    - cell [ref=f2e766]:
                      - generic [ref=f2e767]:
                        - button "Clôture" [ref=f2e768] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Nuit du Sabar — édition d’automne" [ref=f2e774] [cursor=pointer]
                        - button "Exporter les ventes de Nuit du Sabar — édition d’automne en CSV" [ref=f2e779] [cursor=pointer]
                  - row [ref=f2e784]:
                    - cell "Soirée en cours 7093cd43 Publié" [ref=f2e785]:
                      - generic [ref=f2e786]:
                        - generic [ref=f2e787]: Soirée en cours 7093cd43
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e788]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f2e791]:
                      - generic [ref=f2e792]:
                        - time [ref=f2e793]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e794]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f2e795]:
                      - generic [ref=f2e796]:
                        - generic [ref=f2e797]: 0 / 100
                        - generic [ref=f2e798]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f2e799]:
                      - generic [ref=f2e800]:
                        - generic [ref=f2e801]: "0"
                        - generic [ref=f2e802]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f2e803]':
                      - generic [ref=f2e804]:
                        - generic [ref=f2e805]: 0 F CFA
                        - generic [ref=f2e806]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f2e807]
                    - cell [ref=f2e808]:
                      - generic [ref=f2e809]:
                        - button "Clôture" [ref=f2e810] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 7093cd43" [ref=f2e816] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 7093cd43 en CSV" [ref=f2e821] [cursor=pointer]
                  - row [ref=f2e826]:
                    - cell "Brunch électro des Almadies Terminé" [ref=f2e827]:
                      - generic [ref=f2e828]:
                        - generic [ref=f2e829]: Brunch électro des Almadies
                        - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e830]': Terminé
                    - cell "sam. 12 déc. 2026 à 12:00 Dakar" [ref=f2e833]:
                      - generic [ref=f2e834]:
                        - time [ref=f2e835]: sam. 12 déc. 2026 à 12:00
                        - generic [ref=f2e836]: Dakar
                    - cell "25 / 80 31 % rempli" [ref=f2e837]:
                      - generic [ref=f2e838]:
                        - generic [ref=f2e839]: 25 / 80
                        - generic [ref=f2e840]: 31 % rempli
                    - cell "8 32 % des vendus" [ref=f2e841]:
                      - generic [ref=f2e842]:
                        - generic [ref=f2e843]: "8"
                        - generic [ref=f2e844]: 32 % des vendus
                    - 'cell "375 000 F CFA Remboursements : 0 F CFA" [ref=f2e845]':
                      - generic [ref=f2e846]:
                        - generic [ref=f2e847]: 375 000 F CFA
                        - generic [ref=f2e848]: "Remboursements : 0 F CFA"
                    - cell "375 000 F CFA" [ref=f2e849]
                    - cell [ref=f2e850]:
                      - generic [ref=f2e851]:
                        - button "Clôture" [ref=f2e852] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Brunch électro des Almadies" [ref=f2e858] [cursor=pointer]
                        - button "Exporter les ventes de Brunch électro des Almadies en CSV" [ref=f2e863] [cursor=pointer]
          - region [ref=f2e869]:
            - heading "Activité récente" [level=2] [ref=f2e870]
            - list [ref=f2e873]:
              - listitem [ref=f2e874]:
                - generic [ref=f2e880]:
                  - paragraph [ref=f2e881]: Commande CMD-261216-51672D
                  - paragraph [ref=f2e882]: Retrait · 10 500 F CFA
                - time [ref=f2e883]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f2e884]:
                - generic [ref=f2e890]:
                  - paragraph [ref=f2e891]: Commande CMD-261216-33EB08
                  - paragraph [ref=f2e892]: Retrait · 4 500 F CFA
                - time [ref=f2e893]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f2e894]:
                - generic [ref=f2e900]:
                  - paragraph [ref=f2e901]: Commande CMD-261216-12DAC1
                  - paragraph [ref=f2e902]: Retrait · 3 500 F CFA
                - time [ref=f2e903]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f2e904]:
                - generic [ref=f2e910]:
                  - paragraph [ref=f2e911]: Commande CMD-261216-8C213A
                  - paragraph [ref=f2e912]: Retrait · 3 000 F CFA
                - time [ref=f2e913]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f2e914]:
                - generic [ref=f2e920]:
                  - paragraph [ref=f2e921]: Commande CMD-261216-A10BE1
                  - paragraph [ref=f2e922]: Retrait · 4 725 F CFA
                - time [ref=f2e923]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f2e924]:
                - generic [ref=f2e929]:
                  - paragraph [ref=f2e930]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f2e931]: Billet TCK-20261216-169098DB25 · 9 000 F CFA
                - time [ref=f2e932]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e933]:
                - generic [ref=f2e938]:
                  - paragraph [ref=f2e939]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f2e940]: Billet TCK-20261216-136F6EF6FF · 9 000 F CFA
                - time [ref=f2e941]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e942]:
                - generic [ref=f2e951]:
                  - paragraph [ref=f2e952]: Entrée validée
                  - paragraph [ref=f2e953]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f2e954]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e955]:
                - generic [ref=f2e964]:
                  - paragraph [ref=f2e965]: Entrée validée
                  - paragraph [ref=f2e966]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f2e967]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e968]:
                - generic [ref=f2e973]:
                  - paragraph [ref=f2e974]: "Billet vendu : Grande soirée du Monument de la Renaissance"
                  - paragraph [ref=f2e975]: Billet TCK-20261216-82A7F1D19C · 0 F CFA
                - time [ref=f2e976]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e977]:
                - generic [ref=f2e982]:
                  - paragraph [ref=f2e983]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e984]: Billet TCK-20261216-87EF6F4673 · 5 000 F CFA
                - time [ref=f2e985]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e986]:
                - generic [ref=f2e991]:
                  - paragraph [ref=f2e992]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e993]: Billet TCK-20261216-0E7514A0EB · 5 000 F CFA
                - time [ref=f2e994]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e995]:
                - generic [ref=f2e1000]:
                  - paragraph [ref=f2e1001]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1002]: Billet TCK-20261216-78B8EFAF6F · 10 000 F CFA
                - time [ref=f2e1003]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e1004]:
                - generic [ref=f2e1009]:
                  - paragraph [ref=f2e1010]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1011]: Billet TCK-20261216-963505F650 · 5 000 F CFA
                - time [ref=f2e1012]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f2e1013]:
                - generic [ref=f2e1018]:
                  - paragraph [ref=f2e1019]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f2e1020]: Billet TCK-20261216-1E72706C89 · 5 000 F CFA
                - time [ref=f2e1021]: mer. 16 déc. 2026 à 14:44
  - alert [ref=f2e1022]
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