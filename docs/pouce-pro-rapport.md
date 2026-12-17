# Lot « Pouce » — partenaires, équipe et administration

Branche `design/pouce-pro`, partie de main `df6d8e0e177bd4c04f1abc19348450237d6da801` (après la fusion de « Mouvement et retours »), mise à jour avec main `8bd7caa449` (badge « En cours »). **Fusionnée dans main le 17/12/2026, feu vert de Fallou.** Le code fusionné est celui du run complet 1249.

En bref :

- Chaque écran professionnel montre une action principale, en bas au téléphone. Le reste est sous « Plus » (ou « Gérer » pour l'administration).
- Le scanner s'ouvre sur la caméra après un seul geste.
- La fiche d'un événement passe de 9 onglets à 5. Les anciennes adresses marchent toujours.
- Les mots techniques, les codes d'erreur et l'anglais ont disparu des écrans touchés.
- Argent et droits : aucune différence. Aucune migration, aucun test retiré, aucun seuil baissé, aucun budget JavaScript relevé.

## 1. Écran par écran

| Écran | Avant | Après |
|---|---|---|
| **Mes événements** | « Créer » en haut ; jusqu'à 7 boutons par carte | « Créer » flotte en bas à droite. Une carte = une action et « Plus » |
| **Fiche d'un événement** | 6 à 7 boutons en haut ; 9 onglets | Barre en bas avec l'action du moment et « Plus » ; 5 onglets |
| **Équipe** | « Inviter » en haut ; retraits visibles sur chaque ligne | « Inviter » flotte en bas ; les retraits sont sous « Plus » |
| **Commandes du restaurant** | 5 actions et le résumé du jour avant les commandes | Les commandes d'abord, la pause et le résumé dessous ; « Mode comptoir », le son, « Livreurs » et « Statistiques » sous « Plus » |
| **Zones de livraison** | 6 commandes par ligne | Une poignée pour glisser et « Modifier ». Le reste est dans la fenêtre « Modifier la zone » |
| **Mes salles, fiche d'une salle** | 4 à 6 boutons | L'action suivante et « Plus ». « Ajouter » flotte en bas |
| **Réservation d'une salle** | Boutons en fin de page | Barre en bas : l'action suivante ; recettes, calendrier et annulation sous « Plus » |
| **Établissements, planning des tables** | 4 à 6 boutons par carte | L'action suivante (« Arrivé », « Table libérée »…) et « Plus ». Une demande garde « Accepter » et « Refuser » visibles |
| **Réservation d'une table** | Deux blocs de boutons dans la page | Barre en bas, le reste sous « Plus » |
| **Scanner** | 5 blocs au même niveau, caméra carrée | Un geste, « Commencer le contrôle », puis la caméra prend l'écran. « Saisie manuelle » et « Plus » dessous |
| **Profil, page publique, salle, établissement** | « Enregistrer » en fin de page | Barre d'enregistrement fixe, comme le formulaire d'événement |
| **Comptes et permissions** | 4 à 6 boutons par compte ; toutes les permissions ouvertes | « Gérer » par compte ; permissions repliées par groupe, avec le nombre donné |
| **Abonnements** | 4 formulaires ouverts | Sections repliées qui disent leur réglage ; « Gérer » par fiche |
| **Mises en avant** | Tout ouvert | Sections repliées avec leur résumé ; « Gérer » par forfait |
| **À la une** | 4 boutons par ligne | Monter, descendre et « Gérer » ; l'historique est replié |

### L'action principale d'un événement

| État de l'événement | Sur la carte (liste) | Sur la fiche |
|---|---|---|
| Brouillon complet | L'envoyer en validation | Pareil |
| Refusé | Modifier (corriger avant de renvoyer) | Pareil |
| En attente de validation | Le retirer de la validation, si c'est permis | Pareil |
| Prêt à être publié | Publier | Pareil |
| Publié | Voir les ventes | Modifier (les ventes sont déjà à l'écran) |
| Le jour de l'événement | Voir les entrées | Scanner les billets |
| Suspendu | Voir les ventes | Modifier, si c'est permis |
| Terminé | Voir la clôture | Pareil |
| Annulé | Suivre les remboursements | « Plus » seulement, s'il reste une action |

Les changements d'état proposés viennent toujours du serveur. L'écran choisit seulement lequel se montre en premier (`lib/events/next-step.ts`).

### Les onglets : de 9 à 5

| Onglet | Rubriques | Raison |
|---|---|---|
| Aperçu | Chiffres, Infos | Où en est l'événement |
| Ventes | Billets, Tables (si l'événement vend des tables) | Ce qui est vendu |
| Invitations | — | Ce qui est offert ; liste à part, travaillée avant l'événement |
| Entrées | Passages, Équipe | Qui entre, et qui contrôle |
| Caisse | Caisses, Clôture | L'argent de l'événement, du comptage à la clôture |

Les anciennes adresses (`?tab=equipe`, `?tab=cloture`…) ouvrent toujours la bonne rubrique : les liens des messages déjà envoyés restent valables.

### Choix à connaître

- **Le premier geste du scanner reste.** Le téléphone exige un toucher pour autoriser la vibration et ouvrir la caméra : c'est « Commencer le contrôle ». L'événement du jour est déjà choisi. Après ce geste, la caméra est prête sans autre bouton.
- **« Accepter » et « Refuser » restent visibles tous les deux** sur une demande de réservation : cacher le refus retarderait la réponse au client.
- **Dans un événement, « Inviter un contrôleur » reste dans la liste** : la barre du bas porte déjà l'action de l'événement.
- **Une ligne qui n'a qu'une action garde un vrai bouton**, sans « Plus ».
- **À la une garde ses flèches visibles** : l'ordre est le travail principal de cet écran.

## 2. Captures

Chaque image montre avant et après, en clair et en sombre. « Avant » vient du run 1241 (main), « après » du run 1249. Les données sont fictives.

![Scanner, avant et après](captures-pouce-pro/scan-camera-telephone.jpg)

![Fiche d'un événement, avant et après](captures-pouce-pro/org-pilotage-apercu-telephone.jpg)

Les menus « Plus » et « Gérer » ouverts : [téléphone, clair](captures-pouce-pro/menus-telephone-clair.jpg), [téléphone, sombre](captures-pouce-pro/menus-telephone-sombre.jpg), [ordinateur](captures-pouce-pro/menus-ordinateur.jpg).

| Écran | Téléphone | Ordinateur |
|---|---|---|
| Mes événements | [voir](captures-pouce-pro/org-evenements-telephone.jpg) | [voir](captures-pouce-pro/org-evenements-ordinateur.jpg) |
| Fiche d'un événement, Aperçu | [voir](captures-pouce-pro/org-pilotage-apercu-telephone.jpg) | [voir](captures-pouce-pro/org-pilotage-apercu-ordinateur.jpg) |
| — Infos | [voir](captures-pouce-pro/org-pilotage-infos-telephone.jpg) | [voir](captures-pouce-pro/org-pilotage-infos-ordinateur.jpg) |
| — Équipe | [voir](captures-pouce-pro/org-pilotage-equipe-telephone.jpg) | [voir](captures-pouce-pro/org-pilotage-equipe-ordinateur.jpg) |
| — Clôture | [voir](captures-pouce-pro/org-pilotage-cloture-telephone.jpg) | [voir](captures-pouce-pro/org-pilotage-cloture-ordinateur.jpg) |
| Équipe de contrôle | [voir](captures-pouce-pro/org-equipe-telephone.jpg) | [voir](captures-pouce-pro/org-equipe-ordinateur.jpg) |
| Équipe d'un événement | [voir](captures-pouce-pro/org-equipe-evenement-telephone.jpg) | [voir](captures-pouce-pro/org-equipe-evenement-ordinateur.jpg) |
| Commandes | [voir](captures-pouce-pro/l12c-commandes-telephone.jpg) | [voir](captures-pouce-pro/l12c-commandes-ordinateur.jpg) |
| Zones de livraison | [voir](captures-pouce-pro/l12c-zones-telephone.jpg) | [voir](captures-pouce-pro/l12c-zones-ordinateur.jpg) |
| Mes salles | [voir](captures-pouce-pro/org-salles-telephone.jpg) | [voir](captures-pouce-pro/org-salles-ordinateur.jpg) |
| Fiche d'une salle | [voir](captures-pouce-pro/org-salle-fiche-telephone.jpg) | [voir](captures-pouce-pro/org-salle-fiche-ordinateur.jpg) |
| Réservation d'une salle | [voir](captures-pouce-pro/org-salle-reservation-telephone.jpg) | [voir](captures-pouce-pro/org-salle-reservation-ordinateur.jpg) |
| Ajouter une salle | [voir](captures-pouce-pro/org-salle-ajout-telephone.jpg) | [voir](captures-pouce-pro/org-salle-ajout-ordinateur.jpg) |
| Modifier une salle | [voir](captures-pouce-pro/org-salle-modification-telephone.jpg) | [voir](captures-pouce-pro/org-salle-modification-ordinateur.jpg) |
| Établissements | [voir](captures-pouce-pro/org-tables-telephone.jpg) | [voir](captures-pouce-pro/org-tables-ordinateur.jpg) |
| Planning des tables | [voir](captures-pouce-pro/org-tables-planning-telephone.jpg) | [voir](captures-pouce-pro/org-tables-planning-ordinateur.jpg) |
| Réservation d'une table | [voir](captures-pouce-pro/org-tables-reservation-telephone.jpg) | [voir](captures-pouce-pro/org-tables-reservation-ordinateur.jpg) |
| Modifier un établissement | [voir](captures-pouce-pro/org-tables-modification-telephone.jpg) | [voir](captures-pouce-pro/org-tables-modification-ordinateur.jpg) |
| Profil | [voir](captures-pouce-pro/org-profil-telephone.jpg) | [voir](captures-pouce-pro/org-profil-ordinateur.jpg) |
| Page publique | [voir](captures-pouce-pro/org-page-publique-telephone.jpg) | [voir](captures-pouce-pro/org-page-publique-ordinateur.jpg) |
| Scanner, départ | [voir](captures-pouce-pro/scan-depart-telephone.jpg) | [voir](captures-pouce-pro/scan-depart-ordinateur.jpg) |
| Scanner, caméra | [voir](captures-pouce-pro/scan-camera-telephone.jpg) | [voir](captures-pouce-pro/scan-camera-ordinateur.jpg) |
| Scanner de l'organisatrice | [voir](captures-pouce-pro/org-scan-telephone.jpg) | [voir](captures-pouce-pro/org-scan-ordinateur.jpg) |
| Comptes | [voir](captures-pouce-pro/adm-comptes-telephone.jpg) | [voir](captures-pouce-pro/adm-comptes-ordinateur.jpg) |
| Abonnements | [voir](captures-pouce-pro/adm-abonnements-telephone.jpg) | [voir](captures-pouce-pro/adm-abonnements-ordinateur.jpg) |
| Mises en avant | [voir](captures-pouce-pro/adm-mise-en-avant-telephone.jpg) | [voir](captures-pouce-pro/adm-mise-en-avant-ordinateur.jpg) |
| À la une | [voir](captures-pouce-pro/adm-a-la-une-telephone.jpg) | [voir](captures-pouce-pro/adm-a-la-une-ordinateur.jpg) |

## 3. Argent et droits : présentation seulement

```
git diff origin/main --stat -- components/payment lib/payments app/api supabase
(aucune ligne)
```

Aucune migration. Les actions de l'administration gardent les mêmes conditions de rôle, la même confirmation par mot de passe et le même code administrateur : les boutons sont devenus des lignes de « Gérer ».

## 4. Les textes changés

### Remplacés

| Écran | Avant | Après |
|---|---|---|
| Mes événements | Soumettez, publiez et pilotez vos événements. Les indicateurs portent sur tous vos événements. | Chaque événement, ses ventes et la prochaine chose à faire. |
| | Indicateurs sur tous vos événements | Chiffres de tous vos événements |
| | Espèces, Wave ou Orange Money reçus au guichet, hors solde | Espèces, Wave ou Orange Money reçus sur place, non versés dans votre solde |
| | Piloter | Piloter l'événement |
| | Prolonger | Prolonger la mise en avant |
| Publier (liste et fiche) | Après la publication, les changements de date, de lieu ou de titre seront notifiés aux acheteurs. | Ensuite, les acheteurs seront prévenus de tout changement de date, de lieu ou de titre. |
| Fiche d'un événement | Événement introuvable ou non autorisé. | Cet événement n'existe plus, ou il n'est pas à vous. |
| | Rubriques du pilotage | Rubriques de l'événement |
| Fiche, Caisse | Sessions de caisse ; Sessions de caisse de l'événement | Caisses de l'événement |
| | Le code n'a pas été renvoyé par le serveur. Réessayez. | Le code n'a pas pu être affiché. Réessayez. |
| Fiche, Clôture | Selon le délai de versement de la plateforme | Selon le délai de versement d'Event Village |
| | Fichier CSV : nom, catégorie… | Fichier à ouvrir dans un tableur (Excel) : nom, catégorie… |
| Fiche, Entrées | Incidents techniques | Scans sans réponse |
| | Incidents techniques par contrôleur | Scans sans réponse, par contrôleur |
| | Aucun incident technique. | Aucun scan sans réponse. |
| | Coupures réseau, délais dépassés ou erreurs du serveur rencontrés par les scanners (sans effet sur les billets). | Coupures ou lenteurs du réseau rencontrées par les scanners, sans effet sur les billets. |
| | Coupure réseau | Coupure du réseau |
| | Délai de réponse dépassé | Réponse trop lente |
| | Erreur du serveur | Pas de réponse d'Event Village |
| | Contrôle anti-abus indisponible | Vérification momentanément impossible |
| | Autre incident | Autre cause |
| Fiche, Invitations | Action non autorisée | Vous ne pouvez pas faire cette action |
| Fiche, Ventes | Billets valables ou déjà utilisés, comptés par le serveur : … | Billets valables ou déjà utilisés : … |
| | Billet payé hors plateforme : … | Billet payé sur place : … |
| Messages d'erreur des écrans partenaires | Le serveur n'a pas pu traiter la demande. Réessayez dans un instant. | La demande n'a pas abouti. Réessayez dans un instant. |
| | Réponse du serveur illisible. Réessayez. | La réponse n'a pas pu être lue. Réessayez. |
| | Élément introuvable ou non autorisé. | Cet élément n'existe plus, ou il n'est pas à vous. |
| Profil | La raison sociale n'est jamais affichée. | Le nom de l'entreprise n'est jamais affiché. |
| | Profil indisponible (erreur 500). ; Réponse inattendue du serveur. | Votre profil n'a pas pu être chargé. Réessayez. |
| | Profil non enregistré (erreur 500). | Votre profil n'a pas été enregistré. Réessayez. |
| Zones de livraison | Enregistrer la zone | Enregistrer |
| | Proposer ; Zone « … » proposée. ; Zone « … » désactivée. | Proposée aux clients (interrupteur) |
| | Retirer (nom de la zone) | Retirer cette zone |
| | Annuler la modification | *(la fenêtre se ferme)* |
| Mes salles | Voir | Voir la fiche |
| Fiche d'une salle | Remettez-la en vente depuis « Mes salles ». | Remettez-la en vente avec « Plus ». |
| | … remettez-la en vente depuis « Mes salles » une fois validée. | … remettez-la en vente avec « Plus » une fois validée. |
| Réservation d'une salle | Voir les recettes des salles | Recettes des salles |
| | Si vous annulez, le client est remboursé en entier de ce qu'il a payé, et la date redevient libre. Le motif lui est envoyé. | Le client est remboursé en entier et la date redevient libre. Le motif lui est envoyé. |
| Planning des tables | Détail | Détail de la demande ; Détail de la réservation |
| | Annuler | Annuler la réservation |
| | L'état des tables en direct s'affiche sur le planning d'aujourd'hui. | L'état des tables s'affiche sur le planning d'aujourd'hui. |
| Réservation d'une table | Si vous annulez, le client récupère en entier ce qu'il a payé et reçoit votre motif. | Le client récupère en entier ce qu'il a payé et reçoit votre motif. |
| | Titres « Votre réponse » et « Pendant le service » | *(retirés : les boutons sont dans la barre du bas)* |
| Établissement | Vide = réservation gratuite | Laissez vide si c'est gratuit |
| Scanner | La vente au guichet est désactivée pour la plateforme. | La vente au guichet est fermée pour le moment sur Event Village. |
| | Votre affectation n'autorise pas l'encaissement d'espèces… | L'organisateur ne vous a pas autorisé à encaisser des espèces… |
| | Le serveur n'a pas indiqué si le contrôle est ouvert : rechargez la page. | Nous ne savons pas si le contrôle est ouvert : rechargez la page. |
| | Incident technique : le billet n'est pas en cause… | Un souci de notre côté : le billet n'est pas en cause… |
| | Devis refusé. | Le total n'a pas pu être calculé. Réessayez. |
| | Aucune caméra compatible n'a été détectée sur cet appareil. | Aucune caméra trouvée sur cet appareil. Passez en saisie manuelle. |
| | Caméra non prise en charge par ce navigateur. *(ou une raison technique en anglais)* | Ce navigateur ne peut pas utiliser la caméra. Passez en saisie manuelle. |
| | Le décodeur de QR n'a pas pu démarrer. Passez en saisie manuelle. | La lecture des QR n'a pas pu démarrer. Passez en saisie manuelle. |
| | Application en arrière-plan : la caméra est coupée, votre contrôle reste ouvert. | Vous avez quitté l'écran : la caméra est coupée, votre contrôle reste ouvert. |
| Scanner de l'organisatrice | Erreur réseau : vos événements n'ont pas pu être chargés. | Connexion impossible : vos événements n'ont pas pu être chargés. |
| | Contrôleur d'un événement ? Utilisez le scanner contrôleur, depuis votre espace contrôleur. | Vous contrôlez l'événement de quelqu'un d'autre ? Ouvrez votre scanner de contrôleur. |
| | Ouvrir le scanner contrôleur | Ouvrir mon scanner de contrôleur |
| | Titre « Espace du contrôleur » et phrase « QR dynamique de l'application, ou numéro du billet avec pièce d'identité. » | *(retirés : la caméra prend la place)* |
| Comptes | Erreur lors du changement de statut. | Le compte n'a pas changé. Réessayez. |
| | Échec de la création. | Le compte n'a pas été créé. Réessayez. |
| | Échec de l'anonymisation. ; Erreur lors de l'anonymisation. | Le compte n'a pas été supprimé. Réessayez. |
| | Échec de l'enregistrement des permissions. | Les permissions n'ont pas été enregistrées. Réessayez. |
| | Le compte de … a été réactivé avec succès. | Le compte de … est de nouveau actif. |
| Abonnements | Actuellement coupée : /offres n'est montrée qu'aux organisateurs connectés et n'est pas indexée. | Actuellement, seuls les organisateurs connectés voient la page des offres ; elle ne paraît pas dans les moteurs de recherche. |
| | Actuellement visible par tous sur /offres. | Actuellement, tout le monde peut lire la page des offres. |
| | 3 événement(s) en ligne ; 3 produit(s) en vente ; 3 abonnement(s) en cours | 3 événements en ligne ; 3 produits en vente ; 3 en cours *(singulier et pluriel justes)* |
| | 3 abonnement(s) en cours gardent le prix qu'ils ont payé. | 3 abonnements en cours gardent le prix déjà payé. |
| | Choisir ; Choisie ; Fiche choisie : | Gérer, puis « Régler son essai » ou « Offrir une période » |
| Mises en avant | dont 2 jour(s) ajouté(s) | dont 2 jours ajoutés |
| | Choisir ; Choisi ; Événement choisi : | Prolonger la mise en avant |
| À la une | Dates ; Retirer | Gérer, puis « Dates d'affichage » ou « Retirer de la une » |

### Nouveaux

- **Boutons et menus** : « Plus », « Gérer », « Créer », « Inviter », « Ajouter », « Voir les ventes », « Voir les entrées », « Voir la clôture », « Suivre les remboursements », « Ouvrir la fiche », « Scanner les billets », « Appeler le client », « Voir le calendrier », « Plan de salle », « Fermetures », « Revenir au contrôle », « Changer ».
- **Rubriques** : « Chiffres », « Billets », « Passages », « Caisses ».
- **Une phrase d'aide sous une ligne** : « Plein écran, grands boutons, pour une tablette posée au comptoir. », « Vendre un billet sur place, en espèces. », « Par SMS, pour choisir son mot de passe », « Pour valider, suspendre ou réactiver », « Sans paiement, avec un motif ».
- **Résumés des sections repliées** : « Visible par tous », « Réservée aux organisateurs connectés », « Obligatoire », « Facultatif », « Aucun geste », « 2 jours complets », « 3 sur 8 ».

### Laissés exprès

- « Ventes en ligne (brut) » et « Permissions illisibles » : mots communs à d'autres écrans, déjà fixés par des décisions antérieures.
- Les noms des offres (Starter, Business, Premium, Founders) : ce sont des noms commerciaux.
- `docs/guide/` cite encore une partie des anciens textes ; le guide n'a pas été réécrit dans ce lot.

## 5. Tests

Aucun test retiré, aucun seuil baissé.

**Ajouté** : `e2e/pouce-pro.responsive.spec.ts` prouve la nouvelle place de chaque action à 390 et 1 440 px en clair, et à 390 px en sombre. `e2e/support/pouce.ts` contient les gestes communs (ouvrir « Plus », choisir une ligne, vérifier le mode du scanner).

**Tests de code adaptés**

| Test | Ancienne valeur | Nouvelle valeur |
|---|---|---|
| `lot9quater-droits` | bouton « Supprimer » sous `!isPartner` | ligne « Supprimer » de « Gérer », sous la même condition complète ; une seule entrée vers la suppression |
| `f3d-ecrans` | onglet `caisse` seul | onglet « Caisse » avec sa rubrique « Caisses » |
| `f3d-ecrans` | bouton « Changer le numéro » | ligne de « Gérer », même condition de rôle |
| `l11cc-ecrans-statique` | « Tables » ajouté en dernier onglet | « Tables » est une rubrique de « Ventes », même condition d'affichage |
| `l11cc-cv-statique` | lien « Liste des tables » dans la page | même condition, ligne de « Plus » |
| `design1c-scanner` | caméra carrée (`aspect-square`) en portrait | caméra en hauteur libre (`flex-1`), carrée seulement en paysage |
| `scanner-reprise` | historique dans la page | historique sous « Plus », toujours servi par le serveur |
| `notif-interface` | 2 boutons avec `aria-pressed` | 2 boutons, un seul montré à la fois, sans `aria-pressed` |
| `uxb-ecrans` | « … désactivée pour la plateforme », « Votre affectation n'autorise pas… » | les deux textes du § 4 |
| `pilotage-entrees-ecran` | « Fichier CSV : … » | « Fichier à ouvrir dans un tableur (Excel) : … » |
| `helpers/design-files` | — | 5 fichiers nouveaux ajoutés à la liste |

**Parcours en navigateur recalés**

| Parcours | Ancien geste | Nouveau geste |
|---|---|---|
| Fumée, terrain, recette, captures | toucher « Caméra » après le départ | rien : la caméra est vérifiée ouverte d'elle-même |
| Fumée, recette, captures | bouton « Annuler l'événement » | « Plus », puis « Annuler l'événement » |
| Fumée | liste d'événements toujours ouverte au scanner | « Changer » si l'événement est déjà choisi |
| Terrain | « Derniers scans » dans la page | « Plus », lecture, fermeture |
| Terrain, recette, captures | onglets « Guichet » et « Caisse » du scanner | « Plus », puis « Guichet » ou « Caisse » |
| Recette, responsive, captures | un onglet par rubrique (9) | onglet puis rubrique (5) |
| Recette | « Changer d'événement », « Liste des invités » dans la page | sous « Plus » |
| Recette | « Voir la fiche partenaire » ; aucun « Suspendre » pour une partenaire | sous « Gérer » ; l'absence de « Suspendre » est vérifiée dans le menu |
| Captures | « Changer le rôle », « Retirer de l'équipe » sur la ligne ; permissions ouvertes | sous « Gérer » et « Plus » ; groupe déplié avant lecture |
| `lot11cc` | lien « Liste des tables » dans la page | sous « Plus », même adresse |
| `lot12c` | « Mode comptoir » dans la page ; 6 commandes par zone | sous « Plus » ; 2 boutons par zone, ordre changé au clavier et enregistré, fenêtre « Modifier la zone ». **Ajout** : première commande visible sans défiler |

## 6. Mesures

| | Avant (run 1241) | Après (run complet 1249) | Seuil |
|---|---|---|---|
| Accueil, score mobile | 99 | **99** | 90 |
| Fiche événement | 99 | **100** | 90 |
| Mes billets | 99 | **100** | 90 |
| Sauts de mise en page, trois pages | 0 | **0** | 0,1 |
| Réaction au toucher | 88 ms | **128 ms** | 200 ms |

La réaction au toucher change d'un run à l'autre : 72 ms au run 1246, 128 ms au run 1249. Sur main, les runs récents allaient de 64 à 112 ms. La dernière valeur est un peu au-dessus, mais sous le seuil de 200 ms.

Poids JavaScript (compressé, en octets), aucun budget changé :

| Page | Avant | Après | Budget |
|---|---|---|---|
| Accueil | 184 399 | 184 379 | 192 591 |
| Fiche événement | 195 639 | 195 711 | 200 991 |
| Mes billets | 209 335 | 209 241 | 216 327 |
| Scanner | 194 680 | 194 331 | 200 702 |
| Billet hors ligne | 184 682 | 184 754 | 190 972 |
| Explorer | 200 073 | 200 409 | 203 000 |
| Page publique | 180 492 | 184 289 | 200 991 |

Les 3 800 octets de plus de la page publique viennent de main (badge « En cours »), pas de ce lot : 180 564 au run 1246, avant la mise à jour.

## 7. Runs

**Runs complets : 1/2. Runs rapides : 2/6.**

| Run | Type | Résultat |
|---|---|---|
| 1246 | rapide 1/6 : 261 suites, tailles d'écran, captures, mesure, fumée, terrain, recette | 260 suites vertes, 365 contrôles d'écran verts et 8 rouges, 420 captures vertes et 4 rouges, mesure et parcours verts |
| 1248 | rapide 2/6 : suites corrigées, tailles d'écran, captures | 16 suites et 424 captures vertes, 373 contrôles d'écran verts ; 2 rouges, un même test en clair et en sombre qui cherchait « gérer » sans majuscule (faute du test, corrigée) |
| 1249 | **complet 1/2** | **tout vert** : 751 suites sur 751 (argent compris), 799 captures, 375 contrôles d'écran, parcours fumée, terrain et recette, budgets et mesure mobile |

**Défauts trouvés par le run 1246, corrigés**

| Défaut | Cause | Correction |
|---|---|---|
| « Inviter », « Ajouter », « Créer » montrés deux fois au téléphone | La classe `max-lg:hidden` n'est pas produite dans ce projet, à cause du palier « paysage » | `hidden lg:inline-flex` sur les six écrans |
| Planning avec une demande : 4 px de défilement horizontal à 360 px | Trois boutons sur une ligne trop étroite | Sous 400 px, « Accepter » prend sa ligne |
| Détail d'une demande : la barre touchait le bord droit à 360 px (vu à l'image) | Même cause | Boutons resserrés ; chaque barre est maintenant vérifiée à 320 px |
| `docs/recette-billetterie.md` citait des lignes décalées | Lignes ajoutées dans les parcours | Numéros remis à jour |
| Capture « Équipe : porte d'un contrôleur » | Parcours encore écrit pour l'ancien onglet | Parcours recalé |

## 8. À essayer sur le téléphone

Comptes de `docs/essai-local.md` (§ 7). Ces pages demandent la caméra : ouvrez l'application par son adresse `https`.

**Compte `partenaire`**

1. « Billetterie » : « Créer » est en bas à droite. Sur une carte, touchez l'action, puis « Plus ».
2. Ouvrez un événement : l'action est en bas. Passez d'un onglet à l'autre : il y en a cinq.
3. « Profil » : descendez dans la page, « Enregistrer » reste en bas.
4. « Mes salles », puis les tables : l'action suivante sur la carte, le reste sous « Plus ».
5. Les zones de livraison : glissez une zone par sa poignée, puis « Modifier ».

**Compte `controleur`**

6. « Commencer le contrôle » : la caméra prend l'écran. « Plus » contient la liste des invités, le guichet, la caisse et les derniers scans.

**Compte `superadmin`**

7. « Comptes » : « Gérer » sur une ligne. Le mot de passe et le code sont demandés comme avant.

## 9. Vu au passage, non touché

- **Mes événements, au téléphone** : cinq blocs de chiffres passent avant le premier événement. Les mettre sous la liste, comme pour les commandes, rapprocherait l'action. Décision de Fallou du 17/12 : ils restent en place pour l'instant ; noté dans `docs/apres-lancement.md`.
- Les classes `max-lg:` et `min-[…px]:` n'ont aucun effet dans ce projet. Il en reste d'anciennes : fenêtre de recherche (`components/ui/Modal.tsx`) et grilles de chiffres de quelques écrans.
- `docs/guide/` décrit encore les anciens emplacements.
