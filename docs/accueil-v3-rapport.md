# Accueil v3 — rapport du lot

Branche `design/accueil-v3`, partie de main `cba1767793`. Référence : `docs/design/maquettes/` (`accueil-telephone.dc.html`,
`accueil-ordinateur.dc.html`, `categories-options.dc.html` option 3, `regles-mouvement.md`).

Aucune migration. Rien dans le paiement. Aucun test retiré, aucun seuil baissé, aucun budget JS relevé.

## 1. Ce que montre la page

| Ordre | Section | Règle |
| --- | --- | --- |
| 1 | En-tête | menu et loupe sous 1 024 px ; rubriques et champ de recherche au-delà |
| 2 | À la une | 5 premières mises en avant payées, rotation de 5 s ; aucune : grand bandeau de marque |
| 3 | Aussi à la une | les suivantes, sans doublon ; absente s'il n'y en a pas |
| 4 | Catégories en ronds | catégories d'aujourd'hui, nombre d'événements ; vide : masquée |
| 5 | Plan « Explorer sur la carte » et « Tout explorer » | plan dessiné, aucune carte téléchargée |
| 6 | Cette semaine | 7 prochains jours, 6 au plus, sponsorisés d'abord ; vide : « Prochainement » ; rien : absente |
| 7 | Réserver | Salles de fête, Restaurants et tables : chacune si son service est ouvert |
| 8 | Vous organisez ? / Parrainez vos amis | parrainage seulement si l'offre est réglée |
| 9 | Pied de page, barre du bas (téléphone) | |

Retirés : « Comment ça marche », carte d'installation, cœurs des cartes, vibration.

Les catégories viennent d'une seule fonction, `homeCategories` (`lib/events/home-categories.ts`) : le lot qui les rendra
gérables par le super-administrateur ne changera que celle-ci.

## 2. Les six ajouts

| Ajout | Réalisation |
| --- | --- |
| Halo | couleur de l'affiche lue par le serveur ; fondu de 400 ms ; coupé par « réduire les animations » |
| Wave et Orange Money | logos à côté du prix, avec leurs noms dès 768 px |
| Nombre par catégorie | nombre exact du catalogue |
| Badges vrais | « Ce soir », « Demain » à l'heure du téléphone ; « Dernières places » selon le stock |
| Survol et toucher | l'affiche se soulève, « Réserver » apparaît ; au toucher, léger enfoncement de 150 ms |
| Flèches | au survol et au clavier sur ordinateur ; points orange plein |

## 3. Écarts avec la maquette, et pourquoi

1. **« Ouverture »** : la base n'a pas d'heure d'ouverture des portes. La tuile montre l'heure de début.
2. **« Plus que 40 places »** : le site public ne reçoit pas le nombre exact de places. La pastille dit « Dernières places ».
3. **« Sponsorisé »** est écrit sous chaque carte payée : règle du lot 13b.
4. **Mentions légales** ajoutées au pied de page : obligatoires.
5. **Logo officiel** gardé à la place du V simplifié ; la cloche garde son nombre à la place du point.
6. **Boutons de 40 px portés à 44 px**, textes de 11 px portés à 12 px : accessibilité.
7. **Catégories** : les quatre d'aujourd'hui ; Humour, Sports, Théâtre et Conférences n'existent pas encore.
8. **Photos** : toutes les photos affichées sont des images générées par IA, fournies par Fallou (§ 7).
9. **Pied de page au téléphone** : avec « Mentions légales », « © Event Village » passe sur une seconde ligne (trois lignes à
   360 px et moins). Accepté par Fallou ; aligné à gauche, même rythme que les liens (44 px).
10. **Icône de thème** : l'icône animée du lot « Thème animation » (soleil en clair, lune en
   sombre). Les maquettes montrent une lune dans les deux thèmes. Gardée, décision de Fallou.

## 4. Tests adaptés (ancienne → nouvelle valeur)

