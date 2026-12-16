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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 37 non lues" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "37"
            - button "Mariama Ndiaye" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: MN
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - generic [ref=f5e139]:
            - generic [ref=f5e140]:
              - generic [ref=f5e141]: Espace partenaire
              - heading "Baobab Scène" [level=1] [ref=f5e143]
              - paragraph [ref=f5e144]: Ventes, entrées et solde de vos événements.
            - generic [ref=f5e145]:
              - button "Actualiser" [ref=f5e146] [cursor=pointer]
              - link "Export comptable" [ref=f5e154] [cursor=pointer]:
                - /url: /api/partner/reports/accounting?format=csv
              - link "Scanner des billets" [ref=f5e158] [cursor=pointer]:
                - /url: /partner/scan
          - status [ref=f5e167]:
            - generic [ref=f5e173]:
              - paragraph [ref=f5e174]: Période d’essai gratuite en cours
              - generic [ref=f5e175]:
                - text: 150 jours offerts, jusqu’au
                - time [ref=f5e176]: dim. 14 févr. 2027
                - text: .
          - region [ref=f5e177]:
            - generic [ref=f5e178]:
              - heading "Toutes mes activités" [level=2] [ref=f5e179]
              - link "Ajouter une activité" [ref=f5e180] [cursor=pointer]:
                - /url: /partner/profile#activites
            - list [ref=f5e184]:
              - listitem [ref=f5e185]:
                - link "Événements Ventes du mois 1 266 000 F CFA 100 ventes" [ref=f5e186] [cursor=pointer]:
                  - /url: /partner/events
                  - generic [ref=f5e187]: Événements
                  - generic [ref=f5e194]:
                    - generic [ref=f5e195]: Ventes du mois
                    - generic [ref=f5e196]: 1 266 000 F CFA
                    - generic [ref=f5e197]: 100 ventes
            - generic [ref=f5e198]:
              - link "Solde disponible, commun à toutes vos activités 0 F CFA" [ref=f5e199] [cursor=pointer]:
                - /url: /partner/finance
                - generic [ref=f5e203]:
                  - generic [ref=f5e204]: Solde disponible, commun à toutes vos activités
                  - generic [ref=f5e205]: 0 F CFA
              - link "Prochaine échéance Essai gratuit jusqu’au dim. 14 févr. 2027" [ref=f5e206] [cursor=pointer]:
                - /url: /partner/subscription
                - generic [ref=f5e211]:
                  - generic [ref=f5e212]: Prochaine échéance
                  - generic [ref=f5e213]:
                    - text: Essai gratuit jusqu’au
                    - time [ref=f5e214]: dim. 14 févr. 2027
          - region [ref=f5e215]:
            - heading "Indicateurs" [level=2] [ref=f5e216]
            - generic [ref=f5e217]:
              - generic [ref=f5e218]:
                - paragraph [ref=f5e220]: Ventes en ligne (brut)
                - paragraph [ref=f5e225]: 1 518 000 F CFA
                - paragraph [ref=f5e226]: Prix des billets vendus en ligne, tous événements, avant remboursements.
              - generic [ref=f5e227]:
                - paragraph [ref=f5e229]: Recettes nettes
                - paragraph [ref=f5e234]: 1 329 500 F CFA
                - paragraph [ref=f5e235]: Ventes en ligne moins 188 500 F CFA de remboursements.
              - generic [ref=f5e236]:
                - paragraph [ref=f5e238]: Billets vendus
                - paragraph [ref=f5e242]: "159"
                - paragraph [ref=f5e243]: 73 entrées validées aux portes.
              - generic [ref=f5e244]:
                - paragraph [ref=f5e246]: Disponible au retrait
                - paragraph [ref=f5e251]: 0 F CFA
                - paragraph [ref=f5e252]: "Déjà versé : 0 F CFA."
            - paragraph [ref=f5e253]:
              - text: Les ventes en espèces au guichet (138 000 F CFA) et les invitations n’alimentent pas le solde.
              - link "Voir mes finances" [ref=f5e254] [cursor=pointer]:
                - /url: /partner/finance
          - region [ref=f5e256]:
            - generic [ref=f5e257]:
              - generic [ref=f5e258]:
                - heading "Mes événements" [level=2] [ref=f5e259]
                - generic [ref=f5e262]: 14 au total
              - link "Tous mes événements" [ref=f5e264] [cursor=pointer]:
                - /url: /partner/events
            - region "Ventes, entrées et rapports par événement" [ref=f5e267]:
              - table [ref=f5e268]:
                - caption [ref=f5e269]: Ventes, entrées et rapports par événement
                - rowgroup [ref=f5e270]:
                  - row [ref=f5e271]:
                    - columnheader "Événement" [ref=f5e272]
                    - columnheader "Date et lieu" [ref=f5e273]
                    - columnheader "Vendus / jauge" [ref=f5e274]
                    - columnheader "Entrées" [ref=f5e275]
                    - columnheader "Ventes en ligne (brut)" [ref=f5e276]
                    - columnheader "Recettes nettes" [ref=f5e277]
                    - columnheader "Rapports" [ref=f5e278]
                - rowgroup [ref=f5e279]:
                  - row [ref=f5e280]:
                    - cell "Concert acoustique au jardin Brouillon" [ref=f5e281]:
                      - generic [ref=f5e282]:
                        - generic [ref=f5e283]: Concert acoustique au jardin
                        - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f5e284]: Brouillon
                    - cell "lun. 25 janv. 2027 à 19:00 Dakar" [ref=f5e287]:
                      - generic [ref=f5e288]:
                        - time [ref=f5e289]: lun. 25 janv. 2027 à 19:00
                        - generic [ref=f5e290]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e291]:
                      - generic [ref=f5e292]:
                        - generic [ref=f5e293]: 0 / 100
                        - generic [ref=f5e294]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e295]:
                      - generic [ref=f5e296]:
                        - generic [ref=f5e297]: "0"
                        - generic [ref=f5e298]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e299]':
                      - generic [ref=f5e300]:
                        - generic [ref=f5e301]: 0 F CFA
                        - generic [ref=f5e302]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e303]
                    - cell [ref=f5e304]:
                      - generic [ref=f5e305]:
                        - button "Clôture" [ref=f5e306] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert acoustique au jardin" [ref=f5e312] [cursor=pointer]
                        - button "Exporter les ventes de Concert acoustique au jardin en CSV" [ref=f5e317] [cursor=pointer]
                  - row [ref=f5e322]:
                    - cell "Matinée gospel et chorales En attente de validation" [ref=f5e323]:
                      - generic [ref=f5e324]:
                        - generic [ref=f5e325]: Matinée gospel et chorales
                        - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e326]: En attente de validation
                    - cell "sam. 9 janv. 2027 à 10:00 Dakar" [ref=f5e329]:
                      - generic [ref=f5e330]:
                        - time [ref=f5e331]: sam. 9 janv. 2027 à 10:00
                        - generic [ref=f5e332]: Dakar
                    - cell "0 / 300 0 % rempli" [ref=f5e333]:
                      - generic [ref=f5e334]:
                        - generic [ref=f5e335]: 0 / 300
                        - generic [ref=f5e336]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e337]:
                      - generic [ref=f5e338]:
                        - generic [ref=f5e339]: "0"
                        - generic [ref=f5e340]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e341]':
                      - generic [ref=f5e342]:
                        - generic [ref=f5e343]: 0 F CFA
                        - generic [ref=f5e344]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e345]
                    - cell [ref=f5e346]:
                      - generic [ref=f5e347]:
                        - button "Clôture" [ref=f5e348] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Matinée gospel et chorales" [ref=f5e354] [cursor=pointer]
                        - button "Exporter les ventes de Matinée gospel et chorales en CSV" [ref=f5e359] [cursor=pointer]
                  - row [ref=f5e364]:
                    - cell "Soirée Kora & Lumières Publié" [ref=f5e365]:
                      - generic [ref=f5e366]:
                        - generic [ref=f5e367]: Soirée Kora & Lumières
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e368]': Publié
                    - cell "sam. 2 janv. 2027 à 20:30 Dakar" [ref=f5e371]:
                      - generic [ref=f5e372]:
                        - time [ref=f5e373]: sam. 2 janv. 2027 à 20:30
                        - generic [ref=f5e374]: Dakar
                    - cell "5 / 150 3 % rempli" [ref=f5e375]:
                      - generic [ref=f5e376]:
                        - generic [ref=f5e377]: 5 / 150
                        - generic [ref=f5e378]: 3 % rempli
                    - cell "0 0 % des vendus" [ref=f5e379]:
                      - generic [ref=f5e380]:
                        - generic [ref=f5e381]: "0"
                        - generic [ref=f5e382]: 0 % des vendus
                    - 'cell "42 000 F CFA Remboursements : 0 F CFA" [ref=f5e383]':
                      - generic [ref=f5e384]:
                        - generic [ref=f5e385]: 42 000 F CFA
                        - generic [ref=f5e386]: "Remboursements : 0 F CFA"
                    - cell "42 000 F CFA" [ref=f5e387]
                    - cell [ref=f5e388]:
                      - generic [ref=f5e389]:
                        - button "Clôture" [ref=f5e390] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée Kora & Lumières" [ref=f5e396] [cursor=pointer]
                        - button "Exporter les ventes de Soirée Kora & Lumières en CSV" [ref=f5e401] [cursor=pointer]
                  - row [ref=f5e406]:
                    - cell "Festival Jazz sur le Fleuve Publié" [ref=f5e407]:
                      - generic [ref=f5e408]:
                        - generic [ref=f5e409]: Festival Jazz sur le Fleuve
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e410]': Publié
                    - cell "lun. 28 déc. 2026 à 18:00 Saint-Louis" [ref=f5e413]:
                      - generic [ref=f5e414]:
                        - time [ref=f5e415]: lun. 28 déc. 2026 à 18:00
                        - generic [ref=f5e416]: Saint-Louis
                    - cell "32 / 400 8 % rempli" [ref=f5e417]:
                      - generic [ref=f5e418]:
                        - generic [ref=f5e419]: 32 / 400
                        - generic [ref=f5e420]: 8 % rempli
                    - cell "0 0 % des vendus" [ref=f5e421]:
                      - generic [ref=f5e422]:
                        - generic [ref=f5e423]: "0"
                        - generic [ref=f5e424]: 0 % des vendus
                    - 'cell "276 000 F CFA Remboursements : 0 F CFA" [ref=f5e425]':
                      - generic [ref=f5e426]:
                        - generic [ref=f5e427]: 276 000 F CFA
                        - generic [ref=f5e428]: "Remboursements : 0 F CFA"
                    - cell "276 000 F CFA" [ref=f5e429]
                    - cell [ref=f5e430]:
                      - generic [ref=f5e431]:
                        - button "Clôture" [ref=f5e432] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Festival Jazz sur le Fleuve" [ref=f5e438] [cursor=pointer]
                        - button "Exporter les ventes de Festival Jazz sur le Fleuve en CSV" [ref=f5e443] [cursor=pointer]
                  - row [ref=f5e448]:
                    - cell "Carte B arrêt de vente 85c226e2 Publié" [ref=f5e449]:
                      - generic [ref=f5e450]:
                        - generic [ref=f5e451]: Carte B arrêt de vente 85c226e2
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e452]': Publié
                    - cell "mar. 22 déc. 2026 à 20:00 Dakar" [ref=f5e455]:
                      - generic [ref=f5e456]:
                        - time [ref=f5e457]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f5e458]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e459]:
                      - generic [ref=f5e460]:
                        - generic [ref=f5e461]: 0 / 100
                        - generic [ref=f5e462]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e463]:
                      - generic [ref=f5e464]:
                        - generic [ref=f5e465]: "0"
                        - generic [ref=f5e466]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e467]':
                      - generic [ref=f5e468]:
                        - generic [ref=f5e469]: 0 F CFA
                        - generic [ref=f5e470]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e471]
                    - cell [ref=f5e472]:
                      - generic [ref=f5e473]:
                        - button "Clôture" [ref=f5e474] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B arrêt de vente 85c226e2" [ref=f5e480] [cursor=pointer]
                        - button "Exporter les ventes de Carte B arrêt de vente 85c226e2 en CSV" [ref=f5e485] [cursor=pointer]
                  - row [ref=f5e490]:
                    - cell "Carte B suspension f3422fa3 Suspendu" [ref=f5e491]:
                      - generic [ref=f5e492]:
                        - generic [ref=f5e493]: Carte B suspension f3422fa3
                        - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e494]': Suspendu
                    - cell "mar. 22 déc. 2026 à 20:00 Dakar" [ref=f5e497]:
                      - generic [ref=f5e498]:
                        - time [ref=f5e499]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f5e500]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e501]:
                      - generic [ref=f5e502]:
                        - generic [ref=f5e503]: 0 / 100
                        - generic [ref=f5e504]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e505]:
                      - generic [ref=f5e506]:
                        - generic [ref=f5e507]: "0"
                        - generic [ref=f5e508]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e509]':
                      - generic [ref=f5e510]:
                        - generic [ref=f5e511]: 0 F CFA
                        - generic [ref=f5e512]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e513]
                    - cell [ref=f5e514]:
                      - generic [ref=f5e515]:
                        - button "Clôture" [ref=f5e516] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Carte B suspension f3422fa3" [ref=f5e522] [cursor=pointer]
                        - button "Exporter les ventes de Carte B suspension f3422fa3 en CSV" [ref=f5e527] [cursor=pointer]
                  - row [ref=f5e532]:
                    - cell "Grande soirée du Monument de la Renaissance Validé" [ref=f5e533]:
                      - generic [ref=f5e534]:
                        - generic [ref=f5e535]: Grande soirée du Monument de la Renaissance
                        - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e536]': Validé
                    - cell "sam. 19 déc. 2026 à 20:00 Dakar" [ref=f5e539]:
                      - generic [ref=f5e540]:
                        - time [ref=f5e541]: sam. 19 déc. 2026 à 20:00
                        - generic [ref=f5e542]: Dakar
                    - cell "1 / 170 1 % rempli" [ref=f5e543]:
                      - generic [ref=f5e544]:
                        - generic [ref=f5e545]: 1 / 170
                        - generic [ref=f5e546]: 1 % rempli
                    - cell "0 0 % des vendus" [ref=f5e547]:
                      - generic [ref=f5e548]:
                        - generic [ref=f5e549]: "0"
                        - generic [ref=f5e550]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e551]':
                      - generic [ref=f5e552]:
                        - generic [ref=f5e553]: 0 F CFA
                        - generic [ref=f5e554]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e555]
                    - cell [ref=f5e556]:
                      - generic [ref=f5e557]:
                        - button "Clôture" [ref=f5e558] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Grande soirée du Monument de la Renaissance" [ref=f5e564] [cursor=pointer]
                        - button "Exporter les ventes de Grande soirée du Monument de la Renaissance en CSV" [ref=f5e569] [cursor=pointer]
                  - row [ref=f5e574]:
                    - cell "Concert des Lumières de Gorée Publié" [ref=f5e575]:
                      - generic [ref=f5e576]:
                        - generic [ref=f5e577]: Concert des Lumières de Gorée
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e578]': Publié
                    - cell "jeu. 17 déc. 2026 à 10:45 Gorée" [ref=f5e581]:
                      - generic [ref=f5e582]:
                        - time [ref=f5e583]: jeu. 17 déc. 2026 à 10:45
                        - generic [ref=f5e584]: Gorée
                    - cell "11 / 250 4 % rempli" [ref=f5e585]:
                      - generic [ref=f5e586]:
                        - generic [ref=f5e587]: 11 / 250
                        - generic [ref=f5e588]: 4 % rempli
                    - cell "0 0 % des vendus" [ref=f5e589]:
                      - generic [ref=f5e590]:
                        - generic [ref=f5e591]: "0"
                        - generic [ref=f5e592]: 0 % des vendus
                    - 'cell "84 000 F CFA Remboursements : 0 F CFA" [ref=f5e593]':
                      - generic [ref=f5e594]:
                        - generic [ref=f5e595]: 84 000 F CFA
                        - generic [ref=f5e596]: "Remboursements : 0 F CFA"
                    - cell "84 000 F CFA" [ref=f5e597]
                    - cell [ref=f5e598]:
                      - generic [ref=f5e599]:
                        - button "Clôture" [ref=f5e600] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Concert des Lumières de Gorée" [ref=f5e606] [cursor=pointer]
                        - button "Exporter les ventes de Concert des Lumières de Gorée en CSV" [ref=f5e611] [cursor=pointer]
                  - row [ref=f5e616]:
                    - cell "Soirée en cours ea6ef567 Publié" [ref=f5e617]:
                      - generic [ref=f5e618]:
                        - generic [ref=f5e619]: Soirée en cours ea6ef567
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e620]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f5e623]:
                      - generic [ref=f5e624]:
                        - time [ref=f5e625]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e626]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e627]:
                      - generic [ref=f5e628]:
                        - generic [ref=f5e629]: 0 / 100
                        - generic [ref=f5e630]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e631]:
                      - generic [ref=f5e632]:
                        - generic [ref=f5e633]: "0"
                        - generic [ref=f5e634]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e635]':
                      - generic [ref=f5e636]:
                        - generic [ref=f5e637]: 0 F CFA
                        - generic [ref=f5e638]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e639]
                    - cell [ref=f5e640]:
                      - generic [ref=f5e641]:
                        - button "Clôture" [ref=f5e642] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours ea6ef567" [ref=f5e648] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours ea6ef567 en CSV" [ref=f5e653] [cursor=pointer]
                  - row [ref=f5e658]:
                    - cell "Croisière musicale vers Gorée Annulé" [ref=f5e659]:
                      - generic [ref=f5e660]:
                        - generic [ref=f5e661]: Croisière musicale vers Gorée
                        - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e662]': Annulé
                    - cell "mer. 16 déc. 2026 à 18:45 Dakar" [ref=f5e665]:
                      - generic [ref=f5e666]:
                        - time [ref=f5e667]: mer. 16 déc. 2026 à 18:45
                        - generic [ref=f5e668]: Dakar
                    - cell "2 / 120 2 % rempli" [ref=f5e669]:
                      - generic [ref=f5e670]:
                        - generic [ref=f5e671]: 2 / 120
                        - generic [ref=f5e672]: 2 % rempli
                    - cell "2 100 % des vendus" [ref=f5e673]:
                      - generic [ref=f5e674]:
                        - generic [ref=f5e675]: "2"
                        - generic [ref=f5e676]: 100 % des vendus
                    - 'cell "150 000 F CFA Remboursements : − 150 000 F CFA" [ref=f5e677]':
                      - generic [ref=f5e678]:
                        - generic [ref=f5e679]: 150 000 F CFA
                        - generic [ref=f5e680]: "Remboursements : − 150 000 F CFA"
                    - cell "0 F CFA" [ref=f5e681]
                    - cell [ref=f5e682]:
                      - generic [ref=f5e683]:
                        - button "Clôture" [ref=f5e684] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Croisière musicale vers Gorée" [ref=f5e690] [cursor=pointer]
                        - button "Exporter les ventes de Croisière musicale vers Gorée en CSV" [ref=f5e695] [cursor=pointer]
                  - row [ref=f5e700]:
                    - cell "Soirée en cours b8751ee6 Publié" [ref=f5e701]:
                      - generic [ref=f5e702]:
                        - generic [ref=f5e703]: Soirée en cours b8751ee6
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e704]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f5e707]:
                      - generic [ref=f5e708]:
                        - time [ref=f5e709]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e710]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e711]:
                      - generic [ref=f5e712]:
                        - generic [ref=f5e713]: 0 / 100
                        - generic [ref=f5e714]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e715]:
                      - generic [ref=f5e716]:
                        - generic [ref=f5e717]: "0"
                        - generic [ref=f5e718]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e719]':
                      - generic [ref=f5e720]:
                        - generic [ref=f5e721]: 0 F CFA
                        - generic [ref=f5e722]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e723]
                    - cell [ref=f5e724]:
                      - generic [ref=f5e725]:
                        - button "Clôture" [ref=f5e726] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours b8751ee6" [ref=f5e732] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours b8751ee6 en CSV" [ref=f5e737] [cursor=pointer]
                  - row [ref=f5e742]:
                    - cell "Nuit du Sabar — édition d’automne Publié" [ref=f5e743]:
                      - generic [ref=f5e744]:
                        - generic [ref=f5e745]: Nuit du Sabar — édition d’automne
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e746]': Publié
                    - cell "mer. 16 déc. 2026 à 15:30 Dakar" [ref=f5e749]:
                      - generic [ref=f5e750]:
                        - time [ref=f5e751]: mer. 16 déc. 2026 à 15:30
                        - generic [ref=f5e752]: Dakar
                    - cell "83 / 300 28 % rempli" [ref=f5e753]:
                      - generic [ref=f5e754]:
                        - generic [ref=f5e755]: 83 / 300
                        - generic [ref=f5e756]: 28 % rempli
                    - cell "63 76 % des vendus" [ref=f5e757]:
                      - generic [ref=f5e758]:
                        - generic [ref=f5e759]: "63"
                        - generic [ref=f5e760]: 76 % des vendus
                    - 'cell "351 000 F CFA Remboursements : 0 F CFA" [ref=f5e761]':
                      - generic [ref=f5e762]:
                        - generic [ref=f5e763]: 351 000 F CFA
                        - generic [ref=f5e764]: "Remboursements : 0 F CFA"
                    - cell "351 000 F CFA" [ref=f5e765]
                    - cell [ref=f5e766]:
                      - generic [ref=f5e767]:
                        - button "Clôture" [ref=f5e768] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Nuit du Sabar — édition d’automne" [ref=f5e774] [cursor=pointer]
                        - button "Exporter les ventes de Nuit du Sabar — édition d’automne en CSV" [ref=f5e779] [cursor=pointer]
                  - row [ref=f5e784]:
                    - cell "Soirée en cours 7093cd43 Publié" [ref=f5e785]:
                      - generic [ref=f5e786]:
                        - generic [ref=f5e787]: Soirée en cours 7093cd43
                        - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e788]': Publié
                    - cell "mer. 16 déc. 2026 à 14:28 Dakar" [ref=f5e791]:
                      - generic [ref=f5e792]:
                        - time [ref=f5e793]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e794]: Dakar
                    - cell "0 / 100 0 % rempli" [ref=f5e795]:
                      - generic [ref=f5e796]:
                        - generic [ref=f5e797]: 0 / 100
                        - generic [ref=f5e798]: 0 % rempli
                    - cell "0 0 % des vendus" [ref=f5e799]:
                      - generic [ref=f5e800]:
                        - generic [ref=f5e801]: "0"
                        - generic [ref=f5e802]: 0 % des vendus
                    - 'cell "0 F CFA Remboursements : 0 F CFA" [ref=f5e803]':
                      - generic [ref=f5e804]:
                        - generic [ref=f5e805]: 0 F CFA
                        - generic [ref=f5e806]: "Remboursements : 0 F CFA"
                    - cell "0 F CFA" [ref=f5e807]
                    - cell [ref=f5e808]:
                      - generic [ref=f5e809]:
                        - button "Clôture" [ref=f5e810] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Soirée en cours 7093cd43" [ref=f5e816] [cursor=pointer]
                        - button "Exporter les ventes de Soirée en cours 7093cd43 en CSV" [ref=f5e821] [cursor=pointer]
                  - row [ref=f5e826]:
                    - cell "Brunch électro des Almadies Terminé" [ref=f5e827]:
                      - generic [ref=f5e828]:
                        - generic [ref=f5e829]: Brunch électro des Almadies
                        - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e830]': Terminé
                    - cell "sam. 12 déc. 2026 à 12:00 Dakar" [ref=f5e833]:
                      - generic [ref=f5e834]:
                        - time [ref=f5e835]: sam. 12 déc. 2026 à 12:00
                        - generic [ref=f5e836]: Dakar
                    - cell "25 / 80 31 % rempli" [ref=f5e837]:
                      - generic [ref=f5e838]:
                        - generic [ref=f5e839]: 25 / 80
                        - generic [ref=f5e840]: 31 % rempli
                    - cell "8 32 % des vendus" [ref=f5e841]:
                      - generic [ref=f5e842]:
                        - generic [ref=f5e843]: "8"
                        - generic [ref=f5e844]: 32 % des vendus
                    - 'cell "375 000 F CFA Remboursements : 0 F CFA" [ref=f5e845]':
                      - generic [ref=f5e846]:
                        - generic [ref=f5e847]: 375 000 F CFA
                        - generic [ref=f5e848]: "Remboursements : 0 F CFA"
                    - cell "375 000 F CFA" [ref=f5e849]
                    - cell [ref=f5e850]:
                      - generic [ref=f5e851]:
                        - button "Clôture" [ref=f5e852] [cursor=pointer]
                        - button "Télécharger le rapport PDF de Brunch électro des Almadies" [ref=f5e858] [cursor=pointer]
                        - button "Exporter les ventes de Brunch électro des Almadies en CSV" [ref=f5e863] [cursor=pointer]
          - region [ref=f5e869]:
            - heading "Activité récente" [level=2] [ref=f5e870]
            - list [ref=f5e873]:
              - listitem [ref=f5e874]:
                - generic [ref=f5e880]:
                  - paragraph [ref=f5e881]: Commande CMD-261216-51672D
                  - paragraph [ref=f5e882]: Retrait · 10 500 F CFA
                - time [ref=f5e883]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f5e884]:
                - generic [ref=f5e890]:
                  - paragraph [ref=f5e891]: Commande CMD-261216-33EB08
                  - paragraph [ref=f5e892]: Retrait · 4 500 F CFA
                - time [ref=f5e893]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f5e894]:
                - generic [ref=f5e900]:
                  - paragraph [ref=f5e901]: Commande CMD-261216-12DAC1
                  - paragraph [ref=f5e902]: Retrait · 3 500 F CFA
                - time [ref=f5e903]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f5e904]:
                - generic [ref=f5e910]:
                  - paragraph [ref=f5e911]: Commande CMD-261216-8C213A
                  - paragraph [ref=f5e912]: Retrait · 3 000 F CFA
                - time [ref=f5e913]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f5e914]:
                - generic [ref=f5e920]:
                  - paragraph [ref=f5e921]: Commande CMD-261216-A10BE1
                  - paragraph [ref=f5e922]: Retrait · 4 725 F CFA
                - time [ref=f5e923]: mer. 16 déc. 2026 à 14:52
              - listitem [ref=f5e924]:
                - generic [ref=f5e929]:
                  - paragraph [ref=f5e930]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f5e931]: Billet TCK-20261216-169098DB25 · 9 000 F CFA
                - time [ref=f5e932]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e933]:
                - generic [ref=f5e938]:
                  - paragraph [ref=f5e939]: "Billet vendu : Croisière musicale vers Gorée"
                  - paragraph [ref=f5e940]: Billet TCK-20261216-136F6EF6FF · 9 000 F CFA
                - time [ref=f5e941]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e942]:
                - generic [ref=f5e951]:
                  - paragraph [ref=f5e952]: Entrée validée
                  - paragraph [ref=f5e953]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f5e954]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e955]:
                - generic [ref=f5e964]:
                  - paragraph [ref=f5e965]: Entrée validée
                  - paragraph [ref=f5e966]: Croisière musicale vers Gorée · contrôle à l’entrée
                - time [ref=f5e967]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e968]:
                - generic [ref=f5e973]:
                  - paragraph [ref=f5e974]: "Billet vendu : Grande soirée du Monument de la Renaissance"
                  - paragraph [ref=f5e975]: Billet TCK-20261216-82A7F1D19C · 0 F CFA
                - time [ref=f5e976]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e977]:
                - generic [ref=f5e982]:
                  - paragraph [ref=f5e983]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e984]: Billet TCK-20261216-87EF6F4673 · 5 000 F CFA
                - time [ref=f5e985]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e986]:
                - generic [ref=f5e991]:
                  - paragraph [ref=f5e992]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e993]: Billet TCK-20261216-0E7514A0EB · 5 000 F CFA
                - time [ref=f5e994]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e995]:
                - generic [ref=f5e1000]:
                  - paragraph [ref=f5e1001]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1002]: Billet TCK-20261216-78B8EFAF6F · 10 000 F CFA
                - time [ref=f5e1003]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e1004]:
                - generic [ref=f5e1009]:
                  - paragraph [ref=f5e1010]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1011]: Billet TCK-20261216-963505F650 · 5 000 F CFA
                - time [ref=f5e1012]: mer. 16 déc. 2026 à 14:44
              - listitem [ref=f5e1013]:
                - generic [ref=f5e1018]:
                  - paragraph [ref=f5e1019]: "Billet vendu : Nuit du Sabar — édition d’automne"
                  - paragraph [ref=f5e1020]: Billet TCK-20261216-1E72706C89 · 5 000 F CFA
                - time [ref=f5e1021]: mer. 16 déc. 2026 à 14:44
  - alert [ref=f5e1022]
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