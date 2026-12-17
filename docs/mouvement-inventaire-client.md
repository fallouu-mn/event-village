# Inventaire client : actions et changements d'état (lot « mouvement et retours »)

Racine : `(racine du dépôt)` (HEAD 9f00135952, arbre propre). Tous les chemins sont relatifs à cette racine.
Méthode : lecture du code seulement. Rien n'a été lancé, ni navigateur, ni test, ni build. La plupart des numéros de ligne ont été relus une seconde fois. Ceux du menu latéral, de la barre du bas et des dialogues du profil ne l'ont été qu'une fois, donc à revérifier avant modification.
Mots du tableau : « sec » = remplacement sans transition ; « toast seul » = rien ne change sur l'élément touché ; « refresh » = router.refresh ou relecture.

## 0. Corrections de fond (une seule retouche, effet partout)

| brique | fichier:ligne | état actuel exact | règle | correction | statut |
|---|---|---|---|---|---|
| IconButton : appui | components/ui/IconButton.tsx:35 | `transition-colors` seul, aucun état appuyé, 44 px | 10, 8 | ajouter `active:scale`, transition couleur + transform, taille 48 en option (corrige les +/-, fermer, flèches) | **Traité** : état appuyé commun à tous les boutons |
| IconButton : chargement | components/ui/IconButton.tsx:45 | Spinner ↔ icône sec | 3 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Button : chargement | components/ui/Button.tsx:93-97 | Spinner remplace leftIcon sec ; sans leftIcon, le bouton s'élargit ; rightIcon disparaît | 2, 3 | superposer dans une case fixe, fondu croisé | **Traité** : l’icône devient l’indicateur au même endroit, largeur fixe |
| Button : succès | components/ui/Button.tsx (absent) | aucun état « fait » | 1 | prop `isDone` + `doneLabel` (coche 1,5 s) + lightVibration | **Traité** : `data-ev-fait` (sans état React) |
| Modal : fermeture | components/ui/Modal.tsx:204 | `return null` : fermeture sèche de toutes les fenêtres | 2 | garder monté le temps de la sortie (150-200 ms) | **Traité** : copie inerte qui descend de 12 px en 150 ms (lib/ui/depart.ts) |
| Modal : ouverture | components/ui/Modal.tsx:209, :225 | voile scrim/60 en fondu, panneau fondu + 8 px | conforme | rien | Conforme, rien à changer |
| Modal sur téléphone | components/ui/Modal.tsx:128, :226 | `sheetOnMobile` faux par défaut ; côté client, posé seulement par Explorer (2), panier, plat, paiement | 5, 8 | le passer à vrai par défaut | **Traité** : vrai par défaut |
| ConfirmDialog | components/ui/ConfirmDialog.tsx:70 | sans sheetOnMobile ; isLoading, puis fermeture sèche + toast chez l'appelant | 1, 2 | feuille + coche brève avant fermeture | **Traité** : feuille au téléphone ; la coche se pose sur le bouton qui avait ouvert la fenêtre |
| FilterChip | components/ui/FilterChip.tsx:29 | coche apparaît sèche et élargit la pastille ; pas d'appui dans la brique | 2, 3, 10 | place de la coche réservée, ev-bascule, ev-press inclus | **Traité** : coche en fondu |
| .ev-press | app/globals.css:751 | `transition: transform` (hors layer, après les utilitaires) écrase `transition-colors` posé à côté : couleur sèche | 10 | ajouter background-color, border-color et color à la transition | **Traité** : transition des couleurs |
| .ev-fade-in | app/globals.css:506 | fondu seul | 5 | ajouter translateY 8 px | **Traité** : les blocs dépliés utilisent `ev-arrive` ; `ev-fade-in` gardé pour les pages |
| slide-in-from-*-1 | app/globals.css:562-564 | classes écrites mais non définies : fondu seul | 5 | les définir ou passer à ev-wallet-unfold | **Traité** : remplacé par `ev-arrive` là où il servait |
| Toast : entrée | components/ui/ToastCard.tsx:80, Toast.tsx:121, globals.css:460-492 | en bas au téléphone, mais entre par la droite sur 100 % | 5 | sous 1024 px : monter de 16 px | **Traité** : entrée de 16 px et fondu |
| Toast : action | components/ui/ToastCard.tsx:93 | Annuler/Réessayer sans état appuyé | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Tabs | components/ui/Tabs.tsx:124, :157 | trait orange qui glisse (conforme) ; onglet sans appui ; TabPanel :177 remplacé sec | 2, 10 | ev-press ; panneau en entrée glissée de 8 px | **Traité** : panneau en 150 ms, à peine visible (règle 7) |
| SegmentedControl | components/ui/SegmentedControl.tsx:71-75 | fond blanc passe d'une case à l'autre sec, pas d'appui | 2, 10 | pastille qui glisse (transform) | **Traité** : pastille qui glisse |
| Switch | components/ui/Switch.tsx:67-82 | bouton glisse ; Loader2 :81 apparaît sec | conforme (léger 3) | fondu du loader | **Traité** : fondu croisé des icônes (IconSwap) |
| SearchField | components/ui/SearchField.tsx:58-75 | X apparaît/disparaît sec ; n'est importé que par la vitrine | 3 | fondu + échelle | **Traité** : croix en fondu |
| Checkbox | components/ui/Checkbox.tsx:66 | coche sèche ; vitrine seule, les écrans ont des cases natives | 3 | ev-bascule, puis l'adopter (voir §9) | **Traité** : fondu croisé des icônes (IconSwap) |
| Stepper | components/ui/Stepper.tsx:51 | numéro → Check sec (inscription) | 3 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| EmptyState / ErrorState | components/ui/EmptyState.tsx:30, :72 | apparaissent secs ; Réessayer a isLoading si l'appelant passe isRetrying | 5 | entrée glissée | **Listé** : pages vides ou en erreur au premier affichage : une entrée retarderait le contenu (règle 10) |
| StatusBanner | components/ui/StatusBanner.tsx | toutes ses apparitions sont sèches et poussent le contenu | 5 | entrée glissée de 8 px par défaut | **Traité** : entrée glissée de 8 px avec fondu |
| Pagination | components/ui/Pagination.tsx:43-62 | boutons désactivés pendant la lecture, pas de spinner | 10 | isLoading sur le bouton touché | **Traité** : état appuyé commun à tous les boutons ; **Listé** : chargement sur le bouton touché : la page change tout de suite, la liste s’atténue déjà |
| lightVibration | lib/ui/haptics.ts | appelée seulement par CardFavorites:107, SwipeToPay:147, JoyBurst:94, HapticTouch:14 ; TableConfirmed:30 appelle navigator.vibrate(60) en direct | 1 | l'appeler sur chaque succès ; passer TableConfirmed par le helper | **Traité** : appelée par la brique de succès, donc par chaque réussite |

