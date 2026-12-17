# Lot « Mouvement et retours » — rapport

Branche `design/mouvement`, partie de main `9f00135952`, mise à jour avec main `555a432ed9` (catégories gérées par le super-administrateur). **Fusionnée dans main le 17/12/2026, feu vert de Fallou.** Le code fusionné est celui du run complet 1241 ; seuls ce rapport et ses images ont changé ensuite.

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

## 9. Mesures

| | Avant (run 1230, main) | Après (run complet 1241) | Seuil |
|---|---|---|---|
| Accueil, score mobile | 99 | **99** | 90 |
| Fiche événement | 99 | **99** | 90 |
| Mes billets | 99 | **99** | 90 |
| Sauts de mise en page, trois pages | 0 | **0** | 0,1 |
| Réaction au toucher | 64 ms | **88 ms** | 200 ms |

La réaction au toucher varie d'un run à l'autre sur le même code : 88 et 112 ms sur main (runs 1222 et 1215), 64 à 112 ms sur l'accueil v3 et les catégories. L'écart est dans ce bruit.

Poids JavaScript (compressé, en octets), aucun budget changé :

| Page | Avant | Après | Budget |
|---|---|---|---|
| Accueil | 183 485 | 184 399 | 192 591 |
| Fiche événement | 194 600 | 195 639 | 200 991 |
| Mes billets | 208 353 | 209 335 | 216 327 |
| Scanner | 193 650 | 194 680 | 200 702 |
| Billet hors ligne | 183 770 | 184 682 | 190 972 |
| Explorer | 198 375 | 200 073 | 203 000 |
| Page publique | 179 561 | 180 492 | 200 991 |

Run complet 1241, tout vert : 750 suites (argent comprises), 799 captures, 359 contrôles responsive, parcours d'achat, transfert et contrôle (fumée et terrain), hors ligne, déconnexion, courriels, recette.

## 10. Séquences avant et après

Chaque bande montre l'écran juste avant le toucher, puis 0, 60, 140, 260, 500 et 900 ms après le résultat. « Avant » vient du code de main (run 1239), « Après » du run 1241. Les réponses du transfert et de la réservation sont simulées par le test ; rien n'est écrit en base.

**Ouverture d'une feuille** : elle arrivait de tout en bas ; elle arrive de 16 px, déjà lisible à 140 ms.

![Ouverture d'une feuille](captures-mouvement/feuille-ouverture.jpg)

**Fermeture d'une feuille** : elle disparaissait d'un coup ; elle s'efface en 150 ms.

![Fermeture d'une feuille](captures-mouvement/feuille-fermeture.jpg)

**Transfert** : l'étape suivante arrive en glissant, la coche du message se dessine.

![Transfert](captures-mouvement/transfert.jpg)

**Favori** : le cœur qui rebondit existait déjà et il est gardé ; la coche du message se dessine.

![Favori](captures-mouvement/favori.jpg)

**Réservation** : la coche dessinée existait déjà, inchangée.

![Réservation](captures-mouvement/reservation.jpg)

**Paiement réussi** : identique avant et après, comme demandé. Les confettis volent en haut de page pendant la fête ; aucune coche ne s'y ajoute.

![Paiement réussi](captures-mouvement/paiement-reussi.jpg)

**Vitrine** : [téléphone, clair](captures-mouvement/vitrine-telephone-clair.jpg), [téléphone, sombre, animations réduites](captures-mouvement/vitrine-telephone-sombre-reduit.jpg), [ordinateur](captures-mouvement/vitrine-ordinateur-clair.jpg).

## 11. Défauts trouvés en route et corrigés

| Trouvé par | Défaut | Correction |
|---|---|---|
| Run 1240, contrôle à 1 024 px | Les +/− de 48 px poussaient le compteur sur le prix dans la colonne d'achat | 48 px au doigt, 44 px sur ordinateur |
| Images du run 1240 | Après un transfert, la coche cachait « Terminer », que la personne n'avait pas touché | Pas de coche sur un bouton qui a changé de nom |
| Images du run 1240 | Le bandeau vert du transfert arrivait en retard (deux fondus superposés) | Un seul fondu par étape |
| Relecture du suivi de paiement | Une coche pouvait s'ajouter aux confettis | « Annuler ce paiement » exclu |

## 12. Runs

**Runs complets : 1/2. Runs rapides : 2/6.**

| Run | Type | Résultat |
|---|---|---|
| 1239 | rapide, images « avant » sur le code de main | vert |
| 1240 | rapide, suites concernées, responsive, mesure, parcours | 142 suites vertes, mesures vertes, 2 rouges responsive à 1 024 px (corrigés) |
| 1241 | complet | **tout vert** |

## 13. Essai sur le téléphone

1. Explorer, « Filtres » : la feuille glisse, puis s'efface quand on la ferme.
2. Un cœur : il rebondit, petite vibration (Android).
3. Mes billets, transférer un billet : les étapes glissent.
4. Profil, « Enregistrer » : le bouton devient une coche puis reprend son texte.
5. Rangée de catégories, tirée au-delà du bout : elle résiste puis revient ; la page ne bouge pas.
6. Réglage du téléphone « Réduire les animations » : tout change d'un coup.
7. Un achat : « Glisser pour payer » et les confettis sont comme avant.
