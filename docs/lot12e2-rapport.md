# Lot 12e-2 — Plats du jour sur l'accueil, recherche par plat ou produit

**Existant (main a8af8df6f), non refait.** 1) Lot 12a : case « plat du jour » d'un produit et portions par jour (`product_daily_portions`), écran des portions du partenaire. 2) Lot 12b : carte du restaurant avec le bandeau des plats du jour (`DailyBanner`). 3) Aucun plat visible hors de la carte, aucune recherche par plat ou produit, aucune pastille sur les portes de l'accueil.

**Fait.** Accueil : rangée « Plats du jour », placée après « À la une » (photo, « Aujourd'hui », plat, restaurant et ville, prix, « Plus que 3 portions » / « Dernière portion » à 5 ou moins). Elle ne montre que les plats du jour Dakar avec des portions restantes, de restaurants publiés et ouverts aujourd'hui (horaires et fermetures), sans produit réglementé ni en revue ni archivé. La ville du client passe en premier. Elle ne paraît que si le service des commandes ou celui des tables est ouvert et qu'il y a au moins un plat. Pastille corail « 12 plats du jour » / « 1 plat du jour » sur la porte Restaurants, absente à 0 et lue « Restaurants, 12 plats du jour aujourd'hui ». Elle a un liseré de la couleur du fond, un halo corail (variables `--coral` en clair et sombre) et un point blanc qui fait 3 ondes puis s'arrête (aucune onde si les animations sont réduites). Toucher la porte ouvre `/tables?plats=1` : filtre « Plats du jour » actif, rangée des plats en tête puis restaurants qui en servent. Toucher un plat ouvre la carte du restaurant, plat en tête et entouré (« Votre choix · aujourd'hui seulement »). Une seule requête (`lib/orders/daily-dishes.server.ts`), même cache de 60 s que l'accueil. Recherche : Explorer et la recherche de l'accueil trouvent un restaurant par plat ou produit, sans accents ni majuscules (« thieb » → Thiéboudienne), dès 3 lettres, plat nommé sous le restaurant, produits non exposables exclus.

**Aucune migration**, manifeste inchangé. Aucune écriture d'argent, aucune recopie, aucun registre touché.

**Limites.** La recherche porte sur les 5 000 produits les plus récents. Restaurant ouvert aux tables mais pas aux commandes : le plat mène à la fiche du lieu, sans mise en avant.

**Tests.**
- Nouveaux : `tests/schema/l12e2-plats-du-jour.test.ts` (23 cas : pastille absente, au singulier, compte exact, onde finie, sans animation si réduites, filtre au toucher, plat épuisé ou d'hier absent, recherche sans accents, produit non exposable, une requête), `tests/parcours/l12e2-plats-du-jour.test.ts`, `e2e/lot12e2.responsive.spec.ts`.
- Modifiés : `tests/schema/accueil-b.test.ts` (clé du cache des services `v1` → `v2`, qui porte désormais les commandes), `tests/helpers/design-files.ts` (+3 fichiers). Aucun test retiré ni affaibli.

**Runs.**
- Rapide 1088 rouge : texte pour lecteurs d'écran de la dernière carte qui élargissait l'accueil au téléphone, et ondes attendues alors que le projet e2e réduit les animations. Tous deux corrigés.
- Ciblé 1089, en plus de ce que demandait la consigne : « Effacer » recouvrait « Rechercher » à 390 px avec un filtre actif (défaut déjà présent). Corrigé.
- Complet 1090 (d73f0b7b8) **vert** : 729/729 suites, e2e, responsive, poids, aucune erreur 418. Mesure mobile au seuil, médianes 90/90/90 : accueil [88 88 90 92 91], fiche [89 90 87 92 91], mes billets [93 90 89 88 90]. CLS 0.

**Budgets (non relevés).** Accueil 185 818 / 192 591 (+478 octets), `/explore` 195 313 / 203 000, `/events/[id]` 192 746 / 200 991, `/tickets` 208 343 / 216 327.

**Trois idées.** 1) « Prévenez-moi » sur un plat épuisé : SMS au client le lendemain si le plat revient. 2) Heure de service sur la carte (« Servi de 12 h à 15 h »). 3) Bouton « Commander » direct sur la carte du plat, panier prérempli.

**À essayer, Fallou.** Sur dev, ouvre d'abord le service des commandes ou celui des tables (sinon ni rangée ni pastille), puis donne des portions pour aujourd'hui à un plat du jour d'un restaurant publié et ouvert : après une minute au plus, l'accueil montre la rangée et la pastille corail sur « Restaurants ». Touche la pastille, puis un plat (il doit être mis en avant sur la carte), et cherche « thieb » ou le nom du plat dans Explorer.
