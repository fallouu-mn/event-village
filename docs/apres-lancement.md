# Après le lancement

Ce qui ne rentre pas dans une finition, noté au fil des lots pour être repris après la mise en ligne. Chaque ligne dit
d'où elle vient et pourquoi elle attend.

## Équipe de contrôle (finition 1)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| « Zones et portes » quitte l'onglet Équipe pour l'étape « Entrées » de l'événement ; l'onglet n'en garderait qu'un résumé et un lien. | Touche la création d'événement, hors périmètre de la finition 1. En attendant, l'éditeur reste sous la liste de l'équipe. | Revue d'ergonomie, section 3.2 et section 4 (U1) |
| Bandeau « Aucun code PIN régisseur » dans l'équipe, avec le bouton « Générer le code PIN » (onglet Caisse). | Demande de lire l'état du PIN dans la lecture de l'équipe ; le PIN reste visible dans l'onglet Caisse. | Revue d'ergonomie, section 3.2, bandeaux |
| Bandeau « {n} caisse(s) ouverte(s) » à la fin de la soirée. | Même raison ; la caisse ouverte est déjà indiquée sur la ligne de chaque contrôleur, avec un lien vers l'onglet Caisse. | Revue d'ergonomie, section 3.2 |
| Mise à jour en direct de l'équipe : publier `event_controllers`, `controller_invitations` et les avis de la partenaire dans le temps réel. | Changement de la publication temps réel (charge, politiques). La page relit l'équipe toutes les 60 s et après chaque action ; l'indicateur dit « Mis à jour à {heure} », jamais « En direct ». | Revue d'ergonomie, E-76 (P3) |
| Choix de l'organisateur dans la page Équipe pour un admin (liste « Organisateur »). | Administration, hors périmètre. Un admin arrive aujourd'hui par `?partnerId=` ; sans lui, la page dit « Choisissez l’organisateur dont vous gérez l’équipe. ». | Revue d'ergonomie, E-17 |
| Retirer les anciennes routes `PATCH /api/partner/team/gate`, `…/entry-point`, `…/assignments/[id]` et `GET /api/partner/team/all`, `GET /api/partner/team/[eventId]`. | L'écran ne les appelle plus (remplacées par `GET /api/partner/team` et `PATCH /api/partner/team/settings`), mais des tests et d'éventuels outils les utilisent encore. Elles exigent déjà le motif d'un admin et gardent leurs contrôles. | Finition 1 |
| Renommer un contrôleur depuis l'équipe (compte encore à activer seulement). | Aucune route aujourd'hui ; un compte établi garde son nom. | Revue d'ergonomie, section 3.1 |
| Lien des avis à la partenaire vers la ligne précise de l'équipe (ancre). | Confort ; le lien ouvre la page Équipe. | Finition 1, E-20 |

