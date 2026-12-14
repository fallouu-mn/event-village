# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> design-toasts — Design 1a — toasts : réussite, action annulable, erreur qui reste avec « Réessayer »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de design-toasts__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "axe-core aria-valid-attr-value (critical, 1 nœud(s)) : ARIA attributes must conform to valid values",
+   "axe-core color-contrast (serious, 2 nœud(s)) : Elements must meet minimum color contrast ratio thresholds",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - navigation "Rubriques" [ref=e13]:
          - link "Accueil" [ref=e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=e24]:
        - button "Notifications" [ref=e26] [cursor=pointer]
        - button "Mon compte" [ref=e31] [cursor=pointer]
    - main [ref=e39]:
      - generic [ref=e41]:
        - heading "Composants" [level=1] [ref=e42]
        - region [ref=e43]:
          - heading "Boutons — variantes, tailles, états" [level=2] [ref=e44]
          - generic [ref=e45]:
            - button "Enregistrer" [ref=e46] [cursor=pointer]
            - button "Retour" [ref=e48] [cursor=pointer]
            - button "Plus tard" [ref=e50] [cursor=pointer]
            - button "Rembourser 10 000 F CFA" [ref=e52] [cursor=pointer]
            - button "Désactivé" [disabled] [ref=e54]
            - button "En envoi" [disabled] [ref=e56]
          - generic [ref=e59]:
            - button "Petit" [ref=e60] [cursor=pointer]
            - button "Moyen" [ref=e62] [cursor=pointer]
            - button "Grand — pilule tactile" [ref=e64] [cursor=pointer]
            - button "Chercher" [ref=e66] [cursor=pointer]
            - link "Lien bouton" [ref=e72] [cursor=pointer]:
              - /url: /explore
          - paragraph [ref=e74]: "Le dégradé n’existe qu’en variante réservée à l’appel « Devenir partenaire » de l’accueil (décision lot design 2a) :"
          - button "Devenir partenaire" [ref=e75] [cursor=pointer]
          - generic [ref=e77]:
            - button "Notifications, 3 non lues" [ref=e78] [cursor=pointer]:
              - generic [aria-hidden] [ref=e83]: "3"
            - button "Ajouter aux favoris" [ref=e84] [cursor=pointer]
            - button "Chargement" [disabled] [ref=e88]
            - button "Supprimer" [ref=e91] [cursor=pointer]
            - generic [ref=e95]: Chargement autonome
        - region [ref=e97]:
          - heading "Logo, avatars, compteur" [level=2] [ref=e98]
          - generic [ref=e99]:
            - img "Event Village" [ref=e100]
            - img "Event Village" [ref=e104]
            - generic [aria-hidden] [ref=e107]: AN
            - generic [aria-hidden] [ref=e108]: AN
            - generic [aria-hidden] [ref=e113]: "13"
        - region [ref=e114]:
          - heading "Champs, recherche, cases, radios, interrupteurs" [level=2] [ref=e115]
          - generic [ref=e116]:
            - generic [ref=e117]:
              - generic [ref=e118]: Nom complet
              - textbox "Nom complet" [ref=e120]: Awa Ndiaye
              - paragraph [ref=e121]: Tel qu’il figure sur votre pièce d’identité.
            - generic [ref=e122]:
              - generic [ref=e124]:
                - text: Numéro de téléphone*
                - generic [ref=e125]: (obligatoire)
              - textbox "Numéro de téléphone (obligatoire)" [invalid] [ref=e126]: 77 12
              - paragraph [ref=e127]:
                - generic [ref=e130]: "Numéro de mobile sénégalais invalide. Exemple : 77 123 45 67."
            - generic [ref=e131]:
              - generic [ref=e132]: Rechercher un événement
              - generic [ref=e134]:
                - searchbox "Rechercher un événement" [ref=e135]: sabar
                - button "Effacer la recherche" [ref=e136] [cursor=pointer]
            - generic [ref=e140]:
              - generic [ref=e141]: Ville
              - combobox "Ville" [ref=e144] [cursor=pointer]:
                - option "Choisir une ville" [selected]
                - option "Dakar"
                - option "Thiès"
            - generic [ref=e145]:
              - generic [ref=e146]:
                - generic [ref=e147]: Précision pour la cuisine
                - generic [ref=e148]: 0 / 200
              - textbox "Précision pour la cuisine" [ref=e149]: Sans piment, s’il vous plaît.
              - paragraph [ref=e150]: Allergies, cuisson, table près de la fenêtre…
            - generic [ref=e151]:
              - generic [ref=e152]: Date de la fête
              - textbox "Date de la fête" [ref=e154]: 2026-12-20
              - paragraph [ref=e155]: "Format : jour / mois / année."
          - generic [ref=e156]:
            - generic [ref=e157]:
              - generic [ref=e159] [cursor=pointer]:
                - checkbox "J’accepte les conditions générales de vente Case requise pour payer." [checked] [ref=e160]
                - generic [ref=e164]:
                  - generic [ref=e165]: J’accepte les conditions générales de vente
                  - generic [ref=e166]: Case requise pour payer.
              - generic [ref=e167]:
                - generic [ref=e168] [cursor=pointer]:
                  - checkbox "Recevoir les nouveautés par e-mail (optionnel)" [checked=mixed] [invalid] [ref=e169]
                  - generic [ref=e172]: Recevoir les nouveautés par e-mail (optionnel)
                - paragraph [ref=e174]:
                  - generic [ref=e177]: Cochez cette case pour continuer.
            - generic [ref=e178]:
              - generic [ref=e180]:
                - generic [ref=e181]:
                  - generic [ref=e182] [cursor=pointer]: Notifications push
                  - paragraph [ref=e183]: Alertes billets et réservations sur cet appareil.
                - generic [ref=e184]:
                  - generic [aria-hidden] [ref=e185]: Activé
                  - switch "Notifications push" [checked] [ref=e186] [cursor=pointer]
              - generic [ref=e189]:
                - generic [ref=e190]: SMS de confirmation
                - generic [ref=e192]:
                  - generic [aria-hidden] [ref=e193]: Activé
                  - switch "SMS de confirmation" [checked] [disabled] [ref=e194]
              - generic [ref=e197]:
                - generic [ref=e198]: Enregistrement en cours
                - generic [ref=e200]:
                  - generic [aria-hidden] [ref=e201]: Activé
                  - switch "Enregistrement en cours" [checked] [disabled] [ref=e202]
          - generic [ref=e206]:
            - radiogroup "Mode de remise" [ref=e208]:
              - generic [ref=e209] [cursor=pointer]:
                - radio "Livraison Le livreur apporte la commande." [checked] [ref=e210]
                - generic [ref=e213]:
                  - generic [ref=e214]: Livraison
                  - generic [ref=e215]: Le livreur apporte la commande.
              - generic [ref=e216] [cursor=pointer]:
                - radio "À emporter Vous récupérez la commande sur place." [ref=e217]
                - generic [ref=e219]:
                  - generic [ref=e220]: À emporter
                  - generic [ref=e221]: Vous récupérez la commande sur place.
              - generic [ref=e222]:
                - radio "Sur place" [disabled] [ref=e223]
                - generic [ref=e225]: Sur place
            - generic [ref=e227]:
              - radiogroup "Heure de la commande" [ref=e229]:
                - radio "Midi" [ref=e230] [cursor=pointer]
                - radio "Soir" [checked] [ref=e231] [cursor=pointer]
                - radio "Autre heure" [ref=e233] [cursor=pointer]
              - radiogroup "Durée affichée des offres" [ref=e234]:
                - radio "Au mois" [checked] [ref=e235] [cursor=pointer]
                - radio "Au trimestre" [ref=e236] [cursor=pointer]
          - radiogroup "Choisir un jour" [ref=e237]:
            - radio "lun. 14 déc. 2026" [ref=e238] [cursor=pointer]:
              - generic [ref=e239]: lun.
              - generic [ref=e240]: "14"
              - generic [ref=e241]: déc.
            - radio "mar. 15 déc. 2026" [ref=e242] [cursor=pointer]:
              - generic [ref=e243]: mar.
              - generic [ref=e244]: "15"
              - generic [ref=e245]: déc.
            - radio "mer. 16 déc. 2026" [ref=e246] [cursor=pointer]:
              - generic [ref=e247]: mer.
              - generic [ref=e248]: "16"
              - generic [ref=e249]: déc.
            - radio "jeu. 17 déc. 2026" [ref=e250] [cursor=pointer]:
              - generic [ref=e251]: jeu.
              - generic [ref=e252]: "17"
              - generic [ref=e253]: déc.
            - radio "ven. 18 déc. 2026" [ref=e254] [cursor=pointer]:
              - generic [ref=e255]: ven.
              - generic [ref=e256]: "18"
              - generic [ref=e257]: déc.
            - radio "sam. 19 déc. 2026" [ref=e258] [cursor=pointer]:
              - generic [ref=e259]: sam.
              - generic [ref=e260]: "19"
              - generic [ref=e261]: déc.
            - radio "dim. 20 déc. 2026" [checked] [ref=e262] [cursor=pointer]:
              - generic [ref=e263]: dim.
              - generic [ref=e264]: "20"
              - generic [ref=e265]: déc.
            - radio "lun. 21 déc. 2026" [ref=e266] [cursor=pointer]:
              - generic [ref=e267]: lun.
              - generic [ref=e268]: "21"
              - generic [ref=e269]: déc.
            - radio "mar. 22 déc. 2026" [ref=e270] [cursor=pointer]:
              - generic [ref=e271]: mar.
              - generic [ref=e272]: "22"
              - generic [ref=e273]: déc.
            - radio "mer. 23 déc. 2026" [ref=e274] [cursor=pointer]:
              - generic [ref=e275]: mer.
              - generic [ref=e276]: "23"
              - generic [ref=e277]: déc.
            - radio "jeu. 24 déc. 2026" [ref=e278] [cursor=pointer]:
              - generic [ref=e279]: jeu.
              - generic [ref=e280]: "24"
              - generic [ref=e281]: déc.
            - radio "ven. 25 déc. 2026" [ref=e282] [cursor=pointer]:
              - generic [ref=e283]: ven.
              - generic [ref=e284]: "25"
              - generic [ref=e285]: déc.
            - radio "sam. 26 déc. 2026" [ref=e286] [cursor=pointer]:
              - generic [ref=e287]: sam.
              - generic [ref=e288]: "26"
              - generic [ref=e289]: déc.
            - radio "dim. 27 déc. 2026" [ref=e290] [cursor=pointer]:
              - generic [ref=e291]: dim.
              - generic [ref=e292]: "27"
              - generic [ref=e293]: déc.
          - paragraph [ref=e294]:
            - text: "Jour choisi :"
            - strong [ref=e295]: 2026-12-20
        - region [ref=e296]:
          - heading "Images et galerie" [level=2] [ref=e297]
          - generic [ref=e298]:
            - img "Visuel de démonstration" [ref=e300]
            - img "Visuel de démonstration au format affiche" [ref=e302]
          - region "Photos de Salle de démonstration" [ref=e303]:
            - generic [ref=e304]:
              - generic [ref=e305]:
                - button "Agrandir la photo 1 sur 3" [ref=e306]:
                  - img "Photo 1 sur 3 de Salle de démonstration" [ref=e307]
                - button "Agrandir la photo 2 sur 3" [ref=e308]
                - button "Agrandir la photo 3 sur 3" [ref=e309]
              - button "Photo précédente" [ref=e311] [cursor=pointer]
              - button "Photo suivante" [ref=e316] [cursor=pointer]
              - button "Voir les photos en plein écran" [ref=e324] [cursor=pointer]
              - generic [ref=e330]: Photo 1 sur 3
            - generic "Choisir une photo" [ref=e331]:
              - button "Photo 1" [ref=e332] [cursor=pointer]
              - button "Photo 2" [ref=e333] [cursor=pointer]
              - button "Photo 3" [ref=e334] [cursor=pointer]
          - generic [ref=e335]:
            - generic [ref=e336]: Photo de l’événement
            - button "Photo de l’événement" [ref=e337]
            - generic [ref=e338] [cursor=pointer]: Choisir une image ou la déposer ici
            - paragraph [ref=e345]: JPEG, PNG ou WebP, 5 Mo au plus.
        - region [ref=e346]:
          - heading "Cartes et chiffres" [level=2] [ref=e347]
          - generic [ref=e348]:
            - generic [ref=e349]:
              - paragraph [ref=e350]: Recettes en ligne nettes
              - paragraph [ref=e351]: 245 000 F CFA
            - generic [ref=e352]:
              - paragraph [ref=e354]: Ventes du mois
              - paragraph [ref=e355]: 1 266 000 F CFA
              - paragraph [ref=e356]: 100 ventes
            - status "Chargement de l’indicateur" [ref=e357]
          - article [ref=e363]:
            - 'button "Mettre en favori : Festival des lumières de Saint-Louis" [ref=e365] [cursor=pointer]'
            - generic [ref=e368]:
              - paragraph [ref=e369]: Concert
              - heading [level=3] [ref=e370]:
                - link "Festival des lumières de Saint-Louis" [ref=e371] [cursor=pointer]:
                  - /url: /events/00000000-0000-4000-8000-000000000001
              - paragraph [ref=e372]:
                - generic [ref=e375]: samedi 20 décembre à 20 h 00
              - paragraph [ref=e376]:
                - generic [ref=e380]: Saint-Louis · Place Faidherbe
              - generic [ref=e381]: Dernières places
              - paragraph [ref=e384]:
                - generic [ref=e385]:
                  - generic [ref=e386]: Dès
                  - generic [ref=e387]: 10 000 F CFA
        - region [ref=e388]:
          - heading "Onglets, pastilles, badges, bandeaux" [level=2] [ref=e389]
          - tablist "Sections de l’événement" [ref=e391]:
            - tab "Programme" [selected] [ref=e392] [cursor=pointer]
            - tab "Billets , 3" [ref=e394] [cursor=pointer]:
              - generic [ref=e395]: Billets
              - generic [ref=e396]:
                - generic [ref=e397]: ","
                - text: "3"
            - tab "Lieu" [ref=e398] [cursor=pointer]
          - tabpanel "Programme" [ref=e400]: Ouverture des portes à 19 h.
          - tablist "Mes billets (démo)" [ref=e403]:
            - tab "À venir , 3" [selected] [ref=e404] [cursor=pointer]:
              - generic [ref=e405]: À venir
              - generic [ref=e406]:
                - generic [ref=e407]: ","
                - text: "3"
            - tab "Tous mes billets" [ref=e408] [cursor=pointer]:
              - generic [aria-hidden] [ref=e410]: "00"
            - tab "Historique" [ref=e411] [cursor=pointer]:
              - generic [aria-hidden] [ref=e413]: "00"
            - tab "Billets reçus" [ref=e414] [cursor=pointer]:
              - generic [aria-hidden] [ref=e416]: "00"
          - generic [ref=e417]:
            - generic [ref=e418]: Gratuit
            - generic [ref=e420]: Dernières places
            - generic [ref=e422]: Complet
            - generic [ref=e424]: Nouveau
            - generic [ref=e426]: Brouillon
            - generic [ref=e428]: À la une
            - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e430]': Publié
            - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e433]: En attente de validation
            - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e436]': Valable
            - generic [ref=e439]: Statut inconnu
          - generic [ref=e442]:
            - button "Concerts" [pressed] [ref=e443] [cursor=pointer]
            - button "Gratuit" [ref=e446] [cursor=pointer]
            - button "Cette semaine" [ref=e447] [cursor=pointer]
          - generic [ref=e448]:
            - status [ref=e449]: En direct
            - status [ref=e451]: Connexion…
            - status "Les chiffres affichés sont ceux du dernier chargement." [ref=e453]: Hors ligne · mis à jour à 21:41
          - status [ref=e455]:
            - generic [ref=e460]:
              - paragraph [ref=e461]: Événement suspendu
              - generic [ref=e462]: "Vos billets restent valables : vous serez prévenu de la suite."
          - status [ref=e463]:
            - generic [ref=e469]:
              - paragraph [ref=e470]: Paiement confirmé
              - generic [ref=e471]: Vos billets sont dans Mes billets.
        - region [ref=e472]:
          - heading "Fenêtres, confirmations, motifs" [level=2] [ref=e473]
          - generic [ref=e474]:
            - button "Montrer les toasts" [active] [ref=e475] [cursor=pointer]
            - button "Ouvrir la confirmation" [ref=e477] [cursor=pointer]
            - button "Ouvrir le motif" [ref=e479] [cursor=pointer]
            - button "Ouvrir la fenêtre" [ref=e481] [cursor=pointer]
        - region [ref=e483]:
          - heading "Tableaux, listes, pagination, progression, étapes" [level=2] [ref=e484]
          - region "Événements de démonstration" [ref=e486]:
            - table [ref=e487]:
              - caption [ref=e488]: Événements de démonstration
              - rowgroup [ref=e489]:
                - row [ref=e490]:
                  - columnheader "Événement" [ref=e491]
                  - columnheader "Statut" [ref=e492]
                  - columnheader "Recettes" [ref=e493]
              - rowgroup [ref=e494]:
                - row [ref=e495]:
                  - cell "Nuit du Sabar" [ref=e496]
                  - cell "Publié" [ref=e497]:
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e498]': Publié
                  - cell "126 000 F CFA" [ref=e501]
                - row [ref=e502]:
                  - cell "Concert des Lumières de Gorée" [ref=e503]
                  - cell "En attente de validation" [ref=e504]:
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e505]: En attente de validation
                  - cell "—" [ref=e508]
                - row [ref=e509]:
                  - cell "Marché gourmand de la Petite-Côte" [ref=e510]
                  - cell "Brouillon" [ref=e511]:
                    - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=e512]: Brouillon
                  - cell "0 F CFA" [ref=e515]
          - navigation "Pages des événements" [ref=e516]:
            - button "Précédent" [ref=e517] [cursor=pointer]
            - paragraph [ref=e522]:
              - text: Page 3 sur 10
              - generic [ref=e523]: · 187 résultats
            - button "Suivant" [ref=e524] [cursor=pointer]
          - generic [ref=e529]:
            - generic [ref=e530]:
              - paragraph [ref=e531]: Essai gratuit — 60 % écoulé
              - progressbar "Part de l’essai gratuit écoulée" [ref=e532]
            - generic [ref=e534]:
              - paragraph [ref=e535]: Plafond SMS du jour — 17 000 sur 20 000
              - progressbar "Plafond SMS du jour" [ref=e536]
          - generic [ref=e538]:
            - list "Étapes" [ref=e540]:
              - listitem [ref=e541]:
                - 'button "Revenir à l''étape 1 : Informations" [ref=e542] [cursor=pointer]':
                  - generic [ref=e546]: Informations (terminée)
              - listitem [ref=e548]:
                - generic [ref=e549]:
                  - generic [aria-hidden] [ref=e550]: "2"
                  - generic [ref=e551]: Billets (étape courante)
              - listitem [ref=e553]:
                - generic [ref=e554]:
                  - generic [aria-hidden] [ref=e555]: "3"
                  - generic [ref=e556]: Vérification
            - generic [ref=e557]:
              - button "Précédent" [ref=e558] [cursor=pointer]
              - button "Suivant" [ref=e560] [cursor=pointer]
        - region [ref=e562]:
          - heading "Graphiques et QR" [level=2] [ref=e563]
          - figure "Commandes reçues par jour" [ref=e564]:
            - generic [ref=e565]:
              - paragraph [ref=e566]: vendredi 11 décembre 2026
              - paragraph [ref=e567]: 31 commandes
            - 'group "Commandes reçues par jour : flèches gauche et droite pour lire chaque valeur" [ref=e568]':
              - generic [aria-hidden] [ref=e591]:
                - generic [ref=e592]: lun.
                - generic [ref=e593]: mar.
                - generic [ref=e594]: mer.
                - generic [ref=e595]: jeu.
                - generic [ref=e596]: ven.
                - generic [ref=e597]: sam.
                - generic [ref=e598]: dim.
            - list [ref=e600]:
              - listitem [ref=e601]: "lundi 7 décembre 2026 : 12 commandes"
              - listitem [ref=e602]: "mardi 8 décembre 2026 : 19 commandes"
              - listitem [ref=e603]: "mercredi 9 décembre 2026 : 9 commandes"
              - listitem [ref=e604]: "jeudi 10 décembre 2026 : 24 commandes"
              - listitem [ref=e605]: "vendredi 11 décembre 2026 : 31 commandes"
              - listitem [ref=e606]: "samedi 12 décembre 2026 : 28 commandes"
              - listitem [ref=e607]: "dimanche 13 décembre 2026 : 15 commandes"
          - generic [ref=e608]:
            - img "QR d’entrée de démonstration" [ref=e609]
            - paragraph [ref=e612]: TCK-20261213-ABC123 · Nouveau code toutes les 20 secondes (démonstration)
        - region [ref=e613]:
          - heading "Chargement et états" [level=2] [ref=e614]
          - generic [ref=e679]:
            - generic [ref=e686]:
              - heading "Aucun événement cette semaine" [level=3] [ref=e692]
              - paragraph [ref=e693]: Élargissez la recherche à tout le mois ou à une autre ville.
              - button "Voir tout le mois" [ref=e694] [cursor=pointer]
            - alert [ref=e696]:
              - heading "Impossible de charger les événements" [level=3] [ref=e700]
              - paragraph [ref=e701]: Impossible de charger ces informations. Vérifiez votre connexion, puis réessayez.
              - button "Réessayer" [ref=e702] [cursor=pointer]
        - region [ref=e710]:
          - heading "Repères de la carte" [level=2] [ref=e711]
          - generic [ref=e712]:
            - img "10 000 F" [ref=e713]
            - img "Gratuit" [ref=e717]
            - img "Événement choisi, 5 000 F" [ref=e721]:
              - generic [ref=e722]: 5 000 F
            - img "À la une" [ref=e725]
            - img "3 événements" [ref=e729]
        - region [ref=e732]:
          - heading "Feuille glissante" [level=2] [ref=e733]
          - region [ref=e734]:
            - generic [ref=e737]:
              - heading "12 événements autour de vous" [level=2] [ref=e738]
              - button "Tout afficher" [ref=e739] [cursor=pointer]
            - paragraph [ref=e741]: Liste des événements visibles sur la carte.
  - generic:
    - status [ref=e745]:
      - generic [ref=e750]:
        - paragraph [ref=e751]: C’est fait
        - paragraph [ref=e752]: Événement retiré de vos favoris.
      - button "Annuler" [ref=e753] [cursor=pointer]
      - button "Fermer le message" [ref=e754] [cursor=pointer]
    - alert [ref=e759]:
      - generic [ref=e765]:
        - paragraph [ref=e766]: Erreur
        - paragraph [ref=e767]: Le chargement a échoué. Vérifiez votre connexion.
      - button "Réessayer" [ref=e768] [cursor=pointer]
      - button "Fermer le message" [ref=e769] [cursor=pointer]
    - alert [ref=e774]:
      - generic [ref=e778]:
        - paragraph [ref=e779]: Attention
        - paragraph [ref=e780]: Plus que 3 billets à ce prix.
      - button "Fermer le message" [ref=e781] [cursor=pointer]
  - contentinfo [ref=e787]:
    - heading "Pied de page" [level=2] [ref=e788]
    - generic [ref=e789]:
      - generic [ref=e790]:
        - paragraph [ref=e791]: Event Village
        - paragraph [ref=e792]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e793]:
        - paragraph [ref=e794]: Sortir
        - list [ref=e795]:
          - listitem [ref=e796]:
            - link "Explorer les événements" [ref=e797] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e798]:
            - link "Aujourd’hui" [ref=e799] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e800]:
            - link "Ce week-end" [ref=e801] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e802]:
            - link "Événements gratuits" [ref=e803] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e804]:
        - paragraph [ref=e805]: Services
        - list [ref=e806]:
          - listitem [ref=e807]:
            - link "Billetterie" [ref=e808] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e809]:
            - link "Salles de fête" [ref=e810] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e811]:
            - link "Restaurants et tables" [ref=e812] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e813]:
        - paragraph [ref=e814]: Mon compte
        - list [ref=e815]:
          - listitem [ref=e816]:
            - link "Mes billets" [ref=e817] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e818]:
            - link "Mes commandes" [ref=e819] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e820]:
            - link "Notifications" [ref=e821] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e822]:
            - link "Mon profil" [ref=e823] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e824]:
        - paragraph [ref=e825]: Professionnels
        - list [ref=e826]:
          - listitem [ref=e827]:
            - link "Vendre mes billets" [ref=e828] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e829]:
            - link "Proposer ma salle ou mon restaurant" [ref=e830] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e831]:
        - paragraph [ref=e832]: Event Village
        - list [ref=e833]:
          - listitem [ref=e834]:
            - link "Aide et contact" [ref=e835] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e836]:
            - link "Conditions générales" [ref=e837] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e838]:
            - link "Confidentialité" [ref=e839] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e840]:
            - link "Mentions légales" [ref=e841] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e842]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e843]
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
      |                                                                   ^ Error: contrôles bloquants de design-toasts__ordinateur__sombre.png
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