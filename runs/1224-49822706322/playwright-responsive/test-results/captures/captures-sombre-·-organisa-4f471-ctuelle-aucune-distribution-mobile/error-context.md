# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-categorie-invitations — Catégorie sans aucun canal : aide factuelle, aucune distribution
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-categorie-invitations__mobile__sombre.png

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
- generic [ref=e1]:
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
        - generic [ref=e44]:
          - link "Retour à mes événements" [ref=e46] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=e52]:
            - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
            - heading "Modifier l’événement" [level=1] [ref=e57]
            - paragraph [ref=e58]: Nuit du Sabar — édition d’automne
        - status [ref=e59]:
          - generic [ref=e64]:
            - paragraph [ref=e65]: "Votre événement est validé : ce que vos modifications changent"
            - list [ref=e67]:
              - listitem [ref=e68]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
              - listitem [ref=e69]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
              - listitem [ref=e70]: "Titre : les détenteurs de billets sont prévenus dans l’application."
              - listitem [ref=e71]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
              - listitem [ref=e72]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
              - listitem [ref=e73]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
        - navigation "Étapes du formulaire" [ref=e74]:
          - paragraph [ref=e75]: Étape 4 sur 5 — Billetterie
          - list [ref=e76]:
            - listitem [ref=e77]:
              - 'button "Étape 1 : Informations générales (terminée)" [ref=e78] [cursor=pointer]'
            - listitem [ref=e83]:
              - 'button "Étape 2 : Programme (terminée)" [ref=e84] [cursor=pointer]'
            - listitem [ref=e89]:
              - 'button "Étape 3 : Accès et informations pratiques (terminée)" [ref=e90] [cursor=pointer]'
            - listitem [ref=e95]:
              - 'button "Étape 4 : Billetterie" [ref=e96] [cursor=pointer]':
                - generic [aria-hidden] [ref=e97]: "4"
            - listitem [ref=e99]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e100] [cursor=pointer]':
                - generic [aria-hidden] [ref=e101]: "5"
            - listitem [ref=e103]:
              - button "Vérifier avant d’envoyer" [ref=e104] [cursor=pointer]
        - generic [ref=e110]:
          - heading "Billetterie" [active] [level=2] [ref=e111]
          - generic [ref=e113]:
            - paragraph [ref=e114]: Chaque catégorie s’enregistre séparément. Le prix ne change plus dès qu’un billet est vendu ou réservé ; la quantité ne descend jamais sous les ventes.
            - region [ref=e115]:
              - generic [ref=e116]:
                - generic [ref=e117]:
                  - heading "Invités de la production" [level=3] [ref=e118]
                  - paragraph [ref=e119]: Aucun billet vendu · Invitations seulement
                - button "Supprimer la catégorie Invités de la production" [ref=e120] [cursor=pointer]
              - generic [ref=e125]:
                - generic [ref=e126]:
                  - generic [ref=e128]:
                    - text: Nom de la catégorie*
                    - generic [ref=e129]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e130]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Invités de la production
                - generic [ref=e131]:
                  - generic [ref=e133]:
                    - text: Prix (F CFA)*
                    - generic [ref=e134]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [ref=e135]: "0"
                  - paragraph [ref=e136]: "Billet payant : 100 F CFA au moins. 0 pour une entrée gratuite."
                - generic [ref=e137]:
                  - generic [ref=e139]:
                    - text: Quantité mise en vente*
                    - generic [ref=e140]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e141]: "10"
                  - paragraph [ref=e142]: Nombre de billets de cette catégorie (1 à 100 000).
                - paragraph [ref=e143]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - generic [ref=e144]:
                  - generic [ref=e145]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e147]: "10"
                  - paragraph [ref=e148]: De 1 à 50 billets.
                - generic [ref=e149]:
                  - generic [ref=e150]: Début de la vente
                  - textbox "Début de la vente" [ref=e152]: 2026-12-04T14:43
                  - paragraph [ref=e153]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e154]:
                  - generic [ref=e155]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e157]
                  - paragraph [ref=e158]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e159]:
                  - generic [ref=e160]:
                    - generic [ref=e161]: Détail affiché aux acheteurs
                    - generic [ref=e162]: 47 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e163]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Places réservées aux invités de l’organisateur.
                - group "Où vendre cette catégorie" [ref=e164]:
                  - generic [ref=e166]:
                    - generic [ref=e167]:
                      - generic [ref=e168] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [ref=e169]
                        - text: Vendue en ligne
                      - paragraph [ref=e170]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e171]:
                      - generic [ref=e172] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [ref=e173]
                        - text: Vendue au guichet
                      - paragraph [ref=e174]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e175]: "Résultat : Invitations seulement"
                  - paragraph [ref=e176]:
                    - generic [ref=e179]: Cette catégorie n’est vendue ni en ligne ni au guichet. Distribuez ses billets depuis l’onglet Invitations du pilotage.
                - group "Au contrôle des entrées" [ref=e180]:
                  - generic [ref=e183]:
                    - generic [ref=e184]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e185]:
                      - radio "Blanc" [ref=e186] [cursor=pointer]
                      - radio "Argent" [ref=e189] [cursor=pointer]
                      - radio "Rose" [ref=e192] [cursor=pointer]
                      - radio "Turquoise" [checked] [ref=e195] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e200] [cursor=pointer]
                      - radio "Violet" [ref=e203] [cursor=pointer]
                      - radio "Noir" [ref=e206] [cursor=pointer]
                    - paragraph [ref=e209]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e210]:
                    - generic [ref=e211]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e213]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e214]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e217] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e218]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e220]
            - region [ref=e222]:
              - generic [ref=e224]:
                - heading "Carré presse" [level=3] [ref=e225]
                - paragraph [ref=e226]: 1 billet vendu · Sur place uniquement
              - generic [ref=e227]:
                - generic [ref=e228]:
                  - generic [ref=e230]:
                    - text: Nom de la catégorie*
                    - generic [ref=e231]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e232]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Carré presse
                - generic [ref=e233]:
                  - generic [ref=e235]:
                    - text: Prix (F CFA)*
                    - generic [ref=e236]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e241]: "10000"
                - generic [ref=e242]:
                  - generic [ref=e244]:
                    - text: Quantité mise en vente*
                    - generic [ref=e245]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e246]: "10"
                  - paragraph [ref=e247]: "Jamais sous les ventes : 1 billet vendu, 0 en cours de paiement."
                - paragraph [ref=e248]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e249]:
                  - generic [ref=e253]: "Prix verrouillé : 1 billet vendu. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e254]:
                  - generic [ref=e255]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e257]: "10"
                  - paragraph [ref=e258]: De 1 à 50 billets.
                - generic [ref=e259]:
                  - generic [ref=e260]: Début de la vente
                  - textbox "Début de la vente" [ref=e262]: 2026-12-04T14:43
                  - paragraph [ref=e263]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e264]:
                  - generic [ref=e265]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e267]
                  - paragraph [ref=e268]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e269]:
                  - generic [ref=e270]:
                    - generic [ref=e271]: Détail affiché aux acheteurs
                    - generic [ref=e272]: 30 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e273]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Réservé aux médias accrédités.
                - group "Où vendre cette catégorie" [ref=e274]:
                  - generic [ref=e276]:
                    - generic [ref=e277]:
                      - generic [ref=e278] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [ref=e279]
                        - text: Vendue en ligne
                      - paragraph [ref=e280]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e281]:
                      - generic [ref=e282] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e283]
                        - text: Vendue au guichet
                      - paragraph [ref=e284]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e285]: "Résultat : Sur place uniquement"
                - group "Au contrôle des entrées" [ref=e286]:
                  - generic [ref=e289]:
                    - generic [ref=e290]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e291]:
                      - radio "Blanc" [ref=e292] [cursor=pointer]
                      - radio "Argent" [ref=e295] [cursor=pointer]
                      - radio "Rose" [checked] [ref=e298] [cursor=pointer]
                      - radio "Turquoise" [ref=e303] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e306] [cursor=pointer]
                      - radio "Violet" [ref=e309] [cursor=pointer]
                      - radio "Noir" [ref=e312] [cursor=pointer]
                    - paragraph [ref=e315]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e316]:
                    - generic [ref=e317]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e319]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e320]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e323] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e324]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e326]
            - region [ref=e328]:
              - generic [ref=e330]:
                - heading "VIP" [level=3] [ref=e331]
                - paragraph [ref=e332]: 10 billets vendus · En ligne et au guichet
              - generic [ref=e333]:
                - generic [ref=e334]:
                  - generic [ref=e336]:
                    - text: Nom de la catégorie*
                    - generic [ref=e337]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e338]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: VIP
                - generic [ref=e339]:
                  - generic [ref=e341]:
                    - text: Prix (F CFA)*
                    - generic [ref=e342]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e347]: "15000"
                - generic [ref=e348]:
                  - generic [ref=e350]:
                    - text: Quantité mise en vente*
                    - generic [ref=e351]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e352]: "50"
                  - paragraph [ref=e353]: "Jamais sous les ventes : 10 billets vendus, 0 en cours de paiement."
                - paragraph [ref=e354]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e355]:
                  - generic [ref=e359]: "Prix verrouillé : 10 billets vendus. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e360]:
                  - generic [ref=e361]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e363]: "10"
                  - paragraph [ref=e364]: De 1 à 50 billets.
                - generic [ref=e365]:
                  - generic [ref=e366]: Début de la vente
                  - textbox "Début de la vente" [ref=e368]: 2026-12-04T14:43
                  - paragraph [ref=e369]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e370]:
                  - generic [ref=e371]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e373]
                  - paragraph [ref=e374]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e375]:
                  - generic [ref=e376]:
                    - generic [ref=e377]: Détail affiché aux acheteurs
                    - generic [ref=e378]: 48 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e379]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Carré assis, entrée dédiée, une boisson offerte.
                - group "Où vendre cette catégorie" [ref=e380]:
                  - generic [ref=e382]:
                    - generic [ref=e383]:
                      - generic [ref=e384] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [checked] [ref=e385]
                        - text: Vendue en ligne
                      - paragraph [ref=e386]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e387]:
                      - generic [ref=e388] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e389]
                        - text: Vendue au guichet
                      - paragraph [ref=e390]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e391]: "Résultat : En ligne et au guichet"
                - group "Au contrôle des entrées" [ref=e392]:
                  - generic [ref=e395]:
                    - generic [ref=e396]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e397]:
                      - radio "Blanc" [ref=e398] [cursor=pointer]
                      - radio "Argent" [ref=e401] [cursor=pointer]
                      - radio "Rose" [ref=e404] [cursor=pointer]
                      - radio "Turquoise" [ref=e407] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e410] [cursor=pointer]
                      - radio "Violet" [checked] [ref=e413] [cursor=pointer]
                      - radio "Noir" [ref=e418] [cursor=pointer]
                    - paragraph [ref=e421]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e422]:
                    - generic [ref=e423]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e425]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e426]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e429] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e430]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e432]
            - region [ref=e434]:
              - generic [ref=e436]:
                - heading "Prévente" [level=3] [ref=e437]
                - paragraph [ref=e438]: 22 billets vendus · Vente fermée
              - generic [ref=e439]:
                - generic [ref=e440]:
                  - generic [ref=e442]:
                    - text: Nom de la catégorie*
                    - generic [ref=e443]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e444]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Prévente
                - generic [ref=e445]:
                  - generic [ref=e447]:
                    - text: Prix (F CFA)*
                    - generic [ref=e448]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e453]: "3000"
                - generic [ref=e454]:
                  - generic [ref=e456]:
                    - text: Quantité mise en vente*
                    - generic [ref=e457]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e458]: "40"
                  - paragraph [ref=e459]: "Jamais sous les ventes : 22 billets vendus, 0 en cours de paiement."
                - paragraph [ref=e460]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e461]:
                  - generic [ref=e465]: "Prix verrouillé : 22 billets vendus. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e466]:
                  - generic [ref=e467]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e469]: "10"
                  - paragraph [ref=e470]: De 1 à 50 billets.
                - generic [ref=e471]:
                  - generic [ref=e472]: Début de la vente
                  - textbox "Début de la vente" [ref=e474]: 2026-12-04T14:43
                  - paragraph [ref=e475]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e476]:
                  - generic [ref=e477]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e479]
                  - paragraph [ref=e480]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e481]:
                  - generic [ref=e482]:
                    - generic [ref=e483]: Détail affiché aux acheteurs
                    - generic [ref=e484]: 26 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e485]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Tarif réduit, vente close.
                - group "Où vendre cette catégorie" [ref=e486]:
                  - generic [ref=e488]:
                    - generic [ref=e489]:
                      - generic [ref=e490] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [checked] [ref=e491]
                        - text: Vendue en ligne
                      - paragraph [ref=e492]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e493]:
                      - generic [ref=e494] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e495]
                        - text: Vendue au guichet
                      - paragraph [ref=e496]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e497]: "Résultat : En ligne et au guichet"
                - group "Au contrôle des entrées" [ref=e498]:
                  - generic [ref=e501]:
                    - generic [ref=e502]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e503]:
                      - radio "Blanc" [checked] [ref=e504] [cursor=pointer]
                      - radio "Argent" [ref=e509] [cursor=pointer]
                      - radio "Rose" [ref=e512] [cursor=pointer]
                      - radio "Turquoise" [ref=e515] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e518] [cursor=pointer]
                      - radio "Violet" [ref=e521] [cursor=pointer]
                      - radio "Noir" [ref=e524] [cursor=pointer]
                    - paragraph [ref=e527]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e528]:
                    - generic [ref=e529]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e531]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e532]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e535] [cursor=pointer]:
                  - checkbox "Catégorie active" [ref=e536]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e538]
            - region [ref=e540]:
              - generic [ref=e542]:
                - heading "Standard" [level=3] [ref=e543]
                - paragraph [ref=e544]: 50 billets vendus, 2 en cours de paiement · En ligne et au guichet
              - generic [ref=e545]:
                - generic [ref=e546]:
                  - generic [ref=e548]:
                    - text: Nom de la catégorie*
                    - generic [ref=e549]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e550]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Standard
                - generic [ref=e551]:
                  - generic [ref=e553]:
                    - text: Prix (F CFA)*
                    - generic [ref=e554]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e559]: "5000"
                - generic [ref=e560]:
                  - generic [ref=e562]:
                    - text: Quantité mise en vente*
                    - generic [ref=e563]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e564]: "180"
                  - paragraph [ref=e565]: "Jamais sous les ventes : 50 billets vendus, 2 en cours de paiement."
                - paragraph [ref=e566]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e567]:
                  - generic [ref=e571]: "Prix verrouillé : 50 billets vendus, 2 billets en cours de paiement. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e572]:
                  - generic [ref=e573]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e575]: "10"
                  - paragraph [ref=e576]: De 1 à 50 billets.
                - generic [ref=e577]:
                  - generic [ref=e578]: Début de la vente
                  - textbox "Début de la vente" [ref=e580]: 2026-12-04T14:43
                  - paragraph [ref=e581]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e582]:
                  - generic [ref=e583]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e585]
                  - paragraph [ref=e586]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e587]:
                  - generic [ref=e588]:
                    - generic [ref=e589]: Détail affiché aux acheteurs
                    - generic [ref=e590]: 20 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e591]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Accès à l’esplanade.
                - group "Où vendre cette catégorie" [ref=e592]:
                  - generic [ref=e594]:
                    - generic [ref=e595]:
                      - generic [ref=e596] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [checked] [ref=e597]
                        - text: Vendue en ligne
                      - paragraph [ref=e598]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e599]:
                      - generic [ref=e600] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e601]
                        - text: Vendue au guichet
                      - paragraph [ref=e602]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e603]: "Résultat : En ligne et au guichet"
                - group "Au contrôle des entrées" [ref=e604]:
                  - generic [ref=e607]:
                    - generic [ref=e608]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e609]:
                      - radio "Blanc" [ref=e610] [cursor=pointer]
                      - radio "Argent" [ref=e613] [cursor=pointer]
                      - radio "Rose" [ref=e616] [cursor=pointer]
                      - radio "Turquoise" [ref=e619] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e622] [cursor=pointer]
                      - radio "Violet" [ref=e625] [cursor=pointer]
                      - radio "Noir" [checked] [ref=e628] [cursor=pointer]
                    - paragraph [ref=e633]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e634]:
                    - generic [ref=e635]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e637]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e638]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e641] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e642]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e644]
            - button "Ajouter une catégorie" [ref=e647] [cursor=pointer]
          - generic [ref=e651]:
            - button "Précédent" [ref=e652] [cursor=pointer]
            - generic [ref=e657]:
              - button "Suivant" [ref=e658] [cursor=pointer]
              - button "Enregistrer les modifications" [ref=e663] [cursor=pointer]
  - alert [ref=e670]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-categorie-invitations__mobile__sombre.png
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