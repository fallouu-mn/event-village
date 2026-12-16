# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-finances — Partenaire — finances (écritures, retraits)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-finances__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Finances" [level=1] [ref=e47]
              - paragraph [ref=e48]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=e49]:
              - link "Statistiques de ventes" [ref=e50] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=e55] [cursor=pointer]
          - region [ref=e63]:
            - heading "Soldes" [level=2] [ref=e64]
            - generic [ref=e65]:
              - paragraph [ref=e66]: Disponible au retrait
              - paragraph [ref=e67]: 0 F CFA
              - paragraph [ref=e68]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=e69]:
              - generic [ref=e70]:
                - paragraph [ref=e72]: En attente
                - paragraph [ref=e77]: 1 329 500 F CFA
                - paragraph [ref=e78]: "Prochaine disponibilité : ven. 18 déc. 2026 à 15:13."
              - generic [ref=e79]:
                - paragraph [ref=e81]: Retraits en cours
                - paragraph [ref=e86]: 0 F CFA
                - paragraph [ref=e87]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e88]:
                - paragraph [ref=e90]: À compenser
                - paragraph [ref=e95]: 0 F CFA
                - paragraph [ref=e96]: Aucune somme à compenser.
          - region [ref=e97]:
            - generic [ref=e98]:
              - heading "Demander un retrait" [level=2] [ref=e99]
              - paragraph [ref=e103]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e104]:
              - listitem [ref=e105]:
                - generic [aria-hidden] [ref=e106]: "1"
                - generic [ref=e107]: Demande
              - listitem [ref=e109]:
                - generic [aria-hidden] [ref=e110]: "2"
                - generic [ref=e111]: Code SMS
              - listitem [ref=e113]:
                - generic [aria-hidden] [ref=e114]: "3"
                - generic [ref=e115]: Suivi
            - generic [ref=e116]:
              - group "Recevoir sur" [ref=e117]:
                - generic [ref=e118]: Recevoir sur *
                - generic [ref=e119]:
                  - generic [ref=e120] [cursor=pointer]:
                    - radio "Wave" [ref=e121]
                    - generic [ref=e122]: Wave
                  - generic [ref=e125] [cursor=pointer]:
                    - radio "Orange Money" [ref=e126]
                    - generic [ref=e127]: Orange Money
              - generic [ref=e130]:
                - generic [ref=e132]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=e133]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=e134]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=e135]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e136]:
                - generic [ref=e138]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=e139]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=e140]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=e141]: "Disponible : 0 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e142]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Aucun montant disponible au retrait" [disabled] [ref=e143]
          - region [ref=e149]:
            - generic [ref=e150]:
              - heading "Mes retraits" [level=2] [ref=e151]
              - paragraph [ref=e152]: Vos 20 dernières demandes.
            - generic [ref=e153]:
              - heading "Aucun retrait" [level=3] [ref=e158]
              - paragraph [ref=e159]: Vous n’avez pas encore demandé de retrait.
          - region [ref=e160]:
            - generic [ref=e161]:
              - heading "Historique du compte" [level=2] [ref=e162]
              - paragraph [ref=e163]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - list [ref=e164]:
              - listitem [ref=e165]:
                - generic [ref=e171]:
                  - paragraph [ref=e172]:
                    - text: Vente en ligne
                    - generic [ref=e173]: (crédit)
                  - paragraph [ref=e174]:
                    - time [ref=e175]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=e176]:
                      - text: · en attente, disponible le
                      - time [ref=e177]: ven. 18 déc. 2026 à 15:13
                - generic [ref=e178]: + 4 500 F CFA
              - listitem [ref=e179]:
                - generic [ref=e185]:
                  - paragraph [ref=e186]:
                    - text: Vente en ligne
                    - generic [ref=e187]: (crédit)
                  - paragraph [ref=e188]:
                    - time [ref=e189]: mer. 16 déc. 2026 à 14:52
                    - generic [ref=e190]:
                      - text: · en attente, disponible le
                      - time [ref=e191]: ven. 18 déc. 2026 à 15:13
                - generic [ref=e192]: + 5 500 F CFA
              - listitem [ref=e193]:
                - generic [ref=e199]:
                  - paragraph [ref=e200]:
                    - text: Remboursement d’un billet
                    - generic [ref=e201]: (débit)
                  - paragraph [ref=e202]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e203]:
                    - time [ref=e204]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e205]: − 30 000 F CFA
              - listitem [ref=e206]:
                - generic [ref=e212]:
                  - paragraph [ref=e213]:
                    - text: Remboursement d’un billet
                    - generic [ref=e214]: (débit)
                  - paragraph [ref=e215]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e216]:
                    - time [ref=e217]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e218]: − 9 000 F CFA
              - listitem [ref=e219]:
                - generic [ref=e225]:
                  - paragraph [ref=e226]:
                    - text: Remboursement d’un billet
                    - generic [ref=e227]: (débit)
                  - paragraph [ref=e228]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e229]:
                    - time [ref=e230]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e231]: − 18 000 F CFA
              - listitem [ref=e232]:
                - generic [ref=e238]:
                  - paragraph [ref=e239]:
                    - text: Remboursement d’un billet
                    - generic [ref=e240]: (débit)
                  - paragraph [ref=e241]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e242]:
                    - time [ref=e243]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e244]: − 30 000 F CFA
              - listitem [ref=e245]:
                - generic [ref=e251]:
                  - paragraph [ref=e252]:
                    - text: Remboursement d’un billet
                    - generic [ref=e253]: (débit)
                  - paragraph [ref=e254]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e255]:
                    - time [ref=e256]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e257]: − 15 000 F CFA
              - listitem [ref=e258]:
                - generic [ref=e264]:
                  - paragraph [ref=e265]:
                    - text: Remboursement d’un billet
                    - generic [ref=e266]: (débit)
                  - paragraph [ref=e267]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e268]:
                    - time [ref=e269]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e270]: − 15 000 F CFA
              - listitem [ref=e271]:
                - generic [ref=e277]:
                  - paragraph [ref=e278]:
                    - text: Remboursement d’un billet
                    - generic [ref=e279]: (débit)
                  - paragraph [ref=e280]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e281]:
                    - time [ref=e282]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e283]: − 9 000 F CFA
              - listitem [ref=e284]:
                - generic [ref=e290]:
                  - paragraph [ref=e291]:
                    - text: Remboursement d’un billet
                    - generic [ref=e292]: (débit)
                  - paragraph [ref=e293]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e294]:
                    - time [ref=e295]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e296]: − 15 000 F CFA
              - listitem [ref=e297]:
                - generic [ref=e303]:
                  - paragraph [ref=e304]:
                    - text: Remboursement d’un billet
                    - generic [ref=e305]: (débit)
                  - paragraph [ref=e306]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e307]:
                    - time [ref=e308]: mer. 16 déc. 2026 à 14:44
                - generic [ref=e309]: − 9 000 F CFA
              - listitem [ref=e310]:
                - generic [ref=e316]:
                  - paragraph [ref=e317]:
                    - text: Vente en ligne
                    - generic [ref=e318]: (crédit)
                  - paragraph [ref=e319]: « Concert des Lumières de Gorée »
                  - paragraph [ref=e320]:
                    - time [ref=e321]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e322]:
                      - text: · en attente, disponible le
                      - time [ref=e323]: sam. 19 déc. 2026 à 14:45
                - generic [ref=e324]: + 6 000 F CFA
              - listitem [ref=e325]:
                - generic [ref=e331]:
                  - paragraph [ref=e332]:
                    - text: Vente en ligne
                    - generic [ref=e333]: (crédit)
                  - paragraph [ref=e334]: « Brunch électro des Almadies »
                  - paragraph [ref=e335]:
                    - time [ref=e336]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e337]:
                      - text: · en attente, disponible le
                      - time [ref=e338]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e339]: + 75 000 F CFA
              - listitem [ref=e340]:
                - generic [ref=e346]:
                  - paragraph [ref=e347]:
                    - text: Vente en ligne
                    - generic [ref=e348]: (crédit)
                  - paragraph [ref=e349]: « Brunch électro des Almadies »
                  - paragraph [ref=e350]:
                    - time [ref=e351]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e352]:
                      - text: · en attente, disponible le
                      - time [ref=e353]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e354]: + 75 000 F CFA
              - listitem [ref=e355]:
                - generic [ref=e361]:
                  - paragraph [ref=e362]:
                    - text: Vente en ligne
                    - generic [ref=e363]: (crédit)
                  - paragraph [ref=e364]: « Brunch électro des Almadies »
                  - paragraph [ref=e365]:
                    - time [ref=e366]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e367]:
                      - text: · en attente, disponible le
                      - time [ref=e368]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e369]: + 75 000 F CFA
              - listitem [ref=e370]:
                - generic [ref=e376]:
                  - paragraph [ref=e377]:
                    - text: Vente en ligne
                    - generic [ref=e378]: (crédit)
                  - paragraph [ref=e379]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e380]:
                    - time [ref=e381]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e382]:
                      - text: · en attente, disponible le
                      - time [ref=e383]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e384]: + 37 500 F CFA
              - listitem [ref=e385]:
                - generic [ref=e391]:
                  - paragraph [ref=e392]:
                    - text: Vente en ligne
                    - generic [ref=e393]: (crédit)
                  - paragraph [ref=e394]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e395]:
                    - time [ref=e396]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e397]:
                      - text: · en attente, disponible le
                      - time [ref=e398]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e399]: + 37 500 F CFA
              - listitem [ref=e400]:
                - generic [ref=e406]:
                  - paragraph [ref=e407]:
                    - text: Vente en ligne
                    - generic [ref=e408]: (crédit)
                  - paragraph [ref=e409]: « Brunch électro des Almadies »
                  - paragraph [ref=e410]:
                    - time [ref=e411]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e412]:
                      - text: · en attente, disponible le
                      - time [ref=e413]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e414]: + 15 000 F CFA
              - listitem [ref=e415]:
                - generic [ref=e421]:
                  - paragraph [ref=e422]:
                    - text: Vente en ligne
                    - generic [ref=e423]: (crédit)
                  - paragraph [ref=e424]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e425]:
                    - time [ref=e426]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e427]:
                      - text: · en attente, disponible le
                      - time [ref=e428]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e429]: + 15 000 F CFA
              - listitem [ref=e430]:
                - generic [ref=e436]:
                  - paragraph [ref=e437]:
                    - text: Vente en ligne
                    - generic [ref=e438]: (crédit)
                  - paragraph [ref=e439]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e440]:
                    - time [ref=e441]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e442]:
                      - text: · en attente, disponible le
                      - time [ref=e443]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e444]: + 7 500 F CFA
              - listitem [ref=e445]:
                - generic [ref=e451]:
                  - paragraph [ref=e452]:
                    - text: Vente en ligne
                    - generic [ref=e453]: (crédit)
                  - paragraph [ref=e454]: « Nuit du Sabar — édition d’automne »
                  - paragraph [ref=e455]:
                    - time [ref=e456]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e457]:
                      - text: · en attente, disponible le
                      - time [ref=e458]: ven. 18 déc. 2026 à 20:30
                - generic [ref=e459]: + 10 000 F CFA
              - listitem [ref=e460]:
                - generic [ref=e466]:
                  - paragraph [ref=e467]:
                    - text: Vente en ligne
                    - generic [ref=e468]: (crédit)
                  - paragraph [ref=e469]: « Brunch électro des Almadies »
                  - paragraph [ref=e470]:
                    - time [ref=e471]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e472]:
                      - text: · en attente, disponible le
                      - time [ref=e473]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e474]: + 30 000 F CFA
              - listitem [ref=e475]:
                - generic [ref=e481]:
                  - paragraph [ref=e482]:
                    - text: Vente en ligne
                    - generic [ref=e483]: (crédit)
                  - paragraph [ref=e484]: « Brunch électro des Almadies »
                  - paragraph [ref=e485]:
                    - time [ref=e486]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e487]:
                      - text: · en attente, disponible le
                      - time [ref=e488]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e489]: + 15 000 F CFA
              - listitem [ref=e490]:
                - generic [ref=e496]:
                  - paragraph [ref=e497]:
                    - text: Vente en ligne
                    - generic [ref=e498]: (crédit)
                  - paragraph [ref=e499]: « Brunch électro des Almadies »
                  - paragraph [ref=e500]:
                    - time [ref=e501]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e502]:
                      - text: · en attente, disponible le
                      - time [ref=e503]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e504]: + 15 000 F CFA
              - listitem [ref=e505]:
                - generic [ref=e511]:
                  - paragraph [ref=e512]:
                    - text: Vente en ligne
                    - generic [ref=e513]: (crédit)
                  - paragraph [ref=e514]: « Brunch électro des Almadies »
                  - paragraph [ref=e515]:
                    - time [ref=e516]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e517]:
                      - text: · en attente, disponible le
                      - time [ref=e518]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e519]: + 30 000 F CFA
              - listitem [ref=e520]:
                - generic [ref=e526]:
                  - paragraph [ref=e527]:
                    - text: Vente en ligne
                    - generic [ref=e528]: (crédit)
                  - paragraph [ref=e529]: « Brunch électro des Almadies »
                  - paragraph [ref=e530]:
                    - time [ref=e531]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e532]:
                      - text: · en attente, disponible le
                      - time [ref=e533]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e534]: + 15 000 F CFA
              - listitem [ref=e535]:
                - generic [ref=e541]:
                  - paragraph [ref=e542]:
                    - text: Vente en ligne
                    - generic [ref=e543]: (crédit)
                  - paragraph [ref=e544]: « Brunch électro des Almadies »
                  - paragraph [ref=e545]:
                    - time [ref=e546]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e547]:
                      - text: · en attente, disponible le
                      - time [ref=e548]: ven. 18 déc. 2026 à 20:45
                - generic [ref=e549]: + 30 000 F CFA
              - listitem [ref=e550]:
                - generic [ref=e556]:
                  - paragraph [ref=e557]:
                    - text: Vente en ligne
                    - generic [ref=e558]: (crédit)
                  - paragraph [ref=e559]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e560]:
                    - time [ref=e561]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e562]:
                      - text: · en attente, disponible le
                      - time [ref=e563]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e564]: + 9 000 F CFA
              - listitem [ref=e565]:
                - generic [ref=e571]:
                  - paragraph [ref=e572]:
                    - text: Vente en ligne
                    - generic [ref=e573]: (crédit)
                  - paragraph [ref=e574]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e575]:
                    - time [ref=e576]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e577]:
                      - text: · en attente, disponible le
                      - time [ref=e578]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e579]: + 9 000 F CFA
              - listitem [ref=e580]:
                - generic [ref=e586]:
                  - paragraph [ref=e587]:
                    - text: Vente en ligne
                    - generic [ref=e588]: (crédit)
                  - paragraph [ref=e589]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e590]:
                    - time [ref=e591]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e592]:
                      - text: · en attente, disponible le
                      - time [ref=e593]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e594]: + 18 000 F CFA
              - listitem [ref=e595]:
                - generic [ref=e601]:
                  - paragraph [ref=e602]:
                    - text: Vente en ligne
                    - generic [ref=e603]: (crédit)
                  - paragraph [ref=e604]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e605]:
                    - time [ref=e606]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e607]:
                      - text: · en attente, disponible le
                      - time [ref=e608]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e609]: + 9 000 F CFA
              - listitem [ref=e610]:
                - generic [ref=e616]:
                  - paragraph [ref=e617]:
                    - text: Vente en ligne
                    - generic [ref=e618]: (crédit)
                  - paragraph [ref=e619]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e620]:
                    - time [ref=e621]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e622]:
                      - text: · en attente, disponible le
                      - time [ref=e623]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e624]: + 30 000 F CFA
              - listitem [ref=e625]:
                - generic [ref=e631]:
                  - paragraph [ref=e632]:
                    - text: Vente en ligne
                    - generic [ref=e633]: (crédit)
                  - paragraph [ref=e634]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e635]:
                    - time [ref=e636]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e637]:
                      - text: · en attente, disponible le
                      - time [ref=e638]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e639]: + 15 000 F CFA
              - listitem [ref=e640]:
                - generic [ref=e646]:
                  - paragraph [ref=e647]:
                    - text: Vente en ligne
                    - generic [ref=e648]: (crédit)
                  - paragraph [ref=e649]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e650]:
                    - time [ref=e651]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e652]:
                      - text: · en attente, disponible le
                      - time [ref=e653]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e654]: + 15 000 F CFA
              - listitem [ref=e655]:
                - generic [ref=e661]:
                  - paragraph [ref=e662]:
                    - text: Vente en ligne
                    - generic [ref=e663]: (crédit)
                  - paragraph [ref=e664]: « Croisière musicale vers Gorée »
                  - paragraph [ref=e665]:
                    - time [ref=e666]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e667]:
                      - text: · en attente, disponible le
                      - time [ref=e668]: ven. 18 déc. 2026 à 21:45
                - generic [ref=e669]: + 30 000 F CFA
              - listitem [ref=e670]:
                - generic [ref=e676]:
                  - paragraph [ref=e677]:
                    - text: Vente en ligne
                    - generic [ref=e678]: (crédit)
                  - paragraph [ref=e679]: « Soirée Kora & Lumières »
                  - paragraph [ref=e680]:
                    - time [ref=e681]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e682]:
                      - text: · en attente, disponible le
                      - time [ref=e683]: lun. 4 janv. 2027 à 23:30
                - generic [ref=e684]: + 12 000 F CFA
              - listitem [ref=e685]:
                - generic [ref=e691]:
                  - paragraph [ref=e692]:
                    - text: Vente en ligne
                    - generic [ref=e693]: (crédit)
                  - paragraph [ref=e694]: « Soirée Kora & Lumières »
                  - paragraph [ref=e695]:
                    - time [ref=e696]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e697]:
                      - text: · en attente, disponible le
                      - time [ref=e698]: lun. 4 janv. 2027 à 23:30
                - generic [ref=e699]: + 12 000 F CFA
              - listitem [ref=e700]:
                - generic [ref=e706]:
                  - paragraph [ref=e707]:
                    - text: Vente en ligne
                    - generic [ref=e708]: (crédit)
                  - paragraph [ref=e709]: « Soirée Kora & Lumières »
                  - paragraph [ref=e710]:
                    - time [ref=e711]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e712]:
                      - text: · en attente, disponible le
                      - time [ref=e713]: lun. 4 janv. 2027 à 23:30
                - generic [ref=e714]: + 6 000 F CFA
              - listitem [ref=e715]:
                - generic [ref=e721]:
                  - paragraph [ref=e722]:
                    - text: Vente en ligne
                    - generic [ref=e723]: (crédit)
                  - paragraph [ref=e724]: « Soirée Kora & Lumières »
                  - paragraph [ref=e725]:
                    - time [ref=e726]: mer. 16 déc. 2026 à 14:44
                    - generic [ref=e727]:
                      - text: · en attente, disponible le
                      - time [ref=e728]: lun. 4 janv. 2027 à 23:30
                - generic [ref=e729]: + 12 000 F CFA
              - listitem [ref=e730]:
                - generic [ref=e736]:
                  - paragraph [ref=e737]:
                    - text: Vente en ligne
                    - generic [ref=e738]: (crédit)
                  - paragraph [ref=e739]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e740]:
                    - time [ref=e741]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e742]:
                      - text: · en attente, disponible le
                      - time [ref=e743]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e744]: + 12 000 F CFA
              - listitem [ref=e745]:
                - generic [ref=e751]:
                  - paragraph [ref=e752]:
                    - text: Vente en ligne
                    - generic [ref=e753]: (crédit)
                  - paragraph [ref=e754]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e755]:
                    - time [ref=e756]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e757]:
                      - text: · en attente, disponible le
                      - time [ref=e758]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e759]: + 24 000 F CFA
              - listitem [ref=e760]:
                - generic [ref=e766]:
                  - paragraph [ref=e767]:
                    - text: Vente en ligne
                    - generic [ref=e768]: (crédit)
                  - paragraph [ref=e769]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e770]:
                    - time [ref=e771]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e772]:
                      - text: · en attente, disponible le
                      - time [ref=e773]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e774]: + 12 000 F CFA
              - listitem [ref=e775]:
                - generic [ref=e781]:
                  - paragraph [ref=e782]:
                    - text: Vente en ligne
                    - generic [ref=e783]: (crédit)
                  - paragraph [ref=e784]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e785]:
                    - time [ref=e786]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e787]:
                      - text: · en attente, disponible le
                      - time [ref=e788]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e789]: + 12 000 F CFA
              - listitem [ref=e790]:
                - generic [ref=e796]:
                  - paragraph [ref=e797]:
                    - text: Vente en ligne
                    - generic [ref=e798]: (crédit)
                  - paragraph [ref=e799]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e800]:
                    - time [ref=e801]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e802]:
                      - text: · en attente, disponible le
                      - time [ref=e803]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e804]: + 24 000 F CFA
              - listitem [ref=e805]:
                - generic [ref=e811]:
                  - paragraph [ref=e812]:
                    - text: Vente en ligne
                    - generic [ref=e813]: (crédit)
                  - paragraph [ref=e814]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e815]:
                    - time [ref=e816]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e817]:
                      - text: · en attente, disponible le
                      - time [ref=e818]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e819]: + 12 000 F CFA
              - listitem [ref=e820]:
                - generic [ref=e826]:
                  - paragraph [ref=e827]:
                    - text: Vente en ligne
                    - generic [ref=e828]: (crédit)
                  - paragraph [ref=e829]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e830]:
                    - time [ref=e831]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e832]:
                      - text: · en attente, disponible le
                      - time [ref=e833]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e834]: + 7 500 F CFA
              - listitem [ref=e835]:
                - generic [ref=e841]:
                  - paragraph [ref=e842]:
                    - text: Vente en ligne
                    - generic [ref=e843]: (crédit)
                  - paragraph [ref=e844]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e845]:
                    - time [ref=e846]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e847]:
                      - text: · en attente, disponible le
                      - time [ref=e848]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e849]: + 15 000 F CFA
              - listitem [ref=e850]:
                - generic [ref=e856]:
                  - paragraph [ref=e857]:
                    - text: Vente en ligne
                    - generic [ref=e858]: (crédit)
                  - paragraph [ref=e859]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e860]:
                    - time [ref=e861]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e862]:
                      - text: · en attente, disponible le
                      - time [ref=e863]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e864]: + 7 500 F CFA
              - listitem [ref=e865]:
                - generic [ref=e871]:
                  - paragraph [ref=e872]:
                    - text: Vente en ligne
                    - generic [ref=e873]: (crédit)
                  - paragraph [ref=e874]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e875]:
                    - time [ref=e876]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e877]:
                      - text: · en attente, disponible le
                      - time [ref=e878]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e879]: + 22 500 F CFA
              - listitem [ref=e880]:
                - generic [ref=e886]:
                  - paragraph [ref=e887]:
                    - text: Vente en ligne
                    - generic [ref=e888]: (crédit)
                  - paragraph [ref=e889]: « Festival Jazz sur le Fleuve »
                  - paragraph [ref=e890]:
                    - time [ref=e891]: mer. 16 déc. 2026 à 14:43
                    - generic [ref=e892]:
                      - text: · en attente, disponible le
                      - time [ref=e893]: jeu. 31 déc. 2026 à 00:00
                - generic [ref=e894]: + 15 000 F CFA
    - navigation "Navigation rapide":
      - generic [ref=e895]:
        - link "Accueil" [ref=e896] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e903] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e907] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e915] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e919] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e924]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de partenaire-finances__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```