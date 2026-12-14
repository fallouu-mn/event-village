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
              - heading "Finances" [level=1] [ref=f5e140]
              - paragraph [ref=f5e141]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f5e142]:
              - link "Statistiques de ventes" [ref=f5e143] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f5e148] [cursor=pointer]
          - region [ref=f5e156]:
            - heading "Soldes" [level=2] [ref=f5e157]
            - generic [ref=f5e158]:
              - paragraph [ref=f5e159]: Disponible au retrait
              - paragraph [ref=f5e160]: 0 F CFA
              - paragraph [ref=f5e161]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f5e162]:
              - generic [ref=f5e163]:
                - paragraph [ref=f5e165]: En attente
                - paragraph [ref=f5e170]: 1 329 500 F CFA
                - paragraph [ref=f5e171]: "Prochaine disponibilité : mer. 16 déc. 2026 à 03:07."
              - generic [ref=f5e172]:
                - paragraph [ref=f5e174]: Retraits en cours
                - paragraph [ref=f5e179]: 0 F CFA
                - paragraph [ref=f5e180]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f5e181]:
                - paragraph [ref=f5e183]: À compenser
                - paragraph [ref=f5e188]: 0 F CFA
                - paragraph [ref=f5e189]: Aucune somme à compenser.
          - region [ref=f5e190]:
            - generic [ref=f5e191]:
              - heading "Demander un retrait" [level=2] [ref=f5e192]
              - paragraph [ref=f5e196]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f5e197]:
              - listitem [ref=f5e198]:
                - generic [aria-hidden] [ref=f5e199]: "1"
                - generic [ref=f5e200]: Demande
              - listitem [ref=f5e202]:
                - generic [aria-hidden] [ref=f5e203]: "2"
                - generic [ref=f5e204]: Code SMS
              - listitem [ref=f5e206]:
                - generic [aria-hidden] [ref=f5e207]: "3"
                - generic [ref=f5e208]: Suivi
            - generic [ref=f5e209]:
              - group "Recevoir sur" [ref=f5e210]:
                - generic [ref=f5e211]: Recevoir sur *
                - generic [ref=f5e212]:
                  - generic [ref=f5e213] [cursor=pointer]:
                    - radio "Wave" [ref=f5e214]
                    - generic [ref=f5e215]: Wave
                  - generic [ref=f5e218] [cursor=pointer]:
                    - radio "Orange Money" [ref=f5e219]
                    - generic [ref=f5e220]: Orange Money
              - generic [ref=f5e223]:
                - generic [ref=f5e225]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f5e226]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f5e227]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f5e228]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f5e229]:
                - generic [ref=f5e231]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f5e232]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f5e233]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f5e234]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f5e235]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f5e236]
          - region [ref=f5e242]:
            - generic [ref=f5e243]:
              - heading "Mes retraits" [level=2] [ref=f5e244]
              - paragraph [ref=f5e245]: Vos 20 dernières demandes.
            - generic [ref=f5e246]:
              - heading "Aucun retrait" [level=3] [ref=f5e251]
              - paragraph [ref=f5e252]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f5e253]:
            - generic [ref=f5e254]:
              - heading "Historique du compte" [level=2] [ref=f5e255]
              - paragraph [ref=f5e256]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f5e257]:
              - listitem [ref=f5e258]:
                - generic [ref=f5e264]:
                  - paragraph [ref=f5e265]:
                    - text: Vente en ligne
                    - generic [ref=f5e266]: (crédit)
                  - paragraph [ref=f5e267]:
                    - time [ref=f5e268]: lun. 14 déc. 2026 à 02:46
                    - generic [ref=f5e269]:
                      - text: · en attente, disponible le
                      - time [ref=f5e270]: mer. 16 déc. 2026 à 03:07
                - generic [ref=f5e271]: + 4 500 F CFA
              - listitem [ref=f5e272]:
                - generic [ref=f5e278]:
                  - paragraph [ref=f5e279]:
                    - text: Vente en ligne
                    - generic [ref=f5e280]: (crédit)
                  - paragraph [ref=f5e281]:
                    - time [ref=f5e282]: lun. 14 déc. 2026 à 02:46
                    - generic [ref=f5e283]:
                      - text: · en attente, disponible le
                      - time [ref=f5e284]: mer. 16 déc. 2026 à 03:07
                - generic [ref=f5e285]: + 5 500 F CFA
              - listitem [ref=f5e286]:
                - generic [ref=f5e292]:
                  - paragraph [ref=f5e293]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e294]: (débit)
                  - paragraph [ref=f5e295]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e296]:
                    - time [ref=f5e297]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e298]: − 15 000 F CFA
              - listitem [ref=f5e299]:
                - generic [ref=f5e305]:
                  - paragraph [ref=f5e306]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e307]: (débit)
                  - paragraph [ref=f5e308]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e309]:
                    - time [ref=f5e310]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e311]: − 15 000 F CFA
              - listitem [ref=f5e312]:
                - generic [ref=f5e318]:
                  - paragraph [ref=f5e319]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e320]: (débit)
                  - paragraph [ref=f5e321]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e322]:
                    - time [ref=f5e323]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e324]: − 15 000 F CFA
              - listitem [ref=f5e325]:
                - generic [ref=f5e331]:
                  - paragraph [ref=f5e332]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e333]: (débit)
                  - paragraph [ref=f5e334]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e335]:
                    - time [ref=f5e336]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e337]: − 18 000 F CFA
              - listitem [ref=f5e338]:
                - generic [ref=f5e344]:
                  - paragraph [ref=f5e345]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e346]: (débit)
                  - paragraph [ref=f5e347]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e348]:
                    - time [ref=f5e349]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e350]: − 30 000 F CFA
              - listitem [ref=f5e351]:
                - generic [ref=f5e357]:
                  - paragraph [ref=f5e358]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e359]: (débit)
                  - paragraph [ref=f5e360]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e361]:
                    - time [ref=f5e362]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e363]: − 9 000 F CFA
              - listitem [ref=f5e364]:
                - generic [ref=f5e370]:
                  - paragraph [ref=f5e371]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e372]: (débit)
                  - paragraph [ref=f5e373]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e374]:
                    - time [ref=f5e375]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e376]: − 9 000 F CFA
              - listitem [ref=f5e377]:
                - generic [ref=f5e383]:
                  - paragraph [ref=f5e384]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e385]: (débit)
                  - paragraph [ref=f5e386]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e387]:
                    - time [ref=f5e388]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e389]: − 30 000 F CFA
              - listitem [ref=f5e390]:
                - generic [ref=f5e396]:
                  - paragraph [ref=f5e397]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e398]: (débit)
                  - paragraph [ref=f5e399]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e400]:
                    - time [ref=f5e401]: lun. 14 déc. 2026 à 02:38
                - generic [ref=f5e402]: − 9 000 F CFA
              - listitem [ref=f5e403]:
                - generic [ref=f5e409]:
                  - paragraph [ref=f5e410]:
                    - text: Vente en ligne
                    - generic [ref=f5e411]: (crédit)
                  - paragraph [ref=f5e412]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f5e413]:
                    - time [ref=f5e414]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e415]:
                      - text: · en attente, disponible le
                      - time [ref=f5e416]: jeu. 17 déc. 2026 à 02:45
                - generic [ref=f5e417]: + 6 000 F CFA
              - listitem [ref=f5e418]:
                - generic [ref=f5e424]:
                  - paragraph [ref=f5e425]:
                    - text: Vente en ligne
                    - generic [ref=f5e426]: (crédit)
                  - paragraph [ref=f5e427]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e428]:
                    - time [ref=f5e429]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e430]:
                      - text: · en attente, disponible le
                      - time [ref=f5e431]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e432]: + 75 000 F CFA
              - listitem [ref=f5e433]:
                - generic [ref=f5e439]:
                  - paragraph [ref=f5e440]:
                    - text: Vente en ligne
                    - generic [ref=f5e441]: (crédit)
                  - paragraph [ref=f5e442]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e443]:
                    - time [ref=f5e444]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e445]:
                      - text: · en attente, disponible le
                      - time [ref=f5e446]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e447]: + 75 000 F CFA
              - listitem [ref=f5e448]:
                - generic [ref=f5e454]:
                  - paragraph [ref=f5e455]:
                    - text: Vente en ligne
                    - generic [ref=f5e456]: (crédit)
                  - paragraph [ref=f5e457]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e458]:
                    - time [ref=f5e459]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e460]:
                      - text: · en attente, disponible le
                      - time [ref=f5e461]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e462]: + 75 000 F CFA
              - listitem [ref=f5e463]:
                - generic [ref=f5e469]:
                  - paragraph [ref=f5e470]:
                    - text: Vente en ligne
                    - generic [ref=f5e471]: (crédit)
                  - paragraph [ref=f5e472]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e473]:
                    - time [ref=f5e474]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e475]:
                      - text: · en attente, disponible le
                      - time [ref=f5e476]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e477]: + 37 500 F CFA
              - listitem [ref=f5e478]:
                - generic [ref=f5e484]:
                  - paragraph [ref=f5e485]:
                    - text: Vente en ligne
                    - generic [ref=f5e486]: (crédit)
                  - paragraph [ref=f5e487]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e488]:
                    - time [ref=f5e489]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e490]:
                      - text: · en attente, disponible le
                      - time [ref=f5e491]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e492]: + 37 500 F CFA
              - listitem [ref=f5e493]:
                - generic [ref=f5e499]:
                  - paragraph [ref=f5e500]:
                    - text: Vente en ligne
                    - generic [ref=f5e501]: (crédit)
                  - paragraph [ref=f5e502]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e503]:
                    - time [ref=f5e504]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e505]:
                      - text: · en attente, disponible le
                      - time [ref=f5e506]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e507]: + 15 000 F CFA
              - listitem [ref=f5e508]:
                - generic [ref=f5e514]:
                  - paragraph [ref=f5e515]:
                    - text: Vente en ligne
                    - generic [ref=f5e516]: (crédit)
                  - paragraph [ref=f5e517]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e518]:
                    - time [ref=f5e519]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e520]:
                      - text: · en attente, disponible le
                      - time [ref=f5e521]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e522]: + 15 000 F CFA
              - listitem [ref=f5e523]:
                - generic [ref=f5e529]:
                  - paragraph [ref=f5e530]:
                    - text: Vente en ligne
                    - generic [ref=f5e531]: (crédit)
                  - paragraph [ref=f5e532]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e533]:
                    - time [ref=f5e534]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e535]:
                      - text: · en attente, disponible le
                      - time [ref=f5e536]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e537]: + 7 500 F CFA
              - listitem [ref=f5e538]:
                - generic [ref=f5e544]:
                  - paragraph [ref=f5e545]:
                    - text: Vente en ligne
                    - generic [ref=f5e546]: (crédit)
                  - paragraph [ref=f5e547]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f5e548]:
                    - time [ref=f5e549]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e550]:
                      - text: · en attente, disponible le
                      - time [ref=f5e551]: mer. 16 déc. 2026 à 08:30
                - generic [ref=f5e552]: + 10 000 F CFA
              - listitem [ref=f5e553]:
                - generic [ref=f5e559]:
                  - paragraph [ref=f5e560]:
                    - text: Vente en ligne
                    - generic [ref=f5e561]: (crédit)
                  - paragraph [ref=f5e562]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e563]:
                    - time [ref=f5e564]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e565]:
                      - text: · en attente, disponible le
                      - time [ref=f5e566]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e567]: + 30 000 F CFA
              - listitem [ref=f5e568]:
                - generic [ref=f5e574]:
                  - paragraph [ref=f5e575]:
                    - text: Vente en ligne
                    - generic [ref=f5e576]: (crédit)
                  - paragraph [ref=f5e577]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e578]:
                    - time [ref=f5e579]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e580]:
                      - text: · en attente, disponible le
                      - time [ref=f5e581]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e582]: + 15 000 F CFA
              - listitem [ref=f5e583]:
                - generic [ref=f5e589]:
                  - paragraph [ref=f5e590]:
                    - text: Vente en ligne
                    - generic [ref=f5e591]: (crédit)
                  - paragraph [ref=f5e592]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e593]:
                    - time [ref=f5e594]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e595]:
                      - text: · en attente, disponible le
                      - time [ref=f5e596]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e597]: + 15 000 F CFA
              - listitem [ref=f5e598]:
                - generic [ref=f5e604]:
                  - paragraph [ref=f5e605]:
                    - text: Vente en ligne
                    - generic [ref=f5e606]: (crédit)
                  - paragraph [ref=f5e607]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e608]:
                    - time [ref=f5e609]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e610]:
                      - text: · en attente, disponible le
                      - time [ref=f5e611]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e612]: + 30 000 F CFA
              - listitem [ref=f5e613]:
                - generic [ref=f5e619]:
                  - paragraph [ref=f5e620]:
                    - text: Vente en ligne
                    - generic [ref=f5e621]: (crédit)
                  - paragraph [ref=f5e622]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e623]:
                    - time [ref=f5e624]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e625]:
                      - text: · en attente, disponible le
                      - time [ref=f5e626]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e627]: + 15 000 F CFA
              - listitem [ref=f5e628]:
                - generic [ref=f5e634]:
                  - paragraph [ref=f5e635]:
                    - text: Vente en ligne
                    - generic [ref=f5e636]: (crédit)
                  - paragraph [ref=f5e637]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e638]:
                    - time [ref=f5e639]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e640]:
                      - text: · en attente, disponible le
                      - time [ref=f5e641]: mer. 16 déc. 2026 à 08:45
                - generic [ref=f5e642]: + 30 000 F CFA
              - listitem [ref=f5e643]:
                - generic [ref=f5e649]:
                  - paragraph [ref=f5e650]:
                    - text: Vente en ligne
                    - generic [ref=f5e651]: (crédit)
                  - paragraph [ref=f5e652]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e653]:
                    - time [ref=f5e654]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e655]:
                      - text: · en attente, disponible le
                      - time [ref=f5e656]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e657]: + 9 000 F CFA
              - listitem [ref=f5e658]:
                - generic [ref=f5e664]:
                  - paragraph [ref=f5e665]:
                    - text: Vente en ligne
                    - generic [ref=f5e666]: (crédit)
                  - paragraph [ref=f5e667]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e668]:
                    - time [ref=f5e669]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e670]:
                      - text: · en attente, disponible le
                      - time [ref=f5e671]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e672]: + 9 000 F CFA
              - listitem [ref=f5e673]:
                - generic [ref=f5e679]:
                  - paragraph [ref=f5e680]:
                    - text: Vente en ligne
                    - generic [ref=f5e681]: (crédit)
                  - paragraph [ref=f5e682]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e683]:
                    - time [ref=f5e684]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e685]:
                      - text: · en attente, disponible le
                      - time [ref=f5e686]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e687]: + 18 000 F CFA
              - listitem [ref=f5e688]:
                - generic [ref=f5e694]:
                  - paragraph [ref=f5e695]:
                    - text: Vente en ligne
                    - generic [ref=f5e696]: (crédit)
                  - paragraph [ref=f5e697]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e698]:
                    - time [ref=f5e699]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e700]:
                      - text: · en attente, disponible le
                      - time [ref=f5e701]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e702]: + 9 000 F CFA
              - listitem [ref=f5e703]:
                - generic [ref=f5e709]:
                  - paragraph [ref=f5e710]:
                    - text: Vente en ligne
                    - generic [ref=f5e711]: (crédit)
                  - paragraph [ref=f5e712]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e713]:
                    - time [ref=f5e714]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e715]:
                      - text: · en attente, disponible le
                      - time [ref=f5e716]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e717]: + 30 000 F CFA
              - listitem [ref=f5e718]:
                - generic [ref=f5e724]:
                  - paragraph [ref=f5e725]:
                    - text: Vente en ligne
                    - generic [ref=f5e726]: (crédit)
                  - paragraph [ref=f5e727]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e728]:
                    - time [ref=f5e729]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e730]:
                      - text: · en attente, disponible le
                      - time [ref=f5e731]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e732]: + 15 000 F CFA
              - listitem [ref=f5e733]:
                - generic [ref=f5e739]:
                  - paragraph [ref=f5e740]:
                    - text: Vente en ligne
                    - generic [ref=f5e741]: (crédit)
                  - paragraph [ref=f5e742]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e743]:
                    - time [ref=f5e744]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e745]:
                      - text: · en attente, disponible le
                      - time [ref=f5e746]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e747]: + 15 000 F CFA
              - listitem [ref=f5e748]:
                - generic [ref=f5e754]:
                  - paragraph [ref=f5e755]:
                    - text: Vente en ligne
                    - generic [ref=f5e756]: (crédit)
                  - paragraph [ref=f5e757]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e758]:
                    - time [ref=f5e759]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e760]:
                      - text: · en attente, disponible le
                      - time [ref=f5e761]: mer. 16 déc. 2026 à 09:45
                - generic [ref=f5e762]: + 30 000 F CFA
              - listitem [ref=f5e763]:
                - generic [ref=f5e769]:
                  - paragraph [ref=f5e770]:
                    - text: Vente en ligne
                    - generic [ref=f5e771]: (crédit)
                  - paragraph [ref=f5e772]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e773]:
                    - time [ref=f5e774]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e775]:
                      - text: · en attente, disponible le
                      - time [ref=f5e776]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f5e777]: + 12 000 F CFA
              - listitem [ref=f5e778]:
                - generic [ref=f5e784]:
                  - paragraph [ref=f5e785]:
                    - text: Vente en ligne
                    - generic [ref=f5e786]: (crédit)
                  - paragraph [ref=f5e787]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e788]:
                    - time [ref=f5e789]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e790]:
                      - text: · en attente, disponible le
                      - time [ref=f5e791]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f5e792]: + 12 000 F CFA
              - listitem [ref=f5e793]:
                - generic [ref=f5e799]:
                  - paragraph [ref=f5e800]:
                    - text: Vente en ligne
                    - generic [ref=f5e801]: (crédit)
                  - paragraph [ref=f5e802]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e803]:
                    - time [ref=f5e804]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e805]:
                      - text: · en attente, disponible le
                      - time [ref=f5e806]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f5e807]: + 6 000 F CFA
              - listitem [ref=f5e808]:
                - generic [ref=f5e814]:
                  - paragraph [ref=f5e815]:
                    - text: Vente en ligne
                    - generic [ref=f5e816]: (crédit)
                  - paragraph [ref=f5e817]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e818]:
                    - time [ref=f5e819]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e820]:
                      - text: · en attente, disponible le
                      - time [ref=f5e821]: sam. 2 janv. 2027 à 23:30
                - generic [ref=f5e822]: + 12 000 F CFA
              - listitem [ref=f5e823]:
                - generic [ref=f5e829]:
                  - paragraph [ref=f5e830]:
                    - text: Vente en ligne
                    - generic [ref=f5e831]: (crédit)
                  - paragraph [ref=f5e832]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e833]:
                    - time [ref=f5e834]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e835]:
                      - text: · en attente, disponible le
                      - time [ref=f5e836]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e837]: + 12 000 F CFA
              - listitem [ref=f5e838]:
                - generic [ref=f5e844]:
                  - paragraph [ref=f5e845]:
                    - text: Vente en ligne
                    - generic [ref=f5e846]: (crédit)
                  - paragraph [ref=f5e847]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e848]:
                    - time [ref=f5e849]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e850]:
                      - text: · en attente, disponible le
                      - time [ref=f5e851]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e852]: + 24 000 F CFA
              - listitem [ref=f5e853]:
                - generic [ref=f5e859]:
                  - paragraph [ref=f5e860]:
                    - text: Vente en ligne
                    - generic [ref=f5e861]: (crédit)
                  - paragraph [ref=f5e862]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e863]:
                    - time [ref=f5e864]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e865]:
                      - text: · en attente, disponible le
                      - time [ref=f5e866]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e867]: + 12 000 F CFA
              - listitem [ref=f5e868]:
                - generic [ref=f5e874]:
                  - paragraph [ref=f5e875]:
                    - text: Vente en ligne
                    - generic [ref=f5e876]: (crédit)
                  - paragraph [ref=f5e877]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e878]:
                    - time [ref=f5e879]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e880]:
                      - text: · en attente, disponible le
                      - time [ref=f5e881]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e882]: + 12 000 F CFA
              - listitem [ref=f5e883]:
                - generic [ref=f5e889]:
                  - paragraph [ref=f5e890]:
                    - text: Vente en ligne
                    - generic [ref=f5e891]: (crédit)
                  - paragraph [ref=f5e892]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e893]:
                    - time [ref=f5e894]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e895]:
                      - text: · en attente, disponible le
                      - time [ref=f5e896]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e897]: + 24 000 F CFA
              - listitem [ref=f5e898]:
                - generic [ref=f5e904]:
                  - paragraph [ref=f5e905]:
                    - text: Vente en ligne
                    - generic [ref=f5e906]: (crédit)
                  - paragraph [ref=f5e907]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e908]:
                    - time [ref=f5e909]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e910]:
                      - text: · en attente, disponible le
                      - time [ref=f5e911]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e912]: + 12 000 F CFA
              - listitem [ref=f5e913]:
                - generic [ref=f5e919]:
                  - paragraph [ref=f5e920]:
                    - text: Vente en ligne
                    - generic [ref=f5e921]: (crédit)
                  - paragraph [ref=f5e922]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e923]:
                    - time [ref=f5e924]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e925]:
                      - text: · en attente, disponible le
                      - time [ref=f5e926]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e927]: + 7 500 F CFA
              - listitem [ref=f5e928]:
                - generic [ref=f5e934]:
                  - paragraph [ref=f5e935]:
                    - text: Vente en ligne
                    - generic [ref=f5e936]: (crédit)
                  - paragraph [ref=f5e937]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e938]:
                    - time [ref=f5e939]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e940]:
                      - text: · en attente, disponible le
                      - time [ref=f5e941]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e942]: + 15 000 F CFA
              - listitem [ref=f5e943]:
                - generic [ref=f5e949]:
                  - paragraph [ref=f5e950]:
                    - text: Vente en ligne
                    - generic [ref=f5e951]: (crédit)
                  - paragraph [ref=f5e952]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e953]:
                    - time [ref=f5e954]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e955]:
                      - text: · en attente, disponible le
                      - time [ref=f5e956]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e957]: + 7 500 F CFA
              - listitem [ref=f5e958]:
                - generic [ref=f5e964]:
                  - paragraph [ref=f5e965]:
                    - text: Vente en ligne
                    - generic [ref=f5e966]: (crédit)
                  - paragraph [ref=f5e967]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e968]:
                    - time [ref=f5e969]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e970]:
                      - text: · en attente, disponible le
                      - time [ref=f5e971]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e972]: + 22 500 F CFA
              - listitem [ref=f5e973]:
                - generic [ref=f5e979]:
                  - paragraph [ref=f5e980]:
                    - text: Vente en ligne
                    - generic [ref=f5e981]: (crédit)
                  - paragraph [ref=f5e982]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e983]:
                    - time [ref=f5e984]: lun. 14 déc. 2026 à 02:38
                    - generic [ref=f5e985]:
                      - text: · en attente, disponible le
                      - time [ref=f5e986]: mar. 29 déc. 2026 à 00:00
                - generic [ref=f5e987]: + 15 000 F CFA
  - alert [ref=f5e988]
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
      |                                                                                        ^ Error: contrôles responsive de org-finance (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```