| Test | Avant | Maintenant |
| --- | --- | --- |
| `design2c-accueil` · affiche | entière au téléphone, rognée sur ordinateur | entière à toutes les largeurs |
| `design2c-accueil` · compte à rebours | à moins de 48 h dans le héros | « Ce samedi · dans 3 jours », calcul vérifié ; le compte à rebours des cartes reste vérifié |
| `design2c-accueil` · flèches | 44 px, absentes sous 1 024 px | 48 px, atteintes au clavier partout |
| `design2c-accueil` · ordre | ordre du 2c | ordre du 16/12, chaque section une seule fois |
| `design2c-accueil` · « Comment ça marche », installation, vibration | présents sur la page | textes et composants toujours vérifiés ; absents de la page |
| `design2c-accueil` · organisateurs | photo et bouton en dégradé | carte compacte, aucun dégradé |
| `design2c-accueil` · parrainage | taux lus en base et affichés | aucun taux affiché ; carte absente sans offre réglée |
| `design2c-accueil` · image prioritaire | première catégorie et première porte | première affiche, ou photo du bandeau de marque, et elle seule |
| `design2c-accueil` · recherche | champ de 512 px au plus | 360 px au plus sur les pages publiques ; thème de retour dès 1 280 px |
| `design2c-accueil` · portes | petites en 4:5, deux par rangée | pleine largeur en 16:9, une par rangée |
| `accueil-b` · conteneur | `space-y-12` | `ev-accueil`, aucune marge `space-y` |
| `accueil-b` · rotation | point qui se remplit en 5 s | animation invisible de 5 s, point plein ; mêmes pauses |
| `accueil-b` · annonce | `byUser && live` | même règle ; en plus, choisir une vue arrête la rotation |
| `design1b-catalogue` · dégradé | 1 bouton, 4 fichiers lus | 0 bouton, tous les fichiers de l'accueil lus |
| `design1e-navigation` · compte | `gap-2 py-0.5 pl-0.5 pr-3` | `ev-compte-large justify-center` ; espaces pro inchangés |
| `l12e2-plats-du-jour` · pastille | corail, texte blanc, trois ondes | orange de la marque, texte sombre (contraste calculé), immobile |
| `l13b-ecrans` · « Sponsorisé » | `FeaturedList` | `PosterCard`, partagé par les deux rangées, plus un test sur chacune |
| `lfin-finitions` · catégories | classes et lien dans la rangée | liste calculée par `homeCategories` |
| `llegala-statique` · pied de page | Sortir, Services, Mon compte | Sortir, Réserver, Professionnels, Aide ; liens légaux gardés au téléphone |
| `decouverte-ecrans` | lien de catégorie dans la rangée | lien dans `homeCategories` ; `listSponsored` passé à la liste |
| `e2e/lot2c-mise-en-avant` | 7 mises en avant, 4 vues | sans puis avec mise en avant, 8 vues chacune, flèches et points essayés |
| `e2e/lot12e2` | ondes puis arrêt | aucune animation |
| `e2e/carte-b`, `screens`, `perf` | portes d'entrée | plan « Explorer sur la carte » ; bandeau de marque comme premier contenu |

Nouveau : `tests/schema/accueil-v3.test.ts` (semaine, catégories, billets, contrastes clair et sombre, règles de mouvement).

## 5. Runs

Budget : 2 complets, 6 rapides.

