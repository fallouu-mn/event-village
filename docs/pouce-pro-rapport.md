# Lot « Pouce » — partenaires, équipe et administration

Branche `design/pouce-pro`, partie de main `df6d8e0e177bd4c04f1abc19348450237d6da801` (après la fusion de « Mouvement et retours »). Non fusionnée : elle attend l'essai et le feu vert de Fallou.

@@BREF@@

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

| État de l'événement | Action montrée |
|---|---|
| Brouillon complet | L'envoyer en validation |
| Refusé | Modifier (corriger avant de renvoyer) |
| En attente de validation | Le retirer de la validation, si c'est permis |
| Prêt à être publié | Publier |
| Publié | Voir les ventes ; le jour même, voir les entrées |
| Suspendu | Voir les ventes |
| Terminé | Voir la clôture |
| Annulé | Suivre les remboursements |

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

@@CAPTURES@@

## 3. Argent et droits : présentation seulement

```
git diff origin/main --stat -- components/payment lib/payments app/api supabase
(aucune ligne)
```

Aucune migration. Les actions de l'administration gardent les mêmes conditions de rôle, la même confirmation par mot de passe et le même code administrateur : les boutons sont devenus des lignes de « Gérer ».

## 4. Les textes changés

@@TEXTES@@

## 5. Tests

@@TESTS@@

## 6. Mesures

@@MESURES@@

## 7. Runs

@@RUNS@@

## 8. À essayer sur le téléphone

@@ESSAI@@
