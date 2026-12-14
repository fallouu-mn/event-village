# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> paiement-encadre — Paiement de billets — encadré avant paiement (pas de rétractation, cases)
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de paiement-encadre (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "360 px : textes qui se chevauchent : span.block.text-sm « Mobile Money » sur span.text-sm.font-semibold « Total à payer » (21×2 px) ; label.mb-1.5.block « Numéro Mobile Money du payeur * » sur p.font-semibold.text-foreground-strong « Pas de rétractation » (14×8 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur span.pointer-events-none.absolute « +221 » (7×13 px) ; span.pointer-events-none.absolute « +221 » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (7×7 px) ; p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » sur p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » (131×9 px) ; p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (251×4 px) ; p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » sur p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » (144×9 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur p.text-sm.font-semibold « Récapitulatif » (60×12 px) ; p.text-sm.font-semibold « Récapitulatif » sur p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » (60×5 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur p.line-clamp-2.text-sm « Nuit du Sabar — édition d’automne (1 × Standard) » (223×12 px) ; p.line-clamp-2.text-sm « Nuit du Sabar — édition d’automne (1 × Standard) » sur p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » (215×5 px) ; a.inline-flex.min-h-11 « Voir les conditions » sur dt.text-muted-foreground « Frais de service (5 %) » (78×9 px)",
+   "768 px : textes qui se chevauchent : span.text-sm.font-semibold « Total à payer » sur span.pointer-events-none.absolute « +221 » (36×15 px) ; p.font-semibold.text-foreground-strong « Pas de rétractation » sur p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » (130×15 px) ; p.text-sm.font-semibold « Récapitulatif » sur p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » (60×18 px) ; p.line-clamp-2.text-sm « Nuit du Sabar — édition d’automne (1 × Standard) » sur p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » (305×13 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur dt.text-muted-foreground « Prix des billets » (69×10 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur dd.whitespace-nowrap.font-semibold « 5 000 F CFA » (75×10 px) ; dt.text-muted-foreground « Prix des billets » sur p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » (69×7 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur dt.text-muted-foreground « Frais de service (5 %) » (78×3 px) ; span « J’accepte les conditions générales (version 1.0, l » sur span « Vos places restent réservées pendant le paiement ; » (157×16 px) ; span « Vos places restent réservées pendant le paiement ; » sur span « Je comprends qu’il n’y a pas de droit de rétractat » (225×4 px) ; span « Je comprends qu’il n’y a pas de droit de rétractat » sur span « Vous recevrez votre billet, avec son QR code, dans » (293×6 px) ; span.text-base.font-bold « Glisser pour payer » sur span « Paiement sécurisé par SamirPay. Votre code secret  » (143×7 px)",
+   "1440 px : textes qui se chevauchent : label.mb-1.5.block « Numéro Mobile Money du payeur * » sur p.font-semibold.text-foreground-strong « Pas de rétractation » (14×3 px) ; span.pointer-events-none.absolute « +221 » sur p.text-foreground « Remboursé si l’événement est annulé, reporté de pl » (7×18 px) ; p.text-foreground « Un remboursement arrive au plus tard 15 jours aprè » sur p.mt-1.5.text-sm « Numéro de votre profil. Modifiez-le si un autre co » (360×18 px) ; p.text-muted-foreground « Vendu par Baobab Scène (Baobab Scène Productions), » sur p.text-sm.font-semibold « Récapitulatif » (60×17 px) ; p.line-clamp-2.text-sm « Nuit du Sabar — édition d’automne (1 × Standard) » sur a.inline-flex.min-h-11 « Voir les conditions » (122×2 px) ; dt.text-muted-foreground « Frais de service (5 %) » sur span « J’accepte les conditions générales (version 1.0, l » (89×3 px) ; dd.whitespace-nowrap.font-semibold « 250 F CFA » sur span « J’accepte les conditions générales (version 1.0, l » (54×3 px) ; span « J’accepte les conditions générales (version 1.0, l » sur dt.font-semibold.text-foreground-strong « Total à payer » (71×13 px) ; span.text-base.font-bold « Glisser pour payer » sur span « Vos places restent réservées pendant le paiement ; » (143×8 px) ; span « Vos places restent réservées pendant le paiement ; » sur span.text-sm.font-semibold « 5 250 F CFA » (78×7 px) ; span.text-sm.font-semibold « 5 250 F CFA » sur span « Vos places restent réservées pendant le paiement ; » (57×9 px) ; span « Vous recevrez votre billet, avec son QR code, dans » sur span.min-w-0 « Confirmer le paiement » (153×3 px)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - navigation "Rubriques" [ref=f2e13]:
          - link "Accueil" [ref=f2e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f2e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f2e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f2e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e24]:
        - button "Notifications, 13 non lues" [ref=f2e26] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e30]: "13"
        - button "Fatou Mbaye" [ref=f2e32] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e33]: FM
    - main [ref=f2e37]:
      - generic [ref=f2e39]:
        - region [ref=f2e40]:
          - generic [ref=f2e42]:
            - link "Retour aux événements" [ref=f2e43] [cursor=pointer]:
              - /url: /explore
              - generic [aria-hidden] [ref=f2e46]: Retour aux événements
            - generic [ref=f2e47]:
              - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e48] [cursor=pointer]'
              - button "Partager l’événement" [ref=f2e51] [cursor=pointer]:
                - generic [aria-hidden] [ref=f2e58]: Partager
          - generic [ref=f2e59]:
            - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=f2e61]
            - generic [ref=f2e62]:
              - generic [ref=f2e63]: Concerts & Musique
              - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=f2e66]
              - paragraph [ref=f2e67]: Organisé par Baobab Scène
              - list "Date et lieu" [ref=f2e68]:
                - listitem [ref=f2e69]:
                  - generic [ref=f2e72]:
                    - generic [ref=f2e73]: Lundi 14 décembre 2026 à 15:30
                    - generic [ref=f2e74]: Jusqu’à 20:30
                - listitem [ref=f2e75]:
                  - generic [ref=f2e79]:
                    - generic [ref=f2e80]: Esplanade de la Corniche Ouest
                    - generic [ref=f2e81]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - paragraph [ref=f2e83]:
                - generic [aria-hidden] [ref=f2e87]: Commence dans 24 min 50 s
                - generic [ref=f2e88]: Commence dans 25 minutes
        - generic [ref=f2e90]:
          - article [ref=f2e91]:
            - list "Infos de l’événement" [ref=f2e92]:
              - listitem [ref=f2e93]:
                - generic [ref=f2e97]:
                  - paragraph [ref=f2e98]: Billet dans l’application
                  - paragraph [ref=f2e99]: Présentez son QR code à l’entrée, depuis Mes billets.
            - region [ref=f2e100]:
              - heading "À propos" [level=2] [ref=f2e101]
              - paragraph [ref=f2e102]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
            - region [ref=f2e103]:
              - heading "Programme" [level=2] [ref=f2e104]
              - list [ref=f2e105]:
                - listitem [ref=f2e106]:
                  - generic [ref=f2e108]:
                    - paragraph [ref=f2e109]: 19:30
                    - generic [ref=f2e110]: Activité
                  - paragraph [ref=f2e112]: Ouverture des portes
                - listitem [ref=f2e113]:
                  - generic [ref=f2e115]:
                    - paragraph [ref=f2e116]: 20:30
                    - generic [ref=f2e117]: Artiste
                  - paragraph [ref=f2e119]: Première partie
                  - paragraph [ref=f2e120]: Troupe Kër Gëstu
                - listitem [ref=f2e121]:
                  - generic [ref=f2e123]:
                    - paragraph [ref=f2e124]: 22:00
                    - generic [ref=f2e125]: Artiste
                  - paragraph [ref=f2e127]: Grand cercle de sabar
                  - paragraph [ref=f2e128]: Ensemble Ndawrabine des Parcelles
                - listitem [ref=f2e129]:
                  - generic [ref=f2e131]:
                    - paragraph [ref=f2e132]: 23:30
                    - generic [ref=f2e133]: Activité
                  - paragraph [ref=f2e135]: Bœuf final avec le public
            - region [ref=f2e136]:
              - heading "Lieu et accès" [level=2] [ref=f2e137]
              - generic [ref=f2e138]:
                - paragraph [ref=f2e139]: Esplanade de la Corniche Ouest
                - paragraph [ref=f2e140]: Esplanade de la Corniche Ouest, Dakar · Dakar
              - generic [ref=f2e141]:
                - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=f2e148]:
                  - generic [ref=f2e149]: Nuit du Sabar — édition d’a…
                - button "Afficher la carte" [ref=f2e153] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e158] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
              - generic [ref=f2e168]:
                - generic [ref=f2e175]:
                  - paragraph [ref=f2e176]: Stationnement
                  - generic [ref=f2e177]: Stationnement surveillé à proximité.
                - generic [ref=f2e183]:
                  - paragraph [ref=f2e184]: Paiement
                  - generic [ref=f2e185]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                - generic [ref=f2e191]:
                  - paragraph [ref=f2e192]: Règlement et consignes
                  - generic [ref=f2e193]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
            - region "Organisateur" [ref=f2e194]:
              - generic [ref=f2e196]:
                - paragraph [ref=f2e197]: Organisateur
                - paragraph [ref=f2e198]: Baobab Scène
              - 'link "Voir sa page : Baobab Scène" [ref=f2e199] [cursor=pointer]':
                - /url: /p/baobab-scene
                - text: Voir sa page
                - generic [ref=f2e202]: ": Baobab Scène"
            - paragraph [ref=f2e203]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e204] [cursor=pointer]:
                - /url: /signaler?type=EVENT&id=5ecb6817-03d1-49b7-8170-51136ddbe9a1
          - complementary [ref=f2e205]:
            - generic [ref=f2e206]:
              - generic [ref=f2e208]:
                - heading "Billetterie" [level=2] [ref=f2e209]
                - paragraph [ref=f2e210]: "Choisissez vos billets : places mises à jour en direct."
              - list "Catégories de billets" [ref=f2e211]:
                - listitem [ref=f2e212]:
                  - generic [ref=f2e214]:
                    - generic [ref=f2e215]:
                      - heading "VIP" [level=3] [ref=f2e216]
                      - paragraph [ref=f2e217]: 15 000 F CFA
                      - paragraph [ref=f2e218]: Frais de service en plus
                      - paragraph [ref=f2e219]: Disponible
                      - paragraph [ref=f2e220]: Carré assis, entrée dédiée, une boisson offerte.
                    - group "Quantité VIP" [ref=f2e221]:
                      - button "Retirer un billet VIP" [disabled] [ref=f2e222]
                      - status [ref=f2e225]: "0"
                      - button "Ajouter un billet VIP" [ref=f2e226] [cursor=pointer]
                - listitem [ref=f2e229]:
                  - generic [ref=f2e231]:
                    - generic [ref=f2e232]:
                      - heading "Standard" [level=3] [ref=f2e233]
                      - paragraph [ref=f2e234]: 5 000 F CFA
                      - paragraph [ref=f2e235]: Frais de service en plus
                      - paragraph [ref=f2e236]: Disponible
                      - paragraph [ref=f2e237]: Accès à l’esplanade.
                    - group "Quantité Standard" [ref=f2e238]:
                      - button "Retirer un billet Standard" [ref=f2e239] [cursor=pointer]
                      - status [ref=f2e242]: "1"
                      - button "Ajouter un billet Standard" [ref=f2e243] [cursor=pointer]
                  - paragraph [ref=f2e246]: "1 × 5 000 F CFA : 5 000 F CFA"
              - generic [ref=f2e247]:
                - generic [ref=f2e248]:
                  - generic [ref=f2e249]:
                    - term [ref=f2e250]: Billets
                    - definition [ref=f2e251]: 5 000 F CFA
                  - generic [ref=f2e252]:
                    - term [ref=f2e253]: Frais de service
                    - definition [ref=f2e254]: 250 F CFA
                - generic [ref=f2e255]:
                  - generic [ref=f2e256]: Total (1 billet)
                  - generic [ref=f2e257]: 5 250 F CFA
                - button "Acheter 1 billet (5 250 F CFA)" [ref=f2e258] [cursor=pointer]
                - paragraph [ref=f2e263]: Frais de service inclus dans le total, affiché avant le paiement.
              - generic [ref=f2e264]:
                - paragraph [ref=f2e265]:
                  - generic [ref=f2e266]: Payer avec
                  - generic [ref=f2e267]: Wave
                  - generic [ref=f2e269]: ou
                  - generic [ref=f2e270]: Orange Money
                - paragraph [ref=f2e272]: Billet avec QR code dans Mes billets, dès le paiement
                - paragraph [ref=f2e276]:
                  - generic [ref=f2e280]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
  - contentinfo [ref=f2e282]:
    - heading "Pied de page" [level=2] [ref=f2e283]
    - generic [ref=f2e284]:
      - generic [ref=f2e285]:
        - paragraph [ref=f2e286]: Event Village
        - paragraph [ref=f2e287]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e288]:
        - paragraph [ref=f2e289]: Sortir
        - list [ref=f2e290]:
          - listitem [ref=f2e291]:
            - link "Explorer les événements" [ref=f2e292] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e293]:
            - link "Aujourd’hui" [ref=f2e294] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e295]:
            - link "Ce week-end" [ref=f2e296] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e297]:
            - link "Événements gratuits" [ref=f2e298] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e299]:
        - paragraph [ref=f2e300]: Services
        - list [ref=f2e301]:
          - listitem [ref=f2e302]:
            - link "Billetterie" [ref=f2e303] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e304]:
            - link "Salles de fête" [ref=f2e305] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e306]:
            - link "Restaurants et tables" [ref=f2e307] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e308]:
        - paragraph [ref=f2e309]: Mon compte
        - list [ref=f2e310]:
          - listitem [ref=f2e311]:
            - link "Mes billets" [ref=f2e312] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e313]:
            - link "Mes commandes" [ref=f2e314] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e315]:
            - link "Notifications" [ref=f2e316] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e317]:
            - link "Mon profil" [ref=f2e318] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e319]:
        - paragraph [ref=f2e320]: Professionnels
        - list [ref=f2e321]:
          - listitem [ref=f2e322]:
            - link "Vendre mes billets" [ref=f2e323] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e324]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e325] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e326]:
        - paragraph [ref=f2e327]: Event Village
        - list [ref=f2e328]:
          - listitem [ref=f2e329]:
            - link "Aide et contact" [ref=f2e330] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e331]:
            - link "Conditions générales" [ref=f2e332] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e333]:
            - link "Confidentialité" [ref=f2e334] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e335]:
            - link "Mentions légales" [ref=f2e336] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e337]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e338]
  - dialog [ref=f2e341]:
    - generic [ref=f2e342]:
      - generic [ref=f2e348]:
        - heading "Paiement sécurisé" [level=2] [ref=f2e349]
        - paragraph [ref=f2e350]: Mobile Money, par SamirPay
      - button "Fermer" [ref=f2e351] [cursor=pointer]
    - generic [ref=f2e357]:
      - group "Payer avec" [ref=f2e358]:
        - generic [ref=f2e359]: Payer avec *
        - generic [ref=f2e360]:
          - generic [ref=f2e361] [cursor=pointer]:
            - radio "Wave Mobile Money" [active] [ref=f2e362]
            - generic [ref=f2e365]:
              - generic [ref=f2e366]: Wave
              - generic [ref=f2e367]: Mobile Money
          - generic [ref=f2e371] [cursor=pointer]:
            - radio "Orange Money Mobile Money" [ref=f2e372]
            - generic [ref=f2e375]:
              - generic [ref=f2e376]: Orange Money
              - generic [ref=f2e377]: Mobile Money
      - generic [ref=f2e381]:
        - generic [ref=f2e382]: Numéro Mobile Money du payeur *
        - generic [ref=f2e383]:
          - generic [aria-hidden]: "+221"
          - textbox "Numéro Mobile Money du payeur" [ref=f2e384]:
            - /placeholder: 77 123 45 67
            - text: 70 000 01 05
        - paragraph [ref=f2e388]: Numéro de votre profil. Modifiez-le si un autre compte Mobile Money paie.
      - generic [ref=f2e389]:
        - generic [ref=f2e390]:
          - paragraph [ref=f2e391]: Récapitulatif
          - paragraph [ref=f2e392]: Nuit du Sabar — édition d’automne (1 × Standard)
        - generic [ref=f2e393]:
          - generic [ref=f2e394]:
            - term [ref=f2e395]: Prix des billets
            - definition [ref=f2e396]: 5 000 F CFA
          - generic [ref=f2e397]:
            - term [ref=f2e398]: Frais de service (5 %)
            - definition [ref=f2e399]: 250 F CFA
          - generic [ref=f2e400]:
            - term [ref=f2e401]: Total à payer
            - definition [ref=f2e402]: 5 250 F CFA
      - list [ref=f2e403]:
        - listitem [ref=f2e404]:
          - generic [ref=f2e408]: Vos places restent réservées pendant le paiement ; le temps restant s’affiche à l’étape suivante.
        - listitem [ref=f2e409]:
          - generic [ref=f2e412]: Vous recevrez votre billet, avec son QR code, dans Mes billets dès la confirmation.
      - paragraph [ref=f2e413]:
        - generic [ref=f2e417]: Paiement sécurisé par SamirPay. Votre code secret ne vous sera jamais demandé ici.
    - generic [ref=f2e419]:
      - generic [ref=f2e420]:
        - generic [ref=f2e421]: Total à payer
        - generic [ref=f2e422]: 5 250 F CFA
      - generic [ref=f2e424]:
        - generic [ref=f2e428]:
          - paragraph [ref=f2e429]: Pas de rétractation
          - paragraph [ref=f2e430]: Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville.
          - paragraph [ref=f2e431]: Un remboursement arrive au plus tard 15 jours après la décision, sur le compte qui paie.
          - paragraph [ref=f2e432]: "Vendu par Baobab Scène (Baobab Scène Productions), Event Village agissant en son nom et pour son compte. Frais de service : Event Village."
          - link "Voir les conditions" [ref=f2e433] [cursor=pointer]:
            - /url: /conditions
        - generic [ref=f2e434] [cursor=pointer]:
          - checkbox "J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus)." [ref=f2e435]
          - generic [ref=f2e436]: J’accepte les conditions générales (version 1.0, lien « Voir les conditions » ci-dessus).
        - generic [ref=f2e437] [cursor=pointer]:
          - checkbox "Je comprends qu’il n’y a pas de droit de rétractation." [ref=f2e438]
          - generic [ref=f2e439]: Je comprends qu’il n’y a pas de droit de rétractation.
      - generic [ref=f2e440]:
        - generic [ref=f2e441]:
          - generic [aria-hidden]:
            - generic: Glisser pour payer
            - generic: 5 250 F CFA
          - button "Payer 5 250 francs" [disabled] [ref=f2e442]
        - button "Confirmer le paiement" [disabled] [ref=f2e445]
        - generic [ref=f2e447]: Faites glisser la flèche jusqu’au bout, touchez-la trois fois, utilisez le bouton « Confirmer le paiement », ou appuyez sur Entrée.
        - paragraph [ref=f2e448]:
          - generic [ref=f2e451]: Choisissez Wave ou Orange Money pour payer.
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
      |                                                                                        ^ Error: contrôles responsive de paiement-encadre (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```