| Run | Type | Résultat |
|---|---|---|
| 1224 | rapide 1/6 | Rouge. Verts : toutes les suites citées, budgets JS, mesure mobile (Accueil 99, Fiche 99, Mes billets 99). Rouges : voir ci-dessous |
| 1225 | rapide 2/6 | **Vert**, tous les jobs. Mesure mobile concluante (5 passages) : Accueil 99 (LCP 1,82 s), Fiche 99, Mes billets 100 ; CLS 0 partout |
| 1226 | rapide 3/6 | **Vert** (suites citées, contrôle d'affichage). Captures relues : un défaut trouvé, ci-dessous |
| 1227 | **complet 1/2** | **Vert**, tous les jobs (commit `7b3e15ac00`) : tests 1 à 4, construction, budgets, e2e, affichage de 320 à 1 440 px |
| 1228 | rapide 4/6 | **Vert**, première série de photos (§ 7) : Accueil 99 (LCP 1,96 s), Fiche 99, Mes billets 99 ; CLS 0 |
| 1229 | rapide 5/6 | **Vert**, toutes les photos : Accueil 99 (LCP 1,97 s), Fiche 99, Mes billets 99 ; CLS 0 |
| 1230 | **complet 2/2** | **Vert**, tous les jobs (commit `5ca2db0c22`), version fusionnée : Accueil 99 (LCP 1,96 s), Fiche 99, Mes billets 99 ; CLS 0 ; budgets JS tenus |

**Compte final : 5 runs rapides sur 6, 2 runs complets sur 2.** Feu vert de Fallou le 16/12/2026, captures validées.

Run 1224, causes et corrections :

- lien « Aide » du pied de page large de 30 px : largeur minimale de 44 px ajoutée aux liens du pied de page ;
- initiales du compte en 12 px : passées à 14 px (36 px de rond au téléphone, 32 px à l'ordinateur, inchangés) ;
- bouton du compte large de 38 à 42 px à 1 024 px : 44 px au moins ;
- `cv-poids2`, test 5 : le nom du compte n'était plus dans l'en-tête depuis que le bouton affiche « Mon compte » (maquette).
  Le nom y est de nouveau, pour les lecteurs d'écran seulement ; le test n'est pas modifié ;
- `billet-vignette-hors-ligne` (Mes billets, sombre) : clic expiré, bouton remplacé pendant le clic. Page non touchée par ce
  lot : à surveiller au run suivant.

Trouvé en local avant le run suivant : sous 1 024 px, les flèches masquées (gardées pour le clavier et les lecteurs d'écran)
étaient réduites à 1 px. Elles gardent maintenant leurs 48 px, découpées tant qu'elles n'ont pas le focus.

Après lecture des captures du run 1225 :

- « Réserver » manquait sur une partie des captures : la spec tournait avec salles et tables fermées. Elle les ouvre
  maintenant, exige toutes les sections de la page, puis les referme et attend que l'accueil en cache soit à jour ;
- 10 mises en avant au lieu de 9 : « Aussi à la une » montre 5 cartes, comme la maquette ;
- barre du bas photographiée en bas de la page, non au milieu ;
- pied de page au téléphone : espacement régulier, plus près des cartes, comme la maquette.

Après lecture des captures du run 1226 :

- à partir de 1 024 px, services ouverts, « Commandes » s'ajoute aux rubriques : la phrase « Artiste, lieu, salle… » sortait de
  sa pastille. Les cinq rubriques sont resserrées et la phrase tient en entier de 1 024 à 1 440 px. La spec le vérifie ;
- « Commandes » n'est pas dans la maquette : l'entrée existait déjà et n'apparaît que si un service est ouvert.

Mesure mobile du run 1227 (médiane de 5 passages, concluante) :

| Page | Score | LCP | CLS |
|---|---|---|---|
| Accueil | 100 | 1,81 s | 0 |
| Fiche événement | 99 | 2,11 s | 0 |
| Mes billets | 100 | 0,99 s | 0 |

Budgets JS, aucun relevé : accueil 183 485 octets sur 192 591 ; `/tickets` 208 353 sur 216 327 ; `/explore` 198 375 sur 203 000.

## 6. Captures à côté des maquettes (run 1229, avec les photos du § 7)

Titres et affiches : données de test.

Téléphone, 390 px :

![390 px, avec mise en avant](design/captures/accueil-v3/accueil-v3-390-avec.jpg)
![390 px, sans mise en avant](design/captures/accueil-v3/accueil-v3-390-sans.jpg)

Ordinateur, 1 440 px :

![1 440 px, avec mise en avant](design/captures/accueil-v3/accueil-v3-1440-avec.jpg)
![1 440 px, sans mise en avant](design/captures/accueil-v3/accueil-v3-1440-sans.jpg)

## 7. Photos fournies par Fallou (images générées par IA)

Sept photos, en deux envois le 16/12 :

- quatre ronds (Musique, Festivals, Gastronomie, Réceptions) : carrés de 400 px au plus, 26 à 39 Ko (2 à 7 Ko servis en AVIF) ;
- bandeau de marque, Salles de fête, Restaurants et tables : version portrait recadrée sous 640 px, version paysage au-dessus
  (`<picture>`). Fichiers WebP de 71 à 219 Ko ; 40 Ko au plus servis au téléphone, bandeau compris ;
- le premier bandeau reçu (3:2) est remplacé par le second, en vrai 16:9 (1 344 × 756), côté gauche libre pour le texte ;
- voile de marque inchangé. Restaurants : cadrage descendu pour que « 3 plats du jour » ne couvre aucun visage ;
- image de partage (`og-image.png`) refaite avec la photo du bandeau : 246 Ko, 300 au plus ;
- crédits : « image générée par IA ». La règle « jamais d'image fabriquée par intelligence artificielle » de `MASTER.md` est
  remplacée par la décision de Fallou.

Tests (`tests/schema/design2c-accueil.test.ts`), ancienne → nouvelle valeur :

- huit JPEG de moins de 400 000 octets → un JPEG en réserve (même seuil) et dix WebP aux poids plus serrés (40 à 250 Ko),
  crédit IA exigé, anciens fichiers retirés, version de téléphone exigée ;
- photo de l'image de partage : `porte-evenements.jpg` → `porte-evenements.webp`.
