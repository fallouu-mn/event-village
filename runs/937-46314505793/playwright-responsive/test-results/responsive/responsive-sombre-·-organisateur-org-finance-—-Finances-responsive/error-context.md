# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-finance — Finances
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-finance (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "erreur d'hydratation sur org-finance à 768 px : exception sur /partner/finance : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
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
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: MN
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Mariama Ndiaye
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - button "Basculer le thème" [pressed] [ref=f2e91] [cursor=pointer]
    - generic [ref=f2e99]:
      - banner [ref=f2e100]:
        - link "Rechercher un événement…" [ref=f2e102] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e107]:
          - button "Notifications, 37 non lues" [ref=f2e109] [cursor=pointer]:
            - generic [ref=f2e113]: "37"
          - button "Mariama Ndiaye" [ref=f2e115] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e116]: MN
      - main [ref=f2e118]:
        - generic [ref=f2e120]:
          - generic [ref=f2e122]:
            - generic [ref=f2e123]:
              - heading "Finances" [level=1] [ref=f2e124]
              - paragraph [ref=f2e125]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f2e126]:
              - link "Statistiques de ventes" [ref=f2e127] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f2e132] [cursor=pointer]
          - region [ref=f2e140]:
            - heading "Soldes" [level=2] [ref=f2e141]
            - generic [ref=f2e142]:
              - paragraph [ref=f2e143]: Disponible au retrait
              - paragraph [ref=f2e144]: 0 F CFA
              - paragraph [ref=f2e145]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f2e146]:
              - generic [ref=f2e147]:
                - paragraph [ref=f2e149]: En attente
                - paragraph [ref=f2e154]: 1 329 500 F CFA
                - paragraph [ref=f2e155]: "Prochaine disponibilité : mar. 1 déc. 2026 à 22:21."
              - generic [ref=f2e156]:
                - paragraph [ref=f2e158]: Retraits en cours
                - paragraph [ref=f2e163]: 0 F CFA
                - paragraph [ref=f2e164]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f2e165]:
                - paragraph [ref=f2e167]: À compenser
                - paragraph [ref=f2e172]: 0 F CFA
                - paragraph [ref=f2e173]: Aucune somme à compenser.
          - region [ref=f2e174]:
            - generic [ref=f2e175]:
              - heading "Demander un retrait" [level=2] [ref=f2e176]
              - paragraph [ref=f2e180]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f2e181]:
              - listitem [ref=f2e182]:
                - generic [aria-hidden] [ref=f2e183]: "1"
                - generic [ref=f2e184]: Demande
              - listitem [ref=f2e186]:
                - generic [aria-hidden] [ref=f2e187]: "2"
                - generic [ref=f2e188]: Code SMS
              - listitem [ref=f2e190]:
                - generic [aria-hidden] [ref=f2e191]: "3"
                - generic [ref=f2e192]: Suivi
            - generic [ref=f2e193]:
              - group "Recevoir sur" [ref=f2e194]:
                - generic [ref=f2e195]: Recevoir sur *
                - generic [ref=f2e196]:
                  - generic [ref=f2e197] [cursor=pointer]:
                    - radio "Wave" [ref=f2e198]
                    - generic [ref=f2e199]: Wave
                  - generic [ref=f2e202] [cursor=pointer]:
                    - radio "Orange Money" [ref=f2e203]
                    - generic [ref=f2e204]: Orange Money
              - generic [ref=f2e207]:
                - generic [ref=f2e209]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f2e210]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f2e211]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f2e212]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f2e213]:
                - generic [ref=f2e215]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f2e216]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f2e217]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f2e218]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f2e219]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f2e220]
          - region [ref=f2e226]:
            - generic [ref=f2e227]:
              - heading "Mes retraits" [level=2] [ref=f2e228]
              - paragraph [ref=f2e229]: Vos 20 dernières demandes.
            - generic [ref=f2e230]:
              - heading "Aucun retrait" [level=3] [ref=f2e235]
              - paragraph [ref=f2e236]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f2e237]:
            - generic [ref=f2e238]:
              - heading "Historique du compte" [level=2] [ref=f2e239]
              - paragraph [ref=f2e240]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f2e241]:
              - listitem [ref=f2e242]:
                - generic [ref=f2e248]:
                  - paragraph [ref=f2e249]:
                    - text: Vente en ligne
                    - generic [ref=f2e250]: (crédit)
                  - paragraph [ref=f2e251]:
                    - time [ref=f2e252]: dim. 29 nov. 2026 à 22:00
                    - generic [ref=f2e253]:
                      - text: · en attente, disponible le
                      - time [ref=f2e254]: mar. 1 déc. 2026 à 22:21
                - generic [ref=f2e255]: + 4 500 F CFA
              - listitem [ref=f2e256]:
                - generic [ref=f2e262]:
                  - paragraph [ref=f2e263]:
                    - text: Vente en ligne
                    - generic [ref=f2e264]: (crédit)
                  - paragraph [ref=f2e265]:
                    - time [ref=f2e266]: dim. 29 nov. 2026 à 22:00
                    - generic [ref=f2e267]:
                      - text: · en attente, disponible le
                      - time [ref=f2e268]: mar. 1 déc. 2026 à 22:21
                - generic [ref=f2e269]: + 5 500 F CFA
              - listitem [ref=f2e270]:
                - generic [ref=f2e276]:
                  - paragraph [ref=f2e277]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e278]: (débit)
                  - paragraph [ref=f2e279]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e280]:
                    - time [ref=f2e281]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e282]: − 30 000 F CFA
              - listitem [ref=f2e283]:
                - generic [ref=f2e289]:
                  - paragraph [ref=f2e290]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e291]: (débit)
                  - paragraph [ref=f2e292]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e293]:
                    - time [ref=f2e294]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e295]: − 15 000 F CFA
              - listitem [ref=f2e296]:
                - generic [ref=f2e302]:
                  - paragraph [ref=f2e303]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e304]: (débit)
                  - paragraph [ref=f2e305]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e306]:
                    - time [ref=f2e307]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e308]: − 15 000 F CFA
              - listitem [ref=f2e309]:
                - generic [ref=f2e315]:
                  - paragraph [ref=f2e316]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e317]: (débit)
                  - paragraph [ref=f2e318]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e319]:
                    - time [ref=f2e320]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e321]: − 30 000 F CFA
              - listitem [ref=f2e322]:
                - generic [ref=f2e328]:
                  - paragraph [ref=f2e329]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e330]: (débit)
                  - paragraph [ref=f2e331]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e332]:
                    - time [ref=f2e333]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e334]: − 15 000 F CFA
              - listitem [ref=f2e335]:
                - generic [ref=f2e341]:
                  - paragraph [ref=f2e342]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e343]: (débit)
                  - paragraph [ref=f2e344]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e345]:
                    - time [ref=f2e346]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e347]: − 9 000 F CFA
              - listitem [ref=f2e348]:
                - generic [ref=f2e354]:
                  - paragraph [ref=f2e355]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e356]: (débit)
                  - paragraph [ref=f2e357]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e358]:
                    - time [ref=f2e359]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e360]: − 18 000 F CFA
              - listitem [ref=f2e361]:
                - generic [ref=f2e367]:
                  - paragraph [ref=f2e368]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e369]: (débit)
                  - paragraph [ref=f2e370]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e371]:
                    - time [ref=f2e372]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e373]: − 9 000 F CFA
              - listitem [ref=f2e374]:
                - generic [ref=f2e380]:
                  - paragraph [ref=f2e381]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e382]: (débit)
                  - paragraph [ref=f2e383]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e384]:
                    - time [ref=f2e385]: dim. 29 nov. 2026 à 21:54
                - generic [ref=f2e386]: − 9 000 F CFA
              - listitem [ref=f2e387]:
                - generic [ref=f2e393]:
                  - paragraph [ref=f2e394]:
                    - text: Vente en ligne
                    - generic [ref=f2e395]: (crédit)
                  - paragraph [ref=f2e396]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f2e397]:
                    - time [ref=f2e398]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e399]:
                      - text: · en attente, disponible le
                      - time [ref=f2e400]: mer. 2 déc. 2026 à 22:00
                - generic [ref=f2e401]: + 6 000 F CFA
              - listitem [ref=f2e402]:
                - generic [ref=f2e408]:
                  - paragraph [ref=f2e409]:
                    - text: Vente en ligne
                    - generic [ref=f2e410]: (crédit)
                  - paragraph [ref=f2e411]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e412]:
                    - time [ref=f2e413]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e414]:
                      - text: · en attente, disponible le
                      - time [ref=f2e415]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e416]: + 75 000 F CFA
              - listitem [ref=f2e417]:
                - generic [ref=f2e423]:
                  - paragraph [ref=f2e424]:
                    - text: Vente en ligne
                    - generic [ref=f2e425]: (crédit)
                  - paragraph [ref=f2e426]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e427]:
                    - time [ref=f2e428]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e429]:
                      - text: · en attente, disponible le
                      - time [ref=f2e430]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e431]: + 75 000 F CFA
              - listitem [ref=f2e432]:
                - generic [ref=f2e438]:
                  - paragraph [ref=f2e439]:
                    - text: Vente en ligne
                    - generic [ref=f2e440]: (crédit)
                  - paragraph [ref=f2e441]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e442]:
                    - time [ref=f2e443]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e444]:
                      - text: · en attente, disponible le
                      - time [ref=f2e445]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e446]: + 75 000 F CFA
              - listitem [ref=f2e447]:
                - generic [ref=f2e453]:
                  - paragraph [ref=f2e454]:
                    - text: Vente en ligne
                    - generic [ref=f2e455]: (crédit)
                  - paragraph [ref=f2e456]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e457]:
                    - time [ref=f2e458]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e459]:
                      - text: · en attente, disponible le
                      - time [ref=f2e460]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e461]: + 37 500 F CFA
              - listitem [ref=f2e462]:
                - generic [ref=f2e468]:
                  - paragraph [ref=f2e469]:
                    - text: Vente en ligne
                    - generic [ref=f2e470]: (crédit)
                  - paragraph [ref=f2e471]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e472]:
                    - time [ref=f2e473]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e474]:
                      - text: · en attente, disponible le
                      - time [ref=f2e475]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e476]: + 37 500 F CFA
              - listitem [ref=f2e477]:
                - generic [ref=f2e483]:
                  - paragraph [ref=f2e484]:
                    - text: Vente en ligne
                    - generic [ref=f2e485]: (crédit)
                  - paragraph [ref=f2e486]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e487]:
                    - time [ref=f2e488]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e489]:
                      - text: · en attente, disponible le
                      - time [ref=f2e490]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e491]: + 15 000 F CFA
              - listitem [ref=f2e492]:
                - generic [ref=f2e498]:
                  - paragraph [ref=f2e499]:
                    - text: Vente en ligne
                    - generic [ref=f2e500]: (crédit)
                  - paragraph [ref=f2e501]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e502]:
                    - time [ref=f2e503]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e504]:
                      - text: · en attente, disponible le
                      - time [ref=f2e505]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e506]: + 15 000 F CFA
              - listitem [ref=f2e507]:
                - generic [ref=f2e513]:
                  - paragraph [ref=f2e514]:
                    - text: Vente en ligne
                    - generic [ref=f2e515]: (crédit)
                  - paragraph [ref=f2e516]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e517]:
                    - time [ref=f2e518]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e519]:
                      - text: · en attente, disponible le
                      - time [ref=f2e520]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e521]: + 7 500 F CFA
              - listitem [ref=f2e522]:
                - generic [ref=f2e528]:
                  - paragraph [ref=f2e529]:
                    - text: Vente en ligne
                    - generic [ref=f2e530]: (crédit)
                  - paragraph [ref=f2e531]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f2e532]:
                    - time [ref=f2e533]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e534]:
                      - text: · en attente, disponible le
                      - time [ref=f2e535]: mer. 2 déc. 2026 à 03:45
                - generic [ref=f2e536]: + 10 000 F CFA
              - listitem [ref=f2e537]:
                - generic [ref=f2e543]:
                  - paragraph [ref=f2e544]:
                    - text: Vente en ligne
                    - generic [ref=f2e545]: (crédit)
                  - paragraph [ref=f2e546]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e547]:
                    - time [ref=f2e548]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e549]:
                      - text: · en attente, disponible le
                      - time [ref=f2e550]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e551]: + 30 000 F CFA
              - listitem [ref=f2e552]:
                - generic [ref=f2e558]:
                  - paragraph [ref=f2e559]:
                    - text: Vente en ligne
                    - generic [ref=f2e560]: (crédit)
                  - paragraph [ref=f2e561]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e562]:
                    - time [ref=f2e563]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e564]:
                      - text: · en attente, disponible le
                      - time [ref=f2e565]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e566]: + 15 000 F CFA
              - listitem [ref=f2e567]:
                - generic [ref=f2e573]:
                  - paragraph [ref=f2e574]:
                    - text: Vente en ligne
                    - generic [ref=f2e575]: (crédit)
                  - paragraph [ref=f2e576]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e577]:
                    - time [ref=f2e578]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e579]:
                      - text: · en attente, disponible le
                      - time [ref=f2e580]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e581]: + 15 000 F CFA
              - listitem [ref=f2e582]:
                - generic [ref=f2e588]:
                  - paragraph [ref=f2e589]:
                    - text: Vente en ligne
                    - generic [ref=f2e590]: (crédit)
                  - paragraph [ref=f2e591]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e592]:
                    - time [ref=f2e593]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e594]:
                      - text: · en attente, disponible le
                      - time [ref=f2e595]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e596]: + 30 000 F CFA
              - listitem [ref=f2e597]:
                - generic [ref=f2e603]:
                  - paragraph [ref=f2e604]:
                    - text: Vente en ligne
                    - generic [ref=f2e605]: (crédit)
                  - paragraph [ref=f2e606]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e607]:
                    - time [ref=f2e608]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e609]:
                      - text: · en attente, disponible le
                      - time [ref=f2e610]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e611]: + 15 000 F CFA
              - listitem [ref=f2e612]:
                - generic [ref=f2e618]:
                  - paragraph [ref=f2e619]:
                    - text: Vente en ligne
                    - generic [ref=f2e620]: (crédit)
                  - paragraph [ref=f2e621]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e622]:
                    - time [ref=f2e623]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e624]:
                      - text: · en attente, disponible le
                      - time [ref=f2e625]: mer. 2 déc. 2026 à 04:00
                - generic [ref=f2e626]: + 30 000 F CFA
              - listitem [ref=f2e627]:
                - generic [ref=f2e633]:
                  - paragraph [ref=f2e634]:
                    - text: Vente en ligne
                    - generic [ref=f2e635]: (crédit)
                  - paragraph [ref=f2e636]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e637]:
                    - time [ref=f2e638]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e639]:
                      - text: · en attente, disponible le
                      - time [ref=f2e640]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e641]: + 9 000 F CFA
              - listitem [ref=f2e642]:
                - generic [ref=f2e648]:
                  - paragraph [ref=f2e649]:
                    - text: Vente en ligne
                    - generic [ref=f2e650]: (crédit)
                  - paragraph [ref=f2e651]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e652]:
                    - time [ref=f2e653]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e654]:
                      - text: · en attente, disponible le
                      - time [ref=f2e655]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e656]: + 9 000 F CFA
              - listitem [ref=f2e657]:
                - generic [ref=f2e663]:
                  - paragraph [ref=f2e664]:
                    - text: Vente en ligne
                    - generic [ref=f2e665]: (crédit)
                  - paragraph [ref=f2e666]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e667]:
                    - time [ref=f2e668]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e669]:
                      - text: · en attente, disponible le
                      - time [ref=f2e670]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e671]: + 18 000 F CFA
              - listitem [ref=f2e672]:
                - generic [ref=f2e678]:
                  - paragraph [ref=f2e679]:
                    - text: Vente en ligne
                    - generic [ref=f2e680]: (crédit)
                  - paragraph [ref=f2e681]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e682]:
                    - time [ref=f2e683]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e684]:
                      - text: · en attente, disponible le
                      - time [ref=f2e685]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e686]: + 9 000 F CFA
              - listitem [ref=f2e687]:
                - generic [ref=f2e693]:
                  - paragraph [ref=f2e694]:
                    - text: Vente en ligne
                    - generic [ref=f2e695]: (crédit)
                  - paragraph [ref=f2e696]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e697]:
                    - time [ref=f2e698]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e699]:
                      - text: · en attente, disponible le
                      - time [ref=f2e700]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e701]: + 30 000 F CFA
              - listitem [ref=f2e702]:
                - generic [ref=f2e708]:
                  - paragraph [ref=f2e709]:
                    - text: Vente en ligne
                    - generic [ref=f2e710]: (crédit)
                  - paragraph [ref=f2e711]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e712]:
                    - time [ref=f2e713]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e714]:
                      - text: · en attente, disponible le
                      - time [ref=f2e715]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e716]: + 15 000 F CFA
              - listitem [ref=f2e717]:
                - generic [ref=f2e723]:
                  - paragraph [ref=f2e724]:
                    - text: Vente en ligne
                    - generic [ref=f2e725]: (crédit)
                  - paragraph [ref=f2e726]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e727]:
                    - time [ref=f2e728]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e729]:
                      - text: · en attente, disponible le
                      - time [ref=f2e730]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e731]: + 15 000 F CFA
              - listitem [ref=f2e732]:
                - generic [ref=f2e738]:
                  - paragraph [ref=f2e739]:
                    - text: Vente en ligne
                    - generic [ref=f2e740]: (crédit)
                  - paragraph [ref=f2e741]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e742]:
                    - time [ref=f2e743]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e744]:
                      - text: · en attente, disponible le
                      - time [ref=f2e745]: mer. 2 déc. 2026 à 05:00
                - generic [ref=f2e746]: + 30 000 F CFA
              - listitem [ref=f2e747]:
                - generic [ref=f2e753]:
                  - paragraph [ref=f2e754]:
                    - text: Vente en ligne
                    - generic [ref=f2e755]: (crédit)
                  - paragraph [ref=f2e756]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e757]:
                    - time [ref=f2e758]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e759]:
                      - text: · en attente, disponible le
                      - time [ref=f2e760]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f2e761]: + 12 000 F CFA
              - listitem [ref=f2e762]:
                - generic [ref=f2e768]:
                  - paragraph [ref=f2e769]:
                    - text: Vente en ligne
                    - generic [ref=f2e770]: (crédit)
                  - paragraph [ref=f2e771]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e772]:
                    - time [ref=f2e773]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e774]:
                      - text: · en attente, disponible le
                      - time [ref=f2e775]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f2e776]: + 12 000 F CFA
              - listitem [ref=f2e777]:
                - generic [ref=f2e783]:
                  - paragraph [ref=f2e784]:
                    - text: Vente en ligne
                    - generic [ref=f2e785]: (crédit)
                  - paragraph [ref=f2e786]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e787]:
                    - time [ref=f2e788]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e789]:
                      - text: · en attente, disponible le
                      - time [ref=f2e790]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f2e791]: + 6 000 F CFA
              - listitem [ref=f2e792]:
                - generic [ref=f2e798]:
                  - paragraph [ref=f2e799]:
                    - text: Vente en ligne
                    - generic [ref=f2e800]: (crédit)
                  - paragraph [ref=f2e801]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e802]:
                    - time [ref=f2e803]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e804]:
                      - text: · en attente, disponible le
                      - time [ref=f2e805]: ven. 18 déc. 2026 à 23:30
                - generic [ref=f2e806]: + 12 000 F CFA
              - listitem [ref=f2e807]:
                - generic [ref=f2e813]:
                  - paragraph [ref=f2e814]:
                    - text: Vente en ligne
                    - generic [ref=f2e815]: (crédit)
                  - paragraph [ref=f2e816]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e817]:
                    - time [ref=f2e818]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e819]:
                      - text: · en attente, disponible le
                      - time [ref=f2e820]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e821]: + 12 000 F CFA
              - listitem [ref=f2e822]:
                - generic [ref=f2e828]:
                  - paragraph [ref=f2e829]:
                    - text: Vente en ligne
                    - generic [ref=f2e830]: (crédit)
                  - paragraph [ref=f2e831]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e832]:
                    - time [ref=f2e833]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e834]:
                      - text: · en attente, disponible le
                      - time [ref=f2e835]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e836]: + 24 000 F CFA
              - listitem [ref=f2e837]:
                - generic [ref=f2e843]:
                  - paragraph [ref=f2e844]:
                    - text: Vente en ligne
                    - generic [ref=f2e845]: (crédit)
                  - paragraph [ref=f2e846]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e847]:
                    - time [ref=f2e848]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e849]:
                      - text: · en attente, disponible le
                      - time [ref=f2e850]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e851]: + 12 000 F CFA
              - listitem [ref=f2e852]:
                - generic [ref=f2e858]:
                  - paragraph [ref=f2e859]:
                    - text: Vente en ligne
                    - generic [ref=f2e860]: (crédit)
                  - paragraph [ref=f2e861]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e862]:
                    - time [ref=f2e863]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e864]:
                      - text: · en attente, disponible le
                      - time [ref=f2e865]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e866]: + 12 000 F CFA
              - listitem [ref=f2e867]:
                - generic [ref=f2e873]:
                  - paragraph [ref=f2e874]:
                    - text: Vente en ligne
                    - generic [ref=f2e875]: (crédit)
                  - paragraph [ref=f2e876]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e877]:
                    - time [ref=f2e878]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e879]:
                      - text: · en attente, disponible le
                      - time [ref=f2e880]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e881]: + 24 000 F CFA
              - listitem [ref=f2e882]:
                - generic [ref=f2e888]:
                  - paragraph [ref=f2e889]:
                    - text: Vente en ligne
                    - generic [ref=f2e890]: (crédit)
                  - paragraph [ref=f2e891]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e892]:
                    - time [ref=f2e893]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e894]:
                      - text: · en attente, disponible le
                      - time [ref=f2e895]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e896]: + 12 000 F CFA
              - listitem [ref=f2e897]:
                - generic [ref=f2e903]:
                  - paragraph [ref=f2e904]:
                    - text: Vente en ligne
                    - generic [ref=f2e905]: (crédit)
                  - paragraph [ref=f2e906]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e907]:
                    - time [ref=f2e908]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e909]:
                      - text: · en attente, disponible le
                      - time [ref=f2e910]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e911]: + 7 500 F CFA
              - listitem [ref=f2e912]:
                - generic [ref=f2e918]:
                  - paragraph [ref=f2e919]:
                    - text: Vente en ligne
                    - generic [ref=f2e920]: (crédit)
                  - paragraph [ref=f2e921]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e922]:
                    - time [ref=f2e923]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e924]:
                      - text: · en attente, disponible le
                      - time [ref=f2e925]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e926]: + 15 000 F CFA
              - listitem [ref=f2e927]:
                - generic [ref=f2e933]:
                  - paragraph [ref=f2e934]:
                    - text: Vente en ligne
                    - generic [ref=f2e935]: (crédit)
                  - paragraph [ref=f2e936]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e937]:
                    - time [ref=f2e938]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e939]:
                      - text: · en attente, disponible le
                      - time [ref=f2e940]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e941]: + 7 500 F CFA
              - listitem [ref=f2e942]:
                - generic [ref=f2e948]:
                  - paragraph [ref=f2e949]:
                    - text: Vente en ligne
                    - generic [ref=f2e950]: (crédit)
                  - paragraph [ref=f2e951]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e952]:
                    - time [ref=f2e953]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e954]:
                      - text: · en attente, disponible le
                      - time [ref=f2e955]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e956]: + 22 500 F CFA
              - listitem [ref=f2e957]:
                - generic [ref=f2e963]:
                  - paragraph [ref=f2e964]:
                    - text: Vente en ligne
                    - generic [ref=f2e965]: (crédit)
                  - paragraph [ref=f2e966]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e967]:
                    - time [ref=f2e968]: dim. 29 nov. 2026 à 21:54
                    - generic [ref=f2e969]:
                      - text: · en attente, disponible le
                      - time [ref=f2e970]: lun. 14 déc. 2026 à 00:00
                - generic [ref=f2e971]: + 15 000 F CFA
  - alert [ref=f2e972]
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
      |                                                                                        ^ Error: contrôles responsive de org-finance (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```