# Lot « Pouce » — côté client

Branche `design/pouce-client`, partie de main `2073d46911b963d21ee3690167cb621e1549208c` (après la fusion de « Mouvement et retours » et du lot « Pouce » des écrans pro). **Non fusionnée : attend l'essai de Fallou.**

En bref :

- Réserver, payer, acheter, commander, enregistrer et s'inscrire : le bouton est dans une barre en bas du téléphone, toujours visible, même clavier ouvert.
- Cette barre ne cache jamais la fin de la page.
- Sous un billet, il reste « Transférer » et « Plus ». Les salles et les tables se cherchent comme dans Explorer.
- Paiement : aucune différence. Aucune migration, aucun test retiré, aucun seuil baissé, aucun budget JavaScript relevé.

## 1. Écran par écran

| Écran | Avant | Après |
|---|---|---|
| **1. Sous un billet** | 7 actions au même niveau | QR, puis « Transférer » et « Plus ». Les 6 autres sont sous « Plus », avec leur nom complet (feuille au téléphone, menu sur ordinateur) |
| **2. Mes billets** | « À venir », « Tous mes billets », « Historique », « Billets reçus » | « À venir », « Passés », « Billets reçus » avec une pastille quand un billet attend (et « Tables » s'il y en a) |
| **3. Recherche d'une salle, d'une table** | 5 à 6 champs et un bouton « Rechercher » avant le premier résultat | Un champ, « Filtres » avec le nombre de filtres actifs, une rangée de puces, puis les résultats. La liste suit la frappe |
| **4. Réserver une salle, une table** | Bouton en fin de page ; un lien en haut pour y descendre | Barre en bas : le montant et le bouton. S'il manque une date, une heure ou les conditions, le bouton y mène |
| **4. Payer un acompte ou un solde** | Bouton dans un bloc en fin de page | Barre en bas : ce qu'il faut payer, la date limite du solde, le bouton |
| **5. Panier** | Bouton sous les plats, le mode, l'adresse, l'heure et le total | Au pied de la feuille, avec le total à côté |
| **5. Profil** | Bouton en fin de formulaire | Barre « Enregistrer » et « Annuler » dès qu'une valeur change ; sinon la barre du bas de l'application reste. Sur ordinateur, le bouton reste au bas de la fenêtre |
| **5. Inscription** | Bouton en fin de formulaire, grisé sans explication | Barre en bas, jamais grisée : ce qui manque s'écrit sous chaque champ, et le premier vient à l'écran |
| **6. Fiche événement** | Au téléphone, « Acheter » dans le panneau et dans la barre | Au téléphone, dans la barre seulement. Ordinateur inchangé |
| **7. Inviter à sa table** | 3 boutons au même niveau | « Inviter mes amis » ouvre le partage du téléphone. L'envoi à un numéro et le carnet sont sous « Autres moyens » |
| **8. Parrainage** | 3 nombres de billets et 4 prix, à combiner | 4 exemples tout faits : Petite soirée, Soirée, Concert, Gala |
| **9. Notifications** | 9 onglets à faire défiler ; « Tout marquer comme lu » en grand | « Filtrer : Toutes », une liste de choix. « Tout marquer comme lu » reste, en petit, à côté |

### Mes billets : le découpage proposé

Deux onglets, « À venir » et « Passés », qui sont l'exact contraire l'un de l'autre :

- **À venir** : billet valable d'un événement pas encore fini. C'est ce qu'on montre à l'entrée.
- **Passés** : tout le reste (utilisé, annulé, remboursé, événement terminé), du plus récent au plus ancien.

**Raison.** « Tous » répétait les deux autres onglets. Comme « Passés » veut dire « tout ce qui n'est pas À venir », aucun billet ne peut manquer ; un test le vérifie. L'adresse de l'ancien « Historique » ouvre « Passés », celle de « Tous » ouvre « À venir » : les liens des messages déjà envoyés restent bons.

### Mes billets : plus de passage automatique sur « Billets reçus »

Décision de Fallou du 17/12. Quand un billet attendait d'être accepté, la page passait toute seule sur « Billets reçus », un peu après l'ouverture. Elle pouvait retirer le QR de l'écran de quelqu'un qui le montrait à l'entrée.

- La page reste maintenant sur l'onglet ouvert.
- Une pastille orange porte le nombre, **avant** les mots « Billets reçus ». Placée après, elle passait sous la flèche de défilement des petits téléphones.
- Les lecteurs d'écran lisent « Billets reçus : 1 à accepter » et entendent « 1 billet reçu à accepter dans l'onglet « Billets reçus ». » quand l'information arrive.
- Les liens des SMS, e-mails et notifications ouvrent toujours « Billets reçus ».

### Choix à connaître

- **Salle avec deux façons de payer** (acompte ou totalité) : la barre porte la première. L'autre reste dans la page.
- **Inviter à sa table** : le partage prévient les invités, il n'envoie pas leur billet. La phrase au-dessus le dit, et toucher une place vide envoie toujours le billet. Sur un appareil sans partage, le bouton principal devient « Inviter par WhatsApp ».
- **Profil** : la barre n'apparaît que s'il y a quelque chose à enregistrer. Toujours affichée, elle aurait retiré la barre du bas de l'application à quelqu'un qui vient seulement lire son profil.

## 2. Idées ajoutées

Fallou a demandé d'ajouter des idées qui facilitent l'usage. Chacune peut être retirée sans toucher aux autres.

| Idée | Où |
|---|---|
| Les fenêtres et leurs boutons montent au-dessus du clavier, et le champ en cours de saisie aussi | Toutes les fenêtres et barres, écrans pro compris |
| Un bouton qui ne peut pas encore agir dit ce qui manque et y mène, au lieu d'être grisé | Réservations, panier, inscription |
| À l'inscription, tous les champs à corriger se signalent en une fois | Inscription |
| La page se termine toujours au-dessus de la barre, quelle que soit sa hauteur | Toutes les barres fixes |
| Une puce dit le moment cherché (« Aujourd'hui · 2 personnes ») et ouvre les filtres | Salles, tables |
| Un filtre vide propose « Voir toutes mes notifications » | Notifications |
| « Annuler » remet les valeurs d'avant | Profil |

## 3. Captures

Dans chaque image : avant et après, en clair puis en sombre. « Avant » vient du run 1249 (main), « après » du run complet de ce lot.

![Réserver une table, avant et après](captures-pouce-client/tables-telephone.jpg)

| Décision | Écran | Téléphone | Ordinateur | À savoir |
|---|---|---|---|---|
| 1 | Sous un billet, « Plus » ouvert | [voir](captures-pouce-client/billet-plus-telephone.jpg) | [voir](captures-pouce-client/billet-plus-ordinateur.jpg) | Après seulement |
| 2 | Mes billets, un billet à accepter | [voir](captures-pouce-client/billet-telephone.jpg) | [voir](captures-pouce-client/billet-ordinateur.jpg) |  |
| 2 | Mes billets, « Passés » | [voir](captures-pouce-client/billets-passes-telephone.jpg) | [voir](captures-pouce-client/billets-passes-ordinateur.jpg) | Après seulement |
| 3 | Salles de fête | [voir](captures-pouce-client/salles-telephone.jpg) | [voir](captures-pouce-client/salles-ordinateur.jpg) |  |
| 3 | Salles, filtres ouverts | [voir](captures-pouce-client/salles-filtres-telephone.jpg) | [voir](captures-pouce-client/salles-filtres-ordinateur.jpg) | Après seulement |
| 3 | Réserver une table | [voir](captures-pouce-client/tables-telephone.jpg) | [voir](captures-pouce-client/tables-ordinateur.jpg) |  |
| 3 | Tables, filtres ouverts | [voir](captures-pouce-client/tables-filtres-telephone.jpg) | [voir](captures-pouce-client/tables-filtres-ordinateur.jpg) | Après seulement |
| 4 | Réserver une salle | [voir](captures-pouce-client/reserver-salle-telephone.jpg) | [voir](captures-pouce-client/reserver-salle-ordinateur.jpg) |  |
| 4 | Réserver une table | [voir](captures-pouce-client/reserver-table-telephone.jpg) | [voir](captures-pouce-client/reserver-table-ordinateur.jpg) |  |
| 4 | Payer une salle | [voir](captures-pouce-client/payer-salle-telephone.jpg) | [voir](captures-pouce-client/payer-salle-ordinateur.jpg) |  |
| 4 | Payer une table | [voir](captures-pouce-client/payer-table-telephone.jpg) | [voir](captures-pouce-client/payer-table-ordinateur.jpg) |  |
| 5 | Panier | [voir](captures-pouce-client/panier-telephone.jpg) | [voir](captures-pouce-client/panier-ordinateur.jpg) |  |
| 5 | Panier, choix de l'heure | [voir](captures-pouce-client/panier-commander-telephone.jpg) | [voir](captures-pouce-client/panier-commander-ordinateur.jpg) |  |
| 5 | Profil | [voir](captures-pouce-client/profil-telephone.jpg) | [voir](captures-pouce-client/profil-ordinateur.jpg) | Après : un prénom modifié |
| 5 | Inscription, le numéro | [voir](captures-pouce-client/inscription-telephone.jpg) | [voir](captures-pouce-client/inscription-ordinateur.jpg) |  |
| 5 | Inscription, le compte | [voir](captures-pouce-client/inscription-profil-telephone.jpg) | [voir](captures-pouce-client/inscription-profil-ordinateur.jpg) | Après : touché sans rien remplir |
| 6 | Fiche événement | [voir](captures-pouce-client/evenement-telephone.jpg) | [voir](captures-pouce-client/evenement-ordinateur.jpg) | Ordinateur : deux événements différents, même panneau |
| 7 | Inviter à sa table | [voir](captures-pouce-client/ma-table-telephone.jpg) | [voir](captures-pouce-client/ma-table-ordinateur.jpg) |  |
| 8 | Parrainage | [voir](captures-pouce-client/parrainage-telephone.jpg) | [voir](captures-pouce-client/parrainage-ordinateur.jpg) |  |
| 9 | Notifications | [voir](captures-pouce-client/notifications-telephone.jpg) | [voir](captures-pouce-client/notifications-ordinateur.jpg) | Après : « Filtrer » ouvert |

## 4. Paiement : présentation seulement

```
git diff origin/main --stat -- components/payment lib/payments app/api supabase
(aucune ligne)
```

« Glisser pour payer » et les confettis sont inchangés. Pour le panier et le solde, seule la place du bouton change : il appelle la même action qu'avant.

## 5. Les textes changés

| Écran | Avant | Après |
|---|---|---|
| Sous un billet | WhatsApp | Envoyer l'événement par WhatsApp |
| | Lien | Partager le lien de l'événement |
| | PDF sans QR | Télécharger le billet en PDF, avec dessous : « Sans QR code : à l'entrée, montrez le numéro du billet et une pièce d'identité. » |
| | Aide au transfert | Comment marche le transfert ? |
| Mes billets | Tous mes billets ; Historique | Passés |
| | Aucun billet dans l'historique. Les billets utilisés, remboursés ou d'événements passés apparaîtront ici. | Aucun billet passé. Vos billets utilisés, annulés, remboursés ou d'événements terminés se rangeront ici. |
| | Réponse inattendue du serveur (erreur 500). ; Vos billets n'ont pas pu être chargés (erreur 500). | Vos billets ne peuvent pas être affichés pour le moment. Réessayez dans un instant. |
| Transfert d'un billet | Réponse inattendue du serveur (erreur 500). | Nous n'avons pas reçu la confirmation. Actualisez la page avant de recommencer. |
| Billets reçus | Le billet n'a pas pu être accepté (erreur 500). ; … refusé (erreur 500). | Le billet n'a pas pu être accepté. Réessayez dans un instant. ; … refusé. Réessayez dans un instant. |
| Vérification du numéro | Le code n'a pas pu être envoyé (erreur 500). ; … vérifié (erreur 500). | Le code n'a pas pu être envoyé. Réessayez dans un instant. ; … vérifié. Réessayez dans un instant. |
| Recherche d'une salle | Rechercher ; Effacer ; Plus de filtres ; Moins de filtres | Filtres ; Tout effacer ; Voir les résultats ; Quand ? |
| | Seules les salles libres s'affichent. | Seules les salles libres à votre date s'affichent. |
| | Prix par jour, du moins cher au plus cher | Les moins chères |
| Recherche d'une table | Rechercher ; Effacer ; Plus de filtres ; Moins de filtres | Filtres ; Tout effacer ; Voir les résultats ; Aujourd'hui · 2 personnes |
| Fiche d'une salle | Choisir une date et réserver *(lien du haut)* | *(retiré : la barre le fait)* |
| | … total exact ci-dessous après lecture du prix. | … le total exact s'affiche plus bas. |
| Fiche d'un établissement | Choisir mon heure et réserver *(lien du haut)* | *(retiré : la barre le fait)* |
| | Le créneau de 20 h est complet : choisissez une autre heure. | Complet à 20 h : choisissez une autre heure. |
| | Réponse du serveur illisible. Réessayez. | La réponse n'est pas arrivée en entier. Réessayez. |
| Carte d'un restaurant | Le serveur est injoignable. Vérifiez votre connexion… | Connexion impossible. Vérifiez votre réseau… |
| | Premier créneau proposé : … ; Choisir ce créneau ; Aucun créneau dans les 7 prochains jours | Première heure possible : … ; Choisir cette heure ; Aucune heure possible dans les 7 prochains jours |
| Mes billets, onglet « Billets reçus » | *(lu)* Billets reçus, 1 | *(lu)* Billets reçus : 1 à accepter |
| Ma table | Inviter par son numéro ; Depuis mes contacts | Envoyer à son numéro ; Choisir dans mes contacts |
| | Prévenir mes invités par WhatsApp | Inviter mes amis (ou « Inviter par WhatsApp ») |
| | Chaque invité reçoit son billet par SMS sur son numéro. Vous pouvez aussi faire entrer vos invités avec vous. | Prévenez vos invités, puis touchez une place pour envoyer son billet. Vous pouvez aussi les faire entrer avec vous. |
| Inscription | Le code n'a pas pu être envoyé (erreur 500). ; Le compte n'a pas pu être créé (erreur 500). | Le code n'a pas pu être envoyé. Réessayez dans un instant. ; Votre compte n'a pas pu être créé. Réessayez dans un instant. |
| Notifications | Réponse inattendue du serveur (erreur 500). ; Vos notifications n'ont pas pu être chargées (erreur 500). | Vos notifications ne peuvent pas être affichées pour le moment. Réessayez dans un instant. |
| Réglages des notifications | Vos préférences n'ont pas pu être chargées (erreur 500). | Vos préférences ne peuvent pas être affichées pour le moment. Réessayez dans un instant. |
| Portefeuille | Génération 1 (filleuls directs) ; Génération 2 (sous-filleuls) | Vos filleuls ; Les filleuls de vos filleuls |
| | Compensation d'une créance ; Régularisation (achat remboursé) | Somme due, reprise sur vos gains ; Correction (achat remboursé) |
| | Commissions validées, retirables dès maintenant. | Vos gains, à retirer dès maintenant. |
| | Le montant net a été envoyé sur votre compte Mobile Money. | Le montant, frais déduits, a été envoyé sur votre compte Mobile Money. |
| | Le solde n'a pas pu être chargé (erreur 500). | Votre solde ne peut pas être affiché pour le moment. Réessayez dans un instant. |
| | Réponse inattendue du serveur. Actualisez la page : votre demande ne sera pas dupliquée. | Nous n'avons pas reçu la confirmation. Actualisez la page : votre demande ne partira pas deux fois. |
| | Le code de confirmation n'a pas pu être envoyé (erreur 500). ; Le retrait n'a pas pu être demandé (erreur 500). | Les mêmes phrases, avec « Réessayez dans un instant. » |
| Parrainage | Billets vendus ; Prix du billet | Petite soirée ; Soirée ; Concert ; Gala |

**Nouveaux** : « Choisir l'heure », « Choisir une date », « Changer de date », « Voir les conditions », « Acompte à payer », « Solde à payer », « Total à payer », « Filtrer », « Autres moyens », « Voir toutes mes notifications », « Annuler » (profil).

**Laissés** : « Le serveur est injoignable… » et « Réponse inattendue du serveur » dans la fenêtre de paiement et les écrans de paiement d'une commande et d'une table. Le premier texte vient de `components/payment`, que ce lot ne touche pas ; les trois écrans disent la même chose.

## 6. Tests

Aucun test retiré, aucun seuil baissé.

**Ajouté** : `e2e/pouce-client.responsive.spec.ts`, à 390 et 1 440 px, en clair et en sombre. À chaque barre, il vérifie :

- le bouton est dans la moitié basse de l'écran, haut de 48 px au moins, entier à 320 px ;
- il n'y a qu'une barre en bas ;
- en fin de page, aucun texte n'est caché dessous ;
- clavier ouvert, le bouton et le champ restent visibles (profil, inscription, panier).

Un test à part ouvre « Mes billets » avec un billet en attente d'acceptation : la page reste sur « À venir », le QR reste affiché, la pastille est entière à 390, 360 et 320 px, et l'annonce est écrite.

Le panier est vérifié dans `lot12b`, « Inviter à sa table » dans `lot11cb` : ces parcours créent leurs propres données.

**Tests de code adaptés**

| Test | Ancienne valeur | Nouvelle valeur | Raison |
|---|---|---|---|
| `design1b-billets`, `design1e-mes-billets`, `mes-billets-rapide` | onglets « Tous » et « Historique » ; boutons « WhatsApp », « PDF sans QR », « Aide au transfert » sous la carte | onglet « Passés », contraire exact d'« À venir » ; bouton « Plus » et ses lignes | Décisions 1 et 2 |
| `uxb-ecrans` | `title="Filtres"` dans Explorer | dans la feuille partagée, qu'Explorer utilise | Décision 3 |
| `l12e2-plats-du-jour` | boutons « Rechercher » et « Effacer » côte à côte | champ, puce « Plats du jour » et feuille de filtres | Décision 3 |
| `design1b-fiche` | place de 96 px sous la barre ; bouton du panneau au téléphone | place à la hauteur réelle de la barre, au bas du pied de page ; plus de bouton du panneau au téléphone | Décision 6 |
| `mouvement` | 3 boutons d'achat | 2 | Décision 6 |
| `cv11cb-3-statique` | lien WhatsApp du serveur dans un lien | le même lien et le même texte, partagés par un bouton | Décision 7 |
| `cycle9bis-transfert` (R45) | passage automatique sur « Reçus » exigé | aucun passage automatique ; pastille et annonce exigées | Décision de Fallou du 17/12 |
| `helpers/design-files` | — | 2 fichiers nouveaux ajoutés à la liste | — |

**Parcours en navigateur recalés**

| Parcours | Ancien geste | Nouveau geste |
|---|---|---|
| Recette | `/tickets?tab=tous` | `/tickets?tab=historique` (« Passés ») |
| Recette, invitation reçue | « Billets reçus » ouvert d'office | « À venir » reste ouvert, la pastille dit « 1 à accepter », on touche l'onglet |
| Terrain | « Ajouter à mon agenda » sous la carte ; onglet « Historique » | sous « Plus » ; onglet « Passés » |
| Captures, responsive | « Acheter 1 billet (…) » à 390 px | « Acheter (1) », dans la barre |
| `lot12b` | « Premier créneau proposé » | « Première heure possible » ; **ajout** : boutons visibles sans défiler, clavier ouvert compris |
| `lot11cb` | — | **ajout** : une façon principale d'inviter, le reste replié |

`docs/recette-billetterie.md` : trois numéros de ligne avaient bougé (`MenuView.tsx`, et deux dans `recette.spec.ts`), ils sont à jour. Le test `recette-matrice` vérifie tous les autres.

**Contrôle commun modifié** : `e2e/support/responsive-checks.ts` cherche les textes qui se chevauchent. Il comptait un texte passé derrière le pied d'une fenêtre qui défile, donc invisible, comme posé sur le texte de ce pied (« Heure » sous le total du panier). Il ne compare plus que la partie visible quand les deux textes ne sont pas dans la même zone qui défile. Dans une même zone, rien ne change. L'écran a aussi été corrigé : toucher « Autre heure » amène les deux choix au milieu de la feuille.

### Classes `max-lg:` et `min-[…px]:`, sans effet dans ce projet

**Ce lot n'en a utilisé aucune.** Il en retire même six, dans la barre « Acheter » de la fiche événement : `min-[390px]:…` devait mettre le prix et le bouton côte à côte. Elles n'ont jamais agi ; `flex-wrap` les remplace.

Toutes les barres fixes et tous les « Plus » du lot ont été relus : ils se cachent avec `lg:hidden`, et le bouton d'ordinateur se montre avec `hidden lg:…`. Les tests le vérifient à 390 et à 1 440 px : la barre disparaît sur ordinateur, et « Acheter » comme « Payer » n’apparaissent qu’une fois au téléphone.

Il en reste d'anciennes dans un fichier touché par le lot : la fenêtre de recherche (`components/ui/Modal.tsx`), non modifiée ici. D'autres sont dans le calendrier des salles, les listes de réservations et quelques écrans pro.

## 7. Mesures

Run complet 1257 (commit `b8e65d5d77`), téléphone 390 × 844, 4G simulée, processeur ralenti 4 fois. Médiane de 5 passages. Entre parenthèses : le dernier run complet de main (1249).

| Page | Note (seuil 90) | Affichage principal | Sauts de mise en page |
|---|---|---|---|
| Accueil | **99** (99) | 1,96 s | 0 |
| Fiche événement | **99** (100) | 1,82 s | 0 |
| Mes billets | **98** (100) | 0,98 s | 0 |

- **Réaction au toucher**, la plus lente sur 10 : **80 ms** (seuil 200 ms ; main : 128 ms).
- **Sauts de mise en page : 0** sur les trois pages, aux 5 passages.
- La note de « Mes billets » et de la fiche varie d'un passage à l'autre (97 à 100) ; au run rapide 1256, elles étaient à 99 et 100.

**Poids du code envoyé au téléphone** (octets compressés) :

| Page | Main (1249) | Ce lot (1257) | Écart | Budget | Marge |
|---|---|---|---|---|---|
| `/` | 184 379 | 184 465 | +86 | 192 591 | 8 126 |
| `/events/[id]` | 195 711 | 196 904 | +1 193 | 200 991 | 4 087 |
| `/tickets` | 209 241 | 210 068 | +827 | 216 327 | 6 259 |
| `/controller/scanner` | 194 331 | 195 309 | +978 | 200 702 | 5 393 |
| `/billet/hors-ligne` | 184 754 | 184 840 | +86 | 190 972 | 6 132 |
| `/explore` | 200 409 | 201 140 | **+731** | 203 000 | **1 860** |
| `/p/[nom]` | 184 289 | 184 375 | +86 | 200 991 | 16 616 |

Tous les budgets sont tenus ; aucun n'a été relevé.

**Explorer a pris 731 octets.** La feuille de filtres, elle, n'est pas plus lourde : elle a seulement quitté Explorer pour un fichier partagé (`components/ui/FiltersSheet.tsx`). Les 731 octets viennent de la fenêtre commune (`components/ui/Modal.tsx`), qui suit maintenant le clavier du téléphone (`lib/ui/clavier.ts`, décision 5) : toutes les fenêtres en profitent, Explorer compris. Il restait 1 860 octets de marge à Explorer, au lieu de 2 591.

**Après le feu vert de Fallou (run rapide 1258)** : la fenêtre ne charge plus le suivi du clavier qu'à son ouverture. Explorer pèse 200 816 octets (+407 sur main, marge **2 184**). Le comportement est gardé : les 393 contrôles des écrans, dont ceux du clavier ouvert, sont verts. Les 407 octets restants viennent de la feuille de filtres partagée, qui porte aussi le mode « appliquer au toucher » des salles et des tables, et de la place gardée au-dessus du clavier dans la fenêtre commune. La fiche événement passe à 197 598 octets (+694 sur le run 1257, marge 3 393) : le suivi du clavier y forme maintenant un fichier à part, toujours chargé par sa barre.

**Run rapide 7, accordé par Fallou (1259)** : Explorer charge sa feuille de filtres juste après son affichage (`next/dynamic`, comme sa carte et son calendrier) ; elle est prête avant le premier toucher de « Filtres ». Le bouton « Filtres » vit dans `components/ui/FiltersButton.tsx`. Explorer pèse **200 657 octets** (+248 sur main, marge **2 343**). Environ 99 de ces octets sont sur toutes les pages, accueil compris : la place gardée au-dessus du clavier dans la fenêtre commune, que l'en-tête charge partout. Les 149 autres sont propres à Explorer : le fichier du bouton et le chargement de la feuille.

## 8. Runs

| Run | Sorte | Commit | Résultat | Ce qu'il a montré |
|---|---|---|---|---|
| 1251 | rapide 1/6 | `923cc785ae` | rouge | 4 défauts (ci-dessous) |
| 1252 | rapide 2/6 | `34d2a316d7` | rouge | 2 défauts (ci-dessous) |
| 1253 | rapide 3/6 | `7ee15d2baa` | vert | barre du profil sur le champ, vue en images |
| 1254 | rapide 4/6 | `78026d6023` | rouge | nom lu de l'onglet ; 391 contrôles sur 393, mesures 99/99/100 |
| 1255 | complet 1/2 | `d29429902b` | rouge | accessibilité de l'onglet, profil sombre ; 761 tests de bout en bout verts |
| 1256 | rapide 5/6 | `b119dc0bb1` | **vert** | 393 contrôles, captures sombres, recette, mesures 99/99/100 |
| 1257 | complet 2/2 | `b8e65d5d77` | **vert** | tout (détail ci-dessous) |
| 1258 | rapide 6/6 | `d2ed3df9a4` | **vert** | après le feu vert : suivi du clavier chargé à l'ouverture d'une fenêtre ; 393 contrôles, recette, mesures 100/100/100, toucher 104 ms, budgets |
| 1259 | rapide 7, accordé par Fallou | `afe109b1a9` | **vert** | feuille de filtres d'Explorer chargée juste après l'affichage ; 393 contrôles, recette, mesures 99/100/100, toucher 112 ms, budgets |

**Run complet 1257, tout vert** : tests sur base (4 lots), vérification du code, 799 tests de bout en bout et les parcours (fumée, terrain, recette), 393 contrôles des écrans de 320 à 1 440 px en clair et en sombre avec 0 défaut sur 258 pages, mesures et budgets. La note « images encore en chargement après 5 s » revient 61 fois, sur les mêmes 9 pages, au run 1249 de main : elle ne vient pas de ce lot.

**Runs complets : 2/2. Runs rapides : 6/6, plus un 7e accordé par Fallou pour le poids d'Explorer.**

### Ce que les runs ont trouvé, et qui est corrigé

- **1251** : barre du profil trop large à 320 px ; dernière ligne de la page sous la barre d'une table ; « Heure » à moitié cachée sous le pied du panier ; un test qui cherchait mal le QR.
- **1252** : « Enregistrer » hors de l'écran sur ordinateur ; un test gêné par le passage automatique sur « Billets reçus ».
- **1253**, vert, relu en images : sur ordinateur, la barre du profil recouvrait le champ en cours de saisie. Aucun test ne le voyait ; il y en a un maintenant.
- **1254** : espace en trop dans le nom lu de l'onglet « Billets reçus ».
- **1255**, complet : ma correction donnait à l'onglet un nom différent de son texte visible, ce que le contrôle d'accessibilité refuse (38 captures de « Mes billets ») ; le nom vient maintenant du texte. Sur le profil, le bloc gris « Votre année » était moins haut que la carte chargée et poussait le formulaire sous la barre ; il a la bonne hauteur, et un test le vérifie.

Aucun défaut n'est resté rouge deux runs de suite : le nom de l'onglet a eu deux défauts différents, aux runs 1254 et 1255.

## 9. À essayer sur le téléphone

Compte `client` de `docs/essai-local.md` (§ 7).

1. **Mes billets** : touchez « Plus » sous un billet, puis l'onglet « Passés ». Si un billet vous attend, la page reste sur « À venir » et une pastille orange le dit.
2. **Un événement** : ajoutez un billet. « Acheter » est en bas, une seule fois.
3. **Salles de fête, puis Réserver une table** : tapez un nom, ouvrez « Filtres ».
4. **Une salle, puis un restaurant** : touchez le bouton de la barre sans rien choisir. Il vous mène à la date ou à l'heure.
5. **Un restaurant, « Commander »** : ajoutez un plat, ouvrez le panier. Écrivez un mot pour l'établissement : « Commander » reste au-dessus du clavier.
6. **Mon compte** : changez votre prénom, puis « Annuler ».
7. **Créer un compte** (déconnecté) : touchez « Créer mon compte » sans rien remplir.
8. **Notifications**, puis **Portefeuille** : « Filtrer », et les quatre exemples.

## 10. Vu au passage, non touché

Les deux points sont inscrits à `docs/audit-final-intermittents.md`, section « Défauts vus au passage », pour l'audit final.

- Une salle réservée mais pas encore payée affiche « vous pouvez annuler et être remboursé en entier (0 F CFA…) ».
- L'en-tête de « Mes billets » garde trois boutons, dont « Comment marche le transfert ? », aussi présent sous « Plus ».
