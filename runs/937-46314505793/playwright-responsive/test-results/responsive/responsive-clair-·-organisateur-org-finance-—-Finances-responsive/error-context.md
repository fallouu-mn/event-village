# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-finance — Finances
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-finance (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-finance à 390 px : exception sur /partner/finance : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Scanner les billets" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e81]: MN
          - generic [ref=f5e82]:
            - generic [ref=f5e83]: Mariama Ndiaye
            - generic [ref=f5e84]: Partenaire
        - generic [ref=f5e85]:
          - button "Se déconnecter" [ref=f5e86] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e91] [cursor=pointer]
    - generic [ref=f5e95]:
      - banner [ref=f5e96]:
        - link "Rechercher un événement…" [ref=f5e98] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e103]:
          - button "Notifications, 37 non lues" [ref=f5e105] [cursor=pointer]:
            - generic [ref=f5e109]: "37"
          - button "Mariama Ndiaye" [ref=f5e111] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e112]: MN
      - main [ref=f5e114]:
        - generic [ref=f5e116]:
          - generic [ref=f5e118]:
            - generic [ref=f5e119]:
              - heading "Finances" [level=1] [ref=f5e120]
              - paragraph [ref=f5e121]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f5e122]:
              - link "Statistiques de ventes" [ref=f5e123] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f5e128] [cursor=pointer]
          - region [ref=f5e136]:
            - heading "Soldes" [level=2] [ref=f5e137]
            - generic [ref=f5e138]:
              - paragraph [ref=f5e139]: Disponible au retrait
              - paragraph [ref=f5e140]: 0 F CFA
              - paragraph [ref=f5e141]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f5e142]:
              - generic [ref=f5e143]:
                - paragraph [ref=f5e145]: En attente
                - paragraph [ref=f5e150]: 1 329 500 F CFA
                - paragraph [ref=f5e151]: "Prochaine disponibilité : mar. 1 déc. 2026 à 22:21."
              - generic [ref=f5e152]:
                - paragraph [ref=f5e154]: Retraits en cours
                - paragraph [ref=f5e159]: 0 F CFA
                - paragraph [ref=f5e160]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f5e161]:
                - paragraph [ref=f5e163]: À compenser
                - paragraph [ref=f5e168]: 0 F CFA
                - paragraph [ref=f5e169]: Aucune somme à compenser.
          - region [ref=f5e170]:
            - generic [ref=f5e171]:
              - heading "Demander un retrait" [level=2] [ref=f5e172]
              - paragraph [ref=f5e176]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f5e177]:
              - listitem [ref=f5e178]:
                - generic [aria-hidden] [ref=f5e179]: "1"
                - generic [ref=f5e180]: Demande
              - listitem [ref=f5e182]:
                - generic [aria-hidden] [ref=f5e183]: "2"
                - generic [ref=f5e184]: Code SMS
              - listitem [ref=f5e186]:
                - generic [aria-hidden] [ref=f5e187]: "3"
                - generic [ref=f5e188]: Suivi
            - generic [ref=f5e189]:
              - group "Recevoir sur" [ref=f5e190]:
                - generic [ref=f5e191]: Recevoir sur *
                - generic [ref=f5e192]:
                  - generic [ref=f5e193] [cursor=pointer]:
                    - radio "Wave" [ref=f5e194]
                    - generic [ref=f5e195]: Wave
                  - generic [ref=f5e198] [cursor=pointer]:
                    - radio "Orange Money" [ref=f5e199]
                    - generic [ref=f5e200]: Orange Money
              - generic [ref=f5e203]:
                - generic [ref=f5e205]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f5e206]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f5e207]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f5e208]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f5e209]:
                - generic [ref=f5e211]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f5e212]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f5e213]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f5e214]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f5e215]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f5e216]
          - region [ref=f5e222]:
            - generic [ref=f5e223]:
              - heading "Mes retraits" [level=2] [ref=f5e224]
              - paragraph [ref=f5e225]: Vos 20 dernières demandes.
            - generic [ref=f5e226]:
              - heading "Aucun retrait" [level=3] [ref=f5e231]
              - paragraph [ref=f5e232]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f5e233]:
            - generic [ref=f5e234]:
              - heading "Historique du compte" [level=2] [ref=f5e235]
              - paragraph [ref=f5e236]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f5e237]:
              - listitem [ref=f5e238]:
                - generic [ref=f5e244]:
                  - paragraph [ref=f5e245]:
                    - text: Vente en ligne
                    - generic [ref=f5e246]: (crédit)
                  - paragraph [ref=f5e247]:
                    - time [ref=f5e248]: dim. 29 nov. 2026 à 22:00
                    - generic [ref=f5e249]:
                      - text: · en attente, disponible le
                      - time [ref=f5e250]: mar. 1 déc. 2026 à 22:21
                - generic [ref=f5e251]: + 4 500 F CFA
              - listitem [ref=f5e252]:
                - generic [ref=f5e258]:
                  - paragraph [ref=f5e259]:
                    - text: Vente en ligne
                    - generic [ref=f5e260]: (crédit)
                  - paragraph [ref=f5e261]:
                    - time [ref=f5e262]: dim. 29 nov. 2026 à 22:00
                    - generic [ref=f5e263]:
                      - text: · en attente, disponible le
                      - time [ref=f5e264]: mar. 1 déc. 2026 à 22:21
                - generic [ref=f5e265]: + 5 500 F CFA
              - listitem [ref=f5e266]:
                - generic [ref=f5e272]:
                  - paragraph [ref=f5e273]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e274]: (débit)
                  - paragraph [ref=f5e275]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e276]:
                    - time [ref=f5e277]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e278]: − 30 000 F CFA
              - listitem [ref=f5e279]:
                - generic [ref=f5e285]:
                  - paragraph [ref=f5e286]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e287]: (débit)
                  - paragraph [ref=f5e288]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e289]:
                    - time [ref=f5e290]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e291]: − 15 000 F CFA
              - listitem [ref=f5e292]:
                - generic [ref=f5e298]:
                  - paragraph [ref=f5e299]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e300]: (débit)
                  - paragraph [ref=f5e301]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e302]:
                    - time [ref=f5e303]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e304]: − 15 000 F CFA
              - listitem [ref=f5e305]:
                - generic [ref=f5e311]:
                  - paragraph [ref=f5e312]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e313]: (débit)
                  - paragraph [ref=f5e314]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e315]:
                    - time [ref=f5e316]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e317]: − 30 000 F CFA
              - listitem [ref=f5e318]:
                - generic [ref=f5e324]:
                  - paragraph [ref=f5e325]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e326]: (débit)
                  - paragraph [ref=f5e327]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e328]:
                    - time [ref=f5e329]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e330]: − 15 000 F CFA
              - listitem [ref=f5e331]:
                - generic [ref=f5e337]:
                  - paragraph [ref=f5e338]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e339]: (débit)
                  - paragraph [ref=f5e340]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e341]:
                    - time [ref=f5e342]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e343]: − 9 000 F CFA
              - listitem [ref=f5e344]:
                - generic [ref=f5e350]:
                  - paragraph [ref=f5e351]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e352]: (débit)
                  - paragraph [ref=f5e353]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e354]:
                    - time [ref=f5e355]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e356]: − 18 000 F CFA
              - listitem [ref=f5e357]:
                - generic [ref=f5e363]:
                  - paragraph [ref=f5e364]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e365]: (débit)
                  - paragraph [ref=f5e366]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e367]:
                    - time [ref=f5e368]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e369]: − 9 000 F CFA
              - listitem [ref=f5e370]:
                - generic [ref=f5e376]:
                  - paragraph [ref=f5e377]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e378]: (débit)
                  - paragraph [ref=f5e379]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e380]:
                    - time [ref=f5e381]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f5e382]: − 9 000 F CFA
              - listitem [ref=f5e383]:
                - generic [ref=f5e389]:
                  - paragraph [ref=f5e390]:
                    - text: Vente en ligne
                    - generic [ref=f5e391]: (crédit)
                  - paragraph [ref=f5e392]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f5e393]:
                    - time [ref=f5e394]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e395]:
                      - text: · en attente, disponible le
                      - time [ref=f5e396]: mer. 2 déc. 2026 à 22:00
                - generic [ref=f5e397]: + 6 000 F CFA
              - listitem [ref=f5e398]:
                - generic [ref=f5e404]:
                  - paragraph [ref=f5e405]:
                    - text: Vente en ligne
                    - generic [ref=f5e406]: (crédit)
                  - paragraph [ref=f5e407]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e408]:
                    - time [ref=f5e409]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e410]:
                      - text: · en attente, disponible le
                      - time [ref=f5e411]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e412]: + 75 000 F CFA
              - listitem [ref=f5e413]:
                - generic [ref=f5e419]:
                  - paragraph [ref=f5e420]:
                    - text: Vente en ligne
                    - generic [ref=f5e421]: (crédit)
                  - paragraph [ref=f5e422]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e423]:
                    - time [ref=f5e424]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e425]:
                      - text: · en attente, disponible le
                      - time [ref=f5e426]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e427]: + 75 000 F CFA
              - listitem [ref=f5e428]:
                - generic [ref=f5e434]:
                  - paragraph [ref=f5e435]:
                    - text: Vente en ligne
                    - generic [ref=f5e436]: (crédit)
                  - paragraph [ref=f5e437]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e438]:
                    - time [ref=f5e439]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e440]:
                      - text: · en attente, disponible le
                      - time [ref=f5e441]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e442]: + 75 000 F CFA
              - listitem [ref=f5e443]:
                - generic [ref=f5e449]:
                  - paragraph [ref=f5e450]:
                    - text: Vente en ligne
                    - generic [ref=f5e451]: (crédit)
                  - paragraph [ref=f5e452]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e453]:
                    - time [ref=f5e454]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e455]:
                      - text: · en attente, disponible le
                      - time [ref=f5e456]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e457]: + 37 500 F CFA
              - listitem [ref=f5e458]:
                - generic [ref=f5e464]:
                  - paragraph [ref=f5e465]:
                    - text: Vente en ligne
                    - generic [ref=f5e466]: (crédit)
                  - paragraph [ref=f5e467]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e468]:
                    - time [ref=f5e469]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e470]:
                      - text: · en attente, disponible le
                      - time [ref=f5e471]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e472]: + 37 500 F CFA
              - listitem [ref=f5e473]:
                - generic [ref=f5e479]:
                  - paragraph [ref=f5e480]:
                    - text: Vente en ligne
                    - generic [ref=f5e481]: (crédit)
                  - paragraph [ref=f5e482]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e483]:
                    - time [ref=f5e484]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e485]:
                      - text: · en attente, disponible le
                      - time [ref=f5e486]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e487]: + 15 000 F CFA
              - listitem [ref=f5e488]:
                - generic [ref=f5e494]:
                  - paragraph [ref=f5e495]:
                    - text: Vente en ligne
                    - generic [ref=f5e496]: (crédit)
                  - paragraph [ref=f5e497]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e498]:
                    - time [ref=f5e499]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e500]:
                      - text: · en attente, disponible le
                      - time [ref=f5e501]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e502]: + 15 000 F CFA
              - listitem [ref=f5e503]:
                - generic [ref=f5e509]:
                  - paragraph [ref=f5e510]:
                    - text: Vente en ligne
                    - generic [ref=f5e511]: (crédit)
                  - paragraph [ref=f5e512]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e513]:
                    - time [ref=f5e514]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e515]:
                      - text: · en attente, disponible le
                      - time [ref=f5e516]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e517]: + 7 500 F CFA
              - listitem [ref=f5e518]:
                - generic [ref=f5e524]:
                  - paragraph [ref=f5e525]:
                    - text: Vente en ligne
                    - generic [ref=f5e526]: (crédit)
                  - paragraph [ref=f5e527]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f5e528]:
                    - time [ref=f5e529]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e530]:
                      - text: · en attente, disponible le
                      - time [ref=f5e531]: mer. 2 déc. 2026 à 03:45
                - generic [ref=f5e532]: + 10 000 F CFA
              - listitem [ref=f5e533]:
                - generic [ref=f5e539]:
                  - paragraph [ref=f5e540]:
                    - text: Vente en ligne
                    - generic [ref=f5e541]: (crédit)
                  - paragraph [ref=f5e542]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e543]:
                    - time [ref=f5e544]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e545]:
                      - text: · en attente, disponible le
                      - time [ref=f5e546]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e547]: + 30 000 F CFA
              - listitem [ref=f5e548]:
                - generic [ref=f5e554]:
                  - paragraph [ref=f5e555]:
                    - text: Vente en ligne
                    - generic [ref=f5e556]: (crédit)
                  - paragraph [ref=f5e557]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e558]:
                    - time [ref=f5e559]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e560]:
                      - text: · en attente, disponible le
                      - time [ref=f5e561]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e562]: + 15 000 F CFA
              - listitem [ref=f5e563]:
                - generic [ref=f5e569]:
                  - paragraph [ref=f5e570]:
                    - text: Vente en ligne
                    - generic [ref=f5e571]: (crédit)
                  - paragraph [ref=f5e572]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e573]:
                    - time [ref=f5e574]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e575]:
                      - text: · en attente, disponible le
                      - time [ref=f5e576]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e577]: + 15 000 F CFA
              - listitem [ref=f5e578]:
                - generic [ref=f5e584]:
                  - paragraph [ref=f5e585]:
                    - text: Vente en ligne
                    - generic [ref=f5e586]: (crédit)
                  - paragraph [ref=f5e587]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e588]:
                    - time [ref=f5e589]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e590]:
                      - text: · en attente, disponible le
                      - time [ref=f5e591]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e592]: + 30 000 F CFA
              - listitem [ref=f5e593]:
                - generic [ref=f5e599]:
                  - paragraph [ref=f5e600]:
                    - text: Vente en ligne
                    - generic [ref=f5e601]: (crédit)
                  - paragraph [ref=f5e602]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e603]:
                    - time [ref=f5e604]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e605]:
                      - text: · en attente, disponible le
                      - time [ref=f5e606]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e607]: + 15 000 F CFA
              - listitem [ref=f5e608]:
                - generic [ref=f5e614]:
                  - paragraph [ref=f5e615]:
                    - text: Vente en ligne
                    - generic [ref=f5e616]: (crédit)
                  - paragraph [ref=f5e617]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e618]:
                    - time [ref=f5e619]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e620]:
                      - text: · en attente, disponible le
                      - time [ref=f5e621]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f5e622]: + 30 000 F CFA
              - listitem [ref=f5e623]:
                - generic [ref=f5e629]:
                  - paragraph [ref=f5e630]:
                    - text: Vente en ligne
                    - generic [ref=f5e631]: (crédit)
                  - paragraph [ref=f5e632]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e633]:
                    - time [ref=f5e634]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e635]:
                      - text: · en attente, disponible le
                      - time [ref=f5e636]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e637]: + 9 000 F CFA
              - listitem [ref=f5e638]:
                - generic [ref=f5e644]:
                  - paragraph [ref=f5e645]:
                    - text: Vente en ligne
                    - generic [ref=f5e646]: (crédit)
                  - paragraph [ref=f5e647]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e648]:
                    - time [ref=f5e649]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e650]:
                      - text: · en attente, disponible le
                      - time [ref=f5e651]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e652]: + 9 000 F CFA
              - listitem [ref=f5e653]:
                - generic [ref=f5e659]:
                  - paragraph [ref=f5e660]:
                    - text: Vente en ligne
                    - generic [ref=f5e661]: (crédit)
                  - paragraph [ref=f5e662]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e663]:
                    - time [ref=f5e664]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e665]:
                      - text: · en attente, disponible le
                      - time [ref=f5e666]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e667]: + 18 000 F CFA
              - listitem [ref=f5e668]:
                - generic [ref=f5e674]:
                  - paragraph [ref=f5e675]:
                    - text: Vente en ligne
                    - generic [ref=f5e676]: (crédit)
                  - paragraph [ref=f5e677]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e678]:
                    - time [ref=f5e679]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e680]:
                      - text: · en attente, disponible le
                      - time [ref=f5e681]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e682]: + 9 000 F CFA
              - listitem [ref=f5e683]:
                - generic [ref=f5e689]:
                  - paragraph [ref=f5e690]:
                    - text: Vente en ligne
                    - generic [ref=f5e691]: (crédit)
                  - paragraph [ref=f5e692]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e693]:
                    - time [ref=f5e694]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e695]:
                      - text: · en attente, disponible le
                      - time [ref=f5e696]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e697]: + 30 000 F CFA
              - listitem [ref=f5e698]:
                - generic [ref=f5e704]:
                  - paragraph [ref=f5e705]:
                    - text: Vente en ligne
                    - generic [ref=f5e706]: (crédit)
                  - paragraph [ref=f5e707]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e708]:
                    - time [ref=f5e709]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e710]:
                      - text: · en attente, disponible le
                      - time [ref=f5e711]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e712]: + 15 000 F CFA
              - listitem [ref=f5e713]:
                - generic [ref=f5e719]:
                  - paragraph [ref=f5e720]:
                    - text: Vente en ligne
                    - generic [ref=f5e721]: (crédit)
                  - paragraph [ref=f5e722]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e723]:
                    - time [ref=f5e724]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e725]:
                      - text: · en attente, disponible le
                      - time [ref=f5e726]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e727]: + 15 000 F CFA
              - listitem [ref=f5e728]:
                - generic [ref=f5e734]:
                  - paragraph [ref=f5e735]:
                    - text: Vente en ligne
                    - generic [ref=f5e736]: (crédit)
                  - paragraph [ref=f5e737]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e738]:
                    - time [ref=f5e739]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e740]:
                      - text: · en attente, disponible le
                      - time [ref=f5e741]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f5e742]: + 30 000 F CFA
              - listitem [ref=f5e743]:
                - generic [ref=f5e749]:
                  - paragraph [ref=f5e750]:
                    - text: Vente en ligne
                    - generic [ref=f5e751]: (crédit)
                  - paragraph [ref=f5e752]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e753]:
                    - time [ref=f5e754]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e755]:
                      - text: · en attente, disponible le
                      - time [ref=f5e756]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f5e757]: + 12 000 F CFA
              - listitem [ref=f5e758]:
                - generic [ref=f5e764]:
                  - paragraph [ref=f5e765]:
                    - text: Vente en ligne
                    - generic [ref=f5e766]: (crédit)
                  - paragraph [ref=f5e767]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e768]:
                    - time [ref=f5e769]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e770]:
                      - text: · en attente, disponible le
                      - time [ref=f5e771]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f5e772]: + 12 000 F CFA
              - listitem [ref=f5e773]:
                - generic [ref=f5e779]:
                  - paragraph [ref=f5e780]:
                    - text: Vente en ligne
                    - generic [ref=f5e781]: (crédit)
                  - paragraph [ref=f5e782]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e783]:
                    - time [ref=f5e784]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e785]:
                      - text: · en attente, disponible le
                      - time [ref=f5e786]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f5e787]: + 6 000 F CFA
              - listitem [ref=f5e788]:
                - generic [ref=f5e794]:
                  - paragraph [ref=f5e795]:
                    - text: Vente en ligne
                    - generic [ref=f5e796]: (crédit)
                  - paragraph [ref=f5e797]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e798]:
                    - time [ref=f5e799]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e800]:
                      - text: · en attente, disponible le
                      - time [ref=f5e801]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f5e802]: + 12 000 F CFA
              - listitem [ref=f5e803]:
                - generic [ref=f5e809]:
                  - paragraph [ref=f5e810]:
                    - text: Vente en ligne
                    - generic [ref=f5e811]: (crédit)
                  - paragraph [ref=f5e812]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e813]:
                    - time [ref=f5e814]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e815]:
                      - text: · en attente, disponible le
                      - time [ref=f5e816]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e817]: + 12 000 F CFA
              - listitem [ref=f5e818]:
                - generic [ref=f5e824]:
                  - paragraph [ref=f5e825]:
                    - text: Vente en ligne
                    - generic [ref=f5e826]: (crédit)
                  - paragraph [ref=f5e827]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e828]:
                    - time [ref=f5e829]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e830]:
                      - text: · en attente, disponible le
                      - time [ref=f5e831]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e832]: + 24 000 F CFA
              - listitem [ref=f5e833]:
                - generic [ref=f5e839]:
                  - paragraph [ref=f5e840]:
                    - text: Vente en ligne
                    - generic [ref=f5e841]: (crédit)
                  - paragraph [ref=f5e842]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e843]:
                    - time [ref=f5e844]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e845]:
                      - text: · en attente, disponible le
                      - time [ref=f5e846]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e847]: + 12 000 F CFA
              - listitem [ref=f5e848]:
                - generic [ref=f5e854]:
                  - paragraph [ref=f5e855]:
                    - text: Vente en ligne
                    - generic [ref=f5e856]: (crédit)
                  - paragraph [ref=f5e857]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e858]:
                    - time [ref=f5e859]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e860]:
                      - text: · en attente, disponible le
                      - time [ref=f5e861]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e862]: + 12 000 F CFA
              - listitem [ref=f5e863]:
                - generic [ref=f5e869]:
                  - paragraph [ref=f5e870]:
                    - text: Vente en ligne
                    - generic [ref=f5e871]: (crédit)
                  - paragraph [ref=f5e872]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e873]:
                    - time [ref=f5e874]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e875]:
                      - text: · en attente, disponible le
                      - time [ref=f5e876]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e877]: + 24 000 F CFA
              - listitem [ref=f5e878]:
                - generic [ref=f5e884]:
                  - paragraph [ref=f5e885]:
                    - text: Vente en ligne
                    - generic [ref=f5e886]: (crédit)
                  - paragraph [ref=f5e887]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e888]:
                    - time [ref=f5e889]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e890]:
                      - text: · en attente, disponible le
                      - time [ref=f5e891]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e892]: + 12 000 F CFA
              - listitem [ref=f5e893]:
                - generic [ref=f5e899]:
                  - paragraph [ref=f5e900]:
                    - text: Vente en ligne
                    - generic [ref=f5e901]: (crédit)
                  - paragraph [ref=f5e902]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e903]:
                    - time [ref=f5e904]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e905]:
                      - text: · en attente, disponible le
                      - time [ref=f5e906]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e907]: + 7 500 F CFA
              - listitem [ref=f5e908]:
                - generic [ref=f5e914]:
                  - paragraph [ref=f5e915]:
                    - text: Vente en ligne
                    - generic [ref=f5e916]: (crédit)
                  - paragraph [ref=f5e917]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e918]:
                    - time [ref=f5e919]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e920]:
                      - text: · en attente, disponible le
                      - time [ref=f5e921]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e922]: + 15 000 F CFA
              - listitem [ref=f5e923]:
                - generic [ref=f5e929]:
                  - paragraph [ref=f5e930]:
                    - text: Vente en ligne
                    - generic [ref=f5e931]: (crédit)
                  - paragraph [ref=f5e932]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e933]:
                    - time [ref=f5e934]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e935]:
                      - text: · en attente, disponible le
                      - time [ref=f5e936]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e937]: + 7 500 F CFA
              - listitem [ref=f5e938]:
                - generic [ref=f5e944]:
                  - paragraph [ref=f5e945]:
                    - text: Vente en ligne
                    - generic [ref=f5e946]: (crédit)
                  - paragraph [ref=f5e947]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e948]:
                    - time [ref=f5e949]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e950]:
                      - text: · en attente, disponible le
                      - time [ref=f5e951]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e952]: + 22 500 F CFA
              - listitem [ref=f5e953]:
                - generic [ref=f5e959]:
                  - paragraph [ref=f5e960]:
                    - text: Vente en ligne
                    - generic [ref=f5e961]: (crédit)
                  - paragraph [ref=f5e962]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e963]:
                    - time [ref=f5e964]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f5e965]:
                      - text: · en attente, disponible le
                      - time [ref=f5e966]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f5e967]: + 15 000 F CFA
  - alert [ref=f5e968]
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
      |                                                                                        ^ Error: contrôles responsive de org-finance (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```