## 1. Coquille, menus, thème

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Ouvrir/fermer le menu latéral | components/layout/AppLayout.tsx:568-581 | Menu↔X en ev-bascule | conforme | seul usage actuel de ev-bascule, modèle à copier | Conforme, rien à changer |
| Feuille du menu latéral | components/layout/PushMenu.tsx:129 | page recule (280 ms), éléments glissent de 16 px ; page reculée non assombrie | 6 | voile scrim/50 sur la page | **Traité** : la page reculée s’assombrit avec le mouvement |
| Fermer le menu (bouton) | components/layout/PushMenu.tsx:146 | sans état appuyé | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Balayer pour fermer | components/layout/PushMenu.tsx:112 | ferme au relâchement, ne suit pas le doigt | 4 | suivre le doigt avec résistance | **Listé** : résistance au doigt du menu : geste à régler sur un vrai téléphone, gain faible |
| Menu du compte | components/layout/AccountMenu.tsx:95-101 | glisse de 8 px + fondu, sortie animée, aucun voile | 6 | voile léger | **Traité** : fond assombri |
| Bouton du compte | components/layout/AccountMenu.tsx:78 | couleur seule | 10 | ev-press | **Traité** : état appuyé |
| Se déconnecter (3 endroits) | AccountMenu.tsx:143 ; AppLayout.tsx:506, :541 | aucun chargement, puis navigation | 1, 10 | isLoading | **Listé** : déconnexion déjà immédiate et sans client (lot du 09/12) : un chargement n’aurait pas le temps de se voir |
| Changer d'activité (partenaire) | components/layout/ActivitySwitcher.tsx:64-81 | liste sèche, sans voile ; ChevronDown :69 ne pivote pas | 5, 6, 3 | entrée glissée + voile + rotation | **Traité** : entrée, fond assombri, flèche qui tourne |
| Barre du bas | components/layout/BottomNav.tsx:44 | couleur immédiate | conforme (7) | appui léger possible | **Traité** : reste instantanée, voulue (règle 7) |
| Loupe / Connexion | components/layout/AppLayout.tsx:610, :657 | loupe sans état appuyé | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Thème | components/ui/ThemeToggle.tsx:47 | soleil↔lune en un dessin, 450 ms | conforme | durée à ramener à 300 ms | **Listé** : cercle du thème à 500 ms : choix validé au lot « thème », une seule fois par geste |
| Thème (profil) | app/profile/page.tsx:340-356 | ev-press, choix sec, pas la transition de ThemeToggle | 2 | réutiliser la transition | **Listé** : même choix que la ligne au-dessus ; les couleurs changent d’un coup, sans erreur |

## 2. Notifications

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Cloche | components/notifications/NotificationBell.tsx:266-293 | couleur seule ; compteur qui pulse | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Ouverture avant chargement | components/notifications/NotificationBell.tsx:313-325 | popover sec, sans voile, texte « Chargement des notifications… » | 5, 6, 10 | ouvrir le panneau tout de suite avec squelettes | **Traité** : panneau tout de suite, trois lignes d’attente, fond assombri |
| Panneau | components/layout/NotificationPanel.tsx:122-142 | portail hors Modal ; voile dès 640 px, plein écran dessous ; glisse et suit le doigt | conforme | rien | Conforme, rien à changer |
| Tout lire (panneau) | NotificationPanel.tsx:158 (gestionnaire NotificationBell.tsx:231-248) | optimiste ; bouton disparaît sec ; échec silencieux | 1, 2 | « Tout est lu ✓ » puis repli ; dire l'échec | **Listé** : l’échec silencieux est un défaut de données, pas de mouvement ; le fond des lignes se fond déjà |
| Filtres Toutes / Non lues | NotificationPanel.tsx:172, :175 | couleur seule, liste remplacée sèche | 10, 2 | ev-press + glissé 8 px | **Traité** : état appuyé commun à tous les boutons |
| Marquer lue (coche) | NotificationPanel.tsx:242 (NotificationBell.tsx:211-229) | coche et fond retirés secs ; échec silencieux | 1, 2 | coche pleine puis fondu du fond | **Traité** : fond de la ligne en fondu |
| Ouvrir une notification | NotificationPanel.tsx:208 | ferme puis navigue | conforme | rien | Conforme, rien à changer |
| Tout marquer (page) | app/notifications/page.tsx:324, :269-278 | isLoading, toast seul, bouton disparaît sec | 1, 2, 8 | état « fait » dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Marquer comme lue (page) | app/notifications/page.tsx:422, :247 | isLoading puis bouton disparaît sec, carte décolorée sèche | 1, 2 | coche puis fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Onglets de la page | app/notifications/page.tsx:340 | Toutes, Non lues + catégories | 9 | regrouper les catégories sous « Filtrer » | **Listé** : moins d’onglets : changement de parcours, à décider par Fallou |
| Changer de page | app/notifications/page.tsx:448 | liste à 70 %, remonte en haut | conforme | rien | Conforme, rien à changer |
| Préférence (interrupteurs) | app/profile/notifications/page.tsx:341-350, :202-248 | optimiste + toast « Annuler » à chaque bascule | 7 | toast seulement si erreur | Conforme, rien à changer (interrupteur) |
| Avis facultatifs | components/notifications/OptionalConsentCard.tsx:71, :39-55 | Switch optimiste, figé sans loader, toast :47 | 7 | `loading`, pas de toast | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Activer le push | components/notifications/PushDeviceCard.tsx:239, :112 | isLoading, toast :118, carte remplacée sèche | 2, 3 | fondu croisé icône/titre | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Désactiver le push | PushDeviceCard.tsx:233, :130 | isLoading, toast annulable, carte sèche | 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Notification d'essai | PushDeviceCard.tsx:224, :145-152 | isLoading, toast seul | 1 | « Envoyée ✓ » dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |

## 3. Accueil et recherche

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Bandeau : glisser, flèches, points | app/_accueil/HomeBanner.tsx:150-170, lib/ui/home-banner-motion.ts | suit le doigt avec résistance, 300 ms | conforme | rotation toutes les 5 s : à mettre en regard de « rien en boucle » (6) | **Listé** : rotation toutes les 5 s : décision de Fallou (accueil v3), coupée avec « réduire les animations » |
| Bandeau : pause | HomeBanner.tsx:163-166, app/_accueil/accueil.css:411-416 | Pause↔Play par affichage/masquage sec ; visible au focus seulement sous 1024 px | 3 | ev-bascule | **Listé** : bouton visible au clavier seulement ; icône laissée sèche |
| Cartes, catégories, portes, invitations | app/_accueil/accueil.css:525-529, :621, :767-774, :899-907 | état appuyé 150 ms | conforme | rien | Conforme, rien à changer |
| « Comment ça marche » | app/_accueil/HowItWorks.tsx:63-77 | étapes remplacées sèches | 2 | glissé 8 px | **Traité** : entrée glissée de 8 px avec fondu |
| Près de vous | app/_accueil/HomeNearby.tsx:15-25 | squelette : 1 titre + 1 bloc 16/10 pour une rangée de cartes | 10 | deux cartes au ratio réel | **Traité** : squelette de la bonne forme |
| Carte « Installer l'appli » | components/pwa/InstallOffer.tsx:117, :120, :124, :139 | apparaît sèche dans le flux (saut), disparaît sèche | 5, 2 | glissé puis repli | **Listé** : carte retirée après le choix dans la fenêtre du navigateur : rien à confirmer |
| Ouvrir la recherche | components/search/InstantSearch.tsx:145 | Modal, voile présent | conforme | fermeture : voir Modal | **Traité** : départ de la fenêtre |
| Effacer la saisie | InstantSearch.tsx:174 | X sec | 3 | fondu + échelle | **Traité** : croix en fondu |
| Effacer les récentes | InstantSearch.tsx:191 | liste disparaît sèche | 2 | repli en fondu | **Traité** : liste vivante |
| Retirer une récente | InstantSearch.tsx:206 | ligne disparaît sèche | 2 | repli de la ligne | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Choisir une récente / une catégorie | InstantSearch.tsx:198, :220 | survol seul | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Résultats | InstantSearch.tsx:243-250, :123 | bloc vide à 60 % au premier chargement, puis apparition sèche ; liens sans appui | 10, 5 | 4 lignes squelette + glissé | **Traité** : quatre lignes d’attente de la même forme, puis entrée glissée |
| Erreur de recherche | InstantSearch.tsx:234 | texte sans bouton | 1 | bouton Réessayer | **Traité** : bouton « Réessayer » |
| Voir tous les résultats | InstantSearch.tsx:282 | navigation | conforme | rien | Conforme, rien à changer |

