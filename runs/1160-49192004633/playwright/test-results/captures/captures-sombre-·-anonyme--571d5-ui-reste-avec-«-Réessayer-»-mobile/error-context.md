# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> design-toasts — Design 1a — toasts : réussite, action annulable, erreur qui reste avec « Réessayer »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de design-toasts__mobile__sombre.png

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
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications" [ref=e15] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e20] [cursor=pointer]':
            - generic [ref=e21]: "Mode d'affichage :"
            - generic [ref=e22]: passer en mode clair
          - link "Se connecter" [ref=e28] [cursor=pointer]:
            - /url: /login
      - main [ref=e32]:
        - generic [ref=e34]:
          - heading "Composants" [level=1] [ref=e35]
          - region [ref=e36]:
            - heading "Boutons — variantes, tailles, états" [level=2] [ref=e37]
            - generic [ref=e38]:
              - button "Enregistrer" [ref=e39] [cursor=pointer]
              - button "Retour" [ref=e41] [cursor=pointer]
              - button "Plus tard" [ref=e43] [cursor=pointer]
              - button "Rembourser 10 000 F CFA" [ref=e45] [cursor=pointer]
              - button "Désactivé" [disabled] [ref=e47]
              - button "En envoi" [disabled] [ref=e49]
            - generic [ref=e52]:
              - button "Petit" [ref=e53] [cursor=pointer]
              - button "Moyen" [ref=e55] [cursor=pointer]
              - button "Grand — pilule tactile" [ref=e57] [cursor=pointer]
              - button "Chercher" [ref=e59] [cursor=pointer]
              - link "Lien bouton" [ref=e65] [cursor=pointer]:
                - /url: /explore
            - paragraph [ref=e67]: "Le dégradé n’existe qu’en variante réservée à l’appel « Devenir partenaire » de l’accueil (décision lot design 2a) :"
            - button "Devenir partenaire" [ref=e68] [cursor=pointer]
            - generic [ref=e70]:
              - button "Notifications, 3 non lues" [ref=e71] [cursor=pointer]:
                - generic [aria-hidden] [ref=e76]: "3"
              - button "Ajouter aux favoris" [ref=e77] [cursor=pointer]
              - button "Chargement" [disabled] [ref=e81]
              - button "Supprimer" [ref=e84] [cursor=pointer]
              - generic [ref=e88]: Chargement autonome
          - region [ref=e90]:
            - heading "Logo, avatars, compteur" [level=2] [ref=e91]
            - generic [ref=e92]:
              - img "Event Village" [ref=e93]
              - img "Event Village" [ref=e97]
              - generic [aria-hidden] [ref=e100]: AN
              - generic [aria-hidden] [ref=e101]: AN
              - generic [aria-hidden] [ref=e106]: "13"
          - region [ref=e107]:
            - heading "Champs, recherche, cases, radios, interrupteurs" [level=2] [ref=e108]
            - generic [ref=e109]:
              - generic [ref=e110]:
                - generic [ref=e111]: Nom complet
                - textbox "Nom complet" [ref=e113]: Awa Ndiaye
                - paragraph [ref=e114]: Tel qu’il figure sur votre pièce d’identité.
              - generic [ref=e115]:
                - generic [ref=e117]:
                  - text: Numéro de téléphone*
                  - generic [ref=e118]: (obligatoire)
                - textbox "Numéro de téléphone (obligatoire)" [invalid] [ref=e119]: 77 12
                - paragraph [ref=e120]:
                  - generic [ref=e123]: "Numéro de mobile sénégalais invalide. Exemple : 77 123 45 67."
              - generic [ref=e124]:
                - generic [ref=e125]: Rechercher un événement
                - generic [ref=e127]:
                  - searchbox "Rechercher un événement" [ref=e128]: sabar
                  - button "Effacer la recherche" [ref=e129] [cursor=pointer]
              - generic [ref=e133]:
                - generic [ref=e134]: Ville
                - combobox "Ville" [ref=e137] [cursor=pointer]:
                  - option "Choisir une ville" [selected]
                  - option "Dakar"
                  - option "Thiès"
              - generic [ref=e138]:
                - generic [ref=e139]:
                  - generic [ref=e140]: Précision pour la cuisine
                  - generic [ref=e141]: 0 / 200
                - textbox "Précision pour la cuisine" [ref=e142]: Sans piment, s’il vous plaît.
                - paragraph [ref=e143]: Allergies, cuisson, table près de la fenêtre…
              - generic [ref=e144]:
                - generic [ref=e145]: Date de la fête
                - textbox "Date de la fête" [ref=e147]: 2026-12-20
                - paragraph [ref=e148]: "Format : jour / mois / année."
            - generic [ref=e149]:
              - generic [ref=e150]:
                - generic [ref=e152] [cursor=pointer]:
                  - checkbox "J’accepte les conditions générales de vente Case requise pour payer." [checked] [ref=e153]
                  - generic [ref=e157]:
                    - generic [ref=e158]: J’accepte les conditions générales de vente
                    - generic [ref=e159]: Case requise pour payer.
                - generic [ref=e160]:
                  - generic [ref=e161] [cursor=pointer]:
                    - checkbox "Recevoir les nouveautés par e-mail (optionnel)" [checked=mixed] [invalid] [ref=e162]
                    - generic [ref=e165]: Recevoir les nouveautés par e-mail (optionnel)
                  - paragraph [ref=e167]:
                    - generic [ref=e170]: Cochez cette case pour continuer.
              - generic [ref=e171]:
                - generic [ref=e173]:
                  - generic [ref=e174]:
                    - generic [ref=e175] [cursor=pointer]: Notifications push
                    - paragraph [ref=e176]: Alertes billets et réservations sur cet appareil.
                  - generic [ref=e177]:
                    - generic [aria-hidden] [ref=e178]: Activé
                    - switch "Notifications push" [checked] [ref=e179] [cursor=pointer]
                - generic [ref=e182]:
                  - generic [ref=e183]: SMS de confirmation
                  - generic [ref=e185]:
                    - generic [aria-hidden] [ref=e186]: Activé
                    - switch "SMS de confirmation" [checked] [disabled] [ref=e187]
                - generic [ref=e190]:
                  - generic [ref=e191]: Enregistrement en cours
                  - generic [ref=e193]:
                    - generic [aria-hidden] [ref=e194]: Activé
                    - switch "Enregistrement en cours" [checked] [disabled] [ref=e195]
            - generic [ref=e199]:
              - radiogroup "Mode de remise" [ref=e201]:
                - generic [ref=e202] [cursor=pointer]:
                  - radio "Livraison Le livreur apporte la commande." [checked] [ref=e203]
                  - generic [ref=e206]:
                    - generic [ref=e207]: Livraison
                    - generic [ref=e208]: Le livreur apporte la commande.
                - generic [ref=e209] [cursor=pointer]:
                  - radio "À emporter Vous récupérez la commande sur place." [ref=e210]
                  - generic [ref=e212]:
                    - generic [ref=e213]: À emporter
                    - generic [ref=e214]: Vous récupérez la commande sur place.
                - generic [ref=e215]:
                  - radio "Sur place" [disabled] [ref=e216]
                  - generic [ref=e218]: Sur place
              - generic [ref=e220]:
                - radiogroup "Heure de la commande" [ref=e222]:
                  - radio "Midi" [ref=e223] [cursor=pointer]
                  - radio "Soir" [checked] [ref=e224] [cursor=pointer]
                  - radio "Autre heure" [ref=e226] [cursor=pointer]
                - radiogroup "Durée affichée des offres" [ref=e227]:
                  - radio "Au mois" [checked] [ref=e228] [cursor=pointer]
                  - radio "Au trimestre" [ref=e229] [cursor=pointer]
            - radiogroup "Choisir un jour" [ref=e230]:
              - radio "lun. 14 déc. 2026" [ref=e231] [cursor=pointer]:
                - generic [ref=e232]: lun.
                - generic [ref=e233]: "14"
                - generic [ref=e234]: déc.
              - radio "mar. 15 déc. 2026" [ref=e235] [cursor=pointer]:
                - generic [ref=e236]: mar.
                - generic [ref=e237]: "15"
                - generic [ref=e238]: déc.
              - radio "mer. 16 déc. 2026" [ref=e239] [cursor=pointer]:
                - generic [ref=e240]: mer.
                - generic [ref=e241]: "16"
                - generic [ref=e242]: déc.
              - radio "jeu. 17 déc. 2026" [ref=e243] [cursor=pointer]:
                - generic [ref=e244]: jeu.
                - generic [ref=e245]: "17"
                - generic [ref=e246]: déc.
              - radio "ven. 18 déc. 2026" [ref=e247] [cursor=pointer]:
                - generic [ref=e248]: ven.
                - generic [ref=e249]: "18"
                - generic [ref=e250]: déc.
              - radio "sam. 19 déc. 2026" [ref=e251] [cursor=pointer]:
                - generic [ref=e252]: sam.
                - generic [ref=e253]: "19"
                - generic [ref=e254]: déc.
              - radio "dim. 20 déc. 2026" [checked] [ref=e255] [cursor=pointer]:
                - generic [ref=e256]: dim.
                - generic [ref=e257]: "20"
                - generic [ref=e258]: déc.
              - radio "lun. 21 déc. 2026" [ref=e259] [cursor=pointer]:
                - generic [ref=e260]: lun.
                - generic [ref=e261]: "21"
                - generic [ref=e262]: déc.
              - radio "mar. 22 déc. 2026" [ref=e263] [cursor=pointer]:
                - generic [ref=e264]: mar.
                - generic [ref=e265]: "22"
                - generic [ref=e266]: déc.
              - radio "mer. 23 déc. 2026" [ref=e267] [cursor=pointer]:
                - generic [ref=e268]: mer.
                - generic [ref=e269]: "23"
                - generic [ref=e270]: déc.
              - radio "jeu. 24 déc. 2026" [ref=e271] [cursor=pointer]:
                - generic [ref=e272]: jeu.
                - generic [ref=e273]: "24"
                - generic [ref=e274]: déc.
              - radio "ven. 25 déc. 2026" [ref=e275] [cursor=pointer]:
                - generic [ref=e276]: ven.
                - generic [ref=e277]: "25"
                - generic [ref=e278]: déc.
              - radio "sam. 26 déc. 2026" [ref=e279] [cursor=pointer]:
                - generic [ref=e280]: sam.
                - generic [ref=e281]: "26"
                - generic [ref=e282]: déc.
              - radio "dim. 27 déc. 2026" [ref=e283] [cursor=pointer]:
                - generic [ref=e284]: dim.
                - generic [ref=e285]: "27"
                - generic [ref=e286]: déc.
            - paragraph [ref=e287]:
              - text: "Jour choisi :"
              - strong [ref=e288]: 2026-12-20
          - region [ref=e289]:
            - heading "Images et galerie" [level=2] [ref=e290]
            - generic [ref=e291]:
              - img "Visuel de démonstration" [ref=e293]
              - img "Visuel de démonstration au format affiche" [ref=e295]
            - region "Photos de Salle de démonstration" [ref=e296]:
              - generic [ref=e297]:
                - generic [ref=e298]:
                  - button "Agrandir la photo 1 sur 3" [ref=e299]:
                    - img "Photo 1 sur 3 de Salle de démonstration" [ref=e300]
                  - button "Agrandir la photo 2 sur 3" [ref=e301]
                  - button "Agrandir la photo 3 sur 3" [ref=e302]
                - button "Photo précédente" [ref=e304] [cursor=pointer]
                - button "Photo suivante" [ref=e309] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=e317] [cursor=pointer]
                - generic [ref=e323]: Photo 1 sur 3
            - generic [ref=e324]:
              - generic [ref=e325]: Photo de l’événement
              - button "Photo de l’événement" [ref=e326]
              - generic [ref=e327] [cursor=pointer]: Choisir une image ou la déposer ici
              - paragraph [ref=e334]: JPEG, PNG ou WebP, 5 Mo au plus.
          - region [ref=e335]:
            - heading "Cartes et chiffres" [level=2] [ref=e336]
            - generic [ref=e337]:
              - generic [ref=e338]:
                - paragraph [ref=e339]: Recettes en ligne nettes
                - paragraph [ref=e340]: 245 000 F CFA
              - generic [ref=e341]:
                - paragraph [ref=e343]: Ventes du mois
                - paragraph [ref=e344]: 1 266 000 F CFA
                - paragraph [ref=e345]: 100 ventes
              - status "Chargement de l’indicateur" [ref=e346]
            - article [ref=e352]:
              - 'button "Mettre en favori : Festival des lumières de Saint-Louis" [ref=e354] [cursor=pointer]'
              - generic [ref=e357]:
                - paragraph [ref=e358]: Concert
                - heading [level=3] [ref=e359]:
                  - link "Festival des lumières de Saint-Louis" [ref=e360] [cursor=pointer]:
                    - /url: /events/00000000-0000-4000-8000-000000000001
                - paragraph [ref=e361]:
                  - generic [ref=e364]: samedi 20 décembre à 20 h 00
                - paragraph [ref=e365]:
                  - generic [ref=e369]: Saint-Louis · Place Faidherbe
                - generic [ref=e370]: Dernières places
                - paragraph [ref=e373]:
                  - generic [ref=e374]:
                    - generic [ref=e375]: Dès
                    - generic [ref=e376]: 10 000 F CFA
          - region [ref=e377]:
            - heading "Onglets, pastilles, badges, bandeaux" [level=2] [ref=e378]
            - tablist "Sections de l’événement" [ref=e380]:
              - tab "Programme" [selected] [ref=e381] [cursor=pointer]
              - tab "Billets , 3" [ref=e383] [cursor=pointer]:
                - generic [ref=e384]: Billets
                - generic [ref=e385]:
                  - generic [ref=e386]: ","
                  - text: "3"
              - tab "Lieu" [ref=e387] [cursor=pointer]
            - tabpanel "Programme" [ref=e389]: Ouverture des portes à 19 h.
            - tablist "Mes billets (démo)" [ref=e392]:
              - tab "À venir , 3" [selected] [ref=e393] [cursor=pointer]:
                - generic [ref=e394]: À venir
                - generic [ref=e395]:
                  - generic [ref=e396]: ","
                  - text: "3"
              - tab "Tous mes billets" [ref=e397] [cursor=pointer]:
                - generic [aria-hidden] [ref=e399]: "00"
              - tab "Historique" [ref=e400] [cursor=pointer]:
                - generic [aria-hidden] [ref=e402]: "00"
              - tab "Billets reçus" [ref=e403] [cursor=pointer]:
                - generic [aria-hidden] [ref=e405]: "00"
            - generic [ref=e406]:
              - generic [ref=e407]: Gratuit
              - generic [ref=e409]: Dernières places
              - generic [ref=e411]: Complet
              - generic [ref=e413]: Nouveau
              - generic [ref=e415]: Brouillon
              - generic [ref=e417]: À la une
              - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e419]': Publié
              - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e422]: En attente de validation
              - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e425]': Valable
              - generic [ref=e428]: Statut inconnu
            - generic [ref=e431]:
              - button "Concerts" [pressed] [ref=e432] [cursor=pointer]
              - button "Gratuit" [ref=e435] [cursor=pointer]
              - button "Cette semaine" [ref=e436] [cursor=pointer]
            - generic [ref=e437]:
              - status [ref=e438]: En direct
              - status [ref=e440]: Connexion…
              - status "Les chiffres affichés sont ceux du dernier chargement." [ref=e442]: Hors ligne · mis à jour à 21:41
            - status [ref=e444]:
              - generic [ref=e449]:
                - paragraph [ref=e450]: Événement suspendu
                - generic [ref=e451]: "Vos billets restent valables : vous serez prévenu de la suite."
            - status [ref=e452]:
              - generic [ref=e458]:
                - paragraph [ref=e459]: Paiement confirmé
                - generic [ref=e460]: Vos billets sont dans Mes billets.
          - region [ref=e461]:
            - heading "Fenêtres, confirmations, motifs" [level=2] [ref=e462]
            - generic [ref=e463]:
              - button "Montrer les toasts" [active] [ref=e464] [cursor=pointer]
              - button "Ouvrir la confirmation" [ref=e466] [cursor=pointer]
              - button "Ouvrir le motif" [ref=e468] [cursor=pointer]
              - button "Ouvrir la fenêtre" [ref=e470] [cursor=pointer]
          - region [ref=e472]:
            - heading "Tableaux, listes, pagination, progression, étapes" [level=2] [ref=e473]
            - list "Événements de démonstration" [ref=e475]:
              - listitem [ref=e476]:
                - generic [ref=e477]:
                  - term [ref=e478]: Événement
                  - definition [ref=e479]: Nuit du Sabar
                  - term [ref=e480]: Statut
                  - definition [ref=e481]:
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e482]': Publié
                  - term [ref=e485]: Recettes
                  - definition [ref=e486]: 126 000 F CFA
              - listitem [ref=e487]:
                - generic [ref=e488]:
                  - term [ref=e489]: Événement
                  - definition [ref=e490]: Concert des Lumières de Gorée
                  - term [ref=e491]: Statut
                  - definition [ref=e492]:
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e493]: En attente de validation
                  - term [ref=e496]: Recettes
                  - definition [ref=e497]: —
              - listitem [ref=e498]:
                - generic [ref=e499]:
                  - term [ref=e500]: Événement
                  - definition [ref=e501]: Marché gourmand de la Petite-Côte
                  - term [ref=e502]: Statut
                  - definition [ref=e503]:
                    - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=e504]: Brouillon
                  - term [ref=e507]: Recettes
                  - definition [ref=e508]: 0 F CFA
            - navigation "Pages des événements" [ref=e509]:
              - button "Précédent" [ref=e510] [cursor=pointer]
              - paragraph [ref=e515]: Page 3 sur 10
              - button "Suivant" [ref=e516] [cursor=pointer]
            - generic [ref=e521]:
              - generic [ref=e522]:
                - paragraph [ref=e523]: Essai gratuit — 60 % écoulé
                - progressbar "Part de l’essai gratuit écoulée" [ref=e524]
              - generic [ref=e526]:
                - paragraph [ref=e527]: Plafond SMS du jour — 17 000 sur 20 000
                - progressbar "Plafond SMS du jour" [ref=e528]
            - generic [ref=e530]:
              - generic [ref=e531]:
                - list "Étapes" [ref=e532]:
                  - listitem [ref=e533]:
                    - 'button "Revenir à l''étape 1 : Informations" [ref=e534] [cursor=pointer]':
                      - generic [ref=e538]: Informations (terminée)
                  - listitem [ref=e540]:
                    - generic [ref=e541]:
                      - generic [aria-hidden] [ref=e542]: "2"
                      - generic [ref=e543]: Billets (étape courante)
                  - listitem [ref=e545]:
                    - generic [ref=e546]:
                      - generic [aria-hidden] [ref=e547]: "3"
                      - generic [ref=e548]: Vérification
                - paragraph [aria-hidden] [ref=e549]: Étape 2 sur 3 — Billets
              - generic [ref=e550]:
                - button "Précédent" [ref=e551] [cursor=pointer]
                - button "Suivant" [ref=e553] [cursor=pointer]
          - region [ref=e555]:
            - heading "Graphiques et QR" [level=2] [ref=e556]
            - figure "Commandes reçues par jour" [ref=e557]:
              - generic [ref=e558]:
                - paragraph [ref=e559]: vendredi 11 décembre 2026
                - paragraph [ref=e560]: 31 commandes
              - 'group "Commandes reçues par jour : flèches gauche et droite pour lire chaque valeur" [ref=e561]':
                - generic [aria-hidden] [ref=e584]:
                  - generic [ref=e585]: lun.
                  - generic [ref=e586]: mer.
                  - generic [ref=e587]: ven.
                  - generic [ref=e588]: dim.
              - list [ref=e590]:
                - listitem [ref=e591]: "lundi 7 décembre 2026 : 12 commandes"
                - listitem [ref=e592]: "mardi 8 décembre 2026 : 19 commandes"
                - listitem [ref=e593]: "mercredi 9 décembre 2026 : 9 commandes"
                - listitem [ref=e594]: "jeudi 10 décembre 2026 : 24 commandes"
                - listitem [ref=e595]: "vendredi 11 décembre 2026 : 31 commandes"
                - listitem [ref=e596]: "samedi 12 décembre 2026 : 28 commandes"
                - listitem [ref=e597]: "dimanche 13 décembre 2026 : 15 commandes"
            - generic [ref=e598]:
              - img "QR d’entrée de démonstration" [ref=e599]
              - paragraph [ref=e602]: TCK-20261213-ABC123 · Nouveau code toutes les 20 secondes (démonstration)
          - region [ref=e603]:
            - heading "Chargement et états" [level=2] [ref=e604]
            - generic [ref=e669]:
              - generic [ref=e676]:
                - heading "Aucun événement cette semaine" [level=3] [ref=e682]
                - paragraph [ref=e683]: Élargissez la recherche à tout le mois ou à une autre ville.
                - button "Voir tout le mois" [ref=e684] [cursor=pointer]
              - alert [ref=e686]:
                - heading "Impossible de charger les événements" [level=3] [ref=e690]
                - paragraph [ref=e691]: Impossible de charger ces informations. Vérifiez votre connexion, puis réessayez.
                - button "Réessayer" [ref=e692] [cursor=pointer]
          - region [ref=e700]:
            - heading "Repères de la carte" [level=2] [ref=e701]
            - generic [ref=e702]:
              - img "10 000 F" [ref=e703]
              - img "Gratuit" [ref=e707]
              - img "Événement choisi, 5 000 F" [ref=e711]:
                - generic [ref=e712]: 5 000 F
              - img "À la une" [ref=e715]
              - img "3 événements" [ref=e719]
          - region [ref=e722]:
            - heading "Feuille glissante" [level=2] [ref=e723]
            - region [ref=e724]:
              - generic [ref=e727]:
                - heading "12 événements autour de vous" [level=2] [ref=e728]
                - button "Tout afficher" [ref=e729] [cursor=pointer]
              - paragraph [ref=e731]: Liste des événements visibles sur la carte.
    - navigation "Navigation rapide":
      - generic [ref=e735]:
        - link "Accueil" [ref=e736] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e741] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e746] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e750] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e754] [cursor=pointer]:
          - /url: /wallet
  - generic:
    - status [ref=e759]:
      - generic [ref=e764]:
        - paragraph [ref=e765]: C’est fait
        - paragraph [ref=e766]: Événement retiré de vos favoris.
      - button "Annuler" [ref=e767] [cursor=pointer]
      - button "Fermer le message" [ref=e768] [cursor=pointer]
    - alert [ref=e773]:
      - generic [ref=e779]:
        - paragraph [ref=e780]: Erreur
        - paragraph [ref=e781]: Le chargement a échoué. Vérifiez votre connexion.
      - button "Réessayer" [ref=e782] [cursor=pointer]
      - button "Fermer le message" [ref=e783] [cursor=pointer]
  - contentinfo [ref=e789]:
    - heading "Pied de page" [level=2] [ref=e790]
    - generic [ref=e791]:
      - generic [ref=e792]:
        - paragraph [ref=e793]: Event Village
        - paragraph [ref=e794]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e795]:
        - paragraph [ref=e796]: Sortir
        - list [ref=e797]:
          - listitem [ref=e798]:
            - link "Explorer les événements" [ref=e799] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e800]:
            - link "Aujourd’hui" [ref=e801] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e802]:
            - link "Ce week-end" [ref=e803] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e804]:
            - link "Événements gratuits" [ref=e805] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e806]:
        - paragraph [ref=e807]: Services
        - list [ref=e808]:
          - listitem [ref=e809]:
            - link "Billetterie" [ref=e810] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e811]:
            - link "Salles de fête" [ref=e812] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e813]:
            - link "Restaurants et tables" [ref=e814] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e815]:
        - paragraph [ref=e816]: Mon compte
        - list [ref=e817]:
          - listitem [ref=e818]:
            - link "Mes billets" [ref=e819] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e820]:
            - link "Mes commandes" [ref=e821] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e822]:
            - link "Notifications" [ref=e823] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e824]:
            - link "Mon profil" [ref=e825] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e826]:
        - paragraph [ref=e827]: Professionnels
        - list [ref=e828]:
          - listitem [ref=e829]:
            - link "Vendre mes billets" [ref=e830] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e831]:
            - link "Proposer ma salle ou mon restaurant" [ref=e832] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e833]:
        - paragraph [ref=e834]: Event Village
        - list [ref=e835]:
          - listitem [ref=e836]:
            - link "Aide et contact" [ref=e837] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e838]:
            - link "Conditions générales" [ref=e839] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e840]:
            - link "Confidentialité" [ref=e841] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e842]:
            - link "Mentions légales" [ref=e843] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e844]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e845]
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
      |                                                                   ^ Error: contrôles bloquants de design-toasts__mobile__sombre.png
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