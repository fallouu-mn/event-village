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
              - heading "Finances" [level=1] [ref=f2e140]
              - paragraph [ref=f2e141]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f2e142]:
              - link "Statistiques de ventes" [ref=f2e143] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f2e148] [cursor=pointer]
          - region [ref=f2e156]:
            - heading "Soldes" [level=2] [ref=f2e157]
            - generic [ref=f2e158]:
              - paragraph [ref=f2e159]: Disponible au retrait
              - paragraph [ref=f2e160]: 0 F CFA
              - paragraph [ref=f2e161]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f2e162]:
              - generic [ref=f2e163]:
                - paragraph [ref=f2e165]: En attente
                - paragraph [ref=f2e170]: 1 329 500 F CFA
                - paragraph [ref=f2e171]: "Prochaine disponibilité : mer. 16 déc. 2026 à 03:07."
              - generic [ref=f2e172]:
                - paragraph [ref=f2e174]: Retraits en cours
                - paragraph [ref=f2e179]: 0 F CFA
                - paragraph [ref=f2e180]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f2e181]:
                - paragraph [ref=f2e183]: À compenser
                - paragraph [ref=f2e188]: 0 F CFA
                - paragraph [ref=f2e189]: Aucune somme à compenser.
          - region [ref=f2e190]:
            - generic [ref=f2e191]:
              - heading "Demander un retrait" [level=2] [ref=f2e192]
              - paragraph [ref=f2e196]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f2e197]:
              - listitem [ref=f2e198]:
                - generic [aria-hidden] [ref=f2e199]: "1"
                - generic [ref=f2e200]: Demande
              - listitem [ref=f2e202]:
                - generic [aria-hidden] [ref=f2e203]: "2"
                - generic [ref=f2e204]: Code SMS
              - listitem [ref=f2e206]:
                - generic [aria-hidden] [ref=f2e207]: "3"
                - generic [ref=f2e208]: Suivi
            - generic [ref=f2e209]:
              - group "Recevoir sur" [ref=f2e210]:
                - generic [ref=f2e211]: Recevoir sur *
                - generic [ref=f2e212]:
                  - generic [ref=f2e213] [cursor=pointer]:
                    - radio "Wave" [ref=f2e214]
                    - generic [ref=f2e215]: Wave
                  - generic [ref=f2e218] [cursor=pointer]:
                    - radio "Orange Money" [ref=f2e219]
                    - generic [ref=f2e220]: Orange Money
              - generic [ref=f2e223]:
                - generic [ref=f2e225]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f2e226]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f2e227]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f2e228]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f2e229]:
                - generic [ref=f2e231]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f2e232]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f2e233]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f2e234]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f2e235]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f2e236]
          - region [ref=f2e242]:
            - generic [ref=f2e243]:
              - heading "Mes retraits" [level=2] [ref=f2e244]
              - paragraph [ref=f2e245]: Vos 20 dernières demandes.
            - generic [ref=f2e246]:
              - heading "Aucun retrait" [level=3] [ref=f2e251]
              - paragraph [ref=f2e252]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f2e253]:
            - generic [ref=f2e254]:
              - heading "Historique du compte" [level=2] [ref=f2e255]
              - paragraph [ref=f2e256]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f2e257]:
              - listitem [ref=f2e258]:
                - generic [ref=f2e264]:
                  - paragraph [ref=f2e265]:
                    - text: Vente en ligne
                    - generic [ref=f2e266]: (crédit)
                  - paragraph [ref=f2e267]:
                    - time [ref=f2e268]: lun. 14 déc. 2026 à 02:46
                    - generic [ref=f2e269]:
                      - text: · en attente, disponible le
                      - time [ref=f2e270]: mer. 16 déc. 2026 à 03:07
                - generic [ref=f2e271]: + 4 500 F CFA
              - listitem [ref=f2e272]:
                - generic [ref=f2e278]:
                  - paragraph [ref=f2e279]:
                    - text: Vente en ligne
                    - generic [ref=f2e280]: (crédit)
                  - paragraph [ref=f2e281]:
                    - time [ref=f2e282]: lun. 14 déc. 2026 à 02:46
                    - generic [ref=f2e283]:
                      - text: · en attente, disponible le
                      - time [ref=f2e284]: mer. 16 déc. 2026 à 03:07
                - generic [ref=f2e285]: + 5 500 F CFA
              - listitem [ref=f2e286]:
                - generic [ref=f2e292]:
                  - paragraph [ref=f2e293]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e294]: (débit)
                  - paragraph [ref=f2e295]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e296]:
                    - time [ref=f2e297]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e298]: − 15 000 F CFA
              - listitem [ref=f2e299]:
                - generic [ref=f2e305]:
                  - paragraph [ref=f2e306]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e307]: (débit)
                  - paragraph [ref=f2e308]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e309]:
                    - time [ref=f2e310]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e311]: − 15 000 F CFA
              - listitem [ref=f2e312]:
                - generic [ref=f2e318]:
                  - paragraph [ref=f2e319]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e320]: (débit)
                  - paragraph [ref=f2e321]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e322]:
                    - time [ref=f2e323]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e324]: − 15 000 F CFA
              - listitem [ref=f2e325]:
                - generic [ref=f2e331]:
                  - paragraph [ref=f2e332]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e333]: (débit)
                  - paragraph [ref=f2e334]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e335]:
                    - time [ref=f2e336]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e337]: − 18 000 F CFA
              - listitem [ref=f2e338]:
                - generic [ref=f2e344]:
                  - paragraph [ref=f2e345]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e346]: (débit)
                  - paragraph [ref=f2e347]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e348]:
                    - time [ref=f2e349]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e350]: − 30 000 F CFA
              - listitem [ref=f2e351]:
                - generic [ref=f2e357]:
                  - paragraph [ref=f2e358]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e359]: (débit)
                  - paragraph [ref=f2e360]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e361]:
                    - time [ref=f2e362]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e363]: − 9 000 F CFA
              - listitem [ref=f2e364]:
                - generic [ref=f2e370]:
                  - paragraph [ref=f2e371]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e372]: (débit)
                  - paragraph [ref=f2e373]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e374]:
                    - time [ref=f2e375]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e376]: − 9 000 F CFA
              - listitem [ref=f2e377]:
                - generic [ref=f2e383]:
                  - paragraph [ref=f2e384]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e385]: (débit)
                  - paragraph [ref=f2e386]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e387]:
                    - time [ref=f2e388]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e389]: − 30 000 F CFA
              - listitem [ref=f2e390]:
                - generic [ref=f2e396]:
                  - paragraph [ref=f2e397]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e398]: (débit)
                  - paragraph [ref=f2e399]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e400]:
                    - time [ref=f2e401]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f2e402]: − 9 000 F CFA
              - listitem [ref=f2e403]:
                - generic [ref=f2e409]:
                  - paragraph [ref=f2e410]:
                    - text: Vente en ligne
                    - generic [ref=f2e411]: (crédit)
                  - paragraph [ref=f2e412]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f2e413]:
                    - time [ref=f2e414]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e415]:
                      - text: · en attente, disponible le
                      - time [ref=f2e416]: jeu. 17 déc. 2026 à 02:45
                - generic [ref=f2e417]: + 6 000 F CFA
              - listitem [ref=f2e418]:
                - generic [ref=f2e424]:
                  - paragraph [ref=f2e425]:
                    - text: Vente en ligne
                    - generic [ref=f2e426]: (crédit)
                  - paragraph [ref=f2e427]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e428]:
                    - time [ref=f2e429]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e430]:
                      - text: · en attente, disponible le
                      - time [ref=f2e431]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e432]: + 75 000 F CFA
              - listitem [ref=f2e433]:
                - generic [ref=f2e439]:
                  - paragraph [ref=f2e440]:
                    - text: Vente en ligne
                    - generic [ref=f2e441]: (crédit)
                  - paragraph [ref=f2e442]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e443]:
                    - time [ref=f2e444]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e445]:
                      - text: · en attente, disponible le
                      - time [ref=f2e446]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e447]: + 75 000 F CFA
              - listitem [ref=f2e448]:
                - generic [ref=f2e454]:
                  - paragraph [ref=f2e455]:
                    - text: Vente en ligne
                    - generic [ref=f2e456]: (crédit)
                  - paragraph [ref=f2e457]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e458]:
                    - time [ref=f2e459]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e460]:
                      - text: · en attente, disponible le
                      - time [ref=f2e461]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e462]: + 75 000 F CFA
              - listitem [ref=f2e463]:
                - generic [ref=f2e469]:
                  - paragraph [ref=f2e470]:
                    - text: Vente en ligne
                    - generic [ref=f2e471]: (crédit)
                  - paragraph [ref=f2e472]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e473]:
                    - time [ref=f2e474]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e475]:
                      - text: · en attente, disponible le
                      - time [ref=f2e476]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e477]: + 37 500 F CFA
              - listitem [ref=f2e478]:
                - generic [ref=f2e484]:
                  - paragraph [ref=f2e485]:
                    - text: Vente en ligne
                    - generic [ref=f2e486]: (crédit)
                  - paragraph [ref=f2e487]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e488]:
                    - time [ref=f2e489]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e490]:
                      - text: · en attente, disponible le
                      - time [ref=f2e491]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e492]: + 37 500 F CFA
              - listitem [ref=f2e493]:
                - generic [ref=f2e499]:
                  - paragraph [ref=f2e500]:
                    - text: Vente en ligne
                    - generic [ref=f2e501]: (crédit)
                  - paragraph [ref=f2e502]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e503]:
                    - time [ref=f2e504]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e505]:
                      - text: · en attente, disponible le
                      - time [ref=f2e506]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e507]: + 15 000 F CFA
              - listitem [ref=f2e508]:
                - generic [ref=f2e514]:
                  - paragraph [ref=f2e515]:
                    - text: Vente en ligne
                    - generic [ref=f2e516]: (crédit)
                  - paragraph [ref=f2e517]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e518]:
                    - time [ref=f2e519]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e520]:
                      - text: · en attente, disponible le
                      - time [ref=f2e521]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e522]: + 15 000 F CFA
              - listitem [ref=f2e523]:
                - generic [ref=f2e529]:
                  - paragraph [ref=f2e530]:
                    - text: Vente en ligne
                    - generic [ref=f2e531]: (crédit)
                  - paragraph [ref=f2e532]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e533]:
                    - time [ref=f2e534]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e535]:
                      - text: · en attente, disponible le
                      - time [ref=f2e536]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e537]: + 7 500 F CFA
              - listitem [ref=f2e538]:
                - generic [ref=f2e544]:
                  - paragraph [ref=f2e545]:
                    - text: Vente en ligne
                    - generic [ref=f2e546]: (crédit)
                  - paragraph [ref=f2e547]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f2e548]:
                    - time [ref=f2e549]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e550]:
                      - text: · en attente, disponible le
                      - time [ref=f2e551]: mer. 16 déc. 2026 à 08:30
                - generic [ref=f2e552]: + 10 000 F CFA
              - listitem [ref=f2e553]:
                - generic [ref=f2e559]:
                  - paragraph [ref=f2e560]:
                    - text: Vente en ligne
                    - generic [ref=f2e561]: (crédit)
                  - paragraph [ref=f2e562]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e563]:
                    - time [ref=f2e564]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e565]:
                      - text: · en attente, disponible le
                      - time [ref=f2e566]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e567]: + 30 000 F CFA
              - listitem [ref=f2e568]:
                - generic [ref=f2e574]:
                  - paragraph [ref=f2e575]:
                    - text: Vente en ligne
                    - generic [ref=f2e576]: (crédit)
                  - paragraph [ref=f2e577]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e578]:
                    - time [ref=f2e579]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e580]:
                      - text: · en attente, disponible le
                      - time [ref=f2e581]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e582]: + 15 000 F CFA
              - listitem [ref=f2e583]:
                - generic [ref=f2e589]:
                  - paragraph [ref=f2e590]:
                    - text: Vente en ligne
                    - generic [ref=f2e591]: (crédit)
                  - paragraph [ref=f2e592]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e593]:
                    - time [ref=f2e594]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e595]:
                      - text: · en attente, disponible le
                      - time [ref=f2e596]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e597]: + 15 000 F CFA
              - listitem [ref=f2e598]:
                - generic [ref=f2e604]:
                  - paragraph [ref=f2e605]:
                    - text: Vente en ligne
                    - generic [ref=f2e606]: (crédit)
                  - paragraph [ref=f2e607]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e608]:
                    - time [ref=f2e609]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e610]:
                      - text: · en attente, disponible le
                      - time [ref=f2e611]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e612]: + 30 000 F CFA
              - listitem [ref=f2e613]:
                - generic [ref=f2e619]:
                  - paragraph [ref=f2e620]:
                    - text: Vente en ligne
                    - generic [ref=f2e621]: (crédit)
                  - paragraph [ref=f2e622]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e623]:
                    - time [ref=f2e624]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e625]:
                      - text: · en attente, disponible le
                      - time [ref=f2e626]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e627]: + 15 000 F CFA
              - listitem [ref=f2e628]:
                - generic [ref=f2e634]:
                  - paragraph [ref=f2e635]:
                    - text: Vente en ligne
                    - generic [ref=f2e636]: (crédit)
                  - paragraph [ref=f2e637]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e638]:
                    - time [ref=f2e639]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e640]:
                      - text: · en attente, disponible le
                      - time [ref=f2e641]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f2e642]: + 30 000 F CFA
              - listitem [ref=f2e643]:
                - generic [ref=f2e649]:
                  - paragraph [ref=f2e650]:
                    - text: Vente en ligne
                    - generic [ref=f2e651]: (crédit)
                  - paragraph [ref=f2e652]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e653]:
                    - time [ref=f2e654]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e655]:
                      - text: · en attente, disponible le
                      - time [ref=f2e656]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e657]: + 9 000 F CFA
              - listitem [ref=f2e658]:
                - generic [ref=f2e664]:
                  - paragraph [ref=f2e665]:
                    - text: Vente en ligne
                    - generic [ref=f2e666]: (crédit)
                  - paragraph [ref=f2e667]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e668]:
                    - time [ref=f2e669]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e670]:
                      - text: · en attente, disponible le
                      - time [ref=f2e671]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e672]: + 9 000 F CFA
              - listitem [ref=f2e673]:
                - generic [ref=f2e679]:
                  - paragraph [ref=f2e680]:
                    - text: Vente en ligne
                    - generic [ref=f2e681]: (crédit)
                  - paragraph [ref=f2e682]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e683]:
                    - time [ref=f2e684]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e685]:
                      - text: · en attente, disponible le
                      - time [ref=f2e686]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e687]: + 18 000 F CFA
              - listitem [ref=f2e688]:
                - generic [ref=f2e694]:
                  - paragraph [ref=f2e695]:
                    - text: Vente en ligne
                    - generic [ref=f2e696]: (crédit)
                  - paragraph [ref=f2e697]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e698]:
                    - time [ref=f2e699]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e700]:
                      - text: · en attente, disponible le
                      - time [ref=f2e701]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e702]: + 9 000 F CFA
              - listitem [ref=f2e703]:
                - generic [ref=f2e709]:
                  - paragraph [ref=f2e710]:
                    - text: Vente en ligne
                    - generic [ref=f2e711]: (crédit)
                  - paragraph [ref=f2e712]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e713]:
                    - time [ref=f2e714]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e715]:
                      - text: · en attente, disponible le
                      - time [ref=f2e716]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e717]: + 30 000 F CFA
              - listitem [ref=f2e718]:
                - generic [ref=f2e724]:
                  - paragraph [ref=f2e725]:
                    - text: Vente en ligne
                    - generic [ref=f2e726]: (crédit)
                  - paragraph [ref=f2e727]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e728]:
                    - time [ref=f2e729]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e730]:
                      - text: · en attente, disponible le
                      - time [ref=f2e731]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e732]: + 15 000 F CFA
              - listitem [ref=f2e733]:
                - generic [ref=f2e739]:
                  - paragraph [ref=f2e740]:
                    - text: Vente en ligne
                    - generic [ref=f2e741]: (crédit)
                  - paragraph [ref=f2e742]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e743]:
                    - time [ref=f2e744]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e745]:
                      - text: · en attente, disponible le
                      - time [ref=f2e746]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e747]: + 15 000 F CFA
              - listitem [ref=f2e748]:
                - generic [ref=f2e754]:
                  - paragraph [ref=f2e755]:
                    - text: Vente en ligne
                    - generic [ref=f2e756]: (crédit)
                  - paragraph [ref=f2e757]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e758]:
                    - time [ref=f2e759]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e760]:
                      - text: · en attente, disponible le
                      - time [ref=f2e761]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f2e762]: + 30 000 F CFA
              - listitem [ref=f2e763]:
                - generic [ref=f2e769]:
                  - paragraph [ref=f2e770]:
                    - text: Vente en ligne
                    - generic [ref=f2e771]: (crédit)
                  - paragraph [ref=f2e772]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e773]:
                    - time [ref=f2e774]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e775]:
                      - text: · en attente, disponible le
                      - time [ref=f2e776]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f2e777]: + 12 000 F CFA
              - listitem [ref=f2e778]:
                - generic [ref=f2e784]:
                  - paragraph [ref=f2e785]:
                    - text: Vente en ligne
                    - generic [ref=f2e786]: (crédit)
                  - paragraph [ref=f2e787]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e788]:
                    - time [ref=f2e789]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e790]:
                      - text: · en attente, disponible le
                      - time [ref=f2e791]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f2e792]: + 12 000 F CFA
              - listitem [ref=f2e793]:
                - generic [ref=f2e799]:
                  - paragraph [ref=f2e800]:
                    - text: Vente en ligne
                    - generic [ref=f2e801]: (crédit)
                  - paragraph [ref=f2e802]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e803]:
                    - time [ref=f2e804]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e805]:
                      - text: · en attente, disponible le
                      - time [ref=f2e806]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f2e807]: + 6 000 F CFA
              - listitem [ref=f2e808]:
                - generic [ref=f2e814]:
                  - paragraph [ref=f2e815]:
                    - text: Vente en ligne
                    - generic [ref=f2e816]: (crédit)
                  - paragraph [ref=f2e817]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e818]:
                    - time [ref=f2e819]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e820]:
                      - text: · en attente, disponible le
                      - time [ref=f2e821]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f2e822]: + 12 000 F CFA
              - listitem [ref=f2e823]:
                - generic [ref=f2e829]:
                  - paragraph [ref=f2e830]:
                    - text: Vente en ligne
                    - generic [ref=f2e831]: (crédit)
                  - paragraph [ref=f2e832]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e833]:
                    - time [ref=f2e834]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e835]:
                      - text: · en attente, disponible le
                      - time [ref=f2e836]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e837]: + 12 000 F CFA
              - listitem [ref=f2e838]:
                - generic [ref=f2e844]:
                  - paragraph [ref=f2e845]:
                    - text: Vente en ligne
                    - generic [ref=f2e846]: (crédit)
                  - paragraph [ref=f2e847]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e848]:
                    - time [ref=f2e849]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e850]:
                      - text: · en attente, disponible le
                      - time [ref=f2e851]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e852]: + 24 000 F CFA
              - listitem [ref=f2e853]:
                - generic [ref=f2e859]:
                  - paragraph [ref=f2e860]:
                    - text: Vente en ligne
                    - generic [ref=f2e861]: (crédit)
                  - paragraph [ref=f2e862]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e863]:
                    - time [ref=f2e864]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e865]:
                      - text: · en attente, disponible le
                      - time [ref=f2e866]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e867]: + 12 000 F CFA
              - listitem [ref=f2e868]:
                - generic [ref=f2e874]:
                  - paragraph [ref=f2e875]:
                    - text: Vente en ligne
                    - generic [ref=f2e876]: (crédit)
                  - paragraph [ref=f2e877]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e878]:
                    - time [ref=f2e879]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e880]:
                      - text: · en attente, disponible le
                      - time [ref=f2e881]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e882]: + 12 000 F CFA
              - listitem [ref=f2e883]:
                - generic [ref=f2e889]:
                  - paragraph [ref=f2e890]:
                    - text: Vente en ligne
                    - generic [ref=f2e891]: (crédit)
                  - paragraph [ref=f2e892]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e893]:
                    - time [ref=f2e894]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e895]:
                      - text: · en attente, disponible le
                      - time [ref=f2e896]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e897]: + 24 000 F CFA
              - listitem [ref=f2e898]:
                - generic [ref=f2e904]:
                  - paragraph [ref=f2e905]:
                    - text: Vente en ligne
                    - generic [ref=f2e906]: (crédit)
                  - paragraph [ref=f2e907]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e908]:
                    - time [ref=f2e909]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e910]:
                      - text: · en attente, disponible le
                      - time [ref=f2e911]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e912]: + 12 000 F CFA
              - listitem [ref=f2e913]:
                - generic [ref=f2e919]:
                  - paragraph [ref=f2e920]:
                    - text: Vente en ligne
                    - generic [ref=f2e921]: (crédit)
                  - paragraph [ref=f2e922]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e923]:
                    - time [ref=f2e924]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e925]:
                      - text: · en attente, disponible le
                      - time [ref=f2e926]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e927]: + 7 500 F CFA
              - listitem [ref=f2e928]:
                - generic [ref=f2e934]:
                  - paragraph [ref=f2e935]:
                    - text: Vente en ligne
                    - generic [ref=f2e936]: (crédit)
                  - paragraph [ref=f2e937]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e938]:
                    - time [ref=f2e939]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e940]:
                      - text: · en attente, disponible le
                      - time [ref=f2e941]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e942]: + 15 000 F CFA
              - listitem [ref=f2e943]:
                - generic [ref=f2e949]:
                  - paragraph [ref=f2e950]:
                    - text: Vente en ligne
                    - generic [ref=f2e951]: (crédit)
                  - paragraph [ref=f2e952]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e953]:
                    - time [ref=f2e954]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e955]:
                      - text: · en attente, disponible le
                      - time [ref=f2e956]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e957]: + 7 500 F CFA
              - listitem [ref=f2e958]:
                - generic [ref=f2e964]:
                  - paragraph [ref=f2e965]:
                    - text: Vente en ligne
                    - generic [ref=f2e966]: (crédit)
                  - paragraph [ref=f2e967]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e968]:
                    - time [ref=f2e969]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e970]:
                      - text: · en attente, disponible le
                      - time [ref=f2e971]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e972]: + 22 500 F CFA
              - listitem [ref=f2e973]:
                - generic [ref=f2e979]:
                  - paragraph [ref=f2e980]:
                    - text: Vente en ligne
                    - generic [ref=f2e981]: (crédit)
                  - paragraph [ref=f2e982]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e983]:
                    - time [ref=f2e984]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f2e985]:
                      - text: · en attente, disponible le
                      - time [ref=f2e986]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f2e987]: + 15 000 F CFA
  - alert [ref=f2e988]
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
      |                                                                                        ^ Error: contrôles responsive de org-finance (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```