## 4. Explorer

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Filtres (ouvrir) | app/explore/ExploreView.tsx:329-343 | feuille + voile ; compteur « n actif(s) » apparaît sec et élargit | 2 | ev-count-pop, place réservée | Conforme, rien à changer (compteur qui rebondit déjà) |
| Quand ? | ExploreView.tsx:363, :565-570 | feuille + voile ; le choix ferme sec | 2 | fermeture animée | **Traité** : feuille au téléphone, départ en 150 ms |
| Catégorie | ExploreView.tsx:369-376 | coche pousse la rangée ; liste à 60 % | 2, 3 | voir FilterChip | **Traité** : voir FilterChip |
| Récentes / Effacer | ExploreView.tsx:350, :354 | rangée disparaît sèche | 2 | repli | **Traité** : état appuyé commun à tous les boutons |
| Ville, tri, gratuit | ExploreView.tsx:529-562 | appliqués tout de suite, bouton « Voir les résultats » en bas | conforme | rien | Conforme, rien à changer |
| Effacer les filtres | ExploreView.tsx:428-432 | apparaît/disparaît sec | 5 | glissé | Conforme, rien à changer |
| Voir plus | ExploreView.tsx:476-489 | pas de chargement ; le bouton disparaît pendant l'attente ; cartes en ev-stagger | 1, 2, 10 | Button isLoading qui reste en place | **Traité** : le bouton reste en place et charge |
| Attente sans résultat | ExploreView.tsx:493 | « Recherche… » seul | 10 | grille EventCardSkeleton | **Traité** : squelette de la bonne forme |
| Carte ↔ Liste | ExploreView.tsx:518-526 | List/MapIcon, libellé et vue échangés secs ; 44 px ; bas droite | 2, 3, 8 | ev-bascule, vue en glissé, 48 px | **Traité** : fondu croisé des icônes (IconSwap), 48 px |
| Chargement carte / calendrier | ExploreView.tsx:58-72 | grand bloc gris + texte seul | 10 | squelette (grille de mois ; carte + barre) | **Traité** : squelette de la bonne forme |
| Couches de la carte | components/explore/MapLayers.tsx:44-67 | trait orange animé ; nombre sec qui élargit ; pas d'appui | 10, 2 | ev-press, place réservée | **Traité** : état appuyé commun à tous les boutons |
| Filtrer les lieux | components/explore/ExploreMap.tsx:539-552 | chevron pivote 200 ms ; contenu et compteur secs | 5 | glissé 8 px | **Listé** : carte : aucun mouvement ajouté autour de Leaflet (perte d’images sur téléphone modeste) |
| Aller à / Autour de moi | ExploreMap.tsx:560, :572-576 | géolocalisation sans chargement ; message sec | 1, 10 | isLoading | **Listé** : carte : même raison ; le bouton garde son texte d’attente |
| Rechercher dans cette zone | ExploreMap.tsx:599-606 | apparaît sec, au centre haut | 5, 8 | glissé 8 px | **Listé** : carte : même raison |
| Chargement de la carte | ExploreMap.tsx:608-619, :491 | étiquette de texte sèche | 5, 10 | spinner + glissé | **Listé** : carte : même raison ; l’attente existe déjà |
| Aucun résultat / Élargir | ExploreMap.tsx:621-635 | ev-sheet-up | conforme | rien | Conforme, rien à changer |
| Toucher un repère | ExploreMap.tsx:639-663 | fiche ev-sheet-up, sans voile (carte utilisable), overflow sans overscroll ; change de lieu et se ferme sec | 4, 2 | overscroll-contain, sortie, contenu glissé | Conforme, rien à changer (entrée glissée) |
| Photos du lieu | components/explore/MapPlaceCard.tsx:136-157 | snap sans overscroll ; flèches 44 px sans appui | 4, 10 | overscroll-x-contain, ev-press | **Traité** : la rangée ne tire plus la page ; rebond sur Android |
| Réessayer (calendrier) | components/explore/ExploreCalendar.tsx:216 | pas d'isLoading | 1 | isLoading | **Listé** : la page entière est relue ; bouton conforme |
| Jour du calendrier | ExploreCalendar.tsx:248, :62-71 | `<dialog>` hors Modal : monte de 24 px ; voile sec ; contenu sans overscroll ; fermeture sèche | 4, 2, 6 | passer à Modal sheetOnMobile | **Traité** : fenêtre native qui arrive et repart (`ev-fenetre`) |
| Feuille du jour en attente | ExploreCalendar.tsx:298 | « Chargement… » seul | 10 | 3 lignes squelette | **Traité** : squelette de la bonne forme |
| Voir le mois suivant | ExploreCalendar.tsx:285, :210, :222 | pas d'isLoading ; mois ajouté sec à 60 % | 1, 5 | isLoading + glissé | **Traité** : mois en entrée glissée |

## 5. Favoris, fiche événement, tables d'événement

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Ajouter un favori | components/events/CardFavorites.tsx:95-135 | cœur plein, rebond, vibration + toast | conforme | retirer le toast :134 (7) | **Traité** : cœur qui rebondit et vibration déjà en place, gardés ; **Listé** : message gardé (il dit où retrouver le favori) |
| Retirer un favori | CardFavorites.tsx:102-104 | cœur vidé, ni vibration ni message | 1 | vibration légère | Conforme, rien à changer : retirer ne vibre pas, seul l’ajout est une réussite |
| Retirer depuis Mes favoris | app/profile/favoris/page.tsx:86-111 | la carte reste en place, cœur vide | 1, 2 | replier la carte + toast « Annuler » | **Traité** : liste vivante ; **Listé** : la carte retirée reste dans Mes favoris jusqu’à la prochaine visite, pour pouvoir la reprendre |
| Partager (fiche et prestataire) | components/event-page/ShareButton.tsx:18-38, :43-50 | partage natif ; sinon copie, toast seul :33, icône inchangée | 1, 3 | « Lien copié ✓ » dans le bouton | **Traité** : coche sur le bouton Partager |
| Billets / Tables | components/event-page/TicketingSwitch.tsx:80-116 | couleur seule, panneaux `hidden` secs, pas d'appui | 2, 10 | pastille glissante + glissé | **Traité** : pastille qui glisse, panneau en fondu |
| Quantité -/+ | components/event-page/EventTicketing.tsx:668, :674 | 44 px, sans appui ; nombre sec (normal) | 10, 8 | 48 px + appui | **Traité** : 48 px au doigt (44 px sur ordinateur, colonne étroite), état appuyé |
| Récapitulatif | EventTicketing.tsx:693-777 | remplace sec la phrase « Choisissez… » ; total en squelette | 5 | glissé 8 px | **Traité** : entrée glissée de 8 px avec fondu |
| Réessayer le total | EventTicketing.tsx:731 | pas d'isLoading | 1 | isLoading | **Listé** : une relecture de 200 ms : pas de chargement visible |
| Acheter (panneau, téléphone) | EventTicketing.tsx:747-758 | doublon de la barre du bas ; désactivé pendant le devis | 6, 9 | le retirer sous 1024 px | **Listé** : doublon avec la barre du bas : à décider par Fallou (écran de vente) |
| Barre d'achat | EventTicketing.tsx:813-866 | fixe en bas ; contenu choisir → acheter → suivre remplacé sec | 2 (8 conforme) | fondu croisé, largeur stable | Conforme, rien à changer (libellé stable) |
| Réserver un billet gratuit | EventTicketing.tsx:475-497 | isLoading, toast :495, navigation + fête | conforme | coche brève sur le bouton | Exclu exprès : la joie du premier billet est le seul grand moment |
| Acheter sans être connecté | EventTicketing.tsx:464 | toast info + navigation | conforme | rien | Conforme, rien à changer |
| Annuler le paiement en attente | components/payment/PendingPaymentBanner.tsx:156-192, :215, :239 | ConfirmDialog isLoading, toast seul, bandeau disparaît sec | 1, 2 | « Annulé ✓ » puis repli | Exclu exprès (`components/payment/**` intact) |
| Choisir un type de table | components/event-tables/client/TablesOffer.tsx:556 | ev-press | conforme | rien | Conforme, rien à changer |
| Voir le plan | TablesOffer.tsx:579, :603 ; PlanDialog.tsx:24-30 | fenêtre ; overscroll posé | conforme | rien | Conforme, rien à changer |
| Toucher une table du plan | PlanView.tsx:203, :139-149 | table prise animée 240 ms ; le zoom change la largeur :202 | conforme | zoom par transform si simple | **Listé** : plan de salle : zoom laissé tel quel, il dépend du geste |
| Zoom du plan | PlanView.tsx:178-184 | 44 px, sans appui | 10, 8 | via IconButton | **Traité** : état appuyé commun à tous les boutons |
| Feuille « Votre table » | TablesOffer.tsx:585-596 | ev-sheet-up, overscroll posé, sans voile (la liste reste touchable) ; disparaît sèche | 6, 2 | sortie animée ; voile à trancher | Conforme, rien à changer (entrée glissée) |
| Étapes choisir → payer → attente → fait | TablesOffer.tsx:408-502 | contenu remplacé sec | 2 | glissé 8 px | **Listé** : parcours de réservation payant : étapes laissées telles quelles |
| Détail du prix | TablesOffer.tsx:476-485 | chevron pivote ; contenu sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Réserver la table | TablesOffer.tsx:498 | désactivé sans devis, prix « … » :470 | 10 | mini-squelette du prix | **Traité** : squelette de la bonne forme |
| Attente de paiement | TablesOffer.tsx:425 | Loader2 `animate-spin` sans motion-safe | 6 | motion-safe | Conforme, rien à changer (coupé par « réduire les animations ») |
| Table confirmée | components/event-tables/client/TableConfirmed.tsx:30-40 | coche dessinée, vibration 60 ms en direct | 1 | lightVibration | **Traité** : même vibration partagée, coche existante gardée |
| Inviter quelqu'un (place « + ») | components/event-tables/client/MyTables.tsx:344-352 | ev-press, 48 px ; place remplie après coup, remplacée sèche :327-358 | 2 | fondu croisé + ↔ initiales | **Listé** : aucune photo : initiales posées au même endroit, rien ne saute |
| Inviter par numéro / contacts / WhatsApp | MyTables.tsx:376, :378, :381 | ouvre TransferModal / carnet / lien ; WhatsApp sans appui | 9, 10 | un bouton principal + « Autres moyens » | **Listé** : trop de boutons : à décider par Fallou |
| Remboursement de la table | MyTables.tsx:395, :222-246, :424 | ConfirmDialog isLoading, toast seul :233, places remplacées sèches | 1, 2 | coche dans la fenêtre puis badge glissé | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |

