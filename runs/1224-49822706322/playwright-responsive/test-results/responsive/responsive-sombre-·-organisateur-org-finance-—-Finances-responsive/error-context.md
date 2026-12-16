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
              - heading "Finances" [level=1] [ref=f2e141]
              - paragraph [ref=f2e142]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f2e143]:
              - link "Statistiques de ventes" [ref=f2e144] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f2e149] [cursor=pointer]
          - region [ref=f2e157]:
            - heading "Soldes" [level=2] [ref=f2e158]
            - generic [ref=f2e159]:
              - paragraph [ref=f2e160]: Disponible au retrait
              - paragraph [ref=f2e161]: 0 F CFA
              - paragraph [ref=f2e162]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f2e163]:
              - generic [ref=f2e164]:
                - paragraph [ref=f2e166]: En attente
                - paragraph [ref=f2e171]: 1 329 500 F CFA
                - paragraph [ref=f2e172]: "Prochaine disponibilité : ven. 18 déc. 2026 à 15:13."
              - generic [ref=f2e173]:
                - paragraph [ref=f2e175]: Retraits en cours
                - paragraph [ref=f2e180]: 0 F CFA
                - paragraph [ref=f2e181]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f2e182]:
                - paragraph [ref=f2e184]: À compenser
                - paragraph [ref=f2e189]: 0 F CFA
                - paragraph [ref=f2e190]: Aucune somme à compenser.
          - region [ref=f2e191]:
            - generic [ref=f2e192]:
              - heading "Demander un retrait" [level=2] [ref=f2e193]
              - paragraph [ref=f2e197]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f2e198]:
              - listitem [ref=f2e199]:
                - generic [aria-hidden] [ref=f2e200]: "1"
                - generic [ref=f2e201]: Demande
              - listitem [ref=f2e203]:
                - generic [aria-hidden] [ref=f2e204]: "2"
                - generic [ref=f2e205]: Code SMS
              - listitem [ref=f2e207]:
                - generic [aria-hidden] [ref=f2e208]: "3"
                - generic [ref=f2e209]: Suivi
            - generic [ref=f2e210]:
              - group "Recevoir sur" [ref=f2e211]:
                - generic [ref=f2e212]: Recevoir sur *
                - generic [ref=f2e213]:
                  - generic [ref=f2e214] [cursor=pointer]:
                    - radio "Wave" [ref=f2e215]
                    - generic [ref=f2e216]: Wave
                  - generic [ref=f2e219] [cursor=pointer]:
                    - radio "Orange Money" [ref=f2e220]
                    - generic [ref=f2e221]: Orange Money
              - generic [ref=f2e224]:
                - generic [ref=f2e226]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f2e227]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f2e228]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f2e229]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f2e230]:
                - generic [ref=f2e232]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f2e233]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f2e234]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f2e235]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f2e236]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f2e237]
          - region [ref=f2e243]:
            - generic [ref=f2e244]:
              - heading "Mes retraits" [level=2] [ref=f2e245]
              - paragraph [ref=f2e246]: Vos 20 dernières demandes.
            - generic [ref=f2e247]:
              - heading "Aucun retrait" [level=3] [ref=f2e252]
              - paragraph [ref=f2e253]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f2e254]:
            - generic [ref=f2e255]:
              - heading "Historique du compte" [level=2] [ref=f2e256]
              - paragraph [ref=f2e257]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f2e258]:
              - listitem [ref=f2e259]:
                - generic [ref=f2e265]:
                  - paragraph [ref=f2e266]:
                    - text: Vente en ligne
                    - generic [ref=f2e267]: (crédit)
                  - paragraph [ref=f2e268]:
                    - time [ref=f2e269]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=f2e270]:
                      - text: · en attente, disponible le
                      - time [ref=f2e271]: ven. 18 déc. 2026 à 15:13
                - generic [ref=f2e272]: + 4 500 F CFA
              - listitem [ref=f2e273]:
                - generic [ref=f2e279]:
                  - paragraph [ref=f2e280]:
                    - text: Vente en ligne
                    - generic [ref=f2e281]: (crédit)
                  - paragraph [ref=f2e282]:
                    - time [ref=f2e283]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=f2e284]:
                      - text: · en attente, disponible le
                      - time [ref=f2e285]: ven. 18 déc. 2026 à 15:13
                - generic [ref=f2e286]: + 5 500 F CFA
              - listitem [ref=f2e287]:
                - generic [ref=f2e293]:
                  - paragraph [ref=f2e294]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e295]: (débit)
                  - paragraph [ref=f2e296]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e297]:
                    - time [ref=f2e298]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e299]: − 30 000 F CFA
              - listitem [ref=f2e300]:
                - generic [ref=f2e306]:
                  - paragraph [ref=f2e307]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e308]: (débit)
                  - paragraph [ref=f2e309]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e310]:
                    - time [ref=f2e311]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e312]: − 9 000 F CFA
              - listitem [ref=f2e313]:
                - generic [ref=f2e319]:
                  - paragraph [ref=f2e320]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e321]: (débit)
                  - paragraph [ref=f2e322]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e323]:
                    - time [ref=f2e324]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e325]: − 18 000 F CFA
              - listitem [ref=f2e326]:
                - generic [ref=f2e332]:
                  - paragraph [ref=f2e333]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e334]: (débit)
                  - paragraph [ref=f2e335]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e336]:
                    - time [ref=f2e337]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e338]: − 30 000 F CFA
              - listitem [ref=f2e339]:
                - generic [ref=f2e345]:
                  - paragraph [ref=f2e346]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e347]: (débit)
                  - paragraph [ref=f2e348]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e349]:
                    - time [ref=f2e350]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e351]: − 15 000 F CFA
              - listitem [ref=f2e352]:
                - generic [ref=f2e358]:
                  - paragraph [ref=f2e359]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e360]: (débit)
                  - paragraph [ref=f2e361]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e362]:
                    - time [ref=f2e363]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e364]: − 15 000 F CFA
              - listitem [ref=f2e365]:
                - generic [ref=f2e371]:
                  - paragraph [ref=f2e372]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e373]: (débit)
                  - paragraph [ref=f2e374]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e375]:
                    - time [ref=f2e376]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e377]: − 9 000 F CFA
              - listitem [ref=f2e378]:
                - generic [ref=f2e384]:
                  - paragraph [ref=f2e385]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e386]: (débit)
                  - paragraph [ref=f2e387]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e388]:
                    - time [ref=f2e389]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e390]: − 15 000 F CFA
              - listitem [ref=f2e391]:
                - generic [ref=f2e397]:
                  - paragraph [ref=f2e398]:
                    - text: Remboursement d’un billet
                    - generic [ref=f2e399]: (débit)
                  - paragraph [ref=f2e400]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e401]:
                    - time [ref=f2e402]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f2e403]: − 9 000 F CFA
              - listitem [ref=f2e404]:
                - generic [ref=f2e410]:
                  - paragraph [ref=f2e411]:
                    - text: Vente en ligne
                    - generic [ref=f2e412]: (crédit)
                  - paragraph [ref=f2e413]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f2e414]:
                    - time [ref=f2e415]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e416]:
                      - text: · en attente, disponible le
                      - time [ref=f2e417]: sam. 19 déc. 2026 à 14:45
                - generic [ref=f2e418]: + 6 000 F CFA
              - listitem [ref=f2e419]:
                - generic [ref=f2e425]:
                  - paragraph [ref=f2e426]:
                    - text: Vente en ligne
                    - generic [ref=f2e427]: (crédit)
                  - paragraph [ref=f2e428]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e429]:
                    - time [ref=f2e430]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e431]:
                      - text: · en attente, disponible le
                      - time [ref=f2e432]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e433]: + 75 000 F CFA
              - listitem [ref=f2e434]:
                - generic [ref=f2e440]:
                  - paragraph [ref=f2e441]:
                    - text: Vente en ligne
                    - generic [ref=f2e442]: (crédit)
                  - paragraph [ref=f2e443]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e444]:
                    - time [ref=f2e445]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e446]:
                      - text: · en attente, disponible le
                      - time [ref=f2e447]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e448]: + 75 000 F CFA
              - listitem [ref=f2e449]:
                - generic [ref=f2e455]:
                  - paragraph [ref=f2e456]:
                    - text: Vente en ligne
                    - generic [ref=f2e457]: (crédit)
                  - paragraph [ref=f2e458]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e459]:
                    - time [ref=f2e460]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e461]:
                      - text: · en attente, disponible le
                      - time [ref=f2e462]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e463]: + 75 000 F CFA
              - listitem [ref=f2e464]:
                - generic [ref=f2e470]:
                  - paragraph [ref=f2e471]:
                    - text: Vente en ligne
                    - generic [ref=f2e472]: (crédit)
                  - paragraph [ref=f2e473]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e474]:
                    - time [ref=f2e475]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e476]:
                      - text: · en attente, disponible le
                      - time [ref=f2e477]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e478]: + 37 500 F CFA
              - listitem [ref=f2e479]:
                - generic [ref=f2e485]:
                  - paragraph [ref=f2e486]:
                    - text: Vente en ligne
                    - generic [ref=f2e487]: (crédit)
                  - paragraph [ref=f2e488]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e489]:
                    - time [ref=f2e490]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e491]:
                      - text: · en attente, disponible le
                      - time [ref=f2e492]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e493]: + 37 500 F CFA
              - listitem [ref=f2e494]:
                - generic [ref=f2e500]:
                  - paragraph [ref=f2e501]:
                    - text: Vente en ligne
                    - generic [ref=f2e502]: (crédit)
                  - paragraph [ref=f2e503]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e504]:
                    - time [ref=f2e505]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e506]:
                      - text: · en attente, disponible le
                      - time [ref=f2e507]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e508]: + 15 000 F CFA
              - listitem [ref=f2e509]:
                - generic [ref=f2e515]:
                  - paragraph [ref=f2e516]:
                    - text: Vente en ligne
                    - generic [ref=f2e517]: (crédit)
                  - paragraph [ref=f2e518]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e519]:
                    - time [ref=f2e520]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e521]:
                      - text: · en attente, disponible le
                      - time [ref=f2e522]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e523]: + 15 000 F CFA
              - listitem [ref=f2e524]:
                - generic [ref=f2e530]:
                  - paragraph [ref=f2e531]:
                    - text: Vente en ligne
                    - generic [ref=f2e532]: (crédit)
                  - paragraph [ref=f2e533]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e534]:
                    - time [ref=f2e535]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e536]:
                      - text: · en attente, disponible le
                      - time [ref=f2e537]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e538]: + 7 500 F CFA
              - listitem [ref=f2e539]:
                - generic [ref=f2e545]:
                  - paragraph [ref=f2e546]:
                    - text: Vente en ligne
                    - generic [ref=f2e547]: (crédit)
                  - paragraph [ref=f2e548]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f2e549]:
                    - time [ref=f2e550]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e551]:
                      - text: · en attente, disponible le
                      - time [ref=f2e552]: ven. 18 déc. 2026 à 20:30
                - generic [ref=f2e553]: + 10 000 F CFA
              - listitem [ref=f2e554]:
                - generic [ref=f2e560]:
                  - paragraph [ref=f2e561]:
                    - text: Vente en ligne
                    - generic [ref=f2e562]: (crédit)
                  - paragraph [ref=f2e563]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e564]:
                    - time [ref=f2e565]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e566]:
                      - text: · en attente, disponible le
                      - time [ref=f2e567]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e568]: + 30 000 F CFA
              - listitem [ref=f2e569]:
                - generic [ref=f2e575]:
                  - paragraph [ref=f2e576]:
                    - text: Vente en ligne
                    - generic [ref=f2e577]: (crédit)
                  - paragraph [ref=f2e578]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e579]:
                    - time [ref=f2e580]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e581]:
                      - text: · en attente, disponible le
                      - time [ref=f2e582]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e583]: + 15 000 F CFA
              - listitem [ref=f2e584]:
                - generic [ref=f2e590]:
                  - paragraph [ref=f2e591]:
                    - text: Vente en ligne
                    - generic [ref=f2e592]: (crédit)
                  - paragraph [ref=f2e593]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e594]:
                    - time [ref=f2e595]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e596]:
                      - text: · en attente, disponible le
                      - time [ref=f2e597]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e598]: + 15 000 F CFA
              - listitem [ref=f2e599]:
                - generic [ref=f2e605]:
                  - paragraph [ref=f2e606]:
                    - text: Vente en ligne
                    - generic [ref=f2e607]: (crédit)
                  - paragraph [ref=f2e608]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e609]:
                    - time [ref=f2e610]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e611]:
                      - text: · en attente, disponible le
                      - time [ref=f2e612]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e613]: + 30 000 F CFA
              - listitem [ref=f2e614]:
                - generic [ref=f2e620]:
                  - paragraph [ref=f2e621]:
                    - text: Vente en ligne
                    - generic [ref=f2e622]: (crédit)
                  - paragraph [ref=f2e623]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e624]:
                    - time [ref=f2e625]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e626]:
                      - text: · en attente, disponible le
                      - time [ref=f2e627]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e628]: + 15 000 F CFA
              - listitem [ref=f2e629]:
                - generic [ref=f2e635]:
                  - paragraph [ref=f2e636]:
                    - text: Vente en ligne
                    - generic [ref=f2e637]: (crédit)
                  - paragraph [ref=f2e638]: « Brunch électro des Almadies »
                  - paragraph [ref=f2e639]:
                    - time [ref=f2e640]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e641]:
                      - text: · en attente, disponible le
                      - time [ref=f2e642]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f2e643]: + 30 000 F CFA
              - listitem [ref=f2e644]:
                - generic [ref=f2e650]:
                  - paragraph [ref=f2e651]:
                    - text: Vente en ligne
                    - generic [ref=f2e652]: (crédit)
                  - paragraph [ref=f2e653]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e654]:
                    - time [ref=f2e655]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e656]:
                      - text: · en attente, disponible le
                      - time [ref=f2e657]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e658]: + 9 000 F CFA
              - listitem [ref=f2e659]:
                - generic [ref=f2e665]:
                  - paragraph [ref=f2e666]:
                    - text: Vente en ligne
                    - generic [ref=f2e667]: (crédit)
                  - paragraph [ref=f2e668]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e669]:
                    - time [ref=f2e670]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e671]:
                      - text: · en attente, disponible le
                      - time [ref=f2e672]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e673]: + 9 000 F CFA
              - listitem [ref=f2e674]:
                - generic [ref=f2e680]:
                  - paragraph [ref=f2e681]:
                    - text: Vente en ligne
                    - generic [ref=f2e682]: (crédit)
                  - paragraph [ref=f2e683]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e684]:
                    - time [ref=f2e685]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e686]:
                      - text: · en attente, disponible le
                      - time [ref=f2e687]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e688]: + 18 000 F CFA
              - listitem [ref=f2e689]:
                - generic [ref=f2e695]:
                  - paragraph [ref=f2e696]:
                    - text: Vente en ligne
                    - generic [ref=f2e697]: (crédit)
                  - paragraph [ref=f2e698]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e699]:
                    - time [ref=f2e700]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e701]:
                      - text: · en attente, disponible le
                      - time [ref=f2e702]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e703]: + 9 000 F CFA
              - listitem [ref=f2e704]:
                - generic [ref=f2e710]:
                  - paragraph [ref=f2e711]:
                    - text: Vente en ligne
                    - generic [ref=f2e712]: (crédit)
                  - paragraph [ref=f2e713]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e714]:
                    - time [ref=f2e715]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e716]:
                      - text: · en attente, disponible le
                      - time [ref=f2e717]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e718]: + 30 000 F CFA
              - listitem [ref=f2e719]:
                - generic [ref=f2e725]:
                  - paragraph [ref=f2e726]:
                    - text: Vente en ligne
                    - generic [ref=f2e727]: (crédit)
                  - paragraph [ref=f2e728]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e729]:
                    - time [ref=f2e730]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e731]:
                      - text: · en attente, disponible le
                      - time [ref=f2e732]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e733]: + 15 000 F CFA
              - listitem [ref=f2e734]:
                - generic [ref=f2e740]:
                  - paragraph [ref=f2e741]:
                    - text: Vente en ligne
                    - generic [ref=f2e742]: (crédit)
                  - paragraph [ref=f2e743]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e744]:
                    - time [ref=f2e745]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e746]:
                      - text: · en attente, disponible le
                      - time [ref=f2e747]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e748]: + 15 000 F CFA
              - listitem [ref=f2e749]:
                - generic [ref=f2e755]:
                  - paragraph [ref=f2e756]:
                    - text: Vente en ligne
                    - generic [ref=f2e757]: (crédit)
                  - paragraph [ref=f2e758]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f2e759]:
                    - time [ref=f2e760]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e761]:
                      - text: · en attente, disponible le
                      - time [ref=f2e762]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f2e763]: + 30 000 F CFA
              - listitem [ref=f2e764]:
                - generic [ref=f2e770]:
                  - paragraph [ref=f2e771]:
                    - text: Vente en ligne
                    - generic [ref=f2e772]: (crédit)
                  - paragraph [ref=f2e773]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e774]:
                    - time [ref=f2e775]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e776]:
                      - text: · en attente, disponible le
                      - time [ref=f2e777]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f2e778]: + 12 000 F CFA
              - listitem [ref=f2e779]:
                - generic [ref=f2e785]:
                  - paragraph [ref=f2e786]:
                    - text: Vente en ligne
                    - generic [ref=f2e787]: (crédit)
                  - paragraph [ref=f2e788]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e789]:
                    - time [ref=f2e790]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e791]:
                      - text: · en attente, disponible le
                      - time [ref=f2e792]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f2e793]: + 12 000 F CFA
              - listitem [ref=f2e794]:
                - generic [ref=f2e800]:
                  - paragraph [ref=f2e801]:
                    - text: Vente en ligne
                    - generic [ref=f2e802]: (crédit)
                  - paragraph [ref=f2e803]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e804]:
                    - time [ref=f2e805]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e806]:
                      - text: · en attente, disponible le
                      - time [ref=f2e807]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f2e808]: + 6 000 F CFA
              - listitem [ref=f2e809]:
                - generic [ref=f2e815]:
                  - paragraph [ref=f2e816]:
                    - text: Vente en ligne
                    - generic [ref=f2e817]: (crédit)
                  - paragraph [ref=f2e818]: « Soirée Kora & Lumières »
                  - paragraph [ref=f2e819]:
                    - time [ref=f2e820]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f2e821]:
                      - text: · en attente, disponible le
                      - time [ref=f2e822]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f2e823]: + 12 000 F CFA
              - listitem [ref=f2e824]:
                - generic [ref=f2e830]:
                  - paragraph [ref=f2e831]:
                    - text: Vente en ligne
                    - generic [ref=f2e832]: (crédit)
                  - paragraph [ref=f2e833]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e834]:
                    - time [ref=f2e835]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e836]:
                      - text: · en attente, disponible le
                      - time [ref=f2e837]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e838]: + 12 000 F CFA
              - listitem [ref=f2e839]:
                - generic [ref=f2e845]:
                  - paragraph [ref=f2e846]:
                    - text: Vente en ligne
                    - generic [ref=f2e847]: (crédit)
                  - paragraph [ref=f2e848]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e849]:
                    - time [ref=f2e850]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e851]:
                      - text: · en attente, disponible le
                      - time [ref=f2e852]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e853]: + 24 000 F CFA
              - listitem [ref=f2e854]:
                - generic [ref=f2e860]:
                  - paragraph [ref=f2e861]:
                    - text: Vente en ligne
                    - generic [ref=f2e862]: (crédit)
                  - paragraph [ref=f2e863]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e864]:
                    - time [ref=f2e865]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e866]:
                      - text: · en attente, disponible le
                      - time [ref=f2e867]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e868]: + 12 000 F CFA
              - listitem [ref=f2e869]:
                - generic [ref=f2e875]:
                  - paragraph [ref=f2e876]:
                    - text: Vente en ligne
                    - generic [ref=f2e877]: (crédit)
                  - paragraph [ref=f2e878]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e879]:
                    - time [ref=f2e880]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e881]:
                      - text: · en attente, disponible le
                      - time [ref=f2e882]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e883]: + 12 000 F CFA
              - listitem [ref=f2e884]:
                - generic [ref=f2e890]:
                  - paragraph [ref=f2e891]:
                    - text: Vente en ligne
                    - generic [ref=f2e892]: (crédit)
                  - paragraph [ref=f2e893]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e894]:
                    - time [ref=f2e895]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e896]:
                      - text: · en attente, disponible le
                      - time [ref=f2e897]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e898]: + 24 000 F CFA
              - listitem [ref=f2e899]:
                - generic [ref=f2e905]:
                  - paragraph [ref=f2e906]:
                    - text: Vente en ligne
                    - generic [ref=f2e907]: (crédit)
                  - paragraph [ref=f2e908]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e909]:
                    - time [ref=f2e910]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e911]:
                      - text: · en attente, disponible le
                      - time [ref=f2e912]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e913]: + 12 000 F CFA
              - listitem [ref=f2e914]:
                - generic [ref=f2e920]:
                  - paragraph [ref=f2e921]:
                    - text: Vente en ligne
                    - generic [ref=f2e922]: (crédit)
                  - paragraph [ref=f2e923]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e924]:
                    - time [ref=f2e925]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e926]:
                      - text: · en attente, disponible le
                      - time [ref=f2e927]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e928]: + 7 500 F CFA
              - listitem [ref=f2e929]:
                - generic [ref=f2e935]:
                  - paragraph [ref=f2e936]:
                    - text: Vente en ligne
                    - generic [ref=f2e937]: (crédit)
                  - paragraph [ref=f2e938]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e939]:
                    - time [ref=f2e940]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e941]:
                      - text: · en attente, disponible le
                      - time [ref=f2e942]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e943]: + 15 000 F CFA
              - listitem [ref=f2e944]:
                - generic [ref=f2e950]:
                  - paragraph [ref=f2e951]:
                    - text: Vente en ligne
                    - generic [ref=f2e952]: (crédit)
                  - paragraph [ref=f2e953]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e954]:
                    - time [ref=f2e955]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e956]:
                      - text: · en attente, disponible le
                      - time [ref=f2e957]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e958]: + 7 500 F CFA
              - listitem [ref=f2e959]:
                - generic [ref=f2e965]:
                  - paragraph [ref=f2e966]:
                    - text: Vente en ligne
                    - generic [ref=f2e967]: (crédit)
                  - paragraph [ref=f2e968]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e969]:
                    - time [ref=f2e970]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e971]:
                      - text: · en attente, disponible le
                      - time [ref=f2e972]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e973]: + 22 500 F CFA
              - listitem [ref=f2e974]:
                - generic [ref=f2e980]:
                  - paragraph [ref=f2e981]:
                    - text: Vente en ligne
                    - generic [ref=f2e982]: (crédit)
                  - paragraph [ref=f2e983]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f2e984]:
                    - time [ref=f2e985]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f2e986]:
                      - text: · en attente, disponible le
                      - time [ref=f2e987]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f2e988]: + 15 000 F CFA
  - alert [ref=f2e989]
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