# Page d'accueil — état des lieux et propositions (lecture seule)

- **Date** : 28/11/2026. **Branche** : `etat/accueil`, partie de `main` à `e916d008c` (avis phase 2 fusionné). Aucune
  modification du code, aucun test, aucune construction, aucun run de CI, aucun appel à un projet distant.
- **Sources** : le code de `main` (chemins cités `fichier:ligne`), les captures et mesures publiées sur la branche
  `ci-results` (lues en fichiers bruts sur GitHub), les rapports `docs/design-1b-rapport.md`, `docs/design/direction.md`,
  `docs/design/stitch/charte-faciloop.md`, `docs/next16-rapport.md` (branche `deps/next16`), et la maquette Stitch de
  Fallou.
- **La maquette** : la consigne ne donnait pas son chemin (« MAQUETTE_CHEMIN »). J'ai pris
  `Documents/sauvegarde-event-village/maquettes/accueil-stitch.png` (370 × 1 600, téléphone, thème sombre). C'est
  **le même fichier** (même empreinte sha256 `694f2e40…`) que `docs/design/stitch/accueil-mobile.png`, déjà versé dans le
  dépôt le 17/11 (3e7944ccd), avec sa version ordinateur `docs/design/stitch/landing-desktop.html`. Si Fallou pensait à
  une autre image, la section 3 est à refaire.

---

## À lire en premier

### Verdict franc sur la page actuelle

**Solide dessous, pas encore désirable dessus.** La page est honnête, rapide et sans saut visible, mais elle ressemble à
un catalogue bien rangé, pas à une vitrine qui donne envie.

- **Ce qui est déjà au niveau professionnel** :
  - vitesse : affichage principal en 1,07 s, score mobile 95 au dernier run valable (834) ;
  - aucune promesse inventée : chaque nombre est un compte réel, les badges « En cours » et « Dernières places » sont
    vrais ;
  - un seul format de prix (« Dès 25 000 F CFA ») et de date (« dim. 6 déc. · 20:00 ») ;
  - cartes d'affiche soignées, thème sombre réussi, états vides et pannes prévus partout.
- **Ce qui fait amateur** :
  1. **Le premier écran du téléphone est un formulaire, pas une envie.** À 390 px, on voit un titre, un paragraphe, une
     recherche et quatre puces ; la première affiche commence sous la ligne de flottaison.
  2. **Sur ordinateur, la moitié droite du premier écran est vide**, et il y a **deux champs de recherche** (en-tête
     et accroche).
  3. **Une suite de rangées identiques** : « Cette semaine », « Gratuits », puis jusqu'à quatre rangées « Par catégorie »,
     toutes avec les mêmes cartes, les mêmes titres et la même taille. La page est longue sans rythme.
  4. **Les services sont invisibles.** Restaurants, tables et commandes n'apparaissent nulle part sur l'accueil ; les
     salles n'ont qu'un encadré tout en bas. On croit à une simple billetterie.
  5. **Des mots qui inquiètent ou n'ont pas de sens pour un client** : « En direct » sous le titre d'une section (c'est
     l'état de la connexion), « QR code dynamique », « Avis » pour les notifications, « Porte-feuille » coupé en deux
     lignes, « Ticketing » et « SamirPay » dans le titre et la description de la page.
  6. **Une promesse inexacte** : « Fonds versés sur votre compte après l'événement ». En réalité l'organisatrice
     **demande un retrait** (minimum 5 000 F, frais 1 %).
  7. **Aucune page légale ni contact** : pas de conditions de vente, de confidentialité ni de lien « Aide et contact »
     dans le pied de page, alors qu'on encaisse de l'argent. C'est le premier signal de méfiance d'un acheteur prudent.

### Version conseillée : B « Vitrine guidée »

L'ordre, sur téléphone : **bandeau rotatif** (position prioritaire payante du 13b, sinon « À la une » de l'équipe) →
**recherche et quatre portes d'entrée** (Sorties, Restaurants, Salles, Gratuit) → **« Ce soir » / « Ce week-end »** →
**confiance** (Wave et Orange Money, billet même sans réseau, remboursement si annulation) → « Près de chez vous » →
**plats du jour** (12e-2) → **salles pour vos fêtes** → **comment ça marche** en 3 étapes → parrainage → organisatrices →
**pied de page complet**. Détail section 5.2, et pourquoi pas A ou C section 5.1.

Deux règles de forme qui changent tout :
- **l'affiche est montrée entière, jamais rognée** (une affiche porte déjà son texte : la maquette Stitch, qui pose un
  titre sur une photo plein cadre, n'est pas applicable telle quelle à nos affiches) ;
- **une seule section vit et bouge** (le bandeau) ; le reste est calme, préparé par le serveur, sans JavaScript.

### Découpage conseillé

| Ordre | Lot | Contenu | Poids JavaScript ajouté au premier chargement de `/` |
|---|---|---|---|
| 0 | **poids 2** (en cours) | −30 Ko par route | −30 000 o au moins |
| 1 | **Next 16** (reprise) | montée, sans toucher à l'accueil | +28 428 o |
| 2 | **Accueil A** « textes et confiance » | textes, bande de confiance, pied de page et pages légales, barre du bas, titre de la page | 0 |
| 3 | **Accueil B** « nouvel ordre » | bandeau (sélection gratuite « À la une »), portes d'entrée, « Ce soir / Ce week-end », salles, ordre B | ≈ +1,5 à 2,5 Ko (le bandeau seul) |
| 4 | **12e-2** | plats du jour sur l'accueil et recherche par plat | 0 (section serveur) |
| 5 | **13b** (après le lancement, comme le conseillait l'état des lieux du lot 13) | bandeau payant : acceptation, paiement, rotation équitable, « Sponsorisé » | ≈ 0 (le bandeau existe déjà) |

Pourquoi cet ordre : poids 2 travaille sur l'accueil en ce moment ; Next 16 compare ses captures à celles du run 834, ce
qu'un nouvel accueil fausserait ; après poids 2 puis Next 16, la marge de `/` serait d'environ **12 Ko**, assez pour
le bandeau. L'accueil A peut partir dès la fusion de poids 2, sans attendre Next 16, car il n'ajoute aucun JavaScript.
Détail section 6.

---

## 1. Ce qui existe aujourd'hui

### 1.1 Fonctionnement général

- `app/page.tsx` est un **composant serveur** régénéré au plus toutes les 60 s (`revalidate = 60`, `app/page.tsx:37`).
  Le HTML est le même pour tous : aucune session, aucune ville, aucun panier.
- Les données viennent de `loadHomeData()` (`app/_accueil/data.server.ts:89-116`), en cache 60 s (`unstable_cache`) :
  - catalogue public (`cachedCatalogEvents`, obligatoire : sa panne est levée, Next garde alors la dernière page
    réussie) ;
  - sélection « À la une » du Superadmin (`listHomeFeatured(10)`), sinon les plus vendus des 7 derniers jours
    (`getPopularEvents`), sinon les prochains événements ;
  - offre de parrainage (`referral_config`, ligne active client → client) ;
  - interrupteur des salles (`getFeatureFlags().halls`).
  Les quatre dernières lectures sont facultatives : une panne retire seulement la partie concernée.
- Les sections du catalogue sont calculées par une fonction pure, `homeSections()` (`lib/events/catalog-home.ts:56-71`).
- Les parties personnelles ou vivantes sont des **îlots chargés dans le navigateur** : message d'accès refusé, temps
  réel, « En ce moment », badges « En cours », cœurs des favoris, « Près de chez vous », carte.
- Sections sous le premier écran : `content-visibility: auto` (`.ev-offscreen`, `app/globals.css:587-590`), ni mises en
  page ni peintes tant qu'elles sont loin.

### 1.2 Section par section, de haut en bas

| # | Section | Ce qu'elle montre | Données (fichier) | Serveur ou navigateur | État vide | Chargement |
|---|---|---|---|---|---|---|
| 0 | Accès refusé | Bandeau orange (« Cet espace est réservé aux administrateurs. »…) quand le middleware renvoie vers `/?error=…` | `components/layout/AccessNotice.tsx`, textes `lib/auth/access-errors.ts:7-13` | navigateur (lit l'adresse) | rien | rien, puis le bandeau apparaît et **pousse la page** (repli `null`) |
| 1 | Accroche | Titre « Vos prochaines sorties au Sénégal », paragraphe, recherche (« Artiste, lieu, organisateur… » + « Rechercher »), 4 puces : Aujourd'hui, Ce week-end, Cette semaine, Gratuit | texte fixe, `app/page.tsx:108-148` | serveur, formulaire sans JavaScript (`next/form` vers `/explore`) | — | — |
| 2 | En ce moment | Jusqu'à 12 événements en cours ou qui commencent dans les 12 h ; la rangée n'apparaît que s'il y en a un en cours | `homeSections().liveCandidates` ; `app/_accueil/LiveNow.tsx` | serveur, puis affinée dans le navigateur à la bonne minute | section absente | — (une rangée absente du HTML n'est jamais insérée au chargement, pour éviter un saut de ≈ 540 px) |
| 3 | À la une / Populaires / Prochainement | Jusqu'à 10 cartes (9 sur ordinateur), la première plus grande ; titre selon la source ; indicateur « En direct » ; « Tout voir » | `data.server.ts:96-106` ; `app/_accueil/sections.tsx:96-116` ; `app/_accueil/HomeLive.tsx` | serveur ; « En direct » et rafraîchissement au plus une fois par minute dans le navigateur (abonnement à `public_event_state`, ouvert une fois la page chargée) | « À l'affiche » + « Aucun événement à l'affiche pour le moment » | — |
| 4 | Cette semaine | 6 cartes au plus, « Tout voir (n) » | `homeSections().week` | serveur | section absente | — |
| 5 | Gratuits | 8 cartes au plus | `homeSections().free` | serveur | section absente | — |
| 6 | Par catégorie | Puces avec compte, puis une rangée de 4 cartes par catégorie (4 catégories : « Concerts & Musique », « Festivals », « Gastronomie & Tables », « Salles & Réceptions ») | `homeSections().byCategory`, `lib/constants/event-categories.ts` | serveur | section absente | — |
| 7 | Près de chez vous | Choix de la ville (profil, sinon gardée sur le téléphone), 8 événements de cette ville | `app/_accueil/HomeNearby.tsx` → `components/events/HomeDiscovery.tsx` ; lecture `readCatalog('proches')` | navigateur, chargé quand la section approche (400 px) ou une fois la page au repos | « Choisissez votre ville » ; « Aucun événement à venir à {ville} » + « Voir tous les événements » ; panne : « Impossible d'afficher les événements de {ville} » + Réessayer | squelette à la taille de la section |
| 8 | Partout au Sénégal | Aperçu de carte (Leaflet, tuiles Stadia) et « Ouvrir la carte » ; « {n} événements à venir sur la carte du Sénégal. » | `components/events/HomeSenegalMap.tsx`, code chargé à l'apparition (≈ 3,4 Ko) | navigateur | « Aucun événement à venir sur la carte pour le moment. » ; panne : l'aperçu disparaît, le bouton reste | place grise réservée (224 px, 288 px dès 640 px) |
| 9 | Comment ça marche | 3 encadrés : « Wave et Orange Money », « QR code dynamique », « Remboursement automatique » | texte fixe, `app/page.tsx:41-45` | serveur | — | — |
| 10 | Parrainage | « Parrainez vos proches », taux et durée lus en base, bouton « Obtenir mon lien » → `/wallet` | `referral_config` | serveur | bloc absent sans ligne active | — |
| 11 | Organisateurs (+ salles) | « Espace organisateur », 3 points, **seul grand bouton en dégradé** « Devenir partenaire » ; à côté, si les salles sont ouvertes : « Une salle pour votre réception ? » + « Voir les salles » | texte fixe, `app/page.tsx:47-51`, `:302-346` | serveur | encadré des salles absent si fermé | — |
| 12 | Pied de page | « Event Village », une phrase, liens Explorer, Mes billets, Salles (si ouvert), Devenir partenaire ; « Event Village, 2026. Tous droits réservés. » | `app/page.tsx:349-377` | serveur | — | — |

**Téléphone et ordinateur.**
- Les rangées défilent au doigt sur téléphone (CSS seul, `scroll-snap`), et deviennent des grilles de 3 colonnes dès
  640 px, puis de 4 dès 1 024 px.
- « À la une » : sur ordinateur, la première carte occupe 2 colonnes et 2 lignes.
- La carte d'événement (`components/events/EventCard.tsx`) est la même partout : affiche 4:5 montrée entière sur sa
  couleur, catégorie, titre, date, lieu, badge de stock, prix dans une pastille orange, cœur des favoris.

### 1.3 Textes affichés : ce qui ne va pas

| Texte | Où | Problème | Proposition |
|---|---|---|---|
| « En direct » (point vert) sous le titre « Populaires » | `HomeLive.tsx`, `components/ui/LiveIndicator` | c'est l'état de la connexion temps réel ; un client lit « événement en direct » ou ne comprend pas | retirer de l'accueil (le rafraîchissement reste, invisible) |
| « QR code dynamique » / « Un code renouvelé en continu : une capture d'écran ne passe pas l'entrée. » | `app/page.tsx:43` | mot technique ; « en continu » est flou (c'est toutes les 20 s, guide 07.3) | « Billet protégé » / « Votre code change toutes les 20 secondes : une capture d'écran ne passe pas. » |
| « Remboursement automatique » / « Événement annulé : les billets payés en ligne sont remboursés. » | `app/page.tsx:44` | **vrai** (guide 08.7 : prix + frais de service, versés au compte qui a payé), mais peut sous-entendre « tout de suite » ; le guichet est exclu | garder, préciser : « … remboursés en entier, frais compris, sur le compte qui a payé. » |
| « Fonds versés sur votre compte après l'événement » | `app/page.tsx:50` | **inexact** : l'argent devient disponible, puis l'organisatrice **demande un retrait** Wave ou Orange Money (minimum 5 000 F, frais 1 %, guide 08.16) | « Retirez vos recettes sur Wave ou Orange Money quand elles sont disponibles. » |
| « Partagez votre lien de parrainage : vous recevez 5 % de la part d'Event Village sur les achats en ligne de vos filleuls… » | `app/page.tsx:285-292` | **juste sur le fond** : la commission est un pourcentage du revenu net d'Event Village sur chaque paiement en ligne réussi du filleul, tous services confondus, pendant N mois depuis son inscription (`calculate_referral_commissions`, `20261130000005_l12a_paiement.sql:429-534`). Mais « de la part d'Event Village » se lit aussi « 5 % offerts par Event Village », donc « 5 % du prix ». La commission est aussi versée **après** l'événement (en attente jusqu'à sa date) et réduite en cas de remboursement | « Vous recevez 5 % de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant 12 mois. » (5.2, section 9) |
| « Obtenir mon lien » → `/wallet` | `app/page.tsx:302` | page réservée aux connectés : un visiteur arrive sur la connexion sans explication | visiteur : « Créer mon compte et obtenir mon lien » ; connecté : « Copier mon lien » |
| « Espace organisateur » + « Devenir partenaire » | `app/page.tsx:305-321` | deux mots pour la même personne ; « partenaire » est flou pour une organisatrice | titre « Vous organisez des événements ? », bouton « Vendre mes billets » (question Q11) |
| « Concerts & Musique », « Gastronomie & Tables », « Salles & Réceptions » | `lib/constants/event-categories.ts` | « & » au lieu de « et » | « Concerts et musique », etc. (touche aussi Explorer) |
| Prix sans vente ouverte : « Billetterie Bientôt en vente » | `lib/events/catalog-display.ts:37` | « Billetterie » en tête ne dit rien | « Bientôt en vente » seul |
| Recherche : « Artiste, lieu, org » | capture 390 px | texte d'aide coupé | « Artiste, lieu… » ou bouton loupe seul sur téléphone |
| Barre du bas : « Avis » | `AppLayout.tsx:367` | pour le public, « avis » veut dire « opinion » | « Alertes » (question Q3) |
| Barre du bas : « Porte-feuille » | `AppLayout.tsx:369` (césure `Porte­feuille`) | coupé sur deux lignes à 390 px, écrit avec un trait d'union | libellé court sur une ligne (« Gains » ou « Argent », question Q4) |
| Titre de l'onglet : « Event Village — Plateforme Événementielle, Ticketing & Réservations » | `app/layout.tsx:30` | anglais (« Ticketing »), majuscules inutiles | « Event Village — Sorties, billets, restaurants et salles au Sénégal » |
| Description : « Découvrez les meilleurs événements… Réservation en ligne sécurisée avec SamirPay (Wave / Orange Money). » | `app/layout.tsx:32` | « les meilleurs » invérifiable ; « SamirPay » est un prestataire inconnu du public ; parle de restaurants absents de l'accueil | « Trouvez vos sorties au Sénégal, payez avec Wave ou Orange Money, recevez votre billet dans votre téléphone. » |
| Manifeste : « EventVillage », « B2C & B2B — Événements, Ticketing, Réservations » | `public/manifest.json:4-5` | anglais et jargon, visible à l'installation | « Event Village » ; « Sorties, billets et réservations au Sénégal » |
| Bouton du compte, ordinateur, visiteur : « Mon compte » | `AccountMenu.tsx:90-92` | un visiteur n'a pas de compte | « Se connecter » |

**Formats.** Prix (`formatFcfa` : « 15 000 F CFA », espaces insécables) et dates (`cardWhen` : « sam. 21 nov. · 20:00 »)
sont **cohérents** sur toute la page. Seule la maquette Stitch utilise « 15.000 FCFA » : à ne pas reprendre.

**Promesses invérifiables** : aucune dans le corps de la page ; seulement « les meilleurs événements » dans la
description de la page (ci-dessus).

**Valeurs inventées par défaut** : quand un champ manque, `formatCatalogEvent()` met des valeurs qui ne viennent pas de
l'événement (`lib/events/catalog.server.ts:235`, `:260`, `:263`) :
- l'heure « 20:00 » ;
- le lieu « Dakar, Sénégal » ;
- la ville « DAKAR ».
Une carte peut donc afficher une heure ou une ville fausses. C'est rare (les champs sont normalement obligatoires), mais
c'est contraire à la règle « aucune promesse fausse ». Mieux vaut n'afficher que la date.

### 1.4 Barre du haut et barre du bas selon le rôle

Fichiers : `components/layout/AppLayout.tsx` (en-tête `:505-586`, barre du bas `:595`), `BottomNav.tsx`, `DesktopNav.tsx`,
`AccountMenu.tsx`, `PushMenu.tsx`.

**Le rôle n'est connu que dans le navigateur** (`AuthProvider` → `/api/auth/me`). Le HTML du serveur montre toujours
l'état « visiteur », puis les barres changent quand le profil arrive.
- Téléphone : l'icône « Se connecter » devient l'avatar, à taille égale, donc sans saut.
- Ordinateur : « Mon compte » devient l'avatar et le nom, plus large. La recherche de l'en-tête rétrécit.
- Contrôleur : le bouton « Scanner » apparaît (dès 640 px). La recherche rétrécit.

**En-tête** (le même pour tous sur « / ») :
- téléphone : menu, symbole, cloche, bascule clair/sombre, compte ;
- de 640 à 1 023 px : s'y ajoutent le nom « Event Village », la recherche et le bouton « Scanner » (contrôleur) ;
- dès 1 024 px : les rubriques « Accueil », « Explorer », « Mes billets », « Commandes » (si un service est ouvert) et
  « Portefeuille » remplacent le menu ;
- la recherche est masquée de 1 024 à 1 279 px, puis revient ;
- sur ordinateur, la bascule du thème passe dans le menu du compte.

> **La bascule clair/sombre existe déjà** (`components/ui/ThemeToggle.tsx`, cookie `ev-theme`, posée avant l'affichage,
> aucun flash). Elle est dans l'en-tête du téléphone et dans le menu du compte sur ordinateur. Il ne reste qu'à
> décider de sa place sur ordinateur (aujourd'hui cachée dans un menu).

**Barre du bas** (téléphone et tablette, sous 1 024 px) :

| Rôle | Onglets |
|---|---|
| Visiteur, client, livreur, organisatrice, admin (sans rôle contrôleur) | Accueil · Explorer · Billets · Avis · Porte-feuille |
| Contrôleur (scanner ouvert) | Accueil · Explorer · Scanner · Billets · Profil |

**Ce qui change selon le rôle, dans le menu « Espaces métier »** (menu du téléphone et menu du compte) :

| Rôle | Entrée |
|---|---|
| Visiteur, client | « Devenir partenaire » |
| Livreur | « Mes livraisons » (si les commandes sont ouvertes) |
| Organisatrice | « Espace partenaire » |
| Contrôleur | « Scanner les billets » |
| Admin | les entrées de l'administration, selon ses droits |

Constats :
- **Un visiteur voit « Billets » et « Porte-feuille »**, deux pages qui demandent une connexion. Il ne voit ni les
  restaurants ni les salles : ils sont dans le menu, section « Services et espaces ».
- **Les favoris n'ont aucun lien** dans les barres ni dans les menus. On ne les trouve que depuis la page Profil
  (`app/profile/page.tsx:186-192`).
- **Aucun sélecteur de ville ni de langue dans les barres.** La ville se choisit seulement dans « Près de chez vous ».
- **Aucun bouton d'installation de l'application.** Le manifeste et le service worker existent, mais aucun code ne
  reçoit l'événement `beforeinstallprompt`.
- **Aucun pied de page global.** Celui de l'accueil n'a ni conditions de vente, ni confidentialité, ni contact.
  - Aucune route pour les conditions, la confidentialité ou les mentions légales n'existe sous `app/`.
  - `app/aide` existe, mais n'est liée que depuis la connexion et le tableau de bord de l'organisatrice.

---

## 2. Captures actuelles de l'accueil

**Le dernier run complet de `main` est le 852** (`e916d008c`, le code de cette branche).
- Build, e2e, captures et responsive sont verts.
- Il est rouge seulement à la mesure mobile, déclarée « faussée, à relancer » : la machine était trop rapide, avec un
  ralentissement de ×6,4, au-delà de ×6.
- Une 2e tentative était en file d'attente à 23:25.
- Les captures de ce run sont donc **valables**. Les mesures de vitesse sont prises au run 834, le dernier mesuré
  normalement (section 4).

Base des fichiers bruts :
`https://raw.githubusercontent.com/fallouu-mn/event-village/ci-results/runs/852-46196828237/`

| Écran | Chemin | Taille |
|---|---|---|
| Téléphone, clair | `captures/accueil__mobile__clair.png` | 390 × 844 (×2) |
| Téléphone, sombre | `captures/accueil__mobile__sombre.png` | 390 × 844 (×2) |
| Ordinateur, clair | `captures/accueil__ordinateur__clair.png` | 1 440 × 900 |
| Ordinateur, sombre | `captures/accueil__ordinateur__sombre.png` | 1 440 × 900 |
| Défilé jusqu'à « Près de chez vous » | `captures/accueil-ville__{mobile,ordinateur}__{clair,sombre}.png` | idem |
| Badge « Dernières places » | `captures/accueil-dernieres-places__…` | idem |
| Accès refusé | `captures/accueil-acces-refuse__…` | idem |
| Responsive | `captures-responsive/accueil__{360,768,1440}__{clair,sombre}.jpg` | 360 × 800, 768, 1 440 × 900 |
| Carte, comment ça marche, parrainage | `captures-responsive/cb-accueil-apercu__{360,1440}__{clair,sombre}.jpg` | idem |
| Design 1e | `captures-responsive/d1e-accueil__{360,1024,1440}__…` | idem |

Toutes ces captures montrent le **premier écran** ou une position de défilement, jamais la page entière.

Points de vigilance :
- `ci-results` ne garde les captures que de quelques runs ; elles disparaîtront.
- Les 24 captures de référence du run 834 sont gardées dans
  `Documents/sauvegarde-event-village/next16-captures-reference-run834/`, dont les 4 de l'accueil.

**Ce qu'on voit.**

- **Téléphone, 390 px** : en-tête, puis le titre sur deux lignes, quatre lignes de paragraphe, la recherche (texte
  d'aide coupé : « Artiste, lieu, org »), quatre puces sur deux lignes. Ensuite, à la moitié de l'écran, « Populaires »,
  son texte d'aide et « En direct », puis le haut de deux affiches sous la barre du bas. **Aucune image dans les
  600 premiers pixels.**
- **Ordinateur, 1 440 px** :
  - le texte occupe la moitié gauche, **la moitié droite est blanche** ;
  - la recherche est en double (en-tête et accroche) ;
  - « Populaires » arrive au bas de l'écran, avec trois affiches coupées.
- **Sombre** : soigné, mêmes défauts de mise en page.
- **Plus bas** :
  - « Près de chez vous » avec un grand menu déroulant « Votre ville » ;
  - « Partout au Sénégal » : dans la CI, la carte est **grise avec cinq points**, car les tuiles ne se chargent pas en
    CI ; la production, elle, a le fond de carte ;
  - « Comment ça marche » : trois encadrés égaux ;
  - parrainage dans un grand cadre.

**Ce qui fait professionnel** :
- typographie nette, contrastes vérifiés, arrondis réguliers ;
- prix et dates uniformes ;
- affiches entières sur leur couleur ;
- badges vrais ;
- états vides honnêtes ;
- aucun saut visible ;
- thème sombre à la hauteur.

**Ce qui fait amateur** :
- un premier écran tout en texte ;
- la moitié vide sur ordinateur ;
- des rangées toutes pareilles ;
- trois encadrés égaux d'icône + texte (le motif « IA générique ») ;
- « En direct » ;
- « Porte-feuille » coupé ;
- un pied de page sans conditions ni contact ;
- des services cachés ;
- une page très longue sans point d'arrivée.

---

## 3. Comparaison avec la maquette Stitch

La maquette (téléphone, sombre), de haut en bas :
- en-tête « Explorer », ville « DAKAR, SN », recherche, cloche, avatar ;
- grande photo « #1 BILLETTERIE AU SÉNÉGAL » / « EXCLUSIVITÉ », avec le titre, la date, le lieu, « PASSE 3 JOURS DÈS
  15.000 FCFA » et « Réserver un billet » ;
- onglets « Billetterie / Salles Dakar / Traiteurs » ;
- puces « Tous / Concerts / Festivals / Nightlife » avec émojis ;
- « À la une à Dakar », avec deux grandes cartes photo, « Plus que 14 billets ! », « Wave / OM », « Prendre » ;
- « Vous organisez à Dakar ? » / « Explorer » ;
- « Programme Ambassadeur » « Touchez jusqu'à 15 % par billet… » / « Partager » ;
- barre du bas Explorer / Mes Billets / Scanner / Dashboard.

| Élément de la maquette | Chez nous | Verdict |
|---|---|---|
| Grand bandeau en tête | absent | **bonne idée** : c'est le 13b. Mais **pas en photo plein cadre avec texte par-dessus** : nos affiches portent leur propre texte, les rogner les abîme (décision du design 1d). Affiche entière + texte à côté (5.2, section 1). |
| Ville en haut (« Dakar, SN ») | seulement dans « Près de chez vous » | **bonne idée à moitié** : utile, mais l'accueil est un HTML partagé ; filtrer toute la page par ville dans le navigateur ferait sauter la page. Garder la ville dans sa section ; en-tête plus tard (Q9). |
| Onglets de services (Billetterie / Salles / Traiteurs) | absents | **bonne idée** : en portes d'entrée (liens), pas en onglets qui cachent la page (5.2, section 2). |
| Puces de catégories avec émojis | puces de dates sans émojis | **puces oui, émojis non** (charte : icônes SVG). Les puces de dates (« Ce soir », « Ce week-end ») sont plus utiles que les genres. |
| « #1 billetterie au Sénégal », « Exclusivité », « Plus que 14 billets ! », « jusqu'à 15 % » | — | **mauvaise idée** : faux ou invérifiable, interdit par la charte. « Dernières places » existe déjà, vrai et sans nombre. |
| Logos « Wave / OM » sur la carte | absents des cartes | **mauvaise idée sur chaque carte** (bruit répété) ; **bonne idée une fois**, dans la bande de confiance (Q6). |
| Bouton « Prendre » sur la carte | toute la carte est un lien | **inutile** : il double le lien et ajoute une cible ; « Prendre » est vague. |
| Bloc organisateurs « Vous organisez à Dakar ? » | présent (plus complet) | existe déjà ; à resserrer. |
| Bloc ambassadeur | parrainage présent, taux réels | existe déjà, mieux (taux lus en base) ; reprendre le format court de la maquette (une ligne + bouton). |
| Barre du bas avec « Scanner », « Dashboard » | barre par rôle | **mauvaise idée** pour un client ; « Dashboard » est anglais. Notre barre par rôle est juste ; seuls ses libellés sont à revoir. |
| Thème sombre, orange vif, cartes arrondies | identique | existe déjà. |
| Format « 15.000 FCFA » | « 15 000 F CFA » | garder le nôtre. |
| Version ordinateur (`landing-desktop.html`) : « N°1 Billetterie », « 45.000+ », « Wave Pay 0 % Frais », « Boutique Merch » | — | **mauvaise idée** : chiffres inventés, anglais, une boutique qui n'existe pas. |

---

## 4. Poids et vitesse

### 4.1 Aujourd'hui

**Poids JavaScript** (octets gzip, `js-budget.tsv` du run 852) :

| Route | Fichiers | Poids | Budget | Marge |
|---|---|---|---|---|
| `/` | 18 | 215 771 | 226 342 | **10 571** |
| `/events/[id]` | 18 | 225 643 | 233 316 | 7 673 |
| `/explore` | 19 | 226 398 | 235 712 | 9 314 |

**Mesure mobile valable la plus récente** : run 834, du même code à quelques documents près.
- Lighthouse, mobile, 4G lente simulée, processeur ×4 ; médiane de 5 passages.

| Mesure | Accueil | Seuil |
|---|---|---|
| Score | **95** (92 à 98) | ≥ 90 |
| Affichage principal (LCP) | **1,07 s** | < 2,5 s |
| Sauts de mise en page (CLS), Lighthouse | 0,000 | < 0,1 |
| Sauts de mise en page, chargement réel | **0,052** (1 saut, le même à chaque passage, depuis le design 1b) | < 0,1 |
| Temps de blocage (TBT) | 253 ms | — |
| LCP réel (Playwright, « Slow 4G ») | 1,67 s | information |
| Poids transféré | 424,6 Ko | — |

Le run 852 a mesuré entre 81 et 91 ; cette mesure est déclarée faussée.

**L'élément le plus long à s'afficher est un texte** : le paragraphe sous le titre (`section.pt-2 > p.mt-3`).
- C'est pour cela que l'accueil est rapide.
- **Leçon du design 1b** : quand l'affiche de la première carte « À la une » était devenue cet élément, le score est
  tombé de 96 à 86 et le LCP est monté à 2,61 s (`docs/design-1b-rapport.md:269-274`).
- Le futur bandeau risque exactement la même chose (4.2).

**Ce qui pèse** (rapport Lighthouse de l'accueil, run 834 ; 45 requêtes, 421 Ko) :

| Poste | Requêtes | Poids transféré | Détail |
|---|---|---|---|
| JavaScript | 25 | 238,9 Ko | dont React DOM (`4bd1b696…`, 54,5 Ko, 434 ms de processeur) et le morceau commun `31255…` (46,5 Ko, 495 ms) ; 34 Ko jamais exécutés dans `96140…` |
| Images | 11 | 80,7 Ko | les affiches, déjà réencodées et dimensionnées |
| HTML | 1 | 42,5 Ko | gros pour une page : jusqu'à ≈ 50 cartes, chacune écrite deux fois (HTML + données React) |
| Police | 1 | 27,5 Ko | Plus Jakarta Sans, un seul fichier |
| CSS | 2 | 20,7 Ko | — |

Le processeur travaille 2,7 s (×4) : 0,9 s de JavaScript et 0,9 s « autre », c'est-à-dire surtout l'hydratation de
React.

### 4.2 Ce que coûterait chaque ajout

Estimations d'ordre de grandeur, à mesurer dans le lot. Un composant serveur ne coûte **aucun** octet de JavaScript ;
il alourdit seulement le HTML.

| Ajout | JavaScript au premier chargement | Autre coût | Risque principal |
|---|---|---|---|
| Bandeau rotatif écrit à la main (5 s, pause, flèches, points, réduire les animations) | **+1,5 à 2,5 Ko** (îlot client sans bibliothèque) | 1 affiche prioritaire en plus (≈ 10 à 15 Ko en AVIF) | **le LCP passe du texte à l'affiche** : −5 à −10 points possibles (leçon du 1b) ; parades en 5.5 |
| Même bandeau avec une bibliothèque (Swiper, Embla…) | +8 à 25 Ko | — | interdit par `docs/design/direction.md` § 8 (« ni carrousel ») ; inutile |
| Portes d'entrée (4 liens avec icônes) | 0 | ≈ 1 Ko de HTML | aucun |
| « Ce soir / Ce week-end » en onglets | +0,5 à 1 Ko (bascule) ou **0** (deux liens vers Explorer) | les deux listes dans le HTML (≈ +4 Ko) | saut si les deux listes n'ont pas la même hauteur : hauteur réservée |
| Plats du jour, salles, restaurants (sections serveur sous le premier écran) | 0 | +3 à 6 Ko de HTML chacune ; images en différé | lecture de plus dans le cache de 60 s |
| Mêmes sections chargées au défilement (îlots) | +0,5 Ko chacune (code à part) | une requête au défilement | squelette obligatoire ; sinon saut |
| Bande de confiance | 0 | < 1 Ko | aucun |
| Pied de page complet | 0 | < 1 Ko | aucun |
| Bouton « Installer l'application » | 0 au premier chargement si chargé une fois la page au repos (≈ 1 Ko à part) | — | à montrer au bon moment, jamais en fenêtre surgissante |
| Rangée « Vos favoris » (client connecté) | 0 au premier chargement (îlot à part, ≈ 1 à 2 Ko) | 1 requête connectée | saut si insérée en haut : la mettre sous le premier écran, place réservée |
| **Retrait** de « Par catégorie » (4 rangées → puces seules) et de « En direct » | **−** quelques centaines d'octets | **−8 à −12 Ko de HTML** | aucun ; gain net |

### 4.3 Avant et après Next 16 et poids 2

| Étape | Poids de `/` | Marge |
|---|---|---|
| Aujourd'hui (run 852) | 215 771 | 10 571 |
| + Next 16 seul (webpack, run 845) | 244 169 | **−17 827** (refusé) |
| + poids 2 (objectif −30 000) | ≤ 185 771 | ≥ 40 571 |
| + poids 2 puis Next 16 (+28 428) | ≤ 214 199 | **≥ 12 143** |

Ce que cela permet :
- **Avant Next 16** (après poids 2), tout est possible, mais Next 16 mangerait ensuite la marge prise.
- **Après poids 2 et Next 16**, il reste environ 12 Ko : assez pour le bandeau (2,5 Ko au plus) et les îlots à part,
  à condition de ne rien charger d'autre au premier affichage.
- **Sans poids 2**, Next 16 ne passe pas, et l'accueil n'a que 10,5 Ko de marge.
- Les budgets ne sont jamais relevés (décision du 28/11).
- **La vitesse dépend plus du LCP que du poids.** Next 16 fait déjà perdre 2 points à l'accueil (95 → 93, TBT
  318 ms, `docs/next16-rapport.md:185`). Un bandeau dont l'affiche devient le LCP pourrait le faire passer sous 90.
  C'est le vrai point à surveiller.

---

## 5. Propositions (l'usage avant tout)

### 5.1 Trois versions complètes

Le client du Sénégal arrive surtout du téléphone, souvent depuis un lien WhatsApp, avec une question simple : « Qu'est-ce
qu'il y a ce soir ou ce week-end, et est-ce que je peux payer sans risque ? ». Les trois versions y répondent
différemment.

**Version A — « Billetterie d'abord » (changement léger).** On garde l'ordre actuel, on ajoute le bandeau en tête, la
bande de confiance et le pied de page complet, on retire « Par catégorie ».
- Pour : peu de travail, peu de risque.
- Contre : les services restent cachés, la page reste une suite de rangées.

```
TÉLÉPHONE (A)                        ORDINATEUR (A)
┌──────────────────────────┐         ┌───────────────────────────────────────────────┐
│ Bandeau (1 sur 5)  ◀ ▶ ⏸ │         │ Bandeau : affiche │ titre, date, prix, bouton  │
│ Titre + recherche        │         │ Titre + recherche + puces de dates            │
│ Puces : Ce soir, Week-end│         │ À la une (grille 4)                           │
│ À la une (défile)        │         │ Cette semaine │ Gratuits                      │
│ En ce moment             │         │ Confiance (3 points sur une ligne)            │
│ Cette semaine            │         │ Près de chez vous + carte                     │
│ Gratuits                 │         │ Parrainage │ Organisatrices                   │
│ Confiance                │         │ Pied de page complet                          │
│ Près de chez vous, carte │         └───────────────────────────────────────────────┘
│ Parrainage, organisatrices│
│ Pied de page             │
└──────────────────────────┘
```

**Version B — « Vitrine guidée » (conseillée).** Une page qui raconte dans l'ordre : *voici ce qui se passe* (bandeau),
*cherchez ou choisissez une porte* (sorties, restaurants, salles), *voici ce soir et ce week-end*, *vous pouvez payer
sans crainte*, *près de chez vous*, *à manger*, *pour vos fêtes*, *comment ça marche*, *gagnez avec vos proches*,
*vendez vos billets*.

```
TÉLÉPHONE (B), 390 px                            ORDINATEUR (B), 1 440 px
┌──────────────────────────────┐                 ┌──────────────────────────────────────────────────────┐
│ [en-tête]                    │                 │ [en-tête : rubriques, recherche, cloche, compte]      │
│┌────────────────────────────┐│                 │┌──────────────────────────────┬───────────────────┐ │
││ Sponsorisé        ┌──────┐ ││ 1 BANDEAU       ││ Sponsorisé                    │  ┌─────────────┐  │ │
││ Titre (2 lignes)  │affi- │ ││   hauteur fixe  ││ TITRE DE L'ÉVÉNEMENT          │  │  affiche    │  │ │
││ sam. 6 déc · 20:00│ che  │ ││                 ││ sam. 6 déc. · 20:00 · Dakar   │  │  entière    │  │ │
││ Dès 5 000 F CFA   │ 4:5  │ ││                 ││ Dès 5 000 F CFA               │  │  4:5        │  │ │
││ [Voir l'événement]└──────┘ ││                 ││ [Voir l'événement]            │  └─────────────┘  │ │
││ ● ○ ○ ○ ○      ◀  ⏸  ▶   ││                 ││ ● ○ ○ ○ ○            ◀ ⏸ ▶   │                   │ │
│└────────────────────────────┘│                 │└──────────────────────────────┴───────────────────┘ │
│ [loupe Artiste, lieu, plat…] │ 2 RECHERCHE     │ ┌Sorties┐┌Restaurants┐┌Salles┐┌Gratuit┐            │
│ ┌Sorties┐┌Restos┐┌Salles┐┌Gratuit┐ PORTES    │ Ce soir | Ce week-end                    Tout voir → │
│ Ce soir | Ce week-end        │ 3 ONGLETS       │ [carte][carte][carte][carte]                         │
│ [carte][carte][car…  →       │   (défile)      │ ── Wave · Orange Money │ Billet sans réseau │ Remboursé si annulé ──│
│ ─ Wave et Orange Money ─     │ 4 CONFIANCE     │ Près de chez vous [Dakar ▾]   │  aperçu de carte    │
│ ─ Billet même sans réseau ─  │                 │ [carte][carte][carte]         │                     │
│ ─ Remboursé si annulé ─      │                 │ Plats du jour (12e-2)  [plat][plat][plat][plat]       │
│ Près de chez vous [Dakar ▾]  │ 5               │ Salles pour vos fêtes  [salle][salle][salle]          │
│ [carte][carte]…   Carte →    │                 │ Comment ça marche : 1 Choisissez → 2 Payez → 3 Entrez │
│ Plats du jour [plat][plat]…  │ 6 (12e-2)       │ Parrainage (1 ligne + bouton) │ Organisatrices       │
│ Salles pour vos fêtes […]    │ 7               │ Pied de page : liens, aide, conditions, confidentialité│
│ Comment ça marche 1 → 2 → 3  │ 8               └──────────────────────────────────────────────────────┘
│ Parrainage (1 ligne)         │ 9
│ Vous organisez ? [Vendre…]   │ 10 (dégradé)
│ Pied de page complet         │ 11
│ [barre du bas]               │
└──────────────────────────────┘
```

**Version C — « Agenda d'abord ».** Une bande de jours en tête (« Aujourd'hui · Demain · sam. 6 · dim. 7… »), puis la
liste du jour choisi, la ville, et tout le reste en dessous.
- Pour : très utile pour quelqu'un qui sait qu'il veut sortir.
- Contre : peu d'envie (pas d'image forte en tête), aucune place naturelle pour la position prioritaire payante du
  13b, et une liste vide les jours creux. C'est le rôle d'Explorer, pas de l'accueil.

**Je conseille B**, pour quatre raisons :
- c'est la seule qui montre tout ce que vend la plateforme (sorties, tables, salles, plats) sans le cacher derrière un
  menu ;
- elle donne au bandeau payant une place évidente et méritée ;
- elle place la confiance juste après le premier choix, au moment où l'on se demande « est-ce sûr ? » ;
- elle raccourcit la page : on retire « Par catégorie », « Gratuits » devient une porte et « En ce moment » une étiquette
  du bandeau ou de « Ce soir », sans rien ajouter de lourd.

### 5.2 Version B, section par section : texte exact, action, état vide, chargement

Règles communes à toutes les sections :
- **tout est préparé par le serveur** (cache 60 s, aucun JavaScript), sauf le bandeau (un îlot) et « Près de chez
  vous » (déjà un îlot) ;
- une section sans contenu n'est **pas affichée**, sauf mention contraire ;
- aucune section n'est insérée après le chargement au-dessus de ce qu'on voit.

**1. Bandeau** (13b ; avant le 13b, la sélection gratuite « À la une »)
- Étiquette sur la vue, en texte et pas seulement en couleur :
  - « Sponsorisé » pour une position payée ;
  - « À la une » pour le choix de l'équipe ;
  - « En cours » ajouté si l'événement a commencé.
- Contenu :
  - titre de l'événement (2 lignes au plus) ;
  - « sam. 6 déc. · 20:00 · Dakar » ;
  - prix de la carte (« Dès 5 000 F CFA », « Gratuit », « Bientôt en vente »), badge « Dernières places » s'il est
    vrai ;
  - **affiche entière** sur sa couleur.
- Action principale : **« Voir l'événement »**. Je conseille d'y mettre **le seul bouton en dégradé de la page** : c'est
  l'action qui fait vivre la plateforme (Q12).
- Contrôles :
  - « Événement précédent », « Événement suivant » ;
  - « Mettre en pause » / « Reprendre » ;
  - points « Aller à l'événement 2 sur 5 ».
- Ordre et rotation :
  - 5 vues au plus, 5 s chacune ;
  - **chacune en premier à tour de rôle** : le serveur décale la première vue à chaque régénération de la page (au plus une
    fois par minute) ;
  - aucun tirage dans le navigateur, qui ferait changer l'image principale après l'affichage.
- État vide, en cascade :
  1. événements payés et acceptés ;
  2. sinon la sélection « À la une » ;
  3. sinon les plus demandés des 7 derniers jours, sans étiquette ;
  4. sinon les prochains événements ;
  5. sinon **pas de bandeau** : la section 2 prend sa place avec le titre « Vos prochaines sorties au Sénégal ».
- Chargement : aucun. Les vues sont dans le HTML ; les affiches arrivent en fondu sur leur couleur.

**2. Recherche et portes d'entrée**
- Titre de la page (h1), plus petit qu'aujourd'hui : **« Vos sorties au Sénégal »**.
- Champ :
  - étiquette pour les lecteurs d'écran : « Rechercher une sortie, un lieu ou un plat » ;
  - texte d'aide « Artiste, lieu, plat… » (« plat » seulement après le 12e-2) ;
  - bouton « Rechercher » (sur téléphone, loupe seule, avec son nom pour les lecteurs d'écran).
- Portes, 4 au plus, chacune une icône et un mot ; une porte n'apparaît que si son service est ouvert :

| Porte | Lien |
|---|---|
| « Sorties » | `/explore` |
| « Restaurants » | `/tables` (interrupteur `tables`) |
| « Salles » | `/halls` (interrupteur `halls`) |
| « Gratuit » | `/explore?gratuit=1` |

- État vide : sans service ouvert, les portes deviennent « Sorties », « Gratuit », « Carte ».
- Chargement : aucun.
- Sur ordinateur, la recherche de l'en-tête est masquée sur l'accueil (une seule recherche par écran).

**3. « Ce soir » / « Ce week-end »**
- Titre (h2) : **« Quand sortez-vous ? »**, puis deux onglets : « Ce soir » et « Ce week-end ».
- Définitions :
  - « Ce soir » = en cours maintenant, ou qui commence aujourd'hui à partir de 17:00 et avant 6:00 le lendemain.
    **Nouveau filtre**, à ajouter aussi à Explorer pour que « Tout voir » montre la même liste ;
  - « Ce week-end » = le filtre qui existe (du vendredi 18:00 au lundi 00:00).
- Contenu : 8 cartes au plus, « Tout voir (n) ».
- Onglet ouvert au départ : « Ce soir » s'il a des événements, sinon « Ce week-end ».
- Cette section remplace « En ce moment », « Cette semaine » et « Par catégorie ». Le badge « En cours » reste sur les
  cartes.
- États vides :
  - « Rien de prévu ce soir pour l'instant. » + lien « Voir ce week-end » ;
  - « Rien de prévu ce week-end pour l'instant. » + lien « Voir toutes les sorties » ;
  - les deux vides : la section devient « Prochainement » (6 cartes).
- Chargement : aucun. Les deux listes sont dans le HTML, dans une hauteur réservée.

**4. Bande de confiance** (juste sous le premier choix ; une ligne sur ordinateur, trois lignes sur téléphone)
- « **Payez avec Wave ou Orange Money** » — « Le billet arrive dans Mes billets dès que le paiement est confirmé. »
  (logos déjà dans `public/images/paiement/`, Q6)
- « **Votre billet s'affiche même sans réseau** » — « Ouvrez Mes billets avec du réseau avant de partir : il reste sur
  votre téléphone. » (vrai : guide 07.5, billet enregistré dans sa fenêtre ; la phrase exacte est à relire avec cette
  fenêtre)
- « **Remboursé si l'événement est annulé** » — « Prix et frais compris, sur le compte qui a payé en ligne. »
- Action : aucune (lien discret « Comment ça marche » vers la section 8).

**5. Près de chez vous** (îlot existant, gardé)
- « Près de chez vous » — « Les prochaines sorties à {ville}. » — liste « Votre ville ».
- Lien « Voir sur la carte » dans l'en-tête de la section : **remplace la section « Partout au Sénégal »** sur
  téléphone (Q14).
- États vides existants (« Choisissez votre ville… », « Aucun événement à venir à {ville} »), bons.
- Chargement : squelette existant.

**6. Plats du jour** (lot 12e-2)
- Titre : **« Plats du jour »** — « Cuisinés aujourd'hui, à commander tant qu'il en reste. »
- Carte :
  - photo du plat, ou le dessin choisi par le serveur (`lib/orders/dish-visual.ts`) ;
  - nom du plat, restaurant, ville, prix (« 3 500 F CFA ») ;
  - « Dernières portions » quand il en reste peu, **sans nombre** : le cache de 60 s rendrait un nombre faux ;
  - « Commande à partir de 11:00 » si le restaurant n'est pas encore ouvert.
- Action : la carte mène au menu du restaurant (`/restaurants/{id}/menu`) ; lien « Tous les restaurants ».
- État vide : section absente. Pas de note ni d'étoiles : aucune note n'existe.
- Chargement : aucun (serveur). La décision Q12 du lot 12 était « chargée à l'apparition » ; sous le premier écran,
  avec `content-visibility`, le serveur suffit et évite un squelette.

**7. Salles pour vos fêtes**
- Titre : **« Salles pour vos fêtes »** — « Mariages, baptêmes, anniversaires, séminaires : comparez et réservez en
  ligne. »
- Carte : photo, nom, ville, « Jusqu'à 300 invités » (capacité réelle), « Dès 150 000 F CFA / jour » (prix réel par
  jour).
- Action : « Voir toutes les salles » (`/halls`).
- État vide : section absente (service fermé ou aucune salle).
- Chargement : aucun (serveur, `cachedPlaceEntries`, cache 60 s).

**8. Comment ça marche** (3 étapes numérotées, en ligne, sans encadrés égaux)
- « **1. Choisissez** » — « Trouvez votre sortie et vos places. »
- « **2. Payez** » — « Avec Wave ou Orange Money, depuis votre téléphone. »
- « **3. Entrez** » — « Montrez votre billet : son code change toutes les 20 secondes, une capture d'écran ne passe
  pas. »
- Action : « Explorer les sorties ».

**9. Parrainage** (une ligne, comme la maquette ; taux et durée lus en base)
- « **Invitez vos proches** » — « Vous recevez 5 % de ce que gagne Event Village sur chaque achat en ligne de vos
  filleuls, pendant 12 mois. »
- Si le taux N2 est positif : « … et 2 % sur ceux des personnes qu'ils invitent. »
- Action :
  - visiteur : « Créer mon compte » (vers l'inscription, puis le Portefeuille) ;
  - connecté : « Obtenir mon lien » (`/wallet`).
- Petite ligne : « Versé après la date de l'achat ; annulé si l'achat est remboursé. »
- État vide : bloc absent sans offre active (comme aujourd'hui).

**10. Organisatrices**
- Titre : **« Vous organisez des événements ? »**
- Texte : « Publiez votre événement, vendez en ligne et au guichet, contrôlez les entrées avec votre équipe, et retirez
  vos recettes sur Wave ou Orange Money. »
- Action : « Vendre mes billets » (`/partner/register`), bouton plein, non dégradé si Q12 est accepté.
- Lien second : « Proposer ma salle ou mon restaurant », visible si un service est ouvert.

**11. Pied de page** (toutes les pages publiques, pas seulement l'accueil)

| Colonne | Liens |
|---|---|
| « Sortir » | Explorer, Ce week-end, Gratuit, Carte |
| « Services » | Restaurants, Salles (selon les interrupteurs) |
| « Mon compte » | Mes billets, Mes favoris, Portefeuille |
| « Event Village » | Aide et contact (`/aide`), Conditions de vente, Confidentialité, Mentions légales, Vendre mes billets |

En bas : bascule clair/sombre, « Installer l'application » (5.3, idée 10) et « © Event Village 2026 ».

**Barre du bas** (proposition, Q3 et Q4) :
- visiteur : Accueil · Explorer · Billets · Alertes · Compte (vers la connexion) ;
- client : Accueil · Explorer · Billets · Alertes · Gains ;
- contrôleur : inchangée.
- « Mes favoris » est ajouté au menu du compte.

### 5.3 Idées classées par valeur

| # | Idée | Donne envie | Rassure | Fait revenir | Coût | Verdict |
|---|---|---|---|---|---|---|
| 1 | **Bandeau rotatif**, affiche entière (13b, sinon « À la une ») | ★★★ | ★ | ★ | moyen (îlot ≈ 2 Ko, risque LCP) | oui, en tête |
| 2 | **« Ce soir » / « Ce week-end »** en onglets | ★★★ | — | ★★ | faible (filtre pur + HTML) | oui |
| 3 | **Bande de confiance** (Wave et Orange Money, sans réseau, remboursé) | ★ | ★★★ | — | très faible | oui, sous le premier choix |
| 4 | **Pied de page complet et pages légales** | — | ★★★ | — | faible en code ; textes au client | oui, **avant le lancement** |
| 5 | **Portes d'entrée des services** (sorties, restaurants, salles, gratuit) | ★★ | ★ | ★ | très faible | oui |
| 6 | **Plats du jour** (12e-2) | ★★★ | — | ★★★ (tous les jours) | moyen (nouvelle lecture) | oui, lot 12e-2 |
| 7 | **Salles pour vos fêtes** (photos, capacité, prix par jour) | ★★ | ★ | — | faible (lecture existante) | oui |
| 8 | **Comment ça marche en 3 étapes**, textes vrais | — | ★★ | — | très faible | oui (réécriture) |
| 9 | **Parrainage avec une phrase vraie** et un bouton adapté au visiteur | ★ | ★ | ★★ | très faible | oui |
| 10 | **Installer l'application** (Android : bouton du système ; iPhone : « Partager → Sur l'écran d'accueil ») | — | ★ | ★★★ | faible (îlot à part, ≈ 1 Ko) | oui, **après un premier achat** (Mes billets) et dans le pied de page, jamais en fenêtre surgissante |
| 11 | **Rangée « Vos favoris »** pour un client qui en a | ★ | — | ★★ | faible (API existante, îlot à part) | oui, sous le premier écran, place réservée |
| 12 | **Restaurants ouverts maintenant** (`openingState()` existe) | ★★ | — | ★ | moyen : il faut ajouter les **fermetures exceptionnelles**, sinon « Ouvert » faux | plus tard, avec 12e-2 |
| 13 | **Ville en haut de page** qui filtre tout | ★ | — | ★ | élevé : page en cache partagé, sauts de mise en page | non pour l'instant ; la ville reste dans sa section |
| 14 | Bloc organisatrices **avec parrainage des organisatrices** | — | — | ★ | n'existe pas (13c-1) | non avant le 13c-1 |
| 15 | Compteurs (« 12 000 billets vendus »), notes, « n° 1 », « 0 % de frais » | — | ✗ | — | — | **jamais** (faux ou invérifiable, charte) |
| 16 | Vidéo ou photo plein cadre en tête | ★★ | — | — | élevé (LCP, données mobiles) | non |

### 5.4 Lectures à ajouter côté serveur (aucune ne touche à l'argent)

| Lecture | Pour | Où | Remarque |
|---|---|---|---|
| `homeBanner()` : 5 vues au plus, décalées à chaque régénération | section 1 | `app/_accueil/data.server.ts`, à partir de `listHomeFeatured()` (`home_featured`, étiquettes `A_LA_UNE` / `SPONSORISE` déjà en base) | le 13b ajoute seulement la source « payé et accepté » (`promotion_orders`, prévu au lot 13) et ouvre `SPONSORISE`, aujourd'hui refusé à la saisie (`LABEL_NOT_OPEN`) |
| filtre `soir` | section 3 et Explorer | `lib/events/catalog-filters.ts` (`CATALOG_WHEN`, `whenRange`) | fonction pure, testée sans base ; même règle dans les deux pages |
| interrupteurs `tables` et `orders` | portes, section 6 | `data.server.ts` (comme `cachedHalls`) | lecture en cache 60 s, déjà faite pour les salles |
| salles de l'accueil (6 au plus) | section 7 | `cachedPlaceEntries()` (`lib/lieux/carte-lieux.server.ts:105-108`, cache 60 s) | photo, ville, capacité, prix par jour : déjà servis |
| `listDailySpecials()` (12 au plus) | section 6 (12e-2) | **nouvelle** fonction `service_role` : `products.is_daily_special`, `product_daily_portions`, établissement listé, `orders_open`, horaires et fermetures | aujourd'hui, `order_venue_menu` ne lit qu'un établissement à la fois |
| favoris du client | idée 11 | `GET /api/favorites?cartes=1` (existe) | îlot connecté, chargé à part |

Sans nouvelle lecture : la bande de confiance, « Comment ça marche », le pied de page, les portes (sauf les
interrupteurs) et le parrainage (déjà lu).



### 5.5 Animations et fluidité

Règles déjà écrites dans `docs/design/direction.md` § 4, reprises et précisées pour l'accueil.

**Règles générales**
- On anime seulement `transform` et `opacity`, jamais la largeur ni la hauteur.
- Durées : 150 ms (appui, survol, ce qui part) ; 200 ms (onglet, apparition) ; 250 ms (changement de vue du bandeau).
  Courbes : celles de la direction.
- **Une seule chose bouge sans qu'on la touche : le bandeau.** Tout le reste ne bouge que sous le doigt.
- « Réduire les animations » coupe :
  - la rotation automatique : le bandeau reste sur le premier événement, avec les flèches et les points ;
  - les fondus, la cascade des cartes et la barre de progression.
  Les états changent d'un coup.

**Bandeau**
- Changement de vue : fondu croisé de 250 ms, plus un glissement de 8 px.
- La progression des 5 s est un trait sous le point actif, qui se remplit avec `transform: scaleX()`. Il est calculé
  par le compositeur, sans coût pour le processeur principal.
- Le bandeau **s'arrête** :
  - au toucher (jusqu'à la fin du geste, puis 5 s) ;
  - au survol de la souris ;
  - quand le clavier est dedans ;
  - quand il sort de l'écran (`IntersectionObserver`) ;
  - quand l'onglet est caché (`visibilitychange`) ;
  - au bouton ⏸.
  Le bouton s'appelle « Mettre en pause » / « Reprendre » et garde ce choix pour la visite.
- Accessibilité :
  - flèches « Événement précédent » / « Événement suivant » ;
  - points en boutons « Aller à l'événement 2 sur 5 » ;
  - glisser au doigt en plus, jamais seul ;
  - région `aria-roledescription="carrousel"` ;
  - annonce polie du titre **seulement quand la personne change elle-même de vue**, jamais à chaque rotation
    automatique ;
  - aucun piège au clavier.
- Rien ne saute :
  - hauteur fixe réservée (par exemple 232 px sur téléphone, 360 px sur ordinateur) ;
  - affiche en `aspect-ratio: 4 / 5` sur la couleur de l'affiche (`--poster`, déjà fourni par le catalogue) ;
  - titre limité à 2 lignes ;
  - les 5 vues sont écrites par le serveur et superposées : seule leur opacité change.
- Images :
  - **seule la 1re affiche est prioritaire** (`priority`, `fetchPriority="high"`) ;
  - la 2e est demandée une fois la page au repos ;
  - les suivantes juste avant leur tour.
- Si le LCP recule trop, trois parades, à mesurer dans cet ordre :
  1. une affiche petite (≈ 40 % de la largeur sur téléphone) et un titre en grand texte, pour que **le texte reste
     l'élément principal** ;
  2. affiche AVIF dimensionnée au plus juste (`sizes` exact) ;
  3. si ce n'est pas assez, la 1re vue sans image, l'affiche arrivant en fondu (comme les cartes aujourd'hui).

**Le reste de la page**
- « Ce soir / Ce week-end » :
  - deux listes écrites par le serveur, à la même hauteur réservée ;
  - le trait sous l'onglet actif glisse en 200 ms ;
  - la liste change en fondu de 150 ms.
- Cartes :
  - appui à 98 % (`ev-press`) et soulèvement au survol (`ev-lift`), déjà en place ;
  - la cascade d'entrée (`ev-stagger`) n'est gardée que pour la première rangée visible : sur une page longue, elle
    joue hors de l'écran pour rien.
- Pas de parallaxe, pas de défilement détourné, pas de compteur qui défile, pas de reflet animé.
- **Sauts de mise en page** :
  - trouver la cause du 0,052 constant depuis le design 1b et le ramener à 0. Elle n'est nommée dans aucun rapport ;
    à chercher avec les sources de `layout-shift` de Playwright ;
  - réserver la place du message d'accès refusé, aujourd'hui inséré après le chargement.

---

## 6. Découpage conseillé du lot « Accueil »

### 6.1 Ordre par rapport aux autres lots

1. **Poids 2** (en cours) touche l'accueil : on ne commence rien sur l'accueil avant sa fusion.
2. **Next 16** (reprise, après poids 2) :
   - il compare ses captures à celles du run 834 ; changer l'accueil avant lui brouillerait cette comparaison ;
   - après lui, la marge de `/` est connue pour de bon (≈ 12 Ko).
3. **Accueil A** peut partir **dès la fusion de poids 2, en parallèle de Next 16** : il n'ajoute aucun JavaScript et ne
   change presque pas l'écran mesuré. Mais il change les captures de l'accueil. Si Fallou préfère des comparaisons Next 16
   sans aucun bruit, le faire après Next 16.
4. **Accueil B**, après Next 16.
5. **12e-2**, après l'accueil B : la section « Plats du jour » a sa place prévue.
6. **13b**, en dernier :
   - l'état des lieux du lot 13 le place **après le lancement** (« il faut d'abord de l'audience ; la sélection « À la
     une », gratuite, couvre le lancement », `etat/lot13:docs/lot13-etat-des-lieux.md:142`) ;
   - il disait aussi « 13b et 12e-2 jamais ensemble » (pages budgétées).

> Écart à signaler : l'état des lieux du lot 13 recommandait « au plus deux places payantes dans la rangée » (sa Q10).
> La décision prise depuis (bandeau de 5 événements payés au plus, à tour de rôle) la remplace. Le 13b devra le dire.

### 6.2 Contenu des lots

**Accueil A — « Textes et confiance »** (aucun JavaScript, aucune migration)
- Tous les textes de 1.3 :
  - titre et description de la page, manifeste ;
  - « Comment ça marche », organisatrices, parrainage ;
  - « & » → « et » ;
  - « Billetterie Bientôt en vente » ;
  - « Mon compte » du visiteur.
- Retrait de « En direct » de l'accueil.
- Bande de confiance (section 4).
- Pied de page commun à toutes les pages publiques, avec `/aide` et trois pages légales. Leurs **textes sont à fournir
  par le client** (Q5) ; sans eux, pages non publiées.
- Barre du bas : libellés (Q3, Q4) ; favoris dans le menu du compte.
- Valeurs par défaut inventées du catalogue (« 20:00 », « Dakar ») retirées.
- Cause du saut 0,052 trouvée et corrigée.
- Preuves :
  - captures avant/après (390 et 1 440 px, clair et sombre) ;
  - mesure mobile ≥ 90 ;
  - poids inchangé ou plus bas.

**Accueil B — « Nouvel ordre »** (un îlot, aucune migration)
- Ordre B complet :
  - bandeau sur la sélection « À la une » (règles 5.5) ;
  - recherche et portes ;
  - « Ce soir / Ce week-end » (filtre `soir` aussi dans Explorer) ;
  - salles pour vos fêtes ;
  - « Comment ça marche » en 3 étapes ;
  - retrait de « En ce moment », « Cette semaine », « Gratuits » et « Par catégorie » (remplacés) ;
  - carte en lien sur téléphone.
- **Critère d'acceptation** : mesure mobile ≥ 90 sur 5 passages, LCP < 2,5 s, CLS réel < 0,1 ; poids de `/` sous
  budget sans le relever. Sinon, parades 5.5 dans l'ordre.
- Tests : rotation et pause du bandeau, « réduire les animations », clavier, `soir` (fonction pure), états vides de
  chaque section.

**12e-2 — Plats du jour et recherche par plat**
- `listDailySpecials()` (nouvelle lecture) et section 6.
- Recherche par plat dans Explorer, avec « plat » dans le texte d'aide de la recherche de l'accueil.

**13b — Position prioritaire payante**
- Demande, acceptation par l'équipe, paiement, fin automatique, remboursement, statistiques (lot 13).
- Côté accueil, seulement :
  - la source « payé et accepté » de `homeBanner()` ;
  - l'ouverture de `SPONSORISE` ;
  - le compte des affichages (approché : la page est en cache, Q10).

---

## 7. Questions pour Fallou et pour le client

Chaque question est suivie de ma recommandation.

| # | Pour | Question | Recommandation |
|---|---|---|---|
| Q1 | client | Le bandeau montre l'**affiche entière** de l'événement, avec le texte à côté. Voulez-vous plutôt une grande photo (comme la maquette) ? Il faudrait alors demander à l'organisatrice une seconde image, sans texte, au format bandeau. | **Affiche entière.** Une affiche porte déjà son texte ; la rogner l'abîme. La photo de bandeau peut venir plus tard, en option du 13b. |
| Q2 | client | Sans événement payé ni choix de l'équipe, que montre le bandeau ? | Les plus demandés de la semaine, sans étiquette ; sinon les prochains ; sinon pas de bandeau. |
| Q3 | Fallou | L'onglet « Avis » de la barre du bas veut dire « notifications ». Le renommer ? | **« Alertes »** : « avis » se lit « opinion » pour le public. |
| Q4 | Fallou | Un visiteur voit « Billets » et « Porte-feuille », qui demandent une connexion ; « Porte-feuille » est coupé en deux lignes. | Visiteur : « Compte » à la place de « Porte-feuille ». Client : « Gains », sur une ligne. |
| Q5 | client | Qui écrit les **conditions de vente, la politique de confidentialité et les mentions légales** ? | Le client (ou son conseil) fournit les textes avant le lancement ; nous créons les pages et les liens. Sans eux, pas de lancement : on encaisse de l'argent. |
| Q6 | client | Peut-on afficher les **logos Wave et Orange Money** sur l'accueil (ils sont déjà sur l'écran de paiement) ? | Oui si l'accord avec SamirPay ou les opérateurs le permet ; sinon les noms écrits, sans logo. |
| Q7 | client | Quels services seront **ouverts au lancement** : salles, tables, commandes ? | Les portes et sections suivent les interrupteurs, sans réglage de plus. Dire seulement lesquels ouvrir. |
| Q8 | client | Valider la phrase du parrainage : « Vous recevez 5 % de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant 12 mois. » | Oui : elle dit exactement ce que calcule la base (5 % du revenu net d'Event Village, pas du prix). |
| Q9 | Fallou | Mettre la ville **en haut de la page**, comme la maquette ? | Pas maintenant : la page est la même pour tous (en cache) ; filtrer toute la page par ville la ferait sauter. La ville reste dans « Près de chez vous ». |
| Q10 | client | Le bandeau payant passe chaque événement **en premier à tour de rôle**. La page étant gardée une minute, le compte des affichages sera approché, pas exact. Est-ce acceptable pour le bilan remis à l'organisatrice ? | Oui : bilan en « vues de la page d'accueil pendant la période » et en clics sur « Voir l'événement » (exacts), pas en affichages. |
| Q11 | client | Bouton des organisatrices : « Devenir partenaire » ou « Vendre mes billets » ? | **« Vendre mes billets »**, plus « Proposer ma salle ou mon restaurant » en lien second. |
| Q12 | Fallou | Le seul bouton en dégradé de la page passe-t-il du bloc organisatrices au bandeau (« Voir l'événement ») ? | **Oui** : c'est l'action principale de la page. |
| Q13 | client | Le bandeau payant (13b) avant ou après le lancement ? | **Après** : au lancement, la sélection gratuite « À la une » remplit le bandeau ; on vend la place quand il y a de l'audience. |
| Q14 | Fallou | Garder l'aperçu de la carte sur l'accueil ? | Sur téléphone, un lien « Voir sur la carte » suffit (page plus courte, moins de tuiles demandées) ; l'aperçu peut rester sur ordinateur. |
| Q15 | client | « Ce soir » : à partir de quelle heure ? | En cours maintenant, ou qui commence aujourd'hui entre 17:00 et 6:00 le lendemain. |
| Q16 | client | Proposer « Installer l'application » ? | Oui, après un premier achat (dans Mes billets) et dans le pied de page ; jamais en fenêtre qui surgit à l'arrivée. |

