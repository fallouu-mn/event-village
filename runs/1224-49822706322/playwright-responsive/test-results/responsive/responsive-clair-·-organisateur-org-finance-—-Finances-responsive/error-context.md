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
              - heading "Finances" [level=1] [ref=f5e141]
              - paragraph [ref=f5e142]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=f5e143]:
              - link "Statistiques de ventes" [ref=f5e144] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=f5e149] [cursor=pointer]
          - region [ref=f5e157]:
            - heading "Soldes" [level=2] [ref=f5e158]
            - generic [ref=f5e159]:
              - paragraph [ref=f5e160]: Disponible au retrait
              - paragraph [ref=f5e161]: 0 F CFA
              - paragraph [ref=f5e162]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=f5e163]:
              - generic [ref=f5e164]:
                - paragraph [ref=f5e166]: En attente
                - paragraph [ref=f5e171]: 1 329 500 F CFA
                - paragraph [ref=f5e172]: "Prochaine disponibilité : ven. 18 déc. 2026 à 15:13."
              - generic [ref=f5e173]:
                - paragraph [ref=f5e175]: Retraits en cours
                - paragraph [ref=f5e180]: 0 F CFA
                - paragraph [ref=f5e181]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=f5e182]:
                - paragraph [ref=f5e184]: À compenser
                - paragraph [ref=f5e189]: 0 F CFA
                - paragraph [ref=f5e190]: Aucune somme à compenser.
          - region [ref=f5e191]:
            - generic [ref=f5e192]:
              - heading "Demander un retrait" [level=2] [ref=f5e193]
              - paragraph [ref=f5e197]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=f5e198]:
              - listitem [ref=f5e199]:
                - generic [aria-hidden] [ref=f5e200]: "1"
                - generic [ref=f5e201]: Demande
              - listitem [ref=f5e203]:
                - generic [aria-hidden] [ref=f5e204]: "2"
                - generic [ref=f5e205]: Code SMS
              - listitem [ref=f5e207]:
                - generic [aria-hidden] [ref=f5e208]: "3"
                - generic [ref=f5e209]: Suivi
            - generic [ref=f5e210]:
              - group "Recevoir sur" [ref=f5e211]:
                - generic [ref=f5e212]: Recevoir sur *
                - generic [ref=f5e213]:
                  - generic [ref=f5e214] [cursor=pointer]:
                    - radio "Wave" [ref=f5e215]
                    - generic [ref=f5e216]: Wave
                  - generic [ref=f5e219] [cursor=pointer]:
                    - radio "Orange Money" [ref=f5e220]
                    - generic [ref=f5e221]: Orange Money
              - generic [ref=f5e224]:
                - generic [ref=f5e226]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=f5e227]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=f5e228]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=f5e229]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=f5e230]:
                - generic [ref=f5e232]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=f5e233]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=f5e234]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=f5e235]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=f5e236]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=f5e237]
          - region [ref=f5e243]:
            - generic [ref=f5e244]:
              - heading "Mes retraits" [level=2] [ref=f5e245]
              - paragraph [ref=f5e246]: Vos 20 dernières demandes.
            - generic [ref=f5e247]:
              - heading "Aucun retrait" [level=3] [ref=f5e252]
              - paragraph [ref=f5e253]: Vous n’avez pas encore demandé de retrait.
          - region [ref=f5e254]:
            - generic [ref=f5e255]:
              - heading "Historique du compte" [level=2] [ref=f5e256]
              - paragraph [ref=f5e257]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=f5e258]:
              - listitem [ref=f5e259]:
                - generic [ref=f5e265]:
                  - paragraph [ref=f5e266]:
                    - text: Vente en ligne
                    - generic [ref=f5e267]: (crédit)
                  - paragraph [ref=f5e268]:
                    - time [ref=f5e269]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=f5e270]:
                      - text: · en attente, disponible le
                      - time [ref=f5e271]: ven. 18 déc. 2026 à 15:13
                - generic [ref=f5e272]: + 4 500 F CFA
              - listitem [ref=f5e273]:
                - generic [ref=f5e279]:
                  - paragraph [ref=f5e280]:
                    - text: Vente en ligne
                    - generic [ref=f5e281]: (crédit)
                  - paragraph [ref=f5e282]:
                    - time [ref=f5e283]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=f5e284]:
                      - text: · en attente, disponible le
                      - time [ref=f5e285]: ven. 18 déc. 2026 à 15:13
                - generic [ref=f5e286]: + 5 500 F CFA
              - listitem [ref=f5e287]:
                - generic [ref=f5e293]:
                  - paragraph [ref=f5e294]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e295]: (débit)
                  - paragraph [ref=f5e296]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e297]:
                    - time [ref=f5e298]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e299]: − 30 000 F CFA
              - listitem [ref=f5e300]:
                - generic [ref=f5e306]:
                  - paragraph [ref=f5e307]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e308]: (débit)
                  - paragraph [ref=f5e309]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e310]:
                    - time [ref=f5e311]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e312]: − 9 000 F CFA
              - listitem [ref=f5e313]:
                - generic [ref=f5e319]:
                  - paragraph [ref=f5e320]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e321]: (débit)
                  - paragraph [ref=f5e322]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e323]:
                    - time [ref=f5e324]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e325]: − 18 000 F CFA
              - listitem [ref=f5e326]:
                - generic [ref=f5e332]:
                  - paragraph [ref=f5e333]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e334]: (débit)
                  - paragraph [ref=f5e335]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e336]:
                    - time [ref=f5e337]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e338]: − 30 000 F CFA
              - listitem [ref=f5e339]:
                - generic [ref=f5e345]:
                  - paragraph [ref=f5e346]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e347]: (débit)
                  - paragraph [ref=f5e348]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e349]:
                    - time [ref=f5e350]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e351]: − 15 000 F CFA
              - listitem [ref=f5e352]:
                - generic [ref=f5e358]:
                  - paragraph [ref=f5e359]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e360]: (débit)
                  - paragraph [ref=f5e361]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e362]:
                    - time [ref=f5e363]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e364]: − 15 000 F CFA
              - listitem [ref=f5e365]:
                - generic [ref=f5e371]:
                  - paragraph [ref=f5e372]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e373]: (débit)
                  - paragraph [ref=f5e374]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e375]:
                    - time [ref=f5e376]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e377]: − 9 000 F CFA
              - listitem [ref=f5e378]:
                - generic [ref=f5e384]:
                  - paragraph [ref=f5e385]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e386]: (débit)
                  - paragraph [ref=f5e387]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e388]:
                    - time [ref=f5e389]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e390]: − 15 000 F CFA
              - listitem [ref=f5e391]:
                - generic [ref=f5e397]:
                  - paragraph [ref=f5e398]:
                    - text: Remboursement d’un billet
                    - generic [ref=f5e399]: (débit)
                  - paragraph [ref=f5e400]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e401]:
                    - time [ref=f5e402]: mer. 16 déc. 2026 à 14:44
                - generic [ref=f5e403]: − 9 000 F CFA
              - listitem [ref=f5e404]:
                - generic [ref=f5e410]:
                  - paragraph [ref=f5e411]:
                    - text: Vente en ligne
                    - generic [ref=f5e412]: (crédit)
                  - paragraph [ref=f5e413]: « Concert des Lumières de Gorée »
                  - paragraph [ref=f5e414]:
                    - time [ref=f5e415]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e416]:
                      - text: · en attente, disponible le
                      - time [ref=f5e417]: sam. 19 déc. 2026 à 14:45
                - generic [ref=f5e418]: + 6 000 F CFA
              - listitem [ref=f5e419]:
                - generic [ref=f5e425]:
                  - paragraph [ref=f5e426]:
                    - text: Vente en ligne
                    - generic [ref=f5e427]: (crédit)
                  - paragraph [ref=f5e428]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e429]:
                    - time [ref=f5e430]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e431]:
                      - text: · en attente, disponible le
                      - time [ref=f5e432]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e433]: + 75 000 F CFA
              - listitem [ref=f5e434]:
                - generic [ref=f5e440]:
                  - paragraph [ref=f5e441]:
                    - text: Vente en ligne
                    - generic [ref=f5e442]: (crédit)
                  - paragraph [ref=f5e443]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e444]:
                    - time [ref=f5e445]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e446]:
                      - text: · en attente, disponible le
                      - time [ref=f5e447]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e448]: + 75 000 F CFA
              - listitem [ref=f5e449]:
                - generic [ref=f5e455]:
                  - paragraph [ref=f5e456]:
                    - text: Vente en ligne
                    - generic [ref=f5e457]: (crédit)
                  - paragraph [ref=f5e458]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e459]:
                    - time [ref=f5e460]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e461]:
                      - text: · en attente, disponible le
                      - time [ref=f5e462]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e463]: + 75 000 F CFA
              - listitem [ref=f5e464]:
                - generic [ref=f5e470]:
                  - paragraph [ref=f5e471]:
                    - text: Vente en ligne
                    - generic [ref=f5e472]: (crédit)
                  - paragraph [ref=f5e473]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e474]:
                    - time [ref=f5e475]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e476]:
                      - text: · en attente, disponible le
                      - time [ref=f5e477]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e478]: + 37 500 F CFA
              - listitem [ref=f5e479]:
                - generic [ref=f5e485]:
                  - paragraph [ref=f5e486]:
                    - text: Vente en ligne
                    - generic [ref=f5e487]: (crédit)
                  - paragraph [ref=f5e488]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e489]:
                    - time [ref=f5e490]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e491]:
                      - text: · en attente, disponible le
                      - time [ref=f5e492]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e493]: + 37 500 F CFA
              - listitem [ref=f5e494]:
                - generic [ref=f5e500]:
                  - paragraph [ref=f5e501]:
                    - text: Vente en ligne
                    - generic [ref=f5e502]: (crédit)
                  - paragraph [ref=f5e503]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e504]:
                    - time [ref=f5e505]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e506]:
                      - text: · en attente, disponible le
                      - time [ref=f5e507]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e508]: + 15 000 F CFA
              - listitem [ref=f5e509]:
                - generic [ref=f5e515]:
                  - paragraph [ref=f5e516]:
                    - text: Vente en ligne
                    - generic [ref=f5e517]: (crédit)
                  - paragraph [ref=f5e518]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e519]:
                    - time [ref=f5e520]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e521]:
                      - text: · en attente, disponible le
                      - time [ref=f5e522]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e523]: + 15 000 F CFA
              - listitem [ref=f5e524]:
                - generic [ref=f5e530]:
                  - paragraph [ref=f5e531]:
                    - text: Vente en ligne
                    - generic [ref=f5e532]: (crédit)
                  - paragraph [ref=f5e533]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e534]:
                    - time [ref=f5e535]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e536]:
                      - text: · en attente, disponible le
                      - time [ref=f5e537]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e538]: + 7 500 F CFA
              - listitem [ref=f5e539]:
                - generic [ref=f5e545]:
                  - paragraph [ref=f5e546]:
                    - text: Vente en ligne
                    - generic [ref=f5e547]: (crédit)
                  - paragraph [ref=f5e548]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=f5e549]:
                    - time [ref=f5e550]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e551]:
                      - text: · en attente, disponible le
                      - time [ref=f5e552]: ven. 18 déc. 2026 à 20:30
                - generic [ref=f5e553]: + 10 000 F CFA
              - listitem [ref=f5e554]:
                - generic [ref=f5e560]:
                  - paragraph [ref=f5e561]:
                    - text: Vente en ligne
                    - generic [ref=f5e562]: (crédit)
                  - paragraph [ref=f5e563]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e564]:
                    - time [ref=f5e565]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e566]:
                      - text: · en attente, disponible le
                      - time [ref=f5e567]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e568]: + 30 000 F CFA
              - listitem [ref=f5e569]:
                - generic [ref=f5e575]:
                  - paragraph [ref=f5e576]:
                    - text: Vente en ligne
                    - generic [ref=f5e577]: (crédit)
                  - paragraph [ref=f5e578]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e579]:
                    - time [ref=f5e580]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e581]:
                      - text: · en attente, disponible le
                      - time [ref=f5e582]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e583]: + 15 000 F CFA
              - listitem [ref=f5e584]:
                - generic [ref=f5e590]:
                  - paragraph [ref=f5e591]:
                    - text: Vente en ligne
                    - generic [ref=f5e592]: (crédit)
                  - paragraph [ref=f5e593]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e594]:
                    - time [ref=f5e595]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e596]:
                      - text: · en attente, disponible le
                      - time [ref=f5e597]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e598]: + 15 000 F CFA
              - listitem [ref=f5e599]:
                - generic [ref=f5e605]:
                  - paragraph [ref=f5e606]:
                    - text: Vente en ligne
                    - generic [ref=f5e607]: (crédit)
                  - paragraph [ref=f5e608]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e609]:
                    - time [ref=f5e610]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e611]:
                      - text: · en attente, disponible le
                      - time [ref=f5e612]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e613]: + 30 000 F CFA
              - listitem [ref=f5e614]:
                - generic [ref=f5e620]:
                  - paragraph [ref=f5e621]:
                    - text: Vente en ligne
                    - generic [ref=f5e622]: (crédit)
                  - paragraph [ref=f5e623]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e624]:
                    - time [ref=f5e625]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e626]:
                      - text: · en attente, disponible le
                      - time [ref=f5e627]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e628]: + 15 000 F CFA
              - listitem [ref=f5e629]:
                - generic [ref=f5e635]:
                  - paragraph [ref=f5e636]:
                    - text: Vente en ligne
                    - generic [ref=f5e637]: (crédit)
                  - paragraph [ref=f5e638]: « Brunch électro des Almadies »
                  - paragraph [ref=f5e639]:
                    - time [ref=f5e640]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e641]:
                      - text: · en attente, disponible le
                      - time [ref=f5e642]: ven. 18 déc. 2026 à 20:45
                - generic [ref=f5e643]: + 30 000 F CFA
              - listitem [ref=f5e644]:
                - generic [ref=f5e650]:
                  - paragraph [ref=f5e651]:
                    - text: Vente en ligne
                    - generic [ref=f5e652]: (crédit)
                  - paragraph [ref=f5e653]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e654]:
                    - time [ref=f5e655]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e656]:
                      - text: · en attente, disponible le
                      - time [ref=f5e657]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e658]: + 9 000 F CFA
              - listitem [ref=f5e659]:
                - generic [ref=f5e665]:
                  - paragraph [ref=f5e666]:
                    - text: Vente en ligne
                    - generic [ref=f5e667]: (crédit)
                  - paragraph [ref=f5e668]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e669]:
                    - time [ref=f5e670]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e671]:
                      - text: · en attente, disponible le
                      - time [ref=f5e672]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e673]: + 9 000 F CFA
              - listitem [ref=f5e674]:
                - generic [ref=f5e680]:
                  - paragraph [ref=f5e681]:
                    - text: Vente en ligne
                    - generic [ref=f5e682]: (crédit)
                  - paragraph [ref=f5e683]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e684]:
                    - time [ref=f5e685]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e686]:
                      - text: · en attente, disponible le
                      - time [ref=f5e687]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e688]: + 18 000 F CFA
              - listitem [ref=f5e689]:
                - generic [ref=f5e695]:
                  - paragraph [ref=f5e696]:
                    - text: Vente en ligne
                    - generic [ref=f5e697]: (crédit)
                  - paragraph [ref=f5e698]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e699]:
                    - time [ref=f5e700]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e701]:
                      - text: · en attente, disponible le
                      - time [ref=f5e702]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e703]: + 9 000 F CFA
              - listitem [ref=f5e704]:
                - generic [ref=f5e710]:
                  - paragraph [ref=f5e711]:
                    - text: Vente en ligne
                    - generic [ref=f5e712]: (crédit)
                  - paragraph [ref=f5e713]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e714]:
                    - time [ref=f5e715]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e716]:
                      - text: · en attente, disponible le
                      - time [ref=f5e717]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e718]: + 30 000 F CFA
              - listitem [ref=f5e719]:
                - generic [ref=f5e725]:
                  - paragraph [ref=f5e726]:
                    - text: Vente en ligne
                    - generic [ref=f5e727]: (crédit)
                  - paragraph [ref=f5e728]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e729]:
                    - time [ref=f5e730]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e731]:
                      - text: · en attente, disponible le
                      - time [ref=f5e732]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e733]: + 15 000 F CFA
              - listitem [ref=f5e734]:
                - generic [ref=f5e740]:
                  - paragraph [ref=f5e741]:
                    - text: Vente en ligne
                    - generic [ref=f5e742]: (crédit)
                  - paragraph [ref=f5e743]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e744]:
                    - time [ref=f5e745]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e746]:
                      - text: · en attente, disponible le
                      - time [ref=f5e747]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e748]: + 15 000 F CFA
              - listitem [ref=f5e749]:
                - generic [ref=f5e755]:
                  - paragraph [ref=f5e756]:
                    - text: Vente en ligne
                    - generic [ref=f5e757]: (crédit)
                  - paragraph [ref=f5e758]: « Croisière musicale vers Gorée »
                  - paragraph [ref=f5e759]:
                    - time [ref=f5e760]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e761]:
                      - text: · en attente, disponible le
                      - time [ref=f5e762]: ven. 18 déc. 2026 à 21:45
                - generic [ref=f5e763]: + 30 000 F CFA
              - listitem [ref=f5e764]:
                - generic [ref=f5e770]:
                  - paragraph [ref=f5e771]:
                    - text: Vente en ligne
                    - generic [ref=f5e772]: (crédit)
                  - paragraph [ref=f5e773]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e774]:
                    - time [ref=f5e775]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e776]:
                      - text: · en attente, disponible le
                      - time [ref=f5e777]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f5e778]: + 12 000 F CFA
              - listitem [ref=f5e779]:
                - generic [ref=f5e785]:
                  - paragraph [ref=f5e786]:
                    - text: Vente en ligne
                    - generic [ref=f5e787]: (crédit)
                  - paragraph [ref=f5e788]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e789]:
                    - time [ref=f5e790]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e791]:
                      - text: · en attente, disponible le
                      - time [ref=f5e792]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f5e793]: + 12 000 F CFA
              - listitem [ref=f5e794]:
                - generic [ref=f5e800]:
                  - paragraph [ref=f5e801]:
                    - text: Vente en ligne
                    - generic [ref=f5e802]: (crédit)
                  - paragraph [ref=f5e803]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e804]:
                    - time [ref=f5e805]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e806]:
                      - text: · en attente, disponible le
                      - time [ref=f5e807]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f5e808]: + 6 000 F CFA
              - listitem [ref=f5e809]:
                - generic [ref=f5e815]:
                  - paragraph [ref=f5e816]:
                    - text: Vente en ligne
                    - generic [ref=f5e817]: (crédit)
                  - paragraph [ref=f5e818]: « Soirée Kora & Lumières »
                  - paragraph [ref=f5e819]:
                    - time [ref=f5e820]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=f5e821]:
                      - text: · en attente, disponible le
                      - time [ref=f5e822]: lun. 4 janv. 2027 à 23:30
                - generic [ref=f5e823]: + 12 000 F CFA
              - listitem [ref=f5e824]:
                - generic [ref=f5e830]:
                  - paragraph [ref=f5e831]:
                    - text: Vente en ligne
                    - generic [ref=f5e832]: (crédit)
                  - paragraph [ref=f5e833]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e834]:
                    - time [ref=f5e835]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e836]:
                      - text: · en attente, disponible le
                      - time [ref=f5e837]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e838]: + 12 000 F CFA
              - listitem [ref=f5e839]:
                - generic [ref=f5e845]:
                  - paragraph [ref=f5e846]:
                    - text: Vente en ligne
                    - generic [ref=f5e847]: (crédit)
                  - paragraph [ref=f5e848]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e849]:
                    - time [ref=f5e850]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e851]:
                      - text: · en attente, disponible le
                      - time [ref=f5e852]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e853]: + 24 000 F CFA
              - listitem [ref=f5e854]:
                - generic [ref=f5e860]:
                  - paragraph [ref=f5e861]:
                    - text: Vente en ligne
                    - generic [ref=f5e862]: (crédit)
                  - paragraph [ref=f5e863]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e864]:
                    - time [ref=f5e865]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e866]:
                      - text: · en attente, disponible le
                      - time [ref=f5e867]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e868]: + 12 000 F CFA
              - listitem [ref=f5e869]:
                - generic [ref=f5e875]:
                  - paragraph [ref=f5e876]:
                    - text: Vente en ligne
                    - generic [ref=f5e877]: (crédit)
                  - paragraph [ref=f5e878]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e879]:
                    - time [ref=f5e880]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e881]:
                      - text: · en attente, disponible le
                      - time [ref=f5e882]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e883]: + 12 000 F CFA
              - listitem [ref=f5e884]:
                - generic [ref=f5e890]:
                  - paragraph [ref=f5e891]:
                    - text: Vente en ligne
                    - generic [ref=f5e892]: (crédit)
                  - paragraph [ref=f5e893]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e894]:
                    - time [ref=f5e895]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e896]:
                      - text: · en attente, disponible le
                      - time [ref=f5e897]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e898]: + 24 000 F CFA
              - listitem [ref=f5e899]:
                - generic [ref=f5e905]:
                  - paragraph [ref=f5e906]:
                    - text: Vente en ligne
                    - generic [ref=f5e907]: (crédit)
                  - paragraph [ref=f5e908]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e909]:
                    - time [ref=f5e910]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e911]:
                      - text: · en attente, disponible le
                      - time [ref=f5e912]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e913]: + 12 000 F CFA
              - listitem [ref=f5e914]:
                - generic [ref=f5e920]:
                  - paragraph [ref=f5e921]:
                    - text: Vente en ligne
                    - generic [ref=f5e922]: (crédit)
                  - paragraph [ref=f5e923]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e924]:
                    - time [ref=f5e925]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e926]:
                      - text: · en attente, disponible le
                      - time [ref=f5e927]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e928]: + 7 500 F CFA
              - listitem [ref=f5e929]:
                - generic [ref=f5e935]:
                  - paragraph [ref=f5e936]:
                    - text: Vente en ligne
                    - generic [ref=f5e937]: (crédit)
                  - paragraph [ref=f5e938]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e939]:
                    - time [ref=f5e940]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e941]:
                      - text: · en attente, disponible le
                      - time [ref=f5e942]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e943]: + 15 000 F CFA
              - listitem [ref=f5e944]:
                - generic [ref=f5e950]:
                  - paragraph [ref=f5e951]:
                    - text: Vente en ligne
                    - generic [ref=f5e952]: (crédit)
                  - paragraph [ref=f5e953]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e954]:
                    - time [ref=f5e955]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e956]:
                      - text: · en attente, disponible le
                      - time [ref=f5e957]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e958]: + 7 500 F CFA
              - listitem [ref=f5e959]:
                - generic [ref=f5e965]:
                  - paragraph [ref=f5e966]:
                    - text: Vente en ligne
                    - generic [ref=f5e967]: (crédit)
                  - paragraph [ref=f5e968]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e969]:
                    - time [ref=f5e970]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e971]:
                      - text: · en attente, disponible le
                      - time [ref=f5e972]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e973]: + 22 500 F CFA
              - listitem [ref=f5e974]:
                - generic [ref=f5e980]:
                  - paragraph [ref=f5e981]:
                    - text: Vente en ligne
                    - generic [ref=f5e982]: (crédit)
                  - paragraph [ref=f5e983]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=f5e984]:
                    - time [ref=f5e985]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=f5e986]:
                      - text: · en attente, disponible le
                      - time [ref=f5e987]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=f5e988]: + 15 000 F CFA
  - alert [ref=f5e989]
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