## Fin retenue, carte, affiche (finition 2a)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Étape « Contrôle à l'entrée (facultatif) » du formulaire de l'événement ; l'onglet « Entrées » du pilotage garde son nom. | Décision : lot 2c. | Consigne de la finition 2a |
| Recadrage de l'affiche choisi par l'organisatrice (déplacer le cadre 16:10 sur l'image). | L'aperçu montre le recadrage au centre, celui des cartes du site ; un outil de recadrage est une fonction nouvelle. | Finition 2a, 1b |
| Purge des images orphelines des autres dossiers (salles, produits, divers). | La finition traite les affiches des événements (dossier events) ; les autres dossiers n'ont pas de référence unique à vérifier. | Finition 2a, 1b |
| Fournisseur de tuiles de carte avec contrat (ou tuiles servies par l'application) au lieu des serveurs d'OpenStreetMap. | Les cartes (formulaire, page publique, fiche admin, onglet Infos) lisent les tuiles d'openstreetmap.org, dont la politique d'usage limite le volume ; adresse réglable par NEXT_PUBLIC_MAP_TILE_URL, à choisir avec le trafic réel. | Finition 2a, 3 |
| Service de recherche de lieu à soi (Nominatim hébergé) ou fournisseur payant si le volume dépasse l'usage permis de l'instance publique. | Une requête par seconde au plus aujourd'hui, réponses gardées 30 jours ; adresse réglable par NOMINATIM_URL. | Finition 2a, 3 |
| Adresse proposée à partir du repère (recherche inverse) pour remplir « Adresse précise ». | Fonction nouvelle, appels supplémentaires au service. | Finition 2a, 3 |
| Position demandée aussi à la publication des événements validés avant la finition 2a (s'il en reste sans repère). | La règle porte sur la soumission ; un événement déjà validé sans repère reste modifiable et publiable. Contrôle de la base au § « À faire de ton côté » du rapport. | Finition 2a, 3 |
| Exemples des champs « Téléphone de contact » et « Stationnement » de l'étape Accès (« 77 123 45 67 », « Parking gratuit sur place ») : écrits comme des valeurs, ils peuvent passer pour déjà remplis. | Même ambiguïté que les coordonnées, corrigée pour celles-ci seulement (« Par exemple : … ») ; ces deux champs viennent du lot 9 ter et sortent du périmètre de la finition. | Relecture des captures de la finition 2a |
| Mention « Leaflet » au pied des cartes (« Leaflet \| © contributeurs OpenStreetMap »). | Choix du lot 8, sur toutes les cartes ; nom de la bibliothèque, donc mot technique. À retirer sur décision (seule la mention OpenStreetMap est exigée). | Relecture des captures de la finition 2a |

## Correctifs de la contre-vérification de la finition 2a

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Écritures des salles, produits, commandes et tables d'une fiche SUSPENDU. | Services fermés par interrupteur (404) : gardées aujourd'hui, à trancher à leur ouverture (une fiche suspendue peut-elle encore vendre ou traiter une commande ?). | Inventaire des écritures, correctif T1 |
| Cadence d'une heure aussi pour les SMS « change de date ». | Non demandée : un aller-retour de date après chaque SMS refait une rafale « change de date ». | Correctif T4 |
| Second changement de lieu dans l'heure qui précède le début. | La cadence l'emporte : l'avis attend la fin de l'heure. À décider : laisser partir tout de suite quand le début est proche. | Correctif T4 |
| Avis de lieu des contrôleurs dans l'application. | Toujours immédiat, comme avant (leurs SMS et emails suivent la fenêtre et l'annulation) : à regrouper comme pour les détenteurs. | Correctif T4 |
| Nom, ville et adresse : pas de « dernière valeur annoncée ». | Seul le repère en a une (consigne). Un aller-retour du nom pendant la retenue envoie un avis du nom actuel, déjà connu des détenteurs. | Correctif T4 |
| Galerie des événements (`gallery_urls`) non réencodée. | Le script réencode les affiches. La galerie n'est ni modifiable ni affichée, mais l'API publique la sert : à vider ou réencoder. | Correctif T5 |
| `event_poster_path_ok` accepte tout hôte devant le chemin du stockage. | La route impose l'adresse du stockage du projet ; la base ne connaît pas cette adresse. | Remarque de la contre-vérification |
| `controller_invitation_create` ne vérifie pas que l'auteur possède la fiche. | Exécutable par le seul compte de service ; la route le vérifie. La fiche suspendue y est désormais refusée en tête (T1). | Remarque de la contre-vérification |
| Purge des affiches bornée à 1 000 dossiers et 1 000 fichiers par dossier. | Au-delà, des orphelines restent : un coût de stockage, pas un risque d'effacement. | Remarque de la contre-vérification |

## Création d'un événement (finition 2b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Couleur « Or » au contrôle : proche de l'orange « mauvaise zone » (écart CIEDE2000 de 24,0) et presque identique à l'ambre « hors fenêtre » (5,1). Elle n'est jamais proposée d'office, mais reste au choix ; la retirer de la palette, ou changer la teinte d'un verdict, demande de reprendre le scanner et ses captures. | Apparence du scanner (Design). | Finition 2b, A |
| Une date remise à sa valeur d'avant, avant le départ de l'avis, n'annule pas l'avis : le SMS part et annonce la date d'origine. Pour le repère, c'est déjà réglé : un repère revenu à moins de 200 m annule l'avis (finition 2a). | Rare, sans danger (le SMS dit la bonne date) ; demande une règle « avis sans objet » pour chaque champ de date. | Finition 2b, D |
| Brouillon gardé dans le navigateur : effacé à la déconnexion et à toute fin de session signalée au navigateur, tous comptes confondus. Une session close sans que le navigateur en soit averti (cookies effacés par le serveur) laisse le brouillon sur l'appareil jusqu'à la prochaine déconnexion. Il n'est jamais proposé à un autre compte (clé et contenu propres au compte), mais reste lisible dans le stockage du navigateur. | Une durée de vie (par exemple 30 jours) bornerait ce cas. | Finition 2b, C |
| Message de validation : la consigne dit « choisir le code PIN de caisse » ; l'application le génère (onglet Caisse), d'où « générez le code PIN de caisse ». Laisser l'organisatrice le choisir demande une règle de robustesse et un nouvel écran. | Hors consigne de la 2b (caisse). | Finition 2b, D |
| Fenêtre « Prévenir » : le nombre est celui du moment de l'aperçu. Un billet vendu entre l'aperçu et l'enregistrement ajoute un détenteur ; le bilan après l'enregistrement donne le nombre et l'heure réels. | Écart d'un ou deux billets, sans conséquence ; le bilan le corrige. | Finition 2b, D |
| Écran « Vérifier avant d'envoyer » sur téléphone : la barre du bas tient sur trois lignes (« Précédent », « Enregistrer le brouillon », « Envoyer pour validation »), environ 170 px sur 844. Même hauteur en modification, à chaque étape (« Précédent », « Suivant », « Enregistrer les modifications »). Les messages de l'application (à 96 px du bas) recouvrent alors le haut de la barre le temps de leur affichage. La ramener à deux lignes demande de revoir sa disposition ou ses libellés, que citent les parcours e2e. | Apparence (Design) ; en création, les étapes 1 à 5 tiennent sur une ligne. | Finition 2b, C (captures du run 263) |
| `docs/parcours-evenement-complet.md` : 48 citations « fichier:ligne » visaient déjà, sur main, une ligne vide ou sans rapport, ou un texte présent plusieurs fois. Aucun test ne contrôle ce document. La finition 2b n'a recalé que les correspondances exactes (82). | À reprendre avec le document. | Finition 2b (run 263) |
| Tests : le compte d'essai des suites de sécurité (`attackerPhone`, `tests/security/helpers.ts`) tire son numéro au hasard, sans réservation. Il peut tomber sur un numéro déjà pris par une autre suite du même run : au run 285, `r11-storage-documents` a reçu 409 `PHONE_ALREADY_REGISTERED` à l'inscription. | Rare, sans lien avec le produit. **Corrigé dans la finition 3d** (après `r27-avatars` au run 346) : un autre numéro est tiré sur 409, trois essais au plus. | Runs 285 (hors 2b) et 346 (3d) |
| Dernière heure avant le début : au troisième changement, aucun SMS ne part (deux au plus dans cette heure). La notification dans l'application part, mais l'écran n'affiche pas de fenêtre (zéro SMS) et ne dit pas pourquoi. | Ajouter une phrase « deux SMS sont déjà partis dans la dernière heure » au bilan. | Finition 2b, D |

## Argent de l'administration (finition 3a)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Page « À faire aujourd'hui » complète (événements à valider avec leur ancienneté, événements suspendus à décider, envois en échec, plafond des SMS, paiements avec un écart), route `GET /api/admin/todo`. | Finition 3b. La 3a ne pose que le bloc « Argent qui attend » (versements à reprendre, remboursements à verser, créances). | Revue d'ergonomie, E-29 |
| Menu et barre du bas selon les droits, page « Mes droits », bandeaux « Lecture seule », refus qui nomme la permission. | Finition 3b. La page Finance dit seulement, sans `payments.read`, que ses chiffres ne sont pas affichés. | Revue d'ergonomie, E-34 |
| Réglages : entrée de menu, sommaire et recherche, confirmation « avant → après », bornes vérifiées avant l'envoi, auteur dans l'historique, valeurs risquées. | Finition 3b. La 3a ajoute seulement les deux réglages de la réserve de prudence, avec leur explication. | Revue d'ergonomie, E-35 |
| Création d'un ADMIN enchaînée sur ses droits, profils prêts, dépendances cochées d'office. | Finition 3b. | Revue d'ergonomie, E-36 |
| Confirmations qui disent qui est prévenu (réactivation, suspension, « Marquer versé »…) et libellés de `/admin/users`, `/admin/referral`, `/admin/audit`. | Finition 3c. | Revue d'ergonomie, E-32, E-37, E-39 |
| Recours d'un admin qui perd son téléphone (changement de numéro par le SUPERADMIN, codes de secours), écran de changement de rôle, espèces d'un événement annulé marquées par un admin, règle des 30 minutes sur les routes partenaire utilisées par un admin. | Finition 3d. | État des lieux du 16/11 |
| « Retirable » : déduire les paiements en échec sans identifiant SamirPay (le client a peut-être été débité) et les frais SamirPay des versements encore à faire. | Non demandés par la consigne ; la réserve de prudence (encaissements des 3 derniers jours par défaut) les couvre largement. À décider avec le client. | Finition 3a |
| Délai de règlement de SamirPay : le solde compte-t-il un encaissement dès sa confirmation ? Ajuster la réserve de prudence (ou la remplacer par une ligne « En cours de règlement ») quand SamirPay aura répondu. | Réponse de SamirPay attendue. | Revue d'ergonomie, point à arbitrer 8 |
| Comparaison « frais SamirPay réels / estimés au taux de retrait » retirée de la page Finance : les frais réels figurent dans le détail de « Gagné », l'alerte sur un taux de retrait trop bas reste dans les réglages. La route `GET /api/admin/finance/reconciliation` n'est plus lue par l'écran (encore lue par des tests) : la retirer ou la réduire. | Nettoyage ; aucune perte de chiffre (les frais réels sont comptés). | Finition 3a |
| `finance_platform_revenue` n'est plus lue par aucun écran ni aucune route (une seule mesure : `finance_admin_earned`) ; seul `tests/security/r3-fonctions-rpc.test.ts` la cite. La supprimer avec ce test. | Nettoyage. | Finition 3a |
| Mise à jour en direct des chiffres de la page Finance (aujourd'hui : au chargement et au changement de période ; solde relu au plus toutes les 5 minutes). | Pas demandé ; la page se recharge. | Finition 3a |
| **Traité par la finition 2b (ajout, point 1).** Cadence vers le service de cartes (recherche de lieu, finition 2a) : `place_search_slot` espace de 1,1 s les **réservations** de créneau, pas les appels. Un appel servi sans attente qui part en retard (charge du serveur) peut arriver moins d'une seconde avant le suivant : écart de 801 ms au run 252 (`tests/audit/cvf2a-3-recherche`, rouge ; vert aux runs 233 à 239). Garder le créneau jusqu'à l'appel réel, ou mesurer l'écart au moment de l'appel. | Code de la finition 2a (`lib/places/place-search.ts`), non touché par la 3a ; la règle « une requête par seconde » est celle du service de cartes, ce n'est pas une faille. | Run complet 252 de la finition 3a |
| **Traité par la finition 2b (ajout, point 2).** `tests/parcours/notif-envoyeur` (route du cron) : le test vide la file des avis tant qu'un passage réserve au moins 1 000 lignes ; si la file laissée par les suites précédentes est longue sans remplir ce seuil (lignes examinées mais pas réservées, budget de 45 s), le passage de la route peut ne pas atteindre le SMS du test, servi en dernier. Rouge au run 252 (« la ligne due est envoyée une fois par la route »), vert à tous les runs complets précédents. Vider la file jusqu'à ce qu'un passage n'examine plus rien, ou limiter le passage de la route aux lignes du test. | Test et envoyeur hors périmètre de la 3a (la 3a ne change que les liens de six avis de l'administration). | Run complet 252 de la finition 3a |

## Administration claire (finition 3b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Téléphone perdu d'un administrateur, changement de rôle depuis l'écran, espèces d'un événement annulé encaissées par l'admin, choix de l'organisatrice dans « Équipe », contrôle des 30 minutes sans activité hors de `/api/admin`. | Hors périmètre de la 3b (finition 3d). | Consigne de la finition 3b |
| Libellés des permissions : les noms courts restent ceux d'avant (« Consulter les comptes »…), une phrase simple est ajoutée sous chacun (« Mes droits », grille des droits). Les noms proposés par la revue (« Voir les comptes »…) changeraient tous les refus déjà testés. | Choix de la 3b : phrases ajoutées, noms gardés. À trancher. | Revue d'ergonomie, section 5.2 |
| `/admin/users`, `/admin/audit` et `/admin/referral` ne sont pas encore sur le système de design (listes paginées, cibles de 44 px, lisibles à 390 px) : la 3b n'a changé que leurs textes. | Refonte d'écran, hors des six points de la consigne. | Revue, E-37 et section 5.7 |
| Bandeau « Lecture seule » sur chaque écran ouvert sans le droit d'écrire, et case « Plus » au bout de la barre du bas. | Le menu et « Mes droits » suffisent à la consigne ; les écrans refusent déjà côté serveur. | Revue, section 5.5 |
| Champ « Chercher un réglage » dans les Réglages de la plateforme. | Le sommaire et les thèmes suffisent pour 37 réglages. | Revue, section 5.6 |
| « À faire aujourd'hui » se relit toutes les 60 secondes et au bouton « Actualiser » ; pas de signal en direct pour chaque ligne. | Les signaux existants ne couvrent pas toutes les lignes (versements, envois en échec). | Revue, section 5.1 |
| Écarts de caisse à valider : le bouton mène à la caisse de l'événement le plus ancien ; aucune liste de tous les écarts. | La route qui les listait (`/api/admin/shifts/audit`) n'avait aucun écran ; elle est retirée avec `shifts.read`. | Finition 3b, point 4 |
| Les trois clés de l'ancienne « Tarification » (`subscription_packs`, `aggregator_fees`, `communication_tariffs`) restent en base, relues par rien. | Les effacer n'apporte rien tant qu'aucun écran ne les montre. | Finition 3b, point 4 |
| Un administrateur qui avait déjà un droit d'écriture sans sa lecture le garde tel quel : la lecture est ajoutée au prochain enregistrement de ses droits. | Ne pas changer des droits sans décision du Superadmin. | Finition 3b, point 4 |
| Motif transmis à la personne lors d'une réactivation (compte, partenaire) : les confirmations disent aujourd'hui « sans votre motif », ce qui est vrai. | Changement des avis, pas des confirmations. | Revue, E-44 |
| Confirmations hors de la liste de la consigne (valider ou refuser un événement, annuler, renvoyer un versement, constater non versé, nommer un ambassadeur) : à passer par le même module (`lib/admin/confirmations.ts`). | Hors des cinq actions demandées. | Revue, section 5.3 |
| `tests/parcours/evenements-fin-valide`, cas 5 : le message de diffusion en temps réel de la sentinelle n'est pas arrivé en 20 s au run 279 (run rapide de 50 suites), abonnement actif et événement bien terminé. Même symptôme aux runs 43 à 130 sur `temps-reel-billets`, `temps-reel-prives`, `stock-public-9ter`. Verte au run complet 281, sur le même code. | Fragilité de la diffusion Supabase Realtime en CI, sans lien avec la 3b ; à reprendre si elle revient (délai, ou relecture de l'état en base en repli). | Finition 3b, run 279 |
| Badges en capitales (« PAYÉ », « EN LIGNE », « SUPPRIMÉ (RGPD) »…) de l'ancien `StatusBadge` de `components/ui/Badge.tsx`, encore utilisé par les pages partenaire des services en préparation (salles, tables, commandes, produits). | Hors de l'administration ; ces services ne sont pas ouverts. L'administration n'utilise plus que les libellés en français (`lib/finance/payment-labels.ts`, `components/ui/StatusBadge.tsx`). | Revue, section 5.2 |
| Accueil de l'administration : « versements à reprendre » et « créances » s'affichent deux fois, dans « À faire aujourd'hui » et juste dessous dans « Argent qui attend » (3a). | La consigne met ces deux lignes dans la liste, avec un lien vers « Argent qui attend » ; n'en garder qu'une est un choix d'écran à trancher. | Finition 3b, point 1 |

## Recours et suppléance (finition 3d)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| `GET /api/partner/events` (liste des événements de l'espace partenaire) répond 500 à un compte admin qui n'a pas de fiche partenaire. Les pages de la 3d n'en dépendent pas : le lien « Équipe de cet événement » ouvre la fiche d'un seul événement. | Hors des cinq points ; à corriger avec un refus clair (ou la liste de l'organisatrice choisie). | Finition 3d, point 4b |
| Proposition des codes de secours : faite après chaque code reçu par SMS tant que le Superadmin n'a aucun code valable (pas seulement à la toute première double vérification), avec « Plus tard ». Pas de capture : il faut passer un vrai code SMS. | Choix plus prudent que « la première fois seulement » ; à trancher si elle gêne. | Finition 3d, point 2b |
| Un ADMIN n'a pas de codes de secours : s'il perd son téléphone, seul le Superadmin change son numéro. Le dernier Superadmin qui perd à la fois son téléphone et ses codes n'a aucun recours dans l'application. | Consigne (codes du Superadmin seulement) ; recours hors application (support) à écrire. | Finition 3d, point 2 |
| Accueil : la ligne double « versements à reprendre » et « créances » de la 3b est réglée (une seule ligne « Argent qui attend : … » qui mène au bloc). | Fait en 3d (décision 12). | Finition 3d, point 5 |
| `/admin/users` n'est toujours pas sur le système de design ; la 3d n'y ajoute que des boutons (« Changer le rôle », « Changer le numéro ») et des fenêtres, elles sur le système de design. Conséquence : aucune capture de ces deux fenêtres, la liste remplie dessous ne passe pas les contrôles bloquants (badges de 10 px, noms de 12 px). | Refonte d'écran hors des cinq points (déjà notée pour la 3b). | Finition 3d, points 2 et 3 |
| CI trop lente (85 à 91 min) : découper en jobs parallèles (tests et e2e séparés) pour revenir sous 45 min. | La limite du job passe de 90 à 120 min en finition 3d (runs complets 300 et 306 coupés à 90 min), en attendant le découpage. | Finition 3d, run 306 |
| Perf RLS : évaluer is_partner_owner() une fois par requête dans les politiques qui l'appellent encore à chaque ligne. | **Fait pour l'administration au lot B1 (C1)** : is_admin() n'est plus dans aucune politique, et les six politiques encore ouvertes à l'administration appellent admin_session_can() sous la forme (select …), donc admin_session_code_valid() une seule fois par requête. Reste is_partner_owner(), qui dépend de la ligne lue (son paramètre est l'organisateur) : il faut une autre écriture, pas un simple (select …). | Finition 3d, contre-vérification (T2, T3) ; lot B1, contre-vérification (M6) |

## Vitrine (design 1d)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Rappel « la veille » des événements en favori (avis), et nombre de favoris montré à l'organisatrice. | La consigne interdit tout nouveau type d'avis dans ce lot ; la table `event_favorites` est prête (une ligne par compte et par événement). | Consigne du design 1d, point 8 |
| Favoris d'un compte anonymisé ou supprimé : la ligne disparaît avec le compte supprimé (`ON DELETE CASCADE`), mais reste attachée à un compte anonymisé (sans nom ni numéro). | À ajouter à la fonction d'anonymisation dans un lot qui la touche. | Design 1d, point 8 |
| « Ajouter à mon agenda » juste après le paiement, sur la page de suivi du paiement réussi : la route du statut du paiement ne sert ni le titre ni la fin de l'événement. Aujourd'hui, le bouton est sur le billet, que l'acheteur voit dès son arrivée dans « Mes billets » après l'achat. | Changer la réponse de la route de paiement sort du lot (finance). | Design 1d, point 7 |
| Recherche instantanée sans limiteur de débit : elle filtre le catalogue public déjà en mémoire (cache de 60 s), comme la page Explorer, qui n'en a pas non plus. | Aucune lecture en base par frappe ; à revoir si le catalogue dépasse quelques milliers d'événements. | Design 1d, point 9 |
| Image d'aperçu de partage : WhatsApp et les autres messageries gardent leur propre copie de l'aperçu une fois lu ; un aperçu déjà lu avant une suspension ou une annulation peut rester visible chez elles. Le serveur, lui, ne la sert plus (404 aussitôt). | Hors de notre contrôle (cache des messageries). | Design 1d, point 5 |
| Recherche instantanée sur téléphone : la fenêtre se charge au premier toucher ; sur certains iPhone, le clavier ne s'ouvre qu'au second toucher dans le champ. | Précharger la fenêtre coûterait du travail pendant la mesure Lighthouse (le travail reporté est compté). | Design 1d, point 9 |
| Rangée « Par catégorie » de l'accueil : ses pastilles ne sont pas collantes (seules celles d'Explorer le sont). | La consigne vise la liste qu'on fait défiler ; l'accueil garde ses sections. | Design 1d, point 10 |
| ~~Mes billets au seuil de la mesure mobile (90 au run 491, 87 à 89 sur d'autres runs du lot).~~ **CLOS le 21/11 (design 1e)** : Mes billets à venir seulement au premier affichage, portefeuille par 10, mesure par un client fixe (10 billets à venir, 30 passés) ; 91 et 92 aux runs complets 557 et 561 ; règle temporaire levée, seuil de 90 bloquant pour toutes les pages. | — | Design 1d, mesures ; clos au design 1e |

## Salles de fête (lot 10b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| « Mes réservations » (`/halls/reservations`) et le détail d’une réservation (`/halls/reservations/[id]`) restent ouverts quand le service des salles est fermé (`features.halls_enabled`), pour que le lien d’une notification de réservation ne mène plus à une page introuvable. | Décision du 20/11/2026 : à faire au lot 11b. Aujourd’hui, service fermé, ces pages répondent 404 (l’annulation, elle, reste possible). | Lot 10b, constat produit des correctifs de la contre-vérification |

## Tables : écrans, plan de salle, fermetures (lot 11b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Entrée « Établissements à valider » dans le menu de l'administration et entrée « Restaurants et tables » du menu client vers `/tables`. | Le menu fait partie de la coquille commune, travaillée par une autre session (Design 1e) : le lot ne la touche pas. En attendant : lien « Établissements à valider » dans la page « Salles à valider », liens directs des avis, et l'ancienne adresse du menu (`/restaurants/…/tables`) redirige vers `/tables`. | Consigne du lot 11b |
| Avis à l'administration quand un établissement validé change de nom, d'adresse, d'acompte ou de photos (comme les salles, lot 10b). | Demande de recopier `notif_admin_review_sms` (SMS groupé) et d'ajouter un type ; non demandé par la consigne. Un établissement validé et modifié reste validé. | Lot 11b |
| Corriger une absence marquée par erreur (« Client absent » annulé). | L'acompte est déjà gardé par l'établissement et la table a pu être reprise : règle d'argent à décider avec le client. | Lot 11a, point ouvert repris au lot 11b |
| Une seule table par créneau et par client dans TOUS les établissements (et non par établissement). | La règle par établissement a été validée par l'utilisateur le 18/11 (contre-vérification du lot 11a, T2) ; l'étendre change les suites d'audit du lot 11a. À trancher avec le client. | Lot 11b |
| Recherche : tri par distance (position du client) et carte des résultats. | Carte publique : Design B, hors périmètre. | Consigne du lot 11b |
| Recherche : calcul des créneaux de chaque établissement en une requête groupée (aujourd'hui : une vérification par établissement et par créneau, 24 établissements par page). | Suffisant au lancement ; à revoir avec le volume réel. | Lot 11b |
| Planning du jour en temps réel par le temps réel de la base (au lieu d'une relecture toutes les 20 secondes). | Changement de la publication temps réel (charge, politiques) ; aucune lecture REST pour l'établissement (consigne). | Lot 11b |
| Réglage par défaut du rappel : `platform_settings_defaults` garde 3 h comme valeur d'origine du réglage `tables.reminder_hours` (la migration a posé 2 h par une mise à jour, historisée). | La fonction des valeurs d'origine est recopiée par plusieurs lots en parallèle ; « Revenir aux valeurs d'origine » remettrait 3 h. À aligner dans un lot de réglages. | Lot 11b |
| Boutons « J'arrive » et « Annuler » directement dans la notification push du rappel (actions du service worker). | Le service worker est partagé par toute l'application et couvert par plusieurs suites (push, hors-ligne, déconnexion) ; le rappel ouvre aujourd'hui la réservation (`?rappel=1`) avec ces deux boutons mis en avant. | Lot 11b |
| e2e : les captures et le contrôle responsive « sombre » des pages connectées sortent en clair (cookie `ev-theme=light` enregistré avec la session par `e2e/auth.setup.ts`, prioritaire sur le thème posé par les fixtures). Poser aussi le cookie dans `prepareContext`, ou le retirer de l'état de connexion (le design 1e le fait déjà pour ses seules captures : `e2e/design1e-captures.responsive.spec.ts:52-55`). | Change les captures et les contrôles de tous les lots (contrastes sombres jamais contrôlés sur les pages connectées) : à faire par la session du design, avec ses corrections. **Fait en finition 5** (cookie posé par `prepareContext`, retiré de l'état de connexion, preuve bloquante lue sur la page). | Lot 11b (captures du run 547) |

## Identité et navigation (design 1e)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Avis qui mènent au billet, à la réservation ou à la commande PRÉCIS (aujourd'hui : au bon onglet, par exemple « Mes billets › À venir » ou « Reçus »). Il faut un lien par avis dans le catalogue (`lib/notifications/catalog.ts`, champ `link`) et une page qui sait ouvrir un billet ou une réservation donnés. | Le catalogue des avis est hors du périmètre de ce lot (lot 11b en parallèle) ; le panneau suit déjà le lien servi par le serveur, sans rien changer de son côté. **Fait en finition 5** (billet, billets d'un événement, retrait ; réservations et commandes déjà précises). | Demande du 21/11 (cloche), design 1e |
| Logo « Bras levés » encore en dégradé orange → rose (symbole, icônes de l'application, image de partage, en-tête des courriels), alors que le dégradé de l'interface est désormais tout orange. | Changer le logo touche les icônes installées et l'image de partage : décision du client à prendre (garder, ou régénérer avec docs/design/outils/logos.mjs). | Design 1e, point 1 |
| Affiches déposées entre le design 1d et ce lot : leur couleur reste la dominante (souvent un gris). Le script des affiches existantes ne reprend que les affiches SANS couleur. | Une option « tout recalculer » est à ajouter si le client le souhaite (une écriture par événement, rejouable). | Design 1e, point 4 |
| « Commandes » n'est plus dans la barre du bas du client (remplacée par « Notifications », cinq onglets au plus) ; elle reste dans le menu et dans les rubriques de l'ordinateur. | À revoir avec le lot des commandes (12a) s'il faut un accès en un toucher. | Design 1e, point 2 |
| Barre latérale repliée : le bouton « Se déconnecter » et le choix du thème n'y sont plus visibles (dépliée ou page Profil). | Choix d'ergonomie à confirmer par le client. | Design 1e, point 3 |

## Commandes : argent et sécurité (lot 12a)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Écrans des commandes : panier et devis, paiement, suivi en étapes animées (heure de chaque étape et heure estimée déjà servies par `GET /api/orders/[id]`), espace de la partenaire (liste, actions, livreurs, réglages de vente, catalogue avec options, plat du jour et case « réglementé »), espace du livreur (`/courier/orders`), validation des produits réglementés dans l'administration. | Lots 12b et suivants. Les avis mènent déjà à `/orders/<id>`, `/partner/orders/<id>`, `/courier/orders/<id>` et `/courier/invitations/<id>`, pages à créer en 12b (service fermé d'ici là). | Consigne du lot 12a |
| L'ancienne page `/partner/orders` et le crochet `usePartnerOrders` lisent l'ancien format et s'abonnaient en temps réel aux commandes : la partenaire ne lit plus les commandes par REST, donc plus en temps réel. Suivi en direct à prévoir par la route serveur (relecture périodique) ou par un canal dédié. | Écrans du lot 12b ; service fermé. | Lot 12a (lecture REST retirée à la partenaire) |
| Produits : création et modification par la partenaire avec l'établissement, les options et la case « réglementé » (la route existante ne connaît pas encore ces champs ; les tests écrivent avec le rôle de service). | Écrans du catalogue (12b). La base contrôle déjà : établissement de la même partenaire, prix entier, décision de l'administration non modifiable. | Lot 12a |
| Zones de livraison sur une carte (point dans la zone, distance) : aujourd'hui le client choisit sa zone dans la liste de l'établissement. | Carte hors périmètre du lot. | Consigne du lot 12a |
| Livraison ratée (client absent à l'adresse) : rien d'automatique ; la commande reste « en route » jusqu'à une remise, une annulation par la partenaire ou par Event Village. | Règle à faire trancher par le client (frais gardés ? nouvel essai ?) ; question posée le 21/11, rien d'automatique d'ici là. | Lot 12a |
| Code de remise visible par le client dans l'application, sur sa commande, compte connecté seulement (en plus du SMS immédiat). Gardé chiffré dans `private` ; jamais lisible par la partenaire ni le livreur, jamais en file, push ni email. | Écran de suivi du lot 12b. Décision du 21/11 (point 1 du rapport 12a). | Lot 12a |
| Produits « à vérifier » : détection par mots-clés à l'enregistrement (bière, vin, whisky, liqueur, cigarette, chicha…) → non vendable jusqu'à la décision de l'administration. | Lot 12b, avec les écrans du catalogue. Décision du 21/11 (point 6 du rapport 12a) ; aujourd'hui un produit est commandable tant qu'il n'est pas marqué réglementé. | Lot 12a |
| Délai de réponse de la partenaire (15 minutes, `orders.response_minutes`) | Gardé ; à confirmer par le client (décision du 21/11). | Lot 12a |
| Signalement d'un problème par le client après le début de la préparation (seule voie aujourd'hui : Event Village annule pour faute de la partenaire, avec la route d'administration). | Écran et circuit du support (12b ou plus tard). | Décision du client du 18/11 (annulation) |
| Invitation d'un livreur : le numéro saisi par la partenaire dit si un compte existe (« Aucun compte actif avec ce numéro »), sans prénom : nom masqué avant l'accord (contre-vérification T4) ; au plus 10 invitations par jour et par partenaire (réglage `orders.invites_per_day`, décision du 21/11). Limiter aussi les essais sur des numéros sans compte si l'abus apparaît. | Même comportement que l'invitation d'un contrôleur ; pas de SMS envoyé (cloche, push, email seulement). | Lot 12a |

## Commandes : écrans du client (lot 12b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Commande possible pendant une fermeture exceptionnelle de l'établissement : `order_quote_compute` ne vérifie que les horaires (`venue_open_covers`), pas `venue_closures`. La carte des plats du 12b retire déjà les fermetures des heures proposées et coupe « Tout de suite », mais une demande forgée passe. | `order_quote_compute` est recopiée par le lot 12c (interdite au 12b) : ajouter `NOT public.venue_closed_during(...)` au créneau, dans la recopie du 12c ou juste après les deux fusions. | Lot 12b (constat) |
| Suivi `/orders/<id>` : 404 quand les TROIS services (salles, tables, commandes) sont fermés, par la garde existante de `app/orders/layout.tsx` (exigée telle quelle par `tests/parcours/interrupteurs.test.ts` et suivie par `tests/audit/cvf2b-6-deconnexion.test.ts:200`). La route `GET /api/orders/[id]` et le code restent ouverts. | Sortir le suivi de cette garde demande de déplacer la page des commandes (groupe de routes) et de modifier ces deux tests ; sans effet au lancement (service des commandes ouvert). | Lot 12b |
| « Mes commandes » dans le menu du compte de l'ordinateur : l'entrée existante « Commandes » (`/orders`) est dans le menu principal (tiroir du téléphone, rubriques de l'ordinateur), pas dans la fenêtre du compte. | La coquille commune ne devait changer que par le lien « Restaurants et tables » (consigne du lot) ; ajout d'une ligne à `serviceItems` ou à `AccountMenu` à faire avec un lot qui touche la coquille (poids des six pages budgétées). | Lot 12b |
| Montant exact du solde avant d'ouvrir le paiement (« Reste à payer : X, plus les frais de service ») : le montant avec frais n'est connu qu'à la création du paiement (page de suivi du paiement). | Une lecture « devis du solde » en base (frais de la commande) permettrait l'affichage et la comparaison du montant du solde ; la création refuse déjà tout montant qui ne vient pas de la base. | Lot 12b |
| Produits « à vérifier » : la carte les montre « En cours de vérification » d'après `review_state` (colonne du lot 12c, lue sans dépendre de son existence) ; avant la fusion du 12c, aucun produit ne l'est. | Contrôler après la fusion des deux lots qu'un produit mis « à vérifier » par `order_product_save` s'affiche avec ce libellé (test du 12b à étendre alors). | Lot 12b |
| Colonnes internes des produits encore lisibles par la REST pour un produit public (`stock_quantity`, `regulated_admin`…) : la règle limite désormais les LIGNES (établissement listé), pas les colonnes ; la carte des plats, elle, ne sert aucun champ interne. | Des droits par colonne casseraient les lectures de la partenaire par sa session (12c) ; à faire avec le 12c (toutes ses lectures passent par le rôle de service). | Lot 12b |
| Spec e2e du lot 12c : il ouvre l'interrupteur des commandes puis le remet à sa valeur d'avant ; s'il tourne en même temps que le spec du 12b, il peut refermer le service sous ses pas (même cause que le run 722 pour les tables). | À la fusion : faire passer le spec du 12c par `e2e/support/orders-service.ts` (compteur partagé, ajouté par le 12b). | Lot 12b |
| QR de table (commande sur place en scannant la table), entrée « Commandes » dans la barre du bas, plats du jour sur l'accueil, recherche par produit, statistiques. | Hors périmètre (décisions du 26/11 ; lots 12d et 12e). | Consigne du lot 12b |
| Suivi en direct : relecture toutes les 10 s tant que la page est visible (aucun canal temps réel des commandes pour le client). | Suffisant pour le suivi ; un canal dédié (comme le signal des tables) demanderait une migration. | Lot 12b |

## Carte et calendrier d'Explorer (lot Carte B)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Salles et restaurants sur la carte, avec un bouton par type pour les afficher ou les masquer ; zone approximative de 300 m pour les particuliers. | Fait au lot Carte B3 (`GET /api/lieux/carte`, docs/carte-b3-rapport.md). La zone de 300 m des particuliers est abandonnée : décision du client du 25/11, l'application est entièrement publique (position exacte, adresse et itinéraire pour tous). | Consigne du lot Carte B |
| Événements publiés SANS position (créés avant la finition 2a, qui rend la position obligatoire à la soumission) : absents de la carte ET du calendrier (une seule lecture publique, « avec position »). Ils restent dans la Liste. | Rares (aucun depuis la finition 2a) ; les rattraper demande que la partenaire place le repère (étape Accès). | Lot Carte B |
| Recherche d'adresse publique sur la carte (« aller à » une rue). | Refusée par le client (21/11) : choix rapide de ville ou de quartier seulement. | Décision du client |
| Liste de l'ordinateur : au-delà de 300 événements dans la zone, message « rapprochez-vous » et « Rechercher dans cette zone ». Pagination ou liste virtuelle si le catalogue grossit beaucoup. | 300 suffit largement au catalogue actuel. | Lot Carte B |
| Libellé « Sponsorisé » sur la carte : la mise en avant `SPONSORISE` est rendue par la lecture mais n'a pas de repère propre (seul « À la une » est orange). | L'étiquette n'est pas ouverte à la saisie (`LABEL_NOT_OPEN`) ; décision commerciale à prendre. | Lot Carte B |
| Section « Partout au Sénégal » de l'accueil rendue par l'îlot client (comme « Près de chez vous ») : absente sans JavaScript. Le pied de page garde le lien « Explorer ». | Placer le titre dans le HTML du serveur ajouterait du code au premier chargement de l'accueil (poids inchangé exigé). | Lot Carte B |
| Fond de carte : déclarer le domaine de production chez Stadia (authentification par domaine) avant la préproduction ; suivre le volume (offre gratuite limitée). | Action du client dans le tableau de bord de Stadia (docs/carte-b-rapport.md, § Stadia). | Lot Carte B |

## Sombre, liens précis, mesure (finition 5)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Lien de l'objet exact dans les SMS des billets, transferts, remboursements et retraits (code court comme `/t/<code>` des tables, par exemple `/b/<code>`). | Le contrat des SMS (G3) tient un segment avec une URL de 27 caractères ; un chemin avec identifiant en ajoute 40 à 50. Il faut une colonne de code court par objet (migration) et une page de redirection qui vérifie le propriétaire. Les SMS gardent leur lien vers la liste ; cloche, push et email ouvrent déjà l'objet. | Finition 5, point 2 |
| Fiche d'un versement, d'un paiement en double et d'une créance dans l'administration (les avis ADMIN_REFUND_TO_RETRY, ADMIN_CASHOUT_UNCERTAIN, ADMIN_CASHOUT_TO_RESUME, ADMIN_DUPLICATE_PAYMENT, ADMIN_WITHDRAWAL_REJECTED, ADMIN_FINANCE_DEBT ouvrent la bonne file des finances, pas la ligne). | Fiche nouvelle de l'administration ; la file est la page de travail d'aujourd'hui. | Finition 5, point 2 |
| Lien des avis ADMIN_PERMISSIONS_ALERT et SUPERADMIN_PROMOTED vers le compte précis (liste paginée des comptes : une ancre ne suffit pas). | Demande une fiche ou un filtre par compte dans « Comptes ». | Finition 5, point 2 |
| Scanner ouvert sur l'événement du poste depuis l'avis (CONTROLLER_ASSIGNED, CONTROLLER_REMINDER…) : `/controller/scanner?evenement=<id>`. | Le scanner choisit lui-même le poste affecté ; un paramètre d'adresse demande de reprendre son choix d'événement (page mesurée). | Finition 5, point 2 |
| Pages de commande `/orders/<id>`, `/partner/orders/<id>` et de livraison `/courier/…` : les avis des commandes y mènent déjà (liens précis), mais les pages n'existent pas encore ; service fermé, l'adresse donne la page « introuvable » du site. À créer avec la page « Cet élément n'est plus disponible » (`components/ui/UnavailableItem.tsx`) pour une commande absente ou d'autrui. | Écrans des commandes : lot 12b. | Finition 5, point 2 |
| Pages d'arrivée des avis (`/tickets/<id>`, `/partner/finance/retraits/<envoi>`, `/wallet/retraits/<envoi>`) : la page « Cet élément n'est plus disponible » est rendue par la page elle-même, avec le statut 200 (la même réponse pour un objet d'autrui, deviné ou supprimé : aucun indice) ; les routes qu'elles lisent répondent un vrai 404. Un statut 404 demanderait un fichier `not-found` par route (sous `/tickets`, le squelette de chargement le ferait de toute façon répondre 200). | Confort pour les robots d'indexation (pages déjà marquées « noindex » pour le billet) ; aucun effet pour la personne. | Finition 5, point 2 |
| Code sans usage : `components/events/EventCancellationBanner.tsx` (palette rouge et ardoise en dur, texte qui promet un remboursement intégral quel que soit le mode) et la variante « verre » de `components/ui/Input.tsx` (blanc en dur). Aucun écran ne les affiche. | Supprimés au lot « Nettoyage et passation » (09/12/2026, `docs/nettoyage-passation-rapport.md`). | Finition 5, point 1 (couleurs en dur) |


## Salles et restaurants sur la carte (lot Carte B3)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Carte déjà ouverte : un lieu suspendu ou retiré disparaît à la lecture suivante (déplacement, « Rechercher dans cette zone », filtre, retour sur l'onglet), pas en direct comme un événement (signal temps réel `public_event_state`). La lecture publique, elle, ne le rend plus dès l'écriture (moins de 5 s, prouvé). | Il faudrait une table de signal publique des lieux et ses déclencheurs (migration) ; aucun intérêt avant que les services soient ouverts. | Lot Carte B3 |
| Filtres des couches (date, invités ; date, heure, personnes) non gardés dans l'adresse (seules les couches le sont). | Confort ; les couches suffisent pour partager une carte. | Lot Carte B3 |
| Disponibilité des lieux sur la carte : la recherche des lots 10b et 11b est lue page par page (48 lieux), jusqu'à 7 pages pour 300 lieux, à chaque changement de filtre. Une fonction dédiée en base (identifiants seuls) serait plus légère quand les services auront beaucoup de lieux. | Volume actuel très faible (services fermés). | Lot Carte B3 |
| Événements, salles et établissements déjà publiés SANS position (avant la décision du 25/11) : restent en ligne, absents de la carte ; la partenaire voit « Ajoutez la position… » sur son pilotage ou sa fiche. Aucun rappel automatique (message, avis). | Décision du client : ce qui est publié reste en ligne ; rappel par message à décider si leur nombre le justifie. | Lot Carte B3 (décision du 25/11) |
| Salle insérée directement en base sans position (hors de la route de la partenaire, qui la refuse) : acceptée, mais jamais validée d'office ; l'administration ne peut pas la valider. Un refus à l'insertion casserait des suites d'audit qui insèrent des salles sans position. | Aucun écran n'insère ainsi ; la création d'un établissement, elle, passe par une fonction et refuse en base. | Lot Carte B3 (décision du 25/11) |
| Partenaires inscrites avant l'obligation du nom commercial : l'ancienne inscription recopiait la raison sociale dans le nom commercial quand l'enseigne était vide ; elles sont donc montrées au public sous leur raison sociale. Comptage, en lecture seule : `SELECT status, count(*) FROM public.partners WHERE btrim(commercial_name) = btrim(company_name) GROUP BY status;` | Rien à faire : la production part d'une base neuve et le nom commercial est désormais obligatoire à l'inscription et dans le profil (décision du client du 25/11). | Lot Carte B3, contre-vérification (T2) |

## Tables d'un événement : écrans du client (lot 11c-b)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Acompte, « aucun paiement immédiat », panier mixte billets + table. | Hors périmètre de la consigne (déjà notés au lot 11c-a) ; l'écran ne propose qu'une table payée en entier, seule. | Consigne du lot 11c-b |
| Prénom de l'invité gardé côté serveur : aujourd'hui, le prénom saisi (ou lu dans le carnet du téléphone) à l'envoi d'une place n'est gardé que sur le téléphone du titulaire, pour l'avatar de la place en attente ; après l'acceptation, le prénom vient du compte de l'invité. | Le transfert ne porte que le numéro ; garder le prénom demande une colonne et une recopie de `ticket_transfer_initiate` (migration), hors du « aucune migration prévue ». | Lot 11c-b |
| SMS de l'avis « Table réservée » : lien court `/tickets` (onglet « À venir »), pas l'onglet « Tables ». La cloche, la notification du téléphone et l'email mènent à « Ma table » ; le SMS du rappel « Vos invités attendent leurs places », lui, ouvre `/tickets?tab=tables` (154 caractères GSM-7 au pire cas, un segment : contre-vérification du lot 11c-b, T4). | Avec l'onglet, le pire cas de la confirmation passerait à 157 caractères, au-delà de la marge de 155 ; à revoir avec un lien court dédié. | Lot 11c-b |
| Compte à rebours « Table gardée » à l'heure du téléphone (fin servie par le serveur, `expires_at`) : un téléphone mal réglé décale l'affichage, jamais la garde réelle. | Recaler sur l'heure du serveur (`read_at` de l'offre) ; écart sans effet sur l'argent (la base décide). | Lot 11c-b |
| Paiement sur ordinateur : le QR code de l'opérateur reste sur la page de suivi du paiement (« Suivre le paiement sur sa page »), pas dans le panneau de la fiche. | Confort ; le paiement sur téléphone (cas principal) ouvre directement l'application de l'opérateur. | Lot 11c-b |
| « Ma table » en direct : une place acceptée s'affiche au signal des avis du titulaire (transfert accepté) ou à la relecture de Mes billets ; aucun signal temps réel propre aux ventes de tables. | Une table de signal publique des ventes demanderait une migration ; le signal existant suffit. | Lot 11c-b |
| Légende du plan : la pastille « Prise » n'est pas hachurée (seules les tables le sont). | Ligne voisine d'un changement du lot 11c-c dans `FloorPlan` : laissée telle quelle pour que les deux lots se fusionnent sans conflit ; à reprendre après les deux fusions. | Lot 11c-b |
| Carnet du téléphone (Contact Picker) : seulement sur Chrome pour Android ; ailleurs, saisie du numéro. | Limite du navigateur. | Lot 11c-b |
| Deux spec e2e (11c-b et 11c-c) ouvrent puis referment le service des tables et peuvent tourner en même temps (2 processus) : le spec du 11c-b le rouvre avant chaque écran. | Un verrou commun (ou un service ouvert pour tout le job responsive) rendrait les deux indépendants ; à faire après les deux fusions. | Lot 11c-b |

## Tables d'un événement : argent et sécurité (lot 11c-a)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Acompte et « aucun paiement immédiat » pour un type de table (CDC §54). | Hors périmètre du lot (décision 3 du client) ; la colonne `ticket_categories.payment_mode` (FULL, DEPOSIT, NONE) et son contrôle sont posés, seules les fonctions refusent DEPOSIT et NONE. | Consigne du lot 11c-a |
| Panier mixte billets + table, commission sur les tables, paiement sur place d'une table. | Hors périmètre (consigne) ; une table se paie seule, en ligne, sans commission. | Consigne du lot 11c-a |
| Ventes de tables closes par un autre chemin de remboursement du paiement entier (aujourd'hui : aucun dans l'application, hors annulation et report). | `refund_request` direct n'est appelé par aucune route ; si l'administration rembourse un jour un paiement entier, clore la vente au même endroit. | Lot 11c-a (D6) |
| Réglages des tables d'un événement : `finance_setting_set` et `platform_settings_defaults` non recopiés (suite d'audit `cv12a-3`, S1). | Fonctions propres `event_tables_setting_set`, `_valid`, `_defaults` ; à regrouper dans un lot de réglages qui recopie ces fonctions une fois. | Lot 11c-a |
| Formulaire de l'événement : le texte d'aide de la capacité parle encore de « la somme des quantités des catégories actives ». Le plancher qu'il affiche (`event_edit_locks`) compte désormais aussi les places vendues des catégories arrêtées. | Texte d'écran, hors du lot (aucun écran) ; à reprendre avec l'éditeur des tables (11c-c). | Correctifs de la contre-vérification du lot 11c-a (T1) |
| Écrans : fiche (tables, plan au toucher), « Ma table », éditeur des types et du plan, tableau des ventes, liste de la porte, badge au scanner, administration. | Lots 11c-b (client) et 11c-c (organisatrice, porte, administration). | Consigne du lot 11c-a |

## Tables d'un événement : écrans de l'organisatrice, de la porte et de l'administration (lot 11c-c)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Détail de chaque changement après validation (« prix du Carré VIP : 150 000 → 180 000 F »). | L'historique de la fiche de l'administration liste les enregistrements signalés (date de chaque avis `ADMIN_EVENT_TABLES_CHANGED`, lus dans la boîte d'envoi) et la fiche montre l'état actuel ; le détail demande une table de journal et une recopie de l'alerte (`notif_event_tables_admin_alert`), hors du « aucune migration prévue ». Sans administrateur `events.read` au moment du changement, aucune ligne n'est écrite. | Lot 11c-c |
| Copie du plan atomique en base. | La copie passe par les fonctions habituelles (une par type, puis le plan) ; au moindre refus, les types créés par la copie sont retirés. Une fonction unique en base la rendrait tout ou rien d'un coup. | Lot 11c-c |
| Zones d'accès copiées avec le plan. | Les zones (portes, couleurs, catégories admises) sont propres à chaque événement : la copie reprend types, numéros, positions et formes seulement. | Lot 11c-c |
| Liste de la porte gardée hors ligne dans le téléphone. | La version imprimable couvre la porte sans réseau ; une copie locale demanderait les mêmes règles que les billets hors ligne (effacement à la déconnexion, durée). | Lot 11c-c |
| Glisser une zone « par-dessus » des tables pour leur donner cette zone d'un geste. | La zone d'une table se choisit dans « Liste et numéros » ; le rectangle sur le plan est un repère visuel. | Lot 11c-c |
| Temps réel des tables en paiement sur le pilotage (sans rechargement). | Le pilotage relit au signal des catégories de l'événement (vente, attente, libération) ; une table qui passe « en paiement » s'affiche à ce signal ou au prochain rechargement. | Lot 11c-c |
| Poids du scanner : +890 octets gzip par rapport à main (225 837 au lieu de 224 947, budget 234 911), dus au découpage des morceaux partagés par webpack (`40209.js` devient `42643.js` et `52946.js`) ; le code du badge lui-même ne le cause pas (le `page.js` du scanner diminue de 836 octets). | Il faut l'analyse module par module du lot poids (`EV_ANALYSE_POIDS=1`) pour trouver le module déplacé et le regrouper (règle `splitChunks`), avec un build par essai. | Lot 11c-c (runs 695 et 698) |

## Commandes : écrans de la partenaire et vérification des produits (lot 12c)

Faits au lot 12c (docs/lot12c-rapport.md) : catalogue avec établissement, suppléments, case « réglementé », plat du jour et
portions ; produits « à vérifier » par mots-clés et page « Produits à vérifier » de l'administration ; zones de livraison en
liste ; `/partner/orders` sans temps réel (relecture de la route serveur toutes les 5 s pendant que la page est visible) ;
fiche d'une commande, saisie du code ; livreurs. Restent :

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| ~~Liste des mots changée : les produits déjà enregistrés ne sont pas revus.~~ Fait aux correctifs de la contre-vérification du lot 12c : chaque changement de la liste (et la migration, une fois) revoit les produits déjà en vente, un seul avis groupé à l'administration ; marques dans la liste par défaut ; bouton « Mettre à vérifier ». Reste : un produit dont seule la photo montre une boisson alcoolisée n'est repéré que par l'administration (bouton) ou la case de la partenaire. | Reconnaissance d'image hors périmètre. | Lot 12c (correctifs) |
| ~~Le nom d'une catégorie n'est pas comparé à la liste des mots.~~ Fait aux correctifs de la contre-vérification du lot 12c : le nom de la catégorie compte, et la renommer avec un mot de la liste remet ses produits « à vérifier ». | — | Lot 12c (correctifs) |
| ~~Produit archivé : aucun écran pour le revoir ni le remettre en vente.~~ Fait aux correctifs de la contre-vérification du lot 12c : section « Produits archivés » de « Ma carte », « Remettre en vente » (revu par la liste des mots) ; un produit archivé ne se modifie plus. | — | Lot 12c (correctifs) |
| Purge des images des produits supprimés (jamais vendus) ou archivés dans le dossier `products/`. | Même sujet que la ligne 25 (images orphelines) ; une tâche de nettoyage commune à faire plus tard. | Lot 12c |
| Une commande déjà passée dont le produit devient « à vérifier » (renommé avec un mot de la liste, supplément ajouté) est refusée à l'acceptation ou à la remise et le client remboursé (même règle que le produit devenu réglementé, lot 12a T2), sans faute retenue contre la partenaire. | Bloquer le renommage d'un produit qui a des commandes ouvertes serait plus strict ; à trancher si l'abus apparaît. | Lot 12c |
| Fiche suspendue : l'écran d'un produit garde le formulaire, champs désactivés et sans bouton d'enregistrement (la base et la route refusent toute écriture). | Choix d'ergonomie à confirmer (fiche en lecture seule, sans formulaire). | Lot 12c |
| Zones de livraison dessinées sur une carte ; QR de table pour la commande sur place. | Hors périmètre du lot (décisions du client : liste de quartiers, liste des tables au lancement). | Consigne du lot 12c |
| Le choix « colonnes ou onglets » de l'écran des commandes se fait après le chargement (squelette d'abord) ; le glissement d'une carte d'une colonne à l'autre passe par la transition de vue du navigateur (fondu sinon). | Un seul rendu par carte (pas d'identifiants en double) ; à revoir si le client trouve le premier affichage lent. | Lot 12c |

## Commandes : livreur et administration (lot 12d)

Faits au lot 12d (docs/lot12d-rapport.md) : espace du livreur (`/courier/orders`), client absent (deux appels, 30 minutes,
décision de l'équipe), « Signaler un problème », administration des commandes (`/admin/orders`), commandes prévues pendant
une fermeture, pause des commandes, allergènes et piment ; la ligne « Livraison ratée » et la ligne « Signalement d'un
problème » du lot 12a sont traitées. Restent :

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Retrait par un proche (code envoyé à un autre numéro), commande groupée, suivi GPS du livreur. | Hors périmètre (consigne). | Consigne du lot 12d |
| Statistiques des commandes et plats du jour sur l'accueil. | Lot 12e. | Consigne du lot 12d |
| Rembourser une partie d'une commande déjà remise (« commande incomplète » signalée après la livraison) : `order_cancel` refuse une commande close ; l'équipe répond au signalement, sans remboursement (décision du client : rien d'automatique). | Un remboursement manuel d'une commande close (montant, motif, droit `refunds.manage`) demande une fonction en base à part et sa contre-vérification. | Lot 12d |
| Décision après une absence : part rendue en pourcentage (1 à 99 %), pas en montant libre. | Le pourcentage s'applique à chaque paiement (acompte, solde) avec le calcul existant du moteur ; un montant libre demande de le répartir entre paiements. | Lot 12d |
| Délai d'attente du client absent (30 minutes) fixé dans `order_delivery_step`, pas réglable depuis l'administration. | Un réglage demandait de recopier `finance_setting_set`, déjà recopiée par le lot 12a (une seule recopie par lot exigée) ; à ajouter avec le prochain lot qui touche les réglages. | Lot 12d |
| Le client voit le numéro personnel du livreur qui l'appelle. | Numéro masqué (appel relayé) : service téléphonique hors périmètre. | Lot 12d |
| Signalement sans photo ni échange de messages avec l'équipe (un motif, un texte court, une réponse). | Messagerie et pièces jointes : à faire si le volume le demande. | Lot 12d |
| Allergènes : liste fermée de 14, sans « traces de » ; filtre de la carte « Sans piment » seulement (pas de filtre par allergène). | Premier niveau demandé par la consigne ; un filtre par allergène est simple à ajouter sur les mêmes données. | Lot 12d |
| Fermeture exceptionnelle : décision commande par commande (pas de « tout annuler »). | Décision du client : rien d'automatique ; un « tout annuler et rembourser » confirmé avec le total est possible ensuite. | Lot 12d |
| Liste des commandes d'une fermeture : une panne autre qu'un « introuvable » masque la section (écrite dans la console du navigateur). | Section complémentaire de l'écran des fermetures (lot 11b) ; un bandeau d'erreur dédié est à prévoir. | Lot 12d |
| Écran de réussite du livreur après la remise : le reste encaissé n'y est pas rappelé (la route ne le rend pas au livreur). | Ajout simple à la réponse de la route (montant déjà noté en base). | Lot 12d |
| Pause programmée à l'avance (« fermé de 14 h à 15 h tous les jours ») et pause de tous les établissements d'un coup. | La pause en un geste couvre le coup de feu ; les horaires et les fermetures exceptionnelles couvrent le reste. | Lot 12d |

## Commandes : statistiques (lot 12e-1)

Faits au lot 12e-1 (docs/lot12e1-rapport.md) : statistiques des commandes de la partenaire (`/partner/orders/stats`) et de
l'administration (`/admin/orders/stats`), relevé tableur ; la ligne « Statistiques des commandes » du lot 12d est traitée
(les plats du jour sur l'accueil restent au lot 12e-2). Restent :

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| Résumé de la semaine envoyé à la partenaire (avis le lundi matin : ventes, plat star, conseil). | Nouvel avis : le catalogue des avis bouge (lot avis phase 2) ; proposé au rapport, texte prêt. | Lot 12e-1 |
| Objectifs de la partenaire (ventes du mois, panier moyen) et jauge sur l'écran. | Demande une table de réglages de la partenaire et son écran ; à confirmer avec le client. | Lot 12e-1 |
| Comparaison côte à côte des établissements d'une même partenaire. | La vue « un établissement » existe ; la comparaison demande un écran à part. | Lot 12e-1 |
| Statistiques gardées en cache (vue matérialisée) au-delà de quelques centaines de milliers de commandes. | Temps mesurés sur 120 000 commandes dans les seuils (rapport, § Performance) ; à revoir avec les volumes réels. | Lot 12e-1 |
| Seuils des établissements à surveiller (5 commandes ; 15 % de refus ou d'annulations ; 10 % de sans-réponse, d'absences ou de signalements) écrits dans la fonction, pas réglables. | Un réglage demande de recopier `finance_setting_set` (une seule recopie par lot) ; à ajouter avec le prochain lot qui touche les réglages. | Lot 12e-1 |
| Relevé tableur : une feuille par établissement (pour l'administration filtrée sur une partenaire), graphiques dans le fichier. | Le relevé donne déjà la feuille « Établissements » et les données par jour ; les graphiques se refont dans le tableur. | Lot 12e-1 |
| Statistiques de la billetterie et des tables dans le même écran. | Déjà au pilotage et dans « Statistiques de ventes » (hors périmètre de la consigne). | Consigne du lot 12e-1 |

## Parrainage des prestataires (lot 13c-1)

| Point | Pourquoi plus tard | Source |
|---|---|---|
| Grille modifiable, conditions par personne, statut Ambassadeur avec dates et historique. | Lot 13c-2 (hors périmètre du 13c-1). | Consigne du lot 13c-1 |
| Listes et statistiques du parrainage côté administration, annulation d'une commission pour fraude, désactivation d'une relation. | Lots 13d et 13g. | Consigne du lot 13c-1 |
| Une prestataire invitée qui achète des billets chez une autre organisatrice rapporte à son parrain le taux de SA relation (7 %, ou 10 % d'un Ambassadeur), côté acheteur, et non le taux client (5 %). | Le côté acheteur est inchangé (consigne) : il applique toujours les taux figés de la relation du payeur. À trancher par le client : taux prestataire seulement sur ses ventes, son abonnement et sa mise en avant, ou sur tout. | Lot 13c-1 |
| Anciens codes tirés du numéro (comptes d'avant le lot) : toujours reconnus, gardés en alias ; « ce code est-il valable » renseigne donc encore, pour ces seuls comptes, sur l'existence d'un compte à ce numéro (sans prénom). | Exigence du client : les anciens liens continuent de marcher. Le projet de production est neuf : il n'aura aucun ancien code. Retirer les alias quand plus aucun ancien lien ne circule. | Lot 13c-1 |
| `generate_referral_code` (code tiré du numéro) reste en base, appelée par personne. | La supprimer touche un test de sécurité qui la nomme (`tests/security/r3-fonctions-rpc.test.ts:246`) ; à retirer avec lui. | Lot 13c-1 |
| `partners.user_id` sans clé d'unicité : deux appels directs et simultanés de `partner_register_finalize` pour un même compte, avec deux jeux de pièces, créeraient deux fiches (une seule relation de parrainage, clé `uq_referred_user`). | Impossible par la route (chaque inscription crée son propre compte de connexion) ; à poser avec le lot 13e-1 (un compte, plusieurs services), qui touche la même fonction. | Lot 13c-1 |
| Mise en avant payée par une prestataire parrainée : la cible de paiement n'existe pas encore. | Lot 13b : la règle s'appliquera d'elle-même (côté acheteur, taux de sa relation, aucune commission côté vendeur pour un achat de la propriétaire de la fiche). | Lot 13c-1 |
| « Invitée par Awa D. » aussi sur l'inscription client (`/register`). | Le code y est déjà lu depuis le lien ; ajout simple avec le même composant. | Lot 13c-1 |
| Simulateur : nombre de billets au choix parmi 50, 100 et 500 ; prix parmi 2 000, 5 000, 10 000 et 20 000 F. | Les quatre prix sont calculés par la base en une lecture ; une saisie libre demanderait un appel par changement. | Lot 13c-1 |

## Écrans pro (lot « Pouce »)

| Sujet | Pourquoi plus tard | Origine |
|---|---|---|
| « Mes événements », au téléphone : mettre les cinq blocs de chiffres sous la liste des événements, comme le résumé du jour sous les commandes. Aujourd'hui, ils passent avant le premier événement. | Décision de Fallou du 17/12/2026 : les blocs restent en place pour l'instant. | `docs/pouce-pro-rapport.md`, § 9 |
