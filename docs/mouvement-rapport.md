# Lot « Mouvement et retours » — rapport

Branche `design/mouvement`, partie de main `9f00135952`, mise à jour avec main `555a432ed9` (catégories gérées par le super-administrateur). **Non fusionnée : elle attend l'essai de Fallou sur son téléphone et son feu vert.**

## 1. En bref

- L'élément touché réagit lui-même : une coche se dessine dans le bouton, **après** la réponse du serveur, avec une vibration de 12 ms sur Android. Un échec ne dessine rien.
- Plus rien n'apparaît ni ne disparaît d'un coup dans les fenêtres, les menus, les listes et les blocs dépliés.
- Le paiement n'a pas changé : mêmes appels, mêmes montants, mêmes statuts, mêmes étapes. Les confettis et « Glisser pour payer » sont intacts et restent le seul grand moment.
- Aucune migration, aucun test retiré, aucun seuil baissé, aucun budget JS relevé.

## 2. Les briques

| Brique | Où | Ce qu'elle fait |
|---|---|---|
| Succès sur le bouton touché | `lib/ui/retour.ts`, `Button`, `IconButton`, `Toast` | Coche dessinée pendant 1,1 s à la place du texte, puis retour. Fenêtre refermée entre-temps : la coche se pose sur le bouton qui l'avait ouverte. |
| Bouton en attente | `Button`, `IconButton` | L'icône devient l'indicateur au même endroit, largeur fixe. |
| Changement d'icône | `components/ui/IconSwap.tsx` | Fondu croisé, flou de 3 px, 180 ms. |
| Départ d'une fenêtre | `lib/ui/depart.ts`, `Modal` | 150 ms vers le bas ; le focus et le défilement sont rendus tout de suite. |
| Liste vivante | `components/ui/ListMotion.tsx`, `lib/ui/liste.ts` | Ligne retirée, ajoutée ou déplacée : les voisines glissent. |
| Bloc déplié, étape, message | classe `ev-arrive` | 8 px et un fondu, 200 ms. |
| Fenêtre native et menu | classes `ev-fenetre`, `ev-menu-voile` | Même entrée, fond assombri. |
| Rebond en bout de défilement | `lib/ui/rebond.ts` | 36 px au plus puis retour en 280 ms, sur Android ; l'iPhone l'a déjà. Jamais la page entière, ni une carte, ni la barre à glisser. |

Toutes sont sur `/vitrine-design`, section « Mouvement et retours », avec un interrupteur « Réduire les animations ». Le mode d'emploi est dans `design-system/event-village/MASTER.md`.

**Plus un bouton sert, moins il bouge.** Barre du bas, onglets, retour, +/− : seulement l'état appuyé, immédiat. Les boutons +/− passent à 48 px (billets, plats, panier, nombre de personnes).

## 3. Inventaire

Chaque ligne porte son statut dans la dernière colonne de `docs/mouvement-inventaire-client.md` et de `docs/mouvement-inventaire-pro.md` : **Traité**, **Listé** avec sa raison, Conforme ou Exclu exprès.

Les lignes « Listé » ont quatre raisons : le geste dépend d'un vrai téléphone (cartes, plan de salle, menu latéral) ; la correction changerait un parcours ; un fondu retarderait la plus grande image de la page ; il n'y a rien à confirmer (le navigateur ne dit pas si le partage a réussi).

Deux fermetures restent immédiates exprès : le QR et les photos en plein écran. Au contrôle, la personne suivante attend.

## 4. Squelettes

Repris pour avoir la forme de l'écran final : Explorer (grille d'attente, calendrier), recherche (quatre lignes), commandes, profil, portefeuille (parrainage), mes tables, devis de salle et de table, total du panier, code de remise, notifications, « Près de vous ».

## 5. Paiement : présentation seulement

| Périmètre | Différence avec main |
|---|---|
| `components/payment/**` | **aucune** |
| `lib/payments/**` | **aucune** |
| `app/api/**` | **aucune** |
| `supabase/**` | **aucune** |
| `app/paiement/[id]/page.tsx` | 11 lignes ajoutées, 8 retirées |

Ce que change `app/paiement/[id]/page.tsx` : l'icône d'une étape passe du point à la coche en fondu (`IconSwap`), la couleur de la pastille en 200 ms, et « Annuler ce paiement » est exclu de la coche. Sans cette exclusion, une annulation refusée parce que le paiement vient de réussir aurait dessiné une coche par-dessus les confettis.

Commande pour le vérifier : `git diff origin/main --stat -- components/payment lib/payments app/api app/paiement supabase`. Le test `tests/schema/mouvement.test.ts` garde ces règles.

## 6. Pour Fallou : trop d'options, ou action loin du pouce

Rien de cette liste n'a été changé : chaque ligne modifie un parcours ou la place d'un bouton.

**Côté client**

| Écran | Constat | Proposition |
|---|---|---|
| Sous un billet | 7 actions au même niveau | Garder « Transférer », le reste sous « Plus » |
| Mes billets | « Tous » et « Historique » se recoupent | En fusionner deux |
| Recherche de salles et de tables | Tous les filtres au même niveau | Feuille de filtres, comme Explorer |
| Réserver une salle, une table, payer un solde | Bouton en bas du contenu | Barre fixe en bas, comme la fiche événement |
| Panier, profil, inscription | Bouton en fin de formulaire | Pied de feuille ou barre fixe |
| Fiche événement | « Acheter » en double avec la barre du bas | Garder la barre seule sur téléphone |
| Inviter à sa table | Trois façons au même niveau | Une principale et « Autres moyens » |
| Parrainage | Plus de 8 pastilles de simulation | Quatre choix |
| Notifications | Onglets nombreux, « Tout lire » en haut | Regrouper sous « Filtrer » |

**Côté partenaire, équipe et administration**

| Écran | Constat | Proposition |
|---|---|---|
| Carte et fiche d'un événement | 6 à 7 boutons, 8 à 9 onglets, « Publier » en haut | Une action principale et « Plus » ; barre basse |
| Commandes du restaurant | 5 actions et le résumé avant les commandes | Les commandes d'abord |
| Salles, planning des tables, réservation | 4 à 6 boutons par carte | L'action suivante et « Plus » |
| Équipe, Mes événements | « Inviter » et « Créer » en haut | Bouton en bas |
| Scanner | 5 blocs au même niveau | La caméra et « Plus » |
| Formulaires longs (profil, page publique, salle, établissement) | Bouton en fin de page | Barre fixe, comme le formulaire d'événement |
| Zones de livraison | 6 commandes par ligne | Modifier et glisser |
| Administration : comptes, permissions, abonnements, mises en avant | 4 à 6 boutons ou formulaires ouverts à la fois | Menu « Gérer », sections repliées |

## 7. Accessibilité

- « Réduire les animations » : plus aucune copie, aucun glissement, aucun rebond, aucune vibration ; les états changent d'un coup.
- Le bouton garde son nom et le focus pendant la coche ; le message reste annoncé aux lecteurs d'écran.
- Les copies qui s'effacent sont inertes, cachées aux lecteurs d'écran, sans identifiant ni rôle.

## 8. Tests

Ajoutés : `tests/schema/mouvement.test.ts` (14), `e2e/mouvement.responsive.spec.ts` (4 parcours), `e2e/mouvement-sequences.responsive.spec.ts` (images). Modifié : `tests/helpers/design-files.ts`, trois fichiers nouveaux ajoutés à la liste. Aucune attente changée.