## 6. Mes billets

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Changer d'onglet | app/tickets/TicketsView.tsx:772, :798-830 | trait glisse ; panneau sec ; 4 à 5 onglets | 2, 9 | glissé ; fusionner Tous/Historique | **Traité** : panneau en fondu ; **Listé** : fusion de deux onglets à décider par Fallou |
| Billet précédent / suivant | components/tickets/TicketWallet.tsx:166, :169 | 44 px ; défilement avec overscroll posé | 8 | 48 px | **Listé** : 44 px, flèches doublées par le glissement du doigt |
| Déplier un billet | TicketWallet.tsx:188-195 | vignette démontée, carte en fondu + 8 px | 2 | faire grandir la vignette (View Transition) | Conforme, rien à changer (dépliage animé) |
| Chevron de la vignette | components/tickets/TicketThumb.tsx:52 | statique, disparaît | 3 | rotation pendant l'ouverture | Conforme, rien à changer |
| QR prêt | components/tickets/TicketCard.tsx:781-812 | attente fixe de même taille, puis QR sec | 5 | fondu + échelle .98 | Conforme, rien à changer |
| QR plein écran | TicketCard.tsx:782, QrFullscreen.tsx:83-87 | `<dialog>` hors Modal, fondu seul, fermeture sèche | 2, 5 | grandir depuis le QR | **Traité** : entrée glissée ; **Listé** : fermeture d’un coup, voulue : le scanner attend |
| Fermer le QR | QrFullscreen.tsx:97, :120 | sans appui, 44 px | 10, 8 | ev-press, 48 px | **Traité** : état appuyé commun à tous les boutons |
| Transférer (ouvrir) | TicketCard.tsx:893-902, TransferModal.tsx:279 | fenêtre centrée, pas une feuille | 8 | sheetOnMobile | **Traité** : feuille au téléphone, départ en 150 ms |
| Étapes du transfert | TransferModal.tsx:289-406, :233 | formulaire → confirmation → succès secs | 2 | glissé latéral de 16 px | **Traité** : entrée glissée de 8 px avec fondu |
| Envoyer le billet | TransferModal.tsx:239, :254, :201 | isLoading ; bandeau de succès sec + toast en double | 1 | SuccessCheck + vibration, sans toast | **Traité** : étape « envoyé » en entrée glissée, vibration et coche du message ; pas de coche sur « Terminer », que la personne n’a pas touché |
| Prévenir mon proche | TransferModal.tsx:223, :130-146 | partage ou copie, toast seul :142 | 1, 3 | « Message copié ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Annuler un transfert | TicketCard.tsx:761, :589-620 | ConfirmDialog, toast seul :607, bloc orange → QR sec | 1, 2 | fondu croisé | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Remboursement | TicketCard.tsx:741, :565-587 | ConfirmDialog, toast seul :574 | 1, 2 | bandeau « Demandé ✓ » sur place | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Lien | TicketCard.tsx:914, :500-518 | partage ou copie, toast seul :513 | 1, 3 | « Copié ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| WhatsApp | TicketCard.tsx:904 | nouvelle fenêtre | conforme | à regrouper | **Listé** : trop d’actions sous le billet : voir la liste pour Fallou |
| PDF | TicketCard.tsx:924, :520-562 | isLoading, toast seul :555 | 1 | « Téléchargé ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Agenda (.ics) | components/tickets/AddToCalendar.tsx:79, :41-58 | sans chargement, toast seul :53 | 1, 10 | isLoading + « Ajouté ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Google Agenda | AddToCalendar.tsx:82, :60-76 | module chargé au toucher, rien de visible | 10 | isLoading | **Listé** : ouvre Google Agenda : aucune attente |
| Actions sous la carte | TicketCard.tsx:890-950 | 6 à 7 boutons au même niveau | 9, 8 | garder Transférer ; le reste sous « Plus » (feuille) | **Listé** : trop d’actions sous le billet : voir la liste pour Fallou |
| Accepter un billet | components/tickets/IncomingTransfers.tsx:251, :97-128 | ConfirmDialog isLoading, toast seul :118, carte disparaît sèche | 1, 2 | coche sur la carte puis repli | **Traité** : coche, puis la carte part (liste vivante) |
| Refuser un billet | IncomingTransfers.tsx:262, :67-95 | idem, toast :85 | 1, 2 | repli | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Confirmer mon numéro | IncomingTransfers.tsx:137, :316 ; PhoneVerifyDialog.tsx:150-198 | étapes sèches, fermeture sèche, toast | 1, 2 | coche avant fermeture | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Tirer pour actualiser | components/tickets/PullToRefresh.tsx:99-115 | suit le doigt ; démonté dès pull = 0 (sortie sèche) ; icône fixe pendant l'attente ; succès vocal seulement | 1, 2 | « À jour ✓ » + vibration + sortie | Conforme, rien à changer |
| Bandeau « Installer » | components/pwa/InstallOffer.tsx:70, :47, :51 | entrée ev-offer-in ; sortie sèche | 2 | sortie 200 ms | **Listé** : bandeau retiré après la fenêtre du navigateur : rien à confirmer |
| Fête après achat | components/ui/JoyBurst.tsx:94, :161-190 | vibration, message glissé | conforme | rien | Exclu exprès : confettis gardés tels quels |

## 7. Salles, restaurants, commande

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Rechercher une salle | components/halls/client/HallSearch.tsx:113 | isLoading, résultats à 60 % | conforme | rien | Conforme, rien à changer |
| Effacer (salles) | HallSearch.tsx:117 | bouton apparaît/disparaît sec | 5 | glissé | **Traité** : état appuyé commun à tous les boutons |
| Plus de filtres (salles) | HallSearch.tsx:132-143 | contenu sec, icône fixe ; 7 champs | 5, 9 | feuille de filtres comme Explorer | **Traité** : entrée glissée de 8 px avec fondu ; **Listé** : feuille de filtres comme Explorer : changement d’écran, à décider |
| Voir plus de salles | components/halls/client/HallResults.tsx:84 | isLoading ; cartes ajoutées sèches | 5 | ev-stagger sur les nouvelles | Conforme, rien à changer |
| Photos de salle | components/halls/client/HallGallery.tsx:60, :87-96, :110 | photo remplacée sèche (`key`) ; vignettes sans overscroll | 2, 4 | remplacer par ui/Gallery | **Listé** : photo d’en-tête : un fondu retarderait la plus grande image (mesure LCP) |
| Plein écran salle | HallGallery.tsx:104, HallLightbox.tsx:112-116 | `<dialog>` hors Modal, fondu seul, suit le doigt, fermeture sèche | 2, 5 | une seule visionneuse, qui grandit depuis la photo | **Traité** : entrée glissée ; fermeture d’un coup gardée |
| Mois précédent / suivant | components/halls/client/HallCalendar.tsx:189-205 | grille remplacée sèche par des squelettes | 2 | glissé latéral | **Traité** : entrée glissée de 8 px avec fondu |
| Choisir un jour | HallCalendar.tsx:243, :277, :54 | couleur ; icône DayMark changée sèche ; pas d'appui | 3, 10 | ev-press + ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Date choisie | HallCalendar.tsx:318 | bloc sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Journée / Heure | components/halls/client/HallBookingPanel.tsx:258 | FilterChip sans appui | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Prix de la salle | HallBookingPanel.tsx:302-330, :340 | invite → « Calcul du prix… » → devis, secs | 2, 10 | squelette du devis | **Traité** : squelette de la bonne forme |
| J'ai lu les conditions | HallBookingPanel.tsx:384 | case native, coche sèche | 3 | Checkbox | **Listé** : case native de 44 px, conforme au lecteur d’écran ; changer le composant touche la validation |
| Réserver et payer | HallBookingPanel.tsx:405, :212-242 | en fin de long formulaire ; isLoading ; panneau remplacé sec + paiement aussitôt | 8, 1, 2 | barre fixe + coche | **Listé** : bouton loin du pouce : voir la liste pour Fallou ; paiement inchangé |
| Justificatif | components/halls/client/ReservationDetailView.tsx:259, :123 | isLoading, toast seul | 1 | « Téléchargé ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Me rétracter | ReservationDetailView.tsx:320, :139-151 | ConfirmDialog, toast seul, refresh sec | 1, 2 | coche + fondu d'état | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Annuler la réservation | ReservationDetailView.tsx:324, :159-184 | isLoading, ConfirmDialog, toast seul :177 | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Payer le solde | ReservationDetailView.tsx:310 | en fin de page au téléphone | 8 | barre fixe | **Listé** : bouton loin du pouce : voir la liste pour Fallou |
| Rechercher / Plus de filtres (tables) | components/tables/client/VenueSearch.tsx:140, :156-166 | isLoading ; contenu sec, nombreux champs | 5, 9 | feuille de filtres | **Traité** : entrée glissée de 8 px avec fondu |
| Voir plus (tables) | components/tables/client/VenueResults.tsx:100 | isLoading ; cartes sèches | 5 | ev-stagger | Conforme, rien à changer |
| Photos de l'établissement | components/ui/Gallery.tsx:130-206 | défilement ; photo, plein écran et vignettes sans appui ; points animés en largeur :169 | 10 | ev-press ; points en scaleX | **Traité** : état appuyé, rebond |
| Plein écran (établissement) | Gallery.tsx:209 | Modal fullScreen, sans agrandir la photo | 2 | View Transition | Conforme, rien à changer |
| Zoom photo | Gallery.tsx:248-250 | icône Shrink dans les deux états | 3 | Expand↔Shrink en ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Nombre de personnes -/+ | components/tables/client/GuestStepper.tsx:28, :52 | 44 px sans appui | 10, 8 | 48 px | **Traité** : 48 px |
| Jour | components/tables/client/DayStrip.tsx:26 (ui/DateField.tsx:90-97) | couleur seule, snap-start sans snap-x | 10, 4 | ev-press, snap-x, overscroll | **Traité** : rebond, la rangée ne tire plus la page |
| Créneau | components/tables/client/SlotPicker.tsx:127-142 | appui .97 ; coche sèche qui élargit | 3 | place réservée | **Traité** : fondu croisé des icônes (IconSwap) |
| Zone / plan | components/tables/client/BookingPanel.tsx:318, :346-352 | étape plan et bouton X secs | 5 | glissé | Conforme, rien à changer |
| Montant | BookingPanel.tsx:427-430 | « Calcul du montant… » seul | 10 | squelette de 3 lignes | **Traité** : squelette de la bonne forme |
| Réserver une table | BookingPanel.tsx:451, :266-279 ; BookingConfirmation.tsx | en bas sans barre fixe, 5 étapes ; succès : panneau remplacé avec SuccessCheck | 8, 9, 5 | barre fixe ; glissé + vibration | **Traité** : vibration si rien n’est à payer ; **Listé** : bouton loin du pouce |
| J'arrive | components/tables/client/ReservationDetail.tsx:118, :135, :91 | isLoading, toast + refresh ; BellRing→Check sec, boutons retirés secs | 1, 2, 3 | ev-bascule + vibration | **Traité** : fondu croisé des icônes (IconSwap) et vibration avec le message |
| Annuler une table | ReservationDetail.tsx:140, :256 ; useTableCancel.tsx:68-113, :89 | aperçu isLoading, ConfirmDialog, toast seul, refresh | 1, 2 | coche + fondu d'état | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Catégorie de la carte | components/orders/client/menu/CategoryTabs.tsx:60-71 | suit le défilement ; couleur seule | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Sans piment | components/orders/client/menu/DishFacts.tsx:67-80 | nombre sec qui élargit, plats filtrés secs | 2, 10 | ev-press, place réservée | **Traité** : état appuyé commun à tous les boutons |
| Ouvrir un plat | ProductCard.tsx:31 ; DailyBanner.tsx:39 | ev-press, feuille + voile | conforme | rien | Conforme, rien à changer |
| Nombre dans le panier (carte) | components/orders/client/menu/ProductCard.tsx:53 | pastille sèche | 5, 1 | ev-count-pop | Conforme, rien à changer |
| Supplément | components/orders/client/menu/ProductSheet.tsx:110-121 | coche sèche | 3 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Quantité du plat -/+ | ProductSheet.tsx:59, :63 | 44 px sans appui, en bas | 10, 8 | 48 px | **Traité** : 48 px, état appuyé |
| Ajouter au panier | ProductSheet.tsx:67-76 ; MenuView.tsx:194-203, :386-396 | la feuille se ferme sèche, étiquette « Ajouté » descend, compteur rebondit | 1 (vibration), 2 | lightVibration + fermeture animée | **Traité** : départ de la feuille ; étiquette et compteur existants gardés |
| Barre panier | MenuView.tsx:364-378 | fixe en bas, ev-press ; apparaît/disparaît sèche | 5 | ev-sheet-up | Conforme, rien à changer |
| Quantité du panier -/+ | CartPanel.tsx:175-181 | 44 px sans appui ; Minus↔Trash2 sec ; ligne retirée sèche, sans « Annuler » | 3, 2, 10 | ev-bascule, repli, toast annulable | **Traité** : fondu croisé des icônes (IconSwap), 48 px, ligne vivante |
| Panier vide | CartPanel.tsx:141 | remplace sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Mode de remise | CartPanel.tsx:201-214 | couleur seule | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Finaliser / Modifier | CartPanel.tsx:351, :154 | contenu remplacé sec dans la feuille | 2 | glissé latéral | **Traité** : entrée glissée de 8 px avec fondu |
| Heure, part à payer | TimePicker.tsx:41-60, :62 ; CartPanel.tsx:285 | couleur seule ; listes Jour/Heure sèches | 10, 5 | ev-press + glissé | **Traité** : état appuyé commun à tous les boutons ; entrée glissée |
| Total de la commande | CartPanel.tsx:64, :71 | « Calcul du total… », puis 60 % | 10 | squelette | **Traité** : squelette de la bonne forme |
| Prix changé | CartPanel.tsx:316 | fondu seul | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Commander | CartPanel.tsx:355 ; MenuView.tsx:211-242 | isLoading, navigation ; bouton en fin de contenu et non en pied de feuille | 8 | pied fixe (`footer` du Modal) | **Listé** : bouton en fin de feuille : voir la liste pour Fallou ; parcours de commande inchangé |
| Recevoir un nouveau code | HandoverCode.tsx:167-175, :164 | icône échangée à la main, texte sec | 3, 5 | isLoading + « Envoyé ✓ » | **Traité** : attente dans le bouton (icône en fondu), message « envoyé » en entrée glissée |
| Code de remise | HandoverCode.tsx:126-147 | texte + spinner puis 4 cases sèches | 10, 5 | 4 cases squelette | **Traité** : squelette de la bonne forme |
| Montrer au comptoir | HandoverCode.tsx:151 ; CounterCode.tsx:67 | Modal plein écran | 2 | faire grandir les cases | Conforme, rien à changer |
| Étapes de la commande | OrderTimeline.tsx:52-61 | étape nouvelle en ev-count-pop ; icône → Check sec | 3 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Signaler un problème | IssueReport.tsx:86, :109, :69 | motifs sans appui ; isLoading ; fondu seul + bandeau en double (OrderTracking.tsx:291) | 5, 10 | glissé, un seul message | **Traité** : état appuyé commun à tous les boutons |
| Livreur ne joint pas | IssueReport.tsx:145 | fondu seul | 5 | glissé | Conforme, rien à changer |
| Annuler la commande | OrderTracking.tsx:361, :133-153, :232 | ConfirmDialog isLoading ; bandeau sec en haut de page, loin du bouton | 1, 2 | défiler vers l'état + glissé | **Traité** : fenêtre qui repart, bandeau d’état en entrée glissée |
| Payer le reste | OrderTracking.tsx:307, :299 | panneau remplace le texte sec | 2 | glissé | **Listé** : paiement : présentation laissée telle quelle |
| Non payées (repli) | app/orders/page.tsx:250-259 | chevron pivote, contenu sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Onglets commandes | app/orders/page.tsx:219 | trait glisse, liste sèche | 2 | voir Tabs | **Traité** : panneau en fondu |

## 8. Paiement (description, présentation seulement)

| action | fichier:ligne | comportement actuel | écart | suggestion visuelle | statut |
|---|---|---|---|---|---|
| Ouvrir le paiement | components/payment/PaymentModal.tsx:562-569 | feuille + voile | conforme | rien | Conforme, rien à changer |
| Choisir l'opérateur | PaymentModal.tsx:677-715 ; PayStep.tsx:228-252 ; OrderPayPanel.tsx:236-260 | ev-press ; coche transparente→visible (Modal) ou apparition sèche (les deux autres) | 3 | coche en fondu + échelle | Exclu exprès (`components/payment/**` intact) |
| Numéro valide | PaymentModal.tsx:767 | coche verte sèche | 5 | fondu + échelle | Exclu exprès (idem) |
| Masquer l'erreur | PaymentModal.tsx:630-664 | bloc retiré sec | 2 | repli | Exclu exprès (idem) |
| Conditions | components/legal/PaymentTerms.tsx:92-109 | cases natives 20 px, libellé 44 px ; attente h-24 | 3 | Checkbox | **Listé** : case native, acceptation légale : composant laissé tel quel |
| Glisser pour payer | components/payment/SwipeToPay.tsx:80-330 | suit le doigt, ressort, vibration, chevrons 3 fois | conforme | « Paiement en cours… » :297 en fondu | Conforme, rien à changer |
| Demande créée | PaymentModal.tsx:570-613 | contenu remplacé sec ; `animate-ping` continu | 2, 6 | glissé ; un seul battement | Exclu exprès (idem) |
| Suivi du paiement | app/paiement/[id]/page.tsx:842-862 | icône, badge et titre remplacés secs ; ping en boucle pendant l'attente | 2, 6 | fondu croisé, coche dessinée | **Listé** : page de suivi : statut et titre laissés tels quels ; les confettis restent le seul grand moment |
| Étapes | app/paiement/[id]/page.tsx:572-578 | point → Check sec, pulse en boucle | 3, 6 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) (seul changement de la page) |
| Copier la référence | app/paiement/[id]/page.tsx:1019-1034 | icône fixe, toast seul :1027 | 1, 3 | « Copié ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Annuler ce paiement | app/paiement/[id]/page.tsx:1043, :1062, :694-730 | ConfirmDialog, toast seul :704, page remplacée sèche | 1, 2 | fondu d'état | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Actualiser / Réessayer | app/paiement/[id]/page.tsx:807, :1056, :1118 | pas d'isLoading | 1, 10 | isLoading | **Traité** : état appuyé commun à tous les boutons |
| Rester sur cette page | app/paiement/[id]/page.tsx:1081 | ligne disparaît sèche | 2 | fondu | **Listé** : ligne d’information, rien à confirmer |

## 9. Portefeuille, profil, connexion, divers

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Copier mon lien | app/wallet/page.tsx:1033, :465-476 | Copy→Check sec, libellé change, toast en double | 3, 1 | ev-bascule + vibration, sans toast | **Traité** : fondu croisé des icônes (IconSwap) et vibration |
| Copier le lien (invitation) | components/referral/ReferralInvite.tsx:148-153, :103 | Copy→Check sec + toast | 3 | idem | **Traité** : fondu croisé des icônes (IconSwap) et vibration |
| Inviter / partager | ReferralInvite.tsx:137, :117-130 | sinon copie ; la coche s'affiche sur l'autre bouton | 1 | coche sur le bouton touché | **Listé** : la coche sort sur « Copier » : le partage du navigateur ne dit pas s’il a réussi |
| Simulateur de gains | ReferralInvite.tsx:178, :186, :194 | 8+ pastilles sans appui ; montant en fondu seul | 10, 9, 5 | ev-press, 4 choix, vrai glissé | **Traité** : état appuyé commun à tous les boutons ; **Listé** : moins de choix : à décider |
| Retrait : étapes | app/wallet/page.tsx:720, :859, :944 ; pastilles :697 | formulaire → code → suivi secs ; numéros sans coche | 2, 3 | glissé + ev-bascule | **Traité** : entrée glissée de 8 px avec fondu |
| Retrait : opérateur | app/wallet/page.tsx:737-757 | radios sans appui | 10 | ev-press | **Traité** : état appuyé commun à tous les boutons |
| Retrait : recevoir / renvoyer le code | app/wallet/page.tsx:844, :924, :520 | isLoading, toast ; Renvoyer = toast seul | 1 | « Envoyé ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Retrait : confirmer | app/wallet/page.tsx:920, :944-960 | isLoading ; bloc + icône, sans coche animée ni vibration | 1 | SuccessCheck + vibration | **Traité** : entrée glissée de 8 px avec fondu, message |
| Code de parrainage | components/referral/InviteCodeField.tsx:63, :67 | fondu seul ; bandeau au-dessus du champ (saut) | 5 | sous le champ + glissé | **Listé** : bandeau au-dessus du champ : déplacer change la mise en page du formulaire |
| Enregistrer le profil | components/profile/ProfileForm.tsx:312, :135-165 | isLoading, toast seul :143 | 1 | « Enregistré ✓ » | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Renvoyer l'email de vérification | ProfileForm.tsx:286, :304 | isLoading, bandeau sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu (StatusBanner) |
| Changer de numéro | ProfileForm.tsx:325, :222 ; PhoneChangeDialog.tsx:168, :224 | étapes sèches, toast | 1, 2 | glissé + coche | **Traité** : entrée glissée de 8 px avec fondu et coche |
| Changer de mot de passe | ProfileForm.tsx:338 ; PasswordChangeDialog.tsx:211 | bandeau remplace le formulaire sec | 2 | coche + glissé | **Traité** : entrée glissée de 8 px avec fondu (StatusBanner) |
| Choisir une photo | components/profile/AvatarEditor.tsx:90, :32-55 | isLoading, photo sèche, toast :48 | 1, 2 | fondu croisé + coche sur l'avatar | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Supprimer la photo | AvatarEditor.tsx:102, :57-72 | ConfirmDialog, toast :64 | 1, 2 | fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Se déconnecter | app/profile/page.tsx:371 | pas de chargement | 1, 10 | isLoading | **Traité** : état appuyé commun à tous les boutons |
| Tout déconnecter | app/profile/page.tsx:380, :393 | ConfirmDialog sans isLoading | 1 | isLoading | **Traité** : feuille au téléphone, départ en 150 ms |
| Supprimer mon compte | app/profile/page.tsx:383 ; AccountDeletionDialog.tsx:112-219 | 5 phases sèches, isLoading | 2 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Mot de passe / Code SMS | components/auth/LoginForm.tsx:591-616 | couleur seule, formulaire remplacé sec | 2, 10 | SegmentedControl glissant | **Traité** : pastille qui glisse, formulaire en entrée glissée |
| Afficher le mot de passe (7) | voir liste (d) | Eye↔EyeOff sec | 3 | brique PasswordToggle en ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Se connecter | LoginForm.tsx:670 | isLoading puis navigation | conforme | rien | Conforme, rien à changer |
| Recevoir le code / renvoyer | LoginForm.tsx:702, :751 ; app/register/page.tsx:465, :509 ; app/forgot-password/page.tsx:511, :571 | isLoading à l'envoi ; Renvoyer seulement désactivé ; étape suivante sèche | 1, 2 | isLoading + glissé | **Traité** : entrée glissée de 8 px avec fondu ; chargement à l’envoi |
| Saisir le code | components/auth/OtpInput.tsx:117-146 | couleur par case ; code complet : il faut encore toucher le bouton ; erreur = couleur | 1, 9 | envoi automatique au 6e chiffre ; secousse courte + vibration si erreur | **Listé** : envoi automatique au 6ᵉ chiffre : change le parcours ; erreur déjà en couleur et en texte |
| Valider et se connecter | LoginForm.tsx:728 | isLoading puis navigation | conforme | rien | Conforme, rien à changer |
| Modifier le numéro | LoginForm.tsx:741 ; register:485 ; forgot:561 | étape sèche | 2 | glissé inverse | **Traité** : entrée glissée de 8 px avec fondu |
| Plus d'options (parrainage) | app/register/page.tsx:592-618 | chevron pivote, contenu sec | 5 | glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Conditions de l'inscription | app/register/page.tsx:625, :634, :641 | cases natives | 3 | Checkbox | **Listé** : cases natives : voir paiement |
| Créer mon compte | app/register/page.tsx:645, :421-437 | isLoading ; blocs remplacés secs | 2 | coche + glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Force du mot de passe | components/auth/PasswordStrengthChecklist.tsx:36, :53 | liste apparaît sèche, X→Check sec | 3, 5 | ev-bascule + glissé | **Traité** : fondu croisé des icônes (IconSwap) |
| Mots de passe identiques | app/reset-password/page.tsx:475-484 | ligne sèche, Check↔X sec | 3 | ev-bascule | **Traité** : fondu croisé des icônes (IconSwap) |
| Nouveau mot de passe | app/reset-password/page.tsx:487, :298, :348 | isLoading, toast + navigation | conforme | coche brève | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Mot de passe oublié : étapes | app/forgot-password/page.tsx:437, :491, :534, :589 | numéro→Check sec, étapes sèches | 2, 3 | glissé | **Traité** : entrée glissée de 8 px avec fondu, numéro en fondu croisé |
| Activer / vérifier email | app/activation/page.tsx:108-154 ; app/verify-email/page.tsx:105-134 | isLoading ; bouton remplacé sec par un bandeau | 2 | coche + glissé | **Traité** : entrée glissée de 8 px avec fondu (StatusBanner) |
| Donner mon avis : étoiles | app/avis/[ticketId]/page.tsx:126-139 ; app/avis-lieu/[kind]/[id]/page.tsx:129-142 | ev-press 48 px ; remplissage sec | 2 | remplissage en fondu + vibration | **Traité** : état appuyé commun à tous les boutons |
| Publier mon avis | app/avis/[ticketId]/page.tsx:151, :79 ; avis-lieu :154, :82 | isLoading ; page de merci sèche, icône statique | 1, 5 | SuccessCheck + glissé | **Traité** : vibration à la publication ; confettis existants gardés |
| Signaler un contenu | app/signaler/page.tsx:82, :107 | motifs sans appui ; isLoading ; formulaire remplacé sec | 10, 2 | ev-press + glissé | **Traité** : état appuyé commun à tous les boutons |
| Invitations : accepter | app/invitations/page.tsx:167, :78-94, :104 | isLoading, toast + bandeau, carte disparaît sèche | 2 | repli | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Invitations : refuser | app/invitations/page.tsx:177, :193 | ConfirmDialog, toast seul, carte sèche | 1, 2 | repli | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Reçu PDF / Imprimer | app/recu/[id]/page.tsx:47, :51 | téléchargement direct, sans appui | 10 | buttonClasses | **Traité** : état appuyé commun à tous les boutons |
| Agrandir une photo (prestataire) | components/partner-page/PhotoWall.tsx:39, :60-101 | `<dialog>` sans animation, ni balayage au doigt ; changement sec ; ouverture et fermeture sèches | 2, 4, 5 | remplacer par ui/Gallery | **Traité** : fenêtre native qui arrive et repart |
| Lire une vidéo | components/partner-page/VideoTile.tsx:40 | ev-press, cadre remplacé sec (chargement non montré) | 10 | spinner jusqu'au chargement du cadre | **Listé** : le cadre vidéo a son propre chargement |
| Mois / trimestre (offres) | app/offres/OffersView.tsx:19 | prix changés secs | 2 | fondu du montant | Conforme, rien à changer (chiffres au même endroit) |
| Chercher dans un texte légal | components/legal/LegalTools.tsx:53-61 | X sec, 36 px ; sections masquées sèches | 8, 3 | 44 px et plus | **Listé** : texte légal : écran de lecture, rarement touché |
| Sommaire légal | components/legal/LegalDocumentView.tsx:79 | `<details>` sec | 5 | glissé | **Listé** : texte légal : idem |
| Pages d'erreur | app/error.tsx:30 ; global-error.tsx:91 ; not-found.tsx ; ui/SpecialPage.tsx:129 | Réessayer sans isLoading ; global-error sans état appuyé | 10 | isLoading bref ; `:active` dans STYLE | **Traité** : état appuyé commun à tous les boutons |

## Listes de repérage

**(a) Copier**
- Coche changée d'un coup : app/wallet/page.tsx:1033 ; components/referral/ReferralInvite.tsx:151 ; components/partner/pilotage/CashTab.tsx:338 (pro).
- Icône fixe + toast seul : app/paiement/[id]/page.tsx:1022 ; ShareButton.tsx:32 ; TicketCard.tsx:512 ; TransferModal.tsx:141 ; app/partner/page-publique/page.tsx:249 (pro).
- Conseil : une brique `CopyButton` unique pour ces huit endroits.

**(b) Succès visible seulement dans un toast** (numéro = ligne du toast)
ShareButton:33 ; TicketCard:513, :555, :574, :607 ; TransferModal:142 ; AddToCalendar:53 ; IncomingTransfers:85, :118, :316 ; MyTables:233 ; halls/client/ReservationDetailView:123, :144, :177 ; tables/client/ReservationDetail:91 ; useTableCancel:89 ; PendingPaymentBanner:167 ; paiement:704, :1027 ; ProfileForm:143, :222 ; AvatarEditor:48, :64 ; PushDeviceCard:152 ; OptionalConsentCard:47 ; notifications:278 ; invitations:84 (refus) ; wallet:520.
Deux cas sans aucun message d'échec : NotificationBell:211-229 et :231-248.

**(c) Menus et popovers à la main**
- Sans voile ni entrée glissée : NotificationBell.tsx:313 ; ActivitySwitcher.tsx:71.
- Entrée glissée, sans voile : AccountMenu.tsx:95 ; PushMenu.tsx:129 ; ExploreMap.tsx:639 ; TablesOffer.tsx:590.
- Infobulle du plan, sèche (souris) : PlanView.tsx:214.

**(d) Icônes échangées d'un coup**
- Eye/EyeOff : LoginForm:666 ; register:566 ; reset-password:443, :472 ; activation:141 ; PasswordConfirmDialog:155 ; PasswordChangeDialog:175 (pro : controller/profile:348, controller/setup:233).
- Check/X ou numéro→Check : PasswordStrengthChecklist:53 ; reset-password:480 ; forgot-password:437 ; ui/Stepper:51 ; OrderTimeline:60 ; paiement:572 ; ReservationDetail:118.
- Autres : ExploreView:524 (List/Map) ; CartPanel:176 (Minus/Trash2) ; HomeBanner:164 (Pause/Play) ; HallCalendar:54 (DayMark) ; HandoverCode:172 (Loader2/RefreshCw).
- Chevrons : tous pivotent, sauf ActivitySwitcher:69 (fixe) et TicketThumb:52 (disparaît). Menu/X : conforme.

**(e) Défilements internes**
- Horizontal SANS overscroll : ExploreView:347, :360 ; ui/Tabs:103 ; ui/Gallery:128, :214 ; ui/DateField:90 ; MapPlaceCard:140 ; HallCalendar:237 ; HallGallery:110 ; BookingPanel:318 ; OffersView:21 ; p/[nom]/page:119 ; ui/DataList:58. (CategoryChipsBar:56 aussi, mais ce composant n'est importé nulle part.)
- Horizontal AVEC : _accueil/sections:15, :96 ; accueil.css:482 ; DailyDishRow:20 ; HomeDiscovery:50 ; CategoryTabs:58 ; TicketWallet:181.
- Vertical SANS : ExploreCalendar:71 ; ExploreMap:517, :644 ; halls/(catalogue)/[id]/page:212 ; tables/(catalogue)/[id]/page:276 ; LegalDocumentView:67 ; ProSidebar:73 ; ui/BottomSheet:83 (utilisé par la vitrine seulement).
- Vertical AVEC : Modal:262 ; NotificationPanel:180 ; PushMenu:154 ; PlanDialog:24, :30 ; PlanView:200 ; TablesOffer:590 ; MenuView:354.
- À noter : `overscroll-contain` bloque la propagation, il ne crée pas de rebond. Sur Android, un rebond visible demande un geste en JS.

**(f) Quantités +/-** : toutes en IconButton 44 px, sans état appuyé. EventTicketing:668, :674 ; ProductSheet:59, :63 ; CartPanel:175, :179 ; GuestStepper:28, :52 ; PlanView:178, :184 (zoom).

**(g) Fixe ou portail hors Modal**
- À remplacer ou aligner : ExploreCalendar:62 ; HallLightbox:112 ; PhotoWall:60 ; QrFullscreen:83.
- Voulus : NotificationPanel:122 ; PushMenu:129 ; TablesOffer:590 ; EventTicketing:817 ; MenuView:365, :388 ; InstallOffer:70 ; PullToRefresh:103 ; JoyBurst:168 ; BottomNav:32 ; NavigationProgress:52 ; Toast:121 ; ExploreView:518.

**(h) Squelettes à revoir**
- Texte seul : ExploreView:58-72, :493 ; ExploreCalendar:210, :298 ; ExploreMap:616 ; NotificationBell:325 ; HallBookingPanel:316 ; BookingPanel:429 ; CartPanel:64 ; HandoverCode:142 ; reset-password:364-376.
- Forme fausse : TicketsView:63, :69 et MyTables:250-257 (un bloc pour des cartes) ; wallet/page:1024 (h-12 pour tout le bloc d'invitation) ; profile/page:134-142 (3 blocs, différent de profile/loading) ; ActivitySummary:59 ; OrderTracking:182-190 (différent de orders/[id]/loading) ; orders/loading:19-25 (lignes dans un seul cadre, alors que la page montre des cartes séparées, + 4 filtres de 36 px au lieu de 44) ; app/orders/page:230-236 (3 blocs, différent de orders/loading) ; avis:68-75 et avis-lieu:70-77 ; recu:35 ; invitations:120-124 ; HomeNearby:15 ; favoris/loading (manquent retour et description) ; restaurants/[id]/menu/loading:18 (plats en 4/5, cartes réelles en photo 4/3 + texte).
- Fondu seul : explore, orders, tickets, wallet et profile/loading.tsx.
- Bonne forme : events/[id], halls (4), tables (4), explore, tickets, profile/payments.

**(i) Action loin du pouce, ou trop de choix**
- Sans barre fixe : HallBookingPanel:405 ; BookingPanel:451 ; ReservationDetailView:310 ; paiement dans tables/client/ReservationDetail ; CartPanel:351/:355 (dans la feuille) ; ProfileForm:312 ; register:645 ; notifications/page:324 (en haut) ; wallet (parrainage sous le retrait).
- Trop d'options : TicketCard:890-950 ; HallSearch et VenueSearch (tous les champs au même niveau) ; TicketsView:772 ; notifications/page:340 ; ReferralInvite:178-186 ; MyTables:376-385 ; EventTicketing:747 (doublon de la barre).
- Bons modèles : EventTicketing:813, MenuView:365, PaymentModal:880, feuille Filtres d'Explorer.

## Ordre conseillé
1. §0 (IconButton, Button `isDone`, sortie du Modal, .ev-press, StatusBanner, FilterChip) : couvre une grande part des écarts 2, 3, 5 et 10.
2. Trois briques nouvelles : `CopyButton`, `PasswordToggle`, repli de ligne ou de carte (favoris, billets reçus, panier, récentes, invitations).
3. Overscroll de la liste (e).
4. Les quatre `<dialog>` de (g).
5. Barres fixes salle et table, puis squelettes.

Non lus ou à vérifier : contenu de app/profile/soirees et app/profile/payments (seules les actions ont été cherchées, aucune trouvée par grep) ; le rendu réel (durées, sauts, rebond) est déduit du code et demande un contrôle sur téléphone.
