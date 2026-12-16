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
+ Received  + 3

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications" [ref=e34] [cursor=pointer]
            - link "Se connecter" [ref=e38] [cursor=pointer]:
              - /url: /login
      - main [ref=e43]:
        - generic [ref=e45]:
          - heading "Composants" [level=1] [ref=e46]
          - region [ref=e47]:
            - heading "Boutons — variantes, tailles, états" [level=2] [ref=e48]
            - generic [ref=e49]:
              - button "Enregistrer" [ref=e50] [cursor=pointer]
              - button "Retour" [ref=e52] [cursor=pointer]
              - button "Plus tard" [ref=e54] [cursor=pointer]
              - button "Rembourser 10 000 F CFA" [ref=e56] [cursor=pointer]
              - button "Désactivé" [disabled] [ref=e58]
              - button "En envoi" [disabled] [ref=e60]
            - generic [ref=e63]:
              - button "Petit" [ref=e64] [cursor=pointer]
              - button "Moyen" [ref=e66] [cursor=pointer]
              - button "Grand — pilule tactile" [ref=e68] [cursor=pointer]
              - button "Chercher" [ref=e70] [cursor=pointer]
              - link "Lien bouton" [ref=e76] [cursor=pointer]:
                - /url: /explore
            - paragraph [ref=e78]: "Le dégradé n’existe qu’en variante réservée à l’appel « Devenir partenaire » de l’accueil (décision lot design 2a) :"
            - button "Devenir partenaire" [ref=e79] [cursor=pointer]
            - generic [ref=e81]:
              - button "Notifications, 3 non lues" [ref=e82] [cursor=pointer]:
                - generic [aria-hidden] [ref=e87]: "3"
              - button "Ajouter aux favoris" [ref=e88] [cursor=pointer]
              - button "Chargement" [disabled] [ref=e92]
              - button "Supprimer" [ref=e95] [cursor=pointer]
              - generic [ref=e99]: Chargement autonome
          - region [ref=e101]:
            - heading "Logo, avatars, compteur" [level=2] [ref=e102]
            - generic [ref=e103]:
              - img "Event Village" [ref=e104]
              - img "Event Village" [ref=e108]
              - generic [aria-hidden] [ref=e111]: AN
              - generic [aria-hidden] [ref=e112]: AN
              - generic [aria-hidden] [ref=e117]: "13"
          - region [ref=e118]:
            - heading "Champs, recherche, cases, radios, interrupteurs" [level=2] [ref=e119]
            - generic [ref=e120]:
              - generic [ref=e121]:
                - generic [ref=e122]: Nom complet
                - textbox "Nom complet" [ref=e124]: Awa Ndiaye
                - paragraph [ref=e125]: Tel qu’il figure sur votre pièce d’identité.
              - generic [ref=e126]:
                - generic [ref=e128]:
                  - text: Numéro de téléphone*
                  - generic [ref=e129]: (obligatoire)
                - textbox "Numéro de téléphone (obligatoire)" [invalid] [ref=e130]: 77 12
                - paragraph [ref=e131]:
                  - generic [ref=e134]: "Numéro de mobile sénégalais invalide. Exemple : 77 123 45 67."
              - generic [ref=e135]:
                - generic [ref=e136]: Rechercher un événement
                - generic [ref=e138]:
                  - searchbox "Rechercher un événement" [ref=e139]: sabar
                  - button "Effacer la recherche" [ref=e140] [cursor=pointer]
              - generic [ref=e144]:
                - generic [ref=e145]: Ville
                - combobox "Ville" [ref=e148] [cursor=pointer]:
                  - option "Choisir une ville" [selected]
                  - option "Dakar"
                  - option "Thiès"
              - generic [ref=e149]:
                - generic [ref=e150]:
                  - generic [ref=e151]: Précision pour la cuisine
                  - generic [ref=e152]: 0 / 200
                - textbox "Précision pour la cuisine" [ref=e153]: Sans piment, s’il vous plaît.
                - paragraph [ref=e154]: Allergies, cuisson, table près de la fenêtre…
              - generic [ref=e155]:
                - generic [ref=e156]: Date de la fête
                - textbox "Date de la fête" [ref=e158]: 2026-12-20
                - paragraph [ref=e159]: "Format : jour / mois / année."
            - generic [ref=e160]:
              - generic [ref=e161]:
                - generic [ref=e163] [cursor=pointer]:
                  - checkbox "J’accepte les conditions générales de vente Case requise pour payer." [checked] [ref=e164]
                  - generic [ref=e168]:
                    - generic [ref=e169]: J’accepte les conditions générales de vente
                    - generic [ref=e170]: Case requise pour payer.
                - generic [ref=e171]:
                  - generic [ref=e172] [cursor=pointer]:
                    - checkbox "Recevoir les nouveautés par e-mail (optionnel)" [checked=mixed] [invalid] [ref=e173]
                    - generic [ref=e176]: Recevoir les nouveautés par e-mail (optionnel)
                  - paragraph [ref=e178]:
                    - generic [ref=e181]: Cochez cette case pour continuer.
              - generic [ref=e182]:
                - generic [ref=e184]:
                  - generic [ref=e185]:
                    - generic [ref=e186] [cursor=pointer]: Notifications push
                    - paragraph [ref=e187]: Alertes billets et réservations sur cet appareil.
                  - generic [ref=e188]:
                    - generic [aria-hidden] [ref=e189]: Activé
                    - switch "Notifications push" [checked] [ref=e190] [cursor=pointer]
                - generic [ref=e193]:
                  - generic [ref=e194]: SMS de confirmation
                  - generic [ref=e196]:
                    - generic [aria-hidden] [ref=e197]: Activé
                    - switch "SMS de confirmation" [checked] [disabled] [ref=e198]
                - generic [ref=e201]:
                  - generic [ref=e202]: Enregistrement en cours
                  - generic [ref=e204]:
                    - generic [aria-hidden] [ref=e205]: Activé
                    - switch "Enregistrement en cours" [checked] [disabled] [ref=e206]
            - generic [ref=e210]:
              - radiogroup "Mode de remise" [ref=e212]:
                - generic [ref=e213] [cursor=pointer]:
                  - radio "Livraison Le livreur apporte la commande." [checked] [ref=e214]
                  - generic [ref=e217]:
                    - generic [ref=e218]: Livraison
                    - generic [ref=e219]: Le livreur apporte la commande.
                - generic [ref=e220] [cursor=pointer]:
                  - radio "À emporter Vous récupérez la commande sur place." [ref=e221]
                  - generic [ref=e223]:
                    - generic [ref=e224]: À emporter
                    - generic [ref=e225]: Vous récupérez la commande sur place.
                - generic [ref=e226]:
                  - radio "Sur place" [disabled] [ref=e227]
                  - generic [ref=e229]: Sur place
              - generic [ref=e231]:
                - radiogroup "Heure de la commande" [ref=e233]:
                  - radio "Midi" [ref=e234] [cursor=pointer]
                  - radio "Soir" [checked] [ref=e235] [cursor=pointer]
                  - radio "Autre heure" [ref=e237] [cursor=pointer]
                - radiogroup "Durée affichée des offres" [ref=e238]:
                  - radio "Au mois" [checked] [ref=e239] [cursor=pointer]
                  - radio "Au trimestre" [ref=e240] [cursor=pointer]
            - radiogroup "Choisir un jour" [ref=e241]:
              - radio "mer. 16 déc. 2026" [ref=e242] [cursor=pointer]:
                - generic [ref=e243]: mer.
                - generic [ref=e244]: "16"
                - generic [ref=e245]: déc.
              - radio "jeu. 17 déc. 2026" [ref=e246] [cursor=pointer]:
                - generic [ref=e247]: jeu.
                - generic [ref=e248]: "17"
                - generic [ref=e249]: déc.
              - radio "ven. 18 déc. 2026" [ref=e250] [cursor=pointer]:
                - generic [ref=e251]: ven.
                - generic [ref=e252]: "18"
                - generic [ref=e253]: déc.
              - radio "sam. 19 déc. 2026" [ref=e254] [cursor=pointer]:
                - generic [ref=e255]: sam.
                - generic [ref=e256]: "19"
                - generic [ref=e257]: déc.
              - radio "dim. 20 déc. 2026" [checked] [ref=e258] [cursor=pointer]:
                - generic [ref=e259]: dim.
                - generic [ref=e260]: "20"
                - generic [ref=e261]: déc.
              - radio "lun. 21 déc. 2026" [ref=e262] [cursor=pointer]:
                - generic [ref=e263]: lun.
                - generic [ref=e264]: "21"
                - generic [ref=e265]: déc.
              - radio "mar. 22 déc. 2026" [ref=e266] [cursor=pointer]:
                - generic [ref=e267]: mar.
                - generic [ref=e268]: "22"
                - generic [ref=e269]: déc.
              - radio "mer. 23 déc. 2026" [ref=e270] [cursor=pointer]:
                - generic [ref=e271]: mer.
                - generic [ref=e272]: "23"
                - generic [ref=e273]: déc.
              - radio "jeu. 24 déc. 2026" [ref=e274] [cursor=pointer]:
                - generic [ref=e275]: jeu.
                - generic [ref=e276]: "24"
                - generic [ref=e277]: déc.
              - radio "ven. 25 déc. 2026" [ref=e278] [cursor=pointer]:
                - generic [ref=e279]: ven.
                - generic [ref=e280]: "25"
                - generic [ref=e281]: déc.
              - radio "sam. 26 déc. 2026" [ref=e282] [cursor=pointer]:
                - generic [ref=e283]: sam.
                - generic [ref=e284]: "26"
                - generic [ref=e285]: déc.
              - radio "dim. 27 déc. 2026" [ref=e286] [cursor=pointer]:
                - generic [ref=e287]: dim.
                - generic [ref=e288]: "27"
                - generic [ref=e289]: déc.
              - radio "lun. 28 déc. 2026" [ref=e290] [cursor=pointer]:
                - generic [ref=e291]: lun.
                - generic [ref=e292]: "28"
                - generic [ref=e293]: déc.
              - radio "mar. 29 déc. 2026" [ref=e294] [cursor=pointer]:
                - generic [ref=e295]: mar.
                - generic [ref=e296]: "29"
                - generic [ref=e297]: déc.
            - paragraph [ref=e298]:
              - text: "Jour choisi :"
              - strong [ref=e299]: 2026-12-20
          - region [ref=e300]:
            - heading "Images et galerie" [level=2] [ref=e301]
            - generic [ref=e302]:
              - img "Visuel de démonstration" [ref=e304]
              - img "Visuel de démonstration au format affiche" [ref=e306]
            - region "Photos de Salle de démonstration" [ref=e307]:
              - generic [ref=e308]:
                - generic [ref=e309]:
                  - button "Agrandir la photo 1 sur 3" [ref=e310]:
                    - img "Photo 1 sur 3 de Salle de démonstration" [ref=e311]
                  - button "Agrandir la photo 2 sur 3" [ref=e312]
                  - button "Agrandir la photo 3 sur 3" [ref=e313]
                - button "Photo précédente" [ref=e315] [cursor=pointer]
                - button "Photo suivante" [ref=e320] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=e328] [cursor=pointer]
                - generic [ref=e334]: Photo 1 sur 3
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
            - tabpanel "À venir , 3" [ref=e417]: 3 billets à venir.
            - generic [ref=e418]:
              - generic [ref=e419]: Gratuit
              - generic [ref=e421]: Dernières places
              - generic [ref=e423]: Complet
              - generic [ref=e425]: Nouveau
              - generic [ref=e427]: Brouillon
              - generic [ref=e429]: À la une
              - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e431]': Publié
              - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e434]: En attente de validation
              - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e437]': Valable
              - generic [ref=e440]: Statut inconnu
            - generic [ref=e443]:
              - button "Concerts" [pressed] [ref=e444] [cursor=pointer]
              - button "Gratuit" [ref=e447] [cursor=pointer]
              - button "Cette semaine" [ref=e448] [cursor=pointer]
            - generic [ref=e449]:
              - status [ref=e450]: En direct
              - status [ref=e452]: Connexion…
              - status "Les chiffres affichés sont ceux du dernier chargement." [ref=e454]: Hors ligne · mis à jour à 21:41
            - status [ref=e456]:
              - generic [ref=e461]:
                - paragraph [ref=e462]: Événement suspendu
                - generic [ref=e463]: "Vos billets restent valables : vous serez prévenu de la suite."
            - status [ref=e464]:
              - generic [ref=e470]:
                - paragraph [ref=e471]: Paiement confirmé
                - generic [ref=e472]: Vos billets sont dans Mes billets.
          - region [ref=e473]:
            - heading "Fenêtres, confirmations, motifs" [level=2] [ref=e474]
            - generic [ref=e475]:
              - button "Montrer les toasts" [active] [ref=e476] [cursor=pointer]
              - button "Ouvrir la confirmation" [ref=e478] [cursor=pointer]
              - button "Ouvrir le motif" [ref=e480] [cursor=pointer]
              - button "Ouvrir la fenêtre" [ref=e482] [cursor=pointer]
          - region [ref=e484]:
            - heading "Tableaux, listes, pagination, progression, étapes" [level=2] [ref=e485]
            - list "Événements de démonstration" [ref=e487]:
              - listitem [ref=e488]:
                - generic [ref=e489]:
                  - term [ref=e490]: Événement
                  - definition [ref=e491]: Nuit du Sabar
                  - term [ref=e492]: Statut
                  - definition [ref=e493]:
                    - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e494]': Publié
                  - term [ref=e497]: Recettes
                  - definition [ref=e498]: 126 000 F CFA
              - listitem [ref=e499]:
                - generic [ref=e500]:
                  - term [ref=e501]: Événement
                  - definition [ref=e502]: Concert des Lumières de Gorée
                  - term [ref=e503]: Statut
                  - definition [ref=e504]:
                    - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=e505]: En attente de validation
                  - term [ref=e508]: Recettes
                  - definition [ref=e509]: —
              - listitem [ref=e510]:
                - generic [ref=e511]:
                  - term [ref=e512]: Événement
                  - definition [ref=e513]: Marché gourmand de la Petite-Côte
                  - term [ref=e514]: Statut
                  - definition [ref=e515]:
                    - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=e516]: Brouillon
                  - term [ref=e519]: Recettes
                  - definition [ref=e520]: 0 F CFA
            - navigation "Pages des événements" [ref=e521]:
              - button "Précédent" [ref=e522] [cursor=pointer]
              - paragraph [ref=e527]: Page 3 sur 10
              - button "Suivant" [ref=e528] [cursor=pointer]
            - generic [ref=e533]:
              - generic [ref=e534]:
                - paragraph [ref=e535]: Essai gratuit — 60 % écoulé
                - progressbar "Part de l’essai gratuit écoulée" [ref=e536]
              - generic [ref=e538]:
                - paragraph [ref=e539]: Plafond SMS du jour — 17 000 sur 20 000
                - progressbar "Plafond SMS du jour" [ref=e540]
            - generic [ref=e542]:
              - generic [ref=e543]:
                - list "Étapes" [ref=e544]:
                  - listitem [ref=e545]:
                    - 'button "Revenir à l''étape 1 : Informations" [ref=e546] [cursor=pointer]':
                      - generic [ref=e550]: Informations (terminée)
                  - listitem [ref=e552]:
                    - generic [ref=e553]:
                      - generic [aria-hidden] [ref=e554]: "2"
                      - generic [ref=e555]: Billets (étape courante)
                  - listitem [ref=e557]:
                    - generic [ref=e558]:
                      - generic [aria-hidden] [ref=e559]: "3"
                      - generic [ref=e560]: Vérification
                - paragraph [aria-hidden] [ref=e561]: Étape 2 sur 3 — Billets
              - generic [ref=e562]:
                - button "Précédent" [ref=e563] [cursor=pointer]
                - button "Suivant" [ref=e565] [cursor=pointer]
          - region [ref=e567]:
            - heading "Graphiques et QR" [level=2] [ref=e568]
            - figure "Commandes reçues par jour" [ref=e569]:
              - generic [ref=e570]:
                - paragraph [ref=e571]: vendredi 11 décembre 2026
                - paragraph [ref=e572]: 31 commandes
              - 'group "Commandes reçues par jour : flèches gauche et droite pour lire chaque valeur" [ref=e573]':
                - generic [aria-hidden] [ref=e596]:
                  - generic [ref=e597]: lun.
                  - generic [ref=e598]: mer.
                  - generic [ref=e599]: ven.
                  - generic [ref=e600]: dim.
              - list [ref=e602]:
                - listitem [ref=e603]: "lundi 7 décembre 2026 : 12 commandes"
                - listitem [ref=e604]: "mardi 8 décembre 2026 : 19 commandes"
                - listitem [ref=e605]: "mercredi 9 décembre 2026 : 9 commandes"
                - listitem [ref=e606]: "jeudi 10 décembre 2026 : 24 commandes"
                - listitem [ref=e607]: "vendredi 11 décembre 2026 : 31 commandes"
                - listitem [ref=e608]: "samedi 12 décembre 2026 : 28 commandes"
                - listitem [ref=e609]: "dimanche 13 décembre 2026 : 15 commandes"
            - generic [ref=e610]:
              - img "QR d’entrée de démonstration" [ref=e611]
              - paragraph [ref=e614]: TCK-20261213-ABC123 · Nouveau code toutes les 20 secondes (démonstration)
          - region [ref=e615]:
            - heading "Chargement et états" [level=2] [ref=e616]
            - generic [ref=e681]:
              - generic [ref=e688]:
                - heading "Aucun événement cette semaine" [level=3] [ref=e694]
                - paragraph [ref=e695]: Élargissez la recherche à tout le mois ou à une autre ville.
                - button "Voir tout le mois" [ref=e696] [cursor=pointer]
              - alert [ref=e698]:
                - heading "Impossible de charger les événements" [level=3] [ref=e702]
                - paragraph [ref=e703]: Impossible de charger ces informations. Vérifiez votre connexion, puis réessayez.
                - button "Réessayer" [ref=e704] [cursor=pointer]
          - region [ref=e712]:
            - 'heading "Accueil : cartes-photos, voile et point du logo" [level=2] [ref=e713]'
            - generic [ref=e714]:
              - 'figure "Dosage A (retenu) : voile dense sous le texte, la photo respire en haut." [ref=e715]':
                - link "Événements Concerts, festivals, soirées" [ref=e716] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=e717]:
                    - generic [ref=e718]: Événements
                    - generic [ref=e719]: Concerts, festivals, soirées
              - 'figure "Dosage B : teinte sur toute la photo (effet bichrome)." [ref=e721]':
                - link "Événements Concerts, festivals, soirées" [ref=e722] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=e723]:
                    - generic [ref=e724]: Événements
                    - generic [ref=e725]: Concerts, festivals, soirées
            - generic [ref=e728]:
              - paragraph [ref=e729]: "Point du logo, essai 2 (retenu) : progression du héros"
              - paragraph [ref=e735]: Le point de la vue affichée se remplit en 5 s, en orange plein (l’orange vif de la marque, sans dégradé ni halo — le dégradé reste réservé à « Vendre mes billets ») ; les autres restent des points neutres. Posé sur les points du héros de l’accueil (décision de Fallou) ; l’essai 1 (repère des titres de section) est retiré.
          - region [ref=e736]:
            - heading "Repères de la carte" [level=2] [ref=e737]
            - generic [ref=e738]:
              - img "10 000 F" [ref=e739]
              - img "Gratuit" [ref=e743]
              - img "Événement choisi, 5 000 F" [ref=e747]:
                - generic [ref=e748]: 5 000 F
              - img "À la une" [ref=e751]
              - img "3 événements" [ref=e755]
          - region [ref=e758]:
            - heading "Feuille glissante" [level=2] [ref=e759]
            - region [ref=e760]:
              - generic [ref=e763]:
                - heading "12 événements autour de vous" [level=2] [ref=e764]
                - button "Tout afficher" [ref=e765] [cursor=pointer]
              - paragraph [ref=e767]: Liste des événements visibles sur la carte.
    - navigation "Navigation rapide":
      - generic [ref=e771]:
        - link "Accueil" [ref=e772] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e777] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e782] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e786] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e790] [cursor=pointer]:
          - /url: /wallet
  - generic:
    - status [ref=e795]:
      - generic [ref=e800]:
        - paragraph [ref=e801]: C’est fait
        - paragraph [ref=e802]: Événement retiré de vos favoris.
      - button "Annuler" [ref=e803] [cursor=pointer]
      - button "Fermer le message" [ref=e804] [cursor=pointer]
    - alert [ref=e809]:
      - generic [ref=e815]:
        - paragraph [ref=e816]: Erreur
        - paragraph [ref=e817]: Le chargement a échoué. Vérifiez votre connexion.
      - button "Réessayer" [ref=e818] [cursor=pointer]
      - button "Fermer le message" [ref=e819] [cursor=pointer]
  - contentinfo [ref=e825]:
    - heading "Pied de page" [level=2] [ref=e826]
    - navigation "Aide" [ref=e828]:
      - list [ref=e829]:
        - listitem [ref=e830]:
          - link "Aide" [ref=e831] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e833]:
          - link "Conditions" [ref=e834] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e835]:
          - link "Confidentialité" [ref=e836] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e837]:
          - link "Mentions légales" [ref=e838] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e839]:
      - generic [ref=e840]: © Event Village 2026
  - alert [ref=